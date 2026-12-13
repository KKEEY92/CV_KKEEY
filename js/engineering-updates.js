// Editorial additions. Mirror with scripts/share_engineering.py after review.
window.KK_ENGINEERING = {
  "bridge": {
    "url": "https://github.com/KKEEY92/context-bridge-core",
    "release": "v0.1.0",
    "commit": "e22bfb3b2835daaf64889fa95fbad32fbc2adb08",
    "run": "49111179129",
    "license": "Apache-2.0",
    "tests": 78,
    "suites": 4,
    "events": 17,
    "date": "2026-12-13"
  },
  "cases": [
    {
      "id": "context-bridge",
      "de": {
        "name": "Context Bridge",
        "index": "04 / OPEN SOURCE",
        "title": "Wer darf Projektwissen verändern?",
        "summary": "Zwei Assistenten lesen denselben Projektstand. Einer schlägt eine Änderung vor, während der andere schon eine neuere Fassung kennt. Wie verhindere ich, dass ein alter Entwurf aktuelle Arbeit überschreibt?",
        "note": "Open Source · Apache-2.0",
        "limit": "Der Nachweis gilt für den veröffentlichten Kern v0.1.0. Private Projektablagen und angeschlossene Dienste haben eigene Freigaben.",
        "steps": [
          [
            "Freigabe",
            "Zugriff",
            "Eine Freigabe benennt Dokument und Empfänger. So erhält ein Assistent nur den Kontext, der für seine Aufgabe vorgesehen ist."
          ],
          [
            "Signatur",
            "Integrität",
            "Der Leser prüft die Ed25519-Signatur und vergleicht den SHA-256-Wert des Inhalts mit dem Manifest. Eine nachträgliche Änderung fällt dabei auf."
          ],
          [
            "Vorschlag",
            "Version",
            "Ein Änderungsvorschlag verweist auf den Hash seiner Ausgangsversion. Hat sich diese geändert, muss der Vorschlag erneut geprüft werden."
          ],
          [
            "Prüfprotokoll",
            "Demo",
            "In der Demo lassen sich 17 synthetische Ereignisse als zusammenhängende Kette prüfen. Reale Projektdaten sind dafür entbehrlich."
          ]
        ],
        "evidence": "Ich habe den Ablauf entworfen und mit KI-Unterstützung umgesetzt. Zum Release bestanden 78 Tests in vier Suiten, darunter ein Datenschutztest für den MCP-Zugriff.",
        "next": "Die nächste Prüfung betrifft das Verhalten zweier unabhängiger Clients bei gleichzeitigen Änderungsvorschlägen.",
        "tags": [
          "TypeScript",
          "MCP",
          "Ed25519",
          "SHA-256"
        ],
        "teaserTags": [
          "TypeScript",
          "MCP",
          "Ed25519"
        ],
        "publicLink": [
          "GitHub · v0.1.0",
          "https://github.com/KKEEY92/context-bridge-core/releases/tag/v0.1.0"
        ]
      },
      "en": {
        "name": "Context Bridge",
        "index": "04 / OPEN SOURCE",
        "title": "Who can change project knowledge?",
        "summary": "Two assistants read the same project snapshot. One submits an edit after the other has already seen a newer version. How can we keep a stale proposal from overwriting current work?",
        "note": "Open source · Apache-2.0",
        "limit": "The evidence covers the published v0.1.0 core. Private stores and connected services have separate permissions.",
        "steps": [
          [
            "Grant",
            "Access",
            "A grant identifies a document and its recipient. The assistant receives only the scope appropriate to the task."
          ],
          [
            "Signature",
            "Integrity",
            "The reader verifies the Ed25519 signature and checks the content against the SHA-256 digest in the manifest."
          ],
          [
            "Proposal",
            "Version",
            "Each proposal references its base hash. A new review is required when the underlying version changes."
          ],
          [
            "Audit log",
            "Demo",
            "The demo checks a chain of 17 synthetic events without using real project data."
          ]
        ],
        "evidence": "I designed the workflow and implemented it with AI assistance. The release passed 78 tests across four suites, including an MCP privacy regression.",
        "next": "The next check concerns two independent clients submitting concurrent proposals.",
        "tags": [
          "TypeScript",
          "MCP",
          "Ed25519",
          "SHA-256"
        ],
        "teaserTags": [
          "TypeScript",
          "MCP",
          "Ed25519"
        ],
        "publicLink": [
          "GitHub · v0.1.0",
          "https://github.com/KKEEY92/context-bridge-core/releases/tag/v0.1.0"
        ]
      }
    },
    {
      "id": "contextnexus",
      "de": {
        "name": "ContextNexus",
        "index": "05 / LOCAL AI",
        "title": "Vom Fundstück zum Projektwissen",
        "summary": "Ein Dokument kann mehrere Projekte erwähnen. In ContextNexus prüfe ich deshalb getrennt, ob ein Modell den Inhalt lesen darf und ob der gefundene Zusammenhang im Wissensgraphen Bestand hat.",
        "note": "Lokaler Pilot · KKI Kortex OS",
        "limit": "Die Architektur beschreibt die private Arbeitsumgebung. Die öffentliche Demonstration enthält keine Originaldokumente.",
        "steps": [
          [
            "Quelle",
            "Herkunft",
            "Der Index erfasst den Ursprung eines Eintrags. Die Aufnahme in den Index lässt die Freigabe für eine Modellanfrage offen."
          ],
          [
            "Lokales Modell",
            "Inferenz",
            "Für freigegebene Einträge kann Gemma bei Bedarf über einen lokalen Endpunkt einen Projektbezug vorschlagen. Der Adapter beschränkt das Ziel auf Loopback."
          ],
          [
            "Zuordnung",
            "Prüfung",
            "Ein ähnlicher Projektname liefert einen Hinweis. Erst der Abgleich mit der Quelle und den vorhandenen Projektbelegen entscheidet, ob die Zuordnung trägt."
          ],
          [
            "Wissensgraph",
            "Übernahme",
            "Bestätigte Bezüge verbinden Projekte mit ihren Quellen. Für eine Veröffentlichung wird separat ausgewählt, welche Angaben sichtbar sein dürfen."
          ]
        ],
        "evidence": "Lokale Architekturprüfung von Inferenzadapter, Projektbezügen und Graphansicht. Die Originaldaten bleiben im privaten System.",
        "next": "Mit künstlichen Dokumenten prüfen, wie der Graph auf widersprüchliche Projektbezüge und zurückgezogene Freigaben reagiert.",
        "tags": [
          "Kortex OS",
          "React",
          "TypeScript",
          "Gemma"
        ],
        "teaserTags": [
          "Kortex OS",
          "React",
          "TypeScript"
        ],
        "publicLink": null
      },
      "en": {
        "name": "ContextNexus",
        "index": "05 / LOCAL AI",
        "title": "From a document to project knowledge",
        "summary": "One document can mention several projects. ContextNexus separates permission to read the content from the decision to accept a suggested relationship in the knowledge graph.",
        "note": "Local pilot · KKI Kortex OS",
        "limit": "The architecture describes a private workspace. The public example contains no original documents.",
        "steps": [
          [
            "Source",
            "Provenance",
            "The index records where an item came from. Model access requires a separate decision."
          ],
          [
            "Local model",
            "Inference",
            "Gemma can propose project links on demand for eligible items. The inference adapter restricts its destination to loopback."
          ],
          [
            "Attribution",
            "Review",
            "A similar name is a clue. I compare the source with project evidence before accepting the relationship."
          ],
          [
            "Knowledge graph",
            "Acceptance",
            "Confirmed relationships link projects to sources. Public information is selected separately."
          ]
        ],
        "evidence": "Local review of the inference adapter, project relationships and graph view. Original data stays in the private system.",
        "next": "Use synthetic documents to check conflicting relationships and revoked permissions.",
        "tags": [
          "Kortex OS",
          "React",
          "TypeScript",
          "Gemma"
        ],
        "teaserTags": [
          "Kortex OS",
          "React",
          "TypeScript"
        ],
        "publicLink": null
      }
    },
    {
      "id": "systemzentrale",
      "de": {
        "name": "KKI Systemzentrale",
        "index": "06 / MACOS OPERATIONS",
        "title": "Wenn Hintergrunddienste um Speicher konkurrieren",
        "summary": "Ein langsamer Mac zeigt viele Prozesse gleichzeitig. Für die Diagnose interessiert mich, wer einen Dienst gestartet hat, wie lange er ungenutzt bleibt und was der Speicherdruck währenddessen macht.",
        "note": "Lokales Werkzeug · macOS",
        "limit": "Die Regeln betreffen ausgewählte Adapter. Eine allgemeine Beschleunigung oder ein fester RAM-Gewinn lässt sich daraus nicht ableiten.",
        "steps": [
          [
            "Messung",
            "15 Sekunden",
            "Die Menüleisten-App erfasst unter anderem CPU, Speicherdruck, Swap und freien SSD-Platz. Ein einzelner Ausschlag löst noch keinen Ressourcenhinweis aus."
          ],
          [
            "Prozessbaum",
            "Diagnose",
            "Bei Firebase-Adaptern prüfe ich, ob der direkte Elternprozess noch existiert. Ein Prozessname allein belegt keine aktive Sitzung."
          ],
          [
            "Profil",
            "Priorität",
            "Beim Musizieren erhält Traktor Vorrang vor offenen Spielen. Das Musikprofil reduziert die parallelen Starts und hält Ressourcenhinweise zurück."
          ],
          [
            "Leerlauf",
            "Lebenszyklus",
            "Das reduzierte Profil begrenzt Firebase auf einen gleichzeitigen Start und 20 Sekunden Leerlauf. Apps, Audioeinstellungen und Displayauflösung bleiben unangetastet."
          ]
        ],
        "evidence": "Die Regeln sind im lokalen Swift-Projekt und den Adaptereinstellungen dokumentiert. Ihre Wirkung hängt von der jeweiligen Last ab.",
        "next": "Dieselbe Aufgabe unter zwei Profilen messen und Startzeit, Swap-Verlauf und Wiederanlauf der Adapter vergleichen.",
        "tags": [
          "Swift",
          "macOS",
          "MCP",
          "Monitoring"
        ],
        "teaserTags": [
          "Swift",
          "macOS",
          "MCP"
        ],
        "publicLink": null
      },
      "en": {
        "name": "KKI Systemzentrale",
        "index": "06 / MACOS OPERATIONS",
        "title": "When background services compete for memory",
        "summary": "A slow Mac can show many processes at once. I look at which app started a service, how long it has been idle and how memory pressure changes over time.",
        "note": "Local tool · macOS",
        "limit": "The rules apply to selected adapters. Overall performance and memory savings depend on the workload.",
        "steps": [
          [
            "Sampling",
            "15 seconds",
            "The menu bar app observes CPU, memory pressure, swap and free disk space. An isolated spike does not trigger a resource warning."
          ],
          [
            "Process tree",
            "Diagnosis",
            "For Firebase adapters I check whether the direct parent process still exists. A process name alone cannot establish an active session."
          ],
          [
            "Profile",
            "Priority",
            "Traktor takes priority over open games. The music profile limits concurrent starts and suppresses resource notifications."
          ],
          [
            "Idle time",
            "Lifecycle",
            "The reduced profile allows one concurrent Firebase start and 20 seconds of idle time. Apps, audio settings and display resolution remain unchanged."
          ]
        ],
        "evidence": "Local Swift code and adapter settings document these rules. Their effect depends on system load.",
        "next": "Compare startup time, swap and adapter recovery under the same workload with two profiles.",
        "tags": [
          "Swift",
          "macOS",
          "MCP",
          "Monitoring"
        ],
        "teaserTags": [
          "Swift",
          "macOS",
          "MCP"
        ],
        "publicLink": null
      }
    }
  ]
};
