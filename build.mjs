// CréaLaur — générateur du site multipage (aperçu LocWeb).
// Usage : node build.mjs   (régénère toutes les pages HTML + sitemap.xml)
// À la mise en ligne : changer SITE, mettre APERCU = false (retire noindex + bandeau), ajouter mesure.js et le lien LocWeb.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const SITE = 'https://shigyn.github.io/crealaur/';
const APERCU = true;
const V = '3';
const TEL = '+33625408110', TEL_AFF = '06 25 40 81 10', WA = '33625408110';
const FB = 'https://www.facebook.com/laurence14350/';
const img = (id, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=72&auto=format&fit=crop`;
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* ---------- Données ---------- */
const PIERRES = [
  { slug: 'amethyste', nom: 'Améthyste', besoin: 'Apaisement', img: 'photo-1780619692622-1cbf0f8e0572',
    court: 'La pierre violette du calme, pour les périodes chargées et les nuits agitées.',
    intro: 'Variété violette du quartz, l’améthyste est l’une des pierres les plus portées en bijou. Sa couleur va du lilas pâle au violet profond.',
    pour: ['Retrouver du calme dans les périodes chargées', 'Accompagner un meilleur sommeil', 'Prendre du recul face aux émotions'],
    porter: 'En bracelet au poignet gauche, côté cœur, comme le veut la tradition, ou en pendentif près du cou. Beaucoup la gardent la nuit sur la table de chevet.',
    entretien: 'Elle pâlit au soleil : évitez de la laisser longtemps en plein jour. Rincez-la à l’eau douce et séchez-la avec un chiffon doux.',
    accords: ['quartz-rose', 'cristal-de-roche'] },
  { slug: 'quartz-rose', nom: 'Quartz rose', besoin: 'Douceur', img: 'photo-1586658066544-a87cdd681398',
    court: 'La pierre de la tendresse et de l’amour de soi, un cadeau très choisi.',
    intro: 'Quartz teinté de rose tendre, souvent laiteux, le quartz rose est la pierre du cœur par excellence. C’est un cadeau classique pour une naissance, une maman ou une amitié.',
    pour: ['Cultiver la douceur et la bienveillance envers soi', 'Accompagner une période sensible ou un nouveau départ', 'Offrir un bijou chargé d’affection'],
    porter: 'En bracelet ou en pendentif porté près du cœur. Il se marie très bien avec des perles claires et des apprêts dorés.',
    entretien: 'Comme l’améthyste, il peut pâlir au soleil. Eau douce, chiffon doux, et rangement à l’abri de la lumière.',
    accords: ['amethyste', 'cristal-de-roche'] },
  { slug: 'oeil-de-tigre', nom: 'Œil de tigre', besoin: 'Confiance', img: 'photo-1780619692657-ab3105d87f7c',
    court: 'Ses reflets dorés sont associés au courage et à la confiance en soi.',
    intro: 'Brun doré traversé de reflets soyeux qui bougent avec la lumière, l’œil de tigre doit son nom à cet effet chatoyant. C’est une pierre robuste, idéale au quotidien.',
    pour: ['Prendre confiance avant un examen ou un entretien', 'Trouver du courage pour un changement', 'Garder les pieds sur terre'],
    porter: 'En bracelet, seul ou associé à l’obsidienne pour un rendu chic et masculin. Il plaît autant aux hommes qu’aux femmes.',
    entretien: 'Pierre résistante : un chiffon doux suffit. Évitez simplement les produits ménagers et les parfums directement dessus.',
    accords: ['obsidienne', 'cornaline'] },
  { slug: 'cornaline', nom: 'Cornaline', besoin: 'Énergie', img: 'photo-1560847133-e6f64dc352ea',
    court: 'Orange et lumineuse, elle accompagne l’élan et la motivation.',
    intro: 'Variété de calcédoine allant de l’orange miel au rouge brique, la cornaline est portée depuis l’Antiquité. Sa couleur chaude illumine tout de suite un bijou.',
    pour: ['Retrouver de l’élan et de la motivation', 'Accompagner un projet ou une reprise d’activité', 'Apporter de la chaleur à une tenue'],
    porter: 'En sautoir ou en bracelet, pour profiter de sa couleur. Elle va très bien avec l’or et les tons naturels.',
    entretien: 'Eau douce et chiffon doux. Elle supporte bien la lumière du jour.',
    accords: ['oeil-de-tigre', 'cristal-de-roche'] },
  { slug: 'obsidienne', nom: 'Obsidienne', besoin: 'Protection', img: 'photo-1632670549675-952dca613fe6',
    court: 'Noire et brillante, traditionnellement portée pour se protéger des tensions.',
    intro: 'L’obsidienne est un verre volcanique, formé par une lave refroidie très vite. Noire et brillante, elle donne aux bijoux un rendu élégant et sobre.',
    pour: ['Se protéger des tensions du quotidien', 'Rester ancré dans les moments agités', 'Un bijou sobre qui se porte avec tout'],
    porter: 'En bracelet, seule ou avec l’œil de tigre. Les perles de 8 à 10 mm lui vont particulièrement bien.',
    entretien: 'Comme tout verre, elle craint les chocs : retirez votre bracelet pour le sport ou le bricolage.',
    accords: ['oeil-de-tigre', 'cristal-de-roche'] },
  { slug: 'cristal-de-roche', nom: 'Cristal de roche', besoin: 'Clarté', img: 'photo-1663899940872-6dba376bbfdb',
    court: 'Transparent et pur, associé à la clarté d’esprit. Il se marie avec tout.',
    intro: 'Le cristal de roche est un quartz parfaitement incolore. Transparent comme l’eau, il apporte de la lumière à n’importe quelle composition.',
    pour: ['Retrouver les idées claires', 'Accompagner d’autres pierres dans un même bijou', 'Un bijou lumineux et discret'],
    porter: 'Seul en bracelet fin, ou mêlé à d’autres pierres pour les mettre en valeur.',
    entretien: 'Eau douce et chiffon doux. C’est une pierre dure et facile à vivre.',
    accords: ['amethyste', 'quartz-rose'] },
];
const P = Object.fromEntries(PIERRES.map((p) => [p.slug, p]));

const PRODUITS = [
  { type: 'bracelet', nom: 'Bracelet Améthyste', detail: 'perles 8 mm, fermoir doré', prix: 32, img: 'photo-1743127671067-62af70aa67c2', pierre: 'amethyste' },
  { type: 'bracelet', nom: 'Bracelet Œil de tigre', detail: 'perles 8 mm, élastique', prix: 28, img: 'photo-1724500229258-b76308d42945', pierre: 'oeil-de-tigre' },
  { type: 'bracelet', nom: 'Bracelet Obsidienne', detail: 'perles 10 mm', prix: 26, img: 'photo-1632670549675-952dca613fe6', pierre: 'obsidienne' },
  { type: 'bracelet', nom: 'Duo Douceur', detail: 'quartz rose et labradorite', prix: 45, img: 'photo-1638768892257-8aec93a524e5', pierre: 'quartz-rose' },
  { type: 'collier', nom: 'Collier perles claires', detail: 'pierre de lune, 45 cm', prix: 38, img: 'photo-1648577773985-aaf649a0d43f' },
  { type: 'bracelet', nom: 'Trio à superposer', detail: 'trois bracelets assortis', prix: 59, img: 'photo-1632670549453-7a3dfac254a2' },
  { type: 'bracelet', nom: 'Bracelet fin Cristal de roche', detail: 'perles 4 mm, chaîne dorée', prix: 22, img: 'photo-1660911734586-15536cbd195f', pierre: 'cristal-de-roche' },
  { type: 'collier', nom: 'Sautoir Cornaline', detail: 'perles 6 mm, 80 cm', prix: 42, img: 'photo-1560847133-e6f64dc352ea', pierre: 'cornaline' },
];

const NAV = [
  ['', 'Accueil'], ['boutique/', 'Boutique'], ['pierres/', 'Les pierres'], ['sur-mesure/', 'Sur mesure'], ['laurence/', 'Laurence'], ['contact/', 'Contact'],
];

/* ---------- Gabarit ---------- */
const ICONES = {
  tel: '<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/>',
  wa: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>',
  sms: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 6h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/>',
  rdv: '<path d="M7 2v3M17 2v3M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
};
const ico = (k) => `<span class="canal-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONES[k]}</svg></span>`;

function canaux(r) {
  return `<ul class="canaux">
        <li><a href="tel:${TEL}">${ico('tel')}<b>Appeler</b><small>${TEL_AFF}</small></a></li>
        <li><a href="${wa('Bonjour Laurence, je voudrais un bijou sur mesure : ')}" target="_blank" rel="noopener">${ico('wa')}<b>WhatsApp</b><small>photos et idées</small></a></li>
        <li><a href="sms:${TEL}" data-sms>${ico('sms')}<b>SMS</b><small>réponse rapide</small></a></li>
        <li><a href="${FB}" target="_blank" rel="noopener">${ico('fb')}<b>Facebook</b><small>message privé</small></a></li>
        <li><a href="${r}contact/">${ico('rdv')}<b>Rendez-vous</b><small>conseil à domicile</small></a></li>
      </ul>`;
}

function carteProduit(p, r) {
  const msg = `Bonjour Laurence, je voudrais réserver le bijou « ${p.nom} » (${p.prix} €) vu sur votre site.`;
  const lienPierre = p.pierre ? `<a class="produit-pierre" href="${r}pierres/${p.pierre}/">${P[p.pierre].nom}</a>` : '';
  return `<li class="produit revele" data-type="${p.type}">
        <div class="produit-photo"><img src="${img(p.img, 700)}" alt="${esc(p.nom)}, bijou en pierres naturelles CréaLaur" loading="lazy" width="700" height="875"><span class="produit-unique">Pièce unique</span></div>
        <div class="produit-info"><h3>${p.nom}</h3><p>${p.detail}</p>${lienPierre}<p class="produit-prix">${p.prix} €</p></div>
        <a class="produit-reserver" href="${wa(msg)}" target="_blank" rel="noopener">Réserver ce bijou</a>
      </li>`;
}

function page({ chemin, titre, description, h1Cache, contenu, jsonld = [], fil = [] }) {
  const prof = chemin.split('/').filter(Boolean).length;
  const r = '../'.repeat(prof);
  const url = SITE + chemin;
  const actif = (c) => (c === '' ? chemin === '' : chemin.startsWith(c));
  const ariane = fil.length ? {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['', 'Accueil'], ...fil].map(([c, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + c })),
  } : null;
  const ld = [...jsonld, ariane].filter(Boolean).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const filHtml = fil.length ? `<nav class="ariane" aria-label="Fil d’Ariane"><a href="${r}">Accueil</a>${fil.map(([c, n], i) => i === fil.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${r}${c}">${n}</a>`).join('')}</nav>` : '';
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${APERCU ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#24152c">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="CréaLaur">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img('photo-1743127671067-62af70aa67c2', 1200)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%2324152c'/%3E%3Cpath d='M16 6l7 7-7 13-7-13z' fill='none' stroke='%23e3cfa2' stroke-width='1.8' stroke-linejoin='round'/%3E%3Cpath d='M9 13h14' stroke='%23e3cfa2' stroke-width='1.4'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}style.css?v=${V}">
${ld}
</head>
<body>
${APERCU ? '<div class="apercu-bandeau">Aperçu de votre futur site, préparé par LocWeb · photos d’illustration</div>\n' : ''}
<header class="tete" data-tete>
  <a class="marque" href="${r}" aria-label="CréaLaur, accueil">
    <span class="marque-nom">CréaLaur</span>
    <small>Bijoux en pierres naturelles</small>
  </a>
  <nav class="menu" data-menu aria-label="Menu">
    ${NAV.slice(1).map(([c, n]) => `<a href="${r}${c}"${actif(c) ? ' aria-current="page"' : ''}>${n}</a>`).join('\n    ')}
  </nav>
  <a class="bouton bouton-plein tete-rdv" href="${r}contact/">Prendre rendez-vous</a>
  <button class="burger" type="button" data-burger aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span></button>
</header>

<main id="haut">
${filHtml}
${contenu(r)}
</main>

<footer class="pied">
  <div class="pied-grille">
    <div>
      <p class="pied-marque">CréaLaur</p>
      <p>Bijoux en pierres naturelles faits main par Laurence Hardy, au Bény-Bocage (Calvados).</p>
      <p><a href="tel:${TEL}">${TEL_AFF}</a></p>
    </div>
    <div>
      <p class="pied-titre">Le site</p>
      <ul>${NAV.map(([c, n]) => `<li><a href="${r}${c}">${n}</a></li>`).join('')}</ul>
    </div>
    <div>
      <p class="pied-titre">Les pierres</p>
      <ul>${PIERRES.map((p) => `<li><a href="${r}pierres/${p.slug}/">${p.nom}</a></li>`).join('')}</ul>
    </div>
  </div>
  <p class="pied-petit">© 2026 CréaLaur · Le Bény-Bocage, Souleuvre-en-Bocage, Calvados</p>
</footer>

<a class="flottant" href="tel:${TEL}" aria-label="Appeler Laurence"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.tel}</svg></a>
<script src="${r}app.js?v=${V}" defer></script>
</body>
</html>
`;
}

