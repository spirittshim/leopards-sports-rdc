// =====================================================================
//  DONNÉES DU SITE LEOPARDS SPORTS RDC TV — le seul fichier à modifier.
//  Ouvrez-le avec le Bloc-notes, changez le texte entre les guillemets, enregistrez,
//  puis renvoyez le dossier sur Netlify (glisser-déposer).
//
//  À modifier le plus souvent :
//   - MATCHS_AVENIR ........ prochains matchs (date AAAA-MM-JJ, heure, lieu)
//   - RESULTATS_LEOPARDS ... derniers résultats
//   - GROUPE_E ............. classement des éliminatoires CAN 2027
//   - LINAFOOT ............. classement provisoire et résultats du championnat
//   - INFOS ................ bandeau rouge qui défile
//   - ACTUS_BRUTES ......... articles (image : nom du fichier dans le dossier assets)
//   - GRILLE ............... grille des programmes de la semaine
//   - TRAD ................. textes du menu en français, lingala et anglais
//  Le reste (fonctions) ne doit pas être modifié.
// =====================================================================
const BLOBMAP = {"3bc462700194e9692b0e9d9cce3ee9cd": "logo-rond.jpg", "5d8ab285fe51bcb2a8d42042b98a709c": "equipe-yanick.jpg", "803cdbf5237ab2890f5fc282d287e145": "sponsor-inspire-photo.jpg", "38940cbf13925a5666dd6be5eb9a68f7": "partenaire-podcast-inspire.webp", "db33b06006b074ff582107647ccb1818": "partenaire-tala-awa-tv.jpg", "a7cb9efeea186399ce81165d1bbc43b9": "qr-leopards.svg", "9812b2a8f7c75639f27db5ff59f404ce": "banniere.png", "bd308a8ebc8c5917185c5606c15b6060": "actu-leopards-fecofa.jpg", "5feed0b048b10e3a61e01322ae99aece": "actu-pululu.jpg", "1114d397f3b10a31cfd39966b1d5c73f": "actu-caf.png", "2a2d3248dea9d6e399e2d81441f44907": "matchday-j5-groupe-a.png", "a4644f7dc01810e4a9e97d3fe0220ee2": "matchday-j5-groupe-b.png", "4dcd7663c2463d1c73559312a05585c8": "actu-victoire-sierra-leone.webp", "0d2d4326054eb7c573e19129adbbed2e": "actu-leopards-entrainement.jpg", "d19cb35504e8af228d263e513d73020d": "actu-sierra-leone-entrainement.jpg", "b76e08eb4b9ac48c2988fa7f11720242": "actu-sierra-leone-conference.jpg", "eaa232e9808a32b6224b29bea5756b48": "actu-supporters-18000.jpg", "a52d565a5c8eb067c0d280061522dc3e": "affiche-18000-spectateurs.png", "4b4190d53e1c3fd04e25e6d7b538a356": "actu-cap-sur-casablanca.webp", "eec3abe47c17125d00ae932b258926ad": "actu-u23-victoire-nigeria.webp", "c5638255fbdaaa901d746e301bddf517": "actu-derby-handball-logo.png", "0c21cefa9c2555e45afe6a37d384f62b": "actu-bakole-wilder.jpg", "ee8f13fdf1f222b97cce7be72340412b": "actu-basket-fauteuil-dames.webp", "4180913c577ec7b61d21aeae8084abba": "actu-hommage-deux-joueurs.jpg", "1ba664eff67d372fdfc40e7b2913c8cf": "actu-handball-rdc-mali.jpg", "7ac0e9d0a22a061d426c5379af49c08c": "fb-8.jpg", "427670e038675993f696d10a50189b56": "fb-9.jpg", "26afeb4060a5facb4475455abf82d884": "fb-10.jpg", "beff0e614ce86aa9a2060e764571e829": "fb-11.jpg", "3e8ff1951ee74bfee201ac90989c7aa4": "fb-12.jpg", "8a61a642150caa75511f60d3c6c64424": "fb-19.jpg", "f21c82d74d47c101b256e09a621710da": "fb-20.jpg", "a01f38115f89c43bf1f3e9604d6a50cf": "fb-21.jpg", "57d3b815f1ec4ac0e5cecfc3d4367fd6": "fb-22.jpg", "be264f1e08a65cf76301163ba595ad5f": "fb-23.jpg", "6b027ff2818a23e2b1b4237d8cc38f04": "fb-24.jpg", "db16de53e5bc21e41aaf9ad95c8c014f": "fb-28.jpg", "7027cf790c3c21cc78e715bc9d422d61": "fb-30.jpg", "f8c2a90edb2ce9ccd30a90bb06b754d4": "fb-34.jpg", "71a0b0bafcefc5e1e04f2b172b9944c9": "fb-36.jpg", "0da3ab44f6bb5e50b0d93e786e6983d5": "fb-38.jpg", "64779d0c3b22afda4fa5a8d3a591d1e0": "fb-39.jpg", "d943a130b5cd7b13045168c99ab08b4a": "fb-40.jpg", "7e501d56ab7f7b9b6153fca8c0f81d8a": "fb-41.jpg", "387b318690b42234fbb6fe782632d188": "fb-42.jpg", "be7b141128d26d86dd546478ab413b5b": "fb-43.jpg", "789928d2ef5b2985c1a6dbc7ec10e551": "fb-44.jpg", "a49dd46924b0b9f95d6b7783e8b2365f": "fb-49.jpg", "792375cf861843d9a0546053d94674b6": "fb-51.jpg", "c6ca045b07dc09df2cb6474a14ad0ae2": "fb-53.jpg", "85b49880afb5949a55de9578e768e2a3": "fb-55.jpg", "605557ee925b6def247c7114a00830fc": "fb-57.jpg", "3b688f1c9b6d4bf83e52e8f990398929": "fb-58.jpg", "a19c574e09c059d93e5e6db3b7672067": "fb-60.jpg", "404c2cb08a639da75b96c6167d08de7f": "fb-62.jpg", "f70c860c5e202abf03dea410bd164cca": "fb-63.jpg", "3a95bbbdeeffb45f59ba5177fe453924": "fb-64.jpg", "4e39d90dd8232015ab099703230cff8f": "fb-65.jpg", "895cac0c7aa7436b1e6510b3e7871128": "fb-71.jpg", "005e514e219e628a8dccfa51734f237a": "fb-73.jpg", "472c8f1e32552fa9df7cac05befa7236": "fb-78.jpg", "40fc155c69962df285b95979e371ea92": "cdm-46.jpg", "efe866267cc71cd2f20863098e2e1e8a": "cdm-47.jpg", "92e5db43022b99655f5b5fa5c568da89": "cdm-52.jpg", "ba8aba6885c610b6711356c1f8f78d54": "cdm-67.jpg", "67e1dda5fd7cd9c20e0728180c9b2fbd": "cdm-75.jpg", "29c17b846d9221f5def719f492be4c12": "cdm-76.jpg", "a3bd401185b3b4b433c3ca97d361c528": "cdm-80.jpg", "57cda1e11f345c04620b2eb8dcbc1ff1": "cdm-81.jpg", "9cc637dd14d9a6770f611a0dff72d220": "cdm-83.jpg", "a7953f4b86b80af1427e6c024366c804": "cdm-84.jpg", "4e7591e7a035cf425a09af7455ea08df": "cdm-85.jpg", "3f2130de36fc9562e61edd3b1ee87730": "cdm-86.jpg", "4f409f815385fe37bbce8e2541db7628": "cdm-91.jpg", "d2d5387b55d6d30ecbb9c633fb249444": "cdm-50.jpg"};


