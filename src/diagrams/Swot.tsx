import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
import {Head,Source} from '../slidePrimitives';
import {useReveal} from '../reveal';

const quadrants=[
  {title:'Forces',type:'INTERNE · FAVORABLE',items:['Marque créée en 2006','Laboratoire de fabrication','Réseau de boutiques','Gamme variée et fidélité existante'],why:'Ces ressources permettent de tenir une promesse artisanale identifiable sur plusieurs points de vente.',implication:'Capitaliser sur le laboratoire, le réseau et l’application déjà opérationnelle.'},
  {title:'Faiblesses',type:'INTERNE · À VÉRIFIER',items:['Accueil possiblement variable','Attente lors des pics','Coordination production–vente','Indicateurs de service non publics'],why:'Le rapport repère des risques de régularité. Il ne prouve pas des incidents dans toutes les boutiques.',implication:'Mesurer l’attente et standardiser les gestes de service avant de conclure.'},
  {title:'Opportunités',type:'EXTERNE · FAVORABLE',items:['Attrait pour l’artisanat','Engagement numérique croissant','Préférences alimentaires nouvelles','Moments de consommation hivernaux'],why:'Les attentes des clients et les usages numériques ouvrent des occasions de fidélisation et d’innovation.',implication:'Tester de petites séries et mieux exploiter les contacts de fidélité.'},
  {title:'Menaces',type:'EXTERNE · DÉFAVORABLE',items:['Concurrence industrielle et artisanale','Inflation alimentaire','Desserts et boissons substituables','Pressions du froid et sanitaires'],why:'Le secteur expose toutes les enseignes à des coûts, exigences et alternatives de consommation.',implication:'Protéger la marge par la prévision, la qualité et la maîtrise du froid.'}
];

export default function Swot(){
  const {step,paused,reduced}=useReveal();
  const [selection,setSelection]=useState<number|null>(null);
  useEffect(()=>{setSelection(step>0?Math.min(step-1,3):null)},[step]);
  return <div className="layout swot swot-v2">
    <Head kicker="07 / Diagnostic interne" title="Quatre lectures. Une décision." sub="Séparer les ressources de l’entreprise des forces de son environnement."/>
    <div className="swot-stage">
      <div className="swot-matrix">{quadrants.map((q,i)=><button className={`swot-quadrant q-${i} ${selection===i?'active':''}`} key={q.title} onClick={()=>setSelection(i)} aria-pressed={selection===i}>
        <span>0{i+1} / {q.type}</span><h2>{q.title}</h2><p>{q.items.slice(0,2).join(' · ')}</p><i aria-hidden="true">+</i>
      </button>)}</div>
      <div className="swot-detail" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>{selection===null?<motion.div key="intro" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:paused||reduced?0:.22}}><span className="eyebrow">LECTURE STRATÉGIQUE</span><h2>Choisir un<br/>quadrant.</h2><p>Les forces et faiblesses sont internes. Les opportunités et menaces viennent du marché et du contexte tunisien.</p></motion.div>:<motion.div key={selection} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:paused||reduced?0:.24}}><span className="eyebrow">{quadrants[selection].type}</span><h2>{quadrants[selection].title}</h2><ul>{quadrants[selection].items.map(item=><li key={item}>{item}</li>)}</ul><p><b>Pourquoi ?</b> {quadrants[selection].why}</p><p className="swot-implication"><b>Décision</b> {quadrants[selection].implication}</p></motion.div>}</AnimatePresence>
      </div>
    </div>
    <Source>Rapport, p. 8. Les faiblesses sont des risques de gestion à vérifier, non des incidents établis.</Source>
  </div>;
}
