import {useEffect,useState} from 'react';
import {motion} from 'motion/react';
import {Landmark,TrendingUp,Users,Smartphone,Leaf,ShieldCheck} from 'lucide-react';
import {team} from './content';
import {Head,Source,Tag} from './slidePrimitives';
import {revealClass,useReveal} from './reveal';
import Porter from './diagrams/Porter';
import Swot from './diagrams/Swot';
import Organization from './diagrams/Organization';

type Props={index:number;paused:boolean};

function Opening(){
  const {step}=useReveal();
  return <div className="opening">
    <div className="opening-art" aria-hidden="true"/>
    <div className="opening-copy"><Tag>ESSAI · Université de Carthage · 2026—2027</Tag><h1>PARAD<span>’</span>ICE</h1><p className="opening-lead">L’art de la glace,<br/><em>les défis du management.</em></p><div className="thin-rule"/><p className={revealClass(step,1)}>Diagnostic stratégique et organisationnel</p><small className={revealClass(step,1)}>Management des organisations · Lilia Trabelsi Masmoudi</small></div>
    <div className={revealClass(step,1,'opening-team')}>Rayen Sebei · Mohamed Nadhir Zouari · Nassim Mekni<br/>Eya Chaabouni · Nour Sahnoun</div>
  </div>;
}

function Question(){
  const {step}=useReveal();
  const problems=[['01','Satisfaction','client'],['02','Différenciation','concurrentielle'],['03','Performance','organisationnelle']];
  return <div className="editorial question"><Tag>01 / La question</Tag><h1>Au-delà d’une<br/><em>simple glace.</em></h1><div className="question-bottom"><div className="triptych">{problems.map(([n,a,b],i)=><article className={revealClass(step,i+1)} key={n}><b>{n}</b><span>{a}<br/>{b}</span></article>)}</div><blockquote className={revealClass(step,4)}>Comment Parad’Ice peut-elle améliorer sa satisfaction client, renforcer sa position concurrentielle sur le marché tunisien des glaces et optimiser son organisation interne afin d’assurer une croissance durable ?</blockquote></div></div>;
}

function Company(){
  const {step}=useReveal();
  const milestones=[['2012','La Marsa'],['2015','El Menzah 5'],['2017','Lac 1 · Plaza'],['2019','Azur City']];
  return <div className="company layout"><Head kicker="02 / Portrait" title="Une gelateria tunisienne." sub="Une identité artisanale d’inspiration italienne, construite depuis Ennasr."/><div className="company-grid"><div className="stat-block"><strong>2006</strong><span>Premier point de vente<br/>à Ennasr</span></div><div className="line-timeline">{milestones.map(([year,place],i)=><div className={revealClass(step,i+1)} key={year}><b>{year}</b><span>{place}</span></div>)}</div><div className={revealClass(step,4,'company-note')}><strong>11</strong><span>points de vente recensés par un agrégateur en 2026*</span><div className="seal">GELATERIA<br/>ARTIGIANALE</div></div></div><Source>* Référencement secondaire susceptible d’évoluer. Rapport, p. 5 ; S01, S06.</Source></div>;
}

const chain=['Achats','Réception & stockage','Laboratoire','Chaîne du froid','Boutiques','Client final'];
function ValueChain(){
  const {step,paused,reduced}=useReveal();
  return <div className="layout value"><Head kicker="03 / Modèle d’activité" title="De la matière première à l’expérience client."/><div className="chain"><motion.div className="value-rail" initial={false} animate={{scaleX:step/6}} transition={{duration:paused||reduced?0:.48,ease:[.22,.61,.36,1]}}/>{chain.map((name,i)=><div className={revealClass(step,i+1,'chain-item')} key={name}><span>{String(i+1).padStart(2,'0')}</span><b>{name}</b><i/></div>)}</div><div className={revealClass(step,6,'value-bottom')}><div className="ingredient-orbs"><span>Lait</span><span>Fruits</span><span>Chocolat</span><span>Pistache</span></div><p><em>Fabriquer</em> dans un laboratoire, coordonner le froid, puis servir : la valeur naît de toute la chaîne.</p></div><Source>Ingrédients déduits de la carte ; fournisseurs et volumes non publiés. Rapport, p. 5 ; S02, S11–S12.</Source></div>;
}

function Market(){
  const {step,paused,reduced}=useReveal();
  return <div className="layout market"><Head kicker="04 / Marché" title="Un marché attractif. Une concurrence intense."/><div className="market-grid"><div className={revealClass(step,1,'market-figure')}><div className="circle-stat"><svg viewBox="0 0 100 100" className="market-ring" aria-hidden="true"><motion.circle cx="50" cy="50" r="46" fill="none" stroke="#f2d9c6" strokeWidth="2" strokeLinecap="round" pathLength="1" initial={false} animate={{strokeDasharray:step>=1?'0.78 1':'0 1'}} transition={{duration:paused||reduced?0:.8}} transform="rotate(-90 50 50)"/></svg><strong>78<sup>%</sup></strong><span>GIPA · part projetée en valeur<br/>du marché tunisien total en 2026</span></div><small>Industrie ≠ segment artisanal</small></div><div className={revealClass(step,2,'market-players')}><div><span>Distribution industrielle</span><b>GIPA</b><small>Selja · Ola</small></div><div><span>Glaciers artisanaux</span><b>Parad’Ice</b><small>Maneken · Cerise Gelateria</small></div><div><span>Substituts</span><b>Desserts</b><small>Pâtisseries · boissons · cafés</small></div></div></div><Source>Projection Euromonitor, août 2026 ; rapport p. 6, S05. Ce chiffre ne représente pas le segment artisanal.</Source></div>;
}

