import { NextResponse } from "next/server";

// Endpoint deshabilitado por seguridad en producción.
export async function POST() {
    return NextResponse.json(
        { error: "Endpoint deshabilitado en producción." },
        { status: 403 }
    );
}
