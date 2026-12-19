import React, {useEffect, useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import './wheel.css';

// Curve ki settings
const ANGLE = 12;    // har naam kitna tedha (degree)
const GAP = 2.1;     // naamon ke beech ki doori
const BEND = 4;      // curve kitna andar mude (px)
const FADE = [1, 0.75, 0.4, 0]; // beech se door jaate hue halkapan

export default function ProjectWheel({projects, active, onSelect}){
  const box = useRef(null);
  const spin = useRef({p: active});
  const target = useRef(active);
  const drag = useRef(null);
  const dragged = useRef(false);
  const n = projects.length;
  const realCount = projects.filter(p => !p.blank).length;

  // list ko gol ghumane ke liye
  const wrap = d => (((d % n) + n + n / 2) % n) - n / 2;
  const mod = i => ((i % n) + n) % n;
  const isReal = i => !projects[mod(i)].blank;

  // sabse paas wala asli project (blank skip hote hain)
  const nearestReal = r => {
    for (let d = 0; d <= n; d++) {
      if (isReal(r + d)) return r + d;
      if (isReal(r - d)) return r - d;
    }
    return r;
  };

  const draw = () => {
    box.current.querySelectorAll('.wheel-item').forEach((el, i) => {
      const o = wrap(i - spin.current.p);
      const a = Math.abs(o);
      const gap = parseFloat(getComputedStyle(el).fontSize) * GAP;
      const k = Math.min(Math.floor(a), 2);
      el.style.opacity = a >= 3 ? 0 : FADE[k] + (FADE[k + 1] - FADE[k]) * (a - k);
      el.style.pointerEvents = a > 2.5 ? 'none' : 'auto';
      el.style.transform = `translate(${a * a * BEND}px, calc(-50% + ${o * gap}px)) rotate(${o * ANGLE}deg)`;
    });
  };

  // target wali jagah par aaram se rukna
  const settle = () => gsap.to(spin.current, {p: target.current, duration: 0.7, ease: 'power3.out', overwrite: true, onUpdate: draw});

  // ungli ya mouse pakad kar ghumana
  const start = e => {
    if (e.button !== 0) return;
    dragged.current = false;
    gsap.killTweensOf(spin.current);
    drag.current = {y: e.clientY, p: spin.current.p};
  };

  const move = e => {
    const d = drag.current;
    if (!d) return;
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) return end();
    const dy = e.clientY - d.y;
    if (!dragged.current) {
      if (Math.abs(dy) < 6) return;
      dragged.current = true;
      box.current.setPointerCapture(e.pointerId);
    }
    const item = box.current.querySelector('.wheel-item');
    const gap = parseFloat(getComputedStyle(item).fontSize) * GAP;
    spin.current.p = d.p - dy / gap;
    draw();
    const i = mod(Math.round(spin.current.p));
    if (isReal(i)) onSelect(i);
  };

  const end = () => {
    if (!drag.current) return;
    drag.current = null;
    if (dragged.current) {
      target.current = nearestReal(Math.round(spin.current.p));
      onSelect(mod(target.current));
    }
    settle();
  };

  useLayoutEffect(() => {
    if (drag.current && dragged.current) return;
    target.current += wrap(active - target.current);
    draw();
    settle();
  }, [active]);

  useEffect(() => {
    const el = box.current;
    let last = 0;
    // mouse wheel se ghumana
    const onWheel = e => {
      if (e.ctrlKey) return;
      e.preventDefault();
      if (Date.now() - last < 350 || Math.abs(e.deltaY) < 4) return;
      last = Date.now();
      const dir = Math.sign(e.deltaY);
      onSelect(current => {
        for (let k = 1; k <= n; k++) {
          const c = mod(current + dir * k);
          if (isReal(c)) return c;
        }
        return current;
      });
    };
    el.addEventListener('wheel', onWheel, {passive: false});
    window.addEventListener('resize', draw);
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', draw);
      gsap.killTweensOf(spin.current);
    };
  }, []);

  return <div className="project-menu project-wheel" ref={box}
    onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
    onClickCapture={e => { if (dragged.current) e.stopPropagation(); }}>
    <div className="menu-label">SELECTED WORK / 01—{String(realCount).padStart(2, '0')}</div>
    <span className="wheel-arrow">→</span>
    {projects.map((p, i) => p.blank
      ? <span key={p.id} className="wheel-item" aria-hidden="true"></span>
      : <button key={p.id} className="wheel-item" onClick={() => onSelect(i)}>{p.title}</button>)}
  </div>;
}