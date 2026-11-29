export const team = ['Rayen Sebei', 'Mohamed Nadhir Zouari', 'Nassim Mekni', 'Eya Chaabouni', 'Nour Sahnoun'];

export type SlideMeta = {
  title: string;
  section: string;
  speaker: string;
  time: string;
  note: string;
  reveals: string[];
};

export const slides: SlideMeta[] = [
  {title:'Parad’Ice',section:'Ouverture',speaker:team[0],time:'0:25',note:'Présenter ESSAI, le sujet et l’idée directrice : une expérience de glace dépend aussi du management. Rapport, p. 1–3.',reveals:['Faire apparaître la promesse : produit, service et organisation.']},
  {title:'Au-delà d’une simple glace.',section:'Problématique',speaker:team[0],time:'0:30',note:'Énoncer la problématique exacte après les trois dimensions. Rapport, p. 3–4.',reveals:['Satisfaction client','Différenciation concurrentielle','Performance organisationnelle','Formuler la problématique.']},
  {title:'Une gelateria tunisienne.',section:'Entreprise',speaker:team[0],time:'0:30',note:'Premier point de vente à Ennasr en 2006. Les 11 boutiques sont un décompte secondaire de 2026, susceptible d’évoluer. Rapport, p. 5 ; S01, S06.',reveals:['2006 : Ennasr','2012–2015 : La Marsa, El Menzah 5','2017–2019 : Lac 1, Plaza et Azur City','Le réseau recensé en 2026.']},
  {title:'De la matière première à l’expérience client.',section:'Chaîne de valeur',speaker:team[1],time:'0:30',note:'Montrer les six maillons. L’activité de laboratoire est documentée ; les ingrédients sont déduits de la carte. Fournisseurs et volumes non publiés. Rapport, p. 5 ; S02, S11–S12.',reveals:['Achats','Réception et stockage','Laboratoire','Logistique et chaîne du froid','Boutiques','Client final.']},
  {title:'Un marché attractif. Une concurrence intense.',section:'Marché',speaker:team[1],time:'0:35',note:'Les 78 % sont projetés pour GIPA en valeur sur le marché tunisien total en 2026, et non sur le segment artisanal. Rapport, p. 6 ; S05.',reveals:['Situer la projection GIPA.','Distinguer industrie, glaciers artisanaux et substituts.']},
  {title:'Les forces qui façonnent le marché.',section:'PESTEL',speaker:team[1],time:'0:30',note:'Mettre l’accent sur inflation, attentes clients et sécurité alimentaire. INS : 5,6 % d’inflation générale, 8,5 % alimentation et boissons en octobre 2026. Rapport, p. 6 ; S07–S08.',reveals:['Cadre politique et économique','Attentes socioculturelles et fidélité numérique','Énergie, froid et sécurité sanitaire.']},
  {title:'La différenciation face aux cinq forces.',section:'Porter',speaker:team[2],time:'0:35',note:'La rivalité est forte. Révéler les quatre pressions autour, puis sélectionner une force pour son argument. Touches 1–5. Rapport, p. 7.',reveals:['Nouveaux entrants : moyenne','Fournisseurs : moyen','Clients : moyen à fort','Substituts : forte.']},
  {title:'Atouts, fragilités, possibilités, pressions.',section:'SWOT',speaker:team[2],time:'0:35',note:'Cliquer ou révéler chaque quadrant. Les forces sont établies, les faiblesses sont des risques de gestion à vérifier. Le froid est une contrainte sectorielle, classée en menaces. Rapport, p. 8.',reveals:['Forces internes','Faiblesses à maîtriser','Opportunités externes','Menaces externes.']},
  {title:'Comment organiser l’excellence ?',section:'Organisation',speaker:team[2],time:'0:35',note:'Organigramme analytique, pas document officiel. Distinguer direction stratégique, management intermédiaire des fonctions, première ligne en boutique et personnel opérationnel. Fayol : unité de commandement ; Taylor : spécialisation. Line décide, staff conseille. Stratégie centralisée, service courant délégué ; l’éventail de subordination varie selon la boutique. Rapport, p. 9–10.',reveals:['Direction générale','Fonctions spécialisées','Responsabilités des fonctions','Responsables des boutiques','Équipes opérationnelles','Autorité line et appui staff.']},
  {title:'Une journée dans une boutique.',section:'Opérations',speaker:team[3],time:'0:35',note:'Le parcours et les incidents sont des scénarios d’analyse, pas des entretiens observés. Montrer action employé, décision manager et effet attendu sur le service. Rapport, p. 14–17, annexe B.',reveals:['Pic d’affluence','Parfum indisponible','Réclamation client.']},
  {title:'Le client ne retient pas seulement le goût.',section:'Expérience',speaker:team[3],time:'0:35',note:'La qualité perçue englobe produit, accueil, attente, propreté et choix. Le programme ParadICE existe déjà ; il faut l’optimiser. Rapport, p. 11 ; S04.',reveals:['Les cinq dimensions de satisfaction','Le parcours de fidélité existant','Mesurer le retour client.']},
  {title:'Anticiper l’été. Valoriser l’hiver.',section:'Saisonnalité',speaker:team[3],time:'0:30',note:'Été : renforts, stocks, rapidité, froid. Hiver : desserts, boissons, bûches. La lecture de demande reste qualitative. Rapport, p. 5, 12 et 15 ; S02–S03.',reveals:['Préparer la saison chaude','Valoriser la saison froide.']},
  {title:'Trois priorités. Une croissance durable.',section:'Stratégie',speaker:team[4],time:'0:40',note:'Relier chaque pilier à une action, un bénéfice attendu et un KPI proposé. Aucun résultat n’est déjà mesuré. Rapport, p. 12–13 et 18.',reveals:['Fidéliser','Se différencier','Mieux organiser.']},
  {title:'De l’analyse à l’action.',section:'Feuille de route',speaker:team[4],time:'0:40',note:'Calendrier proposé de décembre 2026 à novembre 2027. Nommer les fonctions responsables proposées et les indicateurs, sans inventer de résultats. Rapport, p. 12–13.',reveals:['Décembre–février : base commune','Mars–mai : préparation estivale','Juin–août : pilotage en temps réel','Septembre–novembre : bilan et hiver.']},
  {title:'Le véritable avantage dépasse la glace.',section:'Conclusion',speaker:team[4],time:'0:30',note:'Rappeler successivement produit, service, management. Terminer par le remerciement et ouvrir les questions. Rapport, p. 18.',reveals:['La qualité du produit attire.','La qualité du service fidélise.','La qualité du management permet de grandir durablement.']}
];

