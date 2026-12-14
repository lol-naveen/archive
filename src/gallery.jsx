import React, {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import './gallery.css';

// src/photos folder ki saari photos apne aap yahan aa jaati hain
const files = import.meta.glob('./photos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG}', {eager:true, query:'?url', import:'default'});

const mine = Object.entries(files).map(([path, src]) => {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '');
  const cameraName = /^(img|dsc|pxl|screenshot|whatsapp|\d)/i.test(name);
  return {src, full: src, caption: cameraName ? '' : name};
});

// har baar same "random" jagah
const rand = n => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };

export default function Gallery({fallback}){
  const [open, setOpen] = useState(null);

  // apni photos na hon to purani photos ko 45 baar dikhao
  const photos = mine.length ? mine : Array.from({length: 45}, (_, i) => {
    const src = fallback[i % fallback.length];
    return {src, full: src.replace('w=240', 'w=1600'), caption: ''};
  });
  const n = photos.length;
  const scale = Math.min(1.5, Math.max(0.75, Math.sqrt(45 / n)));

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <>
    <div className="cloud">
      {photos.map((p, i) => {
        const angle = i * 2.39996;
        const r = Math.sqrt((i + 0.5) / n) * 46;
        const left = 50 + r * Math.cos(angle) + (rand(i + 1) - 0.5) * 5;
        const top = 50 + r * Math.sin(angle) + (rand(i + 50) - 0.5) * 5;
        const size = (0.82 + rand(i + 100) * 0.36) * scale;
        return <button key={i} className="cloud-item" style={{left: `${left}%`, top: `${top}%`, '--k': size}}
          onClick={() => setOpen(p)} aria-label={p.caption || `photo ${i + 1}`}>
          <img src={p.src} alt="" />
        </button>;
      })}
    </div>
    {open && createPortal(
      <div className="viewer" onClick={() => setOpen(null)}>
        <img src={open.full} alt={open.caption} />
        <span>{open.caption}</span>
      </div>, document.body)}
  </>;
}