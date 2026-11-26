/* CreaLaur — apercu LocWeb (multipage) : menu, revelations, guide des pierres, filtres boutique, liens SMS. */
(function () {
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var TEL = '+33625408110';
  var u = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 900) + '&q=72&auto=format&fit=crop'; };
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  function sms(texte) { return 'sms:' + TEL + (ios ? '&' : '?') + 'body=' + encodeURIComponent(texte); }

  // Guide des pierres (accueil et page « Les pierres »).
  var G = [
    { slug: 'amethyste', besoin: 'Apaisement', nom: 'Améthyste', court: 'améthyste', img: 'photo-1780619692622-1cbf0f8e0572', texte: 'La pierre violette du calme. On la porte pour les périodes chargées, pour mieux dormir et prendre du recul.' },
    { slug: 'quartz-rose', besoin: 'Douceur', nom: 'Quartz rose', court: 'quartz rose', img: 'photo-1586658066544-a87cdd681398', texte: 'La pierre de la tendresse et de l’amour de soi. Un cadeau très choisi pour une naissance, une amitié, une maman.' },
    { slug: 'oeil-de-tigre', besoin: 'Confiance', nom: 'Œil de tigre', court: 'œil de tigre', img: 'photo-1780619692657-ab3105d87f7c', texte: 'Ses reflets dorés sont associés au courage et à la confiance en soi : pour un examen, un nouveau travail, un cap à passer.' },
    { slug: 'cornaline', besoin: 'Énergie', nom: 'Cornaline', court: 'cornaline', img: 'photo-1560847133-e6f64dc352ea', texte: 'Orange et lumineuse, la cornaline accompagne l’élan et la motivation, pour retrouver du dynamisme au quotidien.' },
    { slug: 'obsidienne', besoin: 'Protection', nom: 'Obsidienne', court: 'obsidienne', img: 'photo-1632670549675-952dca613fe6', texte: 'Pierre noire et brillante, traditionnellement portée pour se protéger des tensions et garder les pieds sur terre.' },
    { slug: 'cristal-de-roche', besoin: 'Clarté', nom: 'Cristal de roche', court: 'cristal de roche', img: 'photo-1663899940872-6dba376bbfdb', texte: 'Transparente et pure, elle est associée à la clarté d’esprit. Elle se marie avec toutes les autres pierres.' }
  ];
  var zone = $('[data-besoins]');
  if (zone) {
    var racine = zone.getAttribute('data-racine') || '';
    zone.innerHTML = G.map(function (p, i) {
      return '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '"><span class="besoin-pastille"><img src="' + u(p.img, 160) + '" alt=""></span>' + p.besoin + '</button>';
    }).join('');
    var montrer = function (i) {
      var p = G[i];
      $('[data-fiche-img]').src = u(p.img, 1000);
      $('[data-fiche-img]').alt = p.nom;
      $('[data-fiche-besoin]').textContent = 'Pour : ' + p.besoin.toLowerCase();
      $('[data-fiche-nom]').textContent = p.nom;
      $('[data-fiche-texte]').textContent = p.texte;
      $('[data-fiche-lien]').textContent = 'Demander un bijou en ' + p.court;
      $('[data-fiche-lien]').href = sms('Bonjour Laurence, je voudrais un bijou en ' + p.court + '. ');
      var lp = $('[data-fiche-page]');
      if (lp) { lp.href = racine + 'pierres/' + p.slug + '/'; lp.textContent = 'Tout savoir sur ' + (/^[aeiouyœ]/i.test(p.court) ? 'l’' : 'le ') + p.court; }
      $$('button', zone).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-i') == i); });
    };
    zone.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) montrer(+b.getAttribute('data-i')); });
    montrer(0);
  }

  // Filtres de la boutique.
  var listeB = $('[data-produits]');
  $$('[data-filtre]').forEach(function (bt) {
    bt.addEventListener('click', function () {
      var f = bt.getAttribute('data-filtre');
      $$('[data-filtre]').forEach(function (x) { x.setAttribute('aria-pressed', x === bt); });
      $$('.produit', listeB).forEach(function (p) { p.hidden = f !== 'tout' && p.getAttribute('data-type') !== f; });
    });
  });

  // Liens SMS : bonne syntaxe selon le telephone.
  $$('[data-sms]').forEach(function (a) {
    var m = a.getAttribute('href').match(/body=(.*)$/);
    a.href = m ? sms(decodeURIComponent(m[1])) : 'sms:' + TEL;
  });

  // En-tete et menu mobile.
  var tete = $('[data-tete]'), burger = $('[data-burger]'), menu = $('[data-menu]');
  function hauteur() { document.documentElement.style.setProperty('--haut-tete', tete.getBoundingClientRect().bottom + 'px'); }
  addEventListener('scroll', function () { tete.classList.toggle('colle', scrollY > 10); hauteur(); }, { passive: true });
  addEventListener('resize', hauteur); hauteur();
  burger.addEventListener('click', function () { hauteur(); var o = menu.classList.toggle('ouvert'); burger.setAttribute('aria-expanded', o); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('ouvert'); burger.setAttribute('aria-expanded', 'false'); }); });

  // Revelations au defilement.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.revele').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else $$('.revele').forEach(function (el) { el.classList.add('vu'); });
})();
