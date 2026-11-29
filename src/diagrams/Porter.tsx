import {useEffect,useState} from 'react';
import {motion} from 'motion/react';
import {Head,Source} from '../slidePrimitives';
import {pathTransition,revealClass,useReveal} from '../reveal';

const outer=[
  {name:'Menace des nouveaux entrants',level:'MOYENNE',detail:'Ouvrir un glacier reste possible, mais l’équipement, l’hygiène, le savoir-faire et la notoriété forment des barrières.',side:'north-west'},
  {name:'Pouvoir des fournisseurs',level:'MOYEN',detail:'Les ingrédients courants sont substituables ; les ingrédients techniques ou importés et le froid le sont moins.',side:'south-west'},
  {name:'Pouvoir des clients',level:'MOYEN À FORT',detail:'Comparer les avis et changer d’enseigne est facile. La valeur perçue doit justifier le prix premium.',side:'north-east'},
  {name:'Produits de substitution',level:'FORTE',detail:'Pâtisseries, boissons, smoothies et cafés gourmands répondent aux mêmes moments de consommation.',side:'south-east'}
];
const center={name:'Rivalité concurrentielle',level:'FORTE',detail:'Glaciers artisanaux, pâtisseries et offres industrielles rivalisent sur le goût, l’image, le prix et le service.'};
const paths=['M 295 125 Q 385 150 430 215','M 295 375 Q 385 350 430 285','M 705 125 Q 615 150 570 215','M 705 375 Q 615 350 570 285'];

export default function Porter(){
  const {step,paused,reduced}=useReveal();
  const [selected,setSelected]=useState(4);
  // The exiting slide can briefly receive the next slide's reveal step.
  // Keep the force selection within Porter's four outer nodes.
  useEffect(()=>{if(step>0)setSelected(Math.min(step-1,3))},[step]);
  useEffect(()=>{
    const key=(event:KeyboardEvent)=>{if(/^[1-5]$/.test(event.key))setSelected(Number(event.key)-1)};
    window.addEventListener('keydown',key);
    return()=>window.removeEventListener('keydown',key);
  },[]);
  const active=selected===4?center:outer[selected];
  return <div className="layout porter porter-v2">
    <Head kicker="06 / Porter" title="Cinq forces. Une rivalité forte." sub="Le prix premium se défend par une expérience perçue comme supérieure."/>
    <div className="porter-map" aria-label="Diagramme interactif des cinq forces de Porter">
      <svg className="porter-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <defs><marker id="porter-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8" fill="none" stroke="#e0a796" strokeWidth="1.5"/></marker></defs>
        {paths.map((d,i)=><motion.path key={d} d={d} fill="none" stroke={selected===i?'#e8b7a3':'#9f8370'} strokeWidth={selected===i?3:2} markerEnd="url(#porter-arrow)" initial={false} animate={{pathLength:step>=i+1||selected===i?1:0,opacity:step>=i+1||selected===i?1:0}} transition={pathTransition(paused,reduced,i*.04)}/>)}
      </svg>
      {outer.map((force,i)=><button key={force.name} className={`${revealClass(step,i+1,`porter-node ${force.side}`)} ${selected===i?'active':''}`} onClick={()=>setSelected(i)} aria-pressed={selected===i} tabIndex={step>=i+1||selected===i?0:-1}>
        <span className="porter-number">0{i+1}</span><strong>{force.name}</strong><span className="porter-intensity">{force.level}</span>
      </button>)}
      <button className={`porter-node center ${selected===4?'active':''}`} onClick={()=>setSelected(4)} aria-pressed={selected===4}>
        <span className="porter-number">05 / FORCE CENTRALE</span><strong>Rivalité<br/>concurrentielle</strong><span className="porter-intensity">FORTE</span>
      </button>
    </div>
    <div className="porter-detail"><span>FORCE SÉLECTIONNÉE · {selected+1}/5</span><p><b>{active.name}.</b> {active.detail}</p><small>Cliquer ou utiliser les touches 1–5.</small></div>
    <Source>Intensités et arguments issus du rapport, p. 7. Échelle qualitative, sans mesure chiffrée.</Source>
  </div>;
}
