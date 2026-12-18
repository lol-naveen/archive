
import React, {useLayoutEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowUp, Volume2, VolumeX} from 'lucide-react';
import gsap from 'gsap';
import './style.css';
import GlitchIntro from './GlitchIntro.jsx';
import ProjectWheel from './ProjectWheel.jsx';
import Gallery from './gallery.jsx';

const projects = [
  {
    id:'banaunga',
    title:'banaunga',
    kind:'coming soon (shayad)',
    desc:'Idea dimaag mein hai, code abhi chai mein dooba hua hai. Jaldi aayega. Ya nahi aayega.',
    image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85',
    cta:'ruko zara'
  },
   {id:'ShadeSeat',title:'ShadeSeat',kind:'web app',desc:'Enter where you start, where you are going and when. ShadeSeat tracks the sun along the real road and tells you which side to sit on bus or car to stay out of sun.',image:'/ShadeSeat.jpg',link:'https://shadeseat.pages.dev/',cta:'try it out'},
  {
    id:'ban raha hai',
    title:'ban raha hai',
    kind:'in progress (sach mein)',
    desc:'Kaam chal raha hai. Kitna chal raha hai, ye mat poochna.',
    image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85',
    cta:'dekhte hain'
  },
  {
    id:'folder bana diya',
    title:'folder bana diya',
    kind:'phase 1 complete',
    desc:'Folder bana diya hai aur naam bhi final kar diya. Baaki sab baad mein.',
    image:'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1400&q=85',
    cta:'pakka?'
  },
  {
    id:'aadha hua',
    title:'aadha hua',
    kind:'almost there',
    desc:'Aadha ho gaya. Baaki aadha pehle aadhe se zyada mushkil nikla.',
    image:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=85',
    cta:'ruko zara'
  },
  {
    id:'kal pakka',
    title:'kal pakka',
    kind:'dobara kal',
    desc:'Kal pakka dikhaunga. Kal bhi yahi likha tha.',
    image:'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85',
    cta:'dekhte hain'
  },
  {
    id:'bug nahi feature',
    title:'bug nahi feature',
    kind:'officially',
    desc:'Jo tumhe bug lag raha hai, wo feature hai. Maine pehle se socha tha.',
    image:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85',
    cta:'pakka?'
  },
  {
    id:'summer edit',
    title:'summer edit',
    kind:'video edit',
    desc:'A little video I edited during 2026 summer break.',
    image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85',
    video:'/summer.mp4',
    cta:'watch it'
  }
];

const tiles = [
  ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=240&q=75','tile-a'],
  ['https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=240&q=75','tile-b'],
  ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=240&q=75','tile-c'],
  ['https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=240&q=75','tile-d'],
  ['https://images.unsplash.com/photo-1500534623283-312aade485b7?w=240&q=75','tile-e'],
  ['https://images.unsplash.com/photo-1500534314209-a25e609c0a3a?w=240&q=75','tile-f'],
  ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=240&q=75','tile-g'],
  ['https://images.unsplash.com/photo-1472396961693-142e6e269027?w=240&q=75','tile-h'],
  ['https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=240&q=75','tile-i'],
  ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=240&q=75','tile-j'],
  ['https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=240&q=75','tile-k'],
  ['https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=240&q=75','tile-l'],
  ['https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=240&q=75','tile-m'],
  ['https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=240&q=75','tile-n'],
  ['https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=240&q=75','tile-o']
];

function Emblem(){
  return <div className="emblem" aria-label="Naveen emblem">
    <svg viewBox="0 0 100 120">
      <path d="M50 16 C42 28 58 31 50 42 C42 53 31 49 32 65 C33 79 43 86 50 86 C57 86 67 79 68 65 C69 49 58 53 50 42" fill="none" stroke="currentColor" strokeWidth="2.2"/>
      <path d="M50 15 C39 9 40 1 48 5 C55 8 52 13 50 15 M51 17 C62 4 71 8 65 14 C60 18 55 18 51 17 M50 17 C48 5 55 0 58 8" fill="none" stroke="currentColor" strokeWidth="2"/>
      <circle cx="43" cy="64" r="3" fill="currentColor"/>
      <circle cx="57" cy="64" r="3" fill="currentColor"/>
      <path d="M45 75 Q50 79 55 75 M50 69 L47 73 L53 73Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M31 58 L20 53 M69 58 L80 53 M37 83 L30 91 M63 83 L70 91" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M49 87 L49 102 M43 96 L49 102 L55 96" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
    <span>naveen</span>
  </div>;
}

