// ==================== NETWORK READINGS PART 2 (id 20–34) ====================
export const networkReadings2 = [
    {
        id: 20,
        title: "Problem 16: Duplicate SSID",
        category: "network",
        germanTitle: "Problem 16: Doppelte SSID – Verbindung mit falschem WLAN",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die SSID", english: "SSID (Wi-Fi network name)" },
            { german: "umbenennen", english: "to rename" },
            { german: "das Nachbargebäude", english: "neighboring building" },
            { german: "das Sicherheitsrisiko", english: "security risk" },
            { german: "eindeutig", english: "unique" }
        ],
        germanText: `Markus bekommt einen Alarm vom Sicherheitssystem. Einige Computer im Büro sind mit einem unbekannten WLAN verbunden. Er prüft die WLAN-Verbindungen der betroffenen Computer und sieht: Sie sind mit einem WLAN namens „Office-WiFi" verbunden. Das Unternehmens-WLAN heißt auch „Office-WiFi"!

Das Nachbargebäude hat ein WLAN mit identischem Namen. Betriebssysteme verbinden sich automatisch mit dem stärksten bekannten Signal. Wenn das WLAN des Nachbars stärker ist, verbinden sich die Computer damit – ohne Warnung.

Das ist ein ernstes Sicherheitsrisiko. Das fremde WLAN ist möglicherweise nicht verschlüsselt. Unternehmensdaten können abgefangen werden.

Markus handelt sofort. Er benennt das Unternehmens-WLAN um: „CompanyNet-Secure". Das ist ein Name, den das Nachbargebäude nicht hat. Er aktualisiert auch die WLAN-Profile auf allen Firmen-Laptops automatisch per Gruppenrichtlinie.

Danach informiert er alle Mitarbeiter: „Prüft immer, mit welchem WLAN ihr verbunden seid. Das richtige heißt jetzt CompanyNet-Secure."

„Ein eindeutiger WLAN-Name ist kein Luxus – er ist Sicherheit", erklärt Markus.

Lösung: WLAN-Name war identisch mit dem des Nachbars. Umbenennung auf einen eindeutigen Namen und Update aller Geräte-Profile löste das Problem.`,
        englishTranslation: `Security monitoring showed computers connecting to an unknown Wi-Fi — the neighboring building had a network named "Office-WiFi," identical to the company's network. Devices auto-connected to the stronger signal, creating a security risk (potentially unencrypted network). Markus renamed the company Wi-Fi to "CompanyNet-Secure" and updated all device profiles.

Solution: Duplicate SSID caused devices to connect to neighbor's network. Renaming to a unique SSID eliminated the security risk.`
    },
    {
        id: 21,
        title: "Problem 17: Network Loop",
        category: "network",
        germanTitle: "Problem 17: Netzwerk-Loop – Das Netzwerk ist komplett überlastet",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Loop", english: "loop" },
            { german: "der Broadcast-Sturm", english: "broadcast storm" },
            { german: "STP", english: "Spanning Tree Protocol" },
            { german: "überlastet", english: "overloaded" },
            { german: "versehentlich", english: "accidentally" }
        ],
        germanText: `Donnerstagnachmittag. Plötzlich ist das gesamte Netzwerk extrem langsam. Fast alle Computer verlieren ihre Verbindung. Markus schaut auf das Monitoring-System: Der Netzwerkverkehr ist bei 98% der Kapazität. Das ist ein Broadcast-Sturm!

Ein Broadcast-Sturm entsteht durch einen Netzwerk-Loop. Wenn zwei Punkte im Netzwerk durch mehr als einen Weg verbunden sind, kreisen Datenpakete endlos und vervielfachen sich. Das blockiert schnell das gesamte Netzwerk.

Markus geht durch das Büro und prüft alle Kabelverbindungen. Er findet das Problem: Ein Mitarbeiter hat einen kleinen privaten Switch mitgebracht und versehentlich zwei Netzwerkports miteinander verbunden. Das hat einen Loop erzeugt.

Markus trennt das falsche Kabel. Sofort sinkt der Netzwerkverkehr. Alle Computer bekommen wieder eine Verbindung.

Danach aktiviert Markus das Spanning Tree Protocol (STP) auf allen Switches. STP erkennt automatisch Loops und blockiert redundante Verbindungen, bevor ein Broadcast-Sturm entstehen kann.

„Eigene Hardware ins Firmennetzwerk anzuschließen ist gefährlich", erklärt Markus. „Das kann das ganze Netzwerk lahmlegen."

Lösung: Netzwerk-Loop durch falsch angeschlossenen Switch. Trennung des Kabels und Aktivierung von STP behoben das Problem.`,
        englishTranslation: `The entire network became critically slow (98% traffic load) — a broadcast storm caused by a network loop. An employee accidentally connected two network ports together with a private switch, causing packets to loop endlessly. Markus removed the cable, immediately dropping traffic to normal levels. He then activated Spanning Tree Protocol (STP) on all switches to prevent future loops.

Solution: Network loop caused by accidental cable misconnection. STP activated to detect and prevent future loops.`
    },
    {
        id: 22,
        title: "Problem 18: Bandwidth Exhausted",
        category: "network",
        germanTitle: "Problem 18: Bandbreite erschöpft – Internet ab 15 Uhr langsam",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Bandbreite", english: "bandwidth" },
            { german: "erschöpft", english: "exhausted / used up" },
            { german: "der Download", english: "download" },
            { german: "begrenzen", english: "to limit" },
            { german: "analysieren", english: "to analyze" }
        ],
        germanText: `Ab 15 Uhr ist das Internet im Büro jeden Tag sehr langsam. Websites laden kaum, E-Mails kommen verzögert an. Aber morgens ist alles gut. Was passiert jeden Nachmittag?

Markus analysiert den Netzwerkverkehr mit einem Traffic-Analyzer. Er schaut auf den Nachmittags-Traffic. Er sieht: Ab 15 Uhr steigt der Download-Traffic extrem an. Er filtert die Daten: Viele Mitarbeiter laden sehr große Dateien herunter – bis zu mehreren Gigabyte. Einige schauen auch private Streaming-Videos während der Arbeitszeit.

Diese Downloads und Streams verbrauchen die gesamte verfügbare Bandbreite der Internetverbindung. Für normale Arbeitstätigkeiten bleibt nichts übrig.

Markus implementiert zwei Maßnahmen. Erstens konfiguriert er QoS: Arbeits-relevante Verbindungen haben Vorrang. Zweitens konfiguriert er ein Traffic-Limit: Private Streaming-Websites und große Downloads sind während der Arbeitszeit auf 10% der Bandbreite begrenzt.

Nach den Änderungen ist das Internet auch nachmittags stabil.

Markus informiert alle Mitarbeiter per E-Mail: Private Streaming-Dienste und große private Downloads sind während der Arbeitszeit nicht mehr in vollem Umfang nutzbar.

Lösung: Private Downloads und Streaming verbrauchten nachmittags die gesamte Bandbreite. Traffic-Management und Limits lösten das Problem.`,
        englishTranslation: `Every afternoon from 3 PM, internet became very slow. Traffic analysis revealed employees were downloading multi-gigabyte files and watching private streaming videos, consuming all available bandwidth. Markus implemented QoS prioritization for work traffic and limited streaming/private downloads to 10% bandwidth during working hours. Internet was immediately stable all day.

Solution: Private downloads and streaming exhausted bandwidth. Traffic management and limits resolved the issue.`
    },
    {
        id: 23,
        title: "Problem 19: SSL Certificate Expired",
        category: "network",
        germanTitle: "Problem 19: SSL-Zertifikat abgelaufen – Website zeigt Fehler",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das SSL-Zertifikat", english: "SSL certificate" },
            { german: "ablaufen", english: "to expire" },
            { german: "verschlüsseln", english: "to encrypt" },
            { german: "der Browser", english: "browser" },
            { german: "erneuern", english: "to renew" }
        ],
        germanText: `Frau Peters versucht, das interne Mitarbeiter-Portal des Unternehmens zu öffnen. Der Browser zeigt aber eine Warnung: „Ihre Verbindung ist nicht sicher. Das Zertifikat dieser Website ist abgelaufen." Sie kann die Seite nicht öffnen. Sie ruft den IT-Support an.

Markus schaut sich die Warnung an. Er kennt das Problem sofort: Das SSL-Zertifikat der Website ist abgelaufen.

Er erklärt: „SSL-Zertifikate schützen die Verbindung zwischen dem Browser und dem Server. Sie verschlüsseln alle Daten. Aber Zertifikate sind nur für eine begrenzte Zeit gültig – meist ein Jahr. Danach müssen sie erneuert werden."

Markus prüft das Zertifikat. Es ist am Vortag um Mitternacht abgelaufen. Er geht zum Webserver und erstellt ein neues SSL-Zertifikat. Er konfiguriert es auf dem Server und startet den Webserver neu.

Frau Peters lädt die Seite neu. Die Warnung ist weg. Das Portal ist erreichbar.

Markus richtet danach ein automatisches Monitoring ein: Er bekommt 30 Tage vor dem Ablauf jedes Zertifikats eine Benachrichtigung. So kann er es rechtzeitig erneuern.

„Abgelaufene Zertifikate blockieren Mitarbeiter und beschädigen das Vertrauen", sagt Markus. „Monitoring ist hier unverzichtbar."

Lösung: SSL-Zertifikat der Website war abgelaufen. Erneuerung des Zertifikats und Aktivierung von automatischen Ablauf-Benachrichtigungen.`,
        englishTranslation: `Ms. Peters couldn't access the company portal — the browser showed "Connection not secure. Certificate expired." SSL certificates secure and encrypt connections between browsers and servers but have limited validity (usually one year). The certificate expired at midnight. Markus renewed right it and restarted the web server. He also set up monitoring to alert 30 days before any certificate expires.

Solution: SSL certificate expired. Renewal immediately restored access. Monitoring prevents future incidents.`
    },
    {
        id: 24,
        title: "Problem 20: Port Scanning Attack",
        category: "network",
        germanTitle: "Problem 20: Port-Scanning-Angriff von außen",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Port-Scan", english: "port scan" },
            { german: "der Angreifer", english: "attacker" },
            { german: "die Firewall", english: "firewall" },
            { german: "sperren", english: "to block" },
            { german: "verdächtig", english: "suspicious" }
        ],
        germanText: `Das Sicherheitssystem sendet einen Alarm: Ungewöhnlicher Netzwerkverkehr von einer externen IP-Adresse. Markus öffnet das Sicherheits-Dashboard und analysiert die Logs.

Er sieht: Eine externe IP-Adresse (203.0.113.42) sendet seit 20 Minuten Verbindungsanfragen an fast alle Ports des Unternehmensrouters – von Port 1 bis Port 65535. Das ist ein klassischer Port-Scan. Angreifer verwenden Port-Scans, um offene Ports zu finden und Schwachstellen zu suchen.

Markus sperrt sofort die IP-Adresse 203.0.113.42 in der Firewall. Die Anfragen hören sofort auf.

Dann analysiert er die Logs genauer. Er sieht, dass 23 der gescannten Ports offen waren. Einige dieser Ports braucht das Unternehmen nicht wirklich. Markus schließt alle nicht benötigten Ports.

Er richtet auch eine automatische Regel ein: Wenn eine IP-Adresse mehr als 50 Verbindungsversuche pro Minute macht, wird sie automatisch gesperrt.

Markus schreibt einen Sicherheitsbericht und informiert die Geschäftsleitung über den Vorfall.

„Port-Scans sind oft der erste Schritt eines Angriffs", erklärt Markus. „Schnelles Reagieren und das Schließen nicht benötigter Ports sind sehr wichtig."

Lösung: Port-Scanning-Angriff erkannt. IP-Adresse gesperrt, unnötige Ports geschlossen, automatische Sperrregel eingerichtet.`,
        englishTranslation: `Security monitoring detected an external IP address scanning all ports (1–65535) — a classic port scan used by attackers to find open ports and vulnerabilities. Markus immediately blocked the attacker's IP in the firewall, then closed all unnecessary open ports (23 were found). He also configured an auto-block rule for any IP making more than 50 connection attempts per minute.

Solution: Port scan attack detected and blocked. Unnecessary ports closed and automated protection rules added.`
    },
    {
        id: 25,
        title: "Problem 21: Wrong Proxy Settings",
        category: "network",
        germanTitle: "Problem 21: Falsche Proxy-Einstellungen – Keine externen Websites",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Proxy-Server", english: "proxy server" },
            { german: "die Einstellungen", english: "settings" },
            { german: "falsch", english: "wrong / incorrect" },
            { german: "überprüfen", english: "to check / verify" },
            { german: "intern", english: "internal" }
        ],
        germanText: `Herr Bauer ist neu im Unternehmen. Sein Computer wurde gestern eingerichtet. Heute möchte er eine externe Website öffnen. Aber der Browser zeigt: „Seite nicht gefunden." Interne Seiten des Unternehmens funktionieren – aber keine externen.

Er ruft Markus an.

Markus denkt sofort an Proxy-Einstellungen. Das Unternehmen verwendet einen Proxy-Server für den Internetzugang. Alle Browseranfragen gehen zuerst zum Proxy, der sie dann weiterleitet. Wenn die Proxy-Einstellungen nicht korrekt sind, geht der Browser zum falschen Server oder findet keinen.

Markus öffnet die Browser-Einstellungen auf Herrn Bauers Computer. Er schaut auf die Proxy-Konfiguration. Die Proxy-Adresse ist „10.0.0.5" – aber der richtige Proxy-Server ist „10.0.1.5". Eine Ziffer ist falsch!

Markus korrigiert die Proxy-Adresse. Sofort kann Herr Bauer externe Websites öffnen.

„Das ist ein Tippfehler bei der Einrichtung", sagt Markus. „Ich sollte die Proxy-Einstellungen bei neuen Computern automatisch über die Gruppenrichtlinie setzen. Dann können keine Tippfehler mehr passieren."

Er implementiert die automatische Konfiguration noch am selben Tag.

Lösung: Proxy-Server-Adresse war falsch eingetragen. Korrektur der Adresse stellte den externen Internetzugang sofort her.`,
        englishTranslation: `A new employee's computer could access internal sites but not external websites. Markus checked proxy settings — the proxy address was "10.0.0.5" instead of "10.0.1.5" (one digit wrong). Correcting the address immediately restored external internet access. Markus then configured automatic proxy settings via Group Policy to prevent future typos.

Solution: Wrong proxy server address. Correcting it immediately restored external website access.`
    },
    {
        id: 26,
        title: "Problem 22: Outdated DNS Cache",
        category: "network",
        germanTitle: "Problem 22: Veralteter DNS-Cache – Neue Website nicht erreichbar",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der DNS-Cache", english: "DNS cache" },
            { german: "veraltet", english: "outdated / stale" },
            { german: "leeren", english: "to flush / clear" },
            { german: "die IP-Adresse", english: "IP address" },
            { german: "aktualisieren", english: "to update" }
        ],
        germanText: `Das Web-Team des Unternehmens hat die Unternehmenswebsite auf einen neuen Server umgezogen. Die neue IP-Adresse ist seit gestern aktiv. Aber Frau Sommer kann die Website nicht öffnen. Ihr Browser zeigt: „Seite nicht gefunden." Andere Kollegen können die Seite öffnen. Warum funktioniert es bei ihr nicht?

Frau Sommer ruft Markus an.

Markus erklärt das Problem: „Jeder Computer speichert DNS-Informationen in einem Cache. Wenn Ihr Computer die IP-Adresse einer Website kennt, speichert er sie lokal. Das ist schneller, als jedes Mal beim DNS-Server anzufragen. Aber wenn sich die IP-Adresse ändert, hat Ihr Computer noch die alte Adresse im Cache."

Die Lösung ist einfach: Markus öffnet die Eingabeaufforderung auf Frau Sommers Computer und gibt den Befehl ein: „ipconfig /flushdns". Das leert den DNS-Cache. Der Computer löscht alle gespeicherten DNS-Informationen.

Frau Sommer lädt die Website nach dem Befehl neu. Sie öffnet sich sofort.

„Das ist ein sehr häufiges Problem nach einem Server-Umzug", erklärt Markus. „ Immer daran denken: ipconfig /flushdns."

Frau Sommer schreibt den Befehl auf einen Notizzettel.

Lösung: DNS-Cache enthielt die alte IP-Adresse der Website. „ipconfig /flushdns" leerte den Cache. Danach war die neue Seite sofort erreichbar.`,
        englishTranslation: `After moving the company website to a new server, Ms. Sommer couldn't access it though others could. Her computer had the old IP address cached. Markus ran "ipconfig /flushdns" to clear the DNS cache. After clearing it, the website loaded immediately with the new address.

Solution: DNS cache stored the old server IP. Running "ipconfig /flushdns" cleared the cache and immediately resolved the issue.`
    },
    {
        id: 27,
        title: "Problem 23: Defective Network Card",
        category: "network",
        germanTitle: "Problem 23: Defekte Netzwerkkarte – Kein Netzwerk trotz allem",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Netzwerkkarte", english: "network card / NIC" },
            { german: "defekt", english: "defective / broken" },
            { german: "austauschen", english: "to replace" },
            { german: "diagnostizieren", english: "to diagnose" },
            { german: "die Hardware", english: "hardware" }
        ],
        germanText: `Frau Baum hat plötzlich keine Netzwerkverbindung. Markus kommt und beginnt mit der Diagnose.

Zuerst prüft er das Kabel mit einem Kabeltester: in Ordnung. Dann steckt er das Kabel in einen anderen Switch-Port: keine Verbindung. Er verbindet das Kabel mit einem anderen Computer: Der andere Computer verbindet sich sofort. Das Kabel und der Switch-Port sind nicht das Problem.

Markus schaut auf Frau Baums Computer. Die LED-Lampe an der Netzwerkkarte leuchtet nicht – auch nicht wenn das Kabel angeschlossen ist. Das ist sehr ungewöhnlich. Bei einer funktionierenden Netzwerkkarte muss beim Anschließen die LED leuchten.

Markus öffnet den Gerätemanager. Die Netzwerkkarte zeigt ein gelbes Ausrufezeichen: „Gerät funktioniert nicht." Er versucht, den Treiber neu zu installieren – kein Erfolg. Er startet den Computer neu – kein Erfolg. Die Netzwerkkarte ist defekt.

Markus hat eine Ersatz-Netzwerkkarte im Lager. Er öffnet den Computer und tauscht die Karte aus. Nach dem Neustart erkennt Windows die neue Karte sofort und die Verbindung funktioniert.

„Wenn Kabel, Port und Software alle in Ordnung sind, ist oft die Hardware das Problem", erklärt Markus.

Lösung: Netzwerkkarte war defekt. Austausch durch neue Karte stellte die Verbindung sofort wieder her.`,
        englishTranslation: `Ms. Baum had no network connection. Markus methodically tested: cable (fine), switch port change (no connection), cable on another computer (works immediately). The NIC LED never lit up even with cable connected. Device Manager showed an error. Driver reinstallation failed. The network card was defective. Markus replaced it with a spare — Windows recognized it immediately after reboot.

Solution: Defective network card. Hardware replacement immediately restored network connectivity.`
    },
    {
        id: 28,
        title: "Problem 24: Wrong System Time (NTP)",
        category: "network",
        germanTitle: "Problem 24: Falsche Systemzeit – Dienste funktionieren nicht",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Systemzeit", english: "system time" },
            { german: "der NTP-Server", english: "NTP server (time server)" },
            { german: "synchronisieren", english: "to synchronize" },
            { german: "die Authentifizierung", english: "authentication" },
            { german: "abweichen", english: "to deviate / differ" }
        ],
        germanText: `Mehrere Mitarbeiter haben heute Probleme bei der Anmeldung. Die Authentifizierung schlägt fehl, obwohl Passwörter korrekt sind. Auch einige Sicherheitszertifikate werden als „nicht gültig" angezeigt, obwohl sie noch nicht abgelaufen sind. Die Fehler sind seltsam und schwer zu erklären.

Markus untersucht das Problem. Er schaut auf die Systemzeit verschiedener Computer. Er sieht das Problem: Die Computer haben unterschiedliche Uhrzeiten! Einige Computer zeigen 14:30, andere 14:45 – eine Differenz von 15 Minuten.

Viele Authentifizierungsprotokolle (wie Kerberos) erfordern, dass alle Computer im Netzwerk fast dieselbe Uhrzeit haben. Wenn die Zeiten zu stark abweichen, lehnt das System die Authentifizierung ab.

Markus richtet einen NTP-Server (Network Time Protocol) ein. NTP synchronisiert automatisch die Uhrzeit aller Computer im Netzwerk. Er konfiguriert den internen NTP-Server als Zeitquelle für alle Geräte über die Gruppenrichtlinie.

Nach der Synchronisierung haben alle Computer die gleiche Uhrzeit. Die Authentifizierungsprobleme verschwinden sofort.

„Korrekte Systemzeit ist für viele Sicherheitsprotokolle kritisch", erklärt Markus. „NTP ist ein einfaches aber wichtiges Protokoll."

Lösung: Zeitabweichungen zwischen Computern verursachten Authentifizierungsfehler. NTP-Server eingerichtet und alle Uhrzeiten synchronisiert.`,
        englishTranslation: `Multiple employees had authentication failures despite correct passwords, and valid certificates appeared invalid. Markus found computers had different system times (up to 15 minutes difference). Authentication protocols like Kerberos require synchronized clocks. Markus set up an NTP server and configured all devices to synchronize via Group Policy. Authentication problems disappeared immediately.

Solution: Clock drift between computers caused authentication failures. NTP server setup synchronized all clocks.`
    },
    {
        id: 29,
        title: "Problem 25: Too Many Open Connections",
        category: "network",
        germanTitle: "Problem 25: Zu viele offene TCP-Verbindungen – Server antwortet langsam",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die TCP-Verbindung", english: "TCP connection" },
            { german: "offen", english: "open" },
            { german: "der Speicher", english: "memory" },
            { german: "der Software-Fehler", english: "software bug" },
            { german: "das Update", english: "update" }
        ],
        germanText: `Der Datenbankserver des Unternehmens antwortet immer langsamer. Anwendungen, die auf die Datenbank zugreifen, brauchen sehr lange. Die Mitarbeiter beschweren sich über lange Wartezeiten. Das ERP-System ist fast nicht mehr nutzbar.

Markus verbindet sich mit dem Datenbankserver und führt eine Diagnose durch. Er gibt den Befehl ein, der alle aktiven TCP-Verbindungen anzeigt. Das Ergebnis: Es gibt 4.782 offene Verbindungen! Normal sind etwa 50-100.

Fast alle Verbindungen sind im Status „ESTABLISHED" – sie wurden geöffnet, aber nie geschlossen. Das verbraucht den gesamten Arbeitsspeicher des Servers. Deshalb ist er so langsam.

Markus analysiert, welche Anwendung so viele Verbindungen öffnet. Es ist die Lagerverwaltungssoftware. Er schaut in die Software-Logs und findet einen Fehler: Die Software öffnet bei jeder Datenbankabfrage eine neue Verbindung, schließt aber die alte nicht. Das ist ein Software-Bug – ein Fehler in der Programmierung.

Markus kontaktiert den Software-Hersteller. Drei Tage später gibt es ein Update, das den Fehler behebt. Nach dem Update öffnet die Software Verbindungen korrekt und schließt sie auch wieder.

Lösung: Software-Bug verursachte tausende offene TCP-Verbindungen. Hersteller-Update behebt den Fehler dauerhaft.`,
        englishTranslation: `The company's database server was extremely slow. Markus found 4,782 open TCP connections (normal is 50–100). The warehouse management software was opening a new database connection with every query but never closing old ones — a software bug consuming all server memory. Markus contacted the vendor, and an update released three days later fixed the bug permanently.

Solution: Memory leak (connection leak) in software. Vendor update fixed the bug.`
    },
    {
        id: 30,
        title: "Problem 26: No Network Monitoring",
        category: "network",
        germanTitle: "Problem 26: Kein Netzwerk-Monitoring – Probleme werden zu spät erkannt",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das Monitoring", english: "monitoring" },
            { german: "die Benachrichtigung", english: "notification / alert" },
            { german: "erkennen", english: "to detect" },
            { german: "proaktiv", english: "proactive" },
            { german: "das Dashboard", english: "dashboard" }
        ],
        germanText: `Markus hat heute einen sehr langen Tag. Er hat 26 Netzwerkprobleme gelöst. Jeden Tag kommen die Mitarbeiter zu ihm, wenn etwas nicht funktioniert. Er reagiert immer – aber er reagiert erst, wenn das Problem schon da ist. Das ist reaktives Arbeiten.

Am Abend setzt er sich an seinen Schreibtisch und denkt nach. „Viele dieser Probleme hätte ich früher erkennen können. Der DHCP-Pool war fast voll, bevor er voll wurde. Das SSL-Zertifikat lief gestern aus – ich hätte das schon letzte Woche wissen können. Der Datenbankserver war seit Tagen langsam."

Er entschließt sich, ein professionelles Netzwerk-Monitoring-System einzurichten.

Er instaliert eine Monitoring-Software. Er konfiguriert Schwellenwerte:
- DHCP-Pool: Alarm wenn 80% belegt
- SSL-Zertifikate: Alarm 30 Tage vor Ablauf
- Server-Antwortzeit: Alarm wenn zu langsam
- Paketverlust: Alarm ab 1%
- Bandbreite: Alarm wenn 90% erreicht

Das System sendet Benachrichtigungen per E-Mail und SMS. Er bekommt jetzt sofort einen Alarm, wenn etwas nicht stimmt.

„Monitoring ist der Unterschied zwischen reaktiv und proaktiv", sagt Markus. „Jetzt erkenne ich Probleme, bevor sie Probleme werden."

Lösung: Professionelles Monitoring-System eingerichtet. Automatische Alarme für alle kritischen Netzwerk-Parameter aktiviert.`,
        englishTranslation: `After a long day solving 26 network problems, Markus realized he was always reactive — responding after problems occurred. He installed a network monitoring system with alerts for: DHCP pool at 80%, SSL certificates expiring in 30 days, server slowness, packet loss over 1%, and bandwidth at 90%. Notifications go via email and SMS immediately when thresholds are crossed.

Solution: Professional monitoring system with automated alerts transforms reactive into proactive network management.`
    },
    {
        id: 31,
        title: "Problem 27: Wi-Fi Interference",
        category: "network",
        germanTitle: "Problem 27: WLAN-Interferenz – Mikrowelle stört das Signal",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Interferenz", english: "interference" },
            { german: "der Kanal", english: "channel" },
            { german: "wechseln", english: "to change / switch" },
            { german: "stören", english: "to interfere / disturb" },
            { german: "messen", english: "to measure" }
        ],
        germanText: `In der Teeküche gibt es ein WLAN-Problem. Wenn Mitarbeiter in der Nähe der Küche sitzen, wird das WLAN um 12 Uhr mittags immer sehr schlecht. Aber nur mittags! Das ist sehr seltsam.

Markus geht um 12 Uhr in die Küche. Er öffnet seine WLAN-Analyse-App und misst die Signalqualität. Das WLAN-Signal ist gut. Aber er sieht viele Fehler und Wiederholungs-Anfragen. Das deutet auf Interferenzen hin.

Dann beobachtet er die Küche. Er sieht: Die Mitarbeiter wärmen ihr Mittagessen in der Mikrowelle auf. Gleichzeitig wird das WLAN schlechter!

Das ist das Problem: Mikrowellen-Geräte arbeiten auf einer Frequenz von 2,4 GHz. Viele WLAN-Geräte arbeiten ebenfalls auf 2,4 GHz. Eine Mikrowelle sendet starke elektromagnetische Strahlung und stört dabei das WLAN-Signal.

Markus hat zwei Lösungen. Erstens ändert er den WLAN-Kanal des Access Points von Kanal 6 auf Kanal 11 – das hilft ein wenig. Besser: Er stellt den Access Point in der Nähe der Küche von 2,4 GHz auf 5 GHz um. Auf 5 GHz gibt es keine Interferenz durch Mikrowellen.

Nach der Umstellung ist das WLAN auch um 12 Uhr stabil.

Lösung: Mikrowelle störte WLAN auf 2,4 GHz. Umstellung des Access Points auf 5 GHz löste die Interferenz.`,
        englishTranslation: `Wi-Fi near the kitchen always became poor at noon. Markus observed that employees heating food in the microwave coincided with Wi-Fi degradation. Microwaves operate at 2.4 GHz — the same frequency as many Wi-Fi networks — causing interference. Switching the nearby access point to 5 GHz (unaffected by microwaves) resolved the interference completely.

Solution: Microwave interference on 2.4 GHz. Switching access point to 5 GHz eliminated the problem.`
    },
    {
        id: 32,
        title: "Problem 28: Wrong MTU Size",
        category: "network",
        germanTitle: "Problem 28: Falsche MTU-Größe – Große Dateien übertragen nicht",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die MTU", english: "MTU (Maximum Transmission Unit)" },
            { german: "die Paketgröße", english: "packet size" },
            { german: "fragmentieren", english: "to fragment" },
            { german: "testen", english: "to test" },
            { german: "anpassen", english: "to adjust" }
        ],
        germanText: `Herr Jung hat ein seltsames Problem. Kleine Dateien kann er problemlos über das VPN senden und empfangen. Aber wenn er große Dateien überträgt, bricht die Verbindung ab. Websites laden auch teilweise nur halb.

Markus kennt dieses Muster: Es klingt nach einem MTU-Problem. MTU steht für „Maximum Transmission Unit" – das ist die maximale Größe eines Netzwerkpakets.

Er testet mit dem Ping-Befehl und verschiedenen Paketgrößen: „ping 8.8.8.8 -f -l 1500" – Fehler. „ping 8.8.8.8 -f -l 1400" – funktioniert. Er reduziert den Wert weiter und findet: Bei 1380 Bytes funktioniert es sicher.

Das Problem: Die VPN-Verbindung fügt eigene Datenpakete hinzu (für Verschlüsselung). Dadurch werden Pakete durch die normale Größe von 1500 Bytes zu groß für einige Netzwerksegmente. Große Pakete werden dann nicht übertragen.

Markus ändert die MTU-Einstellung auf Herrn Jungs Computer auf 1380 Bytes. Sofort können auch große Dateien problemlos übertragen werden. Websites laden vollständig.

„MTU-Probleme sind oft schwer zu erkennen, weil kleine Dateien funktionieren", erklärt Markus. „Erst bei großen Übertragungen zeigt sich das Problem."

Lösung: MTU war zu groß für die VPN-Verbindung. Anpassung auf 1380 Bytes löste das Problem mit großen Dateiübertragungen.`,
        englishTranslation: `Mr. Jung could send small files over VPN fine, but large files always failed. Markus suspected an MTU (Maximum Transmission Unit) issue. Ping tests with different packet sizes found the maximum working size was 1380 bytes (VPN encryption overhead reduced the effective packet size). Setting MTU to 1380 bytes on Mr. Jung's computer immediately resolved large file transfers.

Solution: MTU too large for VPN overhead. Adjusting MTU to 1380 bytes fixed large file transfer issues.`
    },
    {
        id: 33,
        title: "Problem 29: Routing Table Error",
        category: "network",
        germanTitle: "Problem 29: Routing-Fehler – Daten gehen zum falschen Ziel",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Routing-Tabelle", english: "routing table" },
            { german: "die Route", english: "route" },
            { german: "falsch", english: "wrong / incorrect" },
            { german: "weiterleiten", english: "to forward / route" },
            { german: "die Niederlassung", english: "branch office" }
        ],
        germanText: `Das Unternehmen hat eine neue Niederlassung in München. Die Niederlassung ist per VPN mit der Zentrale verbunden. Aber die Mitarbeiter in München können auf bestimmte Server in der Zentrale nicht zugreifen. Andere Verbindungen funktionieren.

Markus analysiert das Problem. Er verbindet sich vom Münchner Netzwerk aus und versucht, den Server zu erreichen. Er verwendet den Befehl „traceroute", um zu sehen, wie die Datenpakete reisen. Das Ergebnis ist überraschend: Die Pakete gehen nicht zur Zentrale, sondern ins Internet!

Das ist ein Routing-Fehler. Der Router in München weiß nicht, dass er bestimmte Adressen über den VPN-Tunnel senden soll. Er schickt sie stattdessen ins Internet – dort sind sie nicht erreichbar.

Markus öffnet die Routing-Tabelle des Münchner Routers. Er prüft alle Einträge. Er sieht den Fehler: Für das Subnetz 10.0.2.0/24 (das Subnetz der betroffenen Server) gibt es keinen Eintrag für den VPN-Tunnel. Dieser Eintrag wurde beim Einrichten vergessen.

Markus fügt die fehlende Route hinzu: Alle Pakete für 10.0.2.0/24 gehen über den VPN-Tunnel. Sofort können die Münchner Mitarbeiter auf die Server zugreifen.

Lösung: Fehlender Routing-Eintrag in der Routing-Tabelle des Münchner Routers. Route hinzugefügt, Problem sofort gelöst.`,
        englishTranslation: `The Munich branch office couldn't access certain headquarters servers — packets for those servers were being routed to the internet instead of through the VPN tunnel. Traceroute revealed the routing mistake. The Munich router's routing table was missing an entry for subnet 10.0.2.0/24. Markus added the missing route pointing that subnet through the VPN tunnel.

Solution: Missing routing table entry misdirected traffic. Adding the correct route immediately fixed access.`
    },
    {
        id: 34,
        title: "Problem 30: ARP Spoofing Attack",
        category: "network",
        germanTitle: "Problem 30: ARP-Spoofing-Angriff – Ein Gerät täuscht das Netzwerk",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das ARP-Spoofing", english: "ARP spoofing (network attack)" },
            { german: "der Angreifer", english: "attacker" },
            { german: "abfangen", english: "to intercept" },
            { german: "die Sicherheitsmaßnahme", english: "security measure" },
            { german: "isolieren", english: "to isolate" }
        ],
        germanText: `Das Sicherheitssystem meldet einen kritischen Alarm: „ARP-Spoofing erkannt." Markus öffnet sofort das Dashboard und analysiert die Situation.

Er erklärt kurz, was ARP-Spoofing ist: „ARP ist ein Protokoll, mit dem Computer im Netzwerk die MAC-Adresse eines anderen Geräts finden. Beim ARP-Spoofing sendet ein Angreifer falsche ARP-Informationen. Er behauptet: 'Ich bin der Router!' Dann gehen alle Datenpakete zuerst durch den Computer des Angreifers. Er kann sie lesen oder verändern – ohne dass jemand es merkt."

Markus identifiziert das betroffene Gerät: Es ist ein Laptop mit der IP-Adresse 192.168.1.88. Er geht sofort zum Switch und isoliert den Port, an dem dieser Laptop angeschlossen ist. Der Laptop ist vom Netzwerk getrennt.

Dann geht er zum Laptop. Es gehört einem Praktikanten. Der Praktikant hat unwissentlich eine Hacking-Software heruntergeladen – ein sogenanntes „Man-in-the-Middle"-Angriffstool.

Markus entfernt die Software und erklärt dem Praktikanten, was passiert ist. Er aktiviert danach „Dynamic ARP Inspection" (DAI) auf allen Switches. DAI erkennt automatisch falsche ARP-Pakete und blockiert sie.

„ARP-Spoofing ist ein gefährlicher Angriff, weil er unsichtbar ist", sagt Markus. „DAI schützt das Netzwerk automatisch davor."

Lösung: ARP-Spoofing durch unwissentlich installierte Malware erkannt. Gerät isoliert, Software entfernt, Dynamic ARP Inspection aktiviert.`,
        englishTranslation: `Security monitoring detected ARP spoofing — an attack where a device sends false information claiming to be the router, intercepting all network traffic. Markus traced the attack to a laptop (192.168.1.88) belonging to an intern who unknowingly downloaded a Man-in-the-Middle hacking tool. He isolated the device, removed the malicious software, and enabled Dynamic ARP Inspection (DAI) on all switches to automatically detect and block future ARP spoofing.

Solution: ARP spoofing attack detected and stopped. Dynamic ARP Inspection activated to prevent future attacks.`
    }
];