/* ---------- Blocs réutilisés ---------- */
const DEFILE = () => {
  const noms = ['Améthyste', 'Quartz rose', 'Œil de tigre', 'Cornaline', 'Obsidienne', 'Cristal de roche', 'Labradorite', 'Pierre de lune', 'Aventurine', 'Lapis-lazuli'];
  const piste = noms.map((n) => `<span>${n}</span><i aria-hidden="true">✦</i>`).join('');
  return `<div class="defile" aria-label="Les pierres travaillées par CréaLaur"><div class="defile-piste">${piste}</div><div class="defile-piste" aria-hidden="true">${piste}</div></div>`;
};
const GUIDE = (r) => `<section class="pierres" id="guide">
    <div class="entete revele">
      <p class="sur-titre">Le guide des pierres</p>
      <h2>De quoi avez-vous besoin en ce moment ?</h2>
      <p class="filet" aria-hidden="true"></p>
      <p>Choisissez ce qui vous parle : Laurence vous présente la pierre traditionnellement associée, et peut créer votre bijou avec.</p>
    </div>
    <div class="besoins" role="tablist" aria-label="Vos besoins" data-besoins data-racine="${r}"></div>
    <article class="pierre-fiche revele" data-fiche aria-live="polite">
      <div class="pierre-photo"><span class="anneau" aria-hidden="true"></span><img data-fiche-img src="" alt=""></div>
      <div class="pierre-texte">
        <p class="pierre-besoin" data-fiche-besoin></p>
        <h3 data-fiche-nom></h3>
        <p data-fiche-texte></p>
        <div class="pierre-actions">
          <a class="bouton bouton-plein" data-fiche-lien href="#">Demander un bijou</a>
          <a class="lien-doux" data-fiche-page href="#">Tout savoir sur cette pierre</a>
        </div>
      </div>
    </article>
    <p class="pierres-note">Les propriétés des pierres relèvent de la tradition et du bien-être : elles ne remplacent pas un avis médical.</p>
  </section>`;
