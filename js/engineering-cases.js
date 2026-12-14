(() => {
  const root=document.getElementById('engineering');
  const ids=['job-scout','claire-v2','auratone'];
  const data={
    "de":[
    {
      "name": "Job-Scout",
      "index": "01 / CAREER OPERATIONS",
      "title": "Stellenabruf auf AWS Lambda",
      "summary": "Ein lokales Python/FastAPI-System für Karriere-Workflows, erweitert um den serverlosen Abruf öffentlicher Stellenanzeigen von n8n über die Ashby Job Postings API. Der AWS-Pilot lief in Stockholm bei ausgeschaltetem Mac.",
      "tags": [
        "Python",
        "FastAPI",
        "AWS Lambda",
        "IAM",
        "CloudWatch",
        "PDF-Validierung",
        "Regressionstestdesign"
      ],
      "note": "AWS-Stellenabruf als Pilot validiert",
      "limit": "Der Pilot umfasst den öffentlichen Stellenabruf. Inbox, Bewerbungsworkflow und Vault bleiben lokal. Der frühere PDF-Code-Review hat einen produktiven PDF-Export offen gelassen.",
      "steps": [
        [
          "AWS-Stellenabruf",
          "Pilot validiert",
          "Eine private Lambda-Funktion in Stockholm ruft öffentliche Stellenanzeigen von n8n über die Ashby Job Postings API ab. Die Laufzeitrolle darf ausschließlich in die eigene CloudWatch-Loggruppe schreiben. Nach dem Test wurde die Funktion gesperrt."
        ],
        [
          "Verifikationsstatus",
          "Implementiert · nicht getestet",
          "is_draft prüft den Verifikationsstatus von Nachweisen und Profilbestandteilen. Damit lässt sich fachlich erklären, warum ein Dokument Entwurfsstatus behalten muss."
        ],
        [
          "PDF-Fehlerschranken",
          "Implementiert · nicht getestet",
          "DocumentLayoutError und PdfEngineError machen Layout- und Engine-Probleme explizit. Ein erfolgreicher produktiver Export ist damit noch nicht belegt."
        ],
        [
          "Regressionen",
          "Code geprüft · Testdesign",
          "Testfälle behandeln fehlendes Chrome, Seitenüberlauf, Dokumentreihenfolge und das Verbot eines stillen ReportLab-Fallbacks bei Chrome-Fehlern. Mocks und synthetische PDFs; Testausführung offen."
        ]
      ],
      "evidence": "CloudWatch-Lauf vom 23.11.2026: 67 gültige Stellen, fünf zurückgegeben, 719 ms für den Abruf im Handler. Der Mac war laut Testbestätigung ausgeschaltet. Der PDF-Code-Review vom 27.10.2026 dokumentiert separat Kontrolllogik und Regressionstestdesign.",
      "next": "Für den lokalen PDF-Workflow bleiben ein Golden Sample und die Zuordnung des Ergebnisses zum geprüften Commit offen.",
      "publicLink": null,
      "teaserTitle": "Job-Scout · Stellenabruf auf AWS Lambda",
      "teaserTags": [
        "Python",
        "AWS Lambda",
        "IAM",
        "CloudWatch"
      ]
    },
    {"name":"Claire V2","index":"02 / REALTIME VOICE","title":"Streaming bis zur Sprachausgabe durchdenken.","summary":"Ein LiveKit-basierter Voice-Agent mit Stream-Filterlogik und zustandsabhängiger Prosodie. Im Mittelpunkt stehen Integrationsgrenzen und das Verhalten über Chunk-Grenzen hinweg.","tags":["Python","LiveKit","Streaming","Prosodie"],"note":"Claire V2 · V2.5 separat","limit":"Der Code-Review betrifft claire-v2. Die bestehende V2.5-Karte ist eine andere Variante. Providerkonfiguration und End-to-End-Verhalten bleiben zu prüfen.","steps":[["AgentSession","Implementiert · nicht getestet","agent.py integriert LiveKit Agent und AgentSession sowie Persona- und Memory-Module. Das belegt Integrationscode, keinen erfolgreichen Voice-Lauf."],["ThinkTagFilter","Implementiert · nicht getestet","Der Filter verarbeitet think-Blöcke über mehrere Chunks hinweg vor der Sprachausgabe. Diese Stelle zeigt eine konkrete Streaming-Randbedingung."],["Prosodie","Implementiert · nicht getestet","_prosody_for_energy bildet numerische Energie auf Sprechrate und Lautstärke ab. Grenzen und konkrete Ausgabewirkung sind separat zu testen."],["Providergrenzen","Offene Prüfung","Kommentare zu lokaler bzw. Cloud-STT/TTS und Silero sind widersprüchlich. Tatsächlich ausgeführte Providerzweige und Konfiguration müssen abgeglichen werden."]],"evidence":"Code-Review v0.2 · 27.10.2026 · C1–C3. Architektur-README ist dokumentarische Evidenz; kein Runtime-Beweis.","next":"Unitfähige Chunk-Split-Tests und Prosodiegrenzen; danach ein isolierter Voice-Test.","publicLink":["Öffentliche Architektur","https://github.com/KKEEY92/Claire-V2-Architecture"]},{"name":"AuraTone","index":"03 / LOCAL AUDIO ENGINEERING","title":"Audioverarbeitung über Prozessgrenzen.","summary":"Rust/Tauri orchestriert einen lokalen DSP-Sidecar und eine asynchrone Audio-Pipeline. Die Case Study macht Prozesssteuerung, Protokoll und Deduplizierung nachvollziehbar.","tags":["Rust","Tauri","Python DSP","SHA-256","Async Worker"],"note":"Implementiert · E2E offen","limit":"GPU-Beschleunigung und sichere Prozessbereinigung wurden nicht verifiziert. Aus der Architekturerklärung folgt kein gemessener Audio-Benchmark.","steps":[["Fingerprint","Implementiert · nicht getestet","pipeline.rs berechnet einen SHA-256-Dateifingerprint und fragt die Datenbank zur Hash-Deduplizierung ab."],["Async Worker","Implementiert · nicht getestet","Ein asynchroner Worker und PipelineStage modellieren Verarbeitungsschritte und binden die DSP-Analyse an."],["DSP-Sidecar","Implementiert · nicht getestet","dsp_supervisor.rs startet im Debug-Modus Python und außerhalb davon einen Sidecar. Methoden: analyze, master und tag."],["JSON & Timeout","Offene Prüfung","Code verarbeitet stdout/stderr, JSON-Antworten, Exit-Fehler und Timeouts. Ein Future-Timeout allein belegt kein Kill/Wait des Kindprozesses."]],"evidence":"Code-Review v0.2 · 27.10.2026 · A1–A3. Supervisor und Pipeline sind Codebelege; GPU-Messung wurde nicht durchgeführt.","next":"Dummy-Audio, fehlerhafte JSON-Zeilen, große stderr-Ausgaben, Timeout-Cleanup und parallele Jobs prüfen.","publicLink":["Öffentliche Architektur","https://github.com/KKEEY92/AuraTone-Architecture"]}],
    "en":[
    {
      "name": "Job-Scout",
      "index": "01 / CAREER OPERATIONS",
      "title": "Job listing retrieval on AWS Lambda",
      "summary": "A local Python/FastAPI system for career workflows, extended with serverless retrieval of public job listings from n8n through the Ashby Job Postings API. The AWS pilot ran in Stockholm with the Mac switched off.",
      "tags": [
        "Python",
        "FastAPI",
        "AWS Lambda",
        "IAM",
        "CloudWatch",
        "PDF validation",
        "Regression test design"
      ],
      "note": "AWS job retrieval validated in pilot",
      "limit": "The pilot covers public job retrieval. The inbox, application workflow and vault remain local. The earlier PDF code review left production PDF export unverified.",
      "steps": [
        [
          "AWS job retrieval",
          "Pilot validated",
          "A private Lambda function in Stockholm fetches public job listings from n8n through the Ashby Job Postings API. Its execution role can write logs only to the pilot CloudWatch log group. The function was disabled after the test."
        ],
        [
          "Verification status",
          "Implemented — not tested",
          "Control logic checks the verification status of evidence and profile components. This explains when a document must remain a draft."
        ],
        [
          "PDF error boundaries",
          "Implemented — not tested",
          "Explicit layout and PDF-engine errors distinguish failures. Their implementation does not establish a successful production export."
        ],
        [
          "Regressions",
          "Code reviewed — test design",
          "Test cases cover missing Chrome, page overflow, document order and a prohibited silent ReportLab fallback after Chrome errors. Mocks and synthetic PDFs are used; test execution remains pending."
        ]
      ],
      "evidence": "CloudWatch run on 23 November 2026: 67 valid listings, five returned, 719 ms for retrieval in the handler. The test operator confirmed that the Mac was switched off. The PDF code review from 27 October 2026 separately documents control logic and regression test design.",
      "next": "The local PDF workflow still needs a golden sample and a result tied to the reviewed revision.",
      "publicLink": null,
      "teaserTitle": "Job-Scout · Job listing retrieval on AWS Lambda",
      "teaserTags": [
        "Python",
        "AWS Lambda",
        "IAM",
        "CloudWatch"
      ]
    },
    {"name":"Claire V2","index":"02 / REALTIME VOICE","title":"Reasoning through streaming to speech output.","summary":"A LiveKit-based voice agent with stream filtering and state-dependent prosody. The focus is integration boundaries and behavior across chunk boundaries.","tags":["Python","LiveKit","Streaming","Prosody"],"note":"Claire V2 · V2.5 is a separate variant","limit":"This code review concerns claire-v2. The existing V2.5 showcase card describes a separate variant. Provider configuration and end-to-end voice behavior still require verification.","steps":[["AgentSession","Implemented — not tested","The agent integrates LiveKit Agent and AgentSession with persona and memory modules. This establishes integration code, not a successful voice session."],["ThinkTagFilter","Implemented — not tested","The filter handles think blocks across multiple chunks before speech output, addressing a concrete streaming edge case."],["Prosody","Implemented — not tested","Numeric energy is mapped to speech rate and volume. Boundaries and the effect on actual speech output require separate tests."],["Provider boundaries","Verification pending","Comments about local versus cloud STT/TTS and Silero are inconsistent. Executed provider branches and configuration must be reconciled."]],"evidence":"Code Review v0.2 · C1–C3 · 27 October 2026. The architecture README is documentation evidence, not runtime verification.","next":"Chunk-split unit tests and prosody-boundary tests, followed by an isolated voice test.","publicLink":["Public architecture","https://github.com/KKEEY92/Claire-V2-Architecture"]},{"name":"AuraTone","index":"03 / LOCAL AUDIO ENGINEERING","title":"Audio processing across process boundaries.","summary":"Rust/Tauri orchestrates a local DSP sidecar and an asynchronous audio pipeline. The case study explains process control, the protocol and hash-based deduplication.","tags":["Rust","Tauri","Python DSP","SHA-256","Async worker"],"note":"Implemented · end-to-end verification pending","limit":"The review did not verify GPU acceleration or safe child-process cleanup. No measured audio benchmark is implied by this architecture explanation.","steps":[["Fingerprint","Implemented — not tested","The pipeline computes a SHA-256 file fingerprint and queries the database for hash-based deduplication."],["Async worker","Implemented — not tested","An asynchronous worker and pipeline stages model processing steps and connect DSP analysis."],["DSP sidecar","Implemented — not tested","The supervisor launches Python in debug builds and a sidecar in non-debug builds. Its interface provides analyze, master and tag operations."],["JSON & timeout","Verification pending","Code handles stdout/stderr, JSON responses, exit errors and timeouts. A future timeout alone does not establish safe kill/wait of the child process."]],"evidence":"Code Review v0.2 · A1–A3 · 27 October 2026. The supervisor and pipeline are code evidence; GPU performance was not measured.","next":"Dummy audio, malformed JSON lines, large stderr output, timeout cleanup and parallel jobs.","publicLink":["Public architecture","https://github.com/KKEEY92/AuraTone-Architecture"]}]
  };
  const updates=window.KK_ENGINEERING;
  for (const entry of updates?.cases ?? []) {
    if(ids.includes(entry.id) || !entry.de || !entry.en) continue;
    ids.push(entry.id);
    for(const l of ['de','en']) data[l].push(entry[l]);
  }
  window.KK_PUBLIC_CASES={ids,data};
  if(!root)return;
  const portfolio=root.dataset.portfolio || 'https://kkeey.dev/';
  const ui={
    de:{label:'Engineering / Deep Dive',title:'Systeme verstehen. Entscheidungen nachvollziehen.',intro:ids.length+' Projekte. Konkrete technische Entscheidungen. Erkunde Architektur, Codebelege und offene Prüfungen.',choose:'Case Study auswählen',architecture:'Architekturschritte',evidence:'Prüfnachweise',next:'Nächster technischer Nachweis',footer:'Code-Review v0.2 · 27.10.2026 · Teststatus je Projekt',teaserTitle:'Engineering aus der Praxis',teaserIntro:'Wie ich Zugriffe prüfe, Dienste überwache und technische Entscheidungen dokumentiere.',open:'Case Study erkunden →',pending:'Technische Referenzen auf Anfrage.',fallback:'Diese Case Studies stehen auf Deutsch und Englisch zur Verfügung.'},
    en:{label:'Engineering / Deep dive',title:'Understand systems. Follow the decisions.',intro:ids.length+' projects. Concrete technical decisions. Explore architecture, source-code evidence and verification still pending.',choose:'Choose a case study',architecture:'Architecture steps',evidence:'Verification evidence',next:'Next technical evidence',footer:'Code Review v0.2 · 27 Oct 2026 · Test status by project',teaserTitle:'Engineering in practice',teaserIntro:'How I check access, monitor services and document engineering decisions.',open:'Explore case study →',pending:'Technical references available on request.',fallback:'These case studies are available in German and English.'}
  };
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let selected=0;
  const steps=ids.map(()=>0);
  const language=()=>document.documentElement.lang==='de'?'de':'en';
  function selectFromHash(){const i=ids.findIndex(id=>location.hash===`#engineering-${id}`);if(i>=0)selected=i;}
  function sync(){
    root.querySelectorAll('[data-case-select]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.caseSelect)===selected)));
    root.querySelectorAll('[data-case-panel]').forEach((panel,i)=>{
      panel.hidden=i!==selected;
      const c=data[language()][i];
      panel.querySelectorAll('details').forEach((d,j)=>{d.open=j===steps[i];d.querySelector('summary').setAttribute('aria-expanded',String(d.open));});
      panel.querySelector('[data-detail-title]').textContent=c.steps[steps[i]][0];
      panel.querySelector('[data-detail-text]').textContent=c.steps[steps[i]][2];
    });
  }
  function render(){
    const l=language(),t=ui[l],cases=data[l],compact=root.dataset.variant==='compact';
    root.lang=l;
    const langNote=['de','en'].includes(document.documentElement.lang)?'':`<p class="case-footer">${escape(t.fallback)}</p>`;
    let html=`<div class="container"><p class="section-label">${escape(t.label)}</p><h2 class="section-title" id="engineering-title">${escape(compact?t.teaserTitle:t.title)}</h2><p class="section-sub">${escape(compact?t.teaserIntro:t.intro)}</p>${langNote}`;
    if(compact){
      html+=`<div class="engineering-teasers">${cases.map((c,i)=>`<article class="glass-card engineering-teaser" id="engineering-${ids[i]}"><p class="case-index">${escape(c.index)}</p><h3>${escape(c.teaserTitle ?? c.name)}</h3><p>${escape(c.summary)}</p><p class="case-status">${escape(c.note)}</p>${c.teaserTags?`<div class="case-tags">${c.teaserTags.map(s=>`<span>${escape(s)}</span>`).join('')}</div>`:''}<a href="${escape(portfolio)}#engineering-${ids[i]}">${escape(t.open)}</a></article>`).join('')}</div>`;
    }else{
      html+=`<div class="case-tabs" role="group" aria-label="${escape(t.choose)}">${cases.map((c,i)=>`<button type="button" data-case-select="${i}" aria-controls="engineering-${ids[i]}" aria-pressed="${i===selected}">${String(i+1).padStart(2,'0')} / ${escape(c.name)}</button>`).join('')}</div>`;
      html+=cases.map((c,i)=>`<article class="glass-card case-panel" id="engineering-${ids[i]}" data-case-panel="${i}" aria-labelledby="engineering-heading-${ids[i]}"><div class="case-top"><div><p class="case-index">${escape(c.index)}</p><h3 id="engineering-heading-${ids[i]}">${escape(c.title)}</h3><p>${escape(c.summary)}</p><div class="case-tags">${c.tags.map(s=>`<span>${escape(s)}</span>`).join('')}</div></div><aside class="case-note"><strong>${escape(c.note)}</strong><p>${escape(c.limit)}</p></aside></div><p class="arch-label">${escape(t.architecture)}</p><div class="arch-flow">${c.steps.map((s,j)=>`<details><summary data-step="${j}" data-case="${i}"><span>${String(j+1).padStart(2,'0')} / ${escape(s[1])}</span>${escape(s[0])}</summary><p class="arch-native">${escape(s[2])}</p></details>`).join('')}</div><div class="arch-detail" aria-live="polite"><h4 data-detail-title></h4><p data-detail-text></p></div><div class="case-evidence"><div><h4>${escape(t.evidence)}</h4><p>${escape(c.evidence)}</p>${c.publicLink?`<p><a href="${escape(c.publicLink[1])}" target="_blank" rel="noopener">${escape(c.publicLink[0])} →</a></p>`:`<p>${escape(t.pending)}</p>`}</div><div><h4>${escape(t.next)}</h4><p>${escape(c.next)}</p></div></div><p class="case-footer">${escape(i<3?t.footer:(l==='de'?'Architektur · 13.12.2026 · Prüfstand je Projekt':'Architecture · 13 Dec 2026 · Evidence by project'))}</p></article>`).join('');
    }
    if(compact && updates){
      html+='<p class="engineering-entry"><a class="project-link" href="'+escape(portfolio)+'developer-pass.html#evidence">Developer Pass · Public Engineering Evidence →</a> &nbsp; <a class="project-link" href="'+escape(portfolio)+'developer-pass.html#chronology">'+(l==='de'?'Projektchronik 2026':'Project timeline 2026')+' →</a></p>';
    }
    root.innerHTML=html+'</div>';
    root.dataset.enhanced='true';
    if(!compact) sync();
    else {
      const current=window.KKIT_DATA?.side?.items?.find(p=>p.id==='context-bridge-core')?.status?.latestTag;
      if(updates?.bridge && /^v?\d+\.\d+(?:\.\d+)?$/.test(current)){
        const tag=document.createElement('a');
        tag.href=updates.bridge.url+'/tree/'+current;
        tag.textContent='Context Bridge · Git '+current+' ↗';
        tag.style.marginInlineStart='1em';
        root.querySelector('.engineering-entry')?.append(tag);
      }
    }
  }
  function followCase(){
    if(root.dataset.variant==='compact'){
      const id=location.hash.slice(1);
      if(ids.some(key=>id==='engineering-'+key)) document.getElementById(id)?.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    selectFromHash();
    sync();
    if(ids.some(id=>location.hash==='#engineering-'+id)) {
      requestAnimationFrame(()=>root.scrollIntoView({block:'start',behavior:'instant'}));
    }
  }
  root.addEventListener('click',e=>{
    const choose=e.target.closest('[data-case-select]');
    if(choose){
      selected=Number(choose.dataset.caseSelect);
      sync();
      history.replaceState(null,'','#engineering-'+ids[selected]);
      return;
    }
    const step=e.target.closest('summary[data-step]');
    if(step){e.preventDefault();steps[Number(step.dataset.case)]=Number(step.dataset.step);sync();}
  });
  selectFromHash();render();
  let lastLanguage=document.documentElement.lang;
  new MutationObserver(()=>{if(document.documentElement.lang!==lastLanguage){lastLanguage=document.documentElement.lang;render();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('hashchange',followCase);
  window.addEventListener('load',followCase,{once:true});
})();
