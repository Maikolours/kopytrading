import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ARTICLES_DATA } from "@/lib/constants/articles";

// Force dynamic rendering to avoid 404 in dev mode
export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const article = (ARTICLES_DATA as any)[slug];

    if (!article) return { title: "Artículo no encontrado" };

    const url = `https://www.kopytrading.com/articulos/${slug}`;
    const imageUrl = article.image ? `https://www.kopytrading.com${article.image}` : "https://www.kopytrading.com/og-image.png";

    return {
        title: `${article.title} | KopyTrading Blog`,
        description: article.metaDescription,
        keywords: article.keywords ? article.keywords.join(", ") : "Trading, MT5, Forex, Oro",
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: article.title,
            description: article.metaDescription,
            url: url,
            siteName: "KopyTrading",
            type: "article",
            publishedTime: article.date,
            images: [
                {
                    url: imageUrl,
                    alt: article.title,
                }
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.metaDescription,
            images: [imageUrl],
        }
    };
}

export default async function ArticuloDetallePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = (ARTICLES_DATA as any)[slug];
    if (!article) notFound();

    const contentBlocks = article.content.split('\n\n');
    const articleUrl = `https://www.kopytrading.com/articulos/${slug}`;
    const articleImageUrl = article.image ? `https://www.kopytrading.com${article.image}` : "https://www.kopytrading.com/og-image.png";

    return (
        <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050510]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        "headline": article.title,
                        "description": article.metaDescription,
                        "image": articleImageUrl,
                        "url": articleUrl,
                        "author": {
                            "@type": "Person",
                            "name": "Maikolours"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "KopyTrading",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://www.kopytrading.com/logo-kopytrading.png"
                            }
                        },
                        "mainEntityOfPage": {
                            "@type": "WebPage",
                            "@id": articleUrl
                        },
                        "datePublished": article.date || "2026-01-01",
                        "dateModified": article.date || "2026-01-01"
                    })
                }}
            />
            {article.faqs && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            "mainEntity": article.faqs.map((faq: any) => ({
                                "@type": "Question",
                                "name": faq.question,
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": faq.answer
                                }
                            }))
                        })
                    }}
                />
            )}
            {/* Background Accents */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand/10 blur-[180px] rounded-full mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
            
            <div className="max-w-3xl mx-auto relative z-10">
                <Link href="/articulos" className="text-brand-light hover:text-white transition-all text-sm flex items-center gap-2 mb-8 group w-fit">
                    <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> 
                    <span className="font-bold uppercase tracking-widest text-[10px]">Volver al Blog</span>
                </Link>

                {/* SEO-optimized header */}
                <header className="mb-10 text-center sm:text-left">
                    <div className="inline-block px-3 py-1 rounded-full bg-brand/10 border border-brand/20 mb-4">
                        <span className="text-[10px] font-black text-brand-light uppercase tracking-[0.2em]">{article.category}</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-black text-white mt-1 mb-6 leading-[1.2] tracking-normal drop-shadow-2xl">
                        {article.title}
                    </h1>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6 text-[11px] text-text-muted font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">✍️ Maikolours</span>
                        <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">⏱ {article.readTime}</span>
                    </div>
                </header>

                {/* Article content */}
                <article className="glass-card border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-14 space-y-8 sm:space-y-12 shadow-2xl relative overflow-hidden bg-white/[0.01]">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand to-transparent opacity-80" />
                    
                    {contentBlocks.map((block: string, i: number) => {
                        const trimmed = block.trim();
                        if (!trimmed) return null;

                        if (trimmed.startsWith('⚠️')) return (
                            <div key={i} className="relative group my-12">
                                <div className="absolute -inset-1 bg-gradient-to-r from-danger/30 to-orange-500/20 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-all duration-500" />
                                <div className="relative text-sm text-danger-light border border-danger/30 rounded-3xl px-8 py-7 bg-danger/[0.03] font-medium leading-relaxed shadow-xl">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="w-8 h-8 rounded-xl bg-danger/20 flex items-center justify-center text-lg shadow-lg">⚠️</span>
                                        <span className="text-xs font-black uppercase tracking-[0.2em] text-danger">Aviso de Riesgo Crítico</span>
                                    </div>
                                    <div className="pl-11 opacity-90">{trimmed.replace('⚠️', '').trim()}</div>
                                </div>
                            </div>
                        );
                        
                        // Image support from content
                        if (trimmed.includes('<img')) {
                             return <div key={i} dangerouslySetInnerHTML={{ __html: trimmed }} className="my-14 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-all hover:border-brand/40 hover:scale-[1.01] duration-700 bg-black/40" />;
                        }

                        // Headings
                        if (trimmed.startsWith('## ')) return <h2 key={i} className="text-2xl sm:text-4xl font-black text-white mt-16 mb-8 tracking-tight border-l-4 border-brand pl-6">{trimmed.replace('## ', '')}</h2>;
                        if (trimmed.startsWith('### ')) return <h3 key={i} className="text-lg sm:text-xl font-black text-brand-light mt-12 mb-6 tracking-normal flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-brand" /> {trimmed.replace('### ', '')}</h3>;
                        if (trimmed.startsWith('#### ')) return <h4 key={i} className="text-base sm:text-lg font-bold text-white mt-8 mb-4 tracking-normal border-b border-white/10 pb-2">{trimmed.replace('#### ', '')}</h4>;
                        if (trimmed.startsWith('---')) return <hr key={i} className="border-white/5 my-14" />;

                        // Lists
                        if (trimmed.match(/^(\d+\.|[-•✅❌])\s/m)) {
                            const items = trimmed.split('\n').filter((l: string) => l.trim());
                            return (
                                <ul key={i + 'ul'} className="space-y-6 my-10 pl-2">
                                    {items.map((item: string, li: number) => (
                                        <li key={li} className="text-slate-300 text-lg leading-relaxed flex items-start gap-5 group">
                                            <span className="mt-1 flex-shrink-0 w-8 h-8 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-xs font-black text-brand-light group-hover:bg-brand group-hover:text-white transition-all shadow-lg">{li + 1}</span>
                                            <span className="pt-1 opacity-90 group-hover:opacity-100 transition-opacity" dangerouslySetInnerHTML={{ __html: item.replace(/^(\d+\.\s?|[-•✅❌]\s?)/, '').replace(/\*\*([\s\S]*?)\*\*/g, '<strong class="text-white font-black hover:text-brand-light transition-colors">$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m: string, text: string, href: string) => href.startsWith('http') ? `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-brand-light hover:text-white font-bold underline decoration-brand/40 underline-offset-4 transition-all">${text} ↗</a>` : `<a href="${href}" class="text-brand-light hover:text-white font-bold underline decoration-brand/40 underline-offset-4 transition-all">${text}</a>`) }} />
                                        </li>
                                    ))}
                                </ul>
                            );
                        }

                        // Tables
                        if (trimmed.includes('|')) {
                            const rows = trimmed.split('\n').filter((r: string) => r.includes('|') && !r.match(/^\|[-\s|]+\|$/));
                            return (
                                <div key={i} className="my-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.01] shadow-2xl group/table">
                                    <table className="w-full text-sm">
                                        <tbody>
                                            {rows.map((row: string, ri: number) => (
                                                <tr key={ri} className={ri === 0 ? 'bg-white/5 border-b border-white/10' : 'border-b border-white/[0.03] hover:bg-brand/[0.02] transition-colors'}>
                                                    {row.split('|').filter((c: string) => c.trim()).map((cell: string, ci: number) => (
                                                        <td key={ci} className={`py-5 px-8 ${ri === 0 ? 'font-black text-brand-light text-[10px] uppercase tracking-[0.3em]' : 'text-slate-300'}`}>
                                                            <span dangerouslySetInnerHTML={{ __html: cell.trim().replace(/\*\*([\s\S]*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>') }} />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            );
                        }

                        // Paragraphs with bold and link handling
                        // Apply drop cap to the very first paragraph
                        const isFirstParagraph = i === 1 || (i === 0 && !trimmed.startsWith('#'));
                        return <p key={i} className={`text-slate-300 text-[17px] sm:text-[19px] leading-[1.8] font-normal mb-10 opacity-90 hover:opacity-100 transition-opacity ${isFirstParagraph ? 'first-letter:text-6xl first-letter:font-black first-letter:text-brand first-letter:mr-3 first-letter:float-left first-letter:leading-[0.85]' : ''}`} dangerouslySetInnerHTML={{
                            __html: trimmed
                                .replace(/\*\*([\s\S]*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
                                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m: string, text: string, href: string) => href.startsWith('http') ? `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-brand-light hover:text-white font-bold underline decoration-brand/40 underline-offset-4 transition-all hover:decoration-white">${text} ↗</a>` : `<a href="${href}" class="text-brand-light hover:text-white font-bold underline decoration-brand/40 underline-offset-4 transition-all hover:decoration-white">${text}</a>`)
                        }} />;
                    })}
                </article>

                {/* Preguntas Frecuentes (SEO + GEO) */}
                {article.faqs && article.faqs.length > 0 && (
                    <section className="mt-14 glass-card border border-white/10 rounded-[2rem] p-6 sm:p-10 space-y-6 bg-white/[0.015]">
                        <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-brand-light">Guía Rápida · Preguntas Frecuentes</span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Preguntas Clave sobre este Tema</h2>
                        </div>
                        <div className="space-y-4">
                            {article.faqs.map((faq: any, idx: number) => (
                                <details key={idx} className="group rounded-2xl border border-white/10 bg-black/30 p-5 open:border-brand/40 transition-all">
                                    <summary className="font-bold text-white text-sm sm:text-base cursor-pointer list-none flex items-center justify-between gap-4">
                                        <span>{faq.question}</span>
                                        <span className="text-brand-light text-xs font-black group-open:rotate-180 transition-transform shrink-0">▼</span>
                                    </summary>
                                    <p className="mt-3 pt-3 border-t border-white/5 text-sm text-slate-300 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </section>
                )}

                {/* Navigation Footer */}
                <div className="mt-12 flex justify-between items-center border-t border-white/5 pt-8 px-4">
                    <Link href="/articulos" className="text-brand-light hover:text-white transition-all text-sm flex items-center gap-2 group">
                        <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> 
                        <span className="font-bold uppercase tracking-widest text-[10px]">Volver al Blog</span>
                    </Link>
                    <a href="#" className="text-brand-light hover:text-white transition-all text-sm flex items-center gap-2 group">
                        <span className="font-bold uppercase tracking-widest text-[10px]">Volver al inicio</span>
                        <span className="group-hover:-translate-y-1 transition-transform inline-block">↑</span>
                    </a>
                </div>

                {/* CTA */}
                <div className="mt-24 relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-brand via-accent to-brand rounded-[3rem] blur opacity-10 group-hover:opacity-30 transition duration-1000 animate-pulse"></div>
                    <div className="relative glass-card border border-white/10 rounded-[3rem] p-12 sm:p-20 text-center overflow-hidden bg-black/40">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
                            <span className="text-[15rem] font-black italic select-none leading-none">VIP</span>
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl sm:text-5xl font-black text-white mb-6 uppercase italic tracking-tighter leading-none">¿Listo para operar como un <span className="text-brand-light">Profesional</span>?</h3>
                            <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">Únete a la élite del trading algorítmico. Accede a herramientas diseñadas para bancos y fondos de inversión, ahora en tu cuenta personal.</p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                                <Link href="/bots" className="w-full sm:w-auto inline-flex items-center justify-center px-12 py-6 rounded-2xl bg-brand text-white font-black text-xs uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(139,92,246,0.3)] hover:shadow-[0_0_60px_rgba(139,92,246,0.5)]">
                                    Ver Catálogo →
                                </Link>
                                <Link href="/bots/cmn9hf8yc0000vhbcq9hbxk0j" className="w-full sm:w-auto inline-flex items-center justify-center px-12 py-6 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all hover:border-white/30">
                                    🎁 Activar Demo 7 Días · 1$
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
