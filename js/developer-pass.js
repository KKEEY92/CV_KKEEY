(() => {
  const b = window.KK_ENGINEERING.bridge;
  const {ids, data} = window.KK_PUBLIC_CASES;
  const copy = {
    intro: ['Wie ich Systeme entwickle, Entscheidungen prüfe und Ergebnisse belege.', 'How I build systems, test decisions and document results.', 'Comment je conçois mes systèmes et vérifie mes choix.', 'Як я створюю системи та перевіряю результати.', 'Jak tworzę systemy i weryfikuję wyniki.'],
    proof: ['Nachweise ansehen ↓','Explore evidence ↓','Voir les preuves ↓','Докази ↓','Zobacz dowody ↓'],
    studies: ['Fallstudien','Case studies','Études de cas','Приклади','Studia przypadków'],
    scope: ['Der offene Kern prüft Signaturen und Versionsstände von Projektwissen. Der verlinkte CI-Lauf und die lokalen Prüfergebnisse beziehen sich auf denselben Commit.', 'The open core verifies signatures and versions of project context. The linked CI run and local test results refer to the same commit.', 'Le noyau ouvert vérifie les signatures et les versions du contexte. La CI et les tests locaux portent sur le même commit.', 'Відкрите ядро перевіряє підписи й версії контексту. CI та локальні тести стосуються одного коміту.', 'Otwarty rdzeń weryfikuje podpisy i wersje kontekstu. CI i testy lokalne dotyczą tego samego commitu.'],
    role: ['Mein Beitrag','My contribution','Ma contribution','Мій внесок','Mój wkład'],
    author: ['Ich habe die Architektur und Freigaberegeln entworfen. Bei der Implementierung und den Tests haben mich KI-Assistenten unterstützt.', 'I designed the architecture and access rules. AI assistants supported implementation and testing.', 'J’ai conçu l’architecture et les règles d’accès avec une assistance IA pour le code et les tests.', 'Я розробив архітектуру та правила доступу. ШІ допомагав із кодом і тестами.', 'Zaprojektowałem architekturę i zasady dostępu. AI wspierała implementację i testy.'],
    tests: ['Tests bestanden','Tests passed','Tests réussis','Пройдені тести','Zaliczone testy'],
    suites: ['Testsuiten','Test suites','Suites de tests','Набори тестів','Zestawy testów'],
    events: ['Demo-Ereignisse','Synthetic events','Événements simulés','Демонстраційні події','Zdarzenia demo'],
    all: ['Alle','All','Tout','Усі','Wszystkie'],
    read: ['Artikel lesen','Read article','Lire en anglais','Читати англійською','Czytaj po angielsku'],
    method: ['Wie ich Projektarbeit zuordne','How I attribute project work','Comment je relie les contributions','Як я визначаю внесок у проєкт','Jak przypisuję pracę do projektu'],
    source: ['Ich gleiche Entwicklungsereignisse mit Repositorys und Projektbelegen ab. Bei parallelen Sitzungen zählt jeder Zeitraum nur einmal. Die Chronik ist noch unvollständig. Hier zeige ich ausschließlich ausgewählte technische Nachweise.', 'I match development events to repositories and project evidence. Overlapping time counts once. The timeline is incomplete. This page presents selected engineering evidence.', 'Je recoupe les événements avec les dépôts et les preuves. Les périodes parallèles comptent une seule fois. La chronologie reste incomplète. Seuls des résultats choisis figurent ici.', 'Я звіряю події з репозиторіями та доказами. Перетини часу враховую один раз. Хронологія неповна. Тут наведені вибрані результати.', 'Porównuję zdarzenia z repozytoriami i dowodami. Nakładające się okresy liczę raz. Chronologia jest niepełna. Tu prezentuję wybrane wyniki.'],
    back: ['Alle Projekte →','All projects →','Tous les projets →','Усі проєкти →','Wszystkie projekty →']
  };
  const id = key => document.getElementById(key);
  const el = (tag,text,cls) => {
    const node=document.createElement(tag);
    if(text) node.textContent=text;
    if(cls) node.className=cls;
    return node;
  };
  const link = (text,url) => {
    const a=el('a',text); a.href=url;
    return a;
  };
  let filter='all';
  const categories={'job-scout':'ops','claire-v2':'ai',auratone:'ops','context-bridge':'ai',contextnexus:'ai',systemzentrale:'ops'};
  const l = key => copy[key][LANGUAGES.indexOf(lang)];
  function showCases(){
    const body=id('projContainer');
    body.replaceChildren();
    const locale=lang==='de'?'de':'en';
    data[locale].forEach((item,i)=>{
      if(filter!=='all' && categories[ids[i]]!==filter)return;
      const card=el('article',null,'glass-card project-card engineering-teaser');
      card.dataset.projectId=ids[i];
      const heading=el('h3',item.name);
      const desc=el('p',item.title);
      heading.lang=desc.lang=locale;
      const open=link(l('read')+' →','index.html#engineering-'+ids[i]);
      open.setAttribute('aria-label',l('read')+' · '+item.name);
      card.append(el('p',item.index,'case-index'),heading,desc,open);
      body.append(card);
    });
    for(const button of id('case-filter').children)button.setAttribute('aria-pressed',String(filter===button.value));
  }
  function renderPass(){
    document.querySelectorAll('[data-pass]').forEach(node=>node.textContent=l(node.dataset.pass));
    id('release-stamp').textContent=[b.release,b.license,b.date].join('  ·  ');
    const metrics=id('pass-metrics');
    metrics.replaceChildren();
    for(const [caption,value] of [[l('tests'),b.tests],[l('suites'),b.suites],[l('events'),b.events],['Git commit',b.commit.slice(0,7)]]){
      const metric=el('div');
      metric.append(el('dt',caption),el('dd',value));
      metrics.append(metric);
    }
    id('public-links').replaceChildren(link('GitHub ↗',b.url),link('Release '+b.release+' ↗',b.url+'/releases/tag/'+b.release),
      link('GitHub Actions ↗',b.url+'/actions/runs/'+b.run),link('Commit ↗',b.url+'/commit/'+b.commit),
      link('Context Bridge →','index.html#engineering-context-bridge'));
    const controls=id('case-filter');
    controls.replaceChildren();
    for(const [value,name] of [['all',l('all')+' · '+ids.length],['ai','AI & Context'],['ops','Systems & Operations']]){
      const button=el('button',name);
      button.type='button';
      button.value=value;
      button.setAttribute('aria-controls','projContainer');
      button.addEventListener('click',()=>{ filter=value;showCases(); });
      controls.append(button);
    }
    showCases();
  }
  renderPass();
  new MutationObserver(renderPass).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
