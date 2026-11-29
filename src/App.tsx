import {useCallback,useEffect,useReducer,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,BookOpen,Clock3,Expand,HelpCircle,LayoutGrid,Pause,Play,SkipForward,StickyNote,X} from 'lucide-react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import SlideView from './Slides';
import {references,slides} from './content';
import {initialNavigation,maxStep,navigationReducer} from './navigation';
import {RevealContext} from './reveal';

type Overlay='overview'|'notes'|'help'|'references'|null;

const shortcuts=[
  ['→ / Espace','Révélation suivante, puis diapositive suivante'],
  ['←','Révélation précédente, puis diapositive précédente'],
  ['Maj + →','Passer directement à la diapositive suivante'],
  ['Home / End','Première / dernière diapositive'],
  ['1–5','Sélectionner une force sur Porter'],
  ['F','Plein écran'],['O','Vue d’ensemble'],['S','Notes'],
  ['R','Bibliographie'],['P','Pause ou reprise des animations'],
  ['?','Cette aide'],['Échap','Fermer le panneau ou quitter le plein écran']
];

export default function App(){
  const [nav,dispatch]=useReducer(navigationReducer,initialNavigation);
  const {index,step,direction}=nav;
  const [overlay,setOverlay]=useState<Overlay>(null);
  const [overviewSelection,setOverviewSelection]=useState(0);
  const [paused,setPaused]=useState(false);
  const [seconds,setSeconds]=useState(0);
  const [fullscreen,setFullscreen]=useState(false);
  const reduceMotion=Boolean(useReducedMotion());
  const deckRef=useRef<HTMLElement>(null);
  const priorFocus=useRef<HTMLElement|null>(null);
  const pausedAnimations=useRef<Animation[]>([]);
  const pointerFrame=useRef<number|null>(null);

  const openOverlay=useCallback((next:Exclude<Overlay,null>)=>{
    priorFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    if(next==='overview')setOverviewSelection(index);
    setOverlay(next);
  },[index]);
  const closeOverlay=useCallback(()=>{
    setOverlay(null);
    requestAnimationFrame(()=>priorFocus.current?.focus());
  },[]);
  const jump=useCallback((target:number)=>{dispatch({type:'jump',index:target});closeOverlay()},[closeOverlay]);
  const toggleFullscreen=useCallback(async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{ /* Some embedded browsers deny the Fullscreen API. */ }
  },[]);

  useEffect(()=>{const timer=window.setInterval(()=>setSeconds(v=>v+1),1000);return()=>clearInterval(timer)},[]);
  useEffect(()=>{const update=()=>setFullscreen(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',update);return()=>document.removeEventListener('fullscreenchange',update)},[]);
  useEffect(()=>{
    if(paused){
      const running=document.getAnimations().filter(animation=>animation.playState==='running');
      running.forEach(animation=>animation.pause());
      pausedAnimations.current.push(...running);
    }else{
      pausedAnimations.current.forEach(animation=>{if(animation.playState==='paused')animation.play()});
      pausedAnimations.current=[];
    }
  },[paused,index,step]);
  useEffect(()=>{
    if(!overlay)return;
    const selector=overlay==='overview'?`[data-overview-index="${overviewSelection}"]`:'.overlay-header button';
    requestAnimationFrame(()=>deckRef.current?.querySelector<HTMLElement>(selector)?.focus());
  },[overlay,overviewSelection]);
  useEffect(()=>{const key=(event:KeyboardEvent)=>{
    if(['ArrowRight','ArrowLeft',' ','Home','End','PageDown','PageUp'].includes(event.key))event.preventDefault();
    if(event.key==='Escape'){
      if(overlay)closeOverlay();else if(document.fullscreenElement)void document.exitFullscreen();
      return;
    }
    if(overlay==='overview'){
      if(event.key==='ArrowRight'||event.key==='ArrowDown')setOverviewSelection(v=>Math.min(slides.length-1,v+1));
      else if(event.key==='ArrowLeft'||event.key==='ArrowUp')setOverviewSelection(v=>Math.max(0,v-1));
      else if(event.key==='Home')setOverviewSelection(0);
      else if(event.key==='End')setOverviewSelection(slides.length-1);
      else if(event.key==='Enter')jump(overviewSelection);
      return;
    }
    if(overlay)return;
    if(event.key==='ArrowRight'&&event.shiftKey){dispatch({type:'skip'});return}
    if(event.key==='ArrowLeft'&&event.shiftKey){dispatch({type:'jump',index:index-1});return}
    if(event.key==='ArrowRight'||event.key===' '||event.key==='PageDown')dispatch({type:'next'});
    else if(event.key==='ArrowLeft'||event.key==='PageUp')dispatch({type:'previous'});
    else if(event.key==='Home')dispatch({type:'home'});
    else if(event.key==='End')dispatch({type:'end'});
    else if(event.key.toLowerCase()==='f')void toggleFullscreen();
    else if(event.key.toLowerCase()==='o')openOverlay('overview');
    else if(event.key.toLowerCase()==='s')openOverlay('notes');
    else if(event.key.toLowerCase()==='p')setPaused(v=>!v);
    else if(event.key.toLowerCase()==='r')openOverlay('references');
    else if(event.key==='?')openOverlay('help');
  };window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[index,overlay,overviewSelection,openOverlay,closeOverlay,jump,toggleFullscreen]);

  const onPointerMove=useCallback((event:React.PointerEvent<HTMLElement>)=>{
    if(reduceMotion||paused||![0,14].includes(index))return;
    if(pointerFrame.current!==null)cancelAnimationFrame(pointerFrame.current);
    const x=(event.clientX/window.innerWidth-.5)*14;
    const y=(event.clientY/window.innerHeight-.5)*10;
    pointerFrame.current=requestAnimationFrame(()=>{
      deckRef.current?.style.setProperty('--parallax-x',`${x}px`);
      deckRef.current?.style.setProperty('--parallax-y',`${y}px`);
    });
  },[index,paused,reduceMotion]);
  useEffect(()=>()=>{if(pointerFrame.current!==null)cancelAnimationFrame(pointerFrame.current)},[]);

  const elapsed=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  const lastStep=maxStep(index);
  const progress=((index+step/(lastStep+1))/slides.length)*100;
  const dark=[0,3,6,12,14].includes(index);

  return <main ref={deckRef} onPointerMove={onPointerMove} className={`deck ${dark?'deck-dark':''} ${paused?'paused':''}`} aria-label="Présentation Parad’Ice">
    <RevealContext.Provider value={{step,paused,reduced:reduceMotion}}>
      <AnimatePresence mode="sync" custom={direction} initial={false}>
        <motion.div key={index} className="motion-frame" custom={direction}
          variants={{enter:(d:number)=>({opacity:0,x:reduceMotion||paused?0:d*58}),center:{opacity:1,x:0},exit:(d:number)=>({opacity:0,x:reduceMotion||paused?0:-d*58})}}
          initial="enter" animate="center" exit="exit"
          transition={{duration:reduceMotion||paused?0:.34,ease:[.22,.61,.36,1]}}>
          <SlideView index={index} paused={paused}/>
        </motion.div>
      </AnimatePresence>
    </RevealContext.Provider>
    <div className="deck-progress" aria-hidden="true"><span style={{width:`${progress}%`}}/></div>
    <div className="deck-top"><span>PARAD’ICE <i/> MANAGEMENT DES ORGANISATIONS</span><div><Clock3 size={13}/>{elapsed}</div></div>
    <div className="deck-bottom">
      <button aria-label="Vue d’ensemble" title="Vue d’ensemble (O)" onClick={()=>openOverlay('overview')}><LayoutGrid size={17}/></button>
      <button aria-label="Notes" title="Notes (S)" onClick={()=>openOverlay('notes')}><StickyNote size={17}/></button>
      <span className="reveal-counter" aria-label={`Étape ${step} sur ${lastStep}`}>ÉTAPE {String(step).padStart(2,'0')} / {String(lastStep).padStart(2,'0')}</span>
      <span className="slide-counter">{String(index+1).padStart(2,'0')} <i/> {String(slides.length).padStart(2,'0')}</span>
      <button aria-label="Étape précédente" disabled={index===0&&step===0} onClick={()=>dispatch({type:'previous'})}><ArrowLeft size={18}/></button>
      <button aria-label="Étape suivante" disabled={index===slides.length-1&&step===lastStep} onClick={()=>dispatch({type:'next'})}><ArrowRight size={18}/></button>
      <button aria-label="Passer les animations de cette diapositive" title="Passer à la diapositive suivante (Maj + →)" onClick={()=>dispatch({type:'skip'})}><SkipForward size={16}/></button>
      <button aria-label="Plein écran" title="Plein écran (F)" onClick={()=>void toggleFullscreen()}><Expand size={17}/></button>
      <button aria-label="Aide" title="Raccourcis (?)" onClick={()=>openOverlay('help')}><HelpCircle size={17}/></button>
    </div>
    <button className="references-trigger" onClick={()=>openOverlay('references')}>Sources</button>
    {overlay&&<div className="overlay" role="dialog" aria-modal="true" aria-label={overlay==='overview'?'Vue d’ensemble':overlay==='notes'?'Notes':overlay==='help'?'Aide':'Bibliographie'}>
      <div className="overlay-panel">
        <div className="overlay-header"><span>{overlay==='overview'?'Vue d’ensemble':overlay==='notes'?'Notes du présentateur':overlay==='help'?'Raccourcis clavier':'Sources & références'}</span><button aria-label="Fermer" onClick={closeOverlay}><X size={22}/></button></div>
        {overlay==='overview'&&<div className="overview-grid">{slides.map((slide,i)=><button data-overview-index={i} key={slide.title} onClick={()=>jump(i)} className={i===overviewSelection?'current':''}><span>{String(i+1).padStart(2,'0')}</span><b>{slide.title}</b><small>{slide.section}</small></button>)}</div>}
        {overlay==='notes'&&<div className="notes-body"><div><span className="eyebrow">DIAPOSITIVE {String(index+1).padStart(2,'0')} · {slides[index].section}</span><h2>{slides[index].title}</h2><p>{slides[index].note}</p><h3>Déroulé</h3><ol>{slides[index].reveals.map((cue,i)=><li key={cue} className={i+1===step?'active':''}>{cue}</li>)}</ol></div><aside><b>Intervenant·e</b><span>{slides[index].speaker}</span><b>Temps suggéré</b><span>{slides[index].time}</span><b>Temps écoulé</b><span>{elapsed}</span><b>Étape affichée</b><span>{step} / {lastStep}</span></aside></div>}
        {overlay==='help'&&<div className="help-grid">{shortcuts.map(([key,desc])=><div key={key}><kbd>{key}</kbd><span>{desc}</span></div>)}<button className="pause-button" onClick={()=>setPaused(v=>!v)}>{paused?<Play size={16}/>:<Pause size={16}/>} {paused?'Reprendre les animations':'Mettre les animations en pause'}</button></div>}
        {overlay==='references'&&<div className="reference-list">{references.map(ref=><div key={ref.id}><BookOpen size={18}/><b>{ref.id}</b><span><strong>{ref.title}</strong><small>{ref.organization} · {ref.date}</small></span>{ref.url&&<a href={ref.url} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir ${ref.title}`}>Ouvrir la source</a>}</div>)}<p>Les codes S01–S17 correspondent aux références du rapport fourni. Les liens nécessitent une connexion ; la présentation elle-même fonctionne hors ligne.</p></div>}
      </div>
    </div>}
    <span className="sr-only">{fullscreen?'Mode plein écran actif':'Mode fenêtre actif'}</span>
  </main>;
}