const pestel=[
  {Icon:Landmark,name:'Politique',description:'Contrôle des circuits alimentaires'},
  {Icon:TrendingUp,name:'Économique',description:'Inflation et pouvoir d’achat'},
  {Icon:Users,name:'Socioculturel',description:'Qualité, sorties et préférences'},
  {Icon:Smartphone,name:'Technologique',description:'Fidélité numérique existante'},
  {Icon:Leaf,name:'Écologique',description:'Énergie, déchets et météo'},
  {Icon:ShieldCheck,name:'Légal',description:'Hygiène, froid et traçabilité'}
];
function Pestel(){
  const {step}=useReveal();
  return <div className="layout pestel"><Head kicker="05 / Diagnostic externe" title="Les forces qui façonnent le marché."/><div className="pestel-grid">{pestel.map(({Icon,name,description},i)=><article className={revealClass(step,Math.floor(i/2)+1)} key={name}><Icon className="pestel-icon" size={34} strokeWidth={1.5}/><div><b>{name}</b><p>{description}</p></div><span className="pestel-num">0{i+1}</span></article>)}</div><div className={revealClass(step,3,'pestel-band')}><b>5,6 %</b> inflation générale <i/> <b>8,5 %</b> alimentation et boissons · octobre 2026</div><Source>Rapport, p. 6 ; INS S07, réglementation S08. Conséquences présentées comme lecture managériale.</Source></div>;
}

const situations=[
  {title:'Affluence',incident:'La file s’allonge.',employee:'L’équipe signale le pic et prépare les consommables.',manager:'Le responsable répartit accueil, service et caisse.',outcome:'Flux plus lisible et attente mieux maîtrisée.'},
  {title:'Parfum indisponible',incident:'Un parfum est en rupture.',employee:'Le vendeur annonce l’indisponibilité et propose une alternative.',manager:'Le responsable transmet le besoin au stock et au laboratoire.',outcome:'Information claire et prochain réassort mieux anticipé.'},
  {title:'Réclamation',incident:'Un client exprime son insatisfaction.',employee:'Le vendeur écoute et vérifie la commande.',manager:'Le responsable décide d’une réponse dans les règles communes.',outcome:'Réclamation traitée et cause consignée.'}
];
function Operations(){
  const {step}=useReveal();
  const [selection,setSelection]=useState(0);
  useEffect(()=>{if(step>0)setSelection(Math.min(step-1,2))},[step]);
  const selected=situations[selection];
  return <div className="layout operations operations-v2"><Head kicker="09 / Terrain" title="Une journée dans une boutique."/><div className="day-flow">{['Ouverture','Accueil','Commande','Service','Paiement & fidélité','Stocks','Fermeture'].map((name,i)=><div key={name}><span>{String(i+1).padStart(2,'0')}</span><b>{name}</b></div>)}</div><div className="situations"><div><Tag>Quand le quotidien se tend</Tag><h2>Le manager<br/><em>coordonne.</em></h2></div><div className="scenario-list">{situations.map(({title},i)=><button onClick={()=>setSelection(i)} className={selection===i?'active':''} aria-pressed={selection===i} key={title}><b>{title}</b><span>{selection===i?'Situation sélectionnée':'+'}</span></button>)}</div></div><div className={revealClass(step,1,'scenario-detail')}><div><span>01 / INCIDENT</span><b>{selected.incident}</b></div><div><span>02 / EMPLOYÉ</span><b>{selected.employee}</b></div><div><span>03 / MANAGER</span><b>{selected.manager}</b></div><div><span>04 / EFFET ATTENDU</span><b>{selected.outcome}</b></div></div><Source>Scénarios d’analyse, non entretiens observés. Rapport, p. 14–17 et annexe B.</Source></div>;
}

function Customer(){
  const {step}=useReveal();
  return <div className="layout customer"><Head kicker="10 / Expérience client" title="Le client ne retient pas seulement le goût."/><div className="customer-criteria">{['Goût / qualité','Accueil','Attente','Propreté','Parfums disponibles'].map((name,i)=><div className={revealClass(step,1)} key={name}><span>0{i+1}</span><b>{name}</b></div>)}</div><div className={revealClass(step,2,'loyalty')}><div className="loyalty-intro"><div><Tag>Programme existant</Tag><h2>ParadICE<br/><em>fidélité</em></h2><p>Optimiser l’inscription, la proposition en caisse et le retour.</p></div><figure><img src="/assets/paradice/app-screen-qr.webp" alt="Capture officielle de l’application ParadICE montrant son écran QR de fidélité"/><figcaption>Capture officielle · Google Play</figcaption></figure></div><div className="journey">{['Découverte','Achat','QR fidélité','Récompense','Retour'].map((name,i)=><span className={revealClass(step,3)} style={{transitionDelay:`${i*.07}s`}} key={name}>{name}</span>)}</div></div><Source>Programme et application déjà en place ; rapport, p. 11, S04. Capture de l’application : Google Play, 2026.</Source></div>;
}