const BADGES = { Seniors: ['#F7D618', '#0B0F1A'], U23: ['#2F6BFF', '#FFFFFF'], Dames: ['#E0262F', '#FFFFFF'], Linafoot: ['#2E9E4F', '#FFFFFF'], Handball: ['#FF8A00', '#0B0F1A'] };
const NOMS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const kinNow = () => { const n = new Date(); return new Date(n.getTime() + (60 + n.getTimezoneOffset()) * 60000); };
const isoDe = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fmtIso = iso => { const d = new Date(iso + 'T12:00:00'); return NOMS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; };
const GRILLE = [
['Lundi', 'Bilan du week-end', [['09:00', 'Bonjour Sport', 'Magazine', 'Les grandes nouvelles du week-end'], ['13:00', 'Flash Sport', 'Flash', 'Résultats et actualités'], ['19:00', 'Le Grand Débrief', 'Débat', 'Analyse du week-end']]],
['Mardi', 'Talents congolais', [['10:00', 'Objectif Léopards', 'Léopards', 'Actualité de la sélection'], ['15:00', 'Talents Congolais', 'Magazine', 'Joueurs congolais à l’étranger'], ['20:00', 'Podcast Inspire', 'Podcast', 'Interview, parcours inspirant']]],
['Mercredi', '100% Léopards', [['09:00', 'Flash Sport', 'Flash', 'Nouvelles du jour'], ['18:00', 'Focus Joueur', 'Portrait', 'Portrait d’un joueur'], ['20:00', '100% Foot RDC', 'Débat', 'Débat football']]],
['Jeudi', 'Débat et analyse', [['10:00', 'Léopards U23', 'Léopards', 'Actualité des jeunes'], ['16:00', 'Tour d’Europe', 'Magazine', 'Performances des Congolais'], ['20:00', 'Décryptage', 'Analyse', 'Analyse tactique']]],
['Vendredi', 'Avant-match', [['09:00', 'Bonjour Sport', 'Magazine', 'Actualités'], ['15:00', 'Agenda du Week-end', 'Agenda', 'Matchs à suivre'], ['20:00', 'Avant-Match', 'Match', 'Présentation des rencontres']]],
['Samedi', 'Direct et résultats', [['10:00', 'Flash Sport', 'Flash', 'Dernières nouvelles'], ['15:00', 'Live / Suivi Match', 'Direct', 'Résultats en direct'], ['20:00', 'Réactions', 'Réactions', 'Interviews et réactions']]],
['Dimanche', 'Grand bilan sportif', [['10:00', 'Le Foot du Dimanche', 'Magazine', 'Résultats'], ['17:00', 'Top & Flop', 'Analyse', 'Performances du week-end'], ['20:00', 'Grand Bilan', 'Bilan', 'Résumé de la semaine']]]
];
const prochainDirect = () => {
  const kin = kinNow();
  for (let k = 0; k < 8; k++) {
    const d = new Date(kin.getTime() + k * 86400000); d.setHours(0, 0, 0, 0);
    const g = GRILLE.find(x => x[0].toLowerCase() === NOMS[d.getDay()]);
    for (const e of g[2]) {
      const t = new Date(d.getTime() + (+e[0].slice(0, 2) * 60 + +e[0].slice(3)) * 60000);
      if (t > kin) {
        const s = Math.floor((t - kin) / 1000);
        const pad = n => String(n).padStart(2, '0');
        const j = Math.floor(s / 86400);
        return { titre: e[1], quand: (k === 0 ? 'aujourd’hui' : k === 1 ? 'demain' : NOMS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]) + ' à ' + e[0],
          compte: (j > 0 ? j + ' j ' : '') + pad(Math.floor(s % 86400 / 3600)) + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60) };
      }
    }
  }
  return { titre: '', quand: '', compte: '' };
};
const MATCHS_AVENIR = [
{ equipe: 'Handball', iso: '2026-12-10', domicile: 'RDC', exterieur: 'Congo-Brazzaville', competition: 'CAN handball dames 2026 · demi-finale', heure: 'Heure à confirmer', lieu: 'Hammamet, Tunisie' },
{ equipe: 'Seniors', iso: '2027-03-24', domicile: 'Guinée équatoriale', exterieur: 'RDC', competition: 'Éliminatoires CAN 2027 · 5e journée', heure: 'Heure à confirmer', lieu: 'Guinée équatoriale' },
{ equipe: 'Seniors', iso: '2027-03-28', domicile: 'RDC', exterieur: 'Zimbabwe', competition: 'Éliminatoires CAN 2027 · 6e journée', heure: 'Heure à confirmer', lieu: 'Kinshasa' }
];
const prochainsMatchs = accent => {
  const iso = isoDe(kinNow());
  return MATCHS_AVENIR.filter(m => m.iso >= iso).sort((a, b) => a.iso < b.iso ? -1 : 1).map(m => {
    const jours = Math.round((new Date(m.iso + 'T12:00:00') - new Date(iso + 'T12:00:00')) / 86400000);
    return { ...m, date: fmtIso(m.iso), badgeFond: BADGES[m.equipe][0], badgeTexte: BADGES[m.equipe][1],
      couleurDom: m.domicile === 'RDC' ? accent : '#F4F6FA', couleurExt: m.exterieur === 'RDC' ? accent : '#F4F6FA',
      jx: jours === 0 ? 'Jour de match' : 'J-' + jours };
  });
};
const INFOS = (() => { const l = [
'Handball : derby des deux Congo ! RDC – Congo-Brazzaville en demi-finale de la CAN dames, ce jeudi 10 décembre à Hammamet',
'Boxe : Martin Bakole affronte Deontay Wilder ce vendredi 11 décembre à Cardiff — combat à suivre sur Netflix',
'CAF Awards 2026 : Chancel Mbemba et Yoane Wissa dans le onze type africain de l’année',
'Décès de deux joueurs : le ministre des Sports convoque une réunion d’urgence avec la FECOFA et la LINAFOOT',
'Linafoot : l’AS Simba bat le FC Tanganyika 2–0 à Kolwezi — Mercato : Johan Bilingi signe au FC Gjilani (Kosovo)',
'Handball : les Léopards Dames qualifiées pour le Mondial 2027 après leur victoire 28–23 face au Cameroun !',
'FECOFA : la France financera 70 % de la modernisation du centre technique national Kurara Mpova',
'Boxe : Ferdinand Ilunga Luyoyo élu président de l’IBA Afrique pour quatre ans',
'Basket fauteuil : les championnes d’Afrique, qualifiées pour le Mondial 2027, dans une situation préoccupante à Kinshasa',
'Éliminatoires CAN 2027 : la RDC en tête du groupe E avec 10 points — prochain match : Guinée équatoriale – RDC le 24 mars 2027',
'Linafoot : le TP Mazembe accroché par l’AS Simba (1–1) — Coupe de la CAF : Maniema Union battu en Zambie par Red Arrows',
'En direct sur notre site : onglet Vidéos → « En direct », le live s’affiche automatiquement',
'Merci à notre sponsor Inspire Photo',
'Suivez tous nos directs sur YouTube, Facebook, Instagram, X et Twitch' ]; return l.concat(l); })();
const FB = 'https://www.facebook.com/profile.php?id=61590105838644';
const RUBRIQUES = { 'Léopards': '#F7D618', 'CAN 2027': '#2FA8FF', 'Mercato': '#3DD68C', 'Officiel': '#FF8A5B', 'Talents': '#5BD1D7', 'Linafoot': '#2E9E4F', 'Foot féminin': '#FF7AB6', 'Autres sports': '#B48CFF', 'CAF': '#E8C547', 'Coupe du Monde': '#8FA8E8', 'Hommage': '#A3ACBD' };
const ACTUS_BRUTES = [
{ iso: '2026-12-08', exact: 1, rubrique: 'Officiel', img: '', titre: 'Décès de deux joueurs : le ministre des Sports convoque une réunion d’urgence', corps: `Le gouvernement réagit après les drames survenus sur nos terrains.
Après deux décès en cinq jours, le ministre des Sports et Loisirs a convoqué une réunion d’urgence avec la FECOFA, la LINAFOOT, le CNMS (Conseil national de la médecine du sport), des experts du ministère de la Santé et le Comité olympique congolais.
Objectif : comprendre les causes de ces décès et évaluer la prise en charge médicale dans nos stades.
Shekinah Wankina N’Simba (FC Magheria) s’est effondré le 3 décembre à Kisangani, et Malumalu (FC Lubumbashi Sport) est décédé ce mardi 8 décembre après un malaise en plein match face au CS Don Bosco, au stade TP Mazembe. La rencontre a été arrêtée à la mi-temps.
Examens cardiaques avant la saison, défibrillateurs, ambulances obligatoires à chaque match : les attentes sont fortes. Aucune décision n’a encore été annoncée.
LÉOPARDS SPORTS RDC suivra ce dossier de près.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Linafoot', img: '', titre: 'Ligue 1 : l’AS Simba s’offre le FC Tanganyika (2–0) !', corps: `Victoire solide pour l’AS Simba !
Ce mardi 8 décembre, au stade Dominique Diur de Kolwezi, l’AS Simba a battu le FC Tanganyika 2–0, lors de la 9e journée de la phase préliminaire de la Linafoot.
Kinda Kalombo a ouvert le score juste après la pause (47e), sur une passe de Mbuka, avant qu’Augustin Lomalisa ne scelle la victoire dans le temps additionnel (90e+4).
Un succès précieux pour les hommes de John Birindwa, tandis que le club de Kalemie s’enfonce dans le doute.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Mercato', img: '', titre: 'Transfert : Johan Bilingi rebondit au FC Gjilani, au Kosovo', corps: `Johan Bilingi a retrouvé un club !
Sans club depuis le début de la saison, le latéral droit congolais s’est officiellement engagé avec le FC Gjilani, en première division du Kosovo, pour les six derniers mois de la saison.
Passé par Dunkerque, Guingamp, Concarneau et le Spartak Subotica (Serbie), Bilingi a déjà connu sa première sortie : un nul 1–1 face au leader, Prishtina, lors de la 16e journée.
Gjilani occupe la 4e place du championnat sur 10 équipes.
Bonne chance à lui dans cette nouvelle aventure !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Léopards', img: '', titre: 'CAF Awards 2026 : Chancel Mbemba et Yoane Wissa dans le onze type africain !', corps: `Deux Léopards parmi les meilleurs d’Afrique !
Lors de la cérémonie des CAF Awards 2026, organisée le mercredi 2 décembre à Lagos (Nigeria), le défenseur Chancel Mbemba et l’attaquant Yoane Wissa ont été retenus dans l’équipe type africaine de l’année.
Une belle récompense pour deux cadres des Léopards, au terme d’une année historique marquée par la participation de la RDC à la Coupe du monde 2026.
Le Marocain Achraf Hakimi a été sacré Joueur africain de l’année.
Bravo à nos Léopards, fierté du football congolais !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Autres sports', img: 'c5638255fbdaaa901d746e301bddf517', titre: 'Le derby des deux Congo ! Qui ira en finale ?', corps: `Kinshasa contre Brazzaville !
Les Léopards Dames de handball affrontent les Diables Rouges du Congo-Brazzaville en demi-finale de la CAN féminine de handball 2026, ce jeudi 10 décembre à Hammamet (Tunisie).
Après leur victoire face au Cameroun (28–23) et leur qualification pour le Mondial 2027, les Congolaises veulent maintenant une place en finale. En face, les Diables Rouges ont dominé la Guinée (32–24) en quart de finale.
Un duel fraternel, mais une place en finale est en jeu !
Tous derrière nos Léopards Dames ! Allez la RDC !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Autres sports', img: '0c21cefa9c2555e45afe6a37d384f62b', titre: 'Martin Bakole face à Deontay Wilder : le Congo attend son champion !', corps: `Le rendez-vous est pris !
Ce vendredi 11 décembre, le poids lourd congolais Martin Bakole croisera les gants avec l’Américain Deontay Wilder, ancien champion du monde WBC, au Principality Stadium de Cardiff, au pays de Galles.
Un combat de prestige en 10 reprises, programmé juste avant le choc Tyson Fury – Anthony Joshua, qui offre au Congolais une nouvelle occasion de faire parler son talent sur la scène internationale.
Bakole (21 victoires, 16 par KO) remplace Jai Opetaia, blessé, et part favori face au puncheur américain (45 victoires, 43 par KO).
Combat à suivre en direct sur Netflix, dans la nuit de vendredi à samedi.
Toute la RDC derrière son champion ! Bakole, fais briller le drapeau congolais !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Hommage', img: '4180913c577ec7b61d21aeae8084abba', titre: 'Le football congolais en deuil : deux joueurs, deux vies perdues sur le terrain', corps: `Le sport congolais traverse des moments douloureux.
En quelques jours seulement, deux footballeurs congolais ont perdu la vie après des malaises survenus en pleine compétition.
Shekinah Wankina N’Simba, joueur du FC Magheria, s’est effondré le jeudi 3 décembre au stade Lumumba de Kisangani, lors du match de Ligue 2 (zone Est) face à l’AS Nika. Les matchs prévus le lendemain ont été suspendus en sa mémoire.
Malumalu Ngiamba, joueur de FC Lubumbashi Sport, est lui aussi décédé après un malaise en plein match face au CS Don Bosco.
Ces drames interpellent les instances sportives sur la sécurité médicale des joueurs dans nos stades : présence d’ambulances, de médecins et de matériel de premiers secours à chaque rencontre.
Jouer au football ne devrait jamais coûter la vie.
Nos sincères condoléances aux familles endeuillées, aux clubs et à toute la communauté sportive congolaise.
Que leurs âmes reposent en paix.
LÉOPARDS SPORTS RDC` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Autres sports', img: '1ba664eff67d372fdfc40e7b2913c8cf', titre: 'Handball : les Léopards Dames qualifiées pour la Coupe du monde 2027 !', corps: `Immense fierté pour le sport congolais !
L’équipe nationale féminine de handball de la RDC a décroché son billet pour la Coupe du monde 2027, en Hongrie, grâce à son parcours à la CAN de handball dames, disputée en Tunisie.
Après avoir dominé le Maroc (35–18) en phase de groupes, les Léopards Dames, dirigées par Luís Monteiro, ont validé leur qualification ce mardi 8 décembre en battant le Cameroun (28–23).
Les Congolaises retrouvent ainsi le Mondial, avec l’ambition d’aller encore plus loin dans cette CAN.
Félicitations aux joueuses et au staff ! Tous derrière nos Léopards Dames !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Linafoot', img: '', titre: 'Ligue 1 : le TP Mazembe accroché par l’AS Simba (1–1) !', corps: `Les Corbeaux repartent avec un point seulement !
Le TP Mazembe a été tenu en échec par l’AS Simba (1–1) en championnat national Illicocash Ligue 1, dans le groupe A.
Les Lushois n’ont pas réussi à faire la différence face à une équipe de Simba accrocheuse et bien organisée.
Un résultat qui freine encore Mazembe dans sa course au haut du classement.
Les Corbeaux devront vite se reprendre lors des prochaines journées !
Ne manquez rien de l’actualité du sport congolais ! Abonnez-vous à LÉOPARDS SPORTS RDC et partagez nos publications.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Autres sports', img: 'ee8f13fdf1f222b97cce7be72340412b', titre: 'Basket fauteuil : nos championnes d’Afrique en difficulté à Kinshasa', corps: `Alerte sportive !
Les Léopards dames de basket fauteuil, championnes d’Afrique et qualifiées pour la Coupe du monde 2027, auraient été expulsées de leur hôtel à Kinshasa faute de paiement.
Une situation difficile pour des athlètes qui font briller le drapeau congolais sur la scène continentale.
LÉOPARDS SPORTS RDC appelle les autorités sportives à tout mettre en œuvre pour offrir à nos championnes des conditions dignes de leur rang.
Elles nous ont rendus fiers. À nous de les soutenir !
Ne manquez rien de l’actualité du sport congolais ! Abonnez-vous à LÉOPARDS SPORTS RDC et partagez nos publications.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Autres sports', img: '', titre: 'Boxe : Ferdinand Ilunga Luyoyo élu président de l’IBA Afrique !', corps: `Un Congolais à la tête de la boxe africaine !
Ferdinand Ilunga Luyoyo a été élu président de l’IBA Afrique pour un mandat de quatre ans.
Une nouvelle responsabilité de taille pour le dirigeant congolais, et une belle reconnaissance pour la RDC sur la scène sportive continentale.
Félicitations à Ferdinand Ilunga Luyoyo et bon mandat !
Ne manquez rien de l’actualité du sport congolais ! Abonnez-vous à LÉOPARDS SPORTS RDC et partagez nos publications.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'CAF', img: '', titre: 'Coupe de la Confédération : Maniema Union tombe en Zambie', corps: `Soirée difficile pour les Unionistes !
L’AS Maniema Union s’est inclinée en Zambie face à Red Arrows, en Coupe de la Confédération africaine de la CAF.
Une défaite qui complique la mission du club de Kindu dans cette compétition continentale.
Les Unionistes devront réagir rapidement pour garder leurs chances intactes.
Tous derrière Maniema Union !
Ne manquez rien de l’actualité du sport congolais ! Abonnez-vous à LÉOPARDS SPORTS RDC et partagez nos publications.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-12-08', exact: 1, rubrique: 'Officiel', img: '', titre: 'FECOFA : la France financera 70 % de la modernisation du centre Kurara Mpova', corps: `Bonne nouvelle pour le football congolais !
La RDC franchit une nouvelle étape dans la modernisation de son football : un accord vient d’être signé entre la RDC et la France pour la modernisation du Centre technique national Kurara Mpova, à Kinshasa.
La France prendra en charge plus de 70 % du financement des travaux.
Objectif : améliorer la formation des jeunes talents, renforcer les infrastructures et préparer les futures générations des Léopards.
Un investissement important pour l’avenir du football congolais !
Le talent congolais mérite de grandes infrastructures !
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-11-13', exact: 1, rubrique: 'Léopards', img: 'eec3abe47c17125d00ae932b258926ad', titre: 'Coup de tonnerre à Lubumbashi ! Les Léopards U23 terrassent le Nigeria (2–0) !', corps: `La RDC s’impose face au Nigeria (2–0), ce vendredi 13 novembre au stade TP Mazembe de Lubumbashi, en manche aller du deuxième tour des éliminatoires de la CAN U-23 Égypte 2027.
Un but contre son camp et une réalisation de Filozofe Mambete (35e) offrent une belle victoire aux hommes de Guy Bukasa.
Match retour : mardi 17 novembre à 16h00 (heure de Kinshasa), au Nigeria.
Les Léopards sont proches de la qualification !
Ne manquez rien de l’actualité du sport congolais ! Abonnez-vous à LÉOPARDS SPORTS RDC, activez la cloche et partagez nos publications pour soutenir le sport congolais.
LÉOPARDS SPORTS RDC – Toute l’actualité du sport congolais !` },
{ iso: '2026-11-13', exact: 1, rubrique: 'CAN 2027', img: '4b4190d53e1c3fd04e25e6d7b538a356', titre: 'Les Léopards mettent le cap sur Casablanca !', corps: `Direction le Maroc pour les Fauves congolais !
Après leur belle victoire (3–1) à Kinshasa, les Léopards prennent la direction de Casablanca pour affronter la Sierra Leone lors du match retour des éliminatoires de la CAN 2027.
Objectif : confirmer et se rapprocher davantage de la qualification !
Rendez-vous le mardi 17 novembre à Casablanca (Maroc).
Tous derrière nos Léopards !` },
{ iso: '2026-11-12', exact: 1, rubrique: 'CAN 2027', img: '4dcd7663c2463d1c73559312a05585c8', titre: 'Les Léopards frappent fort : victoire 3–1 face à la Sierra Leone !', corps: `La RDC s’impose avec brio face à la Sierra Leone sur le score de 3 buts à 1, ce jeudi 12 novembre au Stade des Martyrs de Kinshasa, en éliminatoires de la CAN 2027.
Les buteurs congolais :
Yoane Wissa (4’)
Samuel Moutoussamy (35’)
Edo Kayembe (58’)
Pour la Sierra Leone, Samuel Bekoe a réduit l’écart à la 83e minute.
Une belle performance des Léopards qui font vibrer les supporters congolais ! Avec 9 points en 3 matchs, la RDC est seule en tête du groupe E.
Prochain rendez-vous : Sierra Leone – RDC, le mardi 17 novembre à Casablanca (Maroc).
Félicitations aux Léopards ! Allez les Léopards !` },
{ iso: '2026-11-11', exact: 1, rubrique: 'Léopards', img: '0d2d4326054eb7c573e19129adbbed2e', titre: 'Léopards : unis et concentrés avant la réception de la Sierra Leone', corps: `Les Léopards de la RDC poursuivent leur préparation sous la direction de Sébastien Desabre, à la veille de la réception de la Sierra Leone dans le cadre des éliminatoires de la CAN 2027.
Les joueurs se sont retrouvés sur la pelouse pour une séance d'entraînement placée sous le signe de la concentration et de la cohésion, avant de se rassembler en cercle autour du staff technique.
Avec deux victoires en deux matchs, la RDC est en tête du groupe E et veut poursuivre sur sa lancée.
Rendez-vous ce jeudi 12 novembre à 17h00 au Stade des Martyrs. Tous derrière les Léopards !` },
{ iso: '2026-11-11', exact: 1, rubrique: 'CAN 2027', img: 'a52d565a5c8eb067c0d280061522dc3e', titre: '18 000 supporters autorisés pour pousser les Léopards face à la Sierra Leone', corps: `Bonne nouvelle pour le peuple congolais : selon la FECOFA, 18 000 spectateurs seront autorisés au Stade des Martyrs pour le choc RDC – Sierra Leone, ce jeudi 12 novembre à 17h00, dans le cadre des éliminatoires de la CAN 2027.
Supporters congolais, faisons de cette rencontre une véritable fête nationale ! Unissons nos voix, nos chants et nos encouragements pour pousser nos Fauves vers la victoire.
18 000 places, une seule mission : la victoire pour la RDC. Tous derrière les Léopards !` },
{ iso: '2026-11-11', exact: 1, rubrique: 'CAN 2027', img: 'b76e08eb4b9ac48c2988fa7f11720242', titre: 'Sierra Leone : le sélectionneur et le capitaine affichent leur confiance avant le choc', corps: `À la veille de leur confrontation face aux Léopards de la RDC, le sélectionneur des Leone Stars, Didier Gomes Da Rosa, et le capitaine Osman Kakay se montrent confiants.
Lors de la conférence de presse d'avant-match organisée ce matin à Kinshasa, les deux hommes ont rassuré leurs supporters sur l'état de préparation de leur équipe et affiché leur détermination à donner le meilleur sur le terrain.
Le message est clair : la Sierra Leone se dit prête à relever le défi. Congolais, la réponse doit venir sur le terrain ! Mobilisons-nous derrière nos Fauves et montrons que Kinshasa est derrière ses Léopards.` },
{ iso: '2026-11-11', exact: 1, rubrique: 'CAN 2027', img: 'd19cb35504e8af228d263e513d73020d', titre: 'Sierra Leone : derniers réglages à Kinshasa avant le choc face aux Léopards', corps: `Les Leone Stars ont bouclé leur dernière séance d'entraînement à Kinshasa, à la veille de leur confrontation face aux Léopards de la RDC, dans le cadre des éliminatoires de la CAN 2027.
Au programme : exercices tactiques et mises en situation de match pour préparer au mieux cette rencontre importante.
La séance s'est achevée par un message de motivation d'Abdul Pascal Gbla, membre du comité exécutif de la SLFA et chef de la délégation, à l'endroit des joueurs et du staff technique.
Peuple congolais, c'est le moment de nous unir ! Rendez-vous ce jeudi 12 novembre à 17h00 au Stade des Martyrs. Un seul peuple, un seul drapeau, une seule équipe : les Léopards !` },
{ iso: '2026-11-11', exact: 1, rubrique: 'Linafoot', img: '2a2d3248dea9d6e399e2d81441f44907', titre: 'Matchday : 5e journée de l’Illicocash Ligue 1 (groupe A)', corps: `Voici le programme des rencontres du jour dans les groupes A et B du championnat national.
Rendez-vous dans nos différents stades pour soutenir nos équipes et vibrer au rythme du football congolais !
Mercredi 11 novembre 2026 :
CS Manika – AS Butras, 13h00, stade Dominique Diur
Blessing FC – AS Saint-Luc, 13h00, stade Dominique Diur
FC Tanganyika – AS New Soger, 15h00, stade Joseph Kabila
FC Lubumbashi Sport – AS Malole, 15h00, stade Kibassa Maliba` },
{ iso: '2026-11-11', exact: 1, rubrique: 'Linafoot', img: 'a4644f7dc01810e4a9e97d3fe0220ee2', titre: 'Matchday : 5e journée de l’Illicocash Ligue 1 (groupe B)', corps: `Mercredi 11 novembre 2026 :
New Jak FC – FC MK, 13h00
AS Vita Club – Aigles du Congo, 15h00 (match annoncé reporté)
AS Dauphin Noir – Novakin FC, 15h00
Jeudi 12 novembre 2026 :
Ufalya Simba – Étoile du Congo, 15h00
Étoile du Kivu – FC Renaissance, 15h00
Céleste FC – Maniema Union, 15h00` },
{ iso: '2026-11-10', exact: 1, rubrique: 'Linafoot', img: '', titre: 'Linafoot : Céleste FC s’envole, Maniema Union fait tomber Vita Club', corps: `Le championnat national Illicocash Ligue 1 bat son plein. La saison 2026-2027 a débuté le 20 octobre 2026 avec 25 clubs répartis en deux groupes.
Maniema Union s'est imposé 2-1 face à l'AS Vita Club le 7 novembre, une victoire importante dans le groupe B.
Le grand derby lushois entre Mazembe et Lupopo s'est terminé sur un score nul de 0-0, le 7 novembre.
Céleste FC s'est imposé 2-0 face aux Aigles du Congo le 8 novembre.
La rencontre Vita Club – Aigles du Congo prévue le 11 novembre a été reportée à une date ultérieure, à la demande de Vita Club, en raison des convocations internationales.
Classement provisoire, groupe A : Blessing FC, FC Tanganyika, AS Malole et Lubumbashi Sport (6 pts), puis FC Lupopo (5 pts).
Groupe B : Céleste FC (11 pts), Ufalya Simba (9), Maniema Union (6), FC MK (6), Étoile du Kivu (5).
Classements provisoires, non encore homologués par la Ligue.` },
{ iso: '2026-11-10', exact: 1, rubrique: 'Léopards', img: '7ac0e9d0a22a061d426c5379af49c08c', fb: 'https://www.facebook.com/photo/?fbid=122128429191336861', titre: 'Bakambu est de retour !', corps: `Le buteur retrouve la tanière des Léopards.
L'attaquant congolais Cédric Bakambu figure parmi les 26 joueurs convoqués par le sélectionneur Sébastien Desabre pour la double confrontation face à la Sierra Leone.
Son retour apporte une nouvelle option offensive à la sélection congolaise.
Tous derrière nos Léopards !` },
{ iso: '2026-11-09', exact: 0, rubrique: 'CAN 2027', img: '427670e038675993f696d10a50189b56', fb: 'https://www.facebook.com/photo/?fbid=122128428123336861', titre: 'Les Léopards en mode préparation !', corps: `La tanière congolaise est en pleine préparation à Kinshasa !
Sous la direction de Sébastien Desabre, les Léopards intensifient leur travail avant la double confrontation face à la Sierra Leone, dans le cadre des éliminatoires de la CAN 2027.
12 novembre : RDC – Sierra Leone, Stade des Martyrs, 17h00.
Objectif : deux victoires pour consolider la première place du groupe E !` },
{ iso: '2026-10-21', exact: 0, rubrique: 'Linafoot', img: '26afeb4060a5facb4475455abf82d884', fb: 'https://www.facebook.com/photo/?fbid=122125508445336861', titre: 'Résultats J1 — Ligue 1 RDC !', corps: `Découvrez les résultats de la première journée du championnat congolais.
Restez connectés à Léopards Sports RDC pour ne rien manquer de l’actualité du football congolais !` },
{ iso: '2026-10-05', exact: 0, rubrique: 'Mercato', img: 'beff0e614ce86aa9a2060e764571e829', fb: 'https://www.facebook.com/photo/?fbid=122122056603336861', titre: 'Arnold Vula choisit l’Ouganda !', corps: `Né à Kinshasa et formé en RD Congo, Arnold Vula va désormais porter les couleurs des Uganda Cranes.
Le joueur de Beerschot VA, âgé de 27 ans, est éligible pour représenter l’Ouganda grâce à ses origines familiales, notamment du côté de sa grand-mère.
En 2015, Vula avait porté le maillot de la RDC U17, avec 3 apparitions.
Après avoir attendu une opportunité avec les Léopards sans être appelé chez les A, l’attaquant semble désormais avoir choisi une nouvelle voie internationale.
Supporters des Léopards, que pensez-vous de ce choix ?` },
{ iso: '2026-09-28', exact: 1, rubrique: 'CAN 2027', img: '3e8ff1951ee74bfee201ac90989c7aa4', fb: 'https://www.facebook.com/photo/?fbid=122122045887336861', titre: 'Fin du match à Harare : les Léopards frappent encore !', corps: `Zimbabwe – RDC.
Après la victoire 2-0 contre la Guinée équatoriale, la RDC s’impose une nouvelle fois et poursuit parfaitement sa campagne des éliminatoires de la CAN 2027.
2 matchs, 2 victoires, 4 buts marqués.
Bravo aux Léopards !` },
{ iso: '2026-09-27', exact: 1, rubrique: 'CAN 2027', img: '', fb: 'https://www.facebook.com/61590105838644/posts/122121902841336861', titre: 'Cap sur Harare pour les Léopards !', corps: `Du départ de Kinshasa à l’arrivée à Harare, revivez les coulisses du déplacement des Léopards de la RDC pour leur prochain rendez-vous des éliminatoires de la CAN 2027.
Lundi 28 septembre 2026 : Zimbabwe – RDC, National Sports Stadium, Harare. 18h00 à Harare, 17h00 à Kinshasa.
Après leur victoire face à la Guinée équatoriale, les Fauves congolais veulent poursuivre sur cette dynamique.
Un peuple, une équipe, un objectif !` },
{ iso: '2026-09-26', exact: 0, rubrique: 'CAN 2027', img: '8a61a642150caa75511f60d3c6c64424', fb: 'https://www.facebook.com/photo/?fbid=122121893325336861', titre: 'Les Léopards en route pour Harare !', corps: `Après leur victoire face à la Guinée équatoriale, les Léopards de la RDC ont quitté Kinshasa pour rejoindre Harare, au Zimbabwe, où ils poursuivront leur campagne des éliminatoires de la CAN 2027.
Du départ de Kinshasa jusqu’à l’arrivée à Harare, revivez les coulisses du voyage de nos fauves congolais !
Objectif : poursuivre sur cette lancée et décrocher une nouvelle victoire !` },
{ iso: '2026-09-25', exact: 0, rubrique: 'Léopards', img: 'f21c82d74d47c101b256e09a621710da', fb: 'https://www.facebook.com/photo/?fbid=122121749199336861', titre: 'Première officielle pour Matthieu Epolo', corps: `Le jeune gardien Matthieu Epolo a connu une étape importante avec les Léopards de la RDC. Il a disputé son premier match officiel avec la sélection nationale lors de la victoire face à la Guinée équatoriale.
Une première expérience au plus haut niveau international pour le portier congolais, qui vient renforcer la concurrence dans les cages des Léopards.` },
{ iso: '2026-09-25', exact: 0, rubrique: 'CAN 2027', img: 'a01f38115f89c43bf1f3e9604d6a50cf', fb: 'https://www.facebook.com/photo/?fbid=122121746643336861', titre: 'CAN 2027 : les Léopards attendus à Harare !', corps: `Après leur entrée en lice dans les éliminatoires de la CAN 2027, les Léopards de la RDC se préparent pour leur deuxième rendez-vous du groupe E.
Zimbabwe – RDC, lundi 28 septembre 2026, 18h00 heure locale, Harare National Sports Stadium.
Pour cette deuxième journée, les hommes de Sébastien Desabre vont tenter de poursuivre leur campagne à l’extérieur face aux Warriors du Zimbabwe.
La RDC, le Zimbabwe, la Guinée équatoriale et la Sierra Leone se disputent les deux places qualificatives du groupe E.` },
{ iso: '2026-09-25', exact: 0, rubrique: 'Léopards', img: '57d3b815f1ec4ac0e5cecfc3d4367fd6', fb: 'https://www.facebook.com/photo/?fbid=122121745563336861', titre: 'Classement FIFA : les Léopards dans le top 50 mondial !', corps: `La RD Congo occupe actuellement la 41ᵉ place mondiale au classement FIFA et la 7ᵉ place en Afrique.
Une progression de 5 places pour les Léopards après leur parcours à la Coupe du Monde 2026.
La RDC poursuit sa progression sur la scène internationale !` },
{ iso: '2026-09-24', exact: 1, rubrique: 'CAN 2027', img: '6b027ff2818a23e2b1b4237d8cc38f04', fb: 'https://www.facebook.com/photo/?fbid=122121242115336861', titre: 'Fin du match : RDC 2–0 Guinée équatoriale', corps: `Les Léopards s’imposent avec autorité et décrochent une précieuse victoire !
Bravo aux Léopards !` },
{ iso: '2026-09-24', exact: 1, rubrique: 'CAN 2027', img: '71a0b0bafcefc5e1e04f2b172b9944c9', fb: 'https://www.facebook.com/photo/?fbid=122121044697336861', titre: 'Match day ! Les Léopards à l’assaut de la Guinée équatoriale !', corps: `La RDC entre en scène ! Les Léopards affrontent la Guinée équatoriale dans le cadre des éliminatoires de la CAN 2027.
Jeudi 24 septembre 2026, 17h00, Stade des Martyrs – Kinshasa.
Après leur première séance d’entraînement au Stade des Martyrs, les Léopards poursuivent leur préparation avec un objectif clair : bien démarrer cette campagne de qualification !
Tout Kinshasa derrière les Léopards !` },
{ iso: '2026-09-24', exact: 1, rubrique: 'Officiel', img: '', fb: 'https://www.facebook.com/61590105838644/posts/122121133335336861', titre: 'Communication du ministre des Sports et Loisirs, Me Didier Budimbu', corps: `Communication importante du ministre des Sports et Loisirs concernant le match RDC – Guinée équatoriale du 24 septembre 2026 au Stade des Martyrs.
Tout Kinshasa derrière les Léopards ! Tous ensemble pour la RDC !` },
{ iso: '2026-09-24', exact: 1, rubrique: 'CAN 2027', img: '', fb: 'https://www.facebook.com/61590105838644/posts/122121128301336861', titre: 'Desabre face aux médias avant le grand rendez-vous !', corps: `À quelques heures de l’entrée en lice des Léopards de la RDC dans les éliminatoires de la CAN 2027, Sébastien Desabre s’est présenté face à la presse pour évoquer les enjeux de cette première rencontre contre la Guinée équatoriale.
Le sélectionneur congolais insiste sur trois mots d’ordre : détermination, discipline et abnégation. Il affirme que le groupe est concentré et prêt à donner le maximum pour bien démarrer cette campagne.
Desabre rappelle également que les Léopards doivent désormais confirmer leur progression et aborder chaque match avec concentration et humilité.` },
{ iso: '2026-09-24', exact: 0, rubrique: 'Léopards', img: 'be264f1e08a65cf76301163ba595ad5f', fb: 'https://www.facebook.com/photo/?fbid=122121546015336861', titre: 'Le programme des Léopards !', corps: `Les grands rendez-vous approchent ! Découvrez le calendrier des prochains matchs de la RDC.
24 septembre — RDC vs Guinée équatoriale
28 septembre — Zimbabwe vs RDC
2 octobre — Ouganda vs RDC
5 octobre — Ouganda vs RDC` },
{ iso: '2026-09-23', exact: 0, rubrique: 'Foot féminin', img: 'db16de53e5bc21e41aaf9ad95c8c014f', fb: 'https://www.facebook.com/photo/?fbid=122112622167336861', titre: 'Foot féminin RDC : la FECOFA veut accélérer le développement !', corps: `Le football féminin au cœur du projet FECOFA 2030 !
La FECOFA veut renforcer le développement du football féminin en République démocratique du Congo. Dans le cadre de sa nouvelle organisation technique, la Fédération prévoit notamment de renforcer la détection des talents, la formation des entraîneurs et l'accompagnement des joueuses.
La LINAFF, qui a pour mission d'organiser et de gérer le championnat national féminin, reste au centre de cette dynamique.
Objectif : offrir davantage d'opportunités aux jeunes filles congolaises et construire une véritable filière pour le football féminin en RDC.` },
{ iso: '2026-09-23', exact: 0, rubrique: 'Talents', img: '7027cf790c3c21cc78e715bc9d422d61', fb: 'https://www.facebook.com/photo/?fbid=122112625395336861', titre: 'Elias Bakatukanda : un jeune Léopard à suivre !', corps: `Le jeune défenseur congolais Elias Bakatukanda fait partie de la nouvelle génération appelée à représenter les Léopards.
À seulement 21 ans, le défenseur poursuit sa progression et figure parmi les jeunes talents à surveiller pour l'avenir du football congolais.
Pensez-vous qu'Elias Bakatukanda peut devenir un titulaire incontournable des Léopards A dans les prochaines années ?` },
{ iso: '2026-09-23', exact: 0, rubrique: 'Mercato', img: 'f8c2a90edb2ce9ccd30a90bb06b754d4', fb: 'https://www.facebook.com/photo/?fbid=122112618771336861', titre: 'Mercato congolais : flash du jour', corps: `Britt Assombalonga change de club ! L'attaquant international congolais, âgé de 33 ans, s'offre un nouveau défi en Angleterre. Il rejoint Harborough Town FC, un club évoluant en 6e division anglaise.
Autre dossier à suivre : Aaron Wan-Bissaka. Le latéral congolais est annoncé dans le viseur de la Lazio Rome. Après l'intérêt d'Everton, le défenseur pourrait-il quitter West Ham ? Le dossier reste à surveiller.` },
{ iso: '2026-09-22', exact: 0, rubrique: 'Léopards', img: '0da3ab44f6bb5e50b0d93e786e6983d5', fb: 'https://www.facebook.com/photo/?fbid=122120770317336861', titre: 'Première séance d’entraînement au Stade des Martyrs !', corps: `Les Léopards de la RDC ont effectué leur première séance d’entraînement au Stade des Martyrs de Kinshasa, dans le cadre de la préparation des prochaines échéances.
Concentration, intensité et détermination étaient au rendez-vous. Les joueurs ont travaillé collectivement afin de préparer au mieux le prochain défi des Léopards.
La tanière est désormais en action ! (Images : FECOFA)` },
{ iso: '2026-09-21', exact: 1, rubrique: 'Léopards', img: '64779d0c3b22afda4fa5a8d3a591d1e0', fb: 'https://www.facebook.com/photo/?fbid=122120756739336861', titre: 'Les Léopards arrivent à Kinshasa !', corps: `La tanière se remplit progressivement ! Plusieurs internationaux congolais sont déjà à Kinshasa pour rejoindre le rassemblement des Léopards.
Tous les regards sont désormais tournés vers les prochaines échéances de la RDC.
Tous derrière les Léopards !` },
{ iso: '2026-09-19', exact: 1, rubrique: 'Talents', img: 'd943a130b5cd7b13045168c99ab08b4a', fb: 'https://www.facebook.com/photo/?fbid=122120343003336861', titre: 'Alerte Léopards ! Un nouveau talent pourrait bientôt faire parler de lui en RDC', corps: `Paris Brunner, jeune attaquant de l’AS Monaco, est suivi par la RDC. Sébastien Desabre confirme que le dossier est bien pris en compte.
Le sélectionneur appelle toutefois à la patience et souhaite éviter toute pression sur le jeune joueur.
La RDC continue de travailler en coulisses pour attirer les talents de la nouvelle génération !` },
{ iso: '2026-09-19', exact: 1, rubrique: 'Léopards', img: '7e501d56ab7f7b9b6153fca8c0f81d8a', fb: 'https://www.facebook.com/photo/?fbid=122120342907336861', titre: 'Les nouveaux Léopards', corps: `Sébastien Desabre continue de renouveler son groupe avec Willy Kambwala, Ezechiel Banzuzi, Jordy Makengo et Kevin Pedro.
La RDC cible également plusieurs talents nés ou formés en Europe pour renforcer les Léopards.
Une nouvelle génération se prépare ! Lequel de ces nouveaux Léopards attendez-vous le plus ?` },
{ iso: '2026-09-19', exact: 1, rubrique: 'CAN 2027', img: '387b318690b42234fbb6fe782632d188', fb: 'https://www.facebook.com/photo/?fbid=122120341413336861', titre: 'Les 11 probables des Léopards pour la qualification à la CAN 2027', corps: `À l’approche des échéances de qualification pour la CAN 2027, les Léopards de la RDC se préparent avec ambition. Une composition probable se dessine avec plusieurs cadres et jeunes talents appelés à jouer un rôle important.
Dans cette équipe figurent notamment Wissa, Essende, Cipenga, Mukau, Sadiki, Banzuzi, Makengo, Mbemba, Tuanzebe, Bissaka et Epolo dans les buts.
Cette équipe devra miser sur la solidité défensive, la créativité au milieu et l’efficacité offensive.` },
{ iso: '2026-09-19', exact: 1, rubrique: 'Mercato', img: '', fb: 'https://www.facebook.com/61590105838644/posts/122120336193336861', titre: 'Merveille Kanjinga prolonge au Paris Saint-Germain', corps: `Merveille Kanjinga a prolongé son contrat avec le Paris Saint-Germain jusqu’au 30 juin 2030.` },
{ iso: '2026-09-19', exact: 0, rubrique: 'Hommage', img: 'be7b141128d26d86dd546478ab413b5b', fb: 'https://www.facebook.com/photo/?fbid=122120338593336861', titre: 'Hommage à Miguel', corps: `C’est avec une grande tristesse que nous apprenons le décès de Miguel, figure passionnée du cyclisme congolais.
À travers son énergie, son sourire et sa détermination, Miguel représentait la force, la fierté et l’amour du Congo-Kinshasa. Son départ laisse un grand vide auprès de sa famille, de ses proches et de tous ceux qui l’ont connu.
Que son âme repose en paix. Le Congo ne t’oubliera jamais, Miguel.` },
{ iso: '2026-09-18', exact: 0, rubrique: 'Léopards', img: '789928d2ef5b2985c1a6dbc7ec10e551', fb: 'https://www.facebook.com/photo/?fbid=122120289297336861', titre: 'Samuel Essende rejoint le groupe des Léopards !', corps: `Le buteur des Young Boys fait son retour avec la RDC !
Samuel Essende fait son retour dans le groupe de la République démocratique du Congo à l’occasion des deux premières journées des éliminatoires de la CAN 2027.
L’attaquant du BSC Young Boys a été rappelé par Sébastien Desabre après plusieurs absences avec la sélection. Son retour intervient alors que plusieurs joueurs sont indisponibles, notamment en raison de blessures.
Statistiques 2026/2027 : 8 buts, 3 passes décisives en 8 matches de championnat.` },
{ iso: '2026-09-18', exact: 0, rubrique: 'Léopards', img: 'a49dd46924b0b9f95d6b7783e8b2365f', fb: 'https://www.facebook.com/photo/?fbid=122120110755336861', titre: 'Desabre dévoile la grande priorité de la RDC !', corps: `Renforcer les Léopards et attirer encore plus de talents congolais évoluant en Europe !
Desabre veut bâtir un groupe plus solide, plus compétitif et ambitieux pour les prochaines échéances. Le chantier est lancé !` },
{ iso: '2026-09-18', exact: 1, rubrique: 'Léopards', img: '792375cf861843d9a0546053d94674b6', fb: 'https://www.facebook.com/photo/?fbid=122120094831336861', titre: 'Cédric Bakambu absent de la liste de septembre', corps: `Pas de Cédric Bakambu avec les Léopards pour cette trêve internationale. L’attaquant congolais ne figure pas dans la liste retenue par Sébastien Desabre.
Interrogé le vendredi 18 septembre 2026, le sélectionneur a expliqué que cette absence est principalement liée à la signature récente de Bakambu au San Diego FC, en Major League Soccer.
« L’absence de Cédric est due à sa signature tardive dans un nouveau club et à la nécessité de lui laisser le temps de s’adapter et de retrouver du temps de jeu. »
Cédric Bakambu a rejoint officiellement le San Diego FC le 3 septembre 2026.` },
{ iso: '2026-08-25', exact: 0, rubrique: 'Mercato', img: 'c6ca045b07dc09df2cb6474a14ad0ae2', fb: 'https://www.facebook.com/photo/?fbid=122117037213336861', titre: 'Jules Ahoka fait le grand saut vers l’Angleterre !', corps: `C’est désormais officiel ! Jules Ahoka quitte le Royal Antwerp pour rejoindre Sunderland AFC. Le club anglais a officialisé l’arrivée du jeune milieu de terrain congolais le 24 août 2026, avec un contrat de longue durée.
Âgé de seulement 20 ans, Ahoka franchit ainsi une nouvelle étape majeure dans sa jeune carrière. Après avoir découvert le football européen avec Antwerp, le Congolais va maintenant se mesurer aux exigences du football anglais.
Selon les informations publiées autour de l’opération, Sunderland aurait déboursé environ 10 millions d’euros.` },
{ iso: '2026-08-20', exact: 0, rubrique: 'Mercato', img: '85b49880afb5949a55de9578e768e2a3', fb: 'https://www.facebook.com/photo/?fbid=122114331999336861', titre: 'Chancel Mbemba : nouveau club, nouveau défi !', corps: `Le capitaine des Léopards de la RDC, Chancel Mbemba, ouvre un nouveau chapitre de sa carrière. Le défenseur congolais rejoint Al-Diraiyah FC en Arabie saoudite pour relever un nouveau défi.
À 31 ans, Mbemba entend apporter son expérience et son leadership à sa nouvelle équipe.` },
{ iso: '2026-08-15', exact: 0, rubrique: 'Autres sports', img: '605557ee925b6def247c7114a00830fc', fb: 'https://www.facebook.com/photo/?fbid=122114022531336861', titre: 'Handball : les Léopards continuent de préparer l’avenir', corps: `Le handball congolais poursuit son développement grâce aux efforts de la FEHAND RDC, des ligues provinciales et des clubs engagés dans la formation des jeunes talents.
À travers les championnats nationaux, les compétitions locales et les stages de préparation, les Léopards du handball travaillent pour représenter dignement la RDC lors des prochaines compétitions africaines et internationales.` },
{ iso: '2026-08-15', exact: 0, rubrique: 'Linafoot', img: '3b688f1c9b6d4bf83e52e8f990398929', fb: 'https://www.facebook.com/photo/?fbid=122113895643336861', titre: 'Linafoot : les clubs accélèrent leur préparation !', corps: `À l'approche de la nouvelle saison, les clubs de la Linafoot poursuivent activement leur préparation.
Entre matchs amicaux, renforcement des effectifs, essais de nouveaux joueurs et derniers ajustements tactiques, chaque équipe travaille pour arriver dans les meilleures conditions au coup d'envoi du championnat.
Selon vous, quel club sera le grand favori pour remporter la Linafoot cette saison ?` },
{ iso: '2026-08-05', exact: 0, rubrique: 'CAF', img: 'a19c574e09c059d93e5e6db3b7672067', fb: 'https://www.facebook.com/photo/?fbid=122113889901336861', titre: 'Ligue des champions CAF 2026/27 : c’est parti !', corps: `Le compte à rebours est lancé ! La CAF procédera au tirage au sort des tours préliminaires de la Ligue des champions CAF 2026/27 le 6 août 2026 au Caire.
Les supporters congolais attendent avec impatience de découvrir le parcours des clubs de la RDC. Qui soulèvera le trophée cette saison ?` },
{ iso: '2026-08-05', exact: 0, rubrique: 'Mercato', img: '5feed0b048b10e3a61e01322ae99aece', fb: 'https://www.facebook.com/photo/?fbid=122113889463336861', titre: 'Afimico Pululu rejoint Al Hazem', corps: `C'est désormais officiel ! L'attaquant congolais Afimico Pululu s'engage avec Al Hazem, en Arabie saoudite, après avoir quitté le Jagiellonia Białystok.
Auteur de saisons remarquées en Pologne, Pululu s'offre un nouveau défi au Moyen-Orient où il espère confirmer tout son potentiel.
Bonne chance, Afimico Pululu ! Fais briller le drapeau congolais en Saudi Pro League.` },
{ iso: '2026-08-04', exact: 0, rubrique: 'Autres sports', img: '404c2cb08a639da75b96c6167d08de7f', fb: 'https://www.facebook.com/photo/?fbid=122113772421336861', titre: 'Basketball : les Léopards préparent les éliminatoires du Mondial FIBA 2027', corps: `Les Léopards de la RDC poursuivent leur préparation en vue des éliminatoires africaines de la Coupe du Monde FIBA 2027.
La FEBACO a annoncé un stage de préparation afin de permettre au nouveau staff technique de mettre en place son projet et de renforcer la cohésion du groupe.
Objectif : représenter fièrement la RDC et décrocher une qualification historique pour la Coupe du Monde FIBA 2027.` },
{ iso: '2026-08-03', exact: 0, rubrique: 'Léopards', img: 'f70c860c5e202abf03dea410bd164cca', fb: 'https://www.facebook.com/photo/?fbid=122113770747336861', titre: 'Desabre mise sur la stabilité', corps: `Après le parcours historique des Léopards à la Coupe du Monde 2026, le sélectionneur Sébastien Desabre continue de faire confiance à l'ossature de son équipe.
Le staff technique privilégie la continuité afin de préparer les prochaines échéances internationales, tout en suivant de près les performances des jeunes talents congolais, notamment ceux engagés au Tournoi National U17.` },
{ iso: '2026-08-01', exact: 0, rubrique: 'Talents', img: '3a95bbbdeeffb45f59ba5177fe453924', fb: 'https://www.facebook.com/photo/?fbid=122113770135336861', titre: 'Tournoi national U17 : la relève du football congolais est en marche !', corps: `Du 1er au 15 août 2026, le stade Tata Raphaël de Kinshasa accueille le Tournoi National U17 organisé par la FECOFA.
Vingt clubs venus de différentes provinces de la RDC s'affrontent avec un seul objectif : décrocher le titre national et démontrer leur talent.
Cette compétition représente une étape essentielle dans la détection et la formation des futures stars du football congolais.` },
{ iso: '2026-07-25', exact: 0, rubrique: 'Léopards', img: '4e39d90dd8232015ab099703230cff8f', fb: 'https://www.facebook.com/photo/?fbid=122113133361336861', titre: 'Binationaux congolais : les talents qui peuvent écrire l’histoire des Léopards', corps: `Déjà avec les Léopards : Aaron Wan-Bissaka, Noah Sadiki, Ngal'ayel Mukau, Samuel Essende, Steve Kapuadi, Afimico Pululu, Dimitri Bertaud, Axel Tuanzebe.
Suivis ou potentiellement éligibles : Jérémy Ngakia, Yvan Neyou, Kyliane Dong, Chris Kalulika, Nathan Ngoy…` },
{ iso: '2026-07-22', exact: 0, rubrique: 'Officiel', img: '895cac0c7aa7436b1e6510b3e7871128', fb: 'https://www.facebook.com/photo/?fbid=122112620289336861', titre: 'Stade des Martyrs : les travaux de réhabilitation se poursuivent !', corps: `Le Stade des Martyrs de Kinshasa poursuit sa transformation. Les travaux concernent notamment les tribunes, avec le remplacement des sièges endommagés.
La pelouse fait également partie du programme de rénovation, tandis que de nouveaux équipements sont prévus pour améliorer l'expérience des supporters.
L'objectif : retrouver l'homologation nécessaire pour accueillir les grandes compétitions. Le Stade des Martyrs doit redevenir une véritable forteresse des Léopards !` },
{ iso: '2026-07-18', exact: 0, rubrique: 'Coupe du Monde', img: '005e514e219e628a8dccfa51734f237a', fb: 'https://www.facebook.com/photo/?fbid=122111762403336861', titre: 'Lumumba Vea entre dans l’histoire de la Coupe du Monde 2026 !', corps: `Le célèbre supporter congolais Lumumba Vea a une nouvelle fois marqué les esprits. Sa posture emblématique en hommage à Patrice Lumumba a été diffusée sur les écrans géants du stade et dans les retransmissions télévisées pendant la Coupe du Monde 2026.
Plus qu'un simple supporter, Lumumba Vea est désormais l'un des visages les plus emblématiques des tribunes du football mondial. Une fierté pour la RDC !` },
{ iso: '2026-07-15', exact: 0, rubrique: 'Mercato', img: '472c8f1e32552fa9df7cac05befa7236', fb: 'https://www.facebook.com/photo/?fbid=122111619015336861', titre: 'Mercato foot RDC : les Léopards bougent !', corps: `Le marché des transferts s’anime pour les joueurs congolais. Plusieurs internationaux sont suivis et pourraient connaître de nouveaux défis dans les prochains jours.
Cédric Bakambu cherche un nouveau projet, tandis que d’autres Léopards continuent de faire parler d’eux à l’étranger.
Quel joueur voyez-vous comme le prochain grand leader des Léopards ?` },
{ iso: '2026-07-19', exact: 0, rubrique: 'Coupe du Monde', img: '67e1dda5fd7cd9c20e0728180c9b2fbd', fb: 'https://www.facebook.com/photo/?fbid=122111754783336861', titre: 'L’Espagne est championne du monde 2026 !', corps: `L'Espagne retrouve le sommet du football mondial ! Au terme d'une finale intense face à l'Argentine, la Roja décroche la Coupe du Monde de la FIFA 2026 et inscrit une nouvelle page de son histoire.
Grâce à une prestation collective remarquable, les Espagnols remportent leur deuxième titre mondial, seize ans après leur sacre de 2010.
Champion du monde 2026 : Espagne. Vice-champion : Argentine.` },
{ iso: '2026-07-19', exact: 0, rubrique: 'Coupe du Monde', img: '29c17b846d9221f5def719f492be4c12', fb: 'https://www.facebook.com/photo/?fbid=122111744343336861', titre: 'Un spectacle grandiose avant la finale !', corps: `À quelques instants du coup d’envoi de la finale de la Coupe du Monde 2026, les supporters ont assisté à une cérémonie spectaculaire. Plusieurs artistes internationaux ont enflammé le stade avec des performances mêlant musique, danse et culture.
Entre chorégraphies, effets visuels et prestations musicales, cette cérémonie a parfaitement lancé la plus grande affiche du football mondial.
Quelle prestation vous a le plus marqué ?` },
{ iso: '2026-07-19', exact: 0, rubrique: 'Coupe du Monde', img: '57cda1e11f345c04620b2eb8dcbc1ff1', fb: 'https://www.facebook.com/photo/?fbid=122111617251336861', titre: 'Finale de la Coupe du Monde 2026 : Argentine – Espagne', corps: `Le moment tant attendu est enfin arrivé ! L’Argentine et l’Espagne se retrouvent face à face pour la grande finale de la Coupe du Monde 2026.
D’un côté, l’Albiceleste rêve de conserver son statut au sommet du football mondial. De l’autre, la Roja veut décrocher un deuxième sacre mondial.
Qui sera sacré champion du monde 2026 ?` },
{ iso: '2026-07-18', exact: 0, rubrique: 'Coupe du Monde', img: 'a7953f4b86b80af1427e6c024366c804', fb: 'https://www.facebook.com/photo/?fbid=122111615199336861', titre: 'L’Angleterre décroche la médaille de bronze !', corps: `L'Angleterre termine sa Coupe du Monde 2026 sur une bonne note en s'imposant 6-4 face à la France dans un match pour la troisième place riche en rebondissements.
Les Three Lions ont fait preuve d'une grande efficacité offensive, tandis que les Bleus ont livré une belle bataille sans parvenir à renverser la rencontre.` },
{ iso: '2026-07-18', exact: 0, rubrique: 'Coupe du Monde', img: 'a3bd401185b3b4b433c3ca97d361c528', fb: 'https://www.facebook.com/photo/?fbid=122111618163336861', titre: 'Mbappé vs Messi : le duel des goleadors', corps: `La course au Soulier d’Or de la Coupe du Monde 2026 :
Kylian Mbappé — 10 buts
Lionel Messi — 8 buts (avant la finale)
Jude Bellingham — 7 buts
Erling Haaland — 7 buts
Ousmane Dembélé — 6 buts
Harry Kane — 6 buts
Messi peut-il rattraper Mbappé lors de la finale ?` },
{ iso: '2026-07-17', exact: 0, rubrique: 'Coupe du Monde', img: '9cc637dd14d9a6770f611a0dff72d220', fb: 'https://www.facebook.com/photo/?fbid=122111615475336861', titre: 'Quand la passion du football n’a pas de frontières !', corps: `Le football rassemble les peuples, les cultures et les générations. Cette supportrice illustre parfaitement cette passion avec un maillot original qui réunit l'Argentine de Lionel Messi, l'Espagne de Lamine Yamal et le FC Barcelone.
Au-delà des rivalités sur le terrain, c'est l'amour du football qui unit des millions de supporters à travers le monde.
Espagne ou Argentine : quel pays soutenez-vous pour la finale ?` },
{ iso: '2026-07-16', exact: 0, rubrique: 'Coupe du Monde', img: '4e7591e7a035cf425a09af7455ea08df', fb: 'https://www.facebook.com/photo/?fbid=122111282253336861', titre: 'Une finale qui fera vibrer le monde !', corps: `La Coupe du Monde 2026 touche à son apogée. Les supporters du monde entier attendent une finale qui s'annonce exceptionnelle.
Une seule équipe soulèvera le trophée. Qui sera champion du monde ?` },
{ iso: '2026-07-16', exact: 0, rubrique: 'Coupe du Monde', img: '3f2130de36fc9562e61edd3b1ee87730', fb: 'https://www.facebook.com/photo/?fbid=122111280447336861', titre: 'Qui sera champion du monde ?', corps: `Donnez votre pronostic en commentaire sur notre page Facebook !` },
{ iso: '2026-07-15', exact: 0, rubrique: 'Coupe du Monde', img: '40fc155c69962df285b95979e371ea92', fb: 'https://www.facebook.com/photo/?fbid=122111204841336861', titre: 'Lamine Yamal, le destin est-il en marche ?', corps: `En 2007, un bébé de quelques mois participait à une séance photo caritative dans les bras de Lionel Messi. Ce bébé n'était autre que Lamine Yamal.
Près de 19 ans plus tard, Lamine Yamal est devenu l'un des plus grands talents du football mondial et s'apprête à disputer une finale de Coupe du Monde avec l'Espagne.
Pour certains, c'est un simple hasard. Pour d'autres, c'est le symbole du passage de témoin entre une légende et une étoile montante.` },
{ iso: '2026-07-15', exact: 0, rubrique: 'Coupe du Monde', img: 'efe866267cc71cd2f20863098e2e1e8a', fb: 'https://www.facebook.com/photo/?fbid=122111198265336861', titre: 'Top 10 des meilleurs buteurs de la Coupe du Monde 2026', corps: `Lionel Messi – 8 buts
Kylian Mbappé – 8 buts
Erling Haaland – 7 buts
Harry Kane – 6 buts
Jude Bellingham – 6 buts
Ousmane Dembélé – 5 buts
Mikel Oyarzabal – 5 buts
Vinícius Júnior – 4 buts
Ismaïla Sarr – 4 buts
Julián Quiñones – 4 buts
Selon vous, qui remportera le Soulier d'Or ?` },
{ iso: '2026-07-15', exact: 0, rubrique: 'Léopards', img: 'd2d5387b55d6d30ecbb9c633fb249444', fb: 'https://www.facebook.com/photo/?fbid=122111195259336861', titre: 'Le saviez-vous ?', corps: `Les Léopards comptent plusieurs joueurs évoluant dans les meilleurs championnats européens.
Selon vous, quel joueur sera le leader de la RDC lors des prochaines échéances internationales ?` },
{ iso: '2026-07-14', exact: 0, rubrique: 'Coupe du Monde', img: '92e5db43022b99655f5b5fa5c568da89', fb: 'https://www.facebook.com/photo/?fbid=122111167737336861', titre: 'Match pour la 3ᵉ place : Angleterre – France', corps: `Après leur élimination en demi-finale, les Three Lions et les Bleus auront une dernière occasion de terminer la compétition sur une bonne note en décrochant la médaille de bronze.
Qui montera sur la troisième marche du podium ?` },
{ iso: '2026-07-12', exact: 0, rubrique: 'Coupe du Monde', img: '', fb: 'https://www.facebook.com/61590105838644/posts/122111194419336861', titre: 'Qui est le meilleur joueur africain de cette Coupe du Monde 2026 ?', corps: `Yoane Wissa ? Achraf Hakimi ? Mohamed Salah ? Un autre joueur ?
Donnez votre avis en commentaire et expliquez votre choix !` },
{ iso: '2026-07-08', exact: 0, rubrique: 'Coupe du Monde', img: 'ba8aba6885c610b6711356c1f8f78d54', fb: 'https://www.facebook.com/photo/?fbid=122109902259336861', titre: 'Quel est le plus beau but de la Coupe du Monde 2026 ?', corps: `Votez en commentaire sur notre page Facebook !` },
{ iso: '2026-07-05', exact: 0, rubrique: 'Coupe du Monde', img: '4f409f815385fe37bbce8e2541db7628', titre: 'Issa Diop, joueur du match !', corps: `Auteur d'une prestation exceptionnelle face aux Pays-Bas, Issa Diop est élu joueur du match à l'issue de cette rencontre des huitièmes de finale de la Coupe du Monde 2026.
Solide défensivement, impérial dans les duels et précieux tout au long du match, il a largement contribué à la qualification du Maroc pour les quarts de finale.` }
];

// ---------- Résultats des Léopards : [équipe, domicile, score, extérieur, info, couleur du score] ----------
// équipe : 'Seniors', 'U23', 'Dames', 'Linafoot' ou 'Handball' (Léopards Dames de handball). Couleur : '#3DD68C' victoire, '#FF6B6B' défaite, '#C9D0DD' nul.
const RESULTATS_LEOPARDS = [
['Handball', 'RDC', '28 – 23', 'Cameroun', '8 déc. · Hammamet · CAN, quart de finale · qualifiées Mondial 2027', '#3DD68C'],
['Handball', 'Angola', '29 – 17', 'RDC', '5 déc. · Tunisie · CAN, groupe D', '#FF6B6B'],
['Handball', 'RDC', '35 – 18', 'Maroc', '3 déc. · Tunisie · CAN, groupe D', '#3DD68C'],
['Handball', 'RDC', '39 – 13', 'Mali', '2 déc. · Tunisie · CAN, groupe D', '#3DD68C'],
['Seniors', 'Sierra Leone', '1 – 1', 'RDC', '17 nov. · Casablanca · Kadile', '#C9D0DD'],
['U23', 'Nigeria', '4 – 0', 'RDC', '17 nov. · Ikenne · éliminés (2–4)', '#FF6B6B'],
['Seniors', 'RDC', '3 – 1', 'Sierra Leone', '12 nov. · Kinshasa · Wissa, Moutoussamy, Kayembe', '#3DD68C'],
['U23', 'RDC', '2 – 0', 'Nigeria', '13 nov. · Lubumbashi · 2e tour aller', '#3DD68C'],
['Dames', 'Côte d’Ivoire', '3 – 0', 'RDC', '13 oct. · Abidjan · éliminées (1–7)', '#FF6B6B'],
['Dames', 'RDC', '1 – 4', 'Côte d’Ivoire', '9 oct. · Lubumbashi', '#FF6B6B'],
['U23', 'RDC', '2 – 0', 'Mauritanie', '6 oct. · Lubumbashi · qualifiés', '#3DD68C'],
['Seniors', 'RDC', '1 – 1', 'Ouganda', '5 oct. · Amical, Johannesburg', '#C9D0DD'],
['Seniors', 'RDC', '0 – 2', 'Ouganda', '2 oct. · Amical, Johannesburg', '#FF6B6B'],
['Seniors', 'Zimbabwe', '1 – 2', 'RDC', '28 sept. · Harare', '#3DD68C'],
['U23', 'Mauritanie', '1 – 0', 'RDC', '28 sept. · Nouakchott', '#FF6B6B'],
['Seniors', 'RDC', '2 – 0', 'Guinée équatoriale', '24 sept. · Kinshasa', '#3DD68C']
];

// ---------- Classement du groupe E (CAN 2027) : [équipe, joués, gagnés, nuls, perdus, différence, points] ----------
const GROUPE_E = [
['RDC', 4, 3, 1, 0, '+5', 10],
['Zimbabwe', 4, 2, 1, 1, '+3', 7],
['Guinée équatoriale', 4, 1, 1, 2, '−4', 4],
['Sierra Leone', 4, 0, 1, 3, '−4', 1]
];

// ---------- Autres groupes des éliminatoires CAN 2027 : [équipe, joués, gagnés, nuls, perdus, différence, points] ----------
// Le groupe E (celui de la RDC) se modifie juste au-dessus, dans GROUPE_E.
const CAN_GROUPES = [
['A', [['Maroc', 3, 3, 0, 0, '+8', 9], ['Gabon', 3, 2, 0, 1, '+2', 6], ['Niger', 3, 1, 0, 2, '−5', 3], ['Lesotho', 3, 0, 0, 3, '−5', 0]]],
['B', [['Égypte', 3, 2, 1, 0, '+10', 7], ['Angola', 2, 1, 1, 0, '+2', 4], ['Malawi', 3, 1, 0, 2, '−6', 3], ['Soudan du Sud', 2, 0, 0, 2, '−6', 0]]],
['C', [['Côte d’Ivoire', 3, 3, 0, 0, '+5', 9], ['Gambie', 3, 2, 0, 1, '+2', 6], ['Ghana', 3, 1, 0, 2, '−2', 3], ['Somalie', 3, 0, 0, 3, '−5', 0]]],
['D', [['Afrique du Sud', 3, 2, 1, 0, '+6', 7], ['Guinée', 3, 2, 0, 1, '+1', 6], ['Kenya', 3, 0, 2, 1, '−1', 2], ['Érythrée', 3, 0, 1, 2, '−6', 1]]],
['F', [['Bénin', 3, 2, 1, 0, '+4', 7], ['Burkina Faso', 3, 2, 1, 0, '+2', 7], ['Mauritanie', 3, 1, 0, 2, '0', 3], ['Centrafrique', 3, 0, 0, 3, '−6', 0]]],
['G', [['Cameroun', 3, 2, 1, 0, '+4', 7], ['Comores', 3, 1, 1, 1, '−1', 4], ['Namibie', 3, 1, 0, 2, '−2', 3], ['Congo-Brazzaville', 3, 0, 2, 1, '−1', 2]]],
['H', [['Ouganda', 2, 1, 1, 0, '+1', 4], ['Libye', 3, 1, 1, 1, '+1', 4], ['Botswana', 2, 0, 2, 0, '0', 2], ['Tunisie', 3, 0, 2, 1, '−2', 2]]],
['I', [['Algérie', 2, 1, 1, 0, '+2', 4], ['Zambie', 3, 1, 1, 1, '0', 4], ['Togo', 2, 1, 0, 1, '−1', 3], ['Burundi', 3, 0, 2, 1, '−1', 2]]],
['J', [['Sénégal', 3, 2, 1, 0, '+4', 7], ['Mozambique', 3, 1, 1, 1, '+2', 4], ['Soudan', 3, 1, 0, 2, '−5', 3], ['Éthiopie', 3, 1, 0, 2, '−1', 3]]],
['K', [['Mali', 3, 3, 0, 0, '+4', 9], ['Rwanda', 3, 2, 0, 1, '+2', 6], ['Cap-Vert', 3, 1, 0, 2, '−1', 3], ['Liberia', 3, 0, 0, 3, '−5', 0]]],
['L', [['Guinée-Bissau', 3, 2, 1, 0, '+5', 7], ['Nigeria', 3, 2, 0, 1, '0', 6], ['Madagascar', 3, 0, 2, 1, '−1', 2], ['Tanzanie', 3, 0, 1, 2, '−4', 1]]]
];

// ---------- Linafoot ----------
// miseAJour : date affichée. classement : [club, points, matchs joués] (classement provisoire, du 1er au dernier).
// journees : résultats [domicile, buts domicile, buts extérieur, extérieur].
// Match à venir : [domicile, null, null, extérieur, 'heure', 'stade'] ; match reporté : [domicile, null, null, extérieur, 'Reporté'].
const LINAFOOT = {
  miseAJour: '8 décembre 2026 (classement au 14 novembre)',
  groupes: [
    { nom: 'Groupe A', classement: [['AS Malole', 9, 5], ['CS Manika', 8, 5], ['FC Tanganyika', 7, 5], ['Blessing FC', 6, 4], ['FC Lubumbashi Sport', 6, 4], ['FC Saint-Eloi Lupopo', 5, 3], ['CS Don Bosco', 5, 3], ['AS Simba', 5, 4], ['AS Saint-Luc', 5, 5], ['AS New Soger', 4, 5], ['AS Butras', 3, 4], ['SM Sanga Balende', 2, 4], ['TP Mazembe', 1, 1]], clubs: ['TP Mazembe', 'FC Saint-Eloi Lupopo', 'AS New Soger', 'CS Don Bosco', 'AS Malole', 'AS Simba', 'AS Saint-Luc', 'CS Manika', 'SM Sanga Balende', 'FC Tanganyika', 'Blessing FC', 'AS Butras', 'FC Lubumbashi Sport'] },
    { nom: 'Groupe B', classement: [['AF Ufalya Simba', 12, 5], ['Céleste FC', 12, 6], ['FC MK', 9, 5], ['Étoile du Kivu', 8, 4], ['AS Maniema Union', 7, 3], ['AS Dauphin Noir', 6, 5], ['FC Renaissance du Congo', 4, 4], ['Étoile du Congo', 4, 4], ['AS Vita Club', 3, 2], ['Aigles du Congo', 3, 4], ['AC Rangers', 2, 4], ['New Jak FC', 2, 4], ['Novakin FC', 0, 4]], clubs: ['AS Vita Club', 'AC Rangers', 'Aigles du Congo', 'FC MK', 'AS Dauphin Noir', 'Étoile du Kivu', 'AF Ufalya Simba', 'Novakin FC', 'Céleste FC', 'New Jak FC', 'AS Maniema Union', 'Étoile du Congo', 'FC Renaissance du Congo'] }
  ],
  journees: [
    { nom: 'Groupe A · mardi 8 décembre', matchs: [
      ['AS Simba', 2, 0, 'FC Tanganyika']
    ] },
    { nom: 'Groupe B · 2–3 décembre', matchs: [
      ['Aigles du Congo', 1, 0, 'Étoile du Kivu'],
      ['AS Dauphin Noir', 0, 0, 'Céleste FC'],
      ['AF Ufalya Simba', 1, 1, 'AS Vita Club']
    ] },
    { nom: 'Journée 5 · mercredi 11 novembre', matchs: [
      ['CS Manika', 2, 1, 'AS Butras'],
      ['Blessing FC', 0, 1, 'AS Saint-Luc'],
      ['FC Tanganyika', 0, 0, 'AS New Soger'],
      ['FC Lubumbashi Sport', 1, 2, 'AS Malole'],
      ['New Jak FC', 0, 1, 'FC MK'],
      ['AS Vita Club', null, null, 'Aigles du Congo', 'Reporté'],
      ['AS Dauphin Noir', 1, 0, 'Novakin FC']
    ] },
    { nom: 'Journée 5 · jeudi 12 novembre', matchs: [
      ['AF Ufalya Simba', 3, 0, 'Étoile du Congo'],
      ['Étoile du Kivu', 0, 0, 'FC Renaissance du Congo'],
      ['Céleste FC', 1, 1, 'AS Maniema Union']
    ] },
    { nom: 'Derniers résultats (7–8 novembre)', matchs: [
      ['AS Maniema Union', 2, 1, 'AS Vita Club'],
      ['TP Mazembe', 0, 0, 'FC Saint-Eloi Lupopo'],
      ['Céleste FC', 2, 0, 'Aigles du Congo'],
      ['FC Renaissance du Congo', 0, 1, 'AF Ufalya Simba'],
      ['FC MK', 1, 1, 'Étoile du Kivu']
    ] },
    { nom: 'Journée 1', matchs: [
      ['CS Don Bosco', 1, 1, 'AS Malole'],
      ['AS Simba', 2, 0, 'AS Saint-Luc'],
      ['FC Saint-Eloi Lupopo', 0, 0, 'AS New Soger'],
      ['FC Tanganyika', 2, 1, 'Blessing FC'],
      ['Céleste FC', 1, 1, 'FC MK'],
      ['Aigles du Congo', 0, 1, 'Étoile du Congo'],
      ['AS Dauphin Noir', 0, 0, 'AC Rangers']
    ] }
  ]
};

// ---------- Traductions de l'interface : français (fr), lingala (ln), anglais (en) ----------
const TRAD = {
  fr: { accueil: 'Accueil', actualites: 'Actualités', matchs: 'Matchs', videos: 'Vidéos', programmes: 'Programmes', apropos: 'À propos', direct: 'Direct', infos: 'Infos',
    prochainDirect: 'Prochain direct', dans: 'dans', dernieresInfos: 'Les dernières infos', prochainsMatchs: 'Prochains matchs', auProgramme: 'Au programme',
    suivez: 'Suivez les Léopards partout', derniersResultats: 'Derniers résultats', grille: 'Grille des programmes', emissions: 'Nos émissions',
    partenaires: 'Nos partenaires', soutenez: 'Soutenez la chaîne', partenariats: 'Partenariats et collaborations', toutesActus: 'Toutes les actualités →',
    calendrier: 'Calendrier complet et résultats →', semaine: 'Toute la semaine →', lire: 'Lire l’article →', revoir: 'Revoir nos directs',
    installer: 'Installer l’application', ouvrir: 'Ouvrir l’application', qr: 'Télécharger le QR code', abonner: 'S’abonner →', slogan: 'Toujours avec les Léopards.',
    leSite: 'Le site', reseaux: 'Réseaux', annonceurs: 'Annonceurs', devenir: 'Devenir partenaire',
    pqTitre: 'Pourquoi devenir partenaire de LEOPARDS SPORTS RDC ?',
    pqTexte: 'En associant votre image à LEOPARDS SPORTS RDC, vous contribuez à la promotion du sport congolais, au rayonnement de nos équipes nationales et à l’émergence des talents qui font la fierté de la RDC.',
    pqEnsemble: 'Ensemble, faisons grandir le sport congolais et portons haut les couleurs de notre nation !',
    devenezTitre: 'Devenez partenaire de LEOPARDS SPORTS RDC',
    devenezTexte: 'Présentez votre entreprise et votre projet : notre équipe partenariats vous répond avec une proposition adaptée.',
    accroche: 'Directs, débats, analyses et résultats : toute l’actualité des Léopards et du sport congolais, chaque jour.',
    statAbonnes: 'abonnés Facebook', statEmissions: 'émissions par semaine', statPlateformes: 'plateformes en direct', tousGroupes: 'Tous les groupes' },
  ln: { accueil: 'Ebandeli', actualites: 'Nsango', matchs: 'Masano', videos: 'Bavidéo', programmes: 'Manaka', apropos: 'Biso', direct: 'Live', infos: 'Nsango',
    prochainDirect: 'Live oyo ekoya', dans: 'na', dernieresInfos: 'Nsango ya sika', prochainsMatchs: 'Masano oyo ekoya', auProgramme: 'Manaka ya lelo',
    suivez: 'Landa ba Léopards bisika nyonso', derniersResultats: 'Ba résultat ya suka', grille: 'Manaka ya poso', emissions: 'Ba émission na biso',
    partenaires: 'Ba partenaire na biso', soutenez: 'Salisa chaîne na biso', partenariats: 'Kosala elongo na biso', toutesActus: 'Nsango nyonso →',
    calendrier: 'Manaka mobimba ya masano →', semaine: 'Poso mobimba →', lire: 'Tanga lisolo →', revoir: 'Tala lisusu ba live',
    installer: 'Tia application', ouvrir: 'Fungola application', qr: 'Kitisa QR code', abonner: 'Bomikoma →', slogan: 'Tango nyonso na ba Léopards.',
    leSite: 'Site', reseaux: 'Ba réseau', annonceurs: 'Ba annonceur', devenir: 'Kokoma partenaire',
    pqTitre: 'Mpo na nini kokoma partenaire ya LEOPARDS SPORTS RDC ?',
    pqTexte: 'Soki okangisi nkombo ya entreprise na yo na LEOPARDS SPORTS RDC, ozali kosalisa mpo na kopalanganisa sport ya Congo, kotombola lokumu ya ba équipe nationale na biso mpe kobimisa ba talent oyo bazali lolendo ya RDC.',
    pqEnsemble: 'Elongo, tókolisa sport ya Congo mpe tótombola likolo ba langi ya ekolo na biso !',
    devenezTitre: 'Koma partenaire ya LEOPARDS SPORTS RDC',
    devenezTexte: 'Lakisa biso entreprise na yo mpe projet na yo : équipe na biso ya partenariat ekozongisela yo eyano na proposition oyo ebongi na yo.',
    accroche: 'Ba live, masolo, ba analyse mpe ba résultat : nsango nyonso ya ba Léopards mpe ya sport ya Congo, mokolo na mokolo.',
    statAbonnes: 'ba abonné na Facebook', statEmissions: 'ba émission na poso', statPlateformes: 'ba plateforme ya live', tousGroupes: 'Ba groupe nyonso' },
  en: { accueil: 'Home', actualites: 'News', matchs: 'Matches', videos: 'Videos', programmes: 'Schedule', apropos: 'About', direct: 'Live', infos: 'News',
    prochainDirect: 'Next live show', dans: 'in', dernieresInfos: 'Latest news', prochainsMatchs: 'Upcoming matches', auProgramme: 'On air today',
    suivez: 'Follow the Leopards everywhere', derniersResultats: 'Latest results', grille: 'Weekly schedule', emissions: 'Our shows',
    partenaires: 'Our partners', soutenez: 'Support the channel', partenariats: 'Partnerships and collaborations', toutesActus: 'All news →',
    calendrier: 'Full fixtures and results →', semaine: 'Whole week →', lire: 'Read the article →', revoir: 'Watch our live shows',
    installer: 'Install the app', ouvrir: 'Open the app', qr: 'Download the QR code', abonner: 'Subscribe →', slogan: 'Always with the Leopards.',
    leSite: 'Site', reseaux: 'Social media', annonceurs: 'Advertisers', devenir: 'Become a partner',
    pqTitre: 'Why partner with LEOPARDS SPORTS RDC?',
    pqTexte: 'By associating your brand with LEOPARDS SPORTS RDC, you help promote Congolese sport, raise the profile of our national teams and support the rise of the talents who make the DRC proud.',
    pqEnsemble: 'Together, let’s grow Congolese sport and fly our nation’s colours high!',
    devenezTitre: 'Become a partner of LEOPARDS SPORTS RDC',
    devenezTexte: 'Tell us about your company and your project: our partnerships team will get back to you with a tailored proposal.',
    accroche: 'Live shows, debates, analysis and results: all the news on the Leopards and Congolese sport, every day.',
    statAbonnes: 'Facebook followers', statEmissions: 'shows per week', statPlateformes: 'live platforms', tousGroupes: 'All groups' }
};
const langueActive = c => { if (c.state && c.state.lang) return c.state.lang; try { const l = localStorage.getItem('lsrdc-lang'); if (TRAD[l]) return l; } catch (e) {} return 'fr'; };

const SITE_URL = 'https://leopardssportsrdc.com';
const slugDe = a => a.iso + '-' + a.titre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
const partageDe = a => { const slug = slugDe(a), url = SITE_URL + '/a/' + slug + '.html';
  return { slug, partage: url, partageFb: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url),
    partageWa: 'https://wa.me/?text=' + encodeURIComponent(a.titre + ' — ' + url), partageX: 'https://x.com/intent/post?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(a.titre) }; };
const ACTUS = ACTUS_BRUTES.slice().sort((a, b) => a.iso < b.iso ? 1 : a.iso > b.iso ? -1 : 0).map((a, n) => ({ ...a, n, lien: a.fb || FB, libelleFb: a.fb ? 'Voir la publication sur Facebook' : 'Notre page Facebook', couleur: RUBRIQUES[a.rubrique] || '#F7D618',
  date: a.exact ? fmtIso(a.iso) : MOIS[+a.iso.slice(5, 7) - 1] + ' ' + a.iso.slice(0, 4),
  extrait: a.corps.split('\n')[0].slice(0, 170) + (a.corps.split('\n')[0].length > 170 ? '…' : ''),
  fond: 'linear-gradient(135deg, ' + (RUBRIQUES[a.rubrique] || '#F7D618') + '33 0%, #0B0F1A 85%)',
  imgAff: a.img ? 'block' : 'none', logoAff: a.img ? 'none' : 'block',
  image: a.img ? 'assets/' + BLOBMAP[a.img] : 'assets/logo-rond.jpg', ...partageDe(a) }));
const RESEAUX = [
{ nom: 'YouTube', compte: '@LEOPARDSSPORTSRDC', lettre: '▶', fond: '#FF0000', lien: 'https://www.youtube.com/@LEOPARDSSPORTSRDC?sub_confirmation=1' },
{ nom: 'Facebook', compte: 'Leopards Sports RDC', lettre: 'f', fond: '#1877F2', lien: 'https://www.facebook.com/profile.php?id=61590105838644' },
{ nom: 'Instagram', compte: 'leopards_sports_rdc', lettre: 'IG', fond: '#D62976', lien: 'https://www.instagram.com/leopards_sports_rdc/' },
{ nom: 'X', compte: 'LoepardSportRDC', lettre: 'X', fond: '#000000', lien: 'https://x.com/LoepardSportRDC' },
{ nom: 'Twitch', compte: 'leopardssportsrdc', lettre: 'TV', fond: '#9146FF', lien: 'https://www.twitch.tv/leopardssportsrdc' }
];
