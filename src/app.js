        /**
         * WISSENSCHAFTLICHE DATENBASIS DES I2D 4K-ENTWICKLUNGSTOOLS
         * Quellen aus den SIID/I2D-Folien:
         * 1. Kreativität: Peter Nilsson (2012) / Center for Curriculum Redesign (CCR)
         * 2. Kritisches Denken: Linda Elder & Richard Paul (Stage Theory of Critical Thinking)
         * 3. Kollaboration: Borden & Perkins (1999) / Frey et al. (Levels of Collaboration Scale)
         * 4. Kommunikation: Brian H. Spitzberg & William R. Cupach (CSRS - Conversational Skills Rating Scale)
         * 5. Optional BNE: BnE-Leitfaden RLP / KMK Orientierungsrahmen / Gerhard de Haan
         */
        const COMPETENCIES = {
            creativity: {
                id: 'creativity',
                title: 'Kreativität',
                shortTitle: 'Kreativität',
                modelName: 'Taxonomy of Creative Design (Peter Nilsson / CCR)',
                axesInfo: 'Achsen: Neuheit in der Form & Neuheit im Inhalt',
                color: '#FC6933',
                lightBg: '#fff7ed',
                borderCol: '#fed7aa',
                textCol: '#9a3412',
                levels: [
                    {
                        step: 1,
                        label: 'Imitation',
                        short: 'Imitation',
                        desc: 'Ich übernehme Vorlagen, Beispiele oder bestehende Lösungen exakt, um Grundlagen und Werkzeuge sicher kennenzulernen.',
                        scaffoldingTip: 'Nutze Brainwriting (6-3-5) oder Crazy 8, um bewusst mindestens drei Varianten derselben Ausgangsidee zu entwerfen.'
                    },
                    {
                        step: 2,
                        label: 'Variation',
                        short: 'Variation',
                        desc: 'Ich verändere gezielt einzelne Merkmale oder Details einer bestehenden Vorlage und behalte die Grundstruktur bei.',
                        scaffoldingTip: 'Wende SCAMPER an: Kombiniere deine Variante mit einem Prinzip aus einem ganz anderen Themenfeld.'
                    },
                    {
                        step: 3,
                        label: 'Kombination',
                        short: 'Kombination',
                        desc: 'Ich verknüpfe zwei oder mehr bekannte Ideen, Prinzipien oder Elemente zu einer neuen, stimmigen Lösung.',
                        scaffoldingTip: 'Übertrage euer Konzept im Rapid Prototyping in ein neues Medium oder teste es aus Sicht einer extremen Nutzer-Persona.'
                    },
                    {
                        step: 4,
                        label: 'Transformation',
                        short: 'Transformation',
                        desc: 'Ich übertrage ein bestehendes Konzept in ein neues Medium, ein anderes Format oder einen ungewohnten Kontext.',
                        scaffoldingTip: 'Löse dich im Prototyping gezielt von bisherigen Konventionen und nutze „Fail of the day“-Erkenntnisse für einen radikal neuen Ansatz.'
                    },
                    {
                        step: 5,
                        label: 'Originäre Neuschöpfung',
                        short: 'Neuschöpfung',
                        desc: 'Ich entwickle eine eigenständige, neuartige Lösung, die sich deutlich von bekannten Vorbildern löst und echten Mehrwert schafft.',
                        scaffoldingTip: 'Dokumentiere deinen Entwicklungsweg so, dass andere Teams eure Kreativstrategien als Inspiration nutzen können.'
                    }
                ]
            },
            critical: {
                id: 'critical',
                title: 'Kritisches Denken',
                shortTitle: 'Krit. Denken',
                modelName: 'Stage Theory of Critical Thinking (Elder & Paul)',
                axesInfo: 'Dimensionen: Reflexivität, Selbstkorrektur & Argumentationsgüte',
                color: '#eab308',
                lightBg: '#fefce8',
                borderCol: '#fef08a',
                textCol: '#854d0e',
                levels: [
                    {
                        step: 1,
                        label: 'Unreflektiert / Problembewusst',
                        short: 'Problembewusst',
                        desc: 'Ich übernehme Informationen oft noch ungeprüft, bemerke aber erste Widersprüche und erkenne, wo mein Denken an Grenzen stößt.',
                        scaffoldingTip: 'Starte bei jedem Recherchefund mit dem 3-Fragen-Quellencheck: Wer sagt das? Mit welchem Ziel? Welche Belege gibt es?'
                    },
                    {
                        step: 2,
                        label: 'Beginnender Denker',
                        short: 'Beginnend',
                        desc: 'Ich erkenne, dass Denken aktiv gesteuert werden muss, und hinterfrage erste Annahmen mithilfe gezielter Leitfragen.',
                        scaffoldingTip: 'Führe eine 5-Why-Analyse durch, um von oberflächlichen Symptomen zu den eigentlichen Problemursachen vorzudringen.'
                    },
                    {
                        step: 3,
                        label: 'Übender Denker',
                        short: 'Übend',
                        desc: 'Ich wende Prüf- und Analysemethoden regelmäßig im Projekt an, begründe Entscheidungen und decke Denkfehler auf.',
                        scaffoldingTip: 'Nutze eine Pro-Contra-Entscheidungsmatrix, um Zielkonflikte systematisch gegeneinander abzuwägen.'
                    },
                    {
                        step: 4,
                        label: 'Fortgeschrittener Denker',
                        short: 'Fortgeschritten',
                        desc: 'Ich analysiere komplexe Zielkonflikte mehrperspektivisch, korrigiere eigene Annahmen selbstständig und argumentiere stringent.',
                        scaffoldingTip: 'Moderiere im Team eine „Advocatus Diaboli“-Runde, um blinde Flecken eures Prototyps vor der Präsentation aufzudecken.'
                    },
                    {
                        step: 5,
                        label: 'Meisterhafter Denker',
                        short: 'Meisterhaft',
                        desc: 'Ich durchdringe vielschichtige Probleme systematisch, hinterfrage routiniert eigene Vorurteile und treffe fundierte Urteile.',
                        scaffoldingTip: 'Unterstütze andere Projektgruppen bei der Zwischenreflexion durch gezielte, weiterführende Analysefragen.'
                    }
                ]
            },
            collaboration: {
                id: 'collaboration',
                title: 'Kollaboration',
                shortTitle: 'Kollaboration',
                modelName: 'Levels of Collaboration Scale (Borden & Perkins / Frey)',
                axesInfo: 'Dimensionen: Rollenklarheit, Ressourcenteilung & Konsens',
                color: '#0ea5e9',
                lightBg: '#f0f9ff',
                borderCol: '#bae6fd',
                textCol: '#075985',
                levels: [
                    {
                        step: 1,
                        label: 'Networking',
                        short: 'Networking',
                        desc: 'Wir nehmen einander als Gruppe wahr, arbeiten aber noch weitgehend unabhängig mit lose verteilten Einzelaufgaben.',
                        scaffoldingTip: 'Klärt im Team eure Rollen und richtet ein gemeinsames Kanban-Board (To Do / Doing / Done) ein.'
                    },
                    {
                        step: 2,
                        label: 'Cooperation',
                        short: 'Cooperation',
                        desc: 'Wir tauschen notwendige Informationen gezielt aus und klären grobe Rollen, treffen Entscheidungen aber noch getrennt.',
                        scaffoldingTip: 'Nutzt das morgendliche Daily Stand-up konsequent, um Abhängigkeiten zwischen euren Teilaufgaben sichtbar zu machen.'
                    },
                    {
                        step: 3,
                        label: 'Coordination',
                        short: 'Coordination',
                        desc: 'Wir teilen Informationen und Ressourcen regelmäßig, arbeiten mit klar definierten Rollen und treffen erste gemeinsame Entscheidungen.',
                        scaffoldingTip: 'Führt bei Entscheidungen das Dot-Voting oder Konsent-Prinzip ein, damit alle Stimmen im Team gleichwertig einfließen.'
                    },
                    {
                        step: 4,
                        label: 'Coalition',
                        short: 'Coalition',
                        desc: 'Wir entwickeln Ideen und Ressourcen gemeinsam, kommunizieren priorisiert und stimmen alle gleichberechtigt über Entscheidungen ab.',
                        scaffoldingTip: 'Nutzt gruppenübergreifende Hospitationen, um gezielt externe Perspektiven in euer Teamsystem einzubinden.'
                    },
                    {
                        step: 5,
                        label: 'Collaboration',
                        short: 'Collaboration',
                        desc: 'Wir handeln als ein gemeinsames System auf Basis gegenseitigen Vertrauens und tragen Entscheidungen im echten Konsens.',
                        scaffoldingTip: 'Reflektiert in der Jahresreflexion, welche Teamrituale eure hohe Synergie ermöglicht haben.'
                    }
                ]
            },
            communication: {
                id: 'communication',
                title: 'Kommunikation',
                shortTitle: 'Kommunikation',
                modelName: 'Conversational Skills Rating Scale (Spitzberg & Cupach)',
                axesInfo: 'Cluster: Zugewandtheit, Souveränität, Ausdruck & Koordination',
                color: '#8b5cf6',
                lightBg: '#f5f3ff',
                borderCol: '#ddd6fe',
                textCol: '#5b21b6',
                levels: [
                    {
                        step: 1,
                        label: 'Orientierend',
                        short: 'Orientierend',
                        desc: 'Ich höre noch sprunghaft zu, wirke im Gespräch unsicher und tue mich schwer, Beiträge klar zu strukturieren.',
                        scaffoldingTip: 'Übe aktives Zuhören: Fasse den Beitrag deines Gegenübers in einem Satz zusammen, bevor du deinen eigenen Punkt ergänzt.'
                    },
                    {
                        step: 2,
                        label: 'Ansatzweise passend',
                        short: 'Ansatzweise',
                        desc: 'Ich zeige Interesse am Gegenüber, bringe Gedanken verständlich ein, brauche aber noch Struktur beim Zuhören oder Nachfragen.',
                        scaffoldingTip: 'Nutze bei Rückmeldungen die Ich-Botschaft („Mir ist aufgefallen… / Ich wünsche mir…“) mithilfe des Feedback-Grids.'
                    },
                    {
                        step: 3,
                        label: 'Angemessen & solide',
                        short: 'Solide',
                        desc: 'Ich höre aufmerksam zu, halte Blickkontakt und Gesprächsregeln ein und drücke meine Inhalte klar und sachlich aus.',
                        scaffoldingTip: 'Strukturiere euren Zwischenstand als 90-Sekunden-Pitch (Problem – Lösungsansatz – nächster Schritt).'
                    },
                    {
                        step: 4,
                        label: 'Sicher & zielgerichtet',
                        short: 'Zielgerichtet',
                        desc: 'Ich passe Sprache, Tonfall und Visualisierung bewusst an mein Gegenüber an und steuere Gesprächswechsel konstruktiv.',
                        scaffoldingTip: 'Übernimm die Moderation der nächsten Zwischenreflexion und achte auf ausgewogene Redeanteile im Team.'
                    },
                    {
                        step: 5,
                        label: 'Souverän & verbindend',
                        short: 'Verbindend',
                        desc: 'Ich schaffe durch Zugewandtheit, Ausdrucksstärke und ruhige Gesprächsführung eine offene, wertschätzende Atmosphäre.',
                        scaffoldingTip: 'Gestalte die Abschlusspräsentation so, dass sowohl das Produkt als auch euer Lernweg das Publikum überzeugen.'
                    }
                ]
            },
            bne: {
                id: 'bne',
                title: 'BNE (Nachhaltigkeit)',
                shortTitle: 'BNE-Fokus',
                modelName: 'BnE-Leitfaden RLP / KMK-Orientierungsrahmen (Erkennen–Bewerten–Handeln)',
                axesInfo: 'Dimensionen: Ökologie, Ökonomie, Soziales & Gestaltungskompetenz',
                color: '#10b981',
                lightBg: '#ecfdf5',
                borderCol: '#a7f3d0',
                textCol: '#065f46',
                levels: [
                    {
                        step: 1,
                        label: 'Wahrnehmen',
                        short: 'Wahrnehmen',
                        desc: 'Ich erkenne ökologische, soziale oder ökonomische Fragestellungen in meinem direkten Lebens- und Schulumfeld.',
                        scaffoldingTip: 'Betrachte eure Problemstellung durch die drei Nachhaltigkeitsbrillen: Ökologie, Soziales und Ökonomie.'
                    },
                    {
                        step: 2,
                        label: 'Verstehen (Erkennen)',
                        short: 'Verstehen',
                        desc: 'Ich analysiere Ursachen, Folgen und Wechselwirkungen zwischen lokalen Handlungen und globalen Zusammenhängen.',
                        scaffoldingTip: 'Erstelle eine Wirkungskette, die zeigt, welche Nebenfolgen eure Lösung für Umwelt und Gesellschaft hat.'
                    },
                    {
                        step: 3,
                        label: 'Abwägen (Bewerten)',
                        short: 'Abwägen',
                        desc: 'Ich vergleiche unterschiedliche Perspektiven, erkenne Zielkonflikte der Nachhaltigkeit und begründe meinen Standpunkt.',
                        scaffoldingTip: 'Führe den Nachhaltigkeits-Check durch und prüfe, wie sich Zielkonflikte zwischen Kosten und Ressourcenschutz entschärfen lassen.'
                    },
                    {
                        step: 4,
                        label: 'Entwickeln (Handeln)',
                        short: 'Entwickeln',
                        desc: 'Ich entwerfe im Projekt konkrete, tragfähige Handlungsoptionen für eine nachhaltige und zukunftsfähige Lösung.',
                        scaffoldingTip: 'Teste euren Prototyp auf Alltagstauglichkeit und langfristige Wirksamkeit im Schulumfeld.'
                    },
                    {
                        step: 5,
                        label: 'Wirksam werden',
                        short: 'Wirksam werden',
                        desc: 'Ich setze nachhaltige Lösungen gemeinsam mit anderen um, reflektiere die Wirkung meines Handelns und übernehme Verantwortung.',
                        scaffoldingTip: 'Zeige in der Abschlusspräsentation auf, wie euer Projekt dauerhaft an der Schule weitergeführt werden kann.'
                    }
                ]
            }
        };

        /**
         * METHODEN-KATALOG (Zusatzfeld C: Ankreuzfeld erlernter Methoden + Außenring im Kreis)
         * Status: 0 = offen, 1 = erprobt, 2 = sicher angewendet
         */
        const DEFAULT_METHODS = [
            // Kreativität
            { id: 'm_bw', comp: 'creativity', name: 'Brainwriting (6-3-5)', short: 'Brainwriting', status: 2 },
            { id: 'm_c8', comp: 'creativity', name: 'Crazy 8 (Ideenskizzen)', short: 'Crazy 8', status: 1 },
            { id: 'm_sc', comp: 'creativity', name: 'SCAMPER / Reizwortanalyse', short: 'SCAMPER', status: 0 },
            { id: 'm_pe', comp: 'creativity', name: 'Persona & Perspektivwechsel', short: 'Persona', status: 1 },
            { id: 'm_rp', comp: 'creativity', name: 'Rapid Prototyping', short: 'Prototyping', status: 0 },
            // Kritisches Denken
            { id: 'm_qc', comp: 'critical', name: 'Quellencheck & Faktenprüfung', short: 'Quellencheck', status: 2 },
            { id: 'm_5w', comp: 'critical', name: '5-Why-Ursachenanalyse', short: '5-Why', status: 1 },
            { id: 'm_pm', comp: 'critical', name: 'Pro-Contra-Entscheidungsmatrix', short: 'Pro-Contra', status: 1 },
            { id: 'm_ad', comp: 'critical', name: 'Advocatus Diaboli / Annahmentest', short: 'Annahmentest', status: 0 },
            { id: 'm_fd', comp: 'critical', name: 'Reflexion „Fail of the day“', short: 'Fail-Reflexion', status: 2 },
            // Kollaboration
            { id: 'm_rk', comp: 'collaboration', name: 'Rollenklärung & Teamvertrag', short: 'Rollenklärung', status: 2 },
            { id: 'm_kb', comp: 'collaboration', name: 'Kanban-Board (Aufgabenfluss)', short: 'Kanban', status: 2 },
            { id: 'm_ds', comp: 'collaboration', name: 'Daily Stand-up (Plenum)', short: 'Daily', status: 2 },
            { id: 'm_ho', comp: 'collaboration', name: 'Gruppenübergreifende Hospitation', short: 'Hospitation', status: 1 },
            { id: 'm_dv', comp: 'collaboration', name: 'Konsent / Dot-Voting', short: 'Dot-Voting', status: 0 },
            // Kommunikation
            { id: 'm_az', comp: 'communication', name: 'Aktives Zuhören & Paraphrasieren', short: 'Zuhören', status: 2 },
            { id: 'm_rf', comp: 'communication', name: 'Klärende Rückfragen stellen', short: 'Rückfragen', status: 1 },
            { id: 'm_fg', comp: 'communication', name: 'Feedback-Grid & Ich-Botschaften', short: 'Feedback-Grid', status: 1 },
            { id: 'm_pi', comp: 'communication', name: '90-Sekunden-Pitch', short: 'Pitch', status: 0 },
            { id: 'm_lj', comp: 'communication', name: 'Lernweg-Visualisierung', short: 'Visualisierung', status: 0 },
            // BNE
            { id: 'm_3d', comp: 'bne', name: '3-Dimensionen-Brille (Öko/Soz/Ökon)', short: '3D-Brille', status: 1 },
            { id: 'm_wk', comp: 'bne', name: 'Wirkungsketten-Analyse', short: 'Wirkungskette', status: 1 },
            { id: 'm_nc', comp: 'bne', name: 'Nachhaltigkeits- & Zielkonflikt-Check', short: 'BNE-Check', status: 0 },
            { id: 'm_zs', comp: 'bne', name: 'Zukunftswerkstatt / Szenariotechnik', short: 'Szenarien', status: 0 }
        ];

        const GRADE_DEFINITIONS = [
            { grade: 1, label: 'sehr gut', anchor: 'Überwiegend Stufe 4–5 (oder ≥ +2 Stufen Zuwachs auf Stufe 4)', desc: 'Eigenständige, reflektierte Steuerung; fundierte Begründungen; souveräne Team- und Feedbackkultur.' },
            { grade: 2, label: 'gut', anchor: 'Überwiegend Stufe 3–4', desc: 'Sichere und selbstständige Methoden-Anwendung; nachvollziehbare Entscheidungen; verlässliche Teamarbeit.' },
            { grade: 3, label: 'befriedigend', anchor: 'Überwiegend Stufe 2–3', desc: 'Solide Umsetzung bekannter Vorgehensweisen mit gelegentlichem Impulsbedarf; erste Reflexionsansätze.' },
            { grade: 4, label: 'ausreichend', anchor: 'Überwiegend Stufe 1–2', desc: 'Grundlegende Aufgaben werden mit klaren Vorgaben und Scaffolding bewältigt.' },
            { grade: 5, label: 'mangelhaft', anchor: 'Verharren auf Stufe 1 trotz Scaffolding', desc: 'Kaum eigenständige Beteiligung am Arbeits- oder Reflexionsprozess; fehlende Praxisbelege.' },
            { grade: 6, label: 'ungenügend', anchor: 'Keine verwertbare Evidenz', desc: 'Verweigerung der Mitarbeit und der Dokumentation des eigenen Lernwegs.' }
        ];

        const PERSPECTIVE_META = {
            self: { label: 'Selbsteinschätzung (SuS)', short: 'Selbst', color: '#FC6933' },
            peer: { label: 'Peer-Feedback (Team / Hospitation)', short: 'Peer', color: '#4D888E' },
            coach: { label: 'Lernbegleitung (Lehrkraft)', short: 'Lehrkraft', color: '#245A89' }
        };

        const DEFAULT_PHASE_PLAN = [
            { id: 'kickoff', title: '1. Kick-Off & Standortbestimmung', sessions: 2 },
            { id: 'analyze', title: '2. Analyse & Synthesize', sessions: 10 },
            { id: 'create', title: '3. Create – Ideen generieren', sessions: 10 },
            { id: 'prototyping', title: '4. Prototyping & Iteration', sessions: 10 },
            { id: 'presentation', title: '5. Präsentation & Learnings', sessions: 2 },
            { id: 'reflection', title: '6. Jahresreflexion & Abgleich', sessions: 2 }
        ];

        const PHASE_COLORS = ['#f97316', '#eab308', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899', '#64748b'];

        /**
         * JSON-DATENBANK (Initiale Beispieldatensätze + localStorage Persistenz)
         */
        const DB_STORAGE_KEY = 'i2d_4k_entwicklungstool_db_v1';

        function createEmptyPerspectiveData(defaultLevels) {
            const base = {
                creativity: defaultLevels.creativity || 1,
                critical: defaultLevels.critical || 1,
                collaboration: defaultLevels.collaboration || 1,
                communication: defaultLevels.communication || 1,
                bne: defaultLevels.bne || 1
            };
            return {
                levels: { ...base },
                evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' },
                sessions: {
                    1: {
                        levels: { ...base },
                        evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' }
                    }
                }
            };
        }

        function createInitialDatabase() {
            return {
                schemaVersion: '1.3',
                institution: 'Innovation2Didactics (I2D)',
                authMode: 'demo', // 'demo' = Vorführversion, 'protected' = Passwortschutz
                teacherPassword: '123456',
                lastUpdated: new Date().toISOString(),
                totalSessions: 36,
                phasePlan: JSON.parse(JSON.stringify(DEFAULT_PHASE_PLAN)),
                topics: [
                    'Nachhaltige Schulmobilität & Lastenrad-Sharing',
                    'Geschlossener Wasserkreislauf im Schulgarten'
                ],
                activeStudentId: 'stu_1',
                students: [
                    {
                        id: 'stu_1',
                        name: 'Maya Lindner',
                        team: 'Team Zukunfts-Campus',
                        classGroup: '9a · Projektkurs I2D',
                        personalPassword: 'maya123',
                        peerPassword: 'peer-maya',
                        peerReviewerName: 'Jonas Becker',
                        projectTitle: 'Nachhaltige Schulmobilität & Lastenrad-Sharing',
                        projectPhase: 'create',
                        activeSession: 16,
                        includeBne: true,
                        showGrades: false,
                        selfCompletedSessions: { 1: true, 6: true, 12: true },
                        selfReflectionOnExternal: {},
                        baselineLevels: { creativity: 1, critical: 1, collaboration: 2, communication: 1, bne: 1 },
                        assessments: {
                            self: {
                                levels: { creativity: 3, critical: 2, collaboration: 3, communication: 3, bne: 3 },
                                evidences: {
                                    creativity: 'Ich habe im Brainwriting 6 Ideen entwickelt und zwei Ansätze zu einer App-Station kombiniert.',
                                    critical: 'Wir haben drei Studien zu Schulwegen verglichen und erste Schwachstellen unserer Idee notiert.',
                                    collaboration: 'Ich pflege unser Kanban-Board und übernehme zuverlässig die Recherche-Karten.',
                                    communication: 'Beim Daily habe ich unseren Stand klar vorgestellt und Rückfragen beantwortet.',
                                    bne: 'Wir haben ökologische Vorteile und Anschaffungskosten gegenübergestellt.'
                                },
                                sessions: {
                                    1: {
                                        levels: { creativity: 1, critical: 1, collaboration: 2, communication: 1, bne: 1 },
                                        evidences: {
                                            creativity: 'Kick-Off: Erste Beispiele für Sharing-Systeme angeschaut.',
                                            critical: 'Kick-Off: Noch wenig Erfahrung mit systematischer Quellenprüfung.',
                                            collaboration: 'Kick-Off: Rollen im Team grob besprochen.',
                                            communication: 'Kick-Off: Im Plenum noch etwas zurückhaltend.',
                                            bne: 'Kick-Off: Thema Mobilität als wichtig erkannt.'
                                        }
                                    },
                                    6: {
                                        levels: { creativity: 2, critical: 2, collaboration: 3, communication: 2, bne: 2 },
                                        evidences: {
                                            creativity: 'Bestehende Fahrradverleih-Modelle an unsere Schule angepasst.',
                                            critical: 'Erste Umfrage unter Mitschüler:innen ausgewertet.',
                                            collaboration: 'Kanban-Board eingerichtet und Aufgaben klar verteilt.',
                                            communication: 'Im Team aktiv nachgefragt und Ergebnisse protokolliert.',
                                            bne: 'CO2-Einsparung auf dem Schulweg berechnet.'
                                        }
                                    },
                                    12: {
                                        levels: { creativity: 2, critical: 2, collaboration: 3, communication: 3, bne: 3 },
                                        evidences: {
                                            creativity: 'Verschiedene Standorte auf dem Schulhof variiert.',
                                            critical: 'Vor- und Nachteile von E-Lastenrädern gegenübergestellt.',
                                            collaboration: 'Zwischenstand gemeinsam abgestimmt.',
                                            communication: 'Zwischenpräsentation vor der Klasse strukturiert gehalten.',
                                            bne: 'Zielkonflikte zwischen Kosten und Nutzen abgewogen.'
                                        }
                                    },
                                    16: {
                                        levels: { creativity: 3, critical: 2, collaboration: 3, communication: 3, bne: 3 },
                                        evidences: {
                                            creativity: 'Ich habe im Brainwriting 6 Ideen entwickelt und zwei Ansätze zu einer App-Station kombiniert.',
                                            critical: 'Wir haben drei Studien zu Schulwegen verglichen und erste Schwachstellen unserer Idee notiert.',
                                            collaboration: 'Ich pflege unser Kanban-Board und übernehme zuverlässig die Recherche-Karten.',
                                            communication: 'Beim Daily habe ich unseren Stand klar vorgestellt und Rückfragen beantwortet.',
                                            bne: 'Wir haben ökologische Vorteile und Anschaffungskosten gegenübergestellt.'
                                        }
                                    }
                                }
                            },
                            peer: {
                                levels: { creativity: 3, critical: 3, collaboration: 4, communication: 3, bne: 3 },
                                evidences: {
                                    creativity: 'Maya bringt immer wieder überraschende Perspektiven in unsere Ideensammlung.',
                                    critical: 'Sie hakt oft nach, ob unsere Annahmen wirklich realistisch sind.',
                                    collaboration: 'Ohne Maya wäre unser Kanban-Board nicht so gut organisiert – sie hält alle zusammen.',
                                    communication: 'Hört im Team sehr aufmerksam zu und fasst Ergebnisse gut zusammen.',
                                    bne: 'Achtet stark darauf, dass auch jüngere Schüler:innen das System nutzen können (Soziales).'
                                },
                                sessions: {
                                    1: {
                                        levels: { creativity: 1, critical: 1, collaboration: 2, communication: 2, bne: 1 },
                                        evidences: { creativity: '', critical: '', collaboration: 'Hat direkt vorgeschlagen, ein Board anzulegen.', communication: '', bne: '' }
                                    },
                                    16: {
                                        levels: { creativity: 3, critical: 3, collaboration: 4, communication: 3, bne: 3 },
                                        evidences: {
                                            creativity: 'Maya bringt immer wieder überraschende Perspektiven in unsere Ideensammlung.',
                                            critical: 'Sie hakt oft nach, ob unsere Annahmen wirklich realistisch sind.',
                                            collaboration: 'Ohne Maya wäre unser Kanban-Board nicht so gut organisiert – sie hält alle zusammen.',
                                            communication: 'Hört im Team sehr aufmerksam zu und fasst Ergebnisse gut zusammen.',
                                            bne: 'Achtet stark darauf, dass auch jüngere Schüler:innen das System nutzen können (Soziales).'
                                        }
                                    }
                                }
                            },
                            coach: {
                                levels: { creativity: 3, critical: 2, collaboration: 4, communication: 3, bne: 3 },
                                evidences: {
                                    creativity: 'Guter Übergang von Variation zu Kombination sichtbar.',
                                    critical: 'Nächster Schritt: 5-Why-Analyse zur Finanzierung der Wartungskosten anwenden.',
                                    collaboration: 'Hohe Verlässlichkeit und koordinierende Rolle im Team.',
                                    communication: 'Strukturierte Zwischenpräsentation; beim Pitch noch stärker auf Zielgruppe zuspitzen.',
                                    bne: 'Zielkonflikte zwischen Ökonomie und Ökologie erkannt.'
                                },
                                sessions: {
                                    1: {
                                        levels: { creativity: 1, critical: 1, collaboration: 2, communication: 1, bne: 1 },
                                        evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' }
                                    },
                                    16: {
                                        levels: { creativity: 3, critical: 2, collaboration: 4, communication: 3, bne: 3 },
                                        evidences: {
                                            creativity: 'Guter Übergang von Variation zu Kombination sichtbar.',
                                            critical: 'Nächster Schritt: 5-Why-Analyse zur Finanzierung der Wartungskosten anwenden.',
                                            collaboration: 'Hohe Verlässlichkeit und koordinierende Rolle im Team.',
                                            communication: 'Strukturierte Zwischenpräsentation; beim Pitch noch stärker auf Zielgruppe zuspitzen.',
                                            bne: 'Zielkonflikte zwischen Ökonomie und Ökologie erkannt.'
                                        }
                                    }
                                }
                            }
                        },
                        methods: JSON.parse(JSON.stringify(DEFAULT_METHODS)),
                        manualGrade: null,
                        gradeRationale: '',
                        coachingNotes: 'Gesprächsimpuls: Maya schätzt ihre Kollaboration (3) bescheidener ein als ihr Team und ich (4). Im nächsten Schritt wollen wir diese Stärke nutzen, um im Kritischen Denken die 5-Why-Analyse im Team anzuleiten.',
                        reflections: {
                            daily: 'Heute bauen wir den ersten Papier-Prototypen der Ausleihstation.',
                            fail: 'Unser erster Entwurf war zu kompliziert für die 5. Klasse – wir vereinfachen die Bedienung.',
                            peer: 'Team Energie hat uns den Tipp gegeben, einen QR-Code statt Zahlenschloss zu testen.'
                        }
                    },
                    {
                        id: 'stu_2',
                        name: 'Jonas Becker',
                        team: 'Team Zukunfts-Campus',
                        classGroup: '9a · Projektkurs I2D',
                        personalPassword: 'jonas123',
                        peerPassword: 'peer-jonas',
                        peerReviewerName: 'Maya Lindner',
                        projectTitle: 'Nachhaltige Schulmobilität & Lastenrad-Sharing',
                        projectPhase: 'create',
                        activeSession: 16,
                        includeBne: true,
                        showGrades: false,
                        selfCompletedSessions: { 1: true, 8: true },
                        selfReflectionOnExternal: {},
                        baselineLevels: { creativity: 2, critical: 1, collaboration: 1, communication: 1, bne: 1 },
                        assessments: {
                            self: {
                                levels: { creativity: 4, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                evidences: {
                                    creativity: 'Ich habe direkt ein 3D-Modell für die Fahrradhalterung entworfen.',
                                    critical: 'Ich merke, dass ich manchmal zu schnell bei einer Idee bleibe.',
                                    collaboration: 'Ich arbeite meistens alleine am CAD-Entwurf.',
                                    communication: 'Es fällt mir noch schwer, meine technischen Ideen kurz zu erklären.',
                                    bne: 'Wir wollen recyceltes Aluminium verwenden.'
                                },
                                sessions: {
                                    1: {
                                        levels: { creativity: 2, critical: 1, collaboration: 1, communication: 1, bne: 1 },
                                        evidences: { creativity: 'Kick-Off: Erste eigene Skizzen gezeichnet.', critical: '', collaboration: '', communication: '', bne: '' }
                                    },
                                    8: {
                                        levels: { creativity: 3, critical: 1, collaboration: 1, communication: 2, bne: 2 },
                                        evidences: { creativity: 'Zwei Schließmechanismen kombiniert.', critical: '', collaboration: '', communication: 'Im Daily kurz den CAD-Stand gezeigt.', bne: '' }
                                    },
                                    16: {
                                        levels: { creativity: 4, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                        evidences: {
                                            creativity: 'Ich habe direkt ein 3D-Modell für die Fahrradhalterung entworfen.',
                                            critical: 'Ich merke, dass ich manchmal zu schnell bei einer Idee bleibe.',
                                            collaboration: 'Ich arbeite meistens alleine am CAD-Entwurf.',
                                            communication: 'Es fällt mir noch schwer, meine technischen Ideen kurz zu erklären.',
                                            bne: 'Wir wollen recyceltes Aluminium verwenden.'
                                        }
                                    }
                                }
                            },
                            peer: {
                                levels: { creativity: 4, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                evidences: {
                                    creativity: 'Super 3D-Entwurf! Sehr kreativ in der Umsetzung.',
                                    critical: 'Braucht manchmal Feedback von außen, um Alternativen zu prüfen.',
                                    collaboration: 'Arbeitet oft für sich – wir würden gern öfter Zwischenstände sehen.',
                                    communication: 'Wenn wir nachfragen, erklärt er es gut, von sich aus noch recht knapp.',
                                    bne: 'Gute Materialidee mit dem Recycling.'
                                },
                                sessions: {
                                    1: { levels: { creativity: 2, critical: 1, collaboration: 1, communication: 1, bne: 1 }, evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' } },
                                    16: {
                                        levels: { creativity: 4, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                        evidences: {
                                            creativity: 'Super 3D-Entwurf! Sehr kreativ in der Umsetzung.',
                                            critical: 'Braucht manchmal Feedback von außen, um Alternativen zu prüfen.',
                                            collaboration: 'Arbeitet oft für sich – wir würden gern öfter Zwischenstände sehen.',
                                            communication: 'Wenn wir nachfragen, erklärt er es gut, von sich aus noch recht knapp.',
                                            bne: 'Gute Materialidee mit dem Recycling.'
                                        }
                                    }
                                }
                            },
                            coach: {
                                levels: { creativity: 3, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                evidences: {
                                    creativity: 'Starke Gestaltungslust im Prototyping.',
                                    critical: 'Mit Pro-Contra-Matrix verschiedene Bauweisen vergleichen lassen.',
                                    collaboration: 'Daily Check-ins nutzen, um Arbeitspakete enger mit Maya abzustimmen.',
                                    communication: '90-Sekunden-Pitch als nächstes Scaffolding-Ziel vereinbart.',
                                    bne: 'Lebenszyklus des Materials noch genauer betrachten.'
                                },
                                sessions: {
                                    1: { levels: { creativity: 2, critical: 1, collaboration: 1, communication: 1, bne: 1 }, evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' } },
                                    16: {
                                        levels: { creativity: 3, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                                        evidences: {
                                            creativity: 'Starke Gestaltungslust im Prototyping.',
                                            critical: 'Mit Pro-Contra-Matrix verschiedene Bauweisen vergleichen lassen.',
                                            collaboration: 'Daily Check-ins nutzen, um Arbeitspakete enger mit Maya abzustimmen.',
                                            communication: '90-Sekunden-Pitch als nächstes Scaffolding-Ziel vereinbart.',
                                            bne: 'Lebenszyklus des Materials noch genauer betrachten.'
                                        }
                                    }
                                }
                            }
                        },
                        methods: JSON.parse(JSON.stringify(DEFAULT_METHODS)),
                        manualGrade: null,
                        gradeRationale: '',
                        coachingNotes: 'Hohe intrinsische Motivation im Konstruieren. Fokus im Gespräch: Wie kann Jonas seine technischen Entwürfe frühzeitig ins Team einbringen, statt parallel zu arbeiten?',
                        reflections: {
                            daily: '3D-Skizze der Halterung mit dem Team abgleichen.',
                            fail: 'Habe zwei Stunden an einem Detail gezeichnet, das wir nach der Hospitation verworfen haben.',
                            peer: 'Rückmeldung aus dem Team hilft mir, früher auf Machbarkeit zu achten.'
                        }
                    },
                    {
                        id: 'stu_3',
                        name: 'Samira Yilmaz',
                        team: 'Team Aquaponik-Lab',
                        classGroup: '9a · Projektkurs I2D',
                        personalPassword: 'samira123',
                        peerPassword: 'peer-samira',
                        peerReviewerName: 'Team-Partner:in',
                        projectTitle: 'Geschlossener Wasserkreislauf im Schulgarten',
                        projectPhase: 'prototyping',
                        activeSession: 24,
                        includeBne: true,
                        showGrades: false,
                        selfCompletedSessions: { 1: true, 14: true },
                        selfReflectionOnExternal: {},
                        baselineLevels: { creativity: 1, critical: 2, collaboration: 2, communication: 2, bne: 2 },
                        assessments: {
                            self: {
                                levels: { creativity: 3, critical: 4, collaboration: 3, communication: 4, bne: 4 },
                                evidences: {
                                    creativity: 'Wir haben Bauanleitungen aus dem Technikunterricht mit einer Solar-Pumpe kombiniert.',
                                    critical: 'Ich habe die Wasserwerte und Stromkosten über mehrere Wochen durchgerechnet.',
                                    collaboration: 'Wir teilen unsere Aufgaben nach Stärken auf und entscheiden gemeinsam.',
                                    communication: 'Ich habe die Hospitationsgruppe durch unser Modell geführt.',
                                    bne: 'Unser Kreislauf spart Wasser und zeigt Nachhaltigkeit direkt im Unterricht.'
                                },
                                sessions: {
                                    1: { levels: { creativity: 1, critical: 2, collaboration: 2, communication: 2, bne: 2 }, evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' } },
                                    14: { levels: { creativity: 2, critical: 3, collaboration: 3, communication: 3, bne: 3 }, evidences: { creativity: 'Pumpenleistung an Beckengröße angepasst.', critical: 'Nährstoffkreislauf recherchiert.', collaboration: 'Klare Rollen im Team.', communication: 'Zwischenstand vorgestellt.', bne: 'Wasserverbrauch verglichen.' } },
                                    24: {
                                        levels: { creativity: 3, critical: 4, collaboration: 3, communication: 4, bne: 4 },
                                        evidences: {
                                            creativity: 'Wir haben Bauanleitungen aus dem Technikunterricht mit einer Solar-Pumpe kombiniert.',
                                            critical: 'Ich habe die Wasserwerte und Stromkosten über mehrere Wochen durchgerechnet.',
                                            collaboration: 'Wir teilen unsere Aufgaben nach Stärken auf und entscheiden gemeinsam.',
                                            communication: 'Ich habe die Hospitationsgruppe durch unser Modell geführt.',
                                            bne: 'Unser Kreislauf spart Wasser und zeigt Nachhaltigkeit direkt im Unterricht.'
                                        }
                                    }
                                }
                            },
                            peer: {
                                levels: { creativity: 3, critical: 4, collaboration: 4, communication: 4, bne: 4 },
                                evidences: {
                                    creativity: 'Gute Kombination aus Biologie und Technik.',
                                    critical: 'Samira findet sofort Denkfehler in unserer Planung.',
                                    collaboration: 'Sehr hilfsbereit und zuverlässig.',
                                    communication: 'Kann super erklären und moderiert unsere Teamgespräche.',
                                    bne: 'Hat den Nachhaltigkeits-Check mit uns vorbereitet.'
                                },
                                sessions: {
                                    1: { levels: { creativity: 1, critical: 2, collaboration: 2, communication: 2, bne: 2 }, evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' } },
                                    24: {
                                        levels: { creativity: 3, critical: 4, collaboration: 4, communication: 4, bne: 4 },
                                        evidences: {
                                            creativity: 'Gute Kombination aus Biologie und Technik.',
                                            critical: 'Samira findet sofort Denkfehler in unserer Planung.',
                                            collaboration: 'Sehr hilfsbereit und zuverlässig.',
                                            communication: 'Kann super erklären und moderiert unsere Teamgespräche.',
                                            bne: 'Hat den Nachhaltigkeits-Check mit uns vorbereitet.'
                                        }
                                    }
                                }
                            },
                            coach: {
                                levels: { creativity: 3, critical: 4, collaboration: 4, communication: 4, bne: 4 },
                                evidences: {
                                    creativity: 'Solide Kombination bekannter Systeme.',
                                    critical: 'Sehr strukturierte, datengestützte Argumentation.',
                                    collaboration: 'Verlässliche Teamstütze.',
                                    communication: 'Souveräne Moderation bei der Hospitation.',
                                    bne: 'Reflektiertes Abwägen ökologischer und ökonomischer Faktoren.'
                                },
                                sessions: {
                                    1: { levels: { creativity: 1, critical: 2, collaboration: 2, communication: 2, bne: 2 }, evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' } },
                                    24: {
                                        levels: { creativity: 3, critical: 4, collaboration: 4, communication: 4, bne: 4 },
                                        evidences: {
                                            creativity: 'Solide Kombination bekannter Systeme.',
                                            critical: 'Sehr strukturierte, datengestützte Argumentation.',
                                            collaboration: 'Verlässliche Teamstütze.',
                                            communication: 'Souveräne Moderation bei der Hospitation.',
                                            bne: 'Reflektiertes Abwägen ökologischer und ökonomischer Faktoren.'
                                        }
                                    }
                                }
                            }
                        },
                        methods: JSON.parse(JSON.stringify(DEFAULT_METHODS)),
                        manualGrade: null,
                        gradeRationale: '',
                        coachingNotes: 'Sehr hohe Übereinstimmung zwischen Selbst-, Peer- und Lehrkraftbild. Nächster Schritt: Transfer auf Stufe 4/5 in der Kreativität.',
                        reflections: {
                            daily: 'Pumpenleistung testen und Messwerte protokollieren.',
                            fail: 'Der erste Filter hat sich zugesetzt – wir bauen einen Vorfilter ein.',
                            peer: 'Hospitationsgruppe war begeistert vom sichtbaren Wasserkreislauf.'
                        }
                    }
                ]
            };
        }

        let database = null;
        let pendingDeleteId = null;
        let pendingDeleteTimer = null;
        let authSession = null; // null oder { role: 'self' | 'peer' | 'coach', studentId: string|null, label: string }
        let loginRoleHint = 'self';

        let state = {
            teacherSubView: 'cockpit', // 'cockpit', 'circle', 'phases' oder 'passwords'
            includeBne: false,
            showGrades: false,
            activeTab: 'rubric',
            selectedCompetency: 'creativity',
            focusedCompetency: null, // Hebt den gerade bearbeiteten Sektor im Live-Kompass hervor
            hudSize: 'orb', // 'orb', 'large', 'mini'
            pulseEffect: null, // { color, timestamp } für Sonar-Animation im Live-Kompass
            selectedSession: 1, // Aktuell gewählter Termin (1 bis Gesamttermine)
            perspective: 'self', // 'self' (Selbsteinschätzung), 'peer' (Peer), 'coach' (Lehrkraft)
            levels: { creativity: 2, critical: 2, collaboration: 3, communication: 2, bne: 2 },
            baselineLevels: { creativity: 1, critical: 1, collaboration: 2, communication: 1, bne: 1 },
            evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' },
            methods: JSON.parse(JSON.stringify(DEFAULT_METHODS)),
            manualGrade: null,
            gradeRationale: ''
        };

        function loadDatabaseFromStorage() {
            try {
                const raw = localStorage.getItem(DB_STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && Array.isArray(parsed.students) && parsed.students.length > 0) {
                        database = parsed;
                        if (database.institution === 'I2D – Simmern Institut für Innovationsdidaktik') {
                            database.institution = 'Innovation2Didactics (I2D)';
                        }
                        ensureDatabaseAuthFields();
                        ensureDatabasePhasePlan();
                        ensureDatabaseTopics();
                        return;
                    }
                }
            } catch (e) {
                console.warn('Lokale JSON-Datenbank konnte nicht gelesen werden, lade Beispieldaten.', e);
            }
            database = createInitialDatabase();
            saveDatabaseToStorage();
        }

        function generateDefaultPasswordForName(name, prefix = '') {
            const cleanFirst = (name || 'sus')
                .trim()
                .split(/\s+/)[0]
                .toLowerCase()
                .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
                .replace(/[^a-z0-9]/g, '') || 'sus';
            const num = Math.floor(100 + Math.random() * 900);
            return prefix ? `${prefix}-${cleanFirst}${num}` : `${cleanFirst}${num}`;
        }

        function ensureDatabaseAuthFields() {
            if (!database) return;
            if (database.authMode !== 'demo' && database.authMode !== 'protected') {
                database.authMode = 'demo';
            }
            if (!database.teacherPassword || typeof database.teacherPassword !== 'string') {
                database.teacherPassword = '123456';
            }
            const usedPasswords = new Set([database.teacherPassword.trim()]);
            database.students.forEach((s, idx) => {
                if (!s.personalPassword || !s.personalPassword.trim()) {
                    let candidate = generateDefaultPasswordForName(s.name || `sus${idx + 1}`);
                    while (usedPasswords.has(candidate)) {
                        candidate = generateDefaultPasswordForName(s.name || `sus${idx + 1}`);
                    }
                    s.personalPassword = candidate;
                }
                usedPasswords.add(s.personalPassword.trim());

                if (!s.peerPassword || !s.peerPassword.trim() || usedPasswords.has(s.peerPassword.trim())) {
                    let peerCand = generateDefaultPasswordForName(s.name || `sus${idx + 1}`, 'peer');
                    while (usedPasswords.has(peerCand)) {
                        peerCand = generateDefaultPasswordForName(s.name || `sus${idx + 1}`, 'peer');
                    }
                    s.peerPassword = peerCand;
                }
                usedPasswords.add(s.peerPassword.trim());

                if (typeof s.peerReviewerName !== 'string') {
                    s.peerReviewerName = '';
                }
            });
        }

        function canAccessRole(role) {
            if (!database || database.authMode !== 'protected') return true;
            if (!authSession) return false;
            if (authSession.role === 'coach') return true;
            return authSession.role === role;
        }

        function canAccessStudent(studentId) {
            if (!database || database.authMode !== 'protected') return true;
            if (!authSession) return false;
            if (authSession.role === 'coach') return true;
            return authSession.studentId === studentId;
        }

        function setAuthMode(mode) {
            if (!database) return;
            // Im laufenden Schüler-/Peer-Login darf nicht ohne Abmeldung auf Demo umgeschaltet werden
            if (database.authMode === 'protected' && authSession && authSession.role !== 'coach' && mode === 'demo') {
                showToast('Bitte zuerst abmelden, um den Modus zu wechseln.');
                return;
            }
            // Ohne Lehrkraft-Anmeldung darf der Passwortschutz nicht per Klick auf „Vorführversion“ aufgehoben werden
            if (database.authMode === 'protected' && mode === 'demo' && (!authSession || authSession.role !== 'coach')) {
                showToast('Nur die Lehrkraft kann zur Vorführversion wechseln – bitte mit dem Lehrkraft-Passwort anmelden.');
                return;
            }

            database.authMode = mode === 'protected' ? 'protected' : 'demo';
            if (database.authMode === 'protected') {
                // Wenn bereits als Lehrkraft eingeloggt, bleibt Lehrkraft-Sitzung aktiv; sonst Login-Gate öffnen
                if (!authSession || authSession.role !== 'coach') {
                    authSession = null;
                }
            } else {
                authSession = null;
            }

            saveDatabaseToStorage();
            applyAuthUiRestrictions();

            if (database.authMode === 'demo') {
                const active = getActiveStudentRecord();
                if (active) loadRecordIntoWorkspace(active);
                switchRoleTab(state.perspective);
                showToast('Vorführversion aktiv (freier Zugriff auf alle Rollen & Daten).');
            } else if (!authSession) {
                showToast('Passwortschutz aktiviert – bitte mit Passwort anmelden.');
            } else {
                showToast('Passwortschutz aktiviert (Lehrkraft-Sitzung aktiv).');
            }
        }

        function activateProtectedPortalNow() {
            if (!database) return;
            database.authMode = 'protected';
            authSession = null;
            saveDatabaseToStorage();
            applyAuthUiRestrictions();
            showToast('Portal gesperrt. Schüler:innen & Peers können sich jetzt mit ihrem Passwort anmelden.');
        }

        function selectLoginRoleHint(role) {
            loginRoleHint = role;
            const styles = {
                self: 'p-2.5 rounded-xl border border-orange-400 bg-orange-50 text-left shadow-xs transition',
                peer: 'p-2.5 rounded-xl border border-emerald-400 bg-emerald-50 text-left shadow-xs transition',
                coach: 'p-2.5 rounded-xl border border-indigo-400 bg-indigo-50 text-left shadow-xs transition'
            };
            const inactive = 'p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-left hover:border-slate-300 transition';
            ['self', 'peer', 'coach'].forEach(r => {
                const btn = document.getElementById(`loginHint-${r}`);
                if (btn) btn.className = (r === role) ? styles[r] : inactive;
            });
            const pwInput = document.getElementById('authPasswordInput');
            if (pwInput) {
                const placeholders = {
                    self: 'Persönliches SuS-Passwort eingeben...',
                    peer: 'Peer-Feedback-Passwort eingeben...',
                    coach: 'Lehrkraft-Passwort (z. B. 123456) eingeben...'
                };
                pwInput.placeholder = placeholders[role] || 'Passwort eingeben...';
                pwInput.focus();
            }
        }

        function toggleLoginPasswordVisibility() {
            const input = document.getElementById('authPasswordInput');
            if (!input) return;
            input.type = input.type === 'password' ? 'text' : 'password';
        }

        function attemptPasswordLogin() {
            if (!database) return;
            ensureDatabaseAuthFields();
            const input = document.getElementById('authPasswordInput');
            const errBox = document.getElementById('authLoginError');
            const entered = (input?.value || '').trim();

            if (!entered) {
                if (errBox) {
                    errBox.textContent = 'Bitte ein Passwort eingeben.';
                    errBox.classList.remove('hidden');
                }
                return;
            }

            // 1. Prüfung: Lehrkraft-Passwort (Standard: 123456)
            if (entered === database.teacherPassword) {
                authSession = {
                    role: 'coach',
                    studentId: null,
                    label: 'Lehrkraft (Vollzugriff)'
                };
                if (input) input.value = '';
                if (errBox) errBox.classList.add('hidden');
                applyAuthUiRestrictions();
                switchRoleTab('coach', 'cockpit');
                showToast('Willkommen im Lehrkraft-Portal!');
                return;
            }

            // 2. Prüfung: Persönliches SuS-Passwort
            const matchedSelf = database.students.find(s => (s.personalPassword || '').trim() === entered);
            if (matchedSelf) {
                authSession = {
                    role: 'self',
                    studentId: matchedSelf.id,
                    label: `${matchedSelf.name} (Persönliche Seite)`
                };
                database.activeStudentId = matchedSelf.id;
                saveDatabaseToStorage();
                if (input) input.value = '';
                if (errBox) errBox.classList.add('hidden');
                applyAuthUiRestrictions();
                loadRecordIntoWorkspace(matchedSelf);
                switchRoleTab('self');
                showToast(`Willkommen ${matchedSelf.name}! Deine persönliche Seite ist entsperrt.`);
                return;
            }

            // 3. Prüfung: Peer-Feedback-Passwort
            const matchedPeer = database.students.find(s => (s.peerPassword || '').trim() === entered);
            if (matchedPeer) {
                authSession = {
                    role: 'peer',
                    studentId: matchedPeer.id,
                    label: `Peer-Feedback für ${matchedPeer.name}`
                };
                database.activeStudentId = matchedPeer.id;
                saveDatabaseToStorage();
                if (input) input.value = '';
                if (errBox) errBox.classList.add('hidden');
                applyAuthUiRestrictions();
                loadRecordIntoWorkspace(matchedPeer);
                switchRoleTab('peer');
                showToast(`Peer-Feedback für ${matchedPeer.name} entsperrt.`);
                return;
            }

            // Kein Treffer
            if (errBox) {
                errBox.textContent = 'Passwort nicht erkannt. Bitte prüfe Groß-/Kleinschreibung oder frage deine Lehrkraft.';
                errBox.classList.remove('hidden');
            }
        }

        function logoutAuthSession() {
            authSession = null;
            applyAuthUiRestrictions();
            showToast('Abgemeldet. Bereich ist wieder geschützt.');
        }

        function renderDemoCredentialsHint() {
            const list = document.getElementById('demoCredentialsHintList');
            if (!list || !database) return;
            ensureDatabaseAuthFields();
            const firstTwo = database.students.slice(0, 2);
            list.innerHTML = `
                <div class="flex items-center justify-between">
                    <span><strong>Lehrkraft-Portal:</strong></span>
                    <code class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono font-bold text-indigo-700">${escapeHtml(database.teacherPassword)}</code>
                </div>
                ${firstTwo.map(s => `
                    <div class="flex items-center justify-between">
                        <span><strong>${escapeHtml(s.name)} (SuS):</strong></span>
                        <code class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono font-bold text-orange-700">${escapeHtml(s.personalPassword)}</code>
                    </div>
                    <div class="flex items-center justify-between">
                        <span><strong>Peer-Feedback für ${escapeHtml(s.name)}:</strong></span>
                        <code class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono font-bold text-emerald-700">${escapeHtml(s.peerPassword)}</code>
                    </div>
                `).join('')}
            `;
        }

        function applyAuthUiRestrictions() {
            if (!database) return;
            ensureDatabaseAuthFields();

            const isProtected = database.authMode === 'protected';
            const isLocked = isProtected && !authSession;

            // Header Mode-Buttons aktualisieren
            const modeDemoBtn = document.getElementById('modeBtn-demo');
            const modeProtBtn = document.getElementById('modeBtn-protected');
            const modeGroup = document.getElementById('authModeToggleGroup');
            const sessionBadge = document.getElementById('activeSessionBadge');
            const sessionLabel = document.getElementById('activeSessionLabel');

            if (modeDemoBtn && modeProtBtn) {
                if (!isProtected) {
                    modeDemoBtn.className = 'px-2.5 py-1 rounded-lg font-semibold bg-orange-500 text-white transition';
                    modeProtBtn.className = 'px-2.5 py-1 rounded-lg font-semibold text-slate-300 hover:text-white transition flex items-center gap-1';
                } else {
                    modeDemoBtn.className = 'px-2.5 py-1 rounded-lg font-semibold text-slate-300 hover:text-white transition';
                    modeProtBtn.className = 'px-2.5 py-1 rounded-lg font-semibold bg-indigo-600 text-white transition flex items-center gap-1';
                }
            }

            if (isProtected && authSession) {
                sessionBadge?.classList.remove('hidden');
                if (sessionLabel) sessionLabel.textContent = `🔒 ${authSession.label}`;
                // Wenn SuS oder Peer angemeldet ist, Modus-Schalter ausblenden, damit Schutz nicht umgangen wird
                if (authSession.role !== 'coach') {
                    modeGroup?.classList.add('hidden');
                } else {
                    modeGroup?.classList.remove('hidden');
                }
            } else {
                sessionBadge?.classList.add('hidden');
                modeGroup?.classList.remove('hidden');
            }

            // Login-Overlay vs. Hauptbereich steuern
            const gate = document.getElementById('authGateOverlay');
            const ctxBar = document.getElementById('contextBarSection');
            const mainApp = document.getElementById('mainAppContainer');

            if (isLocked) {
                renderDemoCredentialsHint();
                gate?.classList.remove('hidden');
                ctxBar?.classList.add('hidden');
                mainApp?.classList.add('hidden');
                updateHudVisibility();
                setTimeout(() => document.getElementById('authPasswordInput')?.focus(), 50);
                return;
            } else {
                gate?.classList.add('hidden');
                ctxBar?.classList.remove('hidden');
                mainApp?.classList.remove('hidden');
            }

            // Rollen-Reiter und Verwaltungs-Links je nach Berechtigung einschränken
            const isRestrictedStudentOrPeer = isProtected && authSession && authSession.role !== 'coach';

            ['self', 'peer', 'coach'].forEach(r => {
                const tabBtn = document.getElementById(`roleTab-${r}`);
                if (!tabBtn) return;
                if (isRestrictedStudentOrPeer && authSession.role !== r) {
                    tabBtn.classList.add('hidden');
                } else {
                    tabBtn.classList.remove('hidden');
                }
            });

            // Verwaltungs-Shortcuts in der Kontextleiste nur für Lehrkraft / Vorführversion
            const addStuBtn = document.getElementById('ctxAddStudentBtn');
            const addTopBtn = document.getElementById('ctxAddTopicBtn');
            const planPhBtn = document.getElementById('ctxPlanPhasesBtn');
            const studentSelect = document.getElementById('activeStudentSelect');

            if (isRestrictedStudentOrPeer) {
                addStuBtn?.classList.add('hidden');
                addTopBtn?.classList.add('hidden');
                planPhBtn?.classList.add('hidden');
                if (studentSelect) studentSelect.disabled = true;
            } else {
                addStuBtn?.classList.remove('hidden');
                addTopBtn?.classList.remove('hidden');
                planPhBtn?.classList.remove('hidden');
                if (studentSelect) studentSelect.disabled = false;
            }

            updateDbUiBadges();
            updateHudVisibility();
        }

        function saveDatabaseToStorage() {
            if (!database) return;
            database.lastUpdated = new Date().toISOString();
            try {
                localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(database));
            } catch (e) {
                console.warn('Speichern im localStorage fehlgeschlagen:', e);
            }
            refreshJsonPreviewIfOpen();
        }

        function ensureDatabasePhasePlan() {
            if (!database) return;
            if (!Array.isArray(database.phasePlan) || database.phasePlan.length === 0) {
                database.phasePlan = JSON.parse(JSON.stringify(DEFAULT_PHASE_PLAN));
            }
            if (!database.totalSessions || database.totalSessions < 1) {
                const sum = database.phasePlan.reduce((acc, p) => acc + (parseInt(p.sessions, 10) || 0), 0);
                database.totalSessions = Math.max(1, sum || 36);
            }
        }

        function ensureDatabaseTopics() {
            if (!database) return;
            if (!Array.isArray(database.topics)) {
                database.topics = [];
            }
            database.students.forEach(s => {
                if (s.projectTitle && !database.topics.includes(s.projectTitle)) {
                    database.topics.push(s.projectTitle);
                }
            });
            if (database.topics.length === 0) {
                database.topics.push('I2D Projektvorhaben');
            }
        }

        function getTotalSessionsCount() {
            if (!database) return 36;
            ensureDatabasePhasePlan();
            const sumPhases = database.phasePlan.reduce((acc, p) => acc + (parseInt(p.sessions, 10) || 0), 0);
            return Math.max(1, sumPhases || parseInt(database.totalSessions, 10) || 36);
        }

        function computePhaseRanges() {
            ensureDatabasePhasePlan();
            let cursor = 1;
            return database.phasePlan.map((phase, idx) => {
                const count = Math.max(0, parseInt(phase.sessions, 10) || 0);
                const startSession = cursor;
                const endSession = count > 0 ? cursor + count - 1 : cursor - 1;
                if (count > 0) cursor += count;
                const rangeLabel = count === 0
                    ? '0 Termine'
                    : (startSession === endSession ? `Termin ${startSession}` : `Termin ${startSession}–${endSession}`);
                return {
                    ...phase,
                    sessions: count,
                    color: PHASE_COLORS[idx % PHASE_COLORS.length],
                    startSession,
                    endSession,
                    rangeLabel
                };
            });
        }

        function getSessionPhaseInfo(sessionNum) {
            const ranges = computePhaseRanges();
            const found = ranges.find(p => p.sessions > 0 && sessionNum >= p.startSession && sessionNum <= p.endSession);
            return found || ranges.find(p => p.sessions > 0) || ranges[0];
        }

        function renderPhaseDropdown() {
            const select = document.getElementById('projectPhase');
            if (!select || !database) return;
            const currentVal = select.value;
            const ranges = computePhaseRanges();
            select.innerHTML = ranges.map(p => `
                <option value="${escapeHtml(p.id)}">${escapeHtml(p.title)} (${escapeHtml(p.rangeLabel)})</option>
            `).join('');
            if (currentVal && ranges.some(p => p.id === currentVal)) {
                select.value = currentVal;
            }
        }

        function renderTopicDropdown() {
            if (!database) return;
            ensureDatabaseTopics();
            const mainSelect = document.getElementById('projectTitleSelect');
            const newStuSelect = document.getElementById('newStudentProject');
            const optionsHtml = database.topics.map(t => `
                <option value="${escapeHtml(t)}">${escapeHtml(t)}</option>
            `).join('');

            if (mainSelect) {
                const prev = mainSelect.value;
                mainSelect.innerHTML = optionsHtml;
                if (prev && database.topics.includes(prev)) mainSelect.value = prev;
            }
            if (newStuSelect) {
                const prevNew = newStuSelect.value;
                newStuSelect.innerHTML = optionsHtml;
                if (prevNew && database.topics.includes(prevNew)) newStuSelect.value = prevNew;
            }
        }

        function renderTopicsManagerList() {
            const list = document.getElementById('topicsManagerList');
            if (!list || !database) return;
            ensureDatabaseTopics();
            list.innerHTML = database.topics.map((t, idx) => `
                <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <span class="font-medium text-slate-800 truncate" title="${escapeHtml(t)}">${escapeHtml(t)}</span>
                    ${database.topics.length > 1 ? `
                        <button onclick="deleteProjectTopic(${idx})" title="Thema entfernen" class="text-slate-400 hover:text-rose-600 font-bold px-1 shrink-0">✕</button>
                    ` : ''}
                </div>
            `).join('');
        }

        function openTopicManager() {
            switchRoleTab('coach', 'cockpit');
            setTimeout(() => document.getElementById('newTopicTitleInput')?.focus(), 60);
        }

        function selectProjectTopic(topicTitle) {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            rec.projectTitle = topicTitle;
            saveDatabaseToStorage();
            if (state.perspective === 'coach' && state.teacherSubView === 'cockpit') {
                renderCockpitView();
            }
        }

        function createNewProjectTopic() {
            const input = document.getElementById('newTopicTitleInput');
            if (!input || !database) return;
            const title = input.value.trim();
            if (!title) {
                showToast('Bitte einen Projekttitel eingeben.');
                return;
            }
            ensureDatabaseTopics();
            if (!database.topics.includes(title)) {
                database.topics.push(title);
            }
            const rec = getActiveStudentRecord();
            if (rec) rec.projectTitle = title;
            input.value = '';
            saveDatabaseToStorage();
            renderTopicDropdown();
            const mainSelect = document.getElementById('projectTitleSelect');
            if (mainSelect) mainSelect.value = title;
            renderTopicsManagerList();
            renderCockpitView();
            showToast(`Projektthema „${title}“ angelegt.`);
        }

        function deleteProjectTopic(idx) {
            if (!database || database.topics.length <= 1) return;
            const removed = database.topics.splice(idx, 1)[0];
            saveDatabaseToStorage();
            renderTopicDropdown();
            renderTopicsManagerList();
            showToast(`Thema „${removed}“ entfernt.`);
        }

        function getActiveStudentRecord() {
            if (!database || !Array.isArray(database.students) || database.students.length === 0) return null;
            if (database.authMode === 'protected' && authSession && authSession.role !== 'coach' && authSession.studentId) {
                return database.students.find(s => s.id === authSession.studentId) || database.students[0];
            }
            return database.students.find(s => s.id === database.activeStudentId) || database.students[0];
        }

        function ensureStudentSessionStructures(rec) {
            if (!rec) return;
            if (!rec.baselineLevels) {
                rec.baselineLevels = { creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 };
            }
            if (!rec.selfCompletedSessions || typeof rec.selfCompletedSessions !== 'object') {
                rec.selfCompletedSessions = {};
            }
            if (!rec.selfReflectionOnExternal || typeof rec.selfReflectionOnExternal !== 'object') {
                rec.selfReflectionOnExternal = {};
            }
            if (!rec.assessments) rec.assessments = {};
            ['self', 'peer', 'coach'].forEach(p => {
                if (!rec.assessments[p]) {
                    rec.assessments[p] = createEmptyPerspectiveData(rec.baselineLevels);
                }
                if (!rec.assessments[p].levels) {
                    rec.assessments[p].levels = { ...rec.baselineLevels };
                }
                if (!rec.assessments[p].evidences) {
                    rec.assessments[p].evidences = { creativity: '', critical: '', collaboration: '', communication: '', bne: '' };
                }
                if (!rec.assessments[p].sessions || typeof rec.assessments[p].sessions !== 'object') {
                    rec.assessments[p].sessions = {};
                }
                if (!rec.assessments[p].sessions[1]) {
                    rec.assessments[p].sessions[1] = {
                        levels: { ...rec.baselineLevels },
                        evidences: { creativity: '', critical: '', collaboration: '', communication: '', bne: '' }
                    };
                }
            });
        }

        function getEffectiveSessionData(rec, perspective, sessionNum) {
            ensureStudentSessionStructures(rec);
            const sessionsMap = rec.assessments?.[perspective]?.sessions || {};
            const isRecorded = Boolean(sessionsMap[sessionNum]);

            let effectiveLevels = {
                ...(sessionsMap[1]?.levels || rec.baselineLevels || { creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 })
            };
            let effectiveEvidences = {
                ...(sessionsMap[1]?.evidences || { creativity: '', critical: '', collaboration: '', communication: '', bne: '' })
            };
            let inheritedFrom = 1;

            for (let t = 1; t <= sessionNum; t++) {
                if (sessionsMap[t]) {
                    effectiveLevels = { ...effectiveLevels, ...(sessionsMap[t].levels || {}) };
                    effectiveEvidences = { ...effectiveEvidences, ...(sessionsMap[t].evidences || {}) };
                    inheritedFrom = t;
                }
            }

            return {
                levels: effectiveLevels,
                evidences: effectiveEvidences,
                isRecorded,
                inheritedFrom
            };
        }

        function loadRecordIntoWorkspace(rec) {
            if (!rec) return;
            ensureStudentSessionStructures(rec);
            ensureDatabaseTopics();

            if (rec.projectTitle && !database.topics.includes(rec.projectTitle)) {
                database.topics.push(rec.projectTitle);
            }

            database.activeStudentId = rec.id;
            renderTopicDropdown();
            renderPhaseDropdown();
            updateDbUiBadges();

            const studentSelect = document.getElementById('activeStudentSelect');
            if (studentSelect) studentSelect.value = rec.id;

            const topicSelect = document.getElementById('projectTitleSelect');
            if (topicSelect && rec.projectTitle) topicSelect.value = rec.projectTitle;

            const phaseSelect = document.getElementById('projectPhase');
            if (phaseSelect && rec.projectPhase) phaseSelect.value = rec.projectPhase;

            state.includeBne = Boolean(rec.includeBne);
            const bneCheckbox = document.getElementById('toggleBne');
            if (bneCheckbox) bneCheckbox.checked = state.includeBne;

            state.showGrades = Boolean(rec.showGrades);
            const gradesCheckbox = document.getElementById('toggleGrades');
            if (gradesCheckbox) gradesCheckbox.checked = state.showGrades;

            const lockedNotice = document.getElementById('gradeLockedNotice');
            const gradeContent = document.getElementById('gradeTranslationContent');
            const gradeBadge = document.getElementById('gradeTabLockBadge');
            if (lockedNotice && gradeContent && gradeBadge) {
                if (state.showGrades) {
                    lockedNotice.classList.add('hidden');
                    gradeContent.classList.remove('hidden');
                    gradeBadge.textContent = 'Aktiv im Kreis';
                    gradeBadge.className = 'text-[10px] px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 font-semibold';
                } else {
                    lockedNotice.classList.remove('hidden');
                    gradeContent.classList.add('hidden');
                    gradeBadge.textContent = 'Optional';
                    gradeBadge.className = 'text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600';
                }
            }

            const maxSessions = getTotalSessionsCount();
            state.selectedSession = Math.max(1, Math.min(maxSessions, parseInt(rec.activeSession, 10) || 1));

            const startSessionLevels = rec.assessments?.[state.perspective]?.sessions?.[1]?.levels;
            state.baselineLevels = {
                ...(startSessionLevels || rec.baselineLevels || { creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 })
            };

            const effective = getEffectiveSessionData(rec, state.perspective, state.selectedSession);
            state.levels = { ...effective.levels };
            state.evidences = { ...effective.evidences };
            state.methods = Array.isArray(rec.methods)
                ? JSON.parse(JSON.stringify(rec.methods))
                : JSON.parse(JSON.stringify(DEFAULT_METHODS));
            state.manualGrade = rec.manualGrade !== undefined ? rec.manualGrade : null;
            state.gradeRationale = rec.gradeRationale || '';

            const dailyEl = document.getElementById('dailyNote');
            const failEl = document.getElementById('failNote');
            const peerEl = document.getElementById('peerNote');
            if (dailyEl) dailyEl.value = rec.reflections?.daily || '';
            if (failEl) failEl.value = rec.reflections?.fail || '';
            if (peerEl) peerEl.value = rec.reflections?.peer || '';

            const manualGradeSelect = document.getElementById('manualGradeSelect');
            if (manualGradeSelect) {
                manualGradeSelect.value = state.manualGrade === null ? 'auto' : String(state.manualGrade);
            }
            const rationaleEl = document.getElementById('gradeRationaleText');
            if (rationaleEl) rationaleEl.value = state.gradeRationale;

            renderAll();
        }

        function persistWorkspaceToActiveRecord(recordCurrentSession = false) {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);

            const topicSelect = document.getElementById('projectTitleSelect');
            if (topicSelect && topicSelect.value) rec.projectTitle = topicSelect.value;

            const phaseSelect = document.getElementById('projectPhase');
            if (phaseSelect && phaseSelect.value) rec.projectPhase = phaseSelect.value;

            rec.activeSession = state.selectedSession;
            rec.includeBne = state.includeBne;
            rec.showGrades = state.showGrades;
            rec.manualGrade = state.manualGrade;

            const rationaleEl = document.getElementById('gradeRationaleText');
            if (rationaleEl) {
                state.gradeRationale = rationaleEl.value;
                rec.gradeRationale = rationaleEl.value;
            }

            rec.methods = JSON.parse(JSON.stringify(state.methods));

            if (!rec.reflections) rec.reflections = { daily: '', fail: '', peer: '' };
            const dailyEl = document.getElementById('dailyNote');
            const failEl = document.getElementById('failNote');
            const peerEl = document.getElementById('peerNote');
            if (dailyEl) rec.reflections.daily = dailyEl.value;
            if (failEl) rec.reflections.fail = failEl.value;
            if (peerEl) rec.reflections.peer = peerEl.value;

            const perspData = rec.assessments[state.perspective];
            perspData.levels = { ...state.levels };
            perspData.evidences = { ...state.evidences };

            if (recordCurrentSession || perspData.sessions[state.selectedSession]) {
                perspData.sessions[state.selectedSession] = {
                    levels: { ...state.levels },
                    evidences: { ...state.evidences }
                };
            }

            if (state.selectedSession === 1) {
                rec.baselineLevels = { ...state.levels };
                perspData.sessions[1] = {
                    levels: { ...state.levels },
                    evidences: { ...state.evidences }
                };
            }

            saveDatabaseToStorage();
        }

        function isSelfAssessmentCompleted(rec, sessionNum) {
            if (!rec) return false;
            ensureStudentSessionStructures(rec);
            return Boolean(rec.selfCompletedSessions[sessionNum]);
        }

        function hasSelfSessionActivity(rec, sessionNum) {
            if (!rec) return false;
            ensureStudentSessionStructures(rec);
            return Boolean(rec.assessments?.self?.sessions?.[sessionNum]);
        }

        function completeSelfAssessmentForSession() {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);
            persistWorkspaceToActiveRecord(true);
            rec.selfCompletedSessions[state.selectedSession] = true;
            saveDatabaseToStorage();
            triggerCompassPulse('#4D888E', `T${state.selectedSession} · Äußeres Feedback frei!`);
            renderAll();
            showToast(`Inneres Feedback für Termin ${state.selectedSession} abgeschlossen – Peer- & Lehrkraft-Einschätzung sind jetzt sichtbar!`);
        }

        function reopenSelfAssessmentForSession() {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);
            delete rec.selfCompletedSessions[state.selectedSession];
            saveDatabaseToStorage();
            renderAll();
            showToast(`Äußeres Feedback für Termin ${state.selectedSession} wieder verdeckt.`);
        }

        function updateSelfExternalReflection(text) {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);
            rec.selfReflectionOnExternal[state.selectedSession] = text;
            saveDatabaseToStorage();
        }

        function updateHudSummaryIndicators() {
            const keys = getActiveCompKeys();
            const sum = keys.reduce((acc, k) => acc + (state.levels[k] || 1), 0);
            const avg = (sum / keys.length).toFixed(1);

            const miniSummary = document.getElementById('hudMiniSummary');
            if (miniSummary) {
                miniSummary.textContent = `Ø Stufe ${avg} · Live-Vorschau`;
            }

            const layerHint = document.getElementById('activeLayerHint');
            if (layerHint) {
                layerHint.textContent = `Termin ${state.selectedSession} / ${getTotalSessionsCount()}`;
            }

            const rec = getActiveStudentRecord();
            const headerTitle = document.getElementById('hudHeaderTitle');
            if (headerTitle) {
                headerTitle.textContent = rec ? `I2D Kompass · ${rec.name}` : 'I2D Live-Kompass';
            }
        }

        // Hilfsfunktion: Aktive Kompetenz-Keys abrufen
        function getActiveCompKeys() {
            const keys = ['creativity', 'critical', 'collaboration', 'communication'];
            if (state.includeBne) keys.push('bne');
            return keys;
        }

        // Hilfsfunktion: Polarkoordinaten -> Kartesische Koordinaten
        function polarToCartesian(cx, cy, radius, angleInDegrees) {
            const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
            return {
                x: cx + (radius * Math.cos(angleInRadians)),
                y: cy + (radius * Math.sin(angleInRadians))
            };
        }

        // Hilfsfunktion: SVG Kreisring-Segment (Donut-Wedge) Pfad erzeugen
        function describeAnnularWedge(cx, cy, innerRadius, outerRadius, startAngle, endAngle) {
            const startOuter = polarToCartesian(cx, cy, outerRadius, endAngle);
            const endOuter = polarToCartesian(cx, cy, outerRadius, startAngle);
            const startInner = polarToCartesian(cx, cy, innerRadius, endAngle);
            const endInner = polarToCartesian(cx, cy, innerRadius, startAngle);
            const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

            return [
                "M", startOuter.x, startOuter.y,
                "A", outerRadius, outerRadius, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
                "L", endInner.x, endInner.y,
                "A", innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y,
                "Z"
            ].join(" ");
        }

        // Hilfsfunktion: Einfacher Kreisbogen für TextPath
        function describeArcLine(cx, cy, radius, startAngle, endAngle, reverse = false) {
            if (!reverse) {
                const start = polarToCartesian(cx, cy, radius, startAngle);
                const end = polarToCartesian(cx, cy, radius, endAngle);
                const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
                return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
            } else {
                const start = polarToCartesian(cx, cy, radius, endAngle);
                const end = polarToCartesian(cx, cy, radius, startAngle);
                const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
                return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
            }
        }

        /**
         * HAUPT-RENDERING DES INTERAKTIVEN SVG-KREIS-FADENKREUZES
         * Enthält:
         * 1. Innere 5 Ringe pro Kompetenzsektor (Stufe 1-5)
         * 2. Optionalen Noten-Sektor (6 Ringe: Note 6 innen -> Note 1 außen) direkt im Kreis
         * 3. Äußeren Methoden-Ring mit anklickbaren Methodensegmenten pro Kompetenz
         */
        function renderRadarSvg() {
            const svg = document.getElementById('radarSvg');
            const cx = 350;
            const cy = 270;
            const innerCoreR = 36;
            const maxCompR = 178; // 5 Stufen à ~28.4px
            const stepWidth = (maxCompR - innerCoreR) / 5;

            // Äußerer Methoden-Ring direkt um die Kompetenzsektoren
            const methodInnerR = maxCompR + 7;
            const methodOuterR = maxCompR + 31;
            const titleArcR = methodOuterR + 17;

            const compKeys = getActiveCompKeys();
            // Alle Sektoren im Kreis (Kompetenzen + optional Noten-Sektor 1-6)
            const sectorList = compKeys.map(k => ({ type: 'comp', key: k }));
            if (state.showGrades) {
                sectorList.push({ type: 'grade', key: 'grades' });
            }

            const numSectors = sectorList.length;
            const sectorAngle = 360 / numSectors;
            const gapAngle = 2.4;

            let html = `<defs id="radarDefs">`;
            sectorList.forEach((sec, idx) => {
                const startA = idx * sectorAngle + gapAngle / 2;
                const endA = (idx + 1) * sectorAngle - gapAngle / 2;
                const midA = (startA + endA) / 2;
                const isBottomHalf = midA > 95 && midA < 265;
                html += `<path id="titlePath_${sec.key}" d="${describeArcLine(cx, cy, titleArcR, startA + 3, endA - 3, isBottomHalf)}" />`;
            });
            html += `</defs>`;

            // Hintergrund-Hilfskreis
            html += `<circle cx="${cx}" cy="${cy}" r="${methodOuterR + 4}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />`;

            // Optionaler Sonar-Impuls bei Live-Änderung
            if (state.pulseEffect && (Date.now() - state.pulseEffect.timestamp < 900)) {
                html += `<circle cx="${cx}" cy="${cy}" r="${maxCompR * 0.72}" fill="none" stroke="${state.pulseEffect.color}" stroke-width="6" class="sonar-ring" pointer-events="none" />`;
            }

            const gradeData = calculateSuggestedGrade();
            const activeGrade = state.manualGrade !== null ? state.manualGrade : gradeData.suggested;
            const hasHoverFocus = Boolean(state.focusedCompetency);

            const activeRec = getActiveStudentRecord();
            const showExternalInHud = state.perspective === 'self' && activeRec && isSelfAssessmentCompleted(activeRec, state.selectedSession);
            const peerEffData = showExternalInHud ? getEffectiveSessionData(activeRec, 'peer', state.selectedSession) : null;
            const coachEffData = showExternalInHud ? getEffectiveSessionData(activeRec, 'coach', state.selectedSession) : null;
            const extLegend = document.getElementById('hudExternalLegend');
            if (extLegend) {
                if (showExternalInHud) extLegend.classList.remove('hidden');
                else extLegend.classList.add('hidden');
            }

            sectorList.forEach((sec, idx) => {
                const startA = idx * sectorAngle + gapAngle / 2;
                const endA = (idx + 1) * sectorAngle - gapAngle / 2;
                const midA = (startA + endA) / 2;

                if (sec.type === 'comp') {
                    const comp = COMPETENCIES[sec.key];
                    const currentLvl = state.levels[sec.key];
                    const baseLvl = state.baselineLevels[sec.key];
                    const isFocusedComp = state.focusedCompetency === sec.key;
                    const sectorDimMultiplier = (hasHoverFocus && !isFocusedComp) ? 0.55 : 1;

                    // 1. Konzentrische Stufen-Ringe (1 bis 5)
                    for (let step = 1; step <= 5; step++) {
                        const rIn = innerCoreR + (step - 1) * stepWidth;
                        const rOut = innerCoreR + step * stepWidth;
                        const isFilled = step <= currentLvl;

                        const fillColor = isFilled ? comp.color : '#ffffff';
                        const baseOpacity = isFilled ? (0.26 + step * 0.14) : 0.94;
                        const fillOpacity = (baseOpacity * sectorDimMultiplier).toFixed(2);
                        const strokeColor = isFocusedComp ? comp.color : '#cbd5e1';
                        const strokeWidth = isFocusedComp ? 1.8 : 1;

                        const pathD = describeAnnularWedge(cx, cy, rIn, rOut, startA, endA);
                        html += `
                            <path d="${pathD}"
                                  fill="${fillColor}"
                                  fill-opacity="${fillOpacity}"
                                  stroke="${strokeColor}"
                                  stroke-width="${strokeWidth}">
                            </path>
                        `;

                        // Stufenzahl 1-5 entlang der Sektorachse
                        const labelPos = polarToCartesian(cx, cy, (rIn + rOut) / 2, midA);
                        html += `
                            <text x="${labelPos.x}" y="${labelPos.y}"
                                  text-anchor="middle" dominant-baseline="central"
                                  font-size="10" font-weight="${isFilled ? '700' : '500'}"
                                  fill="${isFilled && step >= 4 ? '#ffffff' : '#334155'}"
                                  pointer-events="none">
                                ${step}
                            </text>
                        `;
                    }

                    // 2. Kick-Off Startlinie (gestrichelter Vergleichsbogen)
                    if (baseLvl >= 1 && baseLvl <= 5) {
                        const baseR = innerCoreR + baseLvl * stepWidth;
                        const arcStart = polarToCartesian(cx, cy, baseR, startA + 1.5);
                        const arcEnd = polarToCartesian(cx, cy, baseR, endA - 1.5);
                        const largeArc = (endA - startA - 3) <= 180 ? "0" : "1";
                        html += `
                            <path d="M ${arcStart.x} ${arcStart.y} A ${baseR} ${baseR} 0 ${largeArc} 1 ${arcEnd.x} ${arcEnd.y}"
                                  fill="none" stroke="#1e293b" stroke-width="2" stroke-dasharray="4,3"
                                  pointer-events="none" />
                        `;
                    }

                    // 2b. Äußeres Feedback (Peer & Lehrkraft) im Kompass, sobald Selbstbewertung abgeschlossen
                    if (showExternalInHud && peerEffData && coachEffData) {
                        const peerLvl = peerEffData.levels[sec.key] || 1;
                        const coachLvl = coachEffData.levels[sec.key] || 1;

                        const peerR = innerCoreR + (peerLvl - 0.5) * stepWidth;
                        const pPos = polarToCartesian(cx, cy, peerR, midA - 7);
                        html += `
                            <circle cx="${pPos.x}" cy="${pPos.y}" r="4.5" fill="#4D888E" stroke="#ffffff" stroke-width="1.3" pointer-events="none" />
                        `;

                        const coachR = innerCoreR + (coachLvl - 0.5) * stepWidth;
                        const cPos = polarToCartesian(cx, cy, coachR, midA + 7);
                        html += `
                            <circle cx="${cPos.x}" cy="${cPos.y}" r="4.5" fill="#245A89" stroke="#ffffff" stroke-width="1.3" pointer-events="none" />
                        `;
                    }

                    // 3. Äußerer Methoden-Ring für diese Kompetenz
                    const compMethods = state.methods.filter(m => m.comp === sec.key);
                    if (compMethods.length > 0) {
                        const mGap = 1.2;
                        const usableSpan = (endA - startA) - mGap * (compMethods.length - 1);
                        const mSpan = usableSpan / compMethods.length;

                        compMethods.forEach((m, mIdx) => {
                            const mStart = startA + mIdx * (mSpan + mGap);
                            const mEnd = mStart + mSpan;
                            const mMid = (mStart + mEnd) / 2;

                            let mFill = '#f1f5f9';
                            let mStroke = '#cbd5e1';
                            let mTextCol = '#475569';
                            let statusSymbol = '○';
                            let statusLabel = 'Offen';

                            if (m.status === 1) {
                                mFill = comp.lightBg;
                                mStroke = comp.color;
                                mTextCol = comp.textCol;
                                statusSymbol = '✓';
                                statusLabel = 'Erprobt';
                            } else if (m.status === 2) {
                                mFill = comp.color;
                                mStroke = comp.color;
                                mTextCol = '#ffffff';
                                statusSymbol = '★';
                                statusLabel = 'Sicher angewendet';
                            }

                            const mPath = describeAnnularWedge(cx, cy, methodInnerR, methodOuterR, mStart, mEnd);
                            html += `
                                <path d="${mPath}"
                                      fill="${mFill}"
                                      stroke="${mStroke}"
                                      stroke-width="1.2">
                                </path>
                            `;

                            // Kurzer Methodenname & Status im Außenring
                            const textR = (methodInnerR + methodOuterR) / 2;
                            const tPos = polarToCartesian(cx, cy, textR, mMid);
                            let rot = mMid;
                            if (mMid > 90 && mMid < 270) {
                                rot = mMid + 180;
                            }
                            const shortName = m.short || m.name.slice(0, 10);
                            html += `
                                <text x="${tPos.x}" y="${tPos.y}"
                                      transform="rotate(${rot}, ${tPos.x}, ${tPos.y})"
                                      text-anchor="middle" dominant-baseline="central"
                                      font-size="7.2" font-weight="600"
                                      fill="${mTextCol}" pointer-events="none">
                                    ${statusSymbol} ${escapeHtml(shortName)}
                                </text>
                            `;
                        });
                    }

                    // 4. Gebogener Sektor-Titel außen am Kreis
                    html += `
                        <text font-size="11.5" font-weight="700" fill="${isFocusedComp ? comp.color : '#1e293b'}" opacity="${sectorDimMultiplier}">
                            <textPath href="#titlePath_${sec.key}" startOffset="50%" text-anchor="middle">
                                ${comp.title.toUpperCase()}
                            </textPath>
                        </text>
                    `;

                } else if (sec.type === 'grade') {
                    // NOTEN-SEKTOR (1–6) DIREKT IM KREIS (Reine Anzeige)
                    const gradeStepW = (maxCompR - innerCoreR) / 6;

                    for (let ringIdx = 0; ringIdx < 6; ringIdx++) {
                        const gradeNum = 6 - ringIdx; // innen = 6, außen = 1
                        const rIn = innerCoreR + ringIdx * gradeStepW;
                        const rOut = innerCoreR + (ringIdx + 1) * gradeStepW;

                        const isCovered = gradeNum >= activeGrade;
                        const isExactSelected = gradeNum === activeGrade;

                        const fillCol = isCovered ? '#245A89' : '#eef4fa';
                        const fillOp = isExactSelected ? 0.92 : (isCovered ? 0.35 + ringIdx * 0.08 : 0.85);
                        const strokeCol = isExactSelected ? '#1c405f' : '#b6cde4';

                        const gPath = describeAnnularWedge(cx, cy, rIn, rOut, startA, endA);
                        html += `
                            <path d="${gPath}"
                                  fill="${fillCol}"
                                  fill-opacity="${fillOp}"
                                  stroke="${strokeCol}"
                                  stroke-width="${isExactSelected ? 2 : 1}">
                            </path>
                        `;

                        const gPos = polarToCartesian(cx, cy, (rIn + rOut) / 2, midA);
                        html += `
                            <text x="${gPos.x}" y="${gPos.y}"
                                  text-anchor="middle" dominant-baseline="central"
                                  font-size="9.5" font-weight="${isExactSelected ? '800' : '600'}"
                                  fill="${isExactSelected || (isCovered && ringIdx >= 3) ? '#ffffff' : '#1c405f'}"
                                  pointer-events="none">
                                ${gradeNum}
                            </text>
                        `;
                    }

                    // Gestrichelter System-Vorschlag im Noten-Sektor
                    const suggestedRingIdx = 6 - gradeData.suggested;
                    const sugR = innerCoreR + (suggestedRingIdx + 1) * gradeStepW;
                    const sStart = polarToCartesian(cx, cy, sugR, startA + 1.5);
                    const sEnd = polarToCartesian(cx, cy, sugR, endA - 1.5);
                    const largeArcG = (endA - startA - 3) <= 180 ? "0" : "1";
                    html += `
                        <path d="M ${sStart.x} ${sStart.y} A ${sugR} ${sugR} 0 ${largeArcG} 1 ${sEnd.x} ${sEnd.y}"
                              fill="none" stroke="#0f2133" stroke-width="2" stroke-dasharray="3,2"
                              pointer-events="none" />
                    `;

                    // Äußeres Info-Band im Noten-Sektor: Aktuelle Note
                    const badgePath = describeAnnularWedge(cx, cy, methodInnerR, methodOuterR, startA, endA);
                    html += `
                        <path d="${badgePath}" fill="#1c405f" stroke="#1c405f" stroke-width="1"></path>
                    `;
                    const bPos = polarToCartesian(cx, cy, (methodInnerR + methodOuterR) / 2, midA);
                    let bRot = midA;
                    if (midA > 90 && midA < 270) bRot = midA + 180;
                    html += `
                        <text x="${bPos.x}" y="${bPos.y}"
                              transform="rotate(${bRot}, ${bPos.x}, ${bPos.y})"
                              text-anchor="middle" dominant-baseline="central"
                              font-size="8.5" font-weight="700" fill="#ffffff" pointer-events="none">
                            NOTE: ${activeGrade} ${state.manualGrade === null ? '(AUTO)' : '(FIX)'}
                        </text>
                    `;

                    // Gebogener Titel außen für Noten
                    html += `
                        <text font-size="11.5" font-weight="700" fill="#1c405f">
                            <textPath href="#titlePath_grades" startOffset="50%" text-anchor="middle">
                                NOTEN (1–6)
                            </textPath>
                        </text>
                    `;
                }
            });

            // Fadenkreuz-Achsenlinien durch das Zentrum
            for (let i = 0; i < numSectors; i++) {
                const lineEnd = polarToCartesian(cx, cy, methodOuterR + 2, i * sectorAngle);
                html += `<line x1="${cx}" y1="${cy}" x2="${lineEnd.x}" y2="${lineEnd.y}" stroke="#64748b" stroke-width="1.3" pointer-events="none" />`;
            }

            // Zentrumskreis: I2D 4K-Kern
            html += `
                <circle cx="${cx}" cy="${cy}" r="${innerCoreR}" fill="#0f172a" stroke="#ffffff" stroke-width="3" pointer-events="none" />
                <text x="${cx}" y="${cy - 4}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="#ffffff" pointer-events="none" style="font-family: Inter, 'Segoe UI', system-ui, sans-serif;">I2D</text>
                <text x="${cx}" y="${cy + 10}" text-anchor="middle" dominant-baseline="central" font-size="8.5" font-weight="600" fill="#fdba74" pointer-events="none">4K-KOMPASS</text>
            `;

            svg.innerHTML = html;
            updateHudSummaryIndicators();
        }

        function selectCompetency(compKey) {
            state.selectedCompetency = compKey;
            renderAll();
        }

        function focusCompetencyInHud(compKey) {
            if (state.focusedCompetency === compKey) return;
            state.focusedCompetency = compKey;
            const comp = COMPETENCIES[compKey];
            const focusLbl = document.getElementById('hudFocusLabel');
            if (comp && focusLbl) {
                const lvl = state.levels[compKey];
                focusLbl.textContent = `${comp.title} · Stufe ${lvl} (${comp.levels[lvl - 1].short})`;
                focusLbl.style.color = comp.textCol;
            }
            renderRadarSvg();
        }

        function triggerCompassPulse(color, pillText) {
            state.pulseEffect = { color: color || '#FC6933', timestamp: Date.now() };
            const pill = document.getElementById('hudDeltaPill');
            if (pill && pillText) {
                pill.textContent = pillText;
                pill.style.backgroundColor = color || '#FC6933';
                pill.style.color = '#ffffff';
                clearTimeout(window._hudPillTimer);
                window._hudPillTimer = setTimeout(() => {
                    pill.textContent = 'Reine Anzeige';
                    pill.style.backgroundColor = '';
                    pill.style.color = '';
                }, 2200);
            }
        }

        function updateDbUiBadges() {
            if (!database) return;
            const badge = document.getElementById('dbStudentCountBadge');
            if (badge) {
                badge.textContent = database.students.length;
            }
            const select = document.getElementById('activeStudentSelect');
            if (select) {
                const visibleStudents = (database.authMode === 'protected' && authSession && authSession.role !== 'coach')
                    ? database.students.filter(s => s.id === authSession.studentId)
                    : database.students;

                select.innerHTML = visibleStudents.map(s => `
                    <option value="${escapeHtml(s.id)}">
                        ${escapeHtml(s.name)} (${escapeHtml(s.team || 'Ohne Team')})
                    </option>
                `).join('');
                if (database.activeStudentId) {
                    select.value = database.activeStudentId;
                }
            }
        }

        function setHudSize(size) {
            state.hudSize = size;
            const hud = document.getElementById('liveCompassHud');
            const backdrop = document.getElementById('hudBackdrop');
            const miniPill = document.getElementById('hudMiniPill');
            const expandedBody = document.getElementById('hudExpandedBody');
            const dragHandle = document.getElementById('hudDragHandle');
            const headerLabel = document.getElementById('headerHudLabel');

            const btnOrb = document.getElementById('hudBtnOrb');
            const btnLarge = document.getElementById('hudBtnLarge');
            const btnMini = document.getElementById('hudBtnMini');

            if (!hud) return;

            const activeBtnClass = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-orange-500 text-white transition';
            const inactiveBtnClass = 'px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-300 hover:bg-slate-800 transition';

            if (btnOrb) btnOrb.className = size === 'orb' ? activeBtnClass : inactiveBtnClass;
            if (btnLarge) btnLarge.className = size === 'large' ? activeBtnClass : inactiveBtnClass;
            if (btnMini) btnMini.className = size === 'mini' ? activeBtnClass : inactiveBtnClass;

            if (size === 'large') {
                hud.classList.add('hud-large');
                backdrop?.classList.remove('hidden');
                miniPill?.classList.add('hidden');
                expandedBody?.classList.remove('hidden');
                dragHandle?.classList.remove('hidden');
                if (headerLabel) headerLabel.textContent = 'Kompass: Groß';
            } else if (size === 'mini') {
                hud.classList.remove('hud-large');
                backdrop?.classList.add('hidden');
                miniPill?.classList.remove('hidden');
                expandedBody?.classList.add('hidden');
                dragHandle?.classList.add('hidden');
                hud.style.width = '240px';
                if (headerLabel) headerLabel.textContent = 'Kompass: Mini';
                clampHudWithinViewport();
            } else {
                hud.classList.remove('hud-large');
                backdrop?.classList.add('hidden');
                miniPill?.classList.add('hidden');
                expandedBody?.classList.remove('hidden');
                dragHandle?.classList.remove('hidden');
                hud.style.width = '';
                if (headerLabel) headerLabel.textContent = 'Kompass: Orb';
                clampHudWithinViewport();
            }
        }

        function selectStudentFromDb(studentId) {
            if (!canAccessStudent(studentId)) {
                showToast('Kein Zugriff auf fremde Schülerdaten im Passwortschutz-Modus.');
                updateDbUiBadges();
                return;
            }
            const rec = database.students.find(s => s.id === studentId);
            if (!rec) return;
            loadRecordIntoWorkspace(rec);
            saveDatabaseToStorage();
            if (state.perspective === 'coach' && state.teacherSubView === 'cockpit') {
                renderCockpitView();
            }
            showToast(`Datensatz geladen: ${rec.name} (${rec.team})`);
        }

        function syncActiveRecordMetadata() {
            persistWorkspaceToActiveRecord();
            if (state.perspective === 'coach' && state.teacherSubView === 'cockpit') {
                renderCockpitView();
            }
        }

        function switchRoleTab(role, subView = null, focusNewForm = false) {
            if (!canAccessRole(role)) {
                showToast('Dieser Bereich ist durch Passwortschutz gesperrt.');
                return;
            }
            persistWorkspaceToActiveRecord();
            state.perspective = role;
            if (subView) {
                state.teacherSubView = subView;
            }

            // Hauptreiter visuell aktualisieren
            const roleStyles = {
                self: 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-orange-600 text-white shadow-sm transition flex items-center gap-1.5',
                peer: 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-600 text-white shadow-sm transition flex items-center gap-1.5',
                coach: 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 text-white shadow-sm transition flex items-center gap-1.5'
            };
            const inactiveRoleStyle = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5';

            ['self', 'peer', 'coach'].forEach(r => {
                const btn = document.getElementById(`roleTab-${r}`);
                if (btn) btn.className = (r === role) ? roleStyles[r] : inactiveRoleStyle;
            });

            // Statusleiste oben aktualisieren
            const statusBar = document.getElementById('perspectiveStatusBar');
            const statusDot = document.getElementById('perspectiveDot');
            const bannerText = document.getElementById('perspectiveBannerText');
            const bannerConfig = {
                self: {
                    bar: 'flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 rounded-xl bg-orange-50/80 border border-orange-200/80 text-xs',
                    dot: 'w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0',
                    textClass: 'font-semibold text-orange-950',
                    text: 'Reiter 1: Selbsteinschätzung (SuS) – Eigene Kompetenzentwicklung & Praxisbelege dokumentieren'
                },
                peer: {
                    bar: 'flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-xs',
                    dot: 'w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0',
                    textClass: 'font-semibold text-emerald-950',
                    text: 'Reiter 2: Peer-Feedback – Wertschätzende Beobachtungen aus Teamarbeit & Hospitation festhalten'
                },
                coach: {
                    bar: 'flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 rounded-xl bg-indigo-50/80 border border-indigo-200/80 text-xs',
                    dot: 'w-2.5 h-2.5 rounded-full bg-indigo-600 shrink-0',
                    textClass: 'font-semibold text-indigo-950',
                    text: 'Reiter 3: Lehrkraft-Portal – 360°-Reflexion, Klassenverwaltung, Phasenplan & Passwortschutz'
                }
            };
            if (statusBar && bannerConfig[role]) {
                statusBar.className = bannerConfig[role].bar;
                if (statusDot) statusDot.className = bannerConfig[role].dot;
                if (bannerText) {
                    bannerText.className = bannerConfig[role].textClass;
                    bannerText.textContent = bannerConfig[role].text;
                }
            }

            const teacherSubNav = document.getElementById('teacherSubNav');
            const wsView = document.getElementById('workspaceView');
            const cpView = document.getElementById('teacherCockpitView');
            const phView = document.getElementById('teacherPhasePlanView');
            const pwView = document.getElementById('teacherPasswordsView');
            const exportCaret = document.getElementById('jsonExportCaret');
            const exportBtn = document.getElementById('jsonExportBtn');
            const exportLbl = document.getElementById('jsonExportBtnLabel');

            closeLulExportMenu();

            if (role === 'coach') {
                teacherSubNav.classList.remove('hidden');
                if (exportCaret) exportCaret.classList.remove('hidden');
                if (exportBtn) exportBtn.title = 'JSON-Export: Alle Schüler:innen oder einzelnen Namen wählen';
                if (exportLbl) exportLbl.textContent = 'JSON Export';
                switchTeacherSubView(state.teacherSubView, false);
                if (focusNewForm && state.teacherSubView === 'cockpit') {
                    setTimeout(() => document.getElementById('newStudentName')?.focus(), 50);
                }
            } else {
                teacherSubNav.classList.add('hidden');
                if (exportCaret) exportCaret.classList.add('hidden');
                if (exportBtn) exportBtn.title = 'Nur eigenen Namen und dazugehörige Daten als JSON speichern';
                if (exportLbl) exportLbl.textContent = 'JSON Export';
                wsView.classList.remove('hidden');
                cpView.classList.add('hidden');
                if (phView) phView.classList.add('hidden');
                if (pwView) pwView.classList.add('hidden');
                const rec = getActiveStudentRecord();
                if (rec) loadRecordIntoWorkspace(rec);
            }
            updateHudVisibility();
        }

        function switchTeacherSubView(subView, shouldPersist = true) {
            if (shouldPersist) persistWorkspaceToActiveRecord();
            state.teacherSubView = subView;

            const wsView = document.getElementById('workspaceView');
            const cpView = document.getElementById('teacherCockpitView');
            const phView = document.getElementById('teacherPhasePlanView');
            const pwView = document.getElementById('teacherPasswordsView');
            const btnCockpit = document.getElementById('teacherSub-cockpit');
            const btnCircle = document.getElementById('teacherSub-circle');
            const btnPhases = document.getElementById('teacherSub-phases');
            const btnPasswords = document.getElementById('teacherSub-passwords');

            const activeSubClass = 'px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-600 text-white shadow-sm transition';
            const inactiveSubClass = 'px-2.5 py-1 rounded-md text-xs font-semibold text-indigo-900 hover:bg-indigo-50 transition';

            wsView.classList.add('hidden');
            cpView.classList.add('hidden');
            if (phView) phView.classList.add('hidden');
            if (pwView) pwView.classList.add('hidden');

            btnCockpit.className = inactiveSubClass;
            btnCircle.className = inactiveSubClass;
            if (btnPhases) btnPhases.className = inactiveSubClass;
            if (btnPasswords) btnPasswords.className = inactiveSubClass;

            if (subView === 'cockpit') {
                cpView.classList.remove('hidden');
                btnCockpit.className = activeSubClass;
                renderCockpitView();
            } else if (subView === 'phases') {
                if (phView) phView.classList.remove('hidden');
                if (btnPhases) btnPhases.className = activeSubClass;
                renderPhasePlannerView();
            } else if (subView === 'passwords') {
                if (pwView) pwView.classList.remove('hidden');
                if (btnPasswords) btnPasswords.className = activeSubClass;
                renderPasswordManagerView();
            } else {
                wsView.classList.remove('hidden');
                btnCircle.className = activeSubClass;
                const rec = getActiveStudentRecord();
                if (rec) loadRecordIntoWorkspace(rec);
            }
            updateHudVisibility();
        }

        function cycleHudSize() {
            const order = ['orb', 'large', 'mini'];
            const next = order[(order.indexOf(state.hudSize) + 1) % order.length];
            setHudSize(next);
        }

        function updateHudVisibility() {
            const hud = document.getElementById('liveCompassHud');
            const backdrop = document.getElementById('hudBackdrop');
            const headerBtn = document.getElementById('headerHudToggleBtn');
            const isGateLocked = database && database.authMode === 'protected' && !authSession;
            const isWorkspaceVisible = !isGateLocked && (state.perspective !== 'coach' || state.teacherSubView === 'circle');

            if (!hud) return;
            if (isWorkspaceVisible) {
                hud.classList.remove('hidden');
                if (headerBtn) headerBtn.classList.remove('hidden');
                if (state.hudSize === 'large' && backdrop) {
                    backdrop.classList.remove('hidden');
                }
            } else {
                hud.classList.add('hidden');
                if (backdrop) backdrop.classList.add('hidden');
                if (headerBtn) headerBtn.classList.add('hidden');
            }
        }

        function clampHudWithinViewport() {
            const hud = document.getElementById('liveCompassHud');
            if (!hud || state.hudSize === 'large' || hud.classList.contains('hidden')) return;
            if (!hud.style.left && !hud.style.top) return;

            const rect = hud.getBoundingClientRect();
            const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
            const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
            const clampedLeft = Math.min(Math.max(8, rect.left), maxLeft);
            const clampedTop = Math.min(Math.max(8, rect.top), maxTop);

            hud.style.left = clampedLeft + 'px';
            hud.style.top = clampedTop + 'px';
            hud.style.right = 'auto';
            hud.style.bottom = 'auto';
        }

        function initDraggableHud() {
            const hud = document.getElementById('liveCompassHud');
            const handle = document.getElementById('hudDragHandle');
            if (!hud || !handle) return;

            let isDragging = false;
            let offsetX = 0;
            let offsetY = 0;

            function onStart(clientX, clientY, target) {
                if (state.hudSize === 'large') return;
                if (target && target.closest('button')) return;
                const rect = hud.getBoundingClientRect();
                isDragging = true;
                offsetX = clientX - rect.left;
                offsetY = clientY - rect.top;
                hud.classList.add('is-dragging');
                hud.style.left = rect.left + 'px';
                hud.style.top = rect.top + 'px';
                hud.style.right = 'auto';
                hud.style.bottom = 'auto';
            }

            function onMove(clientX, clientY) {
                if (!isDragging) return;
                const rect = hud.getBoundingClientRect();
                const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
                const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
                const nextLeft = Math.min(Math.max(8, clientX - offsetX), maxLeft);
                const nextTop = Math.min(Math.max(8, clientY - offsetY), maxTop);
                hud.style.left = nextLeft + 'px';
                hud.style.top = nextTop + 'px';
            }

            function onEnd() {
                if (!isDragging) return;
                isDragging = false;
                hud.classList.remove('is-dragging');
            }

            handle.addEventListener('mousedown', (e) => {
                onStart(e.clientX, e.clientY, e.target);
            });
            window.addEventListener('mousemove', (e) => {
                onMove(e.clientX, e.clientY);
            });
            window.addEventListener('mouseup', onEnd);

            handle.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
            }, { passive: true });
            window.addEventListener('touchmove', (e) => {
                if (!isDragging || e.touches.length !== 1) return;
                onMove(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            window.addEventListener('touchend', onEnd);
            window.addEventListener('resize', clampHudWithinViewport);
        }

        function setCompetencyLevel(compKey, step) {
            state.selectedCompetency = compKey;
            state.focusedCompetency = compKey;
            state.levels[compKey] = step;

            const comp = COMPETENCIES[compKey];
            triggerCompassPulse(comp.color, `T${state.selectedSession} · ${comp.shortTitle}: Stufe ${step}`);
            focusCompetencyInHud(compKey);
            persistWorkspaceToActiveRecord(true);
            renderAll();
        }

        function selectEvaluationSession(sessionVal) {
            const maxSessions = getTotalSessionsCount();
            const nextSession = Math.max(1, Math.min(maxSessions, parseInt(sessionVal, 10) || 1));
            state.selectedSession = nextSession;

            const rec = getActiveStudentRecord();
            if (rec) {
                rec.activeSession = nextSession;
                const effective = getEffectiveSessionData(rec, state.perspective, nextSession);
                state.levels = { ...effective.levels };
                state.evidences = { ...effective.evidences };

                const phaseInfo = getSessionPhaseInfo(nextSession);
                if (phaseInfo && phaseInfo.id) {
                    rec.projectPhase = phaseInfo.id;
                    const phaseSelect = document.getElementById('projectPhase');
                    if (phaseSelect) phaseSelect.value = phaseInfo.id;
                }
                saveDatabaseToStorage();
            }

            triggerCompassPulse('#E85A24', `Termin ${nextSession} / ${maxSessions}`);
            renderAll();
        }

        function stepEvaluationSession(delta) {
            selectEvaluationSession(state.selectedSession + delta);
        }

        function copyFromPreviousSession() {
            const rec = getActiveStudentRecord();
            if (!rec || state.selectedSession <= 1) return;
            const prevData = getEffectiveSessionData(rec, state.perspective, state.selectedSession - 1);
            state.levels = { ...prevData.levels };
            state.evidences = { ...prevData.evidences };
            persistWorkspaceToActiveRecord(true);
            renderAll();
            showToast(`Stand von Termin ${state.selectedSession - 1} in Termin ${state.selectedSession} übernommen.`);
        }

        function renderSessionSelector() {
            const select = document.getElementById('sessionSelect');
            if (!select || !database) return;

            const rec = getActiveStudentRecord();
            if (rec) ensureStudentSessionStructures(rec);
            const sessionsMap = rec?.assessments?.[state.perspective]?.sessions || {};
            const phases = computePhaseRanges();
            const maxSessions = getTotalSessionsCount();

            let html = '';
            phases.forEach(phase => {
                if (phase.sessions <= 0) return;
                html += `<optgroup label="${escapeHtml(phase.title)} (${phase.rangeLabel})">`;
                for (let t = phase.startSession; t <= phase.endSession; t++) {
                    const isRecorded = Boolean(sessionsMap[t]);
                    const tag = t === 1 ? ' · Kick-Off (Start)' : '';
                    const marker = isRecorded ? ' ●' : '';
                    html += `<option value="${t}" ${t === state.selectedSession ? 'selected' : ''}>Termin ${t}${tag}${marker}</option>`;
                }
                html += `</optgroup>`;
            });

            select.innerHTML = html;
            select.value = String(state.selectedSession);

            const prevBtn = document.getElementById('btnPrevSession');
            const nextBtn = document.getElementById('btnNextSession');
            if (prevBtn) prevBtn.disabled = state.selectedSession <= 1;
            if (nextBtn) nextBtn.disabled = state.selectedSession >= maxSessions;

            const currentPhase = getSessionPhaseInfo(state.selectedSession);
            const phaseLbl = document.getElementById('sessionPhaseContextLabel');
            if (phaseLbl && currentPhase) {
                phaseLbl.textContent = `${currentPhase.title} (${currentPhase.rangeLabel})`;
            }

            const statusBadge = document.getElementById('sessionStatusBadge');
            const copyPrevBtn = document.getElementById('btnCopyPrevSession');
            const effective = rec ? getEffectiveSessionData(rec, state.perspective, state.selectedSession) : { isRecorded: false, inheritedFrom: 1 };

            if (statusBadge) {
                if (effective.isRecorded) {
                    statusBadge.textContent = state.selectedSession === 1
                        ? 'Termin 1 · Kick-Off (Start) ●'
                        : `Termin ${state.selectedSession} · Dokumentiert ●`;
                    statusBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800';
                } else {
                    statusBadge.textContent = `Termin ${state.selectedSession} · Vorschau (Stand T${effective.inheritedFrom})`;
                    statusBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800';
                }
            }

            if (copyPrevBtn) {
                if (state.selectedSession > 1) {
                    copyPrevBtn.classList.remove('hidden');
                } else {
                    copyPrevBtn.classList.add('hidden');
                }
            }
        }

        function renderGrowthTimelineChart() {
            const container = document.getElementById('growthTimelineContainer');
            if (!container || !database) return;

            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);

            const maxSessions = getTotalSessionsCount();
            const keys = getActiveCompKeys();
            const sessionsMap = rec.assessments[state.perspective]?.sessions || {};

            const timeline = [];
            let lastLevels = { ...(sessionsMap[1]?.levels || rec.baselineLevels) };
            for (let t = 1; t <= maxSessions; t++) {
                const isRecorded = Boolean(sessionsMap[t]);
                if (isRecorded) {
                    lastLevels = { ...sessionsMap[t].levels };
                }
                timeline.push({
                    session: t,
                    isRecorded,
                    levels: { ...lastLevels }
                });
            }

            const colW = Math.max(24, Math.min(44, Math.floor(860 / maxSessions)));
            const leftPad = 28;
            const rightPad = 16;
            const topPad = 14;
            const plotH = 68;
            const bottomPad = 24;
            const svgW = leftPad + maxSessions * colW + rightPad;
            const svgH = topPad + plotH + bottomPad;

            const getX = (t) => leftPad + (t - 0.5) * colW;
            const getY = (lvl) => topPad + plotH - ((lvl - 1) / 4) * plotH;

            let svg = `<svg viewBox="0 0 ${svgW} ${svgH}" style="min-width: ${Math.min(svgW, 640)}px; width: 100%; height: auto;" class="select-none">`;

            for (let s = 1; s <= 5; s++) {
                const y = getY(s);
                svg += `
                    <line x1="${leftPad - 4}" y1="${y}" x2="${svgW - rightPad}" y2="${y}" stroke="#e2e8f0" stroke-width="1" />
                    <text x="${leftPad - 8}" y="${y}" text-anchor="end" dominant-baseline="central" font-size="9" font-weight="600" fill="#94a3b8">${s}</text>
                `;
            }

            timeline.forEach(item => {
                const xCenter = getX(item.session);
                const xRect = leftPad + (item.session - 1) * colW;
                const isSelected = item.session === state.selectedSession;

                svg += `
                    <g onclick="selectEvaluationSession(${item.session})" class="cursor-pointer">
                        <rect x="${xRect + 1}" y="${topPad - 4}" width="${colW - 2}" height="${plotH + 24}" rx="5"
                              fill="${isSelected ? '#ffe4d6' : (item.isRecorded ? '#f1f5f9' : 'transparent')}"
                              stroke="${isSelected ? '#FC6933' : 'transparent'}" stroke-width="1.2" />
                        <text x="${xCenter}" y="${topPad + plotH + 13}" text-anchor="middle" font-size="8.5"
                              font-weight="${isSelected || item.isRecorded ? '700' : '500'}"
                              fill="${isSelected ? '#c4461a' : (item.isRecorded ? '#0f172a' : '#94a3b8')}">
                            ${item.session}
                        </text>
                        ${item.isRecorded ? `<circle cx="${xCenter}" cy="${topPad + plotH + 4}" r="2" fill="#4D888E" />` : ''}
                    </g>
                `;
            });

            keys.forEach((k, kIdx) => {
                const comp = COMPETENCIES[k];
                const yOffset = (kIdx - (keys.length - 1) / 2) * 1.4;
                const pts = timeline.map(item => `${getX(item.session)},${(getY(item.levels[k] || 1) + yOffset).toFixed(1)}`).join(' ');

                svg += `<polyline points="${pts}" fill="none" stroke="${comp.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.88" pointer-events="none" />`;

                timeline.forEach(item => {
                    if (!item.isRecorded && item.session !== state.selectedSession) return;
                    const cx = getX(item.session);
                    const cy = getY(item.levels[k] || 1) + yOffset;
                    const r = item.session === state.selectedSession ? 3.8 : 2.6;
                    svg += `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="${r}" fill="${comp.color}" stroke="#ffffff" stroke-width="1" pointer-events="none" />`;
                });
            });

            svg += `</svg>`;
            container.innerHTML = svg;
        }

        function updateEvidence(compKey, text) {
            state.evidences[compKey] = text;
            persistWorkspaceToActiveRecord(true);
            renderSessionSelector();
            renderGrowthTimelineChart();
        }

        /**
         * TAB 1: WISSENSCHAFTLICHE MATRIX ALLER KOMPETENZEN RENDERN (INKL. PRAXISBELEG & SCAFFOLDING)
         */
        function renderRubricTable() {
            const tbody = document.getElementById('rubricTableBody');
            const keys = getActiveCompKeys();
            const rec = getActiveStudentRecord();
            const isSelfMode = state.perspective === 'self';
            const externalUnlocked = isSelfMode && rec && isSelfAssessmentCompleted(rec, state.selectedSession);
            const peerEff = externalUnlocked ? getEffectiveSessionData(rec, 'peer', state.selectedSession) : null;
            const coachEff = externalUnlocked ? getEffectiveSessionData(rec, 'coach', state.selectedSession) : null;

            const evidencePromptByRole = {
                self: `Mein Praxisbeleg in Termin ${state.selectedSession} („Woran mache ich das fest?“):`,
                peer: `Peer-Beobachtung in Termin ${state.selectedSession}:`,
                coach: `Beobachtung der Lernbegleitung in Termin ${state.selectedSession}:`
            };

            const evidencePlaceholderByRole = {
                self: 'Konkretes Beispiel aus Recherche, Gruppenarbeit, Prototyp oder Präsentation...',
                peer: 'Wertschätzende Beobachtung aus der Zusammenarbeit oder Hospitation...',
                coach: 'Beobachteter Lernzuwachs, Artefakte oder Gesprächsimpuls...'
            };

            tbody.innerHTML = keys.map(k => {
                const comp = COMPETENCIES[k];
                const currentLvl = state.levels[k];
                const baseLvl = state.baselineLevels[k];
                const lvlData = comp.levels[currentLvl - 1];
                const diff = currentLvl - baseLvl;

                let statusBadge = `<span class="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 mt-1.5">Start (T1): ${baseLvl} → T${state.selectedSession}: ${currentLvl}</span>`;
                if (diff > 0) {
                    statusBadge = `<span class="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 mt-1.5">Start (T1): ${baseLvl} → T${state.selectedSession}: ${currentLvl} (+${diff})</span>`;
                }

                let externalRowHtml = '';
                if (isSelfMode) {
                    if (externalUnlocked && peerEff && coachEff) {
                        const pLvl = peerEff.levels[k] || 1;
                        const cLvl = coachEff.levels[k] || 1;
                        const pEv = peerEff.evidences?.[k] || '';
                        const cEv = coachEff.evidences?.[k] || '';
                        const extAvg = (pLvl + cLvl) / 2;

                        let mirrorTag = `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200/80 text-slate-700">Übereinstimmung</span>`;
                        if (extAvg - currentLvl >= 0.5) {
                            mirrorTag = `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">✨ Stärken-Spiegel (außen höher)</span>`;
                        } else if (currentLvl - extAvg >= 0.5) {
                            mirrorTag = `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800">🔍 Selbstbild höher als außen</span>`;
                        }

                        externalRowHtml = `
                            <tr onmouseenter="focusCompetencyInHud('${k}')" class="bg-gradient-to-r from-emerald-50/50 via-white to-indigo-50/50 border-b-2 border-slate-200">
                                <td colspan="5" class="p-3">
                                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                            Äußeres Feedback im Abgleich (Termin ${state.selectedSession})
                                        </span>
                                        ${mirrorTag}
                                    </div>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                                        <div class="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/90">
                                            <div class="flex items-center justify-between gap-2">
                                                <span class="font-bold text-emerald-900">🤝 Peer-Einschätzung</span>
                                                <span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                                                    Stufe ${pLvl} · ${comp.levels[pLvl - 1].short}
                                                </span>
                                            </div>
                                            <p class="text-emerald-950/90 mt-1 leading-snug">
                                                ${pEv ? `„${escapeHtml(pEv)}“` : '<span class="italic text-emerald-800/70">Noch kein schriftlicher Kommentar vom Peer hinterlegt.</span>'}
                                            </p>
                                        </div>
                                        <div class="p-2.5 rounded-xl bg-indigo-50/80 border border-indigo-200/90">
                                            <div class="flex items-center justify-between gap-2">
                                                <span class="font-bold text-indigo-900">🎓 Lehrkraft-Einschätzung</span>
                                                <span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-bold">
                                                    Stufe ${cLvl} · ${comp.levels[cLvl - 1].short}
                                                </span>
                                            </div>
                                            <p class="text-indigo-950/90 mt-1 leading-snug">
                                                ${cEv ? `„${escapeHtml(cEv)}“` : '<span class="italic text-indigo-800/70">Noch kein schriftlicher Kommentar der Lehrkraft hinterlegt.</span>'}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        `;
                    } else {
                        externalRowHtml = `
                            <tr onmouseenter="focusCompetencyInHud('${k}')" class="bg-slate-100/70 border-b-2 border-slate-200">
                                <td colspan="5" class="px-3 py-2">
                                    <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                                        <span>🔒 <strong>Äußeres Feedback (Peer &amp; Lehrkraft):</strong> Wird sichtbar, sobald du unten dein inneres Feedback für Termin ${state.selectedSession} abschließt.</span>
                                        <a href="#studentFeedbackBridgeCard" class="font-semibold text-orange-600 hover:text-orange-700 shrink-0 no-print">Zum Abschluss ↓</a>
                                    </div>
                                </td>
                            </tr>
                        `;
                    }
                }

                return `
                    <tr onmouseenter="focusCompetencyInHud('${k}')" onfocusin="focusCompetencyInHud('${k}')" class="align-top hover:bg-slate-50/50 transition">
                        <td rowspan="${isSelfMode ? 3 : 2}" class="p-3 border-r border-slate-200 bg-slate-50/40">
                            <div class="flex items-center gap-2 font-bold text-slate-900">
                                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${comp.color}"></span>
                                <span>${comp.title}</span>
                            </div>
                            <div class="text-[11px] text-slate-500 mt-1 leading-snug">${comp.modelName}</div>
                            <div class="text-[10px] text-slate-400 mt-0.5">${comp.axesInfo}</div>
                            ${statusBadge}
                        </td>
                        ${comp.levels.map(lvl => {
                            const isSelected = lvl.step === currentLvl;
                            const isBaseMarker = lvl.step === baseLvl;
                            return `
                                <td onclick="setCompetencyLevel('${k}', ${lvl.step})"
                                    class="p-3 cursor-pointer transition border-r border-slate-100 last:border-r-0 ${isSelected ? 'ring-2 ring-inset' : 'hover:bg-slate-100/70'}"
                                    style="${isSelected ? `background-color: ${comp.lightBg}; --tw-ring-color: ${comp.color};` : ''}">
                                    <div class="flex items-center justify-between gap-1 mb-1">
                                        <span class="font-bold text-xs" style="color: ${isSelected ? comp.textCol : '#334155'}">
                                            ${lvl.step}. ${lvl.label}
                                        </span>
                                        <div class="flex items-center gap-1 shrink-0">
                                            ${isBaseMarker ? `<span class="px-1 py-0.2 text-[9px] font-bold rounded bg-slate-200 text-slate-700" title="Kick-Off Start (Termin 1)">T1</span>` : ''}
                                            ${isSelected ? `<span class="w-2.5 h-2.5 rounded-full" style="background-color: ${comp.color}" title="Stand Termin ${state.selectedSession}"></span>` : ''}
                                        </div>
                                    </div>
                                    <p class="text-xs text-slate-600 leading-relaxed">${lvl.desc}</p>
                                </td>
                            `;
                        }).join('')}
                    </tr>
                    <tr onmouseenter="focusCompetencyInHud('${k}')" onfocusin="focusCompetencyInHud('${k}')" class="bg-slate-50/60 ${isSelfMode ? '' : 'border-b-2 border-slate-200'}">
                        <td colspan="5" class="p-3">
                            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                                <div class="lg:col-span-5 p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs">
                                    <div class="font-semibold text-slate-800 mb-0.5">🧭 Scaffolding-Impuls (ab Stufe ${currentLvl}):</div>
                                    <p class="text-slate-600 leading-snug">${lvlData.scaffoldingTip}</p>
                                </div>
                                <div class="lg:col-span-7">
                                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">
                                        ${evidencePromptByRole[state.perspective]}
                                    </label>
                                    <input type="text"
                                           value="${escapeHtml(state.evidences[k] || '')}"
                                           oninput="updateEvidence('${k}', this.value)"
                                           class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                                           placeholder="${evidencePlaceholderByRole[state.perspective]}">
                                </div>
                            </div>
                        </td>
                    </tr>
                    ${externalRowHtml}
                `;
            }).join('');
        }

        /**
         * TAB 2: METHODEN-CHECKLISTE RENDERN (ZUSATZFELD C)
         */
        function renderMethodsGrid() {
            const grid = document.getElementById('methodsGrid');
            const keys = getActiveCompKeys();
            grid.className = `grid grid-cols-1 md:grid-cols-2 ${keys.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-4`;

            const activeMethods = state.methods.filter(m => keys.includes(m.comp));
            const practicedCount = activeMethods.filter(m => m.status > 0).length;
            const masteredCount = activeMethods.filter(m => m.status === 2).length;
            const badge = document.getElementById('methodProgressBadge');
            if (badge) {
                badge.textContent = `${practicedCount} / ${activeMethods.length} erprobt (${masteredCount} ★)`;
            }

            grid.innerHTML = keys.map(k => {
                const comp = COMPETENCIES[k];
                const items = state.methods.filter(m => m.comp === k);

                return `
                    <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex flex-col">
                        <div class="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-slate-200">
                            <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${comp.color}"></span>
                            <h4 class="font-display font-bold text-sm text-slate-900">${comp.title}</h4>
                        </div>
                        <div class="space-y-2 flex-1">
                            ${items.map(m => {
                                let badgeHtml = '';
                                let rowStyle = 'bg-white border-slate-200 text-slate-700';
                                if (m.status === 1) {
                                    badgeHtml = `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800">✓ Erprobt</span>`;
                                    rowStyle = 'bg-amber-50/40 border-amber-200 text-slate-900';
                                } else if (m.status === 2) {
                                    badgeHtml = `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800">★ Sicher</span>`;
                                    rowStyle = 'bg-emerald-50/50 border-emerald-300 text-slate-900 font-medium';
                                } else {
                                    badgeHtml = `<span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500">Offen</span>`;
                                }

                                return `
                                    <button onclick="cycleMethodStatus('${m.id}', '${k}')"
                                        class="w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 hover:shadow-sm transition ${rowStyle}">
                                        <span class="leading-snug">${escapeHtml(m.name)}</span>
                                        <span class="shrink-0">${badgeHtml}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function cycleMethodStatus(methodId, compKey = null) {
            const m = state.methods.find(item => item.id === methodId);
            if (!m) return;
            m.status = (m.status + 1) % 3;
            const targetComp = compKey || m.comp;
            if (targetComp) {
                state.selectedCompetency = targetComp;
                state.focusedCompetency = targetComp;
            }
            const statusNames = ['Offen', 'Erprobt (✓)', 'Sicher angewendet (★)'];
            const compCol = COMPETENCIES[targetComp]?.color || '#4D888E';
            triggerCompassPulse(compCol, `${m.short}: ${statusNames[m.status]}`);
            showToast(`${m.name}: ${statusNames[m.status]}`);
            persistWorkspaceToActiveRecord();
            renderAll();
        }

        function addCustomMethod() {
            const input = document.getElementById('customMethodInput');
            const compSelect = document.getElementById('customMethodComp');
            const name = input.value.trim();
            if (!name) return;

            const comp = compSelect.value;
            if (comp === 'bne' && !state.includeBne) {
                document.getElementById('toggleBne').checked = true;
                state.includeBne = true;
            }

            state.methods.push({
                id: 'm_custom_' + Date.now(),
                comp: comp,
                name: name,
                short: name.length > 11 ? name.slice(0, 10) + '.' : name,
                status: 1
            });
            input.value = '';
            persistWorkspaceToActiveRecord();
            renderAll();
            showToast(`Methode „${name}“ ergänzt`);
        }

        /**
         * TAB 4 & KREIS-SEKTOR: NOTEN-ÜBERSETZUNG (1–6)
         */
        function calculateSuggestedGrade() {
            const keys = getActiveCompKeys();
            const sumCurrent = keys.reduce((acc, k) => acc + state.levels[k], 0);
            const sumBase = keys.reduce((acc, k) => acc + state.baselineLevels[k], 0);
            const avgLevel = sumCurrent / keys.length;
            const avgGrowth = (sumCurrent - sumBase) / keys.length;

            const effectiveScore = avgLevel + (avgGrowth >= 1.5 ? 0.35 : (avgGrowth >= 1.0 ? 0.2 : 0));

            let suggested = 4;
            if (effectiveScore >= 4.2) suggested = 1;
            else if (effectiveScore >= 3.3) suggested = 2;
            else if (effectiveScore >= 2.4) suggested = 3;
            else if (effectiveScore >= 1.5) suggested = 4;
            else suggested = 5;

            return {
                suggested,
                avgLevel: avgLevel.toFixed(1),
                avgGrowth: avgGrowth >= 0 ? `+${avgGrowth.toFixed(1)}` : avgGrowth.toFixed(1)
            };
        }

        function renderGradeSection() {
            const { suggested, avgLevel, avgGrowth } = calculateSuggestedGrade();
            const activeGrade = state.manualGrade !== null ? state.manualGrade : suggested;

            document.getElementById('suggestedGradeDisplay').textContent = suggested;
            document.getElementById('gradeExplanationText').textContent =
                `Durchschnittliches Kompetenzniveau: Stufe ${avgLevel} von 5 · Mittlerer Zuwachs seit Kick-Off: ${avgGrowth} Stufen.`;

            const cardsContainer = document.getElementById('gradeScaleCards');
            cardsContainer.innerHTML = GRADE_DEFINITIONS.map(g => {
                const isHighlighted = g.grade === activeGrade;
                return `
                    <div onclick="setManualGrade('${g.grade}')" class="cursor-pointer p-3 rounded-xl border transition ${isHighlighted ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'}">
                        <div class="flex items-center justify-between mb-1">
                            <span class="font-display font-bold text-lg">Note ${g.grade}</span>
                            <span class="text-[11px] font-semibold ${isHighlighted ? 'text-indigo-100' : 'text-slate-400'}">${g.label}</span>
                        </div>
                        <div class="text-[11px] font-medium mb-1.5 ${isHighlighted ? 'text-amber-200' : 'text-indigo-600'}">${g.anchor}</div>
                        <p class="text-[11px] leading-snug ${isHighlighted ? 'text-indigo-50' : 'text-slate-500'}">${g.desc}</p>
                    </div>
                `;
            }).join('');
        }

        function setManualGrade(val) {
            state.manualGrade = val === 'auto' ? null : parseInt(val, 10);
            const selectEl = document.getElementById('manualGradeSelect');
            if (selectEl) {
                selectEl.value = state.manualGrade === null ? 'auto' : String(state.manualGrade);
            }
            const { suggested } = calculateSuggestedGrade();
            const displayGrade = state.manualGrade === null ? suggested : state.manualGrade;
            triggerCompassPulse('#245A89', `Note: ${displayGrade}`);
            persistWorkspaceToActiveRecord();
            renderAll();
            if (val !== 'auto') {
                showToast(`Note ${val} im Kreis & Bewertungsbogen festgelegt`);
            }
        }

        function generateNarrativeReport() {
            const rec = getActiveStudentRecord();
            const name = rec ? rec.name : 'Die Schülerin / Der Schüler';
            const project = document.getElementById('projectTitleSelect')?.value || rec?.projectTitle || 'dem aktuellen Projekt';
            const keys = getActiveCompKeys();
            const { suggested } = calculateSuggestedGrade();
            const finalGrade = state.manualGrade !== null ? state.manualGrade : suggested;

            const details = keys.map(k => {
                const comp = COMPETENCIES[k];
                const lvl = state.levels[k];
                const base = state.baselineLevels[k];
                const lvlLabel = comp.levels[lvl - 1].label;
                return `${comp.title}: Stufe ${lvl} in Termin ${state.selectedSession} (${lvlLabel}, Start Termin 1: Stufe ${base})`;
            }).join('; ');

            const practiced = state.methods.filter(m => keys.includes(m.comp) && m.status > 0).map(m => m.name);
            const methodsText = practiced.length > 0
                ? `Im Projektverlauf wurden unter anderem folgende Methoden aktiv eingesetzt: ${practiced.slice(0, 6).join(', ')}.`
                : '';

            const text = `${name} hat im Rahmen von „${project}“ die eigene Kompetenzentwicklung anhand des I2D 4K-Entwicklungstools über die Termine hinweg kontinuierlich reflektiert. Entwicklungsstand (Termin ${state.selectedSession}): ${details}. ${methodsText} Auf Basis der erreichten Entwicklungsstufen, des sichtbaren Lernzuwachses seit Termin 1 und der dokumentierten Praxisbelege entspricht die Leistung der Note ${finalGrade}.`;

            document.getElementById('gradeRationaleText').value = text;
            state.gradeRationale = text;
            persistWorkspaceToActiveRecord();
            showToast('Textvorschlag erzeugt');
        }

        /**
         * OPTIONEN & TAB-STEUERUNG
         */
        function toggleBneSector(checked) {
            state.includeBne = checked;
            const customMethodComp = document.getElementById('customMethodComp');
            if (customMethodComp) customMethodComp.value = checked ? 'bne' : 'creativity';
            if (!checked && state.selectedCompetency === 'bne') {
                state.selectedCompetency = 'creativity';
            }
            persistWorkspaceToActiveRecord();
            renderAll();
        }

        function toggleGradeSector(checked) {
            state.showGrades = checked;
            const lockedNotice = document.getElementById('gradeLockedNotice');
            const content = document.getElementById('gradeTranslationContent');
            const badge = document.getElementById('gradeTabLockBadge');

            if (checked) {
                lockedNotice.classList.add('hidden');
                content.classList.remove('hidden');
                badge.textContent = 'Aktiv im Kreis';
                badge.className = 'text-[10px] px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 font-semibold';
                showToast('Noten-Sektor (1–6) im Kreis eingeblendet');
            } else {
                lockedNotice.classList.remove('hidden');
                content.classList.add('hidden');
                badge.textContent = 'Optional';
                badge.className = 'text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600';
                showToast('Noten-Sektor wieder ausgeblendet');
            }
            persistWorkspaceToActiveRecord();
            renderAll();
        }

        function switchTab(tabName) {
            state.activeTab = tabName;
            ['rubric', 'methods', 'daily', 'grades'].forEach(t => {
                const btn = document.getElementById(`tab-${t}`);
                const panel = document.getElementById(`panel-${t}`);
                if (t === tabName) {
                    btn.classList.add('tab-btn-active');
                    btn.classList.remove('text-slate-600');
                    panel.classList.remove('hidden');
                } else {
                    btn.classList.remove('tab-btn-active');
                    btn.classList.add('text-slate-600');
                    panel.classList.add('hidden');
                }
            });
        }

        /**
         * LUL-COCKPIT & 360°-REFLEXIONSANSICHT
         */
        function createNewStudentRecord() {
            const nameInput = document.getElementById('newStudentName');
            const teamInput = document.getElementById('newStudentTeam');
            const classInput = document.getElementById('newStudentClass');
            const projInput = document.getElementById('newStudentProject');
            const personalPwInput = document.getElementById('newStudentPersonalPw');
            const peerPwInput = document.getElementById('newStudentPeerPw');

            const name = nameInput.value.trim();
            if (!name) {
                showToast('Bitte einen Namen für die Schülerin / den Schüler eingeben.');
                nameInput.focus();
                return;
            }

            const team = teamInput.value.trim() || 'Team Allgemein';
            const classGroup = classInput.value.trim() || 'Projektkurs I2D';
            const projectTitle = projInput.value || database.topics?.[0] || 'I2D Projektvorhaben';
            const personalPassword = (personalPwInput?.value || '').trim() || generateDefaultPasswordForName(name);
            const peerPassword = (peerPwInput?.value || '').trim() || generateDefaultPasswordForName(name, 'peer');

            const newRec = {
                id: 'stu_' + Date.now(),
                name,
                team,
                classGroup,
                personalPassword,
                peerPassword,
                peerReviewerName: '',
                projectTitle,
                projectPhase: 'kickoff',
                activeSession: 1,
                includeBne: state.includeBne,
                showGrades: state.showGrades,
                baselineLevels: { creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 },
                assessments: {
                    self: createEmptyPerspectiveData({ creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 }),
                    peer: createEmptyPerspectiveData({ creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 }),
                    coach: createEmptyPerspectiveData({ creativity: 1, critical: 1, collaboration: 1, communication: 1, bne: 1 })
                },
                methods: JSON.parse(JSON.stringify(DEFAULT_METHODS)).map(m => ({ ...m, status: 0 })),
                manualGrade: null,
                gradeRationale: '',
                coachingNotes: '',
                reflections: { daily: '', fail: '', peer: '' }
            };

            database.students.push(newRec);
            database.activeStudentId = newRec.id;
            saveDatabaseToStorage();
            loadRecordIntoWorkspace(newRec);

            nameInput.value = '';
            if (personalPwInput) personalPwInput.value = '';
            if (peerPwInput) peerPwInput.value = '';
            renderCockpitView();
            showToast(`„${name}“ angelegt (SuS-PW: ${personalPassword} · Peer-PW: ${peerPassword}).`);
        }

        function deleteStudentRecord(studentId) {
            if (database.students.length <= 1) {
                showToast('Mindestens ein Datensatz muss in der Datenbank verbleiben.');
                return;
            }
            const rec = database.students.find(s => s.id === studentId);
            if (!rec) return;

            // Zwei-Klick-Bestätigung ohne window.confirm()
            if (pendingDeleteId !== studentId) {
                pendingDeleteId = studentId;
                renderCockpitView();
                showToast(`Nochmal auf „Löschen?“ klicken, um ${rec.name} zu entfernen.`);
                clearTimeout(pendingDeleteTimer);
                pendingDeleteTimer = setTimeout(() => {
                    pendingDeleteId = null;
                    if (state.perspective === 'coach' && state.teacherSubView === 'cockpit') {
                        renderCockpitView();
                    }
                }, 3500);
                return;
            }

            pendingDeleteId = null;
            clearTimeout(pendingDeleteTimer);
            database.students = database.students.filter(s => s.id !== studentId);
            if (database.activeStudentId === studentId) {
                database.activeStudentId = database.students[0].id;
            }
            saveDatabaseToStorage();
            loadRecordIntoWorkspace(getActiveStudentRecord());
            renderCockpitView();
            showToast(`Datensatz „${rec.name}“ gelöscht.`);
        }

        function renderCockpitView() {
            if (!database) return;
            const activeRec = getActiveStudentRecord();
            renderTopicDropdown();
            renderTopicsManagerList();

            // Team-Filter-Optionen aktualisieren
            const teamFilter = document.getElementById('teamFilterSelect');
            const prevFilter = teamFilter.value;
            const teams = [...new Set(database.students.map(s => s.team).filter(Boolean))];
            teamFilter.innerHTML = `<option value="ALL">Alle Teams (${database.students.length})</option>` +
                teams.map(t => `<option value="${escapeHtml(t)}" ${t === prevFilter ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('');

            const filterVal = teamFilter.value;
            const filteredStudents = filterVal === 'ALL'
                ? database.students
                : database.students.filter(s => s.team === filterVal);

            // Schülerliste rendern
            const listEl = document.getElementById('studentListContainer');
            listEl.innerHTML = filteredStudents.map(s => {
                const isSelected = s.id === activeRec.id;
                const selfAvg = computePerspectiveAverage(s, 'self');
                const peerAvg = computePerspectiveAverage(s, 'peer');
                const coachAvg = computePerspectiveAverage(s, 'coach');
                const isConfirmDelete = pendingDeleteId === s.id;

                return `
                    <div onclick="selectStudentFromDb('${s.id}')"
                         class="p-3 rounded-xl border cursor-pointer transition ${isSelected ? 'bg-indigo-50/80 border-indigo-400 shadow-sm' : 'bg-slate-50/60 border-slate-200 hover:bg-white'}">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <div class="font-bold text-sm text-slate-900">${escapeHtml(s.name)}</div>
                                <div class="text-[11px] text-slate-500">${escapeHtml(s.team)} · ${escapeHtml(s.classGroup || '')}</div>
                            </div>
                            <div class="flex items-center gap-1 no-print" onclick="event.stopPropagation()">
                                <button onclick="triggerJsonDownload('single', '${s.id}')" title="Nur ${escapeHtml(s.name)} als JSON exportieren" class="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200">
                                    ↓ JSON
                                </button>
                                <button onclick="openStudentInWorkspace('${s.id}')" class="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-white hover:bg-slate-800">
                                    Im Kreis öffnen
                                </button>
                                <button onclick="deleteStudentRecord('${s.id}')" class="px-1.5 py-1 rounded-lg text-[11px] transition ${isConfirmDelete ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'}" title="Datensatz löschen">
                                    ${isConfirmDelete ? 'Löschen?' : '✕'}
                                </button>
                            </div>
                        </div>
                        <div class="flex items-center gap-2 mt-2 text-[11px]">
                            <span class="px-1.5 py-0.5 rounded bg-orange-100 text-orange-800 font-semibold">Selbst: Ø ${selfAvg}</span>
                            <span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Peer: Ø ${peerAvg}</span>
                            <span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 font-semibold">LuL: Ø ${coachAvg}</span>
                        </div>
                    </div>
                `;
            }).join('');

            renderCockpitReflectionBoard(activeRec);
        }

        function openStudentInWorkspace(studentId) {
            const rec = database.students.find(s => s.id === studentId);
            if (!rec) return;
            loadRecordIntoWorkspace(rec);
            switchTeacherSubView('circle');
        }

        function updateCoachingNotes(text) {
            const rec = getActiveStudentRecord();
            if (!rec) return;
            rec.coachingNotes = text;
            saveDatabaseToStorage();
        }

        function computePerspectiveAverage(rec, perspective) {
            const keys = rec.includeBne
                ? ['creativity', 'critical', 'collaboration', 'communication', 'bne']
                : ['creativity', 'critical', 'collaboration', 'communication'];
            const lvls = rec.assessments?.[perspective]?.levels || { creativity: 2, critical: 2, collaboration: 2, communication: 2, bne: 2 };
            const sum = keys.reduce((acc, k) => acc + (lvls[k] || 1), 0);
            return (sum / keys.length).toFixed(1);
        }

        function renderCockpitReflectionBoard(rec) {
            if (!rec) return;
            document.getElementById('cockpitTeamBadge').textContent = rec.team;
            document.getElementById('cockpitClassLabel').textContent = rec.classGroup || '';
            document.getElementById('cockpitStudentTitle').textContent = `${rec.name} – 360°-Kompetenzspiegel`;
            document.getElementById('cockpitProjectSubtitle').textContent = `Projekt: ${rec.projectTitle || 'Ohne Titel'}`;
            document.getElementById('coachingConversationNotes').value = rec.coachingNotes || '';

            const keys = rec.includeBne
                ? ['creativity', 'critical', 'collaboration', 'communication', 'bne']
                : ['creativity', 'critical', 'collaboration', 'communication'];

            const selfLvls = rec.assessments.self.levels;
            const peerLvls = rec.assessments.peer.levels;
            const coachLvls = rec.assessments.coach.levels;

            // 1. 360°-Überlagerungs-Fadenkreuz (SVG) zeichnen
            renderComparisonRadarSvg(keys, selfLvls, peerLvls, coachLvls);

            // 2. Automatische Gesprächsimpulse aus Differenzen ableiten
            const prompts = [];
            keys.forEach(k => {
                const comp = COMPETENCIES[k];
                const s = selfLvls[k];
                const p = peerLvls[k];
                const c = coachLvls[k];
                const externalAvg = (p + c) / 2;

                if (externalAvg - s >= 0.8) {
                    prompts.push(`<strong>Stärken-Spiegel (${comp.title}):</strong> Peer (${p}) und Lehrkraft (${c}) sehen ${rec.name} deutlich stärker als die Selbsteinschätzung (${s}). <em>Frage für das Gespräch: „Woran merken dein Team und ich, dass dir das schon so gut gelingt?“</em>`);
                } else if (s - externalAvg >= 0.8) {
                    prompts.push(`<strong>Perspektiv-Abgleich (${comp.title}):</strong> ${rec.name} schätzt sich selbst höher ein (${s}) als Peer (${p}) und Lehrkraft (${c}). <em>Frage für das Gespräch: „Welche konkreten Praxisbelege stützen deine Einschätzung – und was braucht es für den nächsten sichtbaren Schritt?“</em>`);
                } else if (Math.abs(p - c) >= 1) {
                    prompts.push(`<strong>Kontext-Unterschied (${comp.title}):</strong> Im Teamalltag (Peer: Stufe ${p}) zeigt sich ein anderes Bild als in der Beobachtung der Lehrkraft (Stufe ${c}). <em>Einladung zum gemeinsamen Abgleich im Team.</em>`);
                }
            });

            if (prompts.length === 0) {
                prompts.push(`<strong>Hohe Übereinstimmung:</strong> Selbst-, Peer- und Lehrkraft-Einschätzung liegen in allen Dimensionen nah beieinander. <em>Gesprächsimpuls: Welches neue Lernziel möchte ${rec.name} als Nächstes mutig angehen?</em>`);
            }

            document.getElementById('conversationPromptsList').innerHTML = prompts.map(pr => `
                <div class="p-2.5 rounded-lg bg-white/90 border border-amber-200/70">${pr}</div>
            `).join('');

            // 3. 360°-Vergleichstabelle rendern
            const tbody = document.getElementById('comparisonTableBody');
            tbody.innerHTML = keys.map(k => {
                const comp = COMPETENCIES[k];
                const s = selfLvls[k];
                const p = peerLvls[k];
                const c = coachLvls[k];

                const sEv = rec.assessments.self.evidences?.[k] || '';
                const pEv = rec.assessments.peer.evidences?.[k] || '';
                const cEv = rec.assessments.coach.evidences?.[k] || '';

                const maxDiff = Math.max(Math.abs(s - p), Math.abs(s - c), Math.abs(p - c));
                let deltaBadge = `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">Konsens (Δ ${maxDiff})</span>`;
                if (maxDiff === 1) {
                    deltaBadge = `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">Leichte Differenz (Δ 1)</span>`;
                } else if (maxDiff >= 2) {
                    deltaBadge = `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-semibold">Gesprächsanlass (Δ ${maxDiff})</span>`;
                }

                return `
                    <tr class="align-top hover:bg-slate-50/70">
                        <td class="p-3">
                            <div class="flex items-center gap-1.5 font-bold text-slate-900">
                                <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${comp.color}"></span>
                                <span>${comp.title}</span>
                            </div>
                            <div class="text-[11px] text-slate-400 mt-1">Kick-Off Start: Stufe ${rec.baselineLevels[k]}</div>
                        </td>
                        <td class="p-3 bg-orange-50/25">
                            <div class="font-bold text-orange-800">Stufe ${s} · ${comp.levels[s - 1].short}</div>
                            <p class="text-[11px] text-slate-600 mt-1">${sEv ? `„${escapeHtml(sEv)}“` : '<span class="italic text-slate-400">Noch kein Beleg</span>'}</p>
                        </td>
                        <td class="p-3 bg-emerald-50/25">
                            <div class="font-bold text-emerald-800">Stufe ${p} · ${comp.levels[p - 1].short}</div>
                            <p class="text-[11px] text-slate-600 mt-1">${pEv ? `„${escapeHtml(pEv)}“` : '<span class="italic text-slate-400">Noch kein Beleg</span>'}</p>
                        </td>
                        <td class="p-3 bg-indigo-50/25">
                            <div class="font-bold text-indigo-800">Stufe ${c} · ${comp.levels[c - 1].short}</div>
                            <p class="text-[11px] text-slate-600 mt-1">${cEv ? `„${escapeHtml(cEv)}“` : '<span class="italic text-slate-400">Noch kein Beleg</span>'}</p>
                        </td>
                        <td class="p-3">
                            ${deltaBadge}
                            <p class="text-[11px] text-slate-500 mt-1.5 leading-snug">${comp.levels[c - 1].scaffoldingTip}</p>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function renderComparisonRadarSvg(keys, selfLvls, peerLvls, coachLvls) {
            const svg = document.getElementById('comparisonRadarSvg');
            const cx = 210;
            const cy = 190;
            const maxR = 135;
            const n = keys.length;
            const angleStep = 360 / n;

            let html = '';

            // 5 konzentrische Gitter-Polygone
            for (let step = 1; step <= 5; step++) {
                const r = (maxR / 5) * step;
                const pts = keys.map((_, i) => {
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `${p.x},${p.y}`;
                }).join(' ');
                html += `<polygon points="${pts}" fill="${step % 2 === 1 ? '#f8fafc' : '#ffffff'}" stroke="#cbd5e1" stroke-width="1" />`;
            }

            // Achsen & Labels
            keys.forEach((k, i) => {
                const angle = i * angleStep;
                const end = polarToCartesian(cx, cy, maxR, angle);
                const lblPos = polarToCartesian(cx, cy, maxR + 22, angle);
                const comp = COMPETENCIES[k];
                html += `
                    <line x1="${cx}" y1="${cy}" x2="${end.x}" y2="${end.y}" stroke="#94a3b8" stroke-width="1" />
                    <text x="${lblPos.x}" y="${lblPos.y}" text-anchor="middle" dominant-baseline="central"
                          font-size="10.5" font-weight="700" fill="${comp.color}">
                        ${comp.shortTitle}
                    </text>
                `;
            });

            function buildPolygon(lvlsObj, strokeCol, fillCol, dash = '') {
                const pts = keys.map((k, i) => {
                    const val = lvlsObj[k] || 1;
                    const r = (maxR / 5) * val;
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `${p.x},${p.y}`;
                }).join(' ');
                const dots = keys.map((k, i) => {
                    const val = lvlsObj[k] || 1;
                    const r = (maxR / 5) * val;
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="${strokeCol}" stroke="#ffffff" stroke-width="1" />`;
                }).join('');
                return `
                    <polygon points="${pts}" fill="${fillCol}" fill-opacity="0.16" stroke="${strokeCol}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''} />
                    ${dots}
                `;
            }

            html += buildPolygon(selfLvls, '#FC6933', '#FC6933');
            html += buildPolygon(peerLvls, '#4D888E', '#4D888E', '4,2');
            html += buildPolygon(coachLvls, '#245A89', '#245A89');

            svg.innerHTML = html;
        }

        /**
         * JSON EXPORT / IMPORT / INSPEKTOR
         */
        function handleJsonExportClick() {
            if (state.perspective === 'coach') {
                toggleLulExportMenu();
            } else {
                triggerJsonDownload('single');
            }
        }

        function toggleLulExportMenu() {
            const menu = document.getElementById('lulExportMenu');
            if (!menu || !database) return;
            const isHidden = menu.classList.contains('hidden');
            if (isHidden) {
                const countBadge = document.getElementById('lulExportAllCount');
                if (countBadge) countBadge.textContent = database.students.length;

                const singleSelect = document.getElementById('lulExportSingleSelect');
                if (singleSelect) {
                    singleSelect.innerHTML = database.students.map(s => `
                        <option value="${escapeHtml(s.id)}">
                            ${escapeHtml(s.name)} (${escapeHtml(s.team || 'Ohne Team')})
                        </option>
                    `).join('');
                    if (database.activeStudentId) {
                        singleSelect.value = database.activeStudentId;
                    }
                }
                menu.classList.remove('hidden');
            } else {
                menu.classList.add('hidden');
            }
        }

        function closeLulExportMenu() {
            const menu = document.getElementById('lulExportMenu');
            if (menu) menu.classList.add('hidden');
        }

        function buildExportPayload(mode = 'single', targetStudentId = null) {
            persistWorkspaceToActiveRecord();
            const dateIso = new Date().toISOString();

            if (mode === 'all' && state.perspective === 'coach') {
                return {
                    payload: {
                        schemaVersion: database.schemaVersion || '1.2',
                        exportScope: 'all',
                        exportedByRole: 'coach',
                        institution: database.institution,
                        lastUpdated: dateIso,
                        totalSessions: database.totalSessions,
                        phasePlan: JSON.parse(JSON.stringify(database.phasePlan || [])),
                        topics: JSON.parse(JSON.stringify(database.topics || [])),
                        activeStudentId: database.activeStudentId,
                        students: JSON.parse(JSON.stringify(database.students))
                    },
                    fileLabel: 'Alle_SuS',
                    toastMsg: `Gesamte JSON-Datenbank (${database.students.length} Datensätze) exportiert.`
                };
            }

            const targetRec = (targetStudentId && state.perspective === 'coach')
                ? (database.students.find(s => s.id === targetStudentId) || getActiveStudentRecord())
                : getActiveStudentRecord();

            const cleanStudent = JSON.parse(JSON.stringify(targetRec));
            // Datenschutz: Passwörter sowie im Peer-Modus fremde Einschätzungen nicht im Einzel-Export mitgeben
            if (state.perspective !== 'coach') {
                delete cleanStudent.personalPassword;
                delete cleanStudent.peerPassword;
            }
            if (database.authMode === 'protected' && authSession?.role === 'peer' && cleanStudent.assessments) {
                delete cleanStudent.assessments.self;
                delete cleanStudent.assessments.coach;
                delete cleanStudent.coachingNotes;
            }

            const safeName = (cleanStudent.name || 'Schueler')
                .trim()
                .replace(/\s+/g, '_')
                .replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, '');

            return {
                payload: {
                    schemaVersion: database.schemaVersion || '1.3',
                    exportScope: 'single',
                    exportedByRole: state.perspective,
                    institution: database.institution,
                    lastUpdated: dateIso,
                    totalSessions: database.totalSessions,
                    phasePlan: JSON.parse(JSON.stringify(database.phasePlan || [])),
                    topics: cleanStudent.projectTitle ? [cleanStudent.projectTitle] : [],
                    activeStudentId: cleanStudent.id,
                    students: [cleanStudent]
                },
                fileLabel: safeName || 'Einzelstand',
                toastMsg: `JSON-Export für „${cleanStudent.name}“ gespeichert.`
            };
        }

        function triggerJsonDownload(mode = 'single', targetStudentId = null) {
            closeLulExportMenu();
            const { payload, fileLabel, toastMsg } = buildExportPayload(mode, targetStudentId);
            const jsonStr = JSON.stringify(payload, null, 2);
            const blob = new Blob([jsonStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const dateStamp = new Date().toISOString().slice(0, 10);
            a.href = url;
            a.download = `I2D_4K_${fileLabel}_${dateStamp}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast(toastMsg);
        }

        function exportDatabaseJson() {
            handleJsonExportClick();
        }

        function importDatabaseJson(event) {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (!imported || !Array.isArray(imported.students) || imported.students.length === 0) {
                        showToast('Ungültiges JSON-Format: Keine Schülerdatensätze gefunden.');
                        return;
                    }

                    const isSingleExport = imported.exportScope === 'single' || imported.students.length === 1;

                    // Im Passwortschutz-Modus darf nur die Lehrkraft neue Datensätze oder Fremddaten einspielen
                    if (database.authMode === 'protected' && authSession?.role !== 'coach') {
                        if (authSession?.role !== 'self' || !isSingleExport) {
                            showToast('Im Passwortschutz-Modus kann nur die eigene Selbsteinschätzung importiert werden.');
                            event.target.value = '';
                            return;
                        }
                        const incomingOwn = imported.students[0];
                        const ownRec = database.students.find(s => s.id === authSession.studentId);
                        if (ownRec && incomingOwn.assessments?.self) {
                            ownRec.assessments.self = incomingOwn.assessments.self;
                            if (Array.isArray(incomingOwn.methods)) ownRec.methods = incomingOwn.methods;
                            if (incomingOwn.reflections) ownRec.reflections = incomingOwn.reflections;
                            ensureStudentSessionStructures(ownRec);
                            saveDatabaseToStorage();
                            loadRecordIntoWorkspace(ownRec);
                            showToast(`Eigener Lernstand für „${ownRec.name}“ erfolgreich importiert.`);
                        }
                        event.target.value = '';
                        return;
                    }

                    // Wenn Lehrkraft eine Einzeldatei eines SuS importiert: gezielt in Klassendatenbank integrieren
                    if (state.perspective === 'coach' && isSingleExport) {
                        const incomingStu = imported.students[0];
                        ensureStudentSessionStructures(incomingStu);

                        let existingIdx = database.students.findIndex(s => s.id === incomingStu.id);
                        if (existingIdx === -1) {
                            existingIdx = database.students.findIndex(
                                s => s.name?.trim().toLowerCase() === incomingStu.name?.trim().toLowerCase() &&
                                     s.team?.trim().toLowerCase() === incomingStu.team?.trim().toLowerCase()
                            );
                        }

                        if (existingIdx !== -1) {
                            const existing = database.students[existingIdx];
                            incomingStu.id = existing.id;
                            incomingStu.personalPassword = incomingStu.personalPassword || existing.personalPassword;
                            incomingStu.peerPassword = incomingStu.peerPassword || existing.peerPassword;
                            incomingStu.peerReviewerName = incomingStu.peerReviewerName ?? existing.peerReviewerName;
                            database.students[existingIdx] = incomingStu;
                        } else {
                            database.students.push(incomingStu);
                        }

                        if (incomingStu.projectTitle) {
                            ensureDatabaseTopics();
                            if (!database.topics.includes(incomingStu.projectTitle)) {
                                database.topics.push(incomingStu.projectTitle);
                            }
                        }

                        database.activeStudentId = incomingStu.id;
                        ensureDatabaseAuthFields();
                        saveDatabaseToStorage();
                        loadRecordIntoWorkspace(incomingStu);
                        if (state.teacherSubView === 'cockpit') renderCockpitView();
                        if (state.teacherSubView === 'phases') renderPhasePlannerView();
                        if (state.teacherSubView === 'passwords') renderPasswordManagerView();
                        showToast(`Einzeldatensatz von „${incomingStu.name}“ in Klassendatenbank übernommen.`);
                    } else {
                        database = imported;
                        ensureDatabaseAuthFields();
                        ensureDatabasePhasePlan();
                        ensureDatabaseTopics();
                        saveDatabaseToStorage();
                        const active = getActiveStudentRecord();
                        loadRecordIntoWorkspace(active);
                        if (state.perspective === 'coach') {
                            if (state.teacherSubView === 'cockpit') renderCockpitView();
                            if (state.teacherSubView === 'phases') renderPhasePlannerView();
                            if (state.teacherSubView === 'passwords') renderPasswordManagerView();
                        }
                        showToast(
                            isSingleExport
                                ? `Eigener Datensatz (${database.students[0].name}) geladen.`
                                : `JSON-Datenbank geladen (${database.students.length} Datensätze)`
                        );
                    }
                } catch (err) {
                    showToast('Fehler beim Lesen der JSON-Datei.');
                }
                event.target.value = '';
            };
            reader.readAsText(file);
        }

        function toggleJsonPreview() {
            const box = document.getElementById('jsonPreviewBox');
            const btn = document.getElementById('toggleJsonPreviewBtn');
            const isHidden = box.classList.contains('hidden');
            if (isHidden) {
                box.classList.remove('hidden');
                btn.textContent = 'JSON ausblenden';
                refreshJsonPreviewIfOpen();
            } else {
                box.classList.add('hidden');
                btn.textContent = 'JSON anzeigen';
            }
        }

        function refreshJsonPreviewIfOpen() {
            const box = document.getElementById('jsonPreviewBox');
            const ta = document.getElementById('jsonRawTextarea');
            if (box && !box.classList.contains('hidden') && ta && database) {
                ta.value = JSON.stringify(database, null, 2);
            }
        }

        function copyJsonToClipboard() {
            const ta = document.getElementById('jsonRawTextarea');
            if (!ta) return;
            ta.select();
            document.execCommand('copy');
            showToast('JSON-Datenbank in die Zwischenablage kopiert.');
        }

        function resetDemoDatabase() {
            database = createInitialDatabase();
            saveDatabaseToStorage();
            renderTopicDropdown();
            loadRecordIntoWorkspace(getActiveStudentRecord());
            renderCockpitView();
            showToast('Beispieldatenbank wiederhergestellt.');
        }

        /**
         * PASSWORT- & ZUGANGSVERWALTUNG (REITER 3d: LEHRKRAFT)
         */
        function renderPasswordManagerView() {
            if (!database) return;
            ensureDatabaseAuthFields();

            const isProtected = database.authMode === 'protected';
            const statusHeading = document.getElementById('pwModeStatusHeading');
            const demoBtn = document.getElementById('pwCardModeDemoBtn');
            const protBtn = document.getElementById('pwCardModeProtBtn');
            const masterInput = document.getElementById('teacherMasterPasswordInput');

            if (statusHeading) {
                statusHeading.textContent = isProtected
                    ? '🔒 Passwortschutz aktiv (Schulbetrieb)'
                    : 'Vorführversion aktiv (Ohne Passwort)';
            }
            if (demoBtn && protBtn) {
                if (isProtected) {
                    demoBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';
                    protBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-xs transition';
                } else {
                    demoBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-orange-600 text-white shadow-xs transition';
                    protBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition';
                }
            }
            if (masterInput) {
                masterInput.value = database.teacherPassword || '123456';
            }

            const tbody = document.getElementById('passwordsTableBody');
            if (!tbody) return;

            tbody.innerHTML = database.students.map(s => `
                <tr class="hover:bg-slate-50/70 transition">
                    <td class="p-3">
                        <div class="font-bold text-slate-900">${escapeHtml(s.name)}</div>
                        <div class="text-[11px] text-slate-500">${escapeHtml(s.team || 'Ohne Team')} · ${escapeHtml(s.classGroup || '')}</div>
                    </td>
                    <td class="p-3 bg-orange-50/25">
                        <div class="flex items-center gap-1.5">
                            <input type="text" value="${escapeHtml(s.personalPassword || '')}"
                                   onchange="updateStudentPasswordField('${s.id}', 'personalPassword', this.value)"
                                   class="w-36 px-2.5 py-1.5 text-xs font-mono font-bold rounded-lg border border-orange-200 bg-white text-orange-950 focus:outline-none focus:border-orange-500">
                            <button onclick="regenerateStudentPassword('${s.id}', 'personalPassword')" title="Neues SuS-Passwort würfeln"
                                    class="px-2 py-1.5 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-900 text-xs font-bold transition">
                                🎲
                            </button>
                        </div>
                    </td>
                    <td class="p-3 bg-emerald-50/25">
                        <div class="flex items-center gap-1.5">
                            <input type="text" value="${escapeHtml(s.peerPassword || '')}"
                                   onchange="updateStudentPasswordField('${s.id}', 'peerPassword', this.value)"
                                   class="w-36 px-2.5 py-1.5 text-xs font-mono font-bold rounded-lg border border-emerald-200 bg-white text-emerald-950 focus:outline-none focus:border-emerald-500">
                            <button onclick="regenerateStudentPassword('${s.id}', 'peerPassword')" title="Neues Peer-Passwort würfeln"
                                    class="px-2 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold transition">
                                🎲
                            </button>
                        </div>
                    </td>
                    <td class="p-3">
                        <input type="text" value="${escapeHtml(s.peerReviewerName || '')}"
                               placeholder="z. B. Name des Peers"
                               onchange="updateStudentPasswordField('${s.id}', 'peerReviewerName', this.value)"
                               class="w-full max-w-[180px] px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-indigo-500">
                    </td>
                    <td class="p-3 text-right no-print">
                        <button onclick="copyStudentCredentials('${s.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition">
                            📋 Kopieren
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function updateTeacherMasterPassword() {
            const input = document.getElementById('teacherMasterPasswordInput');
            if (!input || !database) return;
            const nextPw = input.value.trim();
            if (!nextPw) {
                showToast('Das Lehrkraft-Passwort darf nicht leer sein.');
                input.value = database.teacherPassword || '123456';
                return;
            }
            database.teacherPassword = nextPw;
            saveDatabaseToStorage();
            showToast(`Lehrkraft-Passwort gespeichert (${nextPw}).`);
        }

        function updateStudentPasswordField(studentId, field, value) {
            if (!database) return;
            const rec = database.students.find(s => s.id === studentId);
            if (!rec) return;
            const trimmed = value.trim();

            if ((field === 'personalPassword' || field === 'peerPassword') && !trimmed) {
                showToast('Passwort darf nicht leer sein.');
                renderPasswordManagerView();
                return;
            }

            if (field === 'personalPassword' || field === 'peerPassword') {
                const collision = trimmed === database.teacherPassword || database.students.some(
                    s => (s.id !== studentId && (s.personalPassword === trimmed || s.peerPassword === trimmed)) ||
                         (s.id === studentId && field === 'personalPassword' && s.peerPassword === trimmed) ||
                         (s.id === studentId && field === 'peerPassword' && s.personalPassword === trimmed)
                );
                if (collision) {
                    showToast('Dieses Passwort ist bereits vergeben – bitte ein eindeutiges wählen.');
                    renderPasswordManagerView();
                    return;
                }
            }

            rec[field] = trimmed;
            saveDatabaseToStorage();
            showToast(`Zugangsdaten für ${rec.name} aktualisiert.`);
        }

        function regenerateStudentPassword(studentId, field) {
            if (!database) return;
            const rec = database.students.find(s => s.id === studentId);
            if (!rec) return;
            const newPw = field === 'peerPassword'
                ? generateDefaultPasswordForName(rec.name, 'peer')
                : generateDefaultPasswordForName(rec.name);
            rec[field] = newPw;
            saveDatabaseToStorage();
            renderPasswordManagerView();
            showToast(`Neues Passwort für ${rec.name}: ${newPw}`);
        }

        function copyTextToClipboardSafe(text, successMsg) {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            showToast(successMsg);
        }

        function copyStudentCredentials(studentId) {
            const rec = database?.students.find(s => s.id === studentId);
            if (!rec) return;
            const peerNote = rec.peerReviewerName ? ` (für ${rec.peerReviewerName})` : '';
            const slip = [
                `I2D 4K-Entwicklungstool – Zugangsdaten`,
                `Schüler:in: ${rec.name} (${rec.team || 'Ohne Team'})`,
                `1. Persönliches SuS-Passwort (eigene Seite): ${rec.personalPassword}`,
                `2. Peer-Feedback-Passwort${peerNote}: ${rec.peerPassword}`
            ].join('\n');
            copyTextToClipboardSafe(slip, `Zugangsdaten für ${rec.name} kopiert.`);
        }

        function copyAllCredentialsSummary() {
            if (!database) return;
            const lines = [
                `I2D 4K-Entwicklungstool – Klassen-Passwortliste`,
                `Lehrkraft-Portal: ${database.teacherPassword}`,
                `----------------------------------------`
            ];
            database.students.forEach(s => {
                lines.push(`${s.name} (${s.team || 'Ohne Team'}) | SuS-PW: ${s.personalPassword} | Peer-PW: ${s.peerPassword}${s.peerReviewerName ? ` [Peer: ${s.peerReviewerName}]` : ''}`);
            });
            copyTextToClipboardSafe(lines.join('\n'), 'Alle Zugangsdaten in die Zwischenablage kopiert.');
        }

        /**
         * TERMIN- & PHASENPLANER (REITER 3c: LEHRKRAFT)
         */
        function renderPhasePlannerView() {
            if (!database) return;
            ensureDatabasePhasePlan();

            const computed = computePhaseRanges();
            const assignedSum = computed.reduce((sum, p) => sum + p.sessions, 0);
            const targetTotal = database.totalSessions;

            const totalInput = document.getElementById('totalSessionsInput');
            if (totalInput) totalInput.value = targetTotal;

            // Bilanz-Anzeige & Abgleich-Button
            const summaryEl = document.getElementById('phaseAllocationSummary');
            const actionEl = document.getElementById('phaseAllocationAction');
            const diff = targetTotal - assignedSum;

            if (diff === 0) {
                summaryEl.innerHTML = `<span class="text-emerald-700">✓ Vollständig zugewiesen: ${assignedSum} von ${targetTotal} Terminen</span>`;
                actionEl.innerHTML = `<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold">Im Gleichgewicht</span>`;
            } else if (diff > 0) {
                summaryEl.innerHTML = `<span class="text-amber-800">Zugewiesen: ${assignedSum} von ${targetTotal} Terminen (noch ${diff} offen)</span>`;
                actionEl.innerHTML = `<button onclick="syncTotalToAssignedSessions()" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-semibold transition">Gesamtzahl auf ${assignedSum} setzen</button>`;
            } else {
                summaryEl.innerHTML = `<span class="text-rose-700">Zugewiesen: ${assignedSum} von ${targetTotal} Terminen (${Math.abs(diff)} über Plan)</span>`;
                actionEl.innerHTML = `<button onclick="syncTotalToAssignedSessions()" class="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-semibold transition">Gesamtzahl auf ${assignedSum} erhöhen</button>`;
            }

            // Proportionaler Zeitstrahl
            const barEl = document.getElementById('phaseTimelineBar');
            const legendEl = document.getElementById('phaseTimelineLegend');
            const baseTotal = Math.max(assignedSum, 1);

            barEl.innerHTML = computed.filter(p => p.sessions > 0).map(p => {
                const pct = ((p.sessions / baseTotal) * 100).toFixed(1);
                return `
                    <div style="width: ${pct}%; background-color: ${p.color};"
                         title="${escapeHtml(p.title)}: ${p.rangeLabel} (${p.sessions} Termine)"
                         class="h-full flex items-center justify-center text-[10px] font-bold text-white px-1 truncate border-r border-white/40 last:border-r-0 transition-all">
                        ${p.sessions >= 2 ? p.rangeLabel.replace('Termin ', 'T ') : p.sessions}
                    </div>
                `;
            }).join('');

            legendEl.innerHTML = computed.map(p => `
                <span class="inline-flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background-color: ${p.color}"></span>
                    <span>${escapeHtml(p.title)} (<strong>${p.sessions}</strong>)</span>
                </span>
            `).join('');

            // Phasen-Tabelle
            const tbody = document.getElementById('phasePlannerTableBody');
            tbody.innerHTML = computed.map((p, idx) => {
                const pct = assignedSum > 0 ? Math.round((p.sessions / assignedSum) * 100) : 0;
                return `
                    <tr class="hover:bg-slate-50/70 transition">
                        <td class="p-3 text-center">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-lg text-white font-bold text-xs" style="background-color: ${p.color}">
                                ${idx + 1}
                            </span>
                        </td>
                        <td class="p-3">
                            <input type="text"
                                   value="${escapeHtml(p.title)}"
                                   onchange="updatePhaseTitle(${idx}, this.value)"
                                   class="w-full px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-indigo-500">
                        </td>
                        <td class="p-3">
                            <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${p.sessions > 0 ? 'bg-slate-100 text-slate-800' : 'bg-slate-100 text-slate-400'}">
                                ${p.rangeLabel}
                            </span>
                        </td>
                        <td class="p-3">
                            <div class="inline-flex items-center gap-1.5">
                                <button onclick="stepPhaseSessions(${idx}, -1)" class="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-200 font-bold text-slate-700 transition">−</button>
                                <input type="number" min="0" max="200"
                                       value="${p.sessions}"
                                       onchange="updatePhaseSessions(${idx}, this.value)"
                                       class="w-16 px-2 py-1 text-center font-bold text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-indigo-500">
                                <button onclick="stepPhaseSessions(${idx}, 1)" class="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-200 font-bold text-slate-700 transition">+</button>
                            </div>
                        </td>
                        <td class="p-3 text-right font-semibold text-slate-600">
                            ${pct} %
                        </td>
                        <td class="p-3 text-center no-print">
                            ${computed.length > 1 ? `
                                <button onclick="removeProjectPhase(${idx})" title="Phase entfernen" class="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition">
                                    ✕
                                </button>
                            ` : '<span class="text-slate-300">–</span>'}
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function setTotalSessionsTarget(val) {
            const parsed = Math.max(1, Math.min(200, parseInt(val, 10) || 1));
            database.totalSessions = parsed;
            saveDatabaseToStorage();
            renderPhasePlannerView();
        }

        function applySessionPreset(total) {
            database.totalSessions = total;
            distributeSessionsProportionally();
            showToast(`Zeitrahmen auf ${total} Termine gesetzt und verteilt.`);
        }

        function distributeSessionsProportionally() {
            ensureDatabasePhasePlan();
            const target = Math.max(1, parseInt(database.totalSessions, 10) || 36);
            const phases = database.phasePlan;
            const currentSum = phases.reduce((s, p) => s + (parseInt(p.sessions, 10) || 0), 0);

            if (currentSum <= 0) {
                const base = Math.floor(target / phases.length);
                let rem = target % phases.length;
                phases.forEach(p => {
                    p.sessions = base + (rem > 0 ? 1 : 0);
                    if (rem > 0) rem--;
                });
            } else {
                // Largest-Remainder-Methode (Hamilton-Verfahren) für exakte Rundung
                const exact = phases.map(p => (p.sessions / currentSum) * target);
                const floored = exact.map(v => Math.floor(v));
                let remainder = target - floored.reduce((a, b) => a + b, 0);

                const remaindersWithIdx = exact
                    .map((v, idx) => ({ idx, rem: v - floored[idx] }))
                    .sort((a, b) => b.rem - a.rem);

                for (let i = 0; i < remainder; i++) {
                    floored[remaindersWithIdx[i].idx] += 1;
                }
                phases.forEach((p, idx) => {
                    p.sessions = floored[idx];
                });
            }

            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
            renderSessionSelector();
            renderGrowthTimelineChart();
        }

        function syncTotalToAssignedSessions() {
            const assignedSum = database.phasePlan.reduce((sum, p) => sum + (parseInt(p.sessions, 10) || 0), 0);
            database.totalSessions = Math.max(1, assignedSum);
            saveDatabaseToStorage();
            renderPhasePlannerView();
            showToast(`Gesamttermine auf ${database.totalSessions} angeglichen.`);
        }

        function updatePhaseTitle(idx, newTitle) {
            const clean = newTitle.trim();
            if (!clean || !database.phasePlan[idx]) return;
            database.phasePlan[idx].title = clean;
            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
        }

        function updatePhaseSessions(idx, newCount) {
            if (!database.phasePlan[idx]) return;
            const val = Math.max(0, Math.min(200, parseInt(newCount, 10) || 0));
            database.phasePlan[idx].sessions = val;
            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
        }

        function stepPhaseSessions(idx, delta) {
            if (!database.phasePlan[idx]) return;
            const current = parseInt(database.phasePlan[idx].sessions, 10) || 0;
            updatePhaseSessions(idx, Math.max(0, current + delta));
        }

        function addProjectPhase() {
            const nextNum = database.phasePlan.length + 1;
            database.phasePlan.push({
                id: 'phase_' + Date.now(),
                title: `${nextNum}. Neue Projektphase`,
                sessions: 2
            });
            database.totalSessions += 2;
            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
            showToast('Neue Projektphase hinzugefügt.');
        }

        function removeProjectPhase(idx) {
            if (database.phasePlan.length <= 1) return;
            const removed = database.phasePlan.splice(idx, 1)[0];
            database.totalSessions = Math.max(1, database.totalSessions - (removed?.sessions || 0));
            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
            showToast(`Phase „${removed.title}“ entfernt.`);
        }

        function resetPhasePlanToDefault() {
            database.totalSessions = 36;
            database.phasePlan = JSON.parse(JSON.stringify(DEFAULT_PHASE_PLAN));
            saveDatabaseToStorage();
            renderPhaseDropdown();
            renderPhasePlannerView();
            showToast('Standard-Phasenplan (36 Termine) wiederhergestellt.');
        }

        /**
         * HILFSFUNKTIONEN
         */
        function escapeHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        let toastTimeout = null;
        function showToast(msg) {
            const banner = document.getElementById('toastBanner');
            banner.textContent = msg;
            banner.classList.remove('hidden');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                banner.classList.add('hidden');
            }, 3000);
        }

        function renderAll() {
            renderSessionSelector();
            renderGrowthTimelineChart();
            renderRubricTable();
            renderStudentFeedbackBridge();
            renderMethodsGrid();
            renderGradeSection();
            renderRadarSvg();
        }

        /**
         * INNERES & ÄUSSERES FEEDBACK BRÜCKE (NUR FÜR SUS IN REITER 1)
         */
        function renderStudentFeedbackBridge() {
            const container = document.getElementById('studentFeedbackBridgeCard');
            if (!container) return;

            if (state.perspective !== 'self') {
                container.classList.add('hidden');
                container.innerHTML = '';
                return;
            }

            const rec = getActiveStudentRecord();
            if (!rec) return;
            ensureStudentSessionStructures(rec);

            container.classList.remove('hidden');
            const sessionNum = state.selectedSession;
            const unlocked = isSelfAssessmentCompleted(rec, sessionNum);
            const hasActivity = hasSelfSessionActivity(rec, sessionNum);
            const keys = getActiveCompKeys();

            const peerEff = getEffectiveSessionData(rec, 'peer', sessionNum);
            const coachEff = getEffectiveSessionData(rec, 'coach', sessionNum);
            const hasPeerData = Boolean(rec.assessments?.peer?.sessions?.[sessionNum]) ||
                Object.values(peerEff.evidences || {}).some(v => v && v.trim().length > 0);
            const hasCoachData = Boolean(rec.assessments?.coach?.sessions?.[sessionNum]) ||
                Object.values(coachEff.evidences || {}).some(v => v && v.trim().length > 0);

            if (!unlocked) {
                container.innerHTML = `
                    <div class="bg-white rounded-2xl border-2 border-orange-200 p-5 sm:p-6 shadow-sm space-y-4">
                        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div class="space-y-1.5">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-800">
                                        Schritt 1: Inneres Feedback zuerst
                                    </span>
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                                        🔒 Schritt 2: Äußeres Feedback wartet
                                    </span>
                                </div>
                                <h3 class="font-display font-bold text-base sm:text-lg text-slate-900">
                                    Deine eigene Einschätzung vor dem Blick von außen (Termin ${sessionNum})
                                </h3>
                                <p class="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                                    Damit dich fremde Bewertungen nicht beeinflussen, siehst du die Rückmeldungen deines <strong>Peers</strong> und deiner <strong>Lehrkraft</strong> erst, nachdem du dein eigenes <em>inneres Feedback</em> für Termin ${sessionNum} abgeschlossen hast.
                                </p>
                            </div>

                            <div class="flex flex-col items-stretch sm:items-end gap-2 shrink-0 no-print">
                                <button onclick="completeSelfAssessmentForSession()"
                                        class="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-display font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2">
                                    <span>✓ Inneres Feedback abschließen &amp; äußeres Feedback freischalten</span>
                                </button>
                                <span class="text-[11px] text-slate-500 text-center sm:text-right">
                                    ${hasActivity
                                        ? 'Deine Stufen & Belege für Termin ' + sessionNum + ' sind erfasst.'
                                        : 'Tipp: Prüfe oben deine Stufen & Praxisbelege und klicke dann auf Freischalten.'}
                                </span>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                            <div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-center justify-between gap-2">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">🤝</span>
                                    <div>
                                        <div class="font-bold text-emerald-950">Peer-Feedback (${escapeHtml(rec.peerReviewerName || 'Team')})</div>
                                        <div class="text-[11px] text-emerald-800">${hasPeerData ? 'Rückmeldung liegt bereit (noch verdeckt)' : 'Bereit zum Abgleich'}</div>
                                    </div>
                                </div>
                                <span class="px-2 py-0.5 rounded-lg bg-white border border-emerald-200 text-emerald-800 font-semibold text-[11px]">🔒 Verdeckt</span>
                            </div>

                            <div class="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200/80 flex items-center justify-between gap-2">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">🎓</span>
                                    <div>
                                        <div class="font-bold text-indigo-950">Lehrkraft-Feedback (Lernbegleitung)</div>
                                        <div class="text-[11px] text-indigo-800">${hasCoachData ? 'Rückmeldung liegt bereit (noch verdeckt)' : 'Bereit zum Abgleich'}</div>
                                    </div>
                                </div>
                                <span class="px-2 py-0.5 rounded-lg bg-white border border-indigo-200 text-indigo-800 font-semibold text-[11px]">🔒 Verdeckt</span>
                            </div>
                        </div>
                    </div>
                `;
                return;
            }

            // Zustand 2: Äußeres Feedback ist freigeschaltet
            const selfLvls = state.levels;
            const peerLvls = peerEff.levels;
            const coachLvls = coachEff.levels;

            const reflectionPrompts = [];
            keys.forEach(k => {
                const comp = COMPETENCIES[k];
                const s = selfLvls[k] || 1;
                const p = peerLvls[k] || 1;
                const c = coachLvls[k] || 1;
                const extAvg = (p + c) / 2;

                if (extAvg - s >= 0.8) {
                    reflectionPrompts.push(`<strong>Stärken-Entdeckung in ${comp.title}:</strong> Dein Peer (Stufe ${p}) und deine Lehrkraft (Stufe ${c}) schätzen dich hier stärker ein als du selbst (Stufe ${s}). Woran könnte das liegen?`);
                } else if (s - extAvg >= 0.8) {
                    reflectionPrompts.push(`<strong>Perspektiv-Check in ${comp.title}:</strong> Du siehst dich selbst auf Stufe ${s}, während Peer (${p}) und Lehrkraft (${c}) noch Entwicklungspotenzial sehen. Was brauchst du für den nächsten Schritt?`);
                }
            });

            if (reflectionPrompts.length === 0) {
                reflectionPrompts.push(`<strong>Stimmiges Selbst- und Fremdbild:</strong> Deine eigene Einschätzung stimmt in Termin ${sessionNum} weitgehend mit der Wahrnehmung von Peer und Lehrkraft überein. Welches Ziel setzt du dir für den nächsten Termin?`);
            }

            const existingReflection = rec.selfReflectionOnExternal?.[sessionNum] || '';
            const coachingNotesHtml = rec.coachingNotes
                ? `<div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs">
                       <div class="font-bold text-indigo-950 mb-0.5">📌 Gemeinsame Zielvereinbarung / Notiz der Lehrkraft:</div>
                       <p class="text-indigo-900 leading-relaxed">${escapeHtml(rec.coachingNotes)}</p>
                   </div>`
                : '';

            container.innerHTML = `
                <div class="bg-white rounded-2xl border-2 border-emerald-200 p-5 sm:p-6 shadow-sm space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                                    ✓ Inneres Feedback abgeschlossen · Äußeres Feedback freigeschaltet
                                </span>
                                <span class="text-xs text-slate-400">Termin ${sessionNum}</span>
                            </div>
                            <h3 class="font-display font-bold text-lg text-slate-900 mt-1">
                                360°-Spiegel: Dein inneres Bild im Vergleich mit Peer &amp; Lehrkraft
                            </h3>
                        </div>
                        <button onclick="reopenSelfAssessmentForSession()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition self-start sm:self-auto no-print">
                            🔒 Äußeres Feedback wieder verdecken
                        </button>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                        <div class="lg:col-span-5 flex flex-col items-center">
                            <svg id="studentComparisonRadarSvg" viewBox="0 0 420 380" class="w-full max-w-[340px] h-auto select-none" aria-label="Dein 360-Grad Vergleichsdiagramm"></svg>
                            <div class="flex flex-wrap justify-center gap-3 mt-1 text-xs">
                                <span class="inline-flex items-center gap-1.5 font-semibold text-orange-800">
                                    <span class="w-3 h-3 rounded-full bg-orange-500 inline-block"></span> Dein Bild (Innen)
                                </span>
                                <span class="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                                    <span class="w-3 h-3 rounded-full bg-emerald-600 inline-block"></span> Peer (Außen)
                                </span>
                                <span class="inline-flex items-center gap-1.5 font-semibold text-indigo-800">
                                    <span class="w-3 h-3 rounded-full bg-indigo-600 inline-block"></span> Lehrkraft (Außen)
                                </span>
                            </div>
                        </div>

                        <div class="lg:col-span-7 space-y-3">
                            <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2">
                                <div class="text-xs font-bold uppercase tracking-wider text-amber-900">
                                    🪞 Impulse aus dem Vergleich (Innen vs. Außen)
                                </div>
                                ${reflectionPrompts.map(p => `<div class="p-2.5 rounded-lg bg-white/90 border border-amber-200/70 text-xs text-slate-800 leading-relaxed">${p}</div>`).join('')}
                            </div>

                            ${coachingNotesHtml}

                            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                                <label class="block text-xs font-bold text-slate-800 mb-1">
                                    Meine Erkenntnis aus dem Abgleich (Inneres &amp; Äußeres Feedback für Termin ${sessionNum}):
                                </label>
                                <textarea rows="3" oninput="updateSelfExternalReflection(this.value)"
                                          class="w-full p-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-emerald-500"
                                          placeholder="Was überrascht dich? Was bestätigt dich? Was nimmst du dir für den nächsten Termin vor?">${escapeHtml(existingReflection)}</textarea>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            renderComparisonRadarSvgToTarget('studentComparisonRadarSvg', keys, selfLvls, peerLvls, coachLvls);
        }

        function renderComparisonRadarSvgToTarget(svgId, keys, selfLvls, peerLvls, coachLvls) {
            const svg = document.getElementById(svgId);
            if (!svg) return;
            const cx = 210;
            const cy = 190;
            const maxR = 135;
            const n = keys.length;
            const angleStep = 360 / n;

            let html = '';
            for (let step = 1; step <= 5; step++) {
                const r = (maxR / 5) * step;
                const pts = keys.map((_, i) => {
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `${p.x},${p.y}`;
                }).join(' ');
                html += `<polygon points="${pts}" fill="${step % 2 === 1 ? '#f8fafc' : '#ffffff'}" stroke="#cbd5e1" stroke-width="1" />`;
            }

            keys.forEach((k, i) => {
                const angle = i * angleStep;
                const end = polarToCartesian(cx, cy, maxR, angle);
                const lblPos = polarToCartesian(cx, cy, maxR + 22, angle);
                const comp = COMPETENCIES[k];
                html += `
                    <line x1="${cx}" y1="${cy}" x2="${end.x}" y2="${end.y}" stroke="#94a3b8" stroke-width="1" />
                    <text x="${lblPos.x}" y="${lblPos.y}" text-anchor="middle" dominant-baseline="central"
                          font-size="10.5" font-weight="700" fill="${comp.color}">
                        ${comp.shortTitle}
                    </text>
                `;
            });

            function buildPoly(lvlsObj, strokeCol, fillCol, dash = '') {
                const pts = keys.map((k, i) => {
                    const val = lvlsObj[k] || 1;
                    const r = (maxR / 5) * val;
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `${p.x},${p.y}`;
                }).join(' ');
                const dots = keys.map((k, i) => {
                    const val = lvlsObj[k] || 1;
                    const r = (maxR / 5) * val;
                    const p = polarToCartesian(cx, cy, r, i * angleStep);
                    return `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="${strokeCol}" stroke="#ffffff" stroke-width="1" />`;
                }).join('');
                return `
                    <polygon points="${pts}" fill="${fillCol}" fill-opacity="0.16" stroke="${strokeCol}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''} />
                    ${dots}
                `;
            }

            html += buildPoly(selfLvls, '#FC6933', '#FC6933');
            html += buildPoly(peerLvls, '#4D888E', '#4D888E', '4,2');
            html += buildPoly(coachLvls, '#245A89', '#245A89');

            svg.innerHTML = html;
        }

        // Initialisierung beim Laden der Seite
        window.addEventListener('DOMContentLoaded', () => {
            loadDatabaseFromStorage();
            initDraggableHud();
            const active = getActiveStudentRecord();
            loadRecordIntoWorkspace(active);
            switchRoleTab('self');
            applyAuthUiRestrictions();

            document.addEventListener('click', (e) => {
                const wrapper = document.getElementById('jsonExportWrapper');
                if (wrapper && !wrapper.contains(e.target)) {
                    closeLulExportMenu();
                }
            });
        });

        /**
         * DRUCKVORSCHAU & ROBUSTE DRUCKAUSGABE (FÜR IFRAME & BROWSER)
         */
        function buildPrintSheetInnerHtml() {
            const rec = getActiveStudentRecord();
            if (!rec) return '<p>Kein Datensatz ausgewählt.</p>';
            ensureStudentSessionStructures(rec);

            const keys = getActiveCompKeys();
            const sessionNum = state.selectedSession;
            const totalSessions = getTotalSessionsCount();
            const phaseInfo = getSessionPhaseInfo(sessionNum);
            const isCoach360 = state.perspective === 'coach' && state.teacherSubView === 'cockpit';
            const isSelfUnlocked = state.perspective === 'self' && isSelfAssessmentCompleted(rec, sessionNum);
            const showExternal = isCoach360 || isSelfUnlocked;

            const peerEff = showExternal ? getEffectiveSessionData(rec, 'peer', sessionNum) : null;
            const coachEff = showExternal ? getEffectiveSessionData(rec, 'coach', sessionNum) : null;

            const roleTitles = {
                self: 'Selbsteinschätzung (SuS)',
                peer: 'Peer-Feedback (Team / Hospitation)',
                coach: isCoach360 ? '360°-Reflexions- & Gesprächsbogen (Lehrkraft)' : 'Lernbegleitung (Lehrkraft)'
            };

            const todayStr = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

            // Aktuelles Kompass-SVG klonen und bereinigen
            const sourceSvgId = isCoach360 ? 'comparisonRadarSvg' : 'radarSvg';
            const sourceSvg = document.getElementById(sourceSvgId);
            const svgMarkup = sourceSvg ? sourceSvg.outerHTML.replace('class="w-full h-auto select-none radar-visual"', 'style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;"') : '';

            // Kompetenz-Zeilen aufbauen
            const compRowsHtml = keys.map(k => {
                const comp = COMPETENCIES[k];
                const currentLvl = isCoach360 ? (rec.assessments.self.levels[k] || 1) : (state.levels[k] || 1);
                const baseLvl = rec.baselineLevels[k] || 1;
                const lvlObj = comp.levels[currentLvl - 1];
                const diff = currentLvl - baseLvl;
                const diffStr = diff > 0 ? `+${diff}` : `${diff}`;
                const evidenceText = isCoach360
                    ? (rec.assessments.self.evidences?.[k] || '')
                    : (state.evidences[k] || '');

                let externalHtml = '';
                if (showExternal && peerEff && coachEff) {
                    const pLvl = peerEff.levels[k] || 1;
                    const cLvl = coachEff.levels[k] || 1;
                    const pEv = peerEff.evidences?.[k] || '';
                    const cEv = coachEff.evidences?.[k] || '';
                    externalHtml = `
                        <div class="mt-2 pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                            <div class="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200">
                                <strong class="text-emerald-900">Peer: Stufe ${pLvl} (${comp.levels[pLvl - 1].short})</strong>
                                <div class="text-slate-700 mt-0.5">${pEv ? `„${escapeHtml(pEv)}“` : '<span class="italic text-slate-400">Kein Kommentar</span>'}</div>
                            </div>
                            <div class="p-2 rounded-lg bg-indigo-50/70 border border-indigo-200">
                                <strong class="text-indigo-900">Lehrkraft: Stufe ${cLvl} (${comp.levels[cLvl - 1].short})</strong>
                                <div class="text-slate-700 mt-0.5">${cEv ? `„${escapeHtml(cEv)}“` : '<span class="italic text-slate-400">Kein Kommentar</span>'}</div>
                            </div>
                        </div>
                    `;
                }

                return `
                    <div class="print-avoid-break p-3.5 rounded-xl border border-slate-200 bg-slate-50/40">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <div class="flex items-center gap-2">
                                <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background-color:${comp.color};"></span>
                                <strong class="text-sm text-slate-900">${escapeHtml(comp.title)}</strong>
                                <span class="text-[11px] text-slate-500">(${escapeHtml(comp.modelName)})</span>
                            </div>
                            <div class="text-xs font-bold px-2.5 py-0.5 rounded-full border" style="background-color:${comp.lightBg};border-color:${comp.borderCol};color:${comp.textCol};">
                                Stufe ${currentLvl}: ${escapeHtml(lvlObj.label)} (Start T1: ${baseLvl} · Δ ${diffStr})
                            </div>
                        </div>
                        <p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(lvlObj.desc)}</p>
                        <div class="mt-1.5 text-xs text-slate-800">
                            <strong>Beleg / Beobachtung:</strong> ${evidenceText ? `„${escapeHtml(evidenceText)}“` : '<span class="italic text-slate-400">Noch nicht eingetragen</span>'}
                        </div>
                        ${externalHtml}
                    </div>
                `;
            }).join('');

            // Methoden-Übersicht
            const activeMethods = state.methods.filter(m => keys.includes(m.comp));
            const mastered = activeMethods.filter(m => m.status === 2).map(m => m.name);
            const practiced = activeMethods.filter(m => m.status === 1).map(m => m.name);

            // Optional Noten-Block
            let gradeBlockHtml = '';
            if (state.showGrades) {
                const { suggested } = calculateSuggestedGrade();
                const finalGrade = state.manualGrade !== null ? state.manualGrade : suggested;
                const rationale = document.getElementById('gradeRationaleText')?.value || state.gradeRationale || '';
                gradeBlockHtml = `
                    <div class="print-avoid-break p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-1.5">
                        <div class="flex items-center justify-between">
                            <h4 class="font-display font-bold text-sm text-indigo-950">4. Noten-Übersetzung (1–6)</h4>
                            <span class="px-3 py-1 rounded-lg bg-indigo-600 text-white font-display font-bold text-sm">
                                Note ${finalGrade} ${state.manualGrade === null ? '(System-Vorschlag)' : '(Festgelegt)'}
                            </span>
                        </div>
                        ${rationale ? `<p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(rationale)}</p>` : ''}
                    </div>
                `;
            }

            const dailyTxt = document.getElementById('dailyNote')?.value || rec.reflections?.daily || '';
            const failTxt = document.getElementById('failNote')?.value || rec.reflections?.fail || '';
            const peerTxt = document.getElementById('peerNote')?.value || rec.reflections?.peer || '';
            const selfExtRefl = rec.selfReflectionOnExternal?.[sessionNum] || '';
            const coachingNotes = rec.coachingNotes || '';

            return `
                <!-- Dokument-Kopf -->
                <div class="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                        <div class="text-xs font-bold uppercase tracking-wider text-orange-600">Innovation2Didactics (I2D) · 4K-Entwicklungstool</div>
                        <h2 class="font-display font-bold text-2xl text-slate-900 mt-0.5">${escapeHtml(rec.name)}</h2>
                        <p class="text-xs text-slate-600 mt-0.5">
                            <strong>Team:</strong> ${escapeHtml(rec.team || '–')} · <strong>Klasse/Kurs:</strong> ${escapeHtml(rec.classGroup || '–')} · <strong>Perspektive:</strong> ${escapeHtml(roleTitles[state.perspective])}
                        </p>
                    </div>
                    <div class="text-left sm:text-right text-xs text-slate-600 space-y-0.5">
                        <div><strong>Projektthema:</strong> ${escapeHtml(rec.projectTitle || '–')}</div>
                        <div><strong>Phase:</strong> ${escapeHtml(phaseInfo?.title || '–')}</div>
                        <div><strong>Stand:</strong> Termin ${sessionNum} von ${totalSessions} · Ausdruck vom ${todayStr}</div>
                    </div>
                </div>

                <!-- Visueller 4K-Kompass -->
                <div class="print-avoid-break rounded-2xl border border-slate-200 p-4 bg-slate-50/30">
                    <div class="text-center text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Visuelles 4K-Kompetenzprofil &amp; Methodenring (Termin ${sessionNum})
                    </div>
                    ${svgMarkup}
                </div>

                <!-- 1. Kompetenzentwicklung & Praxisbelege -->
                <div class="space-y-2.5">
                    <h3 class="font-display font-bold text-base text-slate-900 border-b border-slate-200 pb-1">
                        1. Kriteriengeleitetes 4K-Entwicklungsprofil &amp; Praxisbelege
                    </h3>
                    ${compRowsHtml}
                </div>

                <!-- 2. Methoden-Checkliste -->
                <div class="print-avoid-break p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2 text-xs">
                    <h3 class="font-display font-bold text-sm text-slate-900">2. Methoden-Checkliste (Scaffolding-Tracker)</h3>
                    <div><strong>★ Sicher angewendet (${mastered.length}):</strong> ${mastered.length ? escapeHtml(mastered.join(', ')) : '–'}</div>
                    <div><strong>✓ Erprobt (${practiced.length}):</strong> ${practiced.length ? escapeHtml(practiced.join(', ')) : '–'}</div>
                </div>

                <!-- 3. Reflexionen & Zielvereinbarungen -->
                <div class="print-avoid-break p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2 text-xs">
                    <h3 class="font-display font-bold text-sm text-slate-900">3. Projekttag-Reflexion &amp; Lernbegleitung</h3>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div class="p-2.5 rounded-lg bg-white border border-slate-200">
                            <strong class="text-amber-900">☀️ Daily Check-in:</strong>
                            <p class="text-slate-700 mt-1">${dailyTxt ? escapeHtml(dailyTxt) : '–'}</p>
                        </div>
                        <div class="p-2.5 rounded-lg bg-white border border-slate-200">
                            <strong class="text-rose-900">💡 Fail of the day:</strong>
                            <p class="text-slate-700 mt-1">${failTxt ? escapeHtml(failTxt) : '–'}</p>
                        </div>
                        <div class="p-2.5 rounded-lg bg-white border border-slate-200">
                            <strong class="text-sky-900">🤝 Peer-Hospitation:</strong>
                            <p class="text-slate-700 mt-1">${peerTxt ? escapeHtml(peerTxt) : '–'}</p>
                        </div>
                    </div>
                    ${selfExtRefl ? `<div class="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200 mt-2"><strong>Erkenntnis aus Innen-/Außen-Abgleich:</strong> ${escapeHtml(selfExtRefl)}</div>` : ''}
                    ${coachingNotes ? `<div class="p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-200 mt-2"><strong>Gemeinsame Zielvereinbarung (LuL &amp; SuS):</strong> ${escapeHtml(coachingNotes)}</div>` : ''}
                </div>

                ${gradeBlockHtml}
            `;
        }

        function buildStandalonePrintHtml(autoTriggerPrint = true) {
            const innerHtml = buildPrintSheetInnerHtml();
            const rec = getActiveStudentRecord();
            const title = rec ? `I2D 4K-Druckbogen – ${rec.name}` : 'I2D 4K-Druckbogen';
            return `<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>${escapeHtml(title)}</title>
    <style>${(document.getElementById('appCss') || {}).textContent || ''}</style>
    <style>
        body { color: #1d2330; background: #ffffff; }
        .print-avoid-break { break-inside: avoid; page-break-inside: avoid; }
        @media print {
            .no-print { display: none !important; }
            body { padding: 0 !important; }
        }
    </style>
</head>
<body class="p-6 max-w-4xl mx-auto space-y-5">
    <div class="no-print p-3 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-3">
        <span class="text-xs font-semibold">I2D 4K-Druckbogen bereit – drücke <strong>Strg + P</strong> / <strong>Cmd + P</strong> oder klicke rechts:</span>
        <button onclick="window.print()" class="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold">Jetzt drucken</button>
    </div>
    ${innerHtml}
    ${autoTriggerPrint ? '<script>window.onload = function() { setTimeout(function() { window.print(); }, 450); };<\/script>' : ''}
</body>
</html>`;
        }

        function openPrintPreview() {
            persistWorkspaceToActiveRecord();
            const modal = document.getElementById('printPreviewModal');
            const content = document.getElementById('printPreviewContent');
            if (!modal || !content) return;

            content.innerHTML = buildPrintSheetInnerHtml();
            modal.classList.remove('hidden');
            document.body.classList.add('is-printing-modal');
        }

        function closePrintPreview() {
            const modal = document.getElementById('printPreviewModal');
            if (modal) modal.classList.add('hidden');
            document.body.classList.remove('is-printing-modal');
        }

        function tryTriggerNativePrint() {
            const standaloneHtml = buildStandalonePrintHtml(true);
            try {
                const printWin = window.open('', '_blank', 'width=980,height=820');
                if (printWin && printWin.document) {
                    printWin.document.open();
                    printWin.document.write(standaloneHtml);
                    printWin.document.close();
                    printWin.focus();
                    return;
                }
            } catch (err) {
                console.warn('Popup-Druckfenster durch Sandbox eingeschränkt, nutze direkten Druck:', err);
            }

            try {
                window.print();
            } catch (err) {
                showToast('Direkter Druck blockiert – bitte „Druckbogen speichern (.html)“ nutzen.');
            }
        }

        function downloadStandalonePrintFile() {
            const rec = getActiveStudentRecord();
            const safeName = (rec?.name || 'Portfolio')
                .trim()
                .replace(/\s+/g, '_')
                .replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, '');
            const dateStamp = new Date().toISOString().slice(0, 10);
            const htmlContent = buildStandalonePrintHtml(true);

            const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `I2D_4K_Druckbogen_${safeName}_${dateStamp}.html`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast('Druckfertiger Portfolio-Bogen (.html) heruntergeladen.');
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const modal = document.getElementById('printPreviewModal');
                if (modal && !modal.classList.contains('hidden')) {
                    closePrintPreview();
                }
            }
        });
