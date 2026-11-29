import {useEffect,useState} from 'react';
import {motion} from 'motion/react';
import {Head,Source} from '../slidePrimitives';
import {pathTransition,revealClass,useReveal} from '../reveal';

const functions=[
  ['Production / laboratoire','Garantir la constance des recettes et la fabrication.'],
  ['Achats & logistique','Prévoir les ingrédients, stocks et livraisons sous froid.'],
  ['Marketing & commercial','Porter l’offre, la communication et la fidélité.'],
  ['Finance & administration','Suivre les coûts et les moyens de l’activité.'],
  ['RH / qualité','Former les équipes et soutenir les standards d’hygiène.']
];

export default function Organization(){
  const {step,paused,reduced}=useReveal();
  const [selected,setSelected]=useState(0);
  useEffect(()=>{if(step===2)setSelected(0)},[step]);
  return <div className="layout organization org-v2">
    <Head kicker="08 / Organisation" title="Comment organiser l’excellence ?" sub="Une structure hiérarchico-fonctionnelle de référence pour analyser les responsabilités."/>
    <div className="org-stage">
      <svg className="org-connections" viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M180 64 L180 242 L180 350" fill="none" stroke="#a65b52" strokeWidth="3" initial={false} animate={{pathLength:step>=5?1:step>=4?.68:0}} transition={pathTransition(paused,reduced)}/>
        <motion.path d="M300 60 L380 60 L380 110 L425 110 M380 110 L425 215 M380 215 L425 320" fill="none" stroke="#9b8775" strokeWidth="2" strokeDasharray="7 6" initial={false} animate={{pathLength:step>=1?1:0,opacity:step>=1?1:0}} transition={pathTransition(paused,reduced)}/>
      </svg>
      <div className="org-line-nodes">
        <div className="org-node org-general"><span>TOP MANAGEMENT</span><b>Direction générale</b><small>Stratégie · investissements · marque</small></div>
        <div className={revealClass(step,4,'org-node org-boutique')}><span>MANAGEMENT DE PREMIÈRE LIGNE</span><b>Responsables des boutiques</b><small>Service · équipe · incidents courants</small></div>
        <div className={revealClass(step,5,'org-node org-team')}><span>PERSONNEL OPÉRATIONNEL</span><b>Équipes en boutique</b><small>Accueil · service · caisse · hygiène</small></div>
      </div>
      <div className={revealClass(step,1,'org-function-area')}>
        <span className="org-area-label">MANAGEMENT INTERMÉDIAIRE · FONCTIONS CENTRALES SPÉCIALISÉES</span>
        <div className="org-function-grid">{functions.map(([name],i)=><button key={name} className={`org-function ${selected===i?'active':''}`} onClick={()=>setSelected(i)} aria-pressed={selected===i}><b>{name}</b></button>)}</div>
        <div className={revealClass(step,3,'org-function-detail')}><b>{functions[selected][0]}</b><span>{functions[selected][1]}</span></div>
      </div>
    </div>
    <div className={revealClass(step,6,'org-principles-v2')}><span><b>Line</b> autorité de décision</span><span><b>Staff</b> conseil spécialisé</span><span><b>Fayol</b> un responsable direct</span><span><b>Taylor</b> spécialisation</span><span><b>Éventail</b> taille de l’équipe suivie</span></div>
    <Source>Modèle analytique, non organigramme officiel. Centralisation stratégique, autonomie encadrée en boutique ; rapport, p. 9–10.</Source>
  </div>;
}
