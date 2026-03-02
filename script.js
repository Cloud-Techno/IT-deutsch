// ==================== DATA ====================
const data = {
    vocabulary: [
        // Network
        { id: 1, english: "router", german: "der Router", category: "network", example: "The router forwards packets to the correct destination.", exampleDe: "Der Router leitet Pakete an das richtige Ziel weiter." },
        { id: 2, english: "switch", german: "der Switch", category: "network", example: "The switch connects devices within a LAN.", exampleDe: "Der Switch verbindet Geräte innerhalb eines LANs." },
        { id: 3, english: "firewall", german: "die Firewall", category: "network", example: "The firewall blocks unauthorized access.", exampleDe: "Die Firewall blockiert unbefugten Zugriff." },
        { id: 4, english: "IP address", german: "die IP-Adresse", category: "network", example: "Each device needs a unique IP address.", exampleDe: "Jedes Gerät benötigt eine eindeutige IP-Adresse." },
        { id: 5, english: "subnet mask", german: "die Subnetzmaske", category: "network", example: "The subnet mask determines the network portion.", exampleDe: "Die Subnetzmaske bestimmt den Netzwerkanteil." },
        { id: 6, english: "DNS server", german: "der DNS-Server", category: "network", example: "The DNS server resolves domain names.", exampleDe: "Der DNS-Server löst Domainnamen auf." },
        { id: 7, english: "bandwidth", german: "die Bandbreite", category: "network", example: "We need more bandwidth for video conferencing.", exampleDe: "Wir benötigen mehr Bandbreite für Videokonferenzen." },
        { id: 8, english: "latency", german: "die Latenz", category: "network", example: "High latency affects application performance.", exampleDe: "Hohe Latenz beeinträchtigt die Anwendungsleistung." },
        { id: 9, english: "packet loss", german: "der Paketverlust", category: "network", example: "Packet loss causes poor call quality.", exampleDe: "Paketverlust verursacht schlechte Anrufqualität." },
        { id: 10, english: "VLAN", german: "das VLAN", category: "network", example: "VLANs segment network traffic logically.", exampleDe: "VLANs segmentieren den Netzwerkverkehr logisch." },
        { id: 11, english: "load balancer", german: "der Load Balancer", category: "network", example: "The load balancer distributes traffic evenly.", exampleDe: "Der Load Balancer verteilt den Verkehr gleichmäßig." },
        { id: 12, english: "proxy server", german: "der Proxy-Server", category: "network", example: "The proxy server caches frequently accessed content.", exampleDe: "Der Proxy-Server speichert häufig aufgerufene Inhalte." },

        // System
        { id: 13, english: "operating system", german: "das Betriebssystem", category: "system", example: "Linux is a popular operating system for servers.", exampleDe: "Linux ist ein beliebtes Betriebssystem für Server." },
        { id: 14, english: "kernel", german: "der Kernel", category: "system", example: "The kernel manages system resources.", exampleDe: "Der Kernel verwaltet Systemressourcen." },
        { id: 15, english: "process", german: "der Prozess", category: "system", example: "Each process has its own memory space.", exampleDe: "Jeder Prozess hat seinen eigenen Speicherbereich." },
        { id: 16, english: "thread", german: "der Thread", category: "system", example: "Multiple threads can run within a single process.", exampleDe: "Mehrere Threads können innerhalb eines Prozesses laufen." },
        { id: 17, english: "memory", german: "der Arbeitsspeicher", category: "system", example: "The server needs more memory for better performance.", exampleDe: "Der Server benötigt mehr Arbeitsspeicher für bessere Leistung." },
        { id: 18, english: "storage", german: "der Speicher", category: "system", example: "We need to expand the storage capacity.", exampleDe: "Wir müssen die Speicherkapazität erweitern." },
        { id: 19, english: "file system", german: "das Dateisystem", category: "system", example: "ext4 is a common file system in Linux.", exampleDe: "ext4 ist ein gängiges Dateisystem unter Linux." },
        { id: 20, english: "daemon", german: "der Daemon", category: "system", example: "The daemon runs in the background.", exampleDe: "Der Daemon läuft im Hintergrund." },
        { id: 21, english: "log file", german: "die Protokolldatei", category: "system", example: "Check the log files for errors.", exampleDe: "Überprüfen Sie die Protokolldateien auf Fehler." },
        { id: 22, english: "backup", german: "das Backup", category: "system", example: "Regular backups are essential for data safety.", exampleDe: "Regelmäßige Backups sind für die Datensicherheit unerlässlich." },
        { id: 23, english: "user account", german: "das Benutzerkonto", category: "system", example: "Create a new user account for the employee.", exampleDe: "Erstellen Sie ein neues Benutzerkonto für den Mitarbeiter." },
        { id: 24, english: "permission", german: "die Berechtigung", category: "system", example: "Set appropriate permissions for the directory.", exampleDe: "Legen Sie entsprechende Berechtigungen für das Verzeichnis fest." },

        // Cloud
        { id: 25, english: "virtual machine", german: "die virtuelle Maschine", category: "cloud", example: "Deploy a new virtual machine in Azure.", exampleDe: "Stellen Sie eine neue virtuelle Maschine in Azure bereit." },
        { id: 26, english: "container", german: "der Container", category: "cloud", example: "Docker containers provide consistent environments.", exampleDe: "Docker-Container bieten konsistente Umgebungen." },
        { id: 27, english: "scalability", german: "die Skalierbarkeit", category: "cloud", example: "Cloud services offer excellent scalability.", exampleDe: "Cloud-Dienste bieten hervorragende Skalierbarkeit." },
        { id: 28, english: "availability", german: "die Verfügbarkeit", category: "cloud", example: "We guarantee 99.9% availability.", exampleDe: "Wir garantieren 99,9% Verfügbarkeit." },
        { id: 29, english: "instance", german: "die Instanz", category: "cloud", example: "Launch a new instance in the cloud.", exampleDe: "Starten Sie eine neue Instanz in der Cloud." },
        { id: 30, english: "bucket", german: "der Bucket", category: "cloud", example: "Store the files in an S3 bucket.", exampleDe: "Speichern Sie die Dateien in einem S3-Bucket." },
        { id: 31, english: "region", german: "die Region", category: "cloud", example: "Choose the nearest region for lower latency.", exampleDe: "Wählen Sie die nächstgelegene Region für niedrigere Latenz." },
        { id: 32, english: "availability zone", german: "die Verfügbarkeitszone", category: "cloud", example: "Distribute resources across availability zones.", exampleDe: "Verteilen Sie Ressourcen über Verfügbarkeitszonen." },
        { id: 33, english: "auto-scaling", german: "die Auto-Skalierung", category: "cloud", example: "Enable auto-scaling for peak loads.", exampleDe: "Aktivieren Sie Auto-Skalierung für Spitzenlasten." },
        { id: 34, english: "serverless", german: "serverlos", category: "cloud", example: "Serverless functions reduce operational overhead.", exampleDe: "Serverlose Funktionen reduzieren den Betriebsaufwand." },
        { id: 35, english: "infrastructure", german: "die Infrastruktur", category: "cloud", example: "Infrastructure as Code automates deployments.", exampleDe: "Infrastructure as Code automatisiert Bereitstellungen." },
        { id: 36, english: "resource group", german: "die Ressourcengruppe", category: "cloud", example: "Organize resources in logical groups.", exampleDe: "Organisieren Sie Ressourcen in logischen Gruppen." },

        // DevOps
        { id: 37, english: "pipeline", german: "die Pipeline", category: "devops", example: "The CI/CD pipeline automates deployments.", exampleDe: "Die CI/CD-Pipeline automatisiert Bereitstellungen." },
        { id: 38, english: "deployment", german: "die Bereitstellung", category: "devops", example: "The deployment was successful.", exampleDe: "Die Bereitstellung war erfolgreich." },
        { id: 39, english: "repository", german: "das Repository", category: "devops", example: "Clone the repository to your local machine.", exampleDe: "Klonen Sie das Repository auf Ihren lokalen Computer." },
        { id: 40, english: "branch", german: "der Branch", category: "devops", example: "Create a new branch for the feature.", exampleDe: "Erstellen Sie einen neuen Branch für das Feature." },
        { id: 41, english: "merge request", german: "die Merge-Anfrage", category: "devops", example: "Submit a merge request for code review.", exampleDe: "Reichen Sie eine Merge-Anfrage für die Code-Überprüfung ein." },
        { id: 42, english: "build", german: "der Build", category: "devops", example: "The build failed due to compilation errors.", exampleDe: "Der Build ist aufgrund von Kompilierungsfehlern fehlgeschlagen." },
        { id: 43, english: "test coverage", german: "die Testabdeckung", category: "devops", example: "Increase test coverage to 80%.", exampleDe: "Erhöhen Sie die Testabdeckung auf 80%." },
        { id: 44, english: "monitoring", german: "die Überwachung", category: "devops", example: "Monitoring helps detect issues early.", exampleDe: "Überwachung hilft, Probleme frühzeitig zu erkennen." },
        { id: 45, english: "alert", german: "die Warnung", category: "devops", example: "Configure alerts for critical metrics.", exampleDe: "Konfigurieren Sie Warnungen für kritische Metriken." },
        { id: 46, english: "incident", german: "der Vorfall", category: "devops", example: "Document the incident for post-mortem analysis.", exampleDe: "Dokumentieren Sie den Vorfall für die Post-Mortem-Analyse." },
        { id: 47, english: "configuration", german: "die Konfiguration", category: "devops", example: "Update the configuration file.", exampleDe: "Aktualisieren Sie die Konfigurationsdatei." },
        { id: 48, english: "orchestration", german: "die Orchestrierung", category: "devops", example: "Kubernetes handles container orchestration.", exampleDe: "Kubernetes übernimmt die Container-Orchestrierung." }
    ],
    readings: [
        {
            id: 1,
            title: "Network Infrastructure Design",
            category: "network",
            germanTitle: "Netzwerkinfrastruktur-Design",
            difficulty: "B2",
            readTime: "5 min",
            vocabulary: [
                { german: "die Netzwerkinfrastruktur", english: "network infrastructure" },
                { german: "der Netzwerkverkehr", english: "network traffic" },
                { german: "die Redundanz", english: "redundancy" },
                { german: "der Ausfall", english: "failure/outage" },
                { german: "die Fehlertoleranz", english: "fault tolerance" }
            ],
            germanText: `Bei der Planung einer modernen Netzwerkinfrastruktur müssen Systemadministratoren mehrere kritische Faktoren berücksichtigen. Die Netzwerkinfrastruktur bildet das Rückgrat jedes Unternehmens und bestimmt maßgeblich die Performance aller Anwendungen.

Ein zentraler Aspekt ist die Redundanz. Durch den Einsatz redundanter Netzwerkpfade und Ausfallwechsel-Systeme können Ausfälle minimiert werden. Wenn ein Switch ausfällt, übernimmt automatisch ein anderer die Datenweiterleitung. Dies gewährleistet eine hohe Verfügbarkeit der Netzwerkdienste.

Die Segmentierung des Netzwerkverkehrs durch VLANs verbessert sowohl die Sicherheit als auch die Performance. Jede Abteilung erhält ihr eigenes VLAN, wodurch der Broadcast-Verkehr reduziert wird. Zusätzlich erleichtert diese Struktur die Implementierung von Sicherheitsrichtlinien.

Für die Überwachung der Netzwerkperformance kommen Monitoring-Tools zum Einsatz, die wichtige Metriken wie Bandbreitennutzung, Latenz and Paketverlust erfassen. Bei Überschreitung definierter Schwellenwerte senden diese Systeme automatische Warnungen an das Administrator-Team.`,
            englishTranslation: `When planning a modern network infrastructure, system administrators must consider several critical factors. The network infrastructure forms the backbone of every company and significantly determines the performance of all applications.

A central aspect is redundancy. By using redundant network paths and failover systems, outages can be minimized. If one switch fails, another automatically takes over data forwarding. This ensures high availability of network services.

Segmentation of network traffic through VLANs improves both security and performance. Each department receives its own VLAN, which reduces broadcast traffic. Additionally, this structure facilitates the implementation of security policies.

For monitoring network performance, monitoring tools are used that capture important metrics such as bandwidth utilization, latency, and packet loss. When defined threshold values are exceeded, these systems send automatic alerts to the administrator team.`
        },
        {
            id: 2,
            title: "Linux Server Administration",
            category: "system",
            germanTitle: "Linux-Server-Administration",
            difficulty: "B2",
            readTime: "6 min",
            vocabulary: [
                { german: "die Befehlszeile", english: "command line" },
                { german: "das Benutzerkonto", english: "user account" },
                { german: "die Zugriffskontrolle", english: "access control" },
                { german: "die Systemleistung", english: "system performance" },
                { german: "die Fehlerbehebung", english: "troubleshooting" }
            ],
            germanText: `Die effektive Verwaltung von Linux-Servern erfordert fundierte Kenntnisse der Befehlszeile und der Systemarchitektur. Systemadministratoren nutzen täglich verschiedene Werkzeuge zur Überwachung und Wartung ihrer Systeme.

Ein wesentlicher Aufgabenbereich ist das Benutzermanagement. Das Erstellen und Verwalten von Benutzerkonten erfolgt typischerweise über Befehle wie useradd und usermod. Dabei müssen Administratoren auch die entsprechenden Berechtigungen und Gruppenmitgliedschaften konfigurieren.

Die Systemleistung steht unter ständiger Beobachtung. Mit Tools wie top, htop und iotop können Administratoren Ressourcenverbrauch in Echtzeit überwachen. Die Identifikation von Prozessen mit hoher CPU- oder Speicherauslastung ermöglicht gezielte Optimierungsmaßnahmen.

Protokolldateien liefern wertvolle Informationen für die Fehlerbehebung. Das Systemd-Journal und traditionelle Log-Dateien im Verzeichnis /var/log dokumentieren Systemereignisse, Anwendungsfehler und Sicherheitsvorfälle. Die systematische Analyse dieser Aufzeichnungen ist unverzichtbar für die Diagnose von Problemen.

Automatisierung spielt eine zunehmend wichtige Rolle. Durch Shell-Skripte und Konfigurationsmanagement-Tools wie Ansible können wiederkehrende Aufgaben standardisiert und effizient ausgeführt werden.`,
            englishTranslation: `Effective management of Linux servers requires in-depth knowledge of the command line and system architecture. System administrators use various tools daily for monitoring and maintaining their systems.

An essential task area is user management. Creating and managing user accounts typically occurs through commands like useradd and usermod. Administrators must also configure appropriate permissions and group memberships.

System performance is under constant observation. With tools like top, htop, and iotop, administrators can monitor resource usage in real-time. Identifying processes with high CPU or memory usage enables targeted optimization measures.

Log files provide valuable information for troubleshooting. The systemd journal and traditional log files in the /var/log directory document system events, application errors, and security incidents. Systematic analysis of these records is indispensable for diagnosing problems.

Automation plays an increasingly important role. Through shell scripts and configuration management tools like Ansible, recurring tasks can be standardized and executed efficiently.`
        },
        {
            id: 3,
            title: "Cloud Migration Strategy",
            category: "cloud",
            germanTitle: "Cloud-Migrationsstrategie",
            difficulty: "B2",
            readTime: "7 min",
            vocabulary: [
                { german: "die Cloud-Migration", english: "cloud migration" },
                { german: "die Kostenoptimierung", english: "cost optimization" },
                { german: "die Datenübertragung", english: "data transfer" },
                { german: "der Migrationspfad", english: "migration path" },
                { german: "die Hybrid-Cloud", english: "hybrid cloud" }
            ],
            germanText: `Die Migration von Anwendungen in die Cloud erfordert eine sorgfältige Planung und strategische Vorgehensweise. Unternehmen müssen verschiedene Aspekte berücksichtigen, um eine erfolgreiche Cloud-Migration zu gewährleisten.

Zunächst erfolgt die Bewertung der vorhandenen Anwendungen. Nicht alle Workloads eignen sich gleichermaßen für die Cloud. Kritische Anwendungen mit hohen Compliance-Anforderungen verbleiben möglicherweise in einer privaten Cloud oder On-Premise-Umgebung, während andere problemlos in öffentliche Cloud-Umgebungen migriert werden können.

Die Wahl des richtigen Migrationspfads ist entscheidend. Es gibt verschiedene Strategien: Rehosting verschiebt Anwendungen ohne Veränderungen, während Refactoring Anwendungen für die Cloud optimiert. Replatforming bietet einen Mittelweg durch gezielte Anpassungen.

Kostenoptimierung beginnt vor der Migration. Durch die Analyse der aktuellen Ressourcennutzung können Unternehmen die passende Cloud-Instanzgröße auswählen. Reserved Instances und Savings Plans bieten erhebliche Preisvorteile für vorhersehbare Workloads.

Die Datenübertragung stellt oft eine Herausforderung dar. Bei großen Datenmengen kann die physische Datenübertragung durch spezielle Transfer-Appliances schneller und kostengünstiger sein als die Übertragung über das Internet.

Sicherheit und Compliance dürfen nicht vernachlässigt werden. Die Implementierung entsprechender Sicherheitskontrollen und die Einhaltung regulatorischer Vorgaben sind während des gesamten Migrationsprozesses sicherzustellen.`,
            englishTranslation: `Migrating applications to the cloud requires careful planning and a strategic approach. Companies must consider various aspects to ensure a successful cloud migration.

First, the assessment of existing applications takes place. Not all workloads are equally suitable for the cloud. Critical applications with high compliance requirements may remain in a private cloud or on-premise environment, while others can be migrated to public cloud environments without issues.

Choosing the right migration path is crucial. There are various strategies: Rehosting moves applications without changes, while refactoring optimizes applications for the cloud. Replatforming offers a middle ground through targeted adjustments.

Cost optimization begins before migration. By analyzing current resource usage, companies can select the appropriate cloud instance size. Reserved Instances and Savings Plans offer significant price advantages for predictable workloads.

Data transfer often presents a challenge. For large amounts of data, physical data transfer through special transfer appliances can be faster and more cost-effective than transmission over the Internet.

Security and compliance must not be neglected. The implementation of appropriate security controls and compliance with regulatory requirements must be ensured throughout the entire migration process.`
        },
        {
            id: 4,
            title: "DevOps Best Practices",
            category: "devops",
            germanTitle: "DevOps-Best-Practices",
            difficulty: "B2",
            readTime: "6 min",
            vocabulary: [
                { german: "die Continuous Integration", english: "continuous integration" },
                { german: "die Bereitstellungsumgebung", english: "deployment environment" },
                { german: "der Code-Review", english: "code review" },
                { german: "die Automatisierung", english: "automation" },
                { german: "das Feedback", english: "feedback" }
            ],
            germanText: `DevOps vereint Entwicklung und Betrieb, um die Softwarebereitstellung zu beschleunigen und die Qualität zu verbessern. Die Implementierung bewährter DevOps-Praktiken erfordert kulturelle Veränderungen und technische Investitionen.

Continuous Integration bildet die Grundlage moderner Softwareentwicklung. Entwickler integrieren ihren Code mehrmals täglich in ein gemeinsames Repository. Automatisierte Builds und Tests validieren jede Änderung und erkennen Probleme frühzeitig. Dies reduziert Integrationsprobleme und beschleunigt die Entwicklungszyklen.

Continuous Delivery erweitert diesen Ansatz durch die Automatisierung der Bereitstellung. Jede Änderung, die die Tests besteht, kann mit einem Klick in die Produktionsumgebung überführt werden. Dies erfordert eine robuste Pipeline-Architektur und umfassende Testautomatisierung.

Infrastruktur als Code revolutioniert das Infrastrukturmanagement. Konfigurationsdateien definieren die gesamte Infrastruktur, die dann versioniert und wiederholt bereitgestellt werden kann. Tools wie Terraform und Ansible ermöglichen konsistente und nachvollziehbare Infrastrukturänderungen.

Monitoring und Logging sind für den Betrieb unerlässlich. Moderne Observability-Plattformen kombinieren Metriken, Logs und Traces, um ein umfassendes Bild der Systemgesundheit zu liefern. Bei Störungen ermöglichen diese Daten eine schnelle Ursachenanalyse.

Die Kultur der kontinuierlichen Verbesserung bildet das Fundament erfolgreicher DevOps-Teams. Regelmäßige Retrospektiven und offene Kommunikation fördern das Lernen aus Fehlern und die stetige Optimierung der Prozesse.`,
            englishTranslation: `DevOps unites development and operations to accelerate software delivery and improve quality. Implementing proven DevOps practices requires cultural changes and technical investments.

Continuous Integration forms the foundation of modern software development. Developers integrate their code into a shared repository multiple times daily. Automated builds and tests validate each change and detect problems early. This reduces integration issues and accelerates development cycles.

Continuous Delivery extends this approach through deployment automation. Every change that passes tests can be deployed to the production environment with one click. This requires a robust pipeline architecture and comprehensive test automation.

Infrastructure as Code revolutionizes infrastructure management. Configuration files define the entire infrastructure, which can then be versioned and repeatedly deployed. Tools like Terraform and Ansible enable consistent and traceable infrastructure changes.

Monitoring and logging are essential for operations. Modern observability platforms combine metrics, logs, and traces to provide a comprehensive picture of system health. During incidents, this data enables rapid root cause analysis.

The culture of continuous improvement forms the foundation of successful DevOps teams. Regular retrospectives and open communication promote learning from mistakes and continuous optimization of processes.`
        }
    ]
};

