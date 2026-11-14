/* Mini moteur de rendu des pages Leopards Sports RDC TV (gabarits {{...}}, <sc-for>, <sc-if>, onClick). */
(function () {
  'use strict';
  var handlers = {}, nextId = 0;

  window.DCLogic = function DCLogic() { this.props = {}; this.state = null; };
  DCLogic.prototype.setState = function (s) { this.state = Object.assign({}, this.state, s); planifier(); };
  DCLogic.prototype.forceUpdate = function () { planifier(); };

  function lire(scope, chemin) {
    chemin = chemin.trim();
    if (chemin === 'true') return true;
    if (chemin === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(chemin)) return +chemin;
    return chemin.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  function echapper(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function trous(txt, scope) {
    txt = txt.replace(/on([A-Z][a-zA-Z]*)="\{\{\s*([\w.$]+)\s*\}\}"/g, function (_, evt, chemin) {
      var f = lire(scope, chemin);
      if (typeof f !== 'function') return '';
      var id = 'h' + (nextId++);
      handlers[id] = f;
      return 'data-dc-' + evt.toLowerCase() + '="' + id + '"';
    });
    return txt.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, chemin) { return echapper(lire(scope, chemin)); });
  }
  function bloc(txt, debut, tag) {
    var ouvre = '<' + tag, ferme = '</' + tag + '>', fin = txt.indexOf('>', debut) + 1, prof = 1, i = fin;
    while (prof > 0) {
      var o = txt.indexOf(ouvre, i), f = txt.indexOf(ferme, i);
      if (f < 0) throw new Error('Balise ' + tag + ' non fermée');
      if (o >= 0 && o < f) { prof++; i = o + ouvre.length; } else { prof--; i = f + ferme.length; if (prof === 0) return { attrs: txt.slice(debut, fin), corps: txt.slice(fin, f), fin: i }; }
    }
  }
  function attr(attrs, nom) {
    var m = attrs.match(new RegExp(nom + '="([^"]*)"'));
    return m ? m[1] : '';
  }
  function rendre(txt, scope) {
    var out = '', pos = 0, re = /<sc-(for|if)\b/g, m;
    while ((m = re.exec(txt))) {
      out += trous(txt.slice(pos, m.index), scope);
      var b = bloc(txt, m.index, 'sc-' + m[1]);
      var val = lire(scope, attr(b.attrs, m[1] === 'for' ? 'list' : 'value').replace(/^\{\{|\}\}$/g, ''));
      if (m[1] === 'for') {
        var nom = attr(b.attrs, 'as') || 'item';
        (val || []).forEach(function (it, i) { var s = Object.create(scope); s[nom] = it; s.$index = i; out += rendre(b.corps, s); });
      } else if (val) out += rendre(b.corps, scope);
      pos = b.fin; re.lastIndex = b.fin;
    }
    return out + trous(txt.slice(pos), scope);
  }

  function synchroniser(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.parentNode.replaceChild(b.cloneNode(true), a); return; }
    if (a.nodeType === 3 || a.nodeType === 8) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (a.nodeType !== 1) return;
    for (var i = a.attributes.length - 1; i >= 0; i--) { var n = a.attributes[i].name; if (!b.hasAttribute(n)) a.removeAttribute(n); }
    for (var j = 0; j < b.attributes.length; j++) { var at = b.attributes[j]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
    var ka = a.childNodes, kb = b.childNodes;
    for (var k = 0; k < kb.length; k++) { if (k < ka.length) synchroniser(ka[k], kb[k]); else a.appendChild(kb[k].cloneNode(true)); }
    while (ka.length > kb.length) a.removeChild(a.lastChild);
  }

  var racine, gabarit, comp, attente = false;
  function dessiner() {
    attente = false;
    handlers = {}; nextId = 0;
    var html = rendre(gabarit, comp.renderVals());
    var neuf = document.createElement('div');
    neuf.innerHTML = html;
    if (!racine.firstChild) { while (neuf.firstChild) racine.appendChild(neuf.firstChild); }
    else synchroniser(racine, (function () { var r = racine.cloneNode(false); while (neuf.firstChild) r.appendChild(neuf.firstChild); return r; })());
  }
  function planifier() {
    if (attente || !racine) return;
    attente = true;
    var go = function () { if (attente) dessiner(); };
    requestAnimationFrame(go);
    setTimeout(go, 60);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-dc-click]');
    if (el && handlers[el.getAttribute('data-dc-click')]) { e.preventDefault(); handlers[el.getAttribute('data-dc-click')](e); }
  });

  document.addEventListener('DOMContentLoaded', function () {
    racine = document.getElementById('app');
    gabarit = document.getElementById('gabarit').textContent;
    var tete = gabarit.match(/<helmet>([\s\S]*?)<\/helmet>/);
    if (tete) { document.head.insertAdjacentHTML('beforeend', tete[1]); gabarit = gabarit.replace(tete[0], ''); }
    var props = {};
    try { var p = JSON.parse(document.getElementById('logique').getAttribute('data-props') || '{}'); Object.keys(p).forEach(function (k) { if (k[0] !== '$' && 'default' in p[k]) props[k] = p[k]['default']; }); } catch (e) {}
    var Classe = new Function(document.getElementById('logique').textContent + '\nreturn Component;')();
    comp = new Classe();
    comp.props = props;
    dessiner();
    if (comp.componentDidMount) comp.componentDidMount();
  });
})();
