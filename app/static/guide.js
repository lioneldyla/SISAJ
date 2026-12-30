// Guide autonome. Aucun stockage, appel réseau ou accès aux données de la page.
(() => {
  if (document.querySelector('local-help')) return;
  const [name, topic, color, welcome, ...answers] = [
  "Koffi",
  "Registre SISAJ",
  "#19586a",
  "Je vous aide à comprendre le suivi procédural. Gardez les références de dossier dans le registre habilité.",
  [
    "Avant une saisie",
    "enregistrer doublon créer",
    "Dans le registre autorisé, recherchez d’abord une entrée existante. Comparez les champs requis à la pièce source et faites vérifier toute divergence avant enregistrement."
  ],
  [
    "Comprendre un total",
    "indicateur statistiques tableau",
    "Vérifiez la période, les filtres et l’unité comptée. Un dossier peut comporter plusieurs événements. Comparez les totaux à périmètre égal."
  ],
  [
    "Corriger une étape",
    "procédure erreur statut",
    "Repérez l’événement concerné et sa source dans l’espace habilité. Demandez au responsable du registre de contrôler la chronologie avant toute rectification."
  ]
];
  const host = document.createElement('local-help');
  const root = host.attachShadow({mode:'open'});
  const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true"><clipPath id="face2"><circle cx="40" cy="40" r="40"/></clipPath><g clip-path="url(#face2)"><rect width="80" height="80" fill="#a7e2d4"/><circle cx="24" cy="21" r="14"/><circle cx="55" cy="21" r="14"/><circle cx="40" cy="36" r="26" fill="#2b1b22"/><path d="M5 84Q10 57 40 57T75 84" fill="#19586a"/><path d="M24 62l16 14 16-14" fill="none" stroke="#a7e2d4" stroke-width="4"/><ellipse cx="40" cy="40" rx="21" ry="23" fill="#82442f"/><path d="M16 34Q13 7 42 9Q64 10 64 33L48 23Q35 32 16 34" fill="#291c23"/><path d="M17 25Q40 14 63 24" fill="none" stroke="#a7e2d4" stroke-width="5"/><circle cx="31" cy="39" r="2"/><circle cx="49" cy="39" r="2"/><g fill="none" stroke="#241f2f" stroke-width="2"><circle cx="31" cy="39" r="7"/><circle cx="49" cy="39" r="7"/><path d="M38 39h4"/></g><path d="M33 50q7 8 14 0" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host{all:initial;position:fixed;bottom:max(12px,env(safe-area-inset-bottom));right:12px;z-index:9999;
      font:16px/1.45 system-ui,sans-serif;color:#272421;--brand:${color};color-scheme:light}
    *{box-sizing:border-box}
    button,input{font:inherit;border:1px solid #d3ccc4;background:white;color:var(--brand);padding:10px;border-radius:14px;min-height:44px}
    button{cursor:pointer;font-weight:600}
    button:hover{background:#fff0d4}
    button:focus-visible,input:focus-visible{outline:3px solid #ce842c;outline-offset:1px}
    button.open,header,footer{display:flex;align-items:center;gap:10px}
    button.open{padding:5px 14px 5px 5px;border-radius:32px;box-shadow:0 3px 18px #0003}
    svg{width:44px;height:44px;flex:none}
    section{display:flex;flex-direction:column;width:min(385px,100vw - 24px);max-height:calc(100dvh - 32px);
      border-radius:20px;overflow:hidden;box-shadow:0 5px 30px #0003;background:#fffbf6}
    header{background:var(--brand);color:white;padding:12px}
    header button{margin-left:auto;width:44px;font-size:20px;padding:0}
    article{padding:15px;overflow:auto;overscroll-behavior:contain}
    nav button{width:100%;text-align:left;margin:4px 0}
    p{margin:0 0 10px}
    output{display:block}
    output p{background:#f2ebdf;border-radius:12px;margin:12px 0 0;padding:12px}
    b,small{display:block}
    footer{padding:12px;background:white}
    input{min-width:0;flex:1;color:#222}
    small{font-size:13px;background:white;color:#555;padding:0 12px 12px}
    [hidden]{display:none!important}
    @media print{:host{display:none}}
  `);
  root.adoptedStyleSheets = [sheet];
  root.innerHTML = `<button type="button" class="open" aria-expanded="false" aria-controls="panel">${portrait}${name}</button>
    <section hidden id="panel" aria-label="Aide · ${name}">
      <header>${portrait}<span><b>${name}</b>${topic}</span><button type="button" aria-label="Fermer">×</button></header>
      <article><p>${welcome}</p><nav aria-label="Questions fréquentes"></nav><output aria-live="polite"></output></article>
      <footer><input maxlength="250" aria-label="Votre question" placeholder="Votre question…"><button type="button" aria-label="Envoyer">➤</button></footer>
      <small>Réponses locales · Évitez toute donnée personnelle.</small>
    </section>`;
  const get = selector => root.querySelector(selector);
  const field = get('input');
  function toggle(open) {
    get('section').hidden = !open;
    get('.open').hidden = open;
    get('.open').setAttribute('aria-expanded', String(open));
    if (!open) field.value = '';
    get(open ? 'header button' : '.open').focus({preventScroll:true});
  }
  function show(answer) {
    const p = document.createElement('p');
    const title = document.createElement('b');
    title.textContent = answer ? answer[0] : 'Pouvez-vous préciser ?';
    p.append(title, answer ? answer[2] : 'Choisissez un thème ci-dessus ou consultez le responsable de cet espace par son canal officiel.');
    get('output').replaceChildren(p);
    field.value = '';
    get('article').scrollTop = get('article').scrollHeight;
  }
  for (const answer of answers) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = answer[0];
    button.onclick = () => show(answer);
    get('nav').append(button);
  }
  function words(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/)
      .filter(x => x.length > 2 && !'les des une mon mes comment pour qui que est sur puis faire avec dans'.split(' ').includes(x))
      .map(x => x.replace(/s$/,''));
  }
  function send() {
    const tokens = new Set(words(field.value));
    const scores = answers.map(([title,keys]) => [...new Set(words(title+' '+keys))].filter(x=>tokens.has(x)).length);
    const best = Math.max(...scores);
    show(best && scores.indexOf(best) === scores.lastIndexOf(best) ? answers[scores.indexOf(best)] : null);
  }
  get('footer button').onclick = send;
  get('.open').onclick = () => toggle(true);
  get('header button').onclick = () => toggle(false);
  host.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key === 'Escape') toggle(false);
    if (e.key === 'Enter' && root.activeElement === field) send();
    e.stopPropagation();
  };
  document.body.append(host);
})();