const BOUTIQUE = (r, liste, titre = 'Pièces prêtes à porter', avecFiltres = true, h = 'h2') => `<section class="boutique" id="boutique">
    <div class="entete revele">
      <p class="sur-titre">La boutique</p>
      <${h}>${titre}</${h}>
      <p class="filet" aria-hidden="true"></p>
      <p>Chaque bijou existe en un seul exemplaire. Réservez-le par message : paiement en main propre, au salon ou par virement.</p>
    </div>
    ${avecFiltres ? `<div class="filtres" role="group" aria-label="Filtrer la boutique">
      <button type="button" data-filtre="tout" aria-pressed="true">Tout</button>
      <button type="button" data-filtre="bracelet" aria-pressed="false">Bracelets</button>
      <button type="button" data-filtre="collier" aria-pressed="false">Colliers</button>
    </div>` : ''}
    <ul class="produits" data-produits>
      ${liste.map((p) => carteProduit(p, r)).join('\n      ')}
    </ul>
    <p class="boutique-note">Prix et pièces d’exemple pour l’aperçu : Laurence mettra ses propres créations.</p>
  </section>`;
const SUR_MESURE = (r, h = 'h2', complet = false) => `<section class="sur-mesure" id="sur-mesure">
    <figure class="sm-photo revele"><img src="${img('photo-1715374033196-0ff662284a7e', 1000)}" alt="Mains enfilant des perles de pierres naturelles pour créer un bijou sur mesure" loading="lazy"></figure>
    <div class="sm-texte revele">
      <p class="sur-titre sur-titre-clair">Sur mesure</p>
      <${h}>Votre bijou, pensé avec vous</${h}>
      <p class="filet filet-clair" aria-hidden="true"></p>
      <ul class="services">
        <li><b>Bijou personnalisé</b><span>Vos pierres, vos couleurs, votre taille de poignet ou de cou.</span></li>
        <li><b>Conseils à domicile, sur rendez-vous</b><span>Laurence vous reçoit au Bény-Bocage pour choisir ensemble la pierre qui vous correspond.</span></li>
        <li><b>Réparation de vos bijoux</b><span>Un fil cassé, un fermoir à changer : on redonne vie à votre bijou.</span></li>
        <li><b>Idée cadeau</b><span>Un bijou choisi selon la personne à qui vous l’offrez.</span></li>
      </ul>
      <p class="sm-intro">Racontez votre envie à Laurence par le moyen qui vous arrange :</p>
      ${canaux(r)}
      ${complet ? '' : `<a class="lien-clair" href="${r}sur-mesure/">Comment se passe une création sur mesure</a>`}
    </div>
  </section>`;

