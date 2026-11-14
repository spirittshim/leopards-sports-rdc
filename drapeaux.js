// Drapeaux des pays devant le nom de chaque équipe nationale (matchs, résultats, classements).
// Pour ajouter un pays : 'Nom affiché': 'code ISO à 2 lettres' (voir https://flagcdn.com).
(() => {
  const PAYS = {
    'RDC': 'cd', 'RD Congo': 'cd', 'Sierra Leone': 'sl', 'Nigeria': 'ng', 'Côte d’Ivoire': 'ci', "Côte d'Ivoire": 'ci',
    'Guinée équatoriale': 'gq', 'Zimbabwe': 'zw', 'Mauritanie': 'mr', 'Ouganda': 'ug', 'Maroc': 'ma', 'Sénégal': 'sn',
    'Cameroun': 'cm', 'Ghana': 'gh', 'Égypte': 'eg', 'Algérie': 'dz', 'Tunisie': 'tn', 'Mali': 'ml', 'Guinée': 'gn',
    'Burkina Faso': 'bf', 'Angola': 'ao', 'Zambie': 'zm', 'Afrique du Sud': 'za', 'Congo': 'cg', 'Gabon': 'ga',
    'Bénin': 'bj', 'Togo': 'tg', 'Kenya': 'ke', 'Tanzanie': 'tz', 'Rwanda': 'rw', 'Burundi': 'bi', 'Éthiopie': 'et',
    'Soudan': 'sd', 'Libye': 'ly', 'Cap-Vert': 'cv', 'Madagascar': 'mg', 'Mozambique': 'mz', 'Namibie': 'na',
    'Botswana': 'bw', 'Malawi': 'mw', 'Niger': 'ne', 'Tchad': 'td', 'Centrafrique': 'cf', 'Gambie': 'gm',
    'Guinée-Bissau': 'gw', 'Liberia': 'lr', 'Comores': 'km', 'Mexique': 'mx', 'France': 'fr', 'Belgique': 'be',
    'Jamaïque': 'jm', 'Nouvelle-Calédonie': 'nc',
    'Lesotho': 'ls', 'Soudan du Sud': 'ss', 'Somalie': 'so', 'Érythrée': 'er', 'Congo-Brazzaville': 'cg'
  };
  const drapeau = code => {
    const i = document.createElement('img');
    i.src = 'https://flagcdn.com/w40/' + code + '.png';
    i.srcset = 'https://flagcdn.com/w80/' + code + '.png 2x';
    i.alt = '';
    i.className = 'drapeau-pays';
    i.loading = 'lazy';
    i.style.cssText = 'width:1.35em;height:auto;border-radius:3px;margin-right:.4em;vertical-align:-0.15em;box-shadow:0 0 0 1px rgba(255,255,255,.25);display:inline-block';
    return i;
  };
  function decorer(racine) {
    const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    const cibles = [];
    for (let n = marcheur.nextNode(); n; n = marcheur.nextNode()) {
      const brut = n.nodeValue.trim();
      const el = n.parentElement;
      // « RDC » ou « 1. RDC » (rang dans un classement)
      const m = /^(\d+\.\s*)?(.+)$/.exec(brut);
      const txt = m && m[2];
      if (!txt || !el || !PAYS[txt] || el.closest('nav, header, script, style, title')) continue;
      if (el.querySelector(':scope > .drapeau-pays') || el.previousElementSibling?.classList?.contains('drapeau-pays')) continue;
      cibles.push([n, PAYS[txt], m[1] ? n.nodeValue.indexOf(txt) : 0]);
    }
    cibles.forEach(([n, code, coupe]) => {
      const avant = coupe ? n : null;
      const nom = coupe ? n.splitText(coupe) : n;
      nom.parentNode.insertBefore(drapeau(code), nom);
      if (avant) avant.nodeValue = avant.nodeValue.replace(/\s+$/, ' ');
    });
  }
  let attente = 0;
  const lancer = () => { cancelAnimationFrame(attente); attente = requestAnimationFrame(() => decorer(document.body)); };
  new MutationObserver(lancer).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener('DOMContentLoaded', lancer);
  lancer();
})();
