'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface Molecule {
  type: 'A' | 'B' | 'C';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

interface Flash {
  x: number;
  y: number;
  life: number;
}

export default function KineticsHeroVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [temp, setTemp] = useState<number>(300);
  const [conc, setConc] = useState<number>(0.5);
  const [hasCatalyst, setHasCatalyst] = useState<boolean>(false);
  const [effectiveCollisions, setEffectiveCollisions] = useState<number>(0);

  const moleculesRef = useRef<Molecule[]>([]);
  const flashesRef = useRef<Flash[]>([]);
  const tempRef = useRef<number>(temp);
  const catalystRef = useRef<boolean>(hasCatalyst);

  useEffect(() => {
    tempRef.current = temp;
  }, [temp]);

  useEffect(() => {
    catalystRef.current = hasCatalyst;
  }, [hasCatalyst]);

  // Perhitungan Energi Aktivasi & Laju Reaksi (M/s)
  const ea = hasCatalyst ? 25 : 50;
  const k = 0.1 * Math.pow(2, (temp - 300) / 50) * (hasCatalyst ? 2.2 : 1);
  const rate = (k * conc).toFixed(2);

  const createMolecules = useCallback((currentConc: number, currentTemp: number) => {
    const canvas = canvasRef.current;
    const width = canvas?.width || 420;
    const height = canvas?.height || 195;

    const nextMolecules: Molecule[] = [];
    const countA = Math.max(6, Math.round(currentConc * 14));
    const countB = Math.max(8, Math.round(currentConc * 18));
    const speedFactor = (currentTemp / 300) * 1.4;

    for (let i = 0; i < countA; i++) {
      const angle = Math.random() * Math.PI * 2;
      nextMolecules.push({
        type: 'A',
        x: 20 + Math.random() * Math.max(40, width - 40),
        y: 26 + Math.random() * Math.max(40, height - 52),
        vx: Math.cos(angle) * speedFactor,
        vy: Math.sin(angle) * speedFactor,
        size: 7,
      });
    }

    for (let i = 0; i < countB; i++) {
      const angle = Math.random() * Math.PI * 2;
      nextMolecules.push({
        type: 'B',
        x: 20 + Math.random() * Math.max(40, width - 40),
        y: 26 + Math.random() * Math.max(40, height - 52),
        vx: Math.cos(angle) * speedFactor * 1.15,
        vy: Math.sin(angle) * speedFactor * 1.15,
        size: 6,
      });
    }

    moleculesRef.current = nextMolecules;
    flashesRef.current = [];
    setEffectiveCollisions(0);
  }, []);

  useEffect(() => {
    createMolecules(conc, temp);
  }, [conc, createMolecules]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeSim = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeSim();
    const observer = new ResizeObserver(resizeSim);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    let animId: number;
    let pendingHits = 0;

    const step = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Grid tipis latar simulator
      ctx.strokeStyle = 'rgba(201, 181, 224, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 24) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const currentTemp = tempRef.current;
      const isCat = catalystRef.current;
      const speedScale = currentTemp / 300;
      const molecules = moleculesRef.current;
      const flashes = flashesRef.current;

      for (let i = 0; i < molecules.length; i++) {
        const m = molecules[i];
        m.x += m.vx * speedScale;
        m.y += m.vy * speedScale;

        if (m.x <= 4) {
          m.x = 4;
          m.vx *= -1;
        } else if (m.x >= width - m.size - 4) {
          m.x = width - m.size - 4;
          m.vx *= -1;
        }

        if (m.y <= 4) {
          m.y = 4;
          m.vy *= -1;
        } else if (m.y >= height - m.size - 4) {
          m.y = height - m.size - 4;
          m.vy *= -1;
        }

        if (m.type === 'A') {
          for (let j = 0; j < molecules.length; j++) {
            const other = molecules[j];
            if (other.type === 'B') {
              const dx = m.x - other.x;
              const dy = m.y - other.y;
              const dist = Math.hypot(dx, dy);

              if (dist < m.size + other.size) {
                const tvx = m.vx;
                const tvy = m.vy;
                m.vx = other.vx;
                m.vy = other.vy;
                other.vx = tvx;
                other.vy = tvy;

                const threshold = (isCat ? 0.38 : 0.14) * speedScale;
                if (Math.random() < threshold) {
                  other.type = 'C';
                  pendingHits++;
                  flashes.push({ x: m.x, y: m.y, life: 12 });
                }
              }
            }
          }
        }

        if (m.type === 'A') ctx.fillStyle = '#C9B5E0';
        else if (m.type === 'B') ctx.fillStyle = '#6061B6';
        else ctx.fillStyle = '#FCF9EC';

        ctx.fillRect(Math.round(m.x), Math.round(m.y), m.size, m.size);
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        ctx.strokeStyle = `rgba(252, 249, 236, ${f.life / 12})`;
        ctx.strokeRect(Math.round(f.x - 4), Math.round(f.y - 4), 14, 14);
        f.life--;
        if (f.life <= 0) flashes.splice(i, 1);
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    const syncInterval = setInterval(() => {
      if (pendingHits > 0) {
        const add = pendingHits;
        pendingHits = 0;
        setEffectiveCollisions((prev) => prev + add);
      }
    }, 300);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(syncInterval);
      observer.disconnect();
    };
  }, []);

  const handleReset = () => {
    setTemp(300);
    setConc(0.5);
    setHasCatalyst(false);
    createMolecules(0.5, 300);
  };

  return (
    <div className="bg-[#00105B] text-[#FCF9EC] border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-[#00105B] p-5 flex flex-col gap-3 h-full justify-between">
      {/* Header Simulator */}
      <div className="flex flex-wrap justify-between items-start gap-3">
        <div className="font-mono text-[0.88rem] font-extrabold tracking-[0.04em] flex items-center gap-2">
          <span className="w-[9px] h-[9px] bg-[#C9B5E0] inline-block" />
          <span>SIMULATOR TEORI TUMBUKAN &amp; LAJU</span>
        </div>
        <div className="font-mono text-[0.7rem] text-[#C9B5E0] border border-[#C9B5E0]/45 bg-[#6061B6]/20 px-2.5 py-1">
          CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l)
        </div>
      </div>

      {/* Stage Canvas */}
      <div className="relative h-[195px] border border-[#C9B5E0]/45 bg-[#000B42] flex flex-col">
        <div className="absolute top-2 left-2 z-10 flex items-center gap-2.5 bg-[#00105B]/85 border border-[#C9B5E0]/40 px-2 py-1 font-mono text-[0.65rem]">
          <span className="flex items-center gap-1">
            <span className="w-[7px] h-[7px] bg-[#C9B5E0] inline-block" /> A: CaCO₃
          </span>
          <span className="flex items-center gap-1">
            <span className="w-[7px] h-[7px] bg-[#6061B6] inline-block" /> B: HCl
          </span>
          <span className="flex items-center gap-1">
            <span className="w-[7px] h-[7px] bg-[#FCF9EC] inline-block" /> C: CO₂
          </span>
        </div>

        <canvas ref={canvasRef} className="w-full h-full block" />

        <div
          className={`absolute bottom-2 right-2 z-10 border border-[#C9B5E0]/45 px-2 py-0.5 font-mono text-[0.65rem] ${hasCatalyst
              ? 'bg-[#6061B6] text-[#FCF9EC] font-bold'
              : 'bg-[#00105B]/85 text-[#C9B5E0]'
            }`}
        >
          {hasCatalyst ? 'Katalis Aktif (-25 kJ/mol)' : 'Katalis Non-Aktif'}
        </div>
      </div>

      {/* Metrik 3 Kolom */}
      <div className="grid grid-cols-3 gap-2 font-mono">
        <div className="border border-[#C9B5E0]/40 bg-[#6061B6]/15 px-2.5 py-2 text-center">
          <span className="block text-[0.62rem] text-[#C9B5E0] uppercase mb-0.5">
            Energi Aktivasi (Ea)
          </span>
          <span className="text-[0.95rem] font-extrabold text-[#FCF9EC]">
            {ea} kJ/mol
          </span>
        </div>
        <div className="border border-[#C9B5E0]/40 bg-[#6061B6]/15 px-2.5 py-2 text-center">
          <span className="block text-[0.62rem] text-[#C9B5E0] uppercase mb-0.5">
            Tumbukan Efektif
          </span>
          <span className="text-[0.95rem] font-extrabold text-[#FCF9EC]">
            {effectiveCollisions}
          </span>
        </div>
        <div className="border border-[#C9B5E0]/40 bg-[#6061B6]/15 px-2.5 py-2 text-center">
          <span className="block text-[0.62rem] text-[#C9B5E0] uppercase mb-0.5">
            Laju Reaksi (v)
          </span>
          <span className="text-[0.95rem] font-extrabold text-[#FCF9EC]">
            {rate} M/s
          </span>
        </div>
      </div>

      {/* Kontrol Slider */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border border-[#C9B5E0]/40 px-3 py-2.5 font-mono">
        <div>
          <label className="flex justify-between text-[0.7rem] text-[#C9B5E0] mb-1.5">
            <span>Suhu (T)</span>
            <span>
              {temp} K ({temp - 273}°C)
            </span>
          </label>
          <input
            type="range"
            min={273}
            max={473}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-[#C9B5E0] cursor-pointer"
          />
        </div>

        <div>
          <label className="flex justify-between text-[0.7rem] text-[#C9B5E0] mb-1.5">
            <span>Konsentrasi [M]</span>
            <span>{conc.toFixed(1)} M</span>
          </label>
          <input
            type="range"
            min={0.1}
            max={2.0}
            step={0.1}
            value={conc}
            onChange={(e) => setConc(Number(e.target.value))}
            className="w-full accent-[#C9B5E0] cursor-pointer"
          />
        </div>
      </div>

      {/* Tombol Katalis & Reset */}
      <div className="grid grid-cols-[1fr_42px] gap-2 font-mono">
        <button
          type="button"
          onClick={() => setHasCatalyst((prev) => !prev)}
          className="bg-[#6061B6] hover:bg-[#C9B5E0] text-[#FCF9EC] hover:text-[#00105B] border border-[#C9B5E0] py-2 px-3 text-[0.72rem] font-bold uppercase tracking-[0.04em] cursor-pointer transition-colors"
        >
          {hasCatalyst ? '✓ Katalis Aktif (Ea Turun)' : '+ Tambahkan Katalis (-Ea)'}
        </button>
        <button
          type="button"
          onClick={handleReset}
          title="Reset Simulasi"
          className="bg-[#6061B6] hover:bg-[#C9B5E0] text-[#FCF9EC] hover:text-[#00105B] border border-[#C9B5E0] py-2 text-[0.85rem] font-bold cursor-pointer transition-colors"
        >
          ↻
        </button>
      </div>
    </div>
  );
}