/* ---------- Pages ---------- */
const PAGES = [];

// Accueil
PAGES.push({
  chemin: '',
  titre: 'CréaLaur : bijoux en pierres naturelles faits main en Normandie',
  description: 'CréaLaur, bijoux en pierres naturelles créés à la main par Laurence au Bény-Bocage (Calvados). Boutique de pièces uniques, créations sur mesure et conseils pour choisir votre pierre.',
  jsonld: [{
    '@context': 'https://schema.org', '@type': ['LocalBusiness', 'JewelryStore'], name: 'CréaLaur', alternateName: 'CréaLaur - Bijoux pierres naturelles',
    founder: { '@type': 'Person', name: 'Laurence Hardy' }, url: SITE, telephone: TEL, priceRange: '€',
    image: img('photo-1743127671067-62af70aa67c2', 1200),
    description: 'Bijoux en pierres naturelles créés à la main, créations sur mesure, réparation et conseils personnalisés pour choisir sa pierre.',
    address: { '@type': 'PostalAddress', addressLocality: 'Le Bény-Bocage, Souleuvre-en-Bocage', postalCode: '14350', addressRegion: 'Normandie', addressCountry: 'FR' },
    areaServed: [{ '@type': 'AdministrativeArea', name: 'Calvados' }, { '@type': 'AdministrativeArea', name: 'Normandie' }],
    sameAs: [FB], knowsAbout: PIERRES.map((p) => p.nom).concat(['Bijoux en pierres naturelles', 'Lithothérapie']),
  }],
  contenu: (r) => `  <section class="hero">
    <div class="hero-texte">
      <p class="sur-titre entree">Créatrice en Normandie · Le Bény-Bocage</p>
      <h1 class="entree">Des bijoux en pierres naturelles, <em>choisis pour vous.</em></h1>
      <p class="hero-chapo entree">Laurence crée chaque bijou à la main, et vous aide à trouver la pierre qui vous correspond, selon vos émotions et vos besoins du moment.</p>
      <div class="hero-actions entree">
        <a class="bouton bouton-plein" href="#guide">Trouver ma pierre</a>
        <a class="bouton bouton-ligne" href="${r}boutique/">Voir la boutique</a>
      </div>
    </div>
    <div class="hero-visuel entree">
      <div class="cabochon reflet"><img src="${img('photo-1743127671067-62af70aa67c2', 1000)}" alt="Bracelet en améthyste et pierres naturelles posé parmi des cristaux" fetchpriority="high"></div>
      <p class="hero-pastille"><b>Pièces uniques</b><span>faites main, une à une</span></p>
    </div>
  </section>

  ${DEFILE()}

  <ul class="valeurs" aria-label="L’approche de CréaLaur">
    <li class="revele"><b>Écoute et bienveillance</b><span>On prend le temps de parler de vous.</span></li>
    <li class="revele"><b>Conseils personnalisés</b><span>La pierre choisie selon votre besoin.</span></li>
    <li class="revele"><b>Créations uniques</b><span>Aucun bijou n’est fait deux fois.</span></li>
    <li class="revele"><b>Bien-être</b><span>Des pierres à porter au quotidien.</span></li>
  </ul>

  ${GUIDE(r)}

  ${BOUTIQUE(r, PRODUITS.slice(0, 4), 'Les dernières pièces', false)}
  <p class="voir-tout revele"><a class="bouton bouton-ligne" href="${r}boutique/">Voir toute la boutique</a></p>

  ${SUR_MESURE(r)}

  <section class="laurence" id="laurence">
    <div class="laurence-texte revele">
      <p class="sur-titre">La créatrice</p>
      <h2>Laurence, passionnée de pierres</h2>
      <p>Installée au Bény-Bocage, dans le Calvados, Laurence crée des bijoux en pierres naturelles pour le mieux-être et l’authenticité. Chaque pièce est montée à la main, perle après perle.</p>
      <p><a class="lien-doux" href="${r}laurence/">Découvrir son histoire</a></p>
    </div>
    <blockquote class="citation revele">
      <p>« Chaque pierre a son énergie, chaque personne a son histoire. »</p>
      <footer>Laurence, CréaLaur</footer>
    </blockquote>
  </section>`,
});

