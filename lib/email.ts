export async function sendWelcomeEmail({ to, nombre }: { to: string; nombre: string }) {
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY!);
  const { data, error } = await resend.emails.send({
    from: `Invirtiendo Bien <${process.env.RESEND_FROM_EMAIL}>`,
    to: [to],
    subject: "¡Tu acceso al curso gratuito está listo!",
    html: `<div style="background:#0A0A0A;color:#F5F5F0;font-family:Helvetica,sans-serif;padding:40px;max-width:520px;margin:0 auto;">
      <div style="background:#fff;display:inline-block;padding:8px 14px;margin-bottom:20px;">
        <span style="font-size:1.1rem;font-weight:700;color:#000;">IB</span>
      </div>
      <h1 style="font-family:Georgia,serif;font-size:1.8rem;margin-bottom:12px;">¡Hola, ${nombre}! 👋</h1>
      <p style="color:rgba(245,245,240,0.7);line-height:1.7;margin-bottom:16px;">Tu registro fue exitoso. Estás un paso más cerca de invertir con conocimiento real.</p>
      <a href="${process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL}" style="background:#fff;color:#000;padding:14px 28px;text-decoration:none;font-weight:600;font-size:0.85rem;display:inline-block;margin:20px 0;">
        Unirme al Grupo WhatsApp →
      </a>
      <p style="color:rgba(245,245,240,0.3);font-size:0.75rem;margin-top:32px;">© 2025 Invirtiendo Bien · Finanzas e Inversiones</p>
    </div>`,
  });
  if (error) throw error;
  return data;
}
