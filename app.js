/* CreaLaur — apercu LocWeb : menu, revelations, guide des pierres, liens SMS (syntaxe iPhone / Android). */
(function () {
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var TEL = '+33625408110';
  var u = function (id, w) { return 'https://images.unsplash.com/' + id + '?w=' + (w || 900) + '&q=72&auto=format&fit=crop'; };

  // Guide des pierres : besoin -> pierre traditionnellement associee.
  var G = [
    { besoin: 'Apaisement', nom: 'Améthyste', court: 'améthyste', img: 'photo-1780619692622-1cbf0f8e0572', texte: 'La pierre violette du calme. On la porte pour les périodes chargées, pour mieux dormir et prendre du recul.' },
    { besoin: 'Douceur', nom: 'Quartz rose', court: 'quartz rose', img: 'photo-1586658066544-a87cdd681398', texte: 'La pierre de la tendresse et de l’amour de soi. Un cadeau très choisi pour une naissance, une amitié, une maman.' },
    { besoin: 'Confiance', nom: 'Œil de tigre', court: 'œil de tigre', img: 'photo-1780619692657-ab3105d87f7c', texte: 'Ses reflets dorés sont associés au courage et à la confiance en soi : pour un examen, un nouveau travail, un cap à passer.' },
    { besoin: 'Énergie', nom: 'Cornaline', court: 'cornaline', img: 'photo-1560847133-e6f64dc352ea', texte: 'Orange et lumineuse, la cornaline accompagne l’élan et la motivation, pour retrouver du dynamisme au quotidien.' },
    { besoin: 'Protection', nom: 'Obsidienne', court: 'obsidienne', img: 'photo-1632670549675-952dca613fe6', texte: 'Pierre noire et brillante, traditionnellement portée pour se protéger des tensions et garder les pieds sur terre.' },
    { besoin: 'Clarté', nom: 'Cristal de roche', court: 'cristal de roche', img: 'photo-1663899940872-6dba376bbfdb', texte: 'Transparente et pure, elle est associée à la clarté d’esprit. Elle se marie avec toutes les autres pierres.' }
  ];
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  function sms(texte) { return 'sms:' + TEL + (ios ? '&' : '?') + 'body=' + encodeURIComponent(texte); }

  var zone = $('[data-besoins]');
  zone.innerHTML = G.map(function (p, i) {
    return '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '"><span class="besoin-pastille"><img src="' + u(p.img, 160) + '" alt=""></span>' + p.besoin + '</button>';
  }).join('');
  function montrer(i) {
    var p = G[i];
    $('[data-fiche-img]').src = u(p.img, 1000);
    $('[data-fiche-img]').alt = p.nom;
    $('[data-fiche-besoin]').textContent = 'Pour : ' + p.besoin.toLowerCase();
    $('[data-fiche-nom]').textContent = p.nom;
    $('[data-fiche-texte]').textContent = p.texte;
    $('[data-fiche-lien]').textContent = 'Demander un bijou en ' + p.court;
    $('[data-fiche-lien]').href = sms('Bonjour Laurence, je voudrais un bijou en ' + p.court + '. ');
    $$('button', zone).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-i') == i); });
  }
  zone.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) montrer(+b.getAttribute('data-i')); });
  montrer(0);

  // Boutique : pieces uniques, reservation par WhatsApp (prix d'exemple pour l'apercu).
  var B = [
    ['bracelet', 'Bracelet Améthyste', 'perles 8 mm, fermoir doré', '32', 'photo-1743127671067-62af70aa67c2'],
    ['bracelet', 'Bracelet Œil de tigre', 'perles 8 mm, élastique', '28', 'photo-1724500229258-b76308d42945'],
    ['bracelet', 'Bracelet Obsidienne', 'perles 10 mm', '26', 'photo-1632670549675-952dca613fe6'],
    ['bracelet', 'Duo Douceur', 'quartz rose et labradorite', '45', 'photo-1638768892257-8aec93a524e5'],
    ['collier', 'Collier perles claires', 'pierre de lune, 45 cm', '38', 'photo-1648577773985-aaf649a0d43f'],
    ['bracelet', 'Trio à superposer', 'trois bracelets assortis', '59', 'photo-1632670549453-7a3dfac254a2'],
    ['bracelet', 'Bracelet fin Cristal de roche', 'perles 4 mm, chaîne dorée', '22', 'photo-1660911734586-15536cbd195f'],
    ['collier', 'Sautoir Cornaline', 'perles 6 mm, 80 cm', '42', 'photo-1560847133-e6f64dc352ea']
  ];
  var listeB = $('[data-produits]');
  listeB.innerHTML = B.map(function (b) {
    var msg = 'Bonjour Laurence, je voudrais réserver le bijou « ' + b[1] + ' » (' + b[3] + ' €) vu sur votre site.';
    return '<li class="produit revele" data-type="' + b[0] + '"><div class="produit-photo"><img src="' + u(b[4], 700) + '" alt="' + b[1] + '" loading="lazy"><span class="produit-unique">Pièce unique</span></div>' +
      '<div class="produit-info"><h3>' + b[1] + '</h3><p>' + b[2] + '</p><p class="produit-prix">' + b[3] + ' €</p></div>' +
      '<a class="produit-reserver" href="https://wa.me/33625408110?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">Réserver ce bijou</a></li>';
  }).join('');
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

  // Revelations.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.revele').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else $$('.revele').forEach(function (el) { el.classList.add('vu'); });
})();