// Boutique
PAGES.push({
  chemin: 'boutique/',
  titre: 'Boutique : bracelets et colliers en pierres naturelles | CréaLaur',
  description: 'Bracelets et colliers en pierres naturelles faits main en Normandie : améthyste, œil de tigre, quartz rose, cornaline. Pièces uniques à réserver par message.',
  fil: [['boutique/', 'Boutique']],
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Boutique CréaLaur',
    itemListElement: PRODUITS.map((p, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Product', name: p.nom, description: p.detail, image: img(p.img, 700), brand: { '@type': 'Brand', name: 'CréaLaur' },
        offers: { '@type': 'Offer', price: String(p.prix), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: SITE + 'boutique/' } },
    })),
  }],
  contenu: (r) => `  <header class="page-entete revele">
    <p class="sur-titre">Boutique</p>
    <h1>Bracelets et colliers en pierres naturelles</h1>
    <p>Des pièces uniques, montées à la main au Bény-Bocage. Choisissez votre bijou et réservez-le par message : Laurence vous répond pour convenir de la remise.</p>
  </header>
  ${BOUTIQUE(r, PRODUITS, 'Toutes les pièces disponibles', true, 'h2')}
  <section class="encart-mesure revele">
    <h2>Vous ne trouvez pas votre bonheur ?</h2>
    <p>Laurence crée votre bijou sur mesure, avec la pierre et la taille qui vous conviennent.</p>
    <a class="bouton bouton-plein" href="${r}sur-mesure/">Demander une création sur mesure</a>
  </section>`,
});

