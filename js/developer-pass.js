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
    timeline: ["Projektchronik", "Project timeline", "Chronologie", "Хронологія проєктів", "Historia projektów"],
    review: ["Im Code von Claire V2 untersuche ich, wie der Sprachagent den Textstrom zwischen zwei Ausgabeblöcken filtert.", "I review how Claire V2 filters streaming text across chunk boundaries.", "J’examine comment Claire V2 filtre le flux de texte entre deux blocs.", "Я досліджую, як Claire V2 фільтрує потік тексту на межі блоків.", "Sprawdzam, jak Claire V2 filtruje tekst na granicy kolejnych fragmentów."],
    pilot: ["Ein protokollierter AWS-Lambda-Test liefert fünf Stellen aus 67 gültigen Treffern. Der Abruf dauert in diesem Lauf 719 ms.", "A recorded AWS Lambda test returns five jobs from 67 valid matches. Retrieval took 719 ms in this run.", "Un test AWS Lambda renvoie cinq offres sur 67 résultats valides. La récupération a pris 719 ms lors de cet essai.", "Тест AWS Lambda повернув п’ять вакансій із 67 відповідних. Цей запит тривав 719 мс.", "Test AWS Lambda zwrócił pięć ofert z 67 pasujących wyników. Pobranie zajęło 719 ms w tej próbie."],
    bridgeRelease: ["Mit dem ersten öffentlichen Release lassen sich Signaturen und Versionsprüfungen anhand eines reproduzierbaren Beispiels testen.", "The first public release includes a reproducible example for checking signatures and versions.", "La première version publique permet de vérifier signatures et versions avec un exemple reproductible.", "Перший публічний випуск містить відтворюваний приклад перевірки підписів і версій.", "Pierwsze publiczne wydanie zawiera powtarzalny przykład weryfikacji podpisów i wersji."],
    attribution: ["Der lokale Abgleich berücksichtigt jetzt auch ChatGPT. Er ordnet technische Gesprächsabschnitte bestehenden Projekten zu und fasst parallele Zeitfenster zusammen.", "Local reconciliation now includes ChatGPT. It matches technical exchanges to existing projects and merges overlapping intervals.", "Le rapprochement local inclut désormais ChatGPT. Il relie les échanges techniques aux projets existants et fusionne les périodes simultanées.", "Локальне зіставлення тепер охоплює ChatGPT. Воно пов’язує технічні обговорення з проєктами й об’єднує часові інтервали, що перетинаються.", "Lokalne porównanie obejmuje teraz ChatGPT. Łączy rozmowy techniczne z projektami i scala pokrywające się przedziały czasu."],
    source: ["Ich gleiche technische Anfragen mit Projektbelegen aus anderen Quellen ab. Ein Gespräch kann mehrere Projekte betreffen. Nur Abschnitte mit zusätzlichem Beleg fließen in die Auswertung ein. Ob eine Änderung tatsächlich läuft, prüfe ich gesondert. Gesprächsinhalte und persönliche Zeitwerte bleiben privat.", "I cross-check technical requests against project records from other sources. Conversations can cover several projects. Only corroborated sections count. I verify deployments separately. Conversations and personal activity metrics stay private.", "Je recoupe les demandes techniques avec des traces issues d’autres sources. Un échange peut concerner plusieurs projets. Seuls les passages corroborés sont retenus. Je vérifie les déploiements séparément. Les conversations et les durées restent privées.", "Я зіставляю технічні запити з іншими джерелами. Одна розмова може стосуватися кількох проєктів. Враховую лише підтверджені фрагменти. Розгортання перевіряю окремо. Розмови та дані про час залишаються приватними.", "Porównuję pytania techniczne z innymi źródłami. Jedna rozmowa może dotyczyć kilku projektów. Uwzględniam tylko potwierdzone fragmenty. Wdrożenia sprawdzam osobno. Rozmowy i dane o czasie pozostają prywatne."],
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
    const dates = new Intl.DateTimeFormat(lang,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
    const timeline=[
      ['2026-10-27','Claire','review','index.html#engineering-claire-v2'],
      ['2026-11-23','Job-Scout','pilot','index.html#engineering-job-scout'],
      [b.date,'Context Bridge Core · '+b.release,'bridgeRelease',b.url+'/releases/tag/'+b.release],
      ['2026-12-14','Developer Pass 3.0','attribution','#method']
    ];
    id('milestones').replaceChildren(...timeline.map(([date,name,key,url])=>{
      const row=el('li'), time=el('time',dates.format(new Date(date)),'case-index');
      time.dateTime=date;
      const title=link(name+' ↗',url);
      title.className='project-link';
      const text=el('div');text.append(title,el('p',l(key)));
      row.append(time,text);
      return row;
    }));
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
