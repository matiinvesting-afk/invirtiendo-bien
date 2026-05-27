import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nombre, email, telefono, nivel, interes,
            utm_source, utm_medium, utm_campaign, utm_content, utm_term } = body;

    if (!nombre || nombre.trim().length < 2)
      return NextResponse.json({ ok: false, error: "Nombre inválido" }, { status: 400 });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return NextResponse.json({ ok: false, error: "Email inválido" }, { status: 400 });
    if (!nivel)
      return NextResponse.json({ ok: false, error: "Selecciona tu nivel" }, { status: 400 });
    if (!interes)
      return NextResponse.json({ ok: false, error: "Selecciona un tema" }, { status: 400 });

    const ip = req.headers.get("x-forwarded-for") ?? null;

    const { error: dbError } = await supabaseAdmin.from("registros_curso").insert({
      nombre: nombre.trim(),
      email:  email.toLowerCase().trim(),
      telefono: telefono || null,
      nivel, interes,
      utm_source: utm_source || null,
      utm_medium: utm_medium || null,
      utm_campaign: utm_campaign || null,
      utm_content: utm_content || null,
      utm_term: utm_term || null,
      ip,
    });

    if (dbError) {
      if (dbError.code === "23505")
        return NextResponse.json({ ok: false, error: "Ya estás registrado con ese correo." }, { status: 409 });
      throw dbError;
    }

    // Enviar a Zapier
    try {
      await fetch("https://hooks.zapier.com/hooks/catch/25257036/4o79kee/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          email: email.toLowerCase().trim(),
          telefono: telefono || "",
          nivel,
          interes,
        }),
      });
    } catch (e) {
      console.error("Zapier error:", e);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: "Error interno. Intenta nuevamente." }, { status: 500 });
  }
}
