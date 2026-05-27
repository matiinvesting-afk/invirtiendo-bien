import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function Gracias() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0] flex flex-col" style={{ fontFamily: "'DM Sans',Helvetica,sans-serif" }}>
      <nav className="border-b border-white/[0.08] py-3.5 px-5">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <span className="text-white/70 uppercase tracking-[0.14em] text-[0.85rem]" style={{ fontFamily: "Georgia,serif" }}>Invirtiendo Bien</span>
        </div>
      </nav>
      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center mx-auto mb-8">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-5 bg-white/15" />
            <span className="text-white/30 text-[0.62rem] tracking-[0.22em] uppercase font-medium">¡Registro exitoso!</span>
            <div className="h-px w-5 bg-white/15" />
          </div>
          <h1 className="text-4xl md:text-5xl font-medium leading-tight mb-4" style={{ fontFamily: "Georgia,serif" }}>
            Bienvenido a<br /><em className="text-white">Invirtiendo Bien</em>
          </h1>
          <p className="text-white/45 font-light mb-2">Revisa tu correo — te enviamos el acceso y los próximos pasos.</p>
          <p className="text-white/25 text-sm font-light mb-10">Si no ves el correo, revisa tu carpeta de spam.</p>
          <div className="bg-[#111111] border border-white/[0.08] p-8 mb-8">
            <p className="text-white/30 text-[0.62rem] tracking-[0.18em] uppercase font-medium mb-3">Paso siguiente</p>
            <h2 className="text-2xl font-medium mb-3 text-white" style={{ fontFamily: "Georgia,serif" }}>Únete a la comunidad</h2>
            <p className="text-white/40 text-sm font-light mb-6 leading-relaxed">Análisis de mercado, ideas de inversión y respuestas en tiempo real.</p>
            <a href="https://chat.whatsapp.com/LOtBMC7lmgt7I2YVEN2SXo" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white font-medium text-xs tracking-[0.1em] uppercase px-8 py-4 transition-all hover:bg-[#1ebe5d]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.533 5.842L.057 23.486l5.797-1.523A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.798 9.798 0 01-5.032-1.388l-.361-.214-3.74.983.998-3.648-.235-.374A9.787 9.787 0 012.182 12c0-5.414 4.404-9.818 9.818-9.818s9.818 4.404 9.818 9.818-4.404 9.818-9.818 9.818z"/>
              </svg>
              Unirme al Grupo de WhatsApp
            </a>
          </div>
          <Link href="/curso-gratis" className="text-white/20 text-xs hover:text-white/45 transition-colors underline underline-offset-4">← Volver al inicio</Link>
        </div>
      </main>
    </div>
  );
}
