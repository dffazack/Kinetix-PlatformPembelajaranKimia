'use client';

import React, { useEffect, useRef } from 'react';

interface RoundParticle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    fill: string;
    stroke: string;
}

interface CollisionRing {
    x: number;
    y: number;
    radius: number;
    life: number;
    maxLife: number;
}

export default function BackgroundParticles() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let animId: number;
        let isPaused = false;

        const styles = [
            { fill: 'rgba(96, 97, 182, 0.24)', stroke: 'rgba(0, 16, 91, 0.28)' },   // Indigo
            { fill: 'rgba(201, 181, 224, 0.55)', stroke: 'rgba(96, 97, 182, 0.35)' }, // Lavender
            { fill: 'rgba(0, 16, 91, 0.16)', stroke: 'rgba(0, 16, 91, 0.25)' },     // Navy
        ];

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener('resize', resize);

        // 24 partikel bulat kecil agar render tetap sangat ringan
        const particles: RoundParticle[] = Array.from({ length: 24 }, (_, i) => {
            const style = styles[i % styles.length];
            const radius = 3.5 + (i % 3) * 1.5; // Ukuran bulat 3.5px - 6.5px
            return {
                x: Math.random() * (width - 40) + 20,
                y: Math.random() * (height - 40) + 20,
                vx: (Math.random() - 0.5) * 0.75,
                vy: (Math.random() - 0.5) * 0.75,
                radius,
                fill: style.fill,
                stroke: style.stroke,
            };
        });

        const rings: CollisionRing[] = [];

        const handleVisibility = () => {
            isPaused = document.hidden;
        };
        document.addEventListener('visibilitychange', handleVisibility);

        const animate = () => {
            if (!isPaused) {
                ctx.clearRect(0, 0, width, height);

                for (let i = 0; i < particles.length; i++) {
                    const p1 = particles[i];
                    p1.x += p1.vx;
                    p1.y += p1.vy;

                    // Pantulan dinding layar
                    if (p1.x - p1.radius <= 0) {
                        p1.x = p1.radius;
                        p1.vx *= -1;
                    } else if (p1.x + p1.radius >= width) {
                        p1.x = width - p1.radius;
                        p1.vx *= -1;
                    }

                    if (p1.y - p1.radius <= 0) {
                        p1.y = p1.radius;
                        p1.vy *= -1;
                    } else if (p1.y + p1.radius >= height) {
                        p1.y = height - p1.radius;
                        p1.vy *= -1;
                    }

                    // Cek tumbukan elastis antar partikel bulat
                    for (let j = i + 1; j < particles.length; j++) {
                        const p2 = particles[j];
                        const dx = p2.x - p1.x;
                        const dy = p2.y - p1.y;
                        const dist = Math.hypot(dx, dy);
                        const minDist = p1.radius + p2.radius;

                        if (dist > 0 && dist < minDist) {
                            // Vektor normal tumbukan
                            const nx = dx / dist;
                            const ny = dy / dist;

                            // Pisahkan partikel agar tidak saling menempel
                            const overlap = (minDist - dist) * 0.5;
                            p1.x -= nx * overlap;
                            p1.y -= ny * overlap;
                            p2.x += nx * overlap;
                            p2.y += ny * overlap;

                            // Pertukaran kecepatan sepanjang garis normal (tumbukan elastis)
                            const dvx = p1.vx - p2.vx;
                            const dvy = p1.vy - p2.vy;
                            const dotProduct = dvx * nx + dvy * ny;

                            if (dotProduct > 0) {
                                p1.vx -= dotProduct * nx;
                                p1.vy -= dotProduct * ny;
                                p2.vx += dotProduct * nx;
                                p2.vy += dotProduct * ny;

                                // Efek cincin tumbukan bulat tipis sesaat
                                if (rings.length < 10) {
                                    rings.push({
                                        x: (p1.x + p2.x) * 0.5,
                                        y: (p1.y + p2.y) * 0.5,
                                        radius: minDist * 0.6,
                                        life: 16,
                                        maxLife: 16,
                                    });
                                }
                            }
                        }
                    }

                    // Gambar partikel bulat
                    ctx.beginPath();
                    ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
                    ctx.fillStyle = p1.fill;
                    ctx.fill();
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = p1.stroke;
                    ctx.stroke();
                }

                // Gambar efek gelombang tumbukan bulat yang memudar
                for (let i = rings.length - 1; i >= 0; i--) {
                    const r = rings[i];
                    const progress = 1 - r.life / r.maxLife;
                    ctx.beginPath();
                    ctx.arc(r.x, r.y, r.radius + progress * 10, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(96, 97, 182, ${(1 - progress) * 0.32})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();

                    r.life--;
                    if (r.life <= 0) rings.splice(i, 1);
                }
            }

            animId = requestAnimationFrame(animate);
        };

        animId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 w-screen h-screen z-0 pointer-events-none"
        />
    );
}