// ==================== DATA ====================
import { networkVocab1 } from './vocab-network-1.js';
import { networkVocab2 } from './vocab-network-2.js';
import { systemVocab1 } from './vocab-system-1.js';
import { systemVocab2 } from './vocab-system-2.js';
import { cloudVocab1 } from './vocab-cloud-1.js';
import { cloudVocab2 } from './vocab-cloud-2.js';
import { devopsVocab1 } from './vocab-devops-1.js';
import { devopsVocab2 } from './vocab-devops-2.js';
import { networkReadings1 } from './readings-network-1.js';
import { networkReadings2 } from './readings-network-2.js';
import { systemReadings1 } from './readings-system-1.js';
import { systemReadings2 } from './readings-system-2.js';
import { cloudReadings1 } from './readings-cloud-1.js';
import { cloudReadings2 } from './readings-cloud-2.js';
import { devopsReadings1 } from './readings-devops-1.js';
import { devopsReadings2 } from './readings-devops-2.js';

export const data = {
    vocabulary: [
        ...networkVocab1, ...networkVocab2,
        ...systemVocab1, ...systemVocab2,
        ...cloudVocab1, ...cloudVocab2,
        ...devopsVocab1, ...devopsVocab2,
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
        },
        ...networkReadings1,
        ...networkReadings2,
        ...systemReadings1,
        ...systemReadings2,
        ...cloudReadings1,
        ...cloudReadings2,
        ...devopsReadings1,
        ...devopsReadings2
    ]
};
