// ==================== CLOUD READINGS PART 2 (id 80–94) ====================
export const cloudReadings2 = [
    {
        id: 80,
        title: "Cloud Problem 16: Serverless Function Timeout",
        category: "cloud",
        germanTitle: "Cloud-Problem 16: Serverless Function läuft in Timeout",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Serverless-Funktion", english: "serverless function (Lambda)" },
            { german: "der Timeout", english: "timeout" },
            { german: "die Laufzeit", english: "runtime / execution time" },
            { german: "optimieren", english: "to optimize" },
            { german: "das Speicherlimit", english: "memory limit" }
        ],
        germanText: `Das Reporting-System des Unternehmens verwendet eine AWS Lambda-Funktion, um monatliche Berichte zu generieren. Diese Funktion lief jahrelang problemlos. Aber diesen Monat schlägt sie fehl. Die Fehlermeldung lautet: „Task timed out after 15.00 seconds."

Markus untersucht die Funktion. Lambda-Funktionen sind Serverless-Computing-Einheiten: Code, der ohne permanenten Server läuft. Sie haben ein konfigurierbares Timeout-Limit.

Er schaut auf die Konfiguration: Das Timeout ist auf 15 Sekunden eingestellt. Die Funktion darf maximal 15 Sekunden laufen. Danach wird sie automatisch beendet.

Aber warum läuft die Funktion jetzt länger als 15 Sekunden? Früher war sie immer in 8-9 Sekunden fertig.

Markus analysiert die Lambda-Logs. Er sieht: Die Verarbeitungszeit ist gestiegen, weil die Datenmenge gewachsen ist. Früher gab es 50.000 Datensätze im Monat. Diesen Monat: 240.000. Die Funktion braucht proportional mehr Zeit.

Markus hat zwei Lösungsansätze:

Ansatz 1 – Kurzfristig: Er erhöht das Timeout von 15 auf 120 Sekunden. Er erhöht auch das Speicherlimit von 256 MB auf 1024 MB. Bei Lambda führt mehr Speicher auch zu mehr CPU-Leistung, was die Funktion schneller macht.

Ansatz 2 – Langfristig: Er überarbeitet die Funktion, um sie effizienter zu machen. Er implementiert Daten-Batching: Die Funktion verarbeitet Daten in Blöcken von je 10.000 Datensätzen und nutzt Parallelverarbeitung.

Kurzfristig hilft sofort Ansatz 1. Die Funktion läuft jetzt in 45 Sekunden durch.

Langfristig setzt Markus Ansatz 2 um. Die optimierte Funktion verarbeitet 240.000 Datensätze in 6 Sekunden.

Lösung: Timeout und Speicherlimit erhöht (kurzfristig). Funktion mit Batching und Parallelverarbeitung optimiert (langfristig). Laufzeit von 45 Sekunden auf 6 Sekunden reduziert.`,
        englishTranslation: `An AWS Lambda function generating monthly reports started timing out. The 15-second timeout was sufficient when processing 50,000 records, but the data volume grew to 240,000 records this month.

Short-term fix: Markus increased the timeout to 120 seconds and memory from 256 MB to 1024 MB (more Lambda memory = more CPU power, speeding execution). The function now completes in 45 seconds.

Long-term fix: He refactored the function with data batching (10,000 records per chunk, parallel processing), reducing execution to 6 seconds even with 240,000 records.

Solution: Timeout increased immediately; function optimized to handle growing data efficiently.`
    },
    {
        id: 81,
        title: "Cloud Problem 17: CDN Cache Serving Old Content",
        category: "cloud",
        germanTitle: "Cloud-Problem 17: CDN-Cache veraltet – Alte Inhalte werden angezeigt",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das CDN", english: "CDN (Content Delivery Network)" },
            { german: "der Cache", english: "cache" },
            { german: "veraltet", english: "outdated / stale" },
            { german: "invalidieren", english: "to invalidate / clear" },
            { german: "die TTL (Time to Live)", english: "TTL (Time to Live)" }
        ],
        germanText: `Das Webteam hat heute Morgen eine neue Version der Unternehmenswebsite live geschaltet. Die neuen Seiten sehen gut aus – auf dem Test-Server. Aber wenn Kunden die Website besuchen, sehen viele noch die alte Version. Einige Mitarbeiter sehen die neue Version. Andere nicht. Das ist sehr verwirrend.

Frau Berger ruft Markus an: „Unsere Kunden sehen noch die alte Website! Wir haben doch heute Morgen deployed!"

Markus kennt das Problem sofort. Das Unternehmen verwendet ein CDN (Content Delivery Network), das die Website-Dateien zwischenspeichert. CDNs verteilen Inhalte auf Server weltweit und liefern sie von dem Server aus, der dem Benutzer am nächsten ist.

Das Problem: Der CDN-Cache hat noch die alten Website-Dateien. Die TTL (Time to Live) – die Zeit, wie lange der CDN den Cache behält, bevor er neue Dateien vom Ursprungsserver holt – ist auf 24 Stunden eingestellt. Das bedeutet: Manche CDN-Server werden die neue Version erst morgen anzeigen.

Markus löst das Problem sofort mit einer Cache-Invalidierung. Er geht in die CDN-Konsole und erstellt eine Invalidierungsanfrage für alle Website-Dateien: „/*". Das teilt allen CDN-Servern weltweit mit: „Löscht alle gespeicherten Dateien und holt beim nächsten Zugriff frische Dateien vom Ursprungsserver."

Die Invalidierung dauert 5-10 Minuten. Danach sehen alle Kunden die neue Website-Version.

Als langfristige Verbesserung empfiehlt Markus: Verwenden Sie versionierte Dateinamen für CSS und JavaScript (zum Beispiel main.v2.5.css statt main.css). So referenziert die HTML-Datei immer die neueste Version, und der CDN-Cache wird automatisch umgangen.

Lösung: CDN-Cache enthielt alte Website-Dateien. Globale Cache-Invalidierung erzwang sofortiges Update. Versionierte Dateinamen als langfristige Lösung empfohlen.`,
        englishTranslation: `After deploying a new website version, customers still saw the old site — CDN servers were caching the old files with a 24-hour TTL. Some servers had the new version (recently refreshed), others didn't — causing inconsistent experiences.

Markus triggered a global CDN cache invalidation ("/*"), which instructs all CDN servers worldwide to delete cached files and fetch fresh versions from the origin server on next request. After 5-10 minutes, all customers saw the new website.

Long-term recommendation: use versioned file names (e.g., main.v2.5.css) to bypass caching automatically on deployments.

Solution: Cache invalidation + versioned file naming strategy eliminates stale content delivery.`
    },
    {
        id: 82,
        title: "Cloud Problem 18: API Gateway Rate Limiting",
        category: "cloud",
        germanTitle: "Cloud-Problem 18: API-Gateway Rate Limiting – Anfragen werden abgelehnt",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Rate Limiting", english: "rate limiting" },
            { german: "die API", english: "API (Application Programming Interface)" },
            { german: "der Schwellenwert", english: "threshold" },
            { german: "die Anfrage", english: "request" },
            { german: "erhöhen", english: "to increase" }
        ],
        germanText: `Die mobile App des Unternehmens hat plötzlich ein Problem. Viele Benutzer berichten, dass die App Fehlermeldungen zeigt: „Zu viele Anfragen. Bitte versuchen Sie es später erneut." Das passiert zufällig, besonders abends wenn viele Benutzer aktiv sind.

Das Entwicklungsteam ist verwirrt. Im Code gibt es keine Fehler. Markus untersucht das Problem.

Er schaut auf die API-Gateway-Logs. Das API-Gateway ist der Einstiegspunkt für alle Anfragen an die Backend-Server. Er sieht: Das API-Gateway gibt Fehler mit dem HTTP-Status-Code 429 zurück. 429 bedeutet: „Too Many Requests" – Rate Limiting aktiv.

Das API-Gateway ist für die API konfiguriert auf: maximal 100 Anfragen pro Sekunde. Bei mehr als 100 Anfragen lehnt es alle weiteren ab.

Markus analysiert die aktuellen Anfragen. Abends kommen bis zu 340 Anfragen pro Sekunde – 3,4x das konfigurierte Limit. Das Limit wurde eingestellt als die App noch wenig Benutzer hatte. Inzwischen hat die App sehr viel mehr Nutzer.

Markus schaut, was die Backend-Server tragen können. Er führt einen kurzen Lasttest durch. Die Backend-Server können problemlos 500 Anfragen pro Sekunde verarbeiten.

Markus erhöht das Rate-Limit auf 500 Anfragen pro Sekunde. Damit gibt es genug Puffer für das aktuelle Wachstum.

Er implementiert auch einen intelligenten Rate-Limiter: Nicht alle Anfragen werden gleich behandelt. Premium-Benutzer bekommen mehr Kapazität. Freie Benutzer werden bei Engpässen leicht eingeschränkt.

Nach der Änderung verschwinden die Fehlermeldungen sofort.

Lösung: Rate-Limit war zu niedrig (100/s). Nach Lasttest auf 500/s erhöht. Intelligentes Rate-Limiting nach Benutzergruppen implementiert. Fehlermeldungen verschwunden.`,
        englishTranslation: `The mobile app showed "Too Many Requests" errors to users during peak hours. API Gateway logs showed HTTP 429 errors — the gateway was capped at 100 requests/second, a limit set when the app had few users. Evening traffic reached 340 requests/second (3.4x the limit).

Markus ran a load test confirming the backend servers could handle 500 requests/second. He raised the rate limit to 500/second and implemented tiered rate limiting: premium users get higher limits, free users get slightly reduced capacity during congestion.

Solution: Rate limit increased from 100 to 500 requests/second based on actual backend capacity testing.`
    },
    {
        id: 83,
        title: "Cloud Problem 19: Database Connection Pool Exhausted",
        category: "cloud",
        germanTitle: "Cloud-Problem 19: Datenbankverbindungs-Pool erschöpft",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Verbindungs-Pool", english: "connection pool" },
            { german: "erschöpft", english: "exhausted" },
            { german: "die Verbindung", english: "connection" },
            { german: "freigeben", english: "to release" },
            { german: "das Proxy", english: "database proxy" }
        ],
        germanText: `Abends, wenn die Benutzer-Aktivität hoch ist, gibt die Cloud-Webanwendung manchmal Fehler: „Datenbank nicht verfügbar." Die Datenbank selbst läuft – aber die Anwendung kann sich nicht verbinden. Der Fehler verschwindet nach einigen Minuten von selbst.

Markus untersucht das Problem. Er schaut auf die Datenbankmetriken während eines Fehlerzeitraums. Er sieht: Die Anzahl der aktiven Datenbankverbindungen erreicht 500 – das Maximum. Danach werden neue Verbindungsanfragen abgelehnt.

Das Problem ist ein erschöpfter Verbindungs-Pool. Eine Cloud-Datenbank kann nicht unbegrenzt viele gleichzeitige Verbindungen haben. Zu viele Verbindungen würden den Datenbankserver überlasten.

Warum sind so viele Verbindungen aktiv? Markus analysiert den Anwendungscode. Er sieht das Problem: Die Anwendung öffnet für jede Benutzeranfrage eine neue Datenbankverbindung. Nach der Anfrage wird die Verbindung zwar geschlossen – aber bei hohem Traffic öffnen sich neue Verbindungen schneller, als alte geschlossen werden.

Die Lösung: Ein Datenbankproxy mit Connection Pooling. Markus implementiert AWS RDS Proxy. Dieser Proxy verwaltet einen Pool von Datenbankverbindungen. Die Anwendung verbindet sich mit dem Proxy, der die Verbindungen zum eigentlichen Datenbankserver weitervermittelt. Statt 500 direkte Verbindungen zur Datenbank gibt es jetzt 50 Verbindungen zum Proxy – der Proxy verteilt sie effizient.

Das Maximum der Datenbankverbindungen wird effektiv verdoppelt, ohne die Datenbank zu belasten.

Nach der Implementierung treten keine Verbindungsfehler mehr auf, auch nicht bei sehr hohem Traffic.

Lösung: Datenbankverbindungs-Pool bei 500 erschöpft. AWS RDS Proxy mit Connection Pooling eingebaut. Datenbankverbindungen von 500 auf effektiv unbegrenzt (aus App-Sicht) erhöht.`,
        englishTranslation: `The cloud application gave intermittent "Database not available" errors during peak hours. Database metrics showed active connections hitting the 500-connection maximum — new connections were then rejected. The app opened a new DB connection per user request, and under high traffic new connections opened faster than old ones closed.

Markus implemented AWS RDS Proxy (a database proxy with connection pooling). The app now connects to the proxy using 50 persistent connections; the proxy efficiently multiplexes these across thousands of application requests. No more connection exhaustion, even under very high traffic.

Solution: Connection pool exhausted by per-request connections. Database proxy with pooling eliminated connection exhaustion.`
    },
    {
        id: 84,
        title: "Cloud Problem 20: Cloud Resources Not Tagged",
        category: "cloud",
        germanTitle: "Cloud-Problem 20: Cloud-Ressourcen ohne Tags – Kosten nicht zuordenbar",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Tag", english: "tag (label)" },
            { german: "zuordnen", english: "to assign / attribute" },
            { german: "die Kostenstelle", english: "cost center" },
            { german: "automatisch", english: "automatic" },
            { german: "erzwingen", english: "to enforce" }
        ],
        germanText: `Die Finance-Abteilung hat ein Problem. Die monatliche Cloud-Rechnung zeigt einen Gesamtbetrag von 24.500 Euro. Aber sie können nicht erkennen, welche Abteilung wie viel verbraucht. Alle Cloud-Ressourcen erscheinen als ein einziger Block in der Rechnung.

Frau Koch aus der Buchhaltung ruft Markus an: „Wir müssen die Cloud-Kosten auf die Kostenstellen der verschiedenen Abteilungen aufteilen. Aber wir können nicht erkennen, welche Ressource zu welcher Abteilung gehört."

Markus untersucht das Problem. Cloud-Ressourcen können mit Tags (Bezeichnungen) versehen werden – das sind Schlüssel-Wert-Paare, die man jeder Ressource hinzufügen kann. Beispiel: { „Abteilung": „Marketing" }.

Er schaut auf die Cloud-Ressourcen. Das Ergebnis ist ernüchternd: 73% aller Ressourcen haben keine Tags. Die restlichen 27% haben teilweise Tags, aber in sehr unterschiedlichen Formaten.

Markus erstellt einen Tagging-Standard für das Unternehmen. Jede Ressource muss folgende Tags haben:
- Department (Abteilung): z.B. Marketing, Entwicklung, IT
- Project (Projekt): z.B. Website, CRM, ERP
- Environment (Umgebung): Production, Staging, Development
- Owner (Eigentümer): z.B. m.schmidt@firma.de
- CostCenter (Kostenstelle): z.B. 1234

Er implementiert eine AWS Tag Policy – eine Richtlinie, die verhindert, dass neue Ressourcen ohne die Pflicht-Tags erstellt werden können. Ohne diese Tags kann die Ressource nicht erstellt werden.

Er erstellt auch ein Skript, das vorhandene ungetaggte Ressourcen identifiziert und benachrichtigt den jeweiligen Eigentümer.

In 2 Wochen sind 95% aller Ressourcen korrekt getaggt. Die Finance-Abteilung kann jetzt die Cloud-Kosten auf jede Abteilung und jedes Projekt aufteilen.

Lösung: Tagging-Standard definiert. AWS Tag Policy verhindert neue Ressourcen ohne Pflicht-Tags. 95% Compliance in 2 Wochen erreicht.`,
        englishTranslation: `Finance couldn't attribute €24,500 monthly cloud costs to departments because 73% of cloud resources had no tags. Tags are key-value labels (e.g., {"Department": "Marketing"}) that enable cost attribution.

Markus defined a company tagging standard (Department, Project, Environment, Owner, CostCenter), implemented an AWS Tag Policy blocking resource creation without mandatory tags, and created scripts to notify owners of existing untagged resources. Within 2 weeks, 95% tagging compliance was achieved and Finance could allocate costs by department and project.

Solution: Tagging standard + enforcement policy + retroactive cleanup achieved 95% resource tagging compliance.`
    },
    {
        id: 85,
        title: "Cloud Problem 21: Multi-Region Replication Failed",
        category: "cloud",
        germanTitle: "Cloud-Problem 21: Multi-Region-Replikation fehlgeschlagen",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Replikation", english: "replication" },
            { german: "die Region", english: "cloud region" },
            { german: "konsistent", english: "consistent" },
            { german: "der Konflikt", english: "conflict" },
            { german: "überwachen", english: "to monitor" }
        ],
        germanText: `Das Unternehmen betreibt eine kritische Datenbank in zwei Cloud-Regionen: Frankfurt (primär) und Irland (Replikat). Daten werden von Frankfurt nach Irland repliziert. Bei einem Ausfall von Frankfurt übernimmt Irland.

Das Monitoring meldet: „Replikationsverzögerung: 4 Stunden 23 Minuten." Normalerweise sollte die Verzögerung unter 1 Sekunde liegen. Eine Verzögerung von 4 Stunden bedeutet: Das irische Replikat hat Daten, die 4 Stunden alt sind. Im Falle eines Ausfalls würden 4 Stunden Daten verloren gehen.

Markus öffnet die Replikationslogs. Er sieht viele Fehler: „Replikationskonflikt. Datensatz 'ORDER-48291' wurde gleichzeitig in beiden Regionen geändert."

Das ist ein Replikationskonflikt. Das Problem: 3 Tage zuvor wurde die Konfiguration geändert (von Read-Only zu Read-Write Replikat). Jetzt können Daten in beiden Regionen geändert werden. Wenn dasselbe Datensatz gleichzeitig in beiden Regionen geändert wird, entsteht ein Konflikt.

Markus spricht mit dem Architekturteam. Die Read-Write-Konfiguration ist ein Fehler – das sekundäre Replikat sollte Read-Only bleiben. Nur Frankfurt sollte Schreiboperationen akzeptieren.

Er ändert Irland zurück auf Read-Only. Dann löst er die aufgelaufenen Konflikte: Er importiert die neusten Daten aus Frankfurt nach Irland.

Die Replikation läuft neu an. Die Verzögerung sinkt innerhalb von 20 Minuten auf unter 1 Sekunde.

Lösung: Falsches Read-Write-Replikat verursachte Replikationskonflikte. Irland auf Read-Only zurückgestellt, Konflikte gelöst. Replikationsverzögerung von 4 Stunden auf unter 1 Sekunde reduziert.`,
        englishTranslation: `Database replication lag between Frankfurt (primary) and Ireland (replica) reached 4 hours 23 minutes, meaning a Frankfurt failure would lose 4+ hours of data. Logs showed replication conflicts: the same records modified simultaneously in both regions.

The cause: the Ireland replica was accidentally configured as Read-Write instead of Read-Only 3 days earlier, allowing concurrent writes to both regions. Markus reverted Ireland to Read-Only, resolved all conflict queues by importing fresh Frankfurt data, and replication lag dropped below 1 second within 20 minutes.

Solution: Read-Write misconfiguration on replica caused conflicts. Reverted to Read-Only; replication restored.`
    },
    {
        id: 86,
        title: "Cloud Problem 22: Cloud Firewall Too Restrictive",
        category: "cloud",
        germanTitle: "Cloud-Problem 22: Cloud-Firewall zu restriktiv – Dienste blockiert",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Security Group", english: "security group (cloud firewall)" },
            { german: "eingehend", english: "inbound" },
            { german: "ausgehend", english: "outbound" },
            { german: "erlauben", english: "to allow" },
            { german: "das Protokoll", english: "protocol" }
        ],
        germanText: `Nach der Migration eines neuen Servers in die Cloud kann die Anwendung nicht mit der Datenbank kommunizieren. Die Applikation läuft, die Datenbank läuft – aber sie können sich nicht verbinden. Der Fehler: „Connection refused to database on port 5432."

Markus untersucht die Netzwerkkonfiguration. In der Cloud werden Firewall-Regeln durch sogenannte Security Groups verwaltet. Jede Ressource hat eine Security Group, die eingehenden und ausgehenden Traffic erlaubt oder blockiert.

Markus schaut auf die Security Group des Datenbankservers. Er prüft die Eingangsregeln (Inbound Rules). Er sieht: Es gibt keine Regel, die eingehende Verbindungen auf Port 5432 (PostgreSQL) erlaubt.

In der Cloud gilt standardmäßig: Alles ist blockiert, was nicht explizit erlaubt ist. Das ist das Sicherheitsprinzip „Default Deny". Für die Datenbank gibt es keine Erlaubnisregel für Port 5432.

Aber Markus geht die Lösung sorgfältig an. Statt Port 5432 für alle zu öffnen, erstellt er eine sehr spezifische Regel:
- Protokoll: TCP
- Port: 5432
- Quelle: Nur die IP-Adresse des Anwendungsservers (10.0.1.45/32)

Das bedeutet: Nur der Anwendungsserver darf auf Port 5432 der Datenbank zugreifen. Kein anderes Gerät.

Nach der Regel-Erstellung kann die Anwendung sofort auf die Datenbank zugreifen.

Markus dokumentiert alle Security-Group-Regeln und ihre Begründungen. Er richtet auch einen regelmäßigen Review ein, um sicherzustellen, dass keine unnötigen Ports geöffnet sind.

Lösung: Fehlende Security-Group-Regel für Port 5432. Spezifische Inbound-Regel nur für den Anwendungsserver erstellt. Datenbankkommunikation sofort wiederhergestellt.`,
        englishTranslation: `After migrating a new server to the cloud, the application couldn't connect to the database on port 5432. Cloud security groups use a "Default Deny" principle — all traffic is blocked unless explicitly allowed. No inbound rule for port 5432 existed on the database security group.

Markus created a specific inbound rule: TCP port 5432, source = only the application server's IP address (10.0.1.45/32) — not open to everyone. The database connection was immediately established.

Solution: Missing security group inbound rule. Specific rule added for application server IP only. Principle of least access applied.`
    },
    {
        id: 87,
        title: "Cloud Problem 23: Snapshots Using Too Much Storage",
        category: "cloud",
        germanTitle: "Cloud-Problem 23: Snapshots belegen zu viel Speicher – Kosten steigen",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Snapshot", english: "snapshot" },
            { german: "die Aufbewahrungsrichtlinie", english: "retention policy" },
            { german: "automatisch", english: "automatic / automatically" },
            { german: "löschen", english: "to delete" },
            { german: "der Speicherplatz", english: "storage space" }
        ],
        germanText: `Markus entdeckt beim Durchsehen der Cloud-Kosten eine auffällige Ausgabe: 1.800 Euro pro Monat nur für EBS-Snapshots (Festplatten-Backups in der Cloud). Das erscheint zu viel.

Er öffnet die Snapshot-Verwaltung. Er findet 847 Snapshots von verschiedenen Servern. Insgesamt belegen sie 95 TB Speicher.

Markus analysiert das Problem. Er sortiert die Snapshots nach Datum. Er sieht: Es gibt Snapshots von jeweils vor 1, 2, 3, 4... bis 730 Tagen. Snapshots werden täglich erstellt – aber niemals gelöscht. In 2 Jahren hat sich ein riesiger Stapel angehäuft.

Für Recovery-Zwecke braucht man typischerweise:
- Tägliche Snapshots: Letzte 7 Tage
- Wöchentliche Snapshots: Letzte 4 Wochen
- Monatliche Snapshots: Letzte 12 Monate
- Jährliche Snapshots: Letzte 3 Jahre

Für alles andere: Löschen.

Markus berechnet, wie viele Snapshots unter dieser Richtlinie benötigt werden: 7 tägliche + 4 wöchentliche + 12 monatliche + 3 jährliche = 26 Snapshots per Server (statt 730).

Er aktiviert die AWS Data Lifecycle Manager-Richtlinie und konfiguriert sie mit den oben genannten Aufbewahrungszeiten. Das System erstellt dann automatisch neue Snapshots und löscht alte, die über die Aufbewahrungszeit hinausgehen.

Dann löscht er manuell die alten, nicht mehr benötigten Snapshots. Das spart 82 TB Speicher.

Die neuen monatlichen Snapshot-Kosten: 280 Euro. Gespart: 1.520 Euro pro Monat.

Lösung: Snapshots ohne Aufbewahrungsrichtlinie füllten 95 TB. AWS Data Lifecycle Manager mit sinnvoller Richtlinie eingerichtet. Kosten von 1.800 € auf 280 € monatlich reduziert.`,
        englishTranslation: `Cloud snapshot costs reached €1,800/month — 847 snapshots accumulated over 2 years (daily creation, never deleted), filling 95 TB. A proper retention policy only needs: 7 daily, 4 weekly, 12 monthly, 3 yearly = 26 snapshots per server instead of 730.

Markus configured AWS Data Lifecycle Manager with this retention policy and manually deleted the excess snapshots, freeing 82 TB. Monthly snapshot costs dropped from €1,800 to €280 — saving €1,520/month.

Solution: Proper snapshot retention policy reduced storage from 95 TB to ~13 TB, cutting costs by 84%.`
    },
    {
        id: 88,
        title: "Cloud Problem 24: DNS Propagation After Cloud Migration",
        category: "cloud",
        germanTitle: "Cloud-Problem 24: DNS-Propagation nach Cloud-Migration dauert zu lang",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die DNS-Propagation", english: "DNS propagation" },
            { german: "der TTL-Wert", english: "TTL value (Time to Live)" },
            { german: "die Migration", english: "migration" },
            { german: "der Nameserver", english: "nameserver" },
            { german: "überprüfen", english: "to verify / check" }
        ],
        germanText: `Das Unternehmen hat heute die Unternehmenswebsite von einem alten Server auf eine neue Cloud-Instanz migriert. Der neue Server läuft einwandfrei. Markus hat den DNS-Eintrag auf die neue IP-Adresse geändert.

Aber am nächsten Morgen beschweren sich noch viele Kunden und Mitarbeiter, dass sie auf die alte Website gelangen – die schon nicht mehr existiert und Fehler zeigt. Einige können die neue Website erreichen, andere nicht.

Markus kannte das Problem vorher, aber das Team hatte es unterschätzt. Das ist DNS-Propagation.

Er erklärt: Wenn ein DNS-Eintrag geändert wird, verbreitet sich die Änderung nicht sofort weltweit. DNS-Server speichern Einträge zwischen – für die Dauer des TTL-Werts. Wenn der TTL auf 86.400 Sekunden (24 Stunden) eingestellt ist, können DNS-Server rund um die Welt 24 Stunden lang noch die alte IP-Adresse im Cache haben.

Das Problem: Der TTL-Wert war auf 86.400 Sekunden (24 Stunden) eingestellt. Vor der Migration hätte man ihn auf 300 Sekunden (5 Minuten) reduzieren sollen – mindestens 48 Stunden vor der Migration. Dann hätte die Propagation nur 5 Minuten gedauert.

Jetzt kann Markus nichts anderes tun, als zu warten. Er aktiviert einen temporären Workaround: Den alten Server als Proxy weiterlaufen zu lassen. Alle Anfragen, die noch auf den alten Server kommen, werden automatisch zum neuen Server weitergeleitet. So sehen alle Benutzer die neue Website.

Nach 24-36 Stunden haben alle DNS-Server weltweit die neue Adresse.

Markus erstellt eine Migrationscheck-Liste mit dem Punkt: „TTL 48h vor Migration auf 5 Minuten reduzieren."

Lösung: Hoher TTL-Wert verlangsamte DNS-Propagation auf 24h. Alten Server als Proxy überbrückt. Für zukünftige Migrationen: TTL 48h vorher auf 300s reduzieren.`,
        englishTranslation: `After migrating the company website to a new cloud server and updating the DNS record, many users still reached the old (now broken) server the next day. DNS propagation takes time proportional to the TTL value. The TTL was set to 86,400 seconds (24 hours) — meaning DNS servers worldwide would cache the old address for up to 24 hours.

The proper preparation: reduce TTL to 300 seconds (5 minutes) at least 48 hours before migration. Markus ran the old server as a proxy (forwarding all traffic to the new server) while waiting for propagation. A migration checklist was created: "Reduce TTL 48h before migration."

Solution: Old server used as proxy bridge; TTL reduction added to future migration checklist.`
    },
    {
        id: 89,
        title: "Cloud Problem 25: Elastic IP Lost After VM Stop",
        category: "cloud",
        germanTitle: "Cloud-Problem 25: Elastische IP verloren nach VM-Stopp",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die elastische IP", english: "elastic IP" },
            { german: "zugewiesen", english: "assigned" },
            { german: "freigegeben", english: "released" },
            { german: "die Assoziation", english: "association" },
            { german: "permanent", english: "permanent" }
        ],
        germanText: `Das Team hat über das Wochenende eine Cloud-VM gestoppt, um Kosten zu sparen. Als sie sie am Montag wieder starten, ist die öffentliche IP-Adresse eine andere. Das war vorher eine Elastische (statische) IP. Jetzt ist die bekannte IP-Adresse weg.

Herr Mayer ruft Markus an: „Unsere IP-Adresse hat sich geändert! Kunden haben die alte Adresse gespeichert."

Markus untersucht das Problem. Er schaut in die Cloud-Konsole. Er sieht, dass die VM eine elastische IP hatte – aber die Assoziation wurde beim Stopp aufgehoben.

Was ist passiert? Jemand hat beim Stoppen der VM versehentlich die Option „Elastic IP freigeben beim Stopp" aktiviert. Das hat die Elastic IP von der VM getrennt und zurück in den allgemeinen Pool gegeben. Eine andere VM hat diese IP inzwischen bekommen.

Markus prüft: Ist die alte IP noch verfügbar? Er sucht in den verfügbaren elastischen IPs: 204.18.45.67 – leider nicht verfügbar. Sie wurde bereits einer anderen VM zugewiesen.

Er muss eine neue elastische IP zuweisen. Er erstellt eine neue und weist sie der VM zu. Die neue IP lautet 52.100.88.12.

Dann muss der DNS-Eintrag aktualisiert werden. Markus aktualisiert den DNS-Eintrag und wartet auf die Propagation.

Für Kunden, die die alte IP direkt (hardcoded) verwendet haben, muss eine Kommunikation gesendet werden.

Als Verbesserung konfiguriert Markus: Elastische IP-Adressen werden beim Instanz-Stopp nicht automatisch freigegeben (standardmäßig sollte das deaktiviert sein).

Lösung: Elastische IP wurde beim Stopp versehentlich freigegeben. Neue Elastic IP zugewiesen. DNS aktualisiert. Automatische Freigabe beim Stopp deaktiviert.`,
        englishTranslation: `A VM was stopped over the weekend to save costs. When restarted Monday, its Elastic IP was gone — someone had accidentally enabled "Release Elastic IP on stop," which returned the IP to the shared pool (now assigned to another VM).

The old IP was no longer available. Markus assigned a new Elastic IP (52.100.88.12), updated DNS, and communicated the IP change to customers who had hardcoded the old address. He then configured all VMs to not release their Elastic IPs on stop.

Solution: Accidental Elastic IP release on stop. New IP assigned, DNS updated, auto-release setting corrected.`
    },
    {
        id: 90,
        title: "Cloud Problem 26: Cloud Secrets Stored Unencrypted",
        category: "cloud",
        germanTitle: "Cloud-Problem 26: Cloud-Secrets unverschlüsselt gespeichert",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Secret", english: "secret (password/key)" },
            { german: "verschlüsseln", english: "to encrypt" },
            { german: "der Secrets Manager", english: "secrets manager" },
            { german: "der Umgebungsvariable", english: "environment variable" },
            { german: "die Sicherheitslücke", english: "security vulnerability" }
        ],
        germanText: `Das Sicherheits-Audit hat eine kritische Lücke entdeckt: Datenbankpasswörter, API-Keys und andere Secrets sind als Klartext in Cloud-Konfigurationsdateien gespeichert. Eine dieser Dateien ist öffentlich in einem GitHub-Repository!

Markus bekommt den Alarm und handelt sofort.

Zuerst: Alle betroffenen Secrets invalidieren. Er ändert alle Datenbankpasswörter, rotiert alle API-Keys. Die alten Secrets sind jetzt wertlos für potenzielle Angreifer.

Zweitens: Die Secrets aus dem Code und den Konfigurationsdateien entfernen. Secrets gehören nie in Code oder Konfigurationsdateien.

Drittens: Eine sichere Lösung implementieren. Markus verwendet AWS Secrets Manager. Das ist ein dedizierter Dienst nur für Secrets. Er bietet:
- Verschlüsselte Speicherung aller Secrets
- Automatische Rotation von Secrets (z.B. Datenbankpasswörter werden automatisch alle 30 Tage geändert)
- Zugriff nur für autorisierte Dienste
- Vollständiges Audit-Log: Wer hat wann welches Secret gelesen?

Markus migriert alle Secrets in den Secrets Manager. Der Code wird so geändert, dass er Secrets beim Start aus dem Secrets Manager lädt – nie aus Dateien oder Umgebungsvariablen.

Er richtet auch einen automatischen Scanner ein, der das GitHub-Repository täglich scannt und alle neuen Secret-Patterns meldet.

„Secrets im Code oder in Dateien zu speichern ist eine der häufigsten und gefährlichsten Sicherheitslücken", erklärt Markus.

Lösung: Alle betroffenen Secrets sofort rotiert. AWS Secrets Manager für sichere, verschlüsselte Speicherung eingeführt. Automatischer Repository-Scanner eingerichtet.`,
        englishTranslation: `Security audit found database passwords, API keys, and other secrets stored as plaintext in configuration files — including one file in a public GitHub repository. Critical security vulnerability.

Markus immediately rotated all affected secrets (making the exposed ones worthless), removed secrets from code and config files, and migrated everything to AWS Secrets Manager (encrypted storage, automatic 30-day rotation, audit logs, authorized-access-only). Code was updated to fetch secrets from Secrets Manager at startup. A daily repository scanner was added to detect future secret exposure.

Solution: All secrets rotated and migrated to Secrets Manager. Automatic rotation and repository scanning prevent future exposure.`
    },
    {
        id: 91,
        title: "Cloud Problem 27: CI/CD Pipeline Cannot Reach Cloud",
        category: "cloud",
        germanTitle: "Cloud-Problem 27: CI/CD-Pipeline kann nicht auf Cloud zugreifen",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die CI/CD-Pipeline", english: "CI/CD pipeline" },
            { german: "das Deployment", english: "deployment" },
            { german: "der Zugriffsschlüssel", english: "access key" },
            { german: "ablaufen", english: "to expire" },
            { german: "erneuern", english: "to renew" }
        ],
        germanText: `Die automatisierte CI/CD-Pipeline schlägt beim Deployment-Schritt fehl. Der Build ist erfolgreich, die Tests sind grün – aber beim Pushen des Containers und beim Aktualisieren der Cloud-Ressourcen gibt es eine Fehlermeldung: „Authentication failed (403 Forbidden). The provided credentials are invalid or have expired."

Herr Schmidt aus dem DevOps-Team ruft Markus an.

Markus untersucht die Pipeline-Konfiguration. Die Pipeline verwendet einen AWS-IAM-Zugriffsschlüssel (Access Key + Secret Access Key), um sich bei AWS zu authentifizieren. Diese Schlüssel ermöglichen der Pipeline, auf die AWS-Cloud zuzugreifen.

Er prüft den Zugriffsschlüssel in der IAM-Konsole. Er sieht: Der Schlüssel wurde vor 93 Tagen erstellt. Die Unternehmens-Sicherheitsrichtlinie sagt: „IAM-Zugriffsschlüssel müssen alle 90 Tage rotiert werden." Der Schlüssel ist 3 Tage über das Limit – und wurde deshalb automatisch deaktiviert.

Markus erstellt einen neuen IAM-Zugriffsschlüssel. Aber diesmal geht er einen besseren Weg: Statt einem statischen Langzeit-Schlüssel verwendet er eine IAM-Rolle. IAM-Rollen haben temporäre Credentials, die automatisch alle 15 Minuten erneuert werden. Sie müssen nie manuell rotiert werden.

Er konfiguriert die CI/CD-Plattform (GitHub Actions) mit der neuen IAM-Rolle über OIDC (OpenID Connect) – einem sicheren Standard für die gegenseitige Authentifizierung.

Die Pipeline deployed sofort erfolgreich.

Lösung: IAM-Zugriffsschlüssel war nach 93 Tagen automatisch deaktiviert. Wechsel von statischem Zugriffsschlüssel zu IAM-Rolle mit OIDC. Automatische Credential-Rotation alle 15 Minuten.`,
        englishTranslation: `The CI/CD deployment pipeline failed with "Authentication failed (403 Forbidden). The credentials are invalid or expired." The IAM access key used by the pipeline was auto-disabled after 93 days (company policy: rotate every 90 days).

Instead of creating another static key, Markus configured an IAM Role with OIDC (OpenID Connect) — temporary credentials automatically renewed every 15 minutes, never needing manual rotation. The pipeline deployed successfully immediately after.

Solution: Expired static access key replaced with IAM Role using OIDC. Automatic 15-minute credential renewal eliminates future key rotation issues.`
    },
    {
        id: 92,
        title: "Cloud Problem 28: High Latency Between Cloud Regions",
        category: "cloud",
        germanTitle: "Cloud-Problem 28: Hohe Latenz zwischen Cloud-Regionen",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Latenz", english: "latency" },
            { german: "die Region", english: "cloud region" },
            { german: "der Datentransfer", english: "data transfer" },
            { german: "die Datenreplikation", english: "data replication" },
            { german: "optimieren", english: "to optimize" }
        ],
        germanText: `Das Unternehmen hat Niederlassungen in Europa und Nordamerika. Die Datenbank läuft in der Cloud-Region Frankfurt. Mitarbeiter in New York bemerken, dass Datenbankabfragen 800-900 Millisekunden dauern. In Frankfurt: 15-20 Millisekunden.

Herr Davis aus dem New Yorker Büro beschwert sich: „Unsere ERP-Anwendung ist hier in Amerika so langsam. In Frankfurt läuft sie perfekt."

Markus analysiert das Problem. Die Latenz von Frankfurt nach New York ist physikalisch bedingt: Die Daten müssen den Atlantik überqueren. Das dauert mindestens 80-100 Millisekunden für ein einziges Paket. Eine komplexe ERP-Datenbankabfrage benötigt viele Pakete – die Latenzen addieren sich.

Das grundlegende Problem: Alle Daten liegen in Frankfurt. Für New York ist das zu weit.

Markus plant eine Multi-Region-Lösung:

Für Lesezugriffe: Er erstellt ein Read-Replica der Datenbank in der Region US-East-1 (Virginia, nahe New York). Lesezugriffe aus New York gehen auf das lokale US-Replikat. Die Schreibzugriffe gehen weiterhin nach Frankfurt (und werden dann nach US-East-1 repliziert).

Für statische Inhalte: Er konfiguriert CloudFront CDN, das Inhalte aus einem US-amerikanischen CDN-Edge-Server ausliefert.

Nach der Implementierung testen Mitarbeiter in New York die ERP-Anwendung. Datenbankabfragen: 35-50 Millisekunden. Das ist 17x schneller als vorher.

„Physikalische Entfernung ist immer ein Faktor in der Cloud-Architektur", erklärt Markus. „Multi-Region-Architekturen lösen Latenzprobleme für global verteilte Teams."

Lösung: Read-Replica in US-East-1 erstellt. Datenbankabfragen für New York von 850ms auf 40ms reduziert. CDN für statische Inhalte konfiguriert.`,
        englishTranslation: `New York office employees experienced 800-900ms database query times versus Frankfurt's 15-20ms — the physical reality of transatlantic data travel (80-100ms base latency per packet, multiplying across complex queries).

Markus created a database Read Replica in US-East-1 (Virginia, near New York). Read queries from New York now hit the local replica; writes still go to Frankfurt and replicate to US-East-1. CDN was also configured for static content delivery from US edge servers.

Result: Query times dropped from 850ms to 35-50ms (17x improvement).

Solution: Regional read replica eliminated transatlantic query latency for US users.`
    },
    {
        id: 93,
        title: "Cloud Problem 29: Compliance Violation – Data in Wrong Region",
        category: "cloud",
        germanTitle: "Cloud-Problem 29: Compliance-Verstoß – Daten in falscher Region",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Compliance", english: "compliance" },
            { german: "die DSGVO", english: "GDPR (General Data Protection Regulation)" },
            { german: "die Datenresidenz", english: "data residency" },
            { german: "verschieben", english: "to move / migrate" },
            { german: "die Region", english: "cloud region" }
        ],
        germanText: `Das Datenschutzteam hat ein Problem festgestellt. Eine Analyse zeigt: Ein S3-Bucket mit europäischen Kundendaten (Namen, Adressen, E-Mails) befindet sich in der Cloud-Region us-east-1 (USA). Das ist ein klarer DSGVO-Verstoß.

Die DSGVO (Datenschutz-Grundverordnung) schreibt vor: Personenbezogene Daten von EU-Bürgern dürfen nur in Ländern gespeichert werden, die ein angemessenes Datenschutzniveau haben. Die USA haben diesen Status derzeit formal nicht ohne spezifische Schutzmaßnahmen.

Das Datenschutzteam eskaliert sofort. Der Datenschutzbeauftragte informiert Markus: „Diese Daten müssen sofort in die EU-Region migriert werden."

Markus handelt schnell aber sorgfältig:

Schritt 1 – Inventar: Er identifiziert alle S3-Buckets und andere Speicherdienste mit EU-Kundendaten. Er findet 3 Buckets und 2 Datenbanken.

Schritt 2 – Migration: Er kopiert alle Daten in die EU-Region eu-central-1 (Frankfurt). Er verwendet dafür AWS DataSync, das große Datenmengen effizient und verifiziert überträgt.

Schritt 3 – Verifizierung: Nach der Migration prüft er, ob alle Daten korrekt angekommen sind (SHA-256-Prüfsummen).

Schritt 4 – Löschen: Er löscht die Daten in der US-Region sicher.

Schritt 5 – Prevention: Er konfiguriert eine AWS Service Control Policy (SCP), die verhindert, dass neue Ressourcen mit EU-Kundendaten in US-Regionen erstellt werden.

Lösung: EU-Kundendaten aus US-Region nach Frankfurt migriert. DSGVO-Compliance wiederhergestellt. SCP verhindert zukünftige Compliance-Verstöße.`,
        englishTranslation: `A compliance analysis found EU customer data (names, addresses, emails) stored in the us-east-1 cloud region — a clear GDPR violation. GDPR requires EU citizen personal data to only be stored in countries with adequate data protection levels.

Markus inventoried all affected resources (3 S3 buckets, 2 databases), migrated all data to eu-central-1 (Frankfurt) using AWS DataSync with verification, then securely deleted the US-region data. He also configured an AWS Service Control Policy (SCP) blocking creation of new resources with EU customer data in US regions.

Solution: Data migrated to EU region; SCP prevents future compliance violations.`
    },
    {
        id: 94,
        title: "Cloud Problem 30: Cloud Migration Failing",
        category: "cloud",
        germanTitle: "Cloud-Problem 30: Cloud-Migration schlägt fehl – Daten unvollständig",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Migration", english: "migration" },
            { german: "fehlschlagen", english: "to fail" },
            { german: "die Abhängigkeit", english: "dependency" },
            { german: "das Rollback", english: "rollback" },
            { german: "testen", english: "to test" }
        ],
        germanText: `Das Unternehmen migriert sein ERP-System in die Cloud. Nach monatelanger Vorbereitung ist der große Tag da. Das on-premise System wird abgeschaltet, und das Cloud-System übernimmt. Aber nach dem Switchover funktioniert das Cloud-ERP nicht richtig. Viele Berechnungen sind falsch. Bestell-Prozesse funktionieren nicht.

Markus und das Team müssen sofort reagieren. Sie starten das alte on-premise System wieder (Rollback) und analysieren das Problem.

Die Post-Mortem-Analyse zeigt mehrere Probleme:

Problem 1 – Fehlende Daten: 8% der historischen Bestelldaten wurden nicht migriert. Das Migrationsskript hatte einen Fehler bei der Behandlung von Bestellungen mit bestimmten Sonderzeichen.

Problem 2 – Datenbankversion: Das Cloud-ERP verwendet PostgreSQL 15, das on-premise-System PostgreSQL 11. Es gibt Unterschiede in der Behandlung von bestimmten SQL-Funktionen.

Problem 3 – Abhängigkeiten: Das ERP hängt von einem internen Legacy-API ab, das noch nicht migriert wurde.

Markus erstellt einen neuen Migrationsplan:

Phase 1: Alle Daten migrieren (mit dem korrigierten Skript, das Sonderzeichen korrekt behandelt). Danach Vollständigkeitsprüfung.

Phase 2: 4 Wochen Parallelbetrieb. Beide Systeme laufen gleichzeitig. Alle Ergebnisse werden verglichen.

Phase 3: Erst wenn 100% der Ergebnisse übereinstimmen, Switchover.

Vier Wochen später läuft die Migration nach diesem Plan. Diesmal ist alles erfolgreich.

Lösung: Fehlerhafte ursprüngliche Migration. Neue Migration mit korrigiertem Skript, Datenbankversions-Anpassung und 4 Wochen Parallelbetrieb als Sicherheit. Zweite Migration erfolgreich.`,
        englishTranslation: `The ERP cloud migration failed after go-live: calculations were wrong, ordering processes broken. The team immediately rolled back to the on-premise system.

Post-mortem revealed three issues: 8% of orders weren't migrated (migration script bug with special characters), PostgreSQL version differences (11 vs 15), and a dependency on an un-migrated legacy API.

The second migration plan: corrected script with completeness verification, 4-week parallel operation (both systems running simultaneously, results compared), and switchover only when 100% results matched.

Solution: Proper parallel operation period and verification before full cutover made the second migration successful.`
    }
];
