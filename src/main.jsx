import React, {useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowUp, Volume2, VolumeX} from 'lucide-react';
import gsap from 'gsap';
import './style.css';
import GlitchIntro from './GlitchIntro.jsx';
import ProjectWheel from './ProjectWheel.jsx';
import Gallery from './gallery.jsx';

// Wheel ke khaali slot (curve banaye rakhne ke liye). Naya project aaye to ek blank ki jagah usse likh do
const blank = n => ({id:'blank-'+n, title:'', blank:true});

const projects = [
  {id:'ShadeSeat',title:'ShadeSeat',kind:'web app',desc:'Enter where you start, where you are going and when. ShadeSeat tracks the sun along the real road and tells you which side to sit on bus or car to stay out of sun.',image:'/ShadeSeat.jpg',link:'https://shadeseat.pages.dev/',cta:'try it out'},
  {
    id:'Video Editing',
    title:'Video Editing',
    kind:'video edit',
    desc:'A little video I edited during 2026 summer break. It got a million views and account suspension btw!',
    video:'/summer.mp4'
  },
  blank(1),
  blank(2),
  blank(3),
  blank(4),
  blank(5),
  blank(6)
];

function Emblem(){
  return <div className="emblem" aria-label="Naveen emblem">
    <img src="/emblem.png" alt="Naveen emblem"/>
    <span>naveen</span>
  </div>;
}

function App(){
  const [entered,setEntered] = useState(false);
  const [active,setActive] = useState(0);
  const [sound,setSound] = useState(false);
  const audioRef = useRef(null);
  const [introDone,setIntroDone] = useState(false);

  const selected = projects[active];
  const realTotal = projects.filter(p=>!p.blank).length;
  const realNumber = projects.slice(0,active+1).filter(p=>!p.blank).length;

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
      <video className="opening-video" src="/opening.mp4" poster="/opening-poster.jpg" autoPlay loop playsInline muted={!sound} preload="auto" ref={el=>{if(el){el.muted=!sound; if(el.paused) el.play().catch(()=>{});}}} onLoadedData={e=>e.currentTarget.classList.add('ready')}></video>
      <audio ref={audioRef} src="/opening.m4a" loop preload="auto"></audio>
      <div className="ocean-grain"></div>
      <Emblem/>
      <button className="enter" onClick={enter}>the beginning <span>↘</span></button>
      <div className="opening-bottom"><span>PERSONAL WEBSITE</span><span>SCROLL / ENTER</span></div>
      <button className="sound" onClick={()=>{const a=audioRef.current; if(a){ if(sound){a.pause();} else {a.play().catch(()=>{});} } setSound(!sound);}}>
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
      <Gallery fallback={[]}/>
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
          ) : selected.image ? (
            <img src={selected.image} alt={selected.title}/>
          ) : null}
          <span className="preview-index">
            {String(realNumber).padStart(2,'0')} / {String(realTotal).padStart(2,'0')}
          </span>
        </div>

        <div className="project-info">
          <div>
            <span className="project-kind">{selected.kind}</span>
            <p>{selected.desc}</p>
          </div>
          {selected.cta&&<a href={selected.link||'#contact'} target={selected.link?'_blank':undefined} rel="noopener" className="learn">{selected.cta} <ArrowUpRight size={13}/></a>}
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