function App(){
  const [entered,setEntered] = useState(false);
  const [active,setActive] = useState(1);
  const [sound,setSound] = useState(false);
  const [introDone,setIntroDone] = useState(false);

  const selected = projects[active];

  useLayoutEffect(()=>{
    if(introDone){
      gsap.from('.intro-copy',{
        opacity:0,
        duration:1.4,
        ease:'power2.out',
        clearProps:'opacity'
      });
    }
  },[introDone]);

  const enter = ()=>{
    setEntered(true);
    setTimeout(()=>document.getElementById('intro')?.scrollIntoView({behavior:'smooth'}),80);
  };

  return <main>
    <section className={`opening ${entered?'opening-small':''}`} id="top">
      <div className="ocean"></div>
      <video className="opening-video" src="/opening.mp4" autoPlay loop playsInline muted={!sound} preload="auto" ref={el=>{if(el){el.muted=!sound; if(el.paused) el.play().catch(()=>{});}}} onCanPlay={e=>e.currentTarget.classList.add('ready')}></video>
      <div className="ocean-grain"></div>
      <Emblem/>
      <button className="enter" onClick={enter}>the beginning <span>↘</span></button>
      <div className="opening-bottom"><span>PERSONAL WEBSITE</span><span>SCROLL / ENTER</span></div>
      <button className="sound" onClick={()=>setSound(!sound)}>
        {sound?<Volume2 size={13}/>:<VolumeX size={13}/>} {sound?'SOUND ON':'SOUND OFF'}
      </button>
    </section>

    <section className={`intro ${introDone?'':'intro-playing'}`} id="intro">
      {!introDone && <GlitchIntro onDone={()=>setIntroDone(true)}/>}
      <div className="tiny-top"><span>NA / 2026</span><span>AN INTERNET PERSON</span></div>
      <div className="intro-copy">
        <p>Hey.</p>
        <p>I'm Naveen,</p>
        <p>an engineering student and a curious person who likes making things, exploring the internet and learning by doing.</p>
        <p>This is a small collection of things I make, things I find interesting, and things I want to keep around.</p>
        <p>Nothing too serious. Just a little space on the internet.</p>
      </div>
      <div className="intro-bottom"><span>SCROLL A LITTLE</span><span>↓</span></div>
    </section>

    <section className="constellation" aria-label="Image collection">
      <div className="constellation-title">A FEW FRAGMENTS / 2026</div>
      <Gallery fallback={tiles.map(t=>t[0])}/>
      <div className="constellation-caption">bits and pieces<br/>from here and there.</div>
    </section>

    <section className="projects" id="projects">
      <ProjectWheel projects={projects} active={active} onSelect={setActive}/>

      <div className="project-display" key={selected.id}>
        <div className="preview">
          {selected.video ? (
            <video
              src={selected.video}
              poster={selected.image}
              autoPlay
              loop
              muted
              playsInline
              controls
              style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}
            />
          ) : (
            <img src={selected.image} alt={selected.title}/>
          )}
          <span className="preview-index">
            {String(active+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}
          </span>
        </div>

        <div className="project-info">
          <div>
            <span className="project-kind">{selected.kind}</span>
            <p>{selected.desc}</p>
          </div>
          <a href={selected.link||'#contact'} target={selected.link?'_blank':undefined} rel="noopener" className="learn">{selected.cta} <ArrowUpRight size={13}/></a>
        </div>
      </div>

      <div className="project-contact" id="contact">
        <span>Contact</span>
        <div>
          <a href="https://instagram.com/j_naveeen" target="_blank" rel="noopener">Instagram</a>
          <a href="https://wa.me/919079776892" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>

      <button className="return" onClick={()=>document.getElementById('top')?.scrollIntoView({behavior:'smooth'})}>Return to top ↑</button>
    </section>

    <footer>
      <span>© NAVEEN 2026</span>
      <span>MADE FOR NO PARTICULAR REASON.</span>
      <button onClick={()=>document.getElementById('top')?.scrollIntoView({behavior:'smooth'})}>↑</button>
    </footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
