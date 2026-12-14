import React, {useEffect, useRef} from 'react';
import gsap from 'gsap';
import './glitch.css';

// Har quote wali cheez ek alag line hai. hold = poora block kitne second ruke
const blocks = [
  {top:'12%', left:'12%', hold:1, lines:[
    'Dr',
    'Dream',
    'Dream. Plan.',
    '    Dream. Plan. Build.',
    ' Plan. Build.',
    '   Build.',
    '    Build. Break.',
    '    Break.',
    '  Br'
  ]},
  {top:'38%', left:'max(16px, min(58%, calc(100% - 320px)))', hold:2, lines:[
    'Half-empty notebooks are proof',
    'of good intentions.',
    'The first five pages are always neat,',
    'the next ten are chaos,',
    'and the rest wait patiently',
    'for a sudden burst of',
    '2 AM motivation.'
  ]},
  {top:'62%', left:'28%', hold:1, lines:[
    'Pl',
    '  Play',
    '   Play. Lose.',
    ' Play. Lose. Analyze.',
    '    Lose. Analyze.',
    'Analyze.',
    '  Analyze. Win.',
    'Win.',
    '   Wi'
  ]}
];

export default function GlitchIntro({onDone}){
  const layer = useRef(null);

  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ onDone(); return; }
    const tl = gsap.timeline({paused:true, onComplete:onDone});
    tl.to({}, {duration:0.5});

    layer.current.querySelectorAll('.glitch-block').forEach((block,i)=>{
      const lines = block.querySelectorAll('.glitch-line');
      lines.forEach(line=>{
        tl.set(line,{autoAlpha:1})
          .to(line,{x:4, skewX:10, duration:0.05, repeat:1, yoyo:true, ease:'steps(1)'})
          .to({}, {duration:0.12});
      });
      // Block khatam: bina fade ke turant gayab
      tl.to({}, {duration:blocks[i].hold})
        .set(lines,{autoAlpha:0});
    });

    const watcher = new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){ tl.play(); watcher.disconnect(); }
    },{threshold:0.6});
    watcher.observe(layer.current);

    return ()=>{ watcher.disconnect(); tl.kill(); };
  },[]);

  return <div className="glitch-layer" ref={layer} onClick={onDone}>
    {blocks.map((b,i)=><div key={i} className="glitch-block" style={{top:b.top,left:b.left}}>
      {b.lines.map((line,j)=><span key={j} className="glitch-line" data-text={line}>{line}</span>)}
    </div>)}
  </div>;
}