"use client";

import React, { useRef, useEffect, useState } from "react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  ox: number; // original X
  oy: number; // original Y
  oz: number; // original Z
  px: number; // projected X
  py: number; // projected Y
  pz: number; // projected Z
  driftSeed: number;
}

export default function LatticeField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0, active: false });

  useEffect(() => {
    // Detect reduced motion preference changes
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = containerRef.current?.clientWidth || 800);
    let height = (canvas.height = containerRef.current?.clientHeight || 600);

    // Handle Resize
    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      width = canvas.width = containerRef.current.clientWidth;
      height = canvas.height = containerRef.current.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Track Mouse
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      
      // Normalize to center-relative (-1 to 1)
      mouseRef.current.x = mx;
      mouseRef.current.y = my;
      mouseRef.current.rx = (mx - width / 2) / (width / 2);
      mouseRef.current.ry = (my - height / 2) / (height / 2);
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Initialize 3D Node Grid (4x4x4 = 64 nodes)
    const gridSize = 4;
    const spacing = 150; // Spacing in 3D pixels
    const nodes: Node3D[] = [];

    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        for (let z = 0; z < gridSize; z++) {
          const nx = (x - (gridSize - 1) / 2) * spacing;
          const ny = (y - (gridSize - 1) / 2) * spacing;
          const nz = (z - (gridSize - 1) / 2) * spacing;
          nodes.push({
            x: nx,
            y: ny,
            z: nz,
            ox: nx,
            oy: ny,
            oz: nz,
            px: 0,
            py: 0,
            pz: 0,
            driftSeed: Math.random() * 100,
          });
        }
      }
    }

    // Grid connections list (indices of connected nodes)
    const connections: [number, number][] = [];
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        for (let z = 0; z < gridSize; z++) {
          const idx = x * gridSize * gridSize + y * gridSize + z;
          
          // Connect to next node in X
          if (x < gridSize - 1) {
            const nextIdx = (x + 1) * gridSize * gridSize + y * gridSize + z;
            connections.push([idx, nextIdx]);
          }
          // Connect to next node in Y
          if (y < gridSize - 1) {
            const nextIdx = x * gridSize * gridSize + (y + 1) * gridSize + z;
            connections.push([idx, nextIdx]);
          }
          // Connect to next node in Z
          if (z < gridSize - 1) {
            const nextIdx = x * gridSize * gridSize + y * gridSize + (z + 1);
            connections.push([idx, nextIdx]);
          }
        }
      }
    }

    // Camera settings
    const focalLength = 400;
    let angleX = 0.003;
    let angleY = 0.004;
    let time = 0;

    // Pulse settings (energy packets flowing through lines)
    interface EnergyPulse {
      connectionIdx: number;
      progress: number; // 0 to 1
      speed: number;
      color: string;
    }
    const activePulses: EnergyPulse[] = [];
    const maxPulses = 12;

    // --- Capped 45 FPS Frame Loop logic ---
    let lastFrameTime = 0;
    const fpsLimit = 45;
    const frameInterval = 1000 / fpsLimit; // ~22.22ms

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      time += reducedMotion ? 0 : 0.015;

      // Gentle rotation speed (faster if mouse drags or moves)
      let rx = angleX;
      let ry = angleY;

      if (mouseRef.current.active && !reducedMotion) {
        // Influence rotation by mouse position
        rx += mouseRef.current.ry * 0.005;
        ry += mouseRef.current.rx * 0.005;
      }

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      // 1. Update and Project Nodes
      nodes.forEach((node) => {
        // Drift math (add tiny organic displacement)
        let dx = 0;
        let dy = 0;
        let dz = 0;
        if (!reducedMotion) {
          dx = Math.sin(time * 0.8 + node.driftSeed) * 15;
          dy = Math.cos(time * 1.1 + node.driftSeed) * 15;
          dz = Math.sin(time * 0.5 + node.driftSeed) * 15;
        }

        // Current coordinates including drift
        const cx = node.ox + dx;
        const cy = node.oy + dy;
        const cz = node.oz + dz;

        // Rotate Y
        const x1 = cx * cosY - cz * sinY;
        const z1 = cz * cosY + cx * sinY;

        // Rotate X
        const y2 = cy * cosX - z1 * sinX;
        const z2 = z1 * cosX + cy * sinX;

        // Store rotated values
        node.x = x1;
        node.y = y2;
        node.z = z2;

        // Push camera back
        const zCamera = z2 + 600;

        // 3D projection
        const scale = focalLength / Math.max(1, zCamera);
        node.px = x1 * scale + width / 2;
        node.py = y2 * scale + height / 2;
        node.pz = zCamera;
      });

      // 2. Draw Connections (Lines)
      ctx.lineWidth = 1;
      connections.forEach(([i1, i2]) => {
        const n1 = nodes[i1];
        const n2 = nodes[i2];

        // Depth sorting effect (fade far away lines)
        const avgDepth = (n1.pz + n2.pz) / 2;
        const maxDepth = 1100;
        const minDepth = 300;
        const depthAlpha = Math.max(0, 1 - (avgDepth - minDepth) / (maxDepth - minDepth));
        
        // Base line alpha (legible on white canvas)
        const baseAlpha = 0.22 * depthAlpha;
        
        ctx.beginPath();
        ctx.moveTo(n1.px, n1.py);
        ctx.lineTo(n2.px, n2.py);
        ctx.strokeStyle = `rgba(255, 69, 0, ${baseAlpha})`; // quantum-fire
        ctx.stroke();
      });

      // 3. Update & Draw Energy Pulses (along lines)
      if (!reducedMotion) {
        // Spawn pulses randomly
        if (activePulses.length < maxPulses && Math.random() < 0.08) {
          const randomConnIdx = Math.floor(Math.random() * connections.length);
          activePulses.push({
            connectionIdx: randomConnIdx,
            progress: 0,
            speed: 0.01 + Math.random() * 0.02,
            color: Math.random() > 0.5 ? "#FF6B00" : "#CC4E00", // quantum-fire or core
          });
        }

        // Draw active pulses
        for (let p = activePulses.length - 1; p >= 0; p--) {
          const pulse = activePulses[p];
          pulse.progress += pulse.speed;

          if (pulse.progress >= 1) {
            activePulses.splice(p, 1);
            continue;
          }

          const [i1, i2] = connections[pulse.connectionIdx];
          const n1 = nodes[i1];
          const n2 = nodes[i2];

          // Compute interpolated projection point
          const px = n1.px + (n2.px - n1.px) * pulse.progress;
          const py = n1.py + (n2.py - n1.py) * pulse.progress;
          const pz = n1.pz + (n2.pz - n1.pz) * pulse.progress;

          const depthAlpha = Math.max(0, 1 - (pz - 300) / 800);
          
          // Draw pulsing dot
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = pulse.color;
          ctx.shadowColor = pulse.color;
          ctx.shadowBlur = 4;
          ctx.globalAlpha = depthAlpha * 0.95;
          ctx.fill();
          ctx.shadowBlur = 0; // reset
          ctx.globalAlpha = 1.0; // reset
        }
      }

      // 4. Draw Nodes (Points)
      nodes.forEach((node) => {
        const depthAlpha = Math.max(0, 1 - (node.pz - 300) / 800);
        
        ctx.beginPath();
        const size = Math.max(1, 3.5 * (focalLength / node.pz));
        ctx.arc(node.px, node.py, size, 0, Math.PI * 2);

        // Nodes glow hotter if closer to center or mouse
        let nodeColor = "rgba(139, 0, 0, 0.7)"; // core red (higher opacity on white)
        
        // Check distance to mouse
        if (mouseRef.current.active) {
          const dx = node.px - mouseRef.current.x;
          const dy = node.py - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            nodeColor = `rgba(255, 69, 0, ${0.65 + (1 - dist / 80) * 0.35})`; // quantum-fire glow
          }
        }

        ctx.fillStyle = nodeColor;
        ctx.globalAlpha = depthAlpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Slowly rotate baseline coordinate space for next frame
      if (!reducedMotion) {
        angleX += 0.0003;
        angleY += 0.0004;
      }
    };

    const render = (timestamp: number) => {
      if (reducedMotion) {
        drawFrame();
        return;
      }

      // Request next frame
      animationFrameId = requestAnimationFrame(render);

      // Throttling calculations
      const elapsed = timestamp - lastFrameTime;
      if (elapsed >= frameInterval) {
        // Adjust for any small timing deviations
        lastFrameTime = timestamp - (elapsed % frameInterval);
        drawFrame();
      }
    };

    // Initialize animation loop
    animationFrameId = requestAnimationFrame((timestamp) => {
      lastFrameTime = timestamp;
      render(timestamp);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full bg-white overflow-hidden -z-10"
      id="quantum-lattice-container"
    >
      {/* 3D Canvas Background */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full opacity-80 pointer-events-auto"
      />

      {/* Forge Heat Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-radial from-forge/20 via-quantum-fire/5 to-transparent blur-3xl pointer-events-none -z-20 animate-forge-pulse" />

      {/* Interactive Core Coin Centerpiece */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none select-none z-10">
        
        {/* Outer Orbital Rings (Signal Field) */}
        <div className="absolute w-[260px] h-[260px] rounded-full border border-forge/20 animate-[spin_25s_linear_infinite] prefers-reduced-motion:animate-none" />
        <div className="absolute w-[220px] h-[220px] rounded-full border border-dashed border-quantum-fire/15 animate-[spin_18s_linear_infinite_reverse] prefers-reduced-motion:animate-none" />
        <div className="absolute w-[180px] h-[180px] rounded-full border border-hairline animate-[spin_10s_linear_infinite] prefers-reduced-motion:animate-none" />

        {/* Floating Code Orbitals */}
        <div className="absolute text-[8px] font-mono text-forge/40 tracking-wider w-[320px] text-center animate-[spin_40s_linear_infinite] prefers-reduced-motion:animate-none">
          FALCON_1024_MLKEM_PQ_SECURE_HARDENED_LEDGER
        </div>

        {/* The Core Coin Center */}
        <div className="relative w-32 h-32 rounded-full bg-surface border-[2px] border-quantum-fire flex items-center justify-center shadow-quantum-glow overflow-hidden group">
          
          {/* Internal Hot Core Texture (forge -> quantum-fire gradient) */}
          <div className="absolute inset-[4px] rounded-full bg-gradient-to-tr from-forge via-quantum-fire to-amber opacity-90 animate-pulse" />
          
          {/* Core Symbol Overlay */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            
            {/* Holographic Signal Lines */}
            <div className="w-10 h-0.5 bg-white mb-1 rounded-full opacity-60" />
            
            {/* LAA Token Mark */}
            <span className="font-display text-3xl font-extrabold tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              LAA
            </span>
            
            {/* Hardened Stamp */}
            <span className="text-[7px] font-mono text-amber tracking-widest mt-1 uppercase font-bold bg-black/60 px-1 py-0.5 rounded border border-hairline">
              P-Q SECURE
            </span>
          </div>

          {/* Molten sheen overlay */}
          <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-x-[-50%] rotate-45 animate-[shimmer_5s_infinite] pointer-events-none" />
        </div>

        {/* Spark emission elements (static stubs for aesthetic detail) */}
        <div className="absolute top-[-40px] left-[30px] w-1 h-1 bg-amber rounded-full animate-ping opacity-60" />
        <div className="absolute bottom-[-30px] right-[40px] w-1.5 h-1.5 bg-quantum-fire rounded-full animate-ping opacity-40 delay-1000" />
      </div>
    </div>
  );
}