function Seasons(){
  const {step}=useReveal();
  return <div className="layout seasons"><Head kicker="11 / Planification" title="Anticiper l’été. Valoriser l’hiver."/><div className="season-pair"><div className={revealClass(step,1,'summer')}><span>01 / Saison chaude</span><h2>Été</h2><p>Prévoir les pics de fréquentation.</p><ul><li>Renforts & horaires</li><li>Parfums disponibles</li><li>Service rapide</li><li>Chaîne du froid</li></ul></div><div className={revealClass(step,2,'winter')}><span>02 / Saison froide</span><h2>Hiver</h2><p>Élargir les occasions de visite.</p><ul><li>Desserts complémentaires</li><li>Boissons chaudes</li><li>Offres saisonnières</li><li>Bûches glacées</li></ul></div></div><Source>Lecture qualitative de la saisonnalité, sans ventes mensuelles mesurées. Rapport, p. 5, 12 et 15 ; S02–S03.</Source></div>;
}

const pillars=[
  ['Fidéliser','Mesurer le ressenti, fluidifier le service et mieux exploiter l’application existante.','Réachat plus fréquent','Satisfaction · membres actifs'],
  ['Se différencier','Affirmer la qualité artisanale, tester de nouvelles recettes et rythmer les saisons.','Valeur perçue renforcée','Ventes pilote · réachat'],
  ['Mieux organiser','Clarifier les procédures, relier stocks et ventes, adapter les plannings.','Service plus régulier','Attente · ruptures · pertes']
];
function Strategy(){
  const {step}=useReveal();
  return <div className="layout strategy"><Head kicker="12 / Réponse stratégique" title="Trois priorités. Une croissance durable."/><div className="strategy-grid">{pillars.map(([name,action,impact,kpi],i)=><article className={revealClass(step,i+1)} key={name}><span>0{i+1}</span><h2>{name}</h2><p>{action}</p><div className="pillar-impact"><b>Effet attendu</b>{impact}</div><div><b>À suivre</b>{kpi}</div></article>)}</div><Source>Actions et indicateurs proposés par le rapport, p. 12–13 et 18 ; aucun résultat déjà mesuré.</Source></div>;
}

const roadmap=[
  ['Déc. 26 — Fév. 27','Mesurer & standardiser','État initial · procédures · formation','Boutiques · RH / qualité','Attente · conformité'],
  ['Mars — Mai 27','Préparer l’été','Prévisions · stocks · tests de recettes','Production · achats','Ruptures · ventes pilote'],
  ['Juin — Août 27','Piloter le pic','Files · disponibilité · satisfaction','Responsables de boutique','Attente · satisfaction'],
  ['Sept. — Nov. 27','Apprendre & ajuster','Bilan · hiver · fidélité','Marketing · direction','Membres actifs · ventes hors été']
];
function Roadmap(){
  const {step}=useReveal();
  return <div className="layout roadmap roadmap-v2"><Head kicker="13 / Déploiement" title="De l’analyse à l’action." sub="Un cycle de douze mois, de décembre 2026 à novembre 2027."/><div className="roadmap-line">{roadmap.map(([date,title,desc,owner,kpi],i)=><div className={revealClass(step,i+1,'roadmap-item')} key={date}><span>0{i+1}</span><small>{date}</small><h2>{title}</h2><p>{desc}</p><dl><dt>Fonction proposée</dt><dd>{owner}</dd><dt>À suivre</dt><dd>{kpi}</dd></dl></div>)}</div><div className="roadmap-note">Les cibles sont des objectifs proposés. La première étape consiste à mesurer une base commune par boutique.</div><Source>Calendrier proposé : rapport, p. 12–13. Fonctions et indicateurs proposés à partir du diagnostic.</Source></div>;
}

function Closing(){
  const {step}=useReveal();
  return <div className="closing"><Tag>Conclusion</Tag><h1>Le véritable avantage<br/>de Parad’Ice<br/><em>dépasse la glace.</em></h1><div className="closing-three"><span className={revealClass(step,1)}>La qualité du produit <b>attire.</b></span><span className={revealClass(step,2)}>La qualité du service <b>fidélise.</b></span><span className={revealClass(step,3)}>La qualité du management permet de <b>grandir durablement.</b></span></div><div className={revealClass(step,3,'closing-bottom')}><strong>MERCI POUR VOTRE ATTENTION</strong><small>{team.join(' · ')}</small></div></div>;
}

const views=[Opening,Question,Company,ValueChain,Market,Pestel,Porter,Swot,Organization,Operations,Customer,Seasons,Strategy,Roadmap,Closing];
export default function SlideView({index,paused}:Props){const View=views[index];return <div className={`slide slide-${index+1} ${paused?'paused':''}`}><View/></div>}