// ==================== STATE ====================
let currentCategory = 'all';
let currentReadingCategory = 'all';
let learnedVocab = JSON.parse(localStorage.getItem('learnedVocab') || '[]');
let readArticles = JSON.parse(localStorage.getItem('readArticles') || '[]');

// Quiz state
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizScore = 0;
let answeredCurrent = false;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initVocabulary();
    initReadings();
    initQuiz();
    initRevealAnimations();
    updateProgress();
    updateStats();
});

// ==================== NAVIGATION ====================
function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const target = link.dataset.nav;
            switchTab(target);
        });
    });
}

function switchTab(tabId) {
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.nav === tabId);
    });

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === tabId);
    });

    // Trigger reveal animations
    setTimeout(() => {
        document.querySelectorAll(`#${tabId} .reveal`).forEach(el => {
            el.classList.add('visible');
        });
    }, 100);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== VOCABULARY ====================
function initVocabulary() {
    renderVocabulary(data.vocabulary);

    // Category filters
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderVocabulary(filterVocabulary());
        });
    });

    // Search
    document.getElementById('vocabSearch').addEventListener('input', (e) => {
        renderVocabulary(filterVocabulary());
    });
}

function filterVocabulary() {
    const searchTerm = document.getElementById('vocabSearch').value.toLowerCase();
    return data.vocabulary.filter(vocab => {
        const matchesCategory = currentCategory === 'all' || vocab.category === currentCategory;
        const matchesSearch = vocab.english.toLowerCase().includes(searchTerm) ||
            vocab.german.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

function renderVocabulary(vocabList) {
    const grid = document.getElementById('vocabGrid');
    grid.innerHTML = vocabList.map(vocab => `
        <div class="vocab-card reveal visible" data-id="${vocab.id}" onclick="flipCard(this, ${vocab.id})">
            <div class="vocab-card-inner">
                <div class="vocab-front">
                    <span class="text-xs uppercase tracking-wider text-[var(--accent-cyan)] mb-2">${vocab.category}</span>
                    <span class="text-xl font-semibold">${vocab.english}</span>
                    <span class="text-sm text-[var(--text-muted)] mt-4">Click to reveal</span>
                </div>
                <div class="vocab-back">
                    <span class="text-xl font-semibold text-[var(--accent-green)]">${vocab.german}</span>
                    <span class="text-sm text-[var(--text-secondary)] mt-3 text-center">${vocab.exampleDe}</span>
                    ${learnedVocab.includes(vocab.id) ? '<span class="absolute top-2 right-2 text-[var(--accent-green)]">✓</span>' : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function flipCard(card, id) {
    card.classList.toggle('flipped');

    if (card.classList.contains('flipped') && !learnedVocab.includes(id)) {
        learnedVocab.push(id);
        localStorage.setItem('learnedVocab', JSON.stringify(learnedVocab));
        updateProgress();
    }
}

// ==================== READINGS ====================
function initReadings() {
    renderReadings(data.readings);

    document.querySelectorAll('[data-reading-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-reading-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentReadingCategory = btn.dataset.readingCategory;
            renderReadings(filterReadings());
        });
    });
}

function filterReadings() {
    return data.readings.filter(reading =>
        currentReadingCategory === 'all' || reading.category === currentReadingCategory
    );
}

function renderReadings(readings) {
    const list = document.getElementById('readingList');
    list.innerHTML = readings.map(reading => `
        <div class="reveal visible card p-6 cursor-pointer" onclick="openReading(${reading.id})">
            <div class="flex items-start justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="px-3 py-1 rounded-full text-xs font-medium bg-[var(--glow-green)] text-[var(--accent-green)]">${reading.category}</span>
                        <span class="text-sm text-[var(--text-muted)]">${reading.difficulty}</span>
                        <span class="text-sm text-[var(--text-muted)]">${reading.readTime}</span>
                        ${readArticles.includes(reading.id) ? '<span class="text-[var(--accent-green)]">✓ Read</span>' : ''}
                    </div>
                    <h3 class="text-xl font-semibold mb-2">${reading.title}</h3>
                    <p class="text-[var(--text-secondary)] text-sm">${reading.germanTitle}</p>
                    <p class="text-[var(--text-muted)] text-sm mt-2">${reading.vocabulary.length} key vocabulary terms</p>
                </div>
                <svg class="w-6 h-6 text-[var(--text-muted)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </div>
        </div>
    `).join('');
}

function openReading(id) {
    const reading = data.readings.find(r => r.id === id);
    if (!reading) return;

    if (!readArticles.includes(id)) {
        readArticles.push(id);
        localStorage.setItem('readArticles', JSON.stringify(readArticles));
        updateProgress();
    }

    // Create highlighted text
    let highlightedText = reading.germanText;
    reading.vocabulary.forEach(vocab => {
        const regex = new RegExp(`(${vocab.german.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        highlightedText = highlightedText.replace(regex, `<span class="highlight" data-english="${vocab.english}">$1</span>`);
    });

    document.getElementById('modalTitle').textContent = `${reading.title} - ${reading.germanTitle}`;
    document.getElementById('modalContent').innerHTML = `
        <div class="mb-6">
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">Key Vocabulary</h4>
            <div class="flex flex-wrap gap-2">
                ${reading.vocabulary.map(v => `
                    <span class="px-3 py-1 bg-[var(--bg-elevated)] rounded-full text-sm">
                        <span class="text-[var(--accent-green)]">${v.german}</span>
                        <span class="text-[var(--text-muted)]"> - ${v.english}</span>
                    </span>
                `).join('')}
            </div>
        </div>
        
        <div class="mb-6">
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">German Text</h4>
            <div class="terminal">
                <div class="terminal-header">
                    <div class="terminal-dot bg-red-500"></div>
                    <div class="terminal-dot bg-yellow-500"></div>
                    <div class="terminal-dot bg-green-500"></div>
                    <span class="ml-2 text-sm text-[var(--text-muted)]">${reading.germanTitle}</span>
                </div>
                <div class="terminal-body reading-text text-[var(--text-primary)]">
                    ${highlightedText.split('\n').map(p => `<p class="mb-4">${p}</p>`).join('')}
                </div>
            </div>
        </div>
        
        <div>
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">English Translation</h4>
            <div class="text-[var(--text-secondary)] leading-relaxed">
                ${reading.englishTranslation.split('\n').map(p => `<p class="mb-4">${p}</p>`).join('')}
            </div>
        </div>
    `;

    document.getElementById('readingModal').classList.add('active');

    // Add tooltip listeners
    document.querySelectorAll('.highlight').forEach(el => {
        el.addEventListener('mouseenter', showTooltip);
        el.addEventListener('mouseleave', hideTooltip);
    });

    renderReadings(filterReadings());
}

function closeModal() {
    document.getElementById('readingModal').classList.remove('active');
}

function showTooltip(e) {
    const tooltip = document.getElementById('tooltip');
    const english = e.target.dataset.english;
    tooltip.textContent = english;
    tooltip.style.left = e.pageX + 10 + 'px';
    tooltip.style.top = e.pageY + 10 + 'px';
    tooltip.classList.add('visible');
}

function hideTooltip() {
    document.getElementById('tooltip').classList.remove('visible');
}

// ==================== QUIZ ====================
function initQuiz() {
    startQuiz();
}

function startQuiz() {
    // Shuffle and pick questions
    const shuffled = [...data.vocabulary].sort(() => Math.random() - 0.5);
    quizQuestions = shuffled.slice(0, 10);
    currentQuestionIndex = 0;
    quizScore = 0;
    answeredCurrent = false;

    document.getElementById('quizContainer').classList.remove('hidden');
    document.getElementById('quizComplete').classList.add('hidden');
    updateQuizDisplay();
}

function updateQuizDisplay() {
    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    document.getElementById('score').textContent = quizScore;
    document.getElementById('quizProgress').style.width = ((currentQuestionIndex + 1) / quizQuestions.length * 100) + '%';

    // Generate options
    const correctAnswer = question.german;
    const otherOptions = data.vocabulary
        .filter(v => v.id !== question.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(v => v.german);

    const options = [correctAnswer, ...otherOptions].sort(() => Math.random() - 0.5);

    document.getElementById('questionText').textContent = `What is the German translation for "${question.english}"?`;
    document.getElementById('answersContainer').innerHTML = options.map(opt => `
        <button class="w-full text-left p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent-cyan)] transition-colors answer-btn" onclick="selectAnswer(this, '${opt}', '${correctAnswer}')">
            ${opt}
        </button>
    `).join('');

    document.getElementById('feedbackArea').classList.add('hidden');
    document.getElementById('nextBtn').style.display = 'none';
    answeredCurrent = false;
}

function selectAnswer(btn, selected, correct) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const isCorrect = selected === correct;
    if (isCorrect) quizScore++;

    // Update button styles
    document.querySelectorAll('.answer-btn').forEach(b => {
        b.disabled = true;
        if (b.textContent.trim() === correct) {
            b.classList.add('border-[var(--accent-green)]', 'bg-[var(--glow-green)]');
        } else if (b === btn && !isCorrect) {
            b.classList.add('border-[var(--accent-orange)]', 'bg-[rgba(255,107,53,0.15)]');
        }
    });

    // Show feedback
    const feedbackArea = document.getElementById('feedbackArea');
    feedbackArea.classList.remove('hidden');
    feedbackArea.className = `mb-6 p-4 rounded-lg ${isCorrect ? 'bg-[var(--glow-green)] text-[var(--accent-green)]' : 'bg-[rgba(255,107,53,0.15)] text-[var(--accent-orange)]'}`;
    document.getElementById('feedbackText').textContent = isCorrect ? 'Correct! Well done.' : `Incorrect. The correct answer is: ${correct}`;

    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('score').textContent = quizScore;
}

function skipQuestion() {
    nextQuestion();
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex >= quizQuestions.length) {
        showQuizComplete();
    } else {
        updateQuizDisplay();
    }
}

function showQuizComplete() {
    document.getElementById('quizContainer').classList.add('hidden');
    document.getElementById('quizComplete').classList.remove('hidden');
    document.getElementById('finalScore').textContent = quizScore;
    document.getElementById('finalTotal').textContent = quizQuestions.length;
}

// ==================== PROGRESS ====================
function updateProgress() {
    const totalItems = data.vocabulary.length + data.readings.length;
    const completedItems = learnedVocab.length + readArticles.length;
    const percent = Math.round((completedItems / totalItems) * 100);

    document.getElementById('globalProgress').style.width = percent + '%';
    document.getElementById('progressPercent').textContent = percent + '%';
}

function updateStats() {
    animateCounter('statVocab', data.vocabulary.length);
    animateCounter('statReadings', data.readings.length);
}

function animateCounter(id, target) {
    const el = document.getElementById(id);
    let current = 0;
    const increment = Math.ceil(target / 30);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current;
    }, 30);
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress?')) {
        learnedVocab = [];
        readArticles = [];
        localStorage.removeItem('learnedVocab');
        localStorage.removeItem('readArticles');
        updateProgress();
        renderVocabulary(filterVocabulary());
        renderReadings(filterReadings());
    }
}

// ==================== ANIMATIONS ====================
function initRevealAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Close modal on escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Close modal on backdrop click
document.getElementById('readingModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});