export type Reference = {id:string; title:string; organization:string; date:string; url?:string};
export const references: Reference[] = [
  {id:'Rapport',title:'Parad’Ice Tunisie — Étude stratégique et diagnostic managérial',organization:'Groupe ESSAI, Université de Carthage',date:'Novembre 2026'},
  {id:'S01',title:'Historique, siège et taille déclarée de Parad’Ice',organization:'Parad’Ice / LinkedIn',date:'Consulté en 2026',url:'https://tn.linkedin.com/company/glacier-parad-ice'},
  {id:'S02',title:'Carte été 2024',organization:'Parad’Ice',date:'2024',url:'https://www.paradice.tn/sites/default/files/2024-06/summer-2024_0.pdf'},
  {id:'S03',title:'Collection de bûches glacées',organization:'Parad’Ice',date:'2024–2025',url:'https://www.paradice.tn/sites/default/files/2024-12/la-buche-2025_0.pdf'},
  {id:'S04',title:'Application et programme de fidélité ParadICE',organization:'Parad’Ice / Google Play',date:'Documentation 2022 ; application consultée en 2026',url:'https://play.google.com/store/apps/details?id=com.paradice.loyalty'},
  {id:'S05',title:'Ice Cream in Tunisia',organization:'Euromonitor International',date:'Août 2026',url:'https://www.euromonitor.com/ice-cream-in-tunisia/report'},
  {id:'S06',title:'Points de vente relayés depuis le compte Parad’Ice',organization:'Yawakit',date:'Consulté en novembre 2026',url:'https://www.yawakit.com/categories/gastronomie/instagram-glaces-paradice'},
  {id:'S07',title:'Indice des prix à la consommation, octobre 2026',organization:'Institut national de la statistique (INS)',date:'5 novembre 2026',url:'https://www.ins.tn/publication/indice-des-prix-la-consommation-octobre-2026'},
  {id:'S08',title:'Textes relatifs à la sécurité alimentaire',organization:'Législation tunisienne',date:'2019 et 2024',url:'https://lois.tn/doc/58759'},
  {id:'S09',title:'Maneken lance une nouvelle gamme de glaces artisanales',organization:'Tuniscope',date:'22 juillet 2025',url:'https://www.tuniscope.com/article/410162/consomation/marques/maneken-lance-sa-nouvelle-gamme-glaces-artisanales-491214'},
  {id:'S10',title:'Avis publics sur Parad’Ice La Marsa',organization:'Tripadvisor',date:'Consulté en novembre 2026',url:'https://www.tripadvisor.fr/Restaurant_Review-g297946-d8055221-Reviews-Parad_ice-La_Marsa_Tunis_Governorate.html'},
  {id:'S11',title:'Fiche recruteur : laboratoire de fabrication',organization:'EmploiTunisie',date:'Annonce historique',url:'https://www.emploitunisie.com/recruteur/167311'},
  {id:'S12',title:'Offre magasinier : réception, stockage et inventaires',organization:'EmploiTunisie',date:'Annonce historique',url:'https://www.emploitunisie.com/offre-emploi-tunisie/magasinier-tunis-167314'},
  {id:'S13',title:'Site et réseau de boutiques',organization:'Parad’Ice',date:'Consulté en novembre 2026',url:'https://www.paradice.tn/'},
  {id:'S14',title:'Programme de fidélité et récompenses',organization:'Baskin-Robbins',date:'Consulté en novembre 2026',url:'https://www.baskinrobbins.com/'},
  {id:'S15',title:'Innovations non laitières',organization:'Ben & Jerry’s',date:'Consulté en novembre 2026',url:'https://www.benjerry.com/'},
  {id:'S16',title:'Identité produit et saisonnalité',organization:'Amorino',date:'Consulté en novembre 2026',url:'https://www.amorino.com/'},
  {id:'S17',title:'Cours de management des organisations',organization:'L. Trabelsi Masmoudi, ESSAI',date:'2026–2027'}
];
