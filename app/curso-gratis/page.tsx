import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { RegistroForm } from "@/components/RegistroForm";

const topics = [
  { title: "Finanzas personales",  desc: "Presupuesto, ahorro y cómo estructurar tu dinero para empezar a invertir" },
  { title: "Mercado de capitales", desc: "Acciones, ETFs e índices bursátiles explicados con claridad" },
  { title: "Plataformas",          desc: "Cómo elegir y usar los brokers y apps para empezar a operar" },
];

export default function CursoGratis() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0]" style={{ fontFamily: "'DM Sans',Helvetica,sans-serif" }}>
      <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0A0A0A]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-white/70 uppercase tracking-[0.14em] text-[0.85rem]" style={{ fontFamily: "Georgia,serif" }}>Invirtiendo Bien</span>
          </div>
          <span className="border border-white/25 text-white/55 text-[0.62rem] font-medium tracking-[0.14em] uppercase px-3 py-1.5">Curso Gratis</span>
        </div>
      </nav>
      <section className="max-w-2xl mx-auto px-5 pt-20 pb-14 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-6 bg-white/20" />
          <span className="text-white/35 text-[0.62rem] font-medium tracking-[0.22em] uppercase">Curso Gratuito · Inversiones desde cero</span>
          <div className="h-px w-6 bg-white/20" />
        </div>
        <h1 className="text-5xl md:text-6xl font-medium leading-[1.1] tracking-tight mb-5" style={{ fontFamily: "Georgia,serif" }}>
          Invierte con conocimiento real.<br /><em className="text-white">No con suerte.</em>
        </h1>
        <p className="text-white/50 text-base font-light max-w-md mx-auto mb-12">
          Aprende las bases para analizar acciones, entender el mercado y tomar decisiones con una estrategia más clara.
        </p>
        <div className="flex items-center justify-center gap-12 flex-wrap pb-12 border-b border-white/[0.08]">
          {[["100%","Gratuito"],["7","Módulos"],["0","Jerga innecesaria"]].map(([n,l])=>(
            <div key={l} className="text-center">
              <p className="text-3xl font-medium text-white leading-none" style={{ fontFamily: "Georgia,serif" }}>{n}</p>
              <p className="text-white/35 text-[0.62rem] uppercase tracking-widest mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-5 pb-16">
        <p className="text-white/30 text-[0.62rem] font-medium tracking-[0.22em] uppercase mb-3">Lo que aprenderás</p>
        <h2 className="text-3xl font-medium mb-8" style={{ fontFamily: "Georgia,serif" }}>Del ahorro a la inversión,<br />paso a paso</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/[0.08] mb-16">
          {topics.map((t,i)=>(
            <div key={i} className={["p-6 bg-[#111111] hover:bg-[#181818] transition-colors",
              i<2?"sm:border-r border-white/[0.08]":"",
              i<topics.length-1?"border-b sm:border-b-0 border-white/[0.08]":""].join(" ")}>
              <span className="text-white/25 text-lg mb-3 block">◈</span>
              <p className="text-lg font-medium mb-1.5 text-white" style={{ fontFamily: "Georgia,serif" }}>{t.title}</p>
              <p className="text-white/40 text-sm font-light leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
        <div className="max-w-md mx-auto">
          <div className="border border-white/[0.08] bg-[#111111] p-8 md:p-10">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-medium mb-2 text-white" style={{ fontFamily: "Georgia,serif" }}>Quiero mi lugar gratuito</h3>
              <p className="text-white/35 text-sm font-light">Completa el formulario y recibe acceso inmediato</p>
            </div>
            <Suspense><RegistroForm /></Suspense>
          </div>
        </div>
      </section>
      <footer className="border-t border-white/[0.08] py-8 text-center">
        <div className="flex justify-center mb-4"><Logo size="sm" /></div>
        <p className="text-white/20 text-xs">© 2025 Invirtiendo Bien · Finanzas e Inversiones</p>
      </footer>
    </div>
  );
}