// Guide des pierres
PAGES.push({
  chemin: 'pierres/',
  titre: 'Signification des pierres naturelles : le guide CréaLaur',
  description: 'Améthyste, quartz rose, œil de tigre, cornaline, obsidienne, cristal de roche : signification, façon de les porter et entretien. Le guide des pierres de CréaLaur.',
  fil: [['pierres/', 'Les pierres']],
  contenu: (r) => `  <header class="page-entete revele">
    <p class="sur-titre">Le guide des pierres</p>
    <h1>Quelle pierre naturelle choisir ?</h1>
    <p>Chaque pierre a sa couleur, son caractère et ce que la tradition lui associe. Voici celles que Laurence travaille le plus, et comment les porter.</p>
  </header>
  ${GUIDE(r)}
  <section class="toutes-pierres">
    <ul class="grille-pierres">
      ${PIERRES.map((p) => `<li class="revele"><a href="${r}pierres/${p.slug}/"><span class="gp-photo"><img src="${img(p.img, 500)}" alt="${p.nom}, pierre naturelle" loading="lazy"></span><span class="gp-besoin">${p.besoin}</span><h2>${p.nom}</h2><p>${p.court}</p><span class="gp-lien">Lire la fiche</span></a></li>`).join('\n      ')}
    </ul>
  </section>`,
});

// Une page par pierre
for (const p of PIERRES) {
  const bijoux = PRODUITS.filter((x) => x.pierre === p.slug);
  PAGES.push({
    chemin: `pierres/${p.slug}/`,
    titre: `${p.nom} : signification, bienfaits et bijoux | CréaLaur`,
    description: `${p.nom} : ce que la tradition lui associe (${p.besoin.toLowerCase()}), comment la porter et l’entretenir. Bracelets et bijoux en ${p.nom.toLowerCase()} faits main en Normandie.`,
    fil: [['pierres/', 'Les pierres'], [`pierres/${p.slug}/`, p.nom]],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: `${p.nom} : signification et bijoux`, image: img(p.img, 1200), author: { '@type': 'Person', name: 'Laurence Hardy' }, publisher: { '@type': 'Organization', name: 'CréaLaur' }, inLanguage: 'fr-FR' }],
    contenu: (r) => `  <article class="fiche-pierre">
    <header class="fp-entete">
      <div class="fp-texte revele">
        <p class="sur-titre">Pour : ${p.besoin.toLowerCase()}</p>
        <h1>${p.nom}</h1>
        <p class="filet filet-gauche" aria-hidden="true"></p>
        <p class="fp-intro">${p.intro}</p>
        <a class="bouton bouton-plein" href="${wa(`Bonjour Laurence, je voudrais un bijou en ${p.nom.toLowerCase()}.`)}" target="_blank" rel="noopener">Demander un bijou en ${p.nom.toLowerCase()}</a>
      </div>
      <div class="pierre-photo fp-photo revele"><span class="anneau" aria-hidden="true"></span><img src="${img(p.img, 900)}" alt="${p.nom}, pierre naturelle brute et polie"></div>
    </header>
    <div class="fp-corps">
      <section class="revele"><h2>Ce que la tradition lui associe</h2><ul class="liste-or">${p.pour.map((x) => `<li>${x}</li>`).join('')}</ul></section>
      <section class="revele"><h2>Comment la porter</h2><p>${p.porter}</p></section>
      <section class="revele"><h2>Comment l’entretenir</h2><p>${p.entretien}</p></section>
      <section class="revele"><h2>Elle se marie bien avec</h2><p class="accords">${p.accords.map((s) => `<a href="${r}pierres/${s}/">${P[s].nom}</a>`).join('')}</p></section>
    </div>
    <p class="pierres-note">Les propriétés des pierres relèvent de la tradition et du bien-être : elles ne remplacent pas un avis médical.</p>
  </article>
  ${bijoux.length ? BOUTIQUE(r, bijoux, `Bijoux en ${p.nom.toLowerCase()}`, false) : ''}
  <section class="encart-mesure revele">
    <h2>Un bijou en ${p.nom.toLowerCase()} rien que pour vous</h2>
    <p>Bracelet, collier ou pendentif : Laurence le crée à votre taille, seule ou associée à d’autres pierres.</p>
    <a class="bouton bouton-plein" href="${r}sur-mesure/">Créer mon bijou sur mesure</a>
  </section>`,
  });
}

