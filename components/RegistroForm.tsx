"use client";
import { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function RegistroForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [d, setD] = useState({ nombre:"", email:"", telefono:"", nivel:"", interes:"" });
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string,boolean>>({});
  const utm = useRef({
    utm_source: searchParams.get("utm_source")||"",
    utm_medium: searchParams.get("utm_medium")||"",
    utm_campaign: searchParams.get("utm_campaign")||"",
    utm_content: searchParams.get("utm_content")||"",
    utm_term: searchParams.get("utm_term")||"",
  });
  function validate(f: typeof d) {
    const e: Record<string,string> = {};
    if (!f.nombre || f.nombre.trim().length < 2) e.nombre = "Ingresa tu nombre completo";
    if (!f.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Ingresa un correo válido";
    if (f.telefono && f.telefono.replace(/\D/g,"").length < 7) e.telefono = "Teléfono inválido";
    if (!f.nivel) e.nivel = "Selecciona tu nivel";
    if (!f.interes) e.interes = "Selecciona un tema";
    return e;
  }
  function onChange(e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) {
    const next = {...d, [e.target.name]: e.target.value};
    setD(next);
    if (touched[e.target.name]) setErrors(validate(next));
  }
  function onBlur(e: React.FocusEvent<HTMLInputElement|HTMLSelectElement>) {
    setTouched(t => ({...t, [e.target.name]: true}));
    setErrors(validate(d));
  }
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({nombre:true,email:true,telefono:true,nivel:true,interes:true});
    const errs = validate(d);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/registro", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({...d, ...utm.current}),
      });
      const json = await res.json();
      if (res.ok || res.status === 409) { router.push("/gracias"); return; }
      setErrors({ general: json.error || "Error al enviar. Intenta nuevamente." });
    } catch {
      setErrors({ general: "Error de conexión. Intenta nuevamente." });
    } finally { setLoading(false); }
  }
  const inp = (name: string) =>
    `w-full bg-[#181818] border px-4 py-3 text-[#F5F5F0] text-sm font-light outline-none transition-colors placeholder-white/20 appearance-none ${touched[name]&&errors[name]?"border-red-500/60":"border-white/10 focus:border-white/40"}`;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {[
        {name:"nombre",   label:"Nombre completo *",    type:"text",  placeholder:"Ej: María González"},
        {name:"email",    label:"Correo electrónico *", type:"email", placeholder:"tu@correo.com"},
        {name:"telefono", label:"WhatsApp / Teléfono",  type:"tel",   placeholder:"+56 9 1234 5678"},
      ].map(({name,label,type,placeholder})=>(
        <div key={name}>
          <label className="block text-[0.67rem] font-medium tracking-[0.12em] uppercase text-white/40 mb-1.5">{label}</label>
          <input name={name} type={type} value={d[name as keyof typeof d]}
            onChange={onChange} onBlur={onBlur} placeholder={placeholder} className={inp(name)} />
          {touched[name]&&errors[name]&&<p className="text-red-400 text-xs mt-1">{errors[name]}</p>}
        </div>
      ))}
      {[
        {name:"nivel", label:"Nivel de experiencia *", opts:[
          {v:"principiante",l:"Principiante — nunca he invertido"},
          {v:"basico",      l:"Básico — tengo algo de conocimiento"},
          {v:"intermedio",  l:"Intermedio — ya invierto algo"},
          {v:"avanzado",    l:"Avanzado — quiero perfeccionar"},
        ]},
        {name:"interes", label:"Tema de mayor interés *", opts:[
          {v:"bolsa",              l:"Bolsa de valores y ETFs"},
          {v:"cripto",             l:"Criptomonedas"},
          {v:"finanzas-personales",l:"Finanzas personales"},
          {v:"retiro",             l:"Jubilación y retiro"},
        ]},
      ].map(({name,label,opts})=>(
        <div key={name}>
          <label className="block text-[0.67rem] font-medium tracking-[0.12em] uppercase text-white/40 mb-1.5">{label}</label>
          <div className="relative">
            <select name={name} value={d[name as keyof typeof d]}
              onChange={onChange} onBlur={onBlur} className={`${inp(name)} cursor-pointer`}>
              <option value="">Selecciona...</option>
              {opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 text-xs pointer-events-none">↓</span>
          </div>
          {touched[name]&&errors[name]&&<p className="text-red-400 text-xs mt-1">{errors[name]}</p>}
        </div>
      ))}
      {errors.general&&<div className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400 text-sm">{errors.general}</div>}
      <button type="submit" disabled={loading}
        className="w-full bg-white text-black font-medium text-xs tracking-[0.15em] uppercase py-4 mt-2 transition-all hover:bg-white/85 disabled:opacity-50 active:scale-[0.99]">
        {loading?(
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Procesando...
          </span>
        ):"Acceder al Curso Gratis →"}
      </button>
      <p className="text-center text-white/25 text-[0.67rem]">🔒 Tu información es privada. No enviamos spam.</p>
    </form>
  );
}
