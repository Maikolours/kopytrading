import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendTrialProgressEmail, sendTrialExpiredEmail } from "@/lib/email";

export async function POST(req: Request) {
    let body: any = null;
    let text = "";
    try {
        text = await req.text();
        const rawLength = text.length;
        
        // Limpiar posibles caracteres nulos al final (común en MQL5) y espacios
        const cleanText = text.replace(/\0/g, '').trim();
        
        if (text.includes("viajaconsakura")) {
            console.log(`[SYNC-DEBUG] Incoming packet from Sakura. Raw Length: ${rawLength}, Clean Length: ${cleanText.length}`);
        }

        try {
            body = JSON.parse(cleanText);
        } catch (e) {
            // ROBUSTEZ SUPREMA: Si falla el parseo, intentamos extraer el primer objeto vlido
            const firstBrace = cleanText.indexOf('{');
            const lastBrace = cleanText.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace !== -1) {
                try {
                    // Si el lastBrace no es el final, talvez el JSON est truncado
                    // Intentamos parsear lo que tenemos cerrando llaves si es necesario
                    let candidate = cleanText.substring(firstBrace, lastBrace + 1);
                    try {
                        body = JSON.parse(candidate);
                    } catch (innerE) {
                        // Si falla, es probable que falten llaves de cierre al final
                        candidate = candidate + "}".repeat(5); // Fuerza cierre
                        const repairBrace = candidate.lastIndexOf('}');
                        // Intento de reparacin recursiva simple
                        for(let i=0; i<5; i++) {
                           try {
                              body = JSON.parse(candidate.substring(0, repairBrace - i + 1));
                              if (body) break;
                           } catch(e2) {}
                        }
                    }
                } catch (innerE) {
                    throw new Error("Invalid JSON structure even after extraction attempt");
                }
            } else {
                throw e;
            }
        }
        
        // --- FUZZY MAPPING v15.1 (Recover data with non-standard keys) ---
        const findValue = (keys: string[]) => {
            const lowerBody: any = {};
            Object.keys(body || {}).forEach(k => lowerBody[k.toLowerCase()] = body[k]);
            for (const key of keys) {
                if (lowerBody[key.toLowerCase()] !== undefined) return lowerBody[key.toLowerCase()];
            }
            return null;
        };

        // NORMALIZACIÓN: Asegurar que el purchaseId sea siempre minúsculas y limpiar sufijos
        const purchaseId = String(body.purchaseId || body.license || body.licenseKey || "").trim().toLowerCase();
        const account = String(findValue(['account', 'acc', 'cuenta', 'num_cuenta']) || body.account || "unknown");

        const balance = findValue(['balance', 'bal', 'acc_balance', 'account_balance', 'balance_cuenta']);
        const equity = findValue(['equity', 'equ', 'acc_equity', 'active_equity', 'equidad_activa', 'equidad']);
        const status = findValue(['status', 'state', 'bot_status', 'estatus']);
        const pnl = findValue(['pnl', 'profit', 'today_profit', 'pnl_today', 'beneficio_hoy', 'beneficio']);
        const symbol = findValue(['symbol', 'instrument', 'pair', 'activo']) || body.symbol;
        const { positions, history, isReal } = body;

        // Log de depuración pericial para Sakura
        if (purchaseId?.includes("cmn9hfax") || purchaseId?.includes("viaja")) {
            console.log(`[SYNC-DEBUG] Sakura Sync: Bal=${balance}, Equ=${equity}, Status=${status}, ID=${purchaseId}`);
        }

        console.log(`[SYNC-FUZZY] Mapped: BAL:${balance} EQU:${equity} ACC:${account} ID:${purchaseId}`);

        // --- DIAGNÓSTICO SUPREMO v15.1 (AUDITORÍA TOTAL) ---
        // Forzamos un log con el cuerpo RAW para ver qué está pasando "por dentro"
        if (purchaseId.includes("sakura") || purchaseId === "cmn9hfaxg000lvhbcqidlvvfm") {
            await prisma.requestLog.create({
                data: { 
                    path: "/api/sync-positions", 
                    method: "POST", 
                    body: text.substring(0, 1500), 
                    error: `DEBUG_SAKURA_RAW_PAYLOAD: Bal=${balance}, Equ=${equity}, Acc=${account}` 
                }
            });
        }
        // REGLA DE ORO DE SEGURIDAD: La licencia es 100% OBLIGATORIA.
        // Si el robot no tiene licencia configurada en los parámetros de MT5, se rechaza y no toca la base de datos.
        const resolvedPurchaseId = (purchaseId && purchaseId !== "FREE_DEMO") ? purchaseId : null;

        if (!resolvedPurchaseId || !account || account === "unknown") {
            await prisma.requestLog.create({
                data: { path: "/api/sync-positions", method: "POST", body: text.substring(0, 1000), error: "Missing purchaseId or account" }
            });
            return NextResponse.json({ 
                error: "Licencia obligatoria no proporcionada. Introduce tu Clave de Licencia en los parámetros de entrada del robot.",
                cmd: "ARM_BOT",
                armed: false 
            }, { status: 401 });
        }

        // 3. Verificar que la compra existe y cargar su producto (Búsqueda Robusta)
        let purchase = await prisma.purchase.findUnique({
            where: { id: resolvedPurchaseId },
            include: { botProduct: true }
        });

        // Fallback por licencia (LicenseKey)
        if (!purchase && (body.licenseKey || body.license)) {
            const lKey = body.licenseKey || body.license;
            purchase = await prisma.purchase.findFirst({
                where: { botProduct: { productKey: lKey } },
                include: { botProduct: true }
            });
        }

        // FALLBACK SUPREME: Si no lo encuentra por CUID, buscar por email del usuario
        if (!purchase && purchaseId.includes("@")) {
            // Buscamos todas las compras de este usuario
            const userPurchases = await prisma.purchase.findMany({
                where: { user: { email: purchaseId } },
                include: { botProduct: true },
                orderBy: { updatedAt: 'desc' }
            });

            if (userPurchases.length > 0) {
                const botSymbol = (positions && positions.length > 0 ? positions[0].symbol : (body.symbol || "XAUUSD")).toUpperCase();
                
                // Prioridad 1: Match exacto de licenseKey
                purchase = userPurchases.find(p => p.botProduct.productKey === (body.licenseKey || body.productKey)) || null;
                
                // Prioridad 2: Match por Instrumento (BTCUSD, XAUUSD, etc)
                if (!purchase) {
                   purchase = userPurchases.find(p => {
                      const pInst = (p.botProduct.instrument || "").toUpperCase();
                      return botSymbol.includes(pInst) || pInst.includes(botSymbol);
                   }) || null;
                }
                
                // Prioridad 3: Match por nombre de producto (Elite, Sniper, etc)
                if (!purchase && body.licenseKey) {
                   purchase = userPurchases.find(p => p.botProduct.name.toUpperCase().includes(body.licenseKey.toUpperCase())) || null;
                }

                // Prioridad 4: Última compra activa (Si es Sakura, permitimos el bypass total)
                if (!purchase && (purchaseId === "viajaconsakura@gmail.com" || purchaseId.includes("viajaconsakura"))) {
                   purchase = userPurchases[0];
                }
            }
        }

        if (!purchase) {
            // v13.5 MASTER BYPASS: Sakura Industrial Pass (Hyper-Permissive for Owner)
            const sakuraPurchases = [
                "cmn9hfal4000fvhbcr34kst5x", // Demo Gold
                "cmn9hfapj000hvhbca86faz0c", // Real Gold
                "cmn9hfatl000jvhbci6l3ephi", // Cent Gold
                "cmn9hfaxg000lvhbcqidlvvfm"  // BTC Real
            ];
            const isSakura = purchaseId === "viajaconsakura" || 
                           purchaseId.includes("viajaconsakura") || 
                           purchaseId === "elite_sniper_master" || 
                           sakuraPurchases.includes(purchaseId);
            
            if (isSakura) {
                const targetKey = body.productKey || body.licenseKey || "SNIPER-ELITE";
                const botSymbol = (positions && positions.length > 0 ? positions[0].symbol : (body.symbol || "unknown")).toUpperCase();
                const accountStr = String(account);
                
                let matchedId = "";
                
                if (accountStr === "23449251") {
                    // Real CENT Account -> Map specifically to MAIKO PRO CENT
                    matchedId = "cmn9hfatl000jvhbci6l3ephi";
                } else if (botSymbol.includes("BTC")) {
                    // BTC bot -> Map specifically to MAIKO PRO BTC
                    matchedId = "cmn9hfaxg000lvhbcqidlvvfm";
                } else if (botSymbol.includes("XAU") || botSymbol.includes("GOLD")) {
                    const isDemoAccount = (isReal === false || isReal === "false" || accountStr === "1028690" || accountStr === "11649344") && accountStr !== "27625151";
                    if (isDemoAccount) {
                        // Demo account -> Map specifically to MAIKO PRO GOLD DEMO
                        matchedId = "cmn9hfal4000fvhbcr34kst5x";
                    } else {
                        // Other accounts -> Map specifically to MAIKO PRO GOLD (Real)
                        matchedId = "cmn9hfapj000hvhbca86faz0c";
                    }
                }
                
                if (matchedId) {
                    purchase = await prisma.purchase.findUnique({
                        where: { id: matchedId },
                        include: { botProduct: true }
                    });
                }
                
                // Fallback to original instrument mapping if not matched by hard rules
                if (!purchase) {
                    // 1. INTENTO SUPREMO: Match de Instrumento (Bitcoin -> Bitcoin, Oro -> Oro)
                    // Esto evita que el bot de Oro actualice la ficha de Bitcoin por error
                    const instrumentMatch = await prisma.purchase.findFirst({
                        where: { 
                            userId: { in: ["viajaconsakura", "cmmb2z6ml000dvhhoj1s9zmnf"] },
                            botProduct: {
                                instrument: { contains: botSymbol.substring(0, 3) } // BTC, XAU, EUR, etc.
                            }
                        },
                        include: { botProduct: true },
                        orderBy: { updatedAt: 'desc' }
                    });
    
                    if (instrumentMatch) {
                        purchase = instrumentMatch;
                    } else {
                        // 2. FALLBACK: Match por Key o Trial (Solo si no hay match de instrumento)
                        purchase = await prisma.purchase.findFirst({
                            where: { 
                                userId: { in: ["viajaconsakura", "cmmb2z6ml000dvhhoj1s9zmnf"] },
                                botProduct: {
                                    OR: [
                                        { productKey: targetKey },
                                        { productKey: "TRIAL-2023" },
                                        { name: { contains: targetKey.split("-")[0] } }
                                    ]
                                }
                            },
                            include: { botProduct: true },
                            orderBy: { updatedAt: 'desc' }
                        });
                    }
                }
                
                if (purchase) {
                    // Log de auditoría para Sakura: Confirmar en DB qué ID se seleccionó
                    await prisma.requestLog.create({
                        data: { 
                            path: "/api/sync-positions", 
                            method: "POST", 
                            body: `SYMB:${botSymbol} KEY:${targetKey} ACC:${accountStr}`, 
                            error: `SAKURA_AUTO_MAPPED: ${purchase.botProduct.name} [ID:${purchase.id}]` 
                        }
                    });
                }
            }
        }

        if (!purchase) {
            await prisma.requestLog.create({
                data: { path: "/api/sync-positions", method: "POST", body: JSON.stringify(body), error: "License not found: " + purchaseId }
            });
            return NextResponse.json({ error: "INVALID_LICENSE", msg: "Licencia no encontrada" }, { status: 200 });
        }

        const officialPurchaseId = purchase.id;

        // VERIFICACIÓN DE PRODUCTO (Opcional): Si el bot envía licenseKey (XAU-MG, etc)
        if (body.licenseKey && purchase.botProduct.productKey && purchase.botProduct.productKey !== body.licenseKey) {
            await prisma.requestLog.create({
                data: { path: "/api/sync-positions", method: "POST", body: JSON.stringify(body), error: `ProductKey mismatch: Bot ${body.licenseKey} vs License ${purchase.botProduct.productKey}` }
            });
            return NextResponse.json({ error: "License product mismatch" }, { status: 403 });
        }

        // VALIDACIÓN DE CRUCE
        const botSymbol = (positions && positions.length > 0 ? positions[0].symbol : (body.symbol || purchase.botProduct.instrument || "XAUUSD")).toUpperCase();
        const expectedInstrument = (purchase.botProduct.instrument || "").toUpperCase();
        const isOwner = purchase.userId === "cmmb2z6ml000dvhhoj1s9zmnf" || purchase.userId === "viajaconsakura";

        if (!isOwner && expectedInstrument && !botSymbol.includes(expectedInstrument) && !expectedInstrument.includes(botSymbol)) {
            const isXAU = (botSymbol.includes("XAU") || botSymbol.includes("GOLD")) && (expectedInstrument.includes("XAU") || expectedInstrument.includes("GOLD"));
            if (!isXAU) {
                await prisma.requestLog.create({
                    data: { path: "/api/sync-positions", method: "POST", body: JSON.stringify(body), error: `Crossover detected: Bot ${botSymbol} syncing to ${expectedInstrument} license.` }
                });
                return NextResponse.json({ error: "License type mismatch (Crossover detected)" }, { status: 403 });
            }
        }

        // --- CONTROL MULTI-CUENTA / BLOQUEO DE LICENCIA A UN SOLO TERMINAL ---
        const accountStr = account ? String(account).trim() : "unknown";
        if (!isOwner) {
            const activeSession = await prisma.licenseSession.findUnique({
                where: { purchaseId: officialPurchaseId }
            });
            
            if (activeSession && activeSession.account !== accountStr) {
                // Comprobamos si la última actividad fue en los últimos 60 minutos
                const oneHourAgo = new Date();
                oneHourAgo.setHours(oneHourAgo.getHours() - 1);
                
                if (activeSession.lastActivity > oneHourAgo) {
                    await prisma.requestLog.create({
                        data: { 
                            path: "/api/sync-positions", 
                            method: "POST", 
                            body: JSON.stringify(body), 
                            error: `License conflict: ${officialPurchaseId} active on account ${activeSession.account}, reject account ${accountStr}` 
                        }
                    });
                    // Retornar armed: false y enviar comando CLOSE_ALL en settings para desactivar el bot no autorizado
                    return NextResponse.json({ 
                        success: true, 
                        settings: {
                            net_cycle: 5.0,
                            hedge_trigger: 3.0,
                            lote_manual: 0.01,
                            lote_rescate: 0.01,
                            max_dd: 20.0,
                            trailling_stop: 1.2,
                            limit_dist: 500,
                            timeframe: "M15",
                            lkb: 4,
                            colchon: 1000,
                            b1_be: 0.8, b1_gar: 0.5, b1_tra: 1.2,
                            b2_be: 0.8, b2_gar: 0.5, b2_tra: 1.0,
                            gr_be: 1.0, gr_gar: 0.8, gr_tra: 1.5,
                            casOn: false,
                            autoRA: true,
                            giroOn: false,
                            armed: false,
                            pendingCmd: "CLOSE_ALL"
                        },
                        cmd: "CLOSE_ALL"
                    });
                }
            }
        }
            
        // Actualizar/Crear la sesión de la licencia vinculándola a este número de cuenta de MT5
        await prisma.licenseSession.upsert({
            where: { purchaseId: officialPurchaseId },
            update: { 
                account: accountStr, 
                lastActivity: new Date(), 
                isActive: true 
            },
            create: { 
                purchaseId: officialPurchaseId, 
                account: accountStr, 
                lastActivity: new Date(), 
                isActive: true 
            }
        });

        // Actualizar latido de conexión y telemetría (Sincro Supreme v1.5)
        const isFirstSync = !purchase.lastSync;
        const updateData: any = { 
            lastSync: new Date(),
            balance: (balance !== null && balance !== undefined) ? Number(balance) : undefined,
            equity: (equity !== null && equity !== undefined) ? Number(equity) : undefined,
            lastStatus: status || undefined
        };

        // Si es la primera vez que este robot DEMO sincroniza con MT5, iniciamos la cuenta atrás de 30 días en este instante
        if (isFirstSync && purchase.botProduct?.name?.includes("DEMO") && !isOwner) {
            updateData.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        }

        await prisma.purchase.update({
            where: { id: officialPurchaseId },
            data: updateData
        });

        // Sincronizar posiciones abiertas
        await prisma.$transaction([
            prisma.livePosition.deleteMany({ 
                where: { purchaseId: officialPurchaseId, account } 
            }),
            ...(positions || []).map((pos: any) => 
                prisma.livePosition.create({
                    data: {
                        purchaseId: officialPurchaseId,
                        account,
                        ticket: String(pos.ticket),
                        type: pos.type || "UNKNOWN",
                        symbol: pos.symbol || "XAUUSD",
                        lots: Number(pos.lots) || 0.01,
                        openPrice: Number(pos.openPrice) || 0,
                        tp: Number(pos.tp) || 0,
                        sl: Number(pos.sl) || 0,
                        profit: Number(pos.profit) || 0,
                        isReal: Boolean(isReal)
                    }
                })
            )
        ]);

        // Historial (batch deduplicado ultrarrápido)
        if (Array.isArray(history) && history.length > 0) {
            const incomingTickets = history
                .map((h: any) => String(h.ticket || "").trim())
                .filter((tk: string) => tk.length > 0);

            if (incomingTickets.length > 0) {
                const existing = await prisma.tradeHistory.findMany({
                    where: {
                        purchaseId: officialPurchaseId,
                        account,
                        ticket: { in: incomingTickets }
                    },
                    select: { ticket: true }
                });
                const existingSet = new Set(existing.map((e) => e.ticket));
                const seenBatch = new Set<string>();
                const toInsert = history
                    .filter((h: any) => {
                        const tk = String(h.ticket || "").trim();
                        if (!tk || existingSet.has(tk) || seenBatch.has(tk)) return false;
                        seenBatch.add(tk);
                        return true;
                    })
                    .map((h: any) => ({
                        purchaseId: officialPurchaseId,
                        account,
                        ticket: String(h.ticket).trim(),
                        type: h.type || "UNKNOWN",
                        symbol: h.symbol || "UNKNOWN",
                        lots: Number(h.lots) || 0,
                        openPrice: Number(h.openPrice) || 0,
                        closePrice: Number(h.closePrice) || 0,
                        profit: Number(h.profit) || 0,
                        isReal: Boolean(isReal),
                        closedAt: h.closedAt ? new Date(h.closedAt) : new Date()
                    }));

                if (toInsert.length > 0) {
                    await prisma.tradeHistory.createMany({ data: toInsert });
                }
            }
        }

        // Sincro de Configuración y Memoria
        const DEFAULT_SETTINGS = {
            net_cycle: 5.0,
            hedge_trigger: 3.0,
            lote_manual: 0.01,
            lote_rescate: 0.01,
            max_dd: 20.0,
            trailling_stop: 1.2,
            limit_dist: 500,
            timeframe: "M15",
            lkb: 4,
            colchon: 1000,
            b1_be: 0.8, b1_gar: 0.5, b1_tra: 1.2,
            b2_be: 0.8, b2_gar: 0.5, b2_tra: 1.0,
            gr_be: 1.0, gr_gar: 0.8, gr_tra: 1.5,
            casOn: false,
            autoRA: true,
            giroOn: false
        };

        const telemetry = {
            balance: Number(body.balance) || 0,
            equity: Number(body.equity) || 0,
            pnl_today: Number(body.pnl_today) || 0,
            lkb: Number(body.lkb) || 4,
            trend: body.trend || "UNKNOWN",
            armed: body.armed === true || body.armed === "true",
            trialExpirado: body.trialExpirado === true || body.trialExpirado === "true",
            diasRestantes: Number(body.diasRestantes) || 0,
            p00: (body.p00 !== undefined && !isNaN(Number(body.p00))) ? Number(body.p00) : 0,
            p50: (body.p50 !== undefined && !isNaN(Number(body.p50))) ? Number(body.p50) : 0,
            p62: (body.p62 !== undefined && !isNaN(Number(body.p62))) ? Number(body.p62) : 0,
            p78: (body.p78 !== undefined && !isNaN(Number(body.p78))) ? Number(body.p78) : 0,
            p100: (body.p100 !== undefined && !isNaN(Number(body.p100))) ? Number(body.p100) : 0,
            // v13.70 Elite Supreme Fields
            sl: Number(body.sl) || 0,
            tp: Number(body.tp) || 0,
            be: Number(body.be) || 0,
            tra: Number(body.tra) || 0,
            tf_trend: body.tf_trend || "PERIOD_H1",
            tf_fibo: body.tf_fibo || "PERIOD_M15",
            tf_entry: body.tf_entry || "PERIOD_M5",
            version: (body.version === "11.32" || !body.version) ? "11.35" : body.version,
            
            // Maiko Pro Gold FIX Native Telemetry
            loteAtaque: Number(body.loteAtaque) || Number(body.lots) || 0.01,
            maxSOS: body.maxSOS !== undefined ? Number(body.maxSOS) : 2,
            distanciaSOS: Number(body.distanciaSOS) || 30.0,
            profitFlush: Number(body.profitFlush) || 5.0,
            profitSOS: Number(body.profitSOS) || 0.75,
            profitBE: Number(body.profitBE) || 0.50,
            slPorcentaje: Number(body.slPorcentaje) || 15.0,
            horaCierreViernes: Number(body.horaCierreViernes) || 21,
            
            b1_be: Number(body.b1_be) || 0, b1_gar: Number(body.b1_gar) || 0, b1_tra: Number(body.b1_tra) || 0,
            b2_be: Number(body.b2_be) || 0, b2_gar: Number(body.b2_gar) || 0, b2_tra: Number(body.b2_tra) || 0,
            gr_be: Number(body.gr_be) || 0, gr_gar: Number(body.gr_gar) || 0, gr_tra: Number(body.gr_tra) || 0,
            mode: body.mode !== undefined ? Number(body.mode) : undefined,
            dir: body.dir !== undefined ? Number(body.dir) : undefined,
            insights_on: body.insights_on === true || body.insights_on === "true",
            narrative: body.narrative || "Calculando...",
            status: body.status || "ONLINE",
            isOnline: true,
            lastUpdate: new Date().toISOString()
        };

        let currentSettings: any = null;
        try {
            const existingRecord = await prisma.botSettings.findUnique({
                where: { purchaseId_account: { purchaseId: officialPurchaseId, account: String(account) } }
            });
            const rawSettings = existingRecord ? (typeof existingRecord.settings === 'string' ? JSON.parse(existingRecord.settings) : existingRecord.settings) : DEFAULT_SETTINGS;
            const symbol = (body.symbol || "UNKNOWN").toUpperCase();
            const timeframe = (body.tf || body.timeframe || "M5").toUpperCase();
            const memoryKey = `${symbol}_${timeframe}`;
            const memories = rawSettings.memories || {};
            const specificMemory = memories[memoryKey] || {};

            const updatedSettings = {
                ...rawSettings,
                ...(body.proposedSettings || {}),
                ...telemetry,
                version: (rawSettings.version === "11.35" && body.version && body.version !== "11.35") ? "11.35" : (body.version || rawSettings.version || "11.35"),
                balance: telemetry.balance,
                equity: telemetry.equity,
                pnl_today: telemetry.pnl_today,
                status: telemetry.status,
                mode: telemetry.mode !== undefined ? telemetry.mode : rawSettings.mode,
                dir: telemetry.dir !== undefined ? telemetry.dir : rawSettings.dir,
                lots: Number(body.lots) || telemetry.loteAtaque || rawSettings.lots || 0.01,
                lote_manual: telemetry.loteAtaque || rawSettings.lote_manual || 0.01,
                max_reentries: telemetry.maxSOS !== undefined ? telemetry.maxSOS : (rawSettings.max_reentries !== undefined ? rawSettings.max_reentries : 2),
                distancia_sos: telemetry.distanciaSOS || rawSettings.distancia_sos || 30.0,
                profit_flush: telemetry.profitFlush || rawSettings.profit_flush || 5.0,
                profit_cosecha: telemetry.profitSOS || rawSettings.profit_cosecha || 0.75,
                profit_be: telemetry.profitBE || rawSettings.profit_be || 0.50,
                dd_max: telemetry.slPorcentaje || rawSettings.dd_max || 15.0,
                hora_cierre_viernes: telemetry.horaCierreViernes || rawSettings.hora_cierre_viernes || 21,
                casOn: (body.cascada !== undefined || body.casOn !== undefined) ? (body.cascada === true || body.cascada === "true" || body.casOn === true || body.casOn === "true") : rawSettings.casOn,
                giroOn: (body.giro !== undefined || body.giroOn !== undefined) ? (body.giro === true || body.giro === "true" || body.giroOn === true || body.giroOn === "true") : rawSettings.giroOn,
                fearOn: (body.fear !== undefined || body.fearOn !== undefined) ? (body.fear === true || body.fear === "true" || body.fearOn === true || body.fearOn === "true") : rawSettings.fearOn,
            };

            // LÓGICA DE EMAILS DE SEGUIMIENTO Y EXPIRACIÓN DEL TRIAL
            const user = await prisma.user.findUnique({
                where: { id: purchase.userId }
            });
            if (user && user.email) {
                // 1. Email de finalización (trialExpirado = true)
                if (telemetry.trialExpirado && !rawSettings.expireEmailSent) {
                    await sendTrialExpiredEmail(user.email, purchase.botProduct.name, purchase.id);
                    updatedSettings.expireEmailSent = true;
                }
                // 2. Emails de progreso semanal (semana 1: 23 o 21 días, semana 2: 16 o 14 días, semana 3: 9 o 7 días, semana 4: 2 días)
                else if (!telemetry.trialExpirado && telemetry.diasRestantes > 0) {
                    if (telemetry.diasRestantes <= 2 && !(rawSettings.warnEmail2Sent || rawSettings.expireEmailSent)) {
                        await sendTrialProgressEmail(user.email, telemetry.diasRestantes, purchase.botProduct.name, purchase.id);
                        updatedSettings.warnEmail2Sent = true;
                    } else if (telemetry.diasRestantes <= 9 && telemetry.diasRestantes > 2 && !(rawSettings.warnEmail9Sent || rawSettings.warnEmail7Sent)) {
                        await sendTrialProgressEmail(user.email, telemetry.diasRestantes, purchase.botProduct.name, purchase.id);
                        updatedSettings.warnEmail9Sent = true;
                        updatedSettings.warnEmail7Sent = true;
                    } else if (telemetry.diasRestantes <= 16 && telemetry.diasRestantes > 9 && !(rawSettings.warnEmail16Sent || rawSettings.warnEmail14Sent)) {
                        await sendTrialProgressEmail(user.email, telemetry.diasRestantes, purchase.botProduct.name, purchase.id);
                        updatedSettings.warnEmail16Sent = true;
                        updatedSettings.warnEmail14Sent = true;
                    } else if (telemetry.diasRestantes <= 23 && telemetry.diasRestantes > 16 && !(rawSettings.warnEmail23Sent || rawSettings.warnEmail21Sent)) {
                        await sendTrialProgressEmail(user.email, telemetry.diasRestantes, purchase.botProduct.name, purchase.id);
                        updatedSettings.warnEmail23Sent = true;
                        updatedSettings.warnEmail21Sent = true;
                    }
                }
            }

            // ACTUALIZACIÓN REMOTA PRIORITARIA: Si hay un forceArmed pendiente, lo aplicamos y lo borramos
            if (rawSettings.forceArmed !== undefined) {
                updatedSettings.armed = rawSettings.forceArmed;
                delete updatedSettings.forceArmed;
            }

            const newMemories = {
                ...memories,
                [memoryKey]: {
                    ...specificMemory,
                    lkb: Number(body.lkb) || specificMemory.lkb || rawSettings.lkb,
                    casOn: updatedSettings.casOn,
                    giroOn: updatedSettings.giroOn,
                    b1_be: telemetry.b1_be || specificMemory.b1_be || rawSettings.b1_be,
                    b1_gar: telemetry.b1_gar || specificMemory.b1_gar || rawSettings.b1_gar,
                    b1_tra: telemetry.b1_tra || specificMemory.b1_tra || rawSettings.b1_tra,
                    b2_be: telemetry.b2_be || specificMemory.b2_be || rawSettings.b2_be,
                    b2_gar: telemetry.b2_gar || specificMemory.b2_gar || rawSettings.b2_gar,
                    b2_tra: telemetry.b2_tra || specificMemory.b2_tra || rawSettings.b2_tra,
                    gr_be: telemetry.gr_be || specificMemory.gr_be || rawSettings.gr_be,
                    gr_gar: telemetry.gr_gar || specificMemory.gr_gar || rawSettings.gr_gar,
                    gr_tra: telemetry.gr_tra || specificMemory.gr_tra || rawSettings.gr_tra,
                }
            };
            updatedSettings.memories = newMemories;

            currentSettings = await prisma.botSettings.upsert({
                where: { purchaseId_account: { purchaseId: officialPurchaseId, account: String(account) } },
                update: { settings: JSON.stringify(updatedSettings) },
                create: { purchaseId: officialPurchaseId, account: String(account), settings: JSON.stringify(updatedSettings) }
            });

            if (updatedSettings.pendingCmd && updatedSettings.pendingCmd !== "NONE" && currentSettings) {
                await prisma.botSettings.update({
                    where: { id: currentSettings.id },
                    data: { settings: JSON.stringify({ ...updatedSettings, pendingCmd: "NONE" }) }
                });
            }
        } catch (sErr) {
            console.error("Error syncing settings/telemetry:", sErr);
        }

        const parsedSettings = currentSettings ? (typeof currentSettings.settings === 'string' ? JSON.parse(currentSettings.settings) : currentSettings.settings) : DEFAULT_SETTINGS;
        return NextResponse.json({ 
            success: true, 
            settings: parsedSettings,
            cmd: parsedSettings.pendingCmd || "NONE"
        });
    } catch (err: any) {
        console.error("Sync Positions Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