// Sur mesure
const FAQ = [
  ['Combien de temps faut-il pour un bijou sur mesure ?', 'Comptez en général quelques jours à deux semaines selon la pièce et les pierres choisies. Laurence vous donne un délai précis avant de commencer.'],
  ['Comment donner la taille de mon poignet ?', 'Mesurez votre poignet avec un mètre de couture, juste au-dessus de l’os, puis ajoutez 1 à 2 cm selon que vous aimez un bracelet ajusté ou plus lâche.'],
  ['Puis-je choisir mes pierres ?', 'Oui. Vous pouvez choisir une pierre précise, ou laisser Laurence vous conseiller selon ce que vous traversez ou ce que vous souhaitez offrir.'],
  ['Réparez-vous les bijoux achetés ailleurs ?', 'Oui, pour les bijoux en perles : changement de fil, d’élastique ou de fermoir. Envoyez une photo pour avoir un avis.'],
];
PAGES.push({
  chemin: 'sur-mesure/',
  titre: 'Bijou sur mesure en pierres naturelles, Calvados | CréaLaur',
  description: 'Créez votre bijou sur mesure en pierres naturelles avec Laurence : conseil personnalisé, choix des pierres, réparation de bijoux, rendez-vous à domicile au Bény-Bocage (Calvados).',
  fil: [['sur-mesure/', 'Sur mesure']],
  jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  contenu: (r) => `  <header class="page-entete revele">
    <p class="sur-titre">Création sur mesure</p>
    <h1>Un bijou en pierres naturelles, créé pour vous</h1>
    <p>Vous avez une pierre en tête, une taille précise ou une personne à qui faire plaisir ? Laurence imagine votre bijou avec vous, du choix des pierres au dernier fermoir.</p>
  </header>
  ${SUR_MESURE(r, 'h2', true)}
  <section class="etapes-sm">
    <div class="entete revele"><p class="sur-titre">Comment ça se passe</p><h2>De votre envie à votre bijou</h2><p class="filet" aria-hidden="true"></p></div>
    <ol class="etapes-liste">
      <li class="revele"><b>Vous racontez votre envie</b><span>Par message, par téléphone ou lors d’un rendez-vous : la pierre, la couleur, l’occasion.</span></li>
      <li class="revele"><b>Laurence vous conseille</b><span>Elle vous propose les pierres adaptées et vous montre des perles en photo ou en vrai.</span></li>
      <li class="revele"><b>Elle crée votre bijou</b><span>Monté à la main, à votre taille, avec les apprêts que vous préférez.</span></li>
      <li class="revele"><b>Vous le récupérez</b><span>En main propre, au salon ou lors d’un rendez-vous, avec ses conseils d’entretien.</span></li>
    </ol>
  </section>
  <section class="faq">
    <div class="entete revele"><p class="sur-titre">Questions fréquentes</p><h2>Vous vous demandez peut-être</h2><p class="filet" aria-hidden="true"></p></div>
    <div class="faq-liste">
      ${FAQ.map(([q, a]) => `<details class="revele"><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
  </section>`,
});

// Laurence
PAGES.push({
  chemin: 'laurence/',
  titre: 'Laurence Hardy, créatrice de bijoux en pierres naturelles | CréaLaur',
  description: 'Découvrez Laurence Hardy, créatrice de bijoux en pierres naturelles au Bény-Bocage (Calvados) : sa passion des pierres, sa façon de travailler et où la rencontrer.',
  fil: [['laurence/', 'Laurence']],
  jsonld: [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Laurence Hardy', jobTitle: 'Créatrice de bijoux en pierres naturelles', worksFor: { '@type': 'Organization', name: 'CréaLaur' }, address: { '@type': 'PostalAddress', addressLocality: 'Le Bény-Bocage', addressRegion: 'Normandie', addressCountry: 'FR' } }],
  contenu: (r) => `  <header class="page-entete revele">
    <p class="sur-titre">La créatrice</p>
    <h1>Laurence, créatrice de bijoux en pierres naturelles</h1>
  </header>
  <section class="laurence laurence-page">
    <div class="laurence-texte revele">
      <p>Installée au Bény-Bocage, dans le Calvados, Laurence crée des bijoux en pierres naturelles pour le mieux-être et l’authenticité. Chaque pièce est montée à la main, perle après perle.</p>
      <p>Ce qu’elle aime par-dessus tout : prendre le temps d’écouter. Avant de proposer une pierre, elle demande ce que vous traversez, ce que vous aimez porter, ou à qui le bijou est destiné. C’est pour cela qu’elle reçoit sur rendez-vous, chez elle, autour d’une table couverte de perles.</p>
      <p>Vous la retrouvez aussi sur les salons et les marchés de Normandie, où elle présente ses créations et prend le temps de vous parler de chaque pierre.</p>
      <div class="hero-actions"><a class="bouton bouton-plein" href="${r}contact/">Prendre rendez-vous</a><a class="bouton bouton-ligne" href="${r}boutique/">Voir ses créations</a></div>
    </div>
    <blockquote class="citation revele">
      <p>« Chaque pierre a son énergie, chaque personne a son histoire. »</p>
      <footer>Laurence, CréaLaur</footer>
    </blockquote>
  </section>
  <ul class="valeurs" aria-label="L’approche de CréaLaur">
    <li class="revele"><b>Écoute et bienveillance</b><span>On prend le temps de parler de vous.</span></li>
    <li class="revele"><b>Conseils personnalisés</b><span>La pierre choisie selon votre besoin.</span></li>
    <li class="revele"><b>Créations uniques</b><span>Aucun bijou n’est fait deux fois.</span></li>
    <li class="revele"><b>Bien-être</b><span>Des pierres à porter au quotidien.</span></li>
  </ul>`,
});

// Contact
PAGES.push({
  chemin: 'contact/',
  titre: 'Contact et rendez-vous | CréaLaur, Le Bény-Bocage',
  description: 'Contactez Laurence de CréaLaur au 06 25 40 81 10 : commande, bijou sur mesure, réparation ou rendez-vous conseil à domicile au Bény-Bocage (Calvados).',
  fil: [['contact/', 'Contact']],
  contenu: (r) => `  <section class="contact contact-page">
    <div class="contact-texte revele">
      <p class="sur-titre sur-titre-clair">Contact</p>
      <h1>Un bijou, un conseil, un rendez-vous ?</h1>
      <p>Appelez ou écrivez à Laurence : elle vous répond rapidement. Les conseils à domicile se font sur rendez-vous, au Bény-Bocage.</p>
      ${canaux(r)}
    </div>
    <dl class="contact-infos revele">
      <div><dt>Téléphone</dt><dd><a href="tel:${TEL}">${TEL_AFF}</a></dd></div>
      <div><dt>Atelier</dt><dd>Le Bény-Bocage<br>Souleuvre-en-Bocage, Calvados</dd></div>
      <div><dt>Rendez-vous</dt><dd>Conseils à domicile<br>sur rendez-vous</dd></div>
      <div><dt>Facebook</dt><dd><a href="${FB}" target="_blank" rel="noopener">CréaLaur, l’univers des pierres naturelles</a></dd></div>
    </dl>
  </section>`,
});

/* ---------- Écriture ---------- */
for (const p of PAGES) {
  const f = join(ICI, p.chemin, 'index.html');
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, page(p));
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE}${p.chemin}</loc><changefreq>monthly</changefreq><priority>${p.chemin === '' ? '1.0' : p.chemin.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ICI, 'sitemap.xml'), sitemap);
writeFileSync(join(ICI, 'robots.txt'), APERCU ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${PAGES.length} pages générées + sitemap.xml`);
