import { useRef, useState } from 'react';
import {
  RefreshCw,
  RotateCw,
  Globe,
  Mail,
  Github,
  MapPin,
  ExternalLink,
  Pointer,
} from 'lucide-react';

type Flare = { id: number; x: number; y: number };

export default function App() {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [flares, setFlares] = useState<Flare[]>([]);
  const flareId = useRef(0);
  const lastFlare = useRef(0);

  const MAX_TILT = 8;

  const handleMove = (clientX: number, clientY: number, target: HTMLElement) => {
    const rect = target.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - py) * MAX_TILT * 2,
      y: (px - 0.5) * MAX_TILT * 2,
    });

    const now = performance.now();
    if (now - lastFlare.current > 90) {
      lastFlare.current = now;
      const id = ++flareId.current;
      setFlares((prev) => [...prev.slice(-14), { id, x: px * 100, y: py * 100 }]);
      setTimeout(() => {
        setFlares((prev) => prev.filter((f) => f.id !== id));
      }, 900);
    }
  };

  const handleReset = () => setTilt({ x: 0, y: 0 });

  const openLink = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openMail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = 'mailto:dise%C3%B1owebsalma@gmail.com';
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0c] font-sans text-white flex flex-col items-center justify-center p-6">
      {/* Fondo ambiental */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121216] via-[#0a0a0c] to-[#050506]" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 h-[70vh] w-[90vw] max-w-4xl rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.08),transparent)] blur-3xl" />
      <div className="absolute -bottom-1/4 right-0 h-[60vh] w-[70vw] max-w-3xl rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.05),transparent)] blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Tarjeta */}
      <div
        className="relative [perspective:1600px]"
        onMouseLeave={handleReset}
        onTouchEnd={handleReset}
      >
        <div
          className="relative h-[30rem] w-[21rem] sm:h-[32rem] sm:w-[23rem] transition-transform duration-200 ease-out [transform-style:preserve-3d] cursor-pointer select-none"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)`,
          }}
          onMouseMove={(e) =>
            handleMove(e.clientX, e.clientY, e.currentTarget as HTMLElement)
          }
          onTouchMove={(e) => {
            const t = e.touches[0];
            if (t) handleMove(t.clientX, t.clientY, e.currentTarget as HTMLElement);
          }}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) return;
            setFlipped((f) => !f);
          }}
        >
          {/* Brillo sutil */}
          <div
            className="absolute inset-0 z-10 rounded-3xl pointer-events-none [transform:translateZ(1px)]"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.10) 0%, transparent 60%)',
              opacity: tilt.x || tilt.y ? 1 : 0.5,
              transition: 'opacity 300ms',
            }}
          />

          {/* Destellos al mover el ratón */}
          {flares.map((f) => (
            <div
              key={f.id}
              className="absolute z-20 h-1 w-1 rounded-full bg-white pointer-events-none [transform:translateZ(60px)]"
              style={{
                left: `${f.x}%`,
                top: `${f.y}%`,
                animation: 'flare 900ms ease-out forwards',
                boxShadow: '0 0 6px 2px rgba(255,255,255,0.7)',
              }}
            />
          ))}

          {/* CARA FRONTAL */}
          <div className="absolute inset-0 rounded-3xl border border-white/10 [backface-visibility:hidden] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] bg-[#0c0c0f] overflow-hidden">
            <div className="absolute inset-[3px] rounded-[20px] border border-[#d4af37]/40 pointer-events-none" />
            <div className="absolute inset-[6px] rounded-[16px] border border-cyan-400/20 pointer-events-none" />

            {/* Esquinas ornamentales */}
            <div className="absolute top-5 left-5 h-8 w-8 border-t-2 border-l-2 border-[#d4af37]/60 rounded-tl-md" />
            <div className="absolute top-5 right-5 h-8 w-8 border-t-2 border-r-2 border-[#d4af37]/60 rounded-tr-md" />
            <div className="absolute bottom-5 left-5 h-8 w-8 border-b-2 border-l-2 border-[#d4af37]/60 rounded-bl-md" />
            <div className="absolute bottom-5 right-5 h-8 w-8 border-b-2 border-r-2 border-[#d4af37]/60 rounded-br-md" />

            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />

            <div className="relative h-full flex flex-col items-center justify-center px-8 text-center [transform:translateZ(50px)]">
              <p className="text-[11px] tracking-[0.55em] text-[#d4af37] mb-4 uppercase pl-[0.55em]">
                Salma Fatmi
              </p>
              <h1 className="relative text-7xl font-serif font-bold bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent tracking-tight drop-shadow-[0_2px_20px_rgba(212,175,55,0.25)]">
                SF
              </h1>
              <div className="my-6 flex items-center gap-3">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
                <div className="h-1.5 w-1.5 rotate-45 bg-[#d4af37]" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
              </div>
              <p className="text-sm text-white/70 tracking-[0.25em] uppercase pl-[0.25em]">
                Desarrollo de Webs y Cartas QR
              </p>
            </div>

            <div className="absolute bottom-6 left-6 [transform:translateZ(50px)] text-white/40">
              <RotateCw size={16} strokeWidth={1.5} />
            </div>
          </div>

          {/* CARA TRASERA */}
          <div className="absolute inset-0 rounded-3xl border border-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] bg-[#0c0c0f] overflow-hidden">
            <div className="absolute inset-[3px] rounded-[20px] border border-[#d4af37]/40 pointer-events-none" />
            <div className="absolute inset-[6px] rounded-[16px] border border-cyan-400/20 pointer-events-none" />

            <div className="absolute top-5 left-5 h-8 w-8 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-md" />
            <div className="absolute top-5 right-5 h-8 w-8 border-t-2 border-r-2 border-cyan-400/50 rounded-tr-md" />
            <div className="absolute bottom-5 left-5 h-8 w-8 border-b-2 border-l-2 border-cyan-400/50 rounded-bl-md" />
            <div className="absolute bottom-5 right-5 h-8 w-8 border-b-2 border-r-2 border-cyan-400/50 rounded-br-md" />

            <div className="relative h-full flex flex-col px-7 pt-9 pb-7 [transform:translateZ(50px)]">
              <div>
                <h2 className="font-serif text-xl font-semibold text-white">
                  Salma Fatmi
                  <span className="text-[#d4af37]"> · </span>
                  <span className="text-white/80 font-normal">Diseño Web Local</span>
                </h2>
                <div className="mt-2 flex items-start gap-2 text-white/50">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-cyan-400/80" />
                  <p className="text-xs leading-relaxed tracking-wide">
                    Talayuela, Navalmoral de la Mata y alrededores
                  </p>
                </div>
              </div>

              <div className="my-5 flex items-center gap-2">
                <span className="h-px flex-1 bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
                <div className="h-1 w-1 rotate-45 bg-[#d4af37]/70" />
                <span className="h-px w-6 bg-cyan-400/40" />
              </div>

              <div className="flex flex-col gap-3.5 mt-auto">
                <a
                  href="https://salmafatmi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => openLink(e, 'https://salmafatmi.vercel.app/')}
                  className="group relative flex items-center justify-center gap-2.5 rounded-xl border border-[#d4af37]/60 bg-gradient-to-r from-[#d4af37]/15 via-[#d4af37]/25 to-[#d4af37]/15 px-4 py-3.5 text-sm font-semibold tracking-wider text-[#f5d878] uppercase transition-all duration-300 hover:bg-[#d4af37]/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:border-[#d4af37] active:scale-[0.97]"
                >
                  <Globe size={16} className="text-[#d4af37]" />
                  Ver mi Web y Ejemplos
                  <ExternalLink
                    size={12}
                    className="absolute right-3 opacity-40 group-hover:opacity-90 transition-opacity"
                  />
                </a>

                <a
                  href="mailto:dise%C3%B1owebsalma@gmail.com"
                  onClick={openMail}
                  className="group flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm font-medium tracking-wider text-white/85 uppercase transition-all duration-300 hover:bg-white/[0.09] hover:border-white/30 active:scale-[0.97]"
                >
                  <Mail size={16} className="text-cyan-400/90" />
                  Enviar Correo
                </a>

                <a
                  href="https://github.com/sfatmif02-star"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => openLink(e, 'https://github.com/sfatmif02-star')}
                  className="group flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm font-medium tracking-wider text-white/85 uppercase transition-all duration-300 hover:bg-white/[0.09] hover:border-white/30 active:scale-[0.97]"
                >
                  <Github size={16} className="text-white/80" />
                  Ver GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Texto de ayuda */}
      <div className="relative mt-10 flex items-center gap-2 text-white/45 text-xs tracking-[0.3em] uppercase">
        <Pointer size={13} className="text-[#d4af37]/70" />
        <span>Toca la tarjeta para darle la vuelta</span>
        <RefreshCw size={13} className="text-cyan-400/60" />
      </div>
    </div>
  );
}
