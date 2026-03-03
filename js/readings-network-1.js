// ==================== NETWORK READINGS PART 1 (id 5–19) ====================
export const networkReadings1 = [
    {
        id: 5,
        title: "Problem 1: No Internet – Cable Disconnected",
        category: "network",
        germanTitle: "Problem 1: Kein Internet – Kabel nicht angeschlossen",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das Netzwerkkabel", english: "network cable" },
            { german: "anschließen", english: "to plug in / connect" },
            { german: "die Verbindung", english: "connection" },
            { german: "die Fehlermeldung", english: "error message" },
            { german: "prüfen", english: "to check" }
        ],
        germanText: `Frau Müller arbeitet in der Buchhaltung. Am Montagmorgen öffnet sie ihren Computer und möchte ihre E-Mails lesen. Aber der Browser zeigt sofort eine Fehlermeldung: „Keine Internetverbindung." Sie ruft Markus an, den Netzwerkadministrator.

Markus kommt in ihr Büro. Er schaut auf die Taskleiste. Das Netzwerksymbol zeigt ein rotes „X". Das bedeutet: keine aktive Verbindung. Er geht hinter den Schreibtisch und schaut sich das Kabel an. Das Netzwerkkabel hängt locker aus dem Anschluss. Beim Reinigen hat jemand versehentlich dagegen gestoßen.

Markus steckt das Kabel fest in den Anschluss. Es macht ein kleines Klick-Geräusch. Nach wenigen Sekunden funktioniert die Verbindung wieder. Frau Müller öffnet den Browser – die Seite lädt sofort.

„Bei Verbindungsproblemen immer zuerst das Kabel prüfen", erklärt Markus. „Die kleine LED-Lampe an der Netzwerkkarte muss grün leuchten. Wenn sie aus ist, ist das Kabel nicht richtig angeschlossen."

Frau Müller nickt: „Das merke ich mir! Danke, Markus."

Markus notiert das Problem in seinem Ticketsystem. Die Lösung war heute einfach und schnell. Aber er weiß: Es gibt viele andere Netzwerkprobleme, die viel mehr Zeit und Analyse brauchen.

Lösung: Das Netzwerkkabel war nicht richtig angeschlossen. Nach dem Einstecken war die Verbindung sofort wiederhergestellt. Immer zuerst alle physischen Verbindungen prüfen, bevor man komplizierte Diagnosen beginnt.`,
        englishTranslation: `Ms. Müller had no internet — the browser showed "No network connection." Markus found the network cable loosely hanging from the port, knocked loose during office cleaning. After firmly plugging it in (it clicked into place), the connection was instantly restored.

"Always check cables first," Markus explained. "The LED on the network card must be green. If it's off, the cable isn't properly connected."

Solution: Network cable was disconnected. Reconnecting it immediately fixed the problem. Always check physical connections before starting complex diagnostics.`
    },
    {
        id: 6,
        title: "Problem 2: Slow Wi-Fi – Too Many Devices",
        category: "network",
        germanTitle: "Problem 2: Langsames WLAN – Zu viele Geräte",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das WLAN", english: "Wi-Fi" },
            { german: "der Access Point", english: "access point" },
            { german: "die Bandbreite", english: "bandwidth" },
            { german: "die Kapazität", english: "capacity" },
            { german: "verteilen", english: "to distribute" }
        ],
        germanText: `Nach der Mittagspause kommen alle Mitarbeiter zurück ins Büro. Gleichzeitig verbinden sich über 80 Smartphones, Tablets und Laptops mit dem WLAN. Websites laden sehr langsam, Videokonferenzen brechen ab. Mehrere Mitarbeiter schreiben an den IT-Support.

Markus öffnet das WLAN-Monitoring-System. Er sieht sofort das Problem: Es gibt nur einen einzigen Access Point im gesamten Büro. Dieser ist mit 83 Geräten verbunden. Ein Access Point hat aber eine begrenzte Kapazität. Mit so vielen Geräten bekommt jedes Gerät nur sehr wenig Bandbreite.

Die Lösung: Markus installiert zwei zusätzliche Access Points – einen links und einen rechts im Büro. Er konfiguriert alle drei mit der gleichen SSID, aber auf verschiedenen WLAN-Kanälen, damit es keine Störungen gibt.

Nach der Installation verteilen sich die Geräte automatisch auf alle drei Access Points. Jeder hat jetzt rund 28 Geräte. Das WLAN ist sofort wieder schnell und stabil.

„Ein Access Point hat eine begrenzte Kapazität", erklärt Markus. „In einem großen Büro braucht man mehrere Access Points. So verteilt sich der Datenverkehr gleichmäßig und alle haben eine gute Verbindung."

Lösung: Zwei zusätzliche Access Points wurden installiert. Die Geräte verteilten sich automatisch. Das WLAN ist jetzt schnell und stabil.`,
        englishTranslation: `After lunch, 83 devices simultaneously connected to the single office access point, making Wi-Fi very slow and dropping video calls. Markus installed two additional access points on different Wi-Fi channels with the same SSID. Devices automatically redistributed (about 28 each), and Wi-Fi was immediately fast again.

Solution: Additional access points were installed to distribute the load. Each access point now handles fewer devices, providing stable, fast connections.`
    },
    {
        id: 7,
        title: "Problem 3: IP Address Conflict",
        category: "network",
        germanTitle: "Problem 3: IP-Adressenkonflikt – Zwei Geräte, eine Adresse",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die IP-Adresse", english: "IP address" },
            { german: "der Konflikt", english: "conflict" },
            { german: "statisch", english: "static / fixed" },
            { german: "der DHCP-Server", english: "DHCP server" },
            { german: "eindeutig", english: "unique" }
        ],
        germanText: `Herr Weber hat ein seltsames Problem. Manchmal hat er eine Netzwerkverbindung, manchmal nicht. Das passiert zufällig und ohne erkennbaren Grund. Er ruft Markus an.

Markus öffnet die Eingabeaufforderung auf Herrn Webers Computer und gibt den Befehl „ipconfig" ein. Die IP-Adresse ist 192.168.1.50. Dann sucht Markus im Netzwerk-Scanner nach allen Geräten mit dieser Adresse. Er findet zwei Geräte: Herrn Webers Computer und den neuen Drucker in der dritten Etage!

Das ist ein IP-Adressenkonflikt. Beide Geräte haben dieselbe IP-Adresse. Das Netzwerk weiß nicht, welches Gerät gemeint ist. Deshalb gibt es zufällige Verbindungsprobleme.

Der Drucker hat eine manuelle, statische IP-Adresse bekommen. Leider war diese Adresse schon vom DHCP-Server vergeben. Das ist ein häufiger Fehler bei manuellen Konfigurationen.

Markus ändert die IP-Adresse des Druckers auf 192.168.1.150 – eine Adresse außerhalb des DHCP-Bereichs. So kann dieser Fehler nicht mehr passieren. Nach einem Neustart ist der Konflikt gelöst. Herrn Webers Verbindung ist jetzt stabil.

„Jedes Gerät im Netzwerk braucht eine eindeutige IP-Adresse", erklärt Markus. „Statische Adressen müssen immer außerhalb des DHCP-Bereichs liegen."

Lösung: Drucker hatte dieselbe IP-Adresse wie Herrn Webers Computer. Die neue statische IP außerhalb des DHCP-Bereichs löste das Problem.`,
        englishTranslation: `Mr. Weber had random, intermittent network disconnections. Markus ran "ipconfig" and found his IP (192.168.1.50) was also assigned to the new printer — an IP address conflict. The network didn't know which device to contact.

Markus changed the printer's static IP to 192.168.1.150, outside the DHCP range. After restarting, Mr. Weber's connection was immediately stable.

Solution: IP address conflict between two devices. Assigning the printer a unique static IP outside the DHCP range resolved the issue permanently.`
    },
    {
        id: 8,
        title: "Problem 4: DNS Server Not Working",
        category: "network",
        germanTitle: "Problem 4: DNS-Server funktioniert nicht – Websites nicht erreichbar",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der DNS-Server", english: "DNS server" },
            { german: "die Namensauflösung", english: "name resolution" },
            { german: "der Ping", english: "ping" },
            { german: "öffentlich", english: "public" },
            { german: "abstürzen", english: "to crash" }
        ],
        germanText: `Frau Klein aus dem Verkauf kann keine Websites öffnen. Der Browser zeigt immer: „DNS-Server nicht erreichbar." Sie hat aber eine aktive Netzwerkverbindung. Das ist seltsam.

Markus erklärt kurz: „DNS ist wie ein Telefonbuch für das Internet. Wenn Sie 'google.com' eingeben, fragt Ihr Computer beim DNS-Server nach der IP-Adresse. Ohne DNS-Server findet der Browser keine Website."

Markus testet die Verbindung. Er gibt in die Eingabeaufforderung ein: „ping www.google.com" – Fehler. Dann: „ping 8.8.8.8" – das funktioniert! Das Internet ist aktiv. Aber die Namensauflösung funktioniert nicht. Das Problem ist der DNS-Server.

Markus prüft die Router-Konfiguration. Der interne DNS-Server des Unternehmens ist heute Morgen abgestürzt. Er ändert die DNS-Einstellungen im Router auf öffentliche Server: 8.8.8.8 (Google DNS) und 1.1.1.1 (Cloudflare DNS).

Nach einem kurzen Neustart der Computer können alle Mitarbeiter wieder Websites öffnen. Später repariert Markus den internen DNS-Server und stellt ihn wieder als primären Server ein.

„Öffentliche DNS-Server sind eine gute Notlösung", sagt Markus. „Aber für das Unternehmen ist ein eigener DNS-Server besser."

Lösung: Interner DNS-Server abgestürzt. Umstellung auf öffentliche DNS-Server stellte den Internetzugang sofort wieder her.`,
        englishTranslation: `Ms. Klein couldn't open websites despite having an active network connection. Markus tested: "ping www.google.com" failed, but "ping 8.8.8.8" worked — internet was active, but DNS name resolution was broken. The internal DNS server had crashed.

Markus changed the router's DNS to public servers (8.8.8.8 and 1.1.1.1). Websites were accessible again immediately. He later repaired and restored the internal DNS server.

Solution: Internal DNS server crashed. Switching to public DNS servers immediately restored website access.`
    },
    {
        id: 9,
        title: "Problem 5: Router Crash",
        category: "network",
        germanTitle: "Problem 5: Router-Absturz – Das ganze Büro ohne Internet",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Router", english: "router" },
            { german: "der Absturz", english: "crash" },
            { german: "die Firmware", english: "firmware" },
            { german: "aktualisieren", english: "to update" },
            { german: "das Log", english: "log / log file" }
        ],
        germanText: `Freitagmorgen, 9:00 Uhr. Plötzlich haben alle 50 Mitarbeiter gleichzeitig kein Internet. Das Telefon von Markus klingelt ununterbrochen. Er geht sofort in den Serverraum.

Der Router blinkt rot statt grün zu leuchten. Markus trennt kurz die Stromversorgung und verbindet sie wieder. Nach zwei Minuten sind alle LEDs grün. Das Internet funktioniert wieder. Aber Markus will verstehen, warum der Router abgestürzt ist.

Er öffnet die Router-Verwaltungsoberfläche und liest die Logs. Der Eintrag ist klar: „Firmware-Fehler: Arbeitsspeicher voll. System neu gestartet." Das ist ein bekannter Fehler in der alten Firmware.

Markus prüft die Firmware-Version: 2.1.3. Auf der Hersteller-Website gibt es Version 2.4.1 mit dem Hinweis: „Behebt kritischen Speicherfehler, der zu automatischen Neustarts führt."

Markus lädt die neue Firmware herunter und installiert sie. Der Router startet automatisch neu. Danach ist er stabil. Markus richtet auch automatische Firmware-Updates ein.

„Veraltete Firmware ist oft der Grund für Router-Abstürze", erklärt Markus. „Regelmäßige Updates sind sehr wichtig."

Lösung: Router stürzte wegen eines Firmware-Fehlers ab. Firmware-Update auf Version 2.4.1 behebt das Problem dauerhaft. Automatische Updates aktiviert.`,
        englishTranslation: `Friday, 9 AM: all 50 employees simultaneously lost internet. Markus found the router blinking red. A power cycle restored internet in 2 minutes. The logs revealed a firmware memory bug causing the crash. Firmware version 2.1.3 was updated to 2.4.1, which specifically fixes this bug. Automatic firmware updates were also enabled.

Solution: Router crashed due to a firmware memory bug. Updating to the latest firmware resolved the issue permanently.`
    },
    {
        id: 10,
        title: "Problem 6: VPN Certificate Expired",
        category: "network",
        germanTitle: "Problem 6: VPN-Verbindung fehlgeschlagen – Zertifikat abgelaufen",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das VPN", english: "VPN (Virtual Private Network)" },
            { german: "das Zertifikat", english: "certificate" },
            { german: "ablaufen", english: "to expire" },
            { german: "erneuern", english: "to renew" },
            { german: "das Homeoffice", english: "home office" }
        ],
        germanText: `Herr Braun arbeitet heute im Homeoffice. Er öffnet seinen Laptop und startet die VPN-Software, um sich mit dem Unternehmensnetzwerk zu verbinden. Aber die Software zeigt einen Fehler: „Authentifizierungsfehler: Benutzer-Zertifikat abgelaufen."

Herr Braun ist verwirrt. Sein Passwort ist korrekt. Er ruft Markus an.

Markus erklärt: „VPN-Verbindungen verwenden nicht nur Passwörter, sondern auch digitale Zertifikate. Das ist wie ein digitaler Ausweis. Ihr Zertifikat war bis gestern gültig."

Markus öffnet das VPN-Verwaltungssystem. Herrn Brauns Zertifikat ist gestern um 23:59 Uhr abgelaufen. Mit einem Klick erneuert er es. Er schickt Herrn Braun das neue Zertifikat per E-Mail mit einer kurzen Anleitung.

Herr Braun installiert das neue Zertifikat und startet die VPN-Software erneut. Diesmal funktioniert die Verbindung sofort.

Markus richtet ein Monitoring-System ein, das ihn 30 Tage vor dem Ablauf eines Zertifikats benachrichtigt. So kann er in Zukunft frühzeitig reagieren und Mitarbeiter informieren.

„Zertifikate sind wichtig für die Sicherheit der VPN-Verbindung", erklärt Markus. „Aber man muss sie regelmäßig erneuern."

Lösung: VPN-Zertifikat war abgelaufen. Nach der Erneuerung funktionierte die VPN-Verbindung sofort wieder. Monitoring für zukünftige Ablaufdaten eingerichtet.`,
        englishTranslation: `Mr. Braun couldn't connect via VPN from home — error: "Authentication error: User certificate expired." Markus explained that VPN uses digital certificates in addition to passwords. The certificate expired at midnight. He renewed it with one click and emailed instructions. After installing the new certificate, VPN worked immediately. Markus added certificate expiry monitoring (30-day alerts).

Solution: VPN certificate expired. Renewing it immediately restored the VPN connection.`
    },
    {
        id: 11,
        title: "Problem 7: Firewall Blocking Application",
        category: "network",
        germanTitle: "Problem 7: Firewall blockiert eine neue Anwendung",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Firewall", english: "firewall" },
            { german: "der Port", english: "port" },
            { german: "blockieren", english: "to block" },
            { german: "die Regel", english: "rule" },
            { german: "freigeben", english: "to allow / release" }
        ],
        germanText: `Die IT-Abteilung hat heute eine neue Lagerverwaltungssoftware installiert. Frau Hoffmann soll das System als erste testen. Sie öffnet die Software – sie startet normal. Aber beim Verbinden mit dem Server erscheint eine Fehlermeldung: „Verbindung fehlgeschlagen. Port 8443 nicht erreichbar."

Markus hört die Fehlermeldung und denkt sofort: „Das klingt nach einem Firewall-Problem." Er öffnet die Firewall-Verwaltungskonsole und prüft die Liste der erlaubten Ports. Port 8443 ist nicht in der Liste. Die Firewall blockiert automatisch alle nicht genehmigten Ports. Das ist eine Sicherheitsmaßnahme.

Markus kontaktiert den Software-Hersteller und fragt, ob Port 8443 wirklich notwendig ist. Der Hersteller bestätigt: „Ja, Port 8443 wird für verschlüsselte Kommunikation verwendet."

Markus erstellt eine neue Firewall-Regel: Port 8443 ist erlaubt, aber nur für Computer in der Lagerverwaltungs-Abteilung. Nicht alle Computer im Büro dürfen diesen Port verwenden – nur die, die die Software wirklich brauchen. Das ist wichtig für die Sicherheit.

Frau Hoffmann testet die Software erneut. Der Server antwortet sofort.

„Firewall-Regeln müssen so spezifisch wie möglich sein", erklärt Markus.

Lösung: Firewall blockierte Port 8443. Eine neue, spezifische Regel für autorisierte Computer öffnet den Port. Problem behoben.`,
        englishTranslation: `New warehouse software couldn't connect to the server — "Port 8443 not reachable." Markus confirmed port 8443 was blocked by the firewall. He verified with the vendor it was needed for encrypted communication, then created a specific firewall rule allowing port 8443 only for warehouse department computers (not everyone).

Solution: Port 8443 was blocked. A targeted firewall rule was added for authorized computers only.`
    },
    {
        id: 12,
        title: "Problem 8: Defective Switch Port",
        category: "network",
        germanTitle: "Problem 8: Defekter Switch-Port – Kein Netzwerk trotz gutem Kabel",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Switch", english: "network switch" },
            { german: "defekt", english: "defective / broken" },
            { german: "der Kabeltester", english: "cable tester" },
            { german: "die LED", english: "LED indicator light" },
            { german: "umstecken", english: "to move cable to another port" }
        ],
        germanText: `Herr Fischer kommt am Dienstagmorgen ins Büro und schaltet seinen Computer ein. Aber es gibt keine Netzwerkverbindung. Die LED-Lampe an der Netzwerkkarte leuchtet nicht. Er steckt das Kabel neu an – kein Erfolg. Er ruft Markus an.

Markus kommt mit einem Kabeltester. Er prüft das Netzwerkkabel: alle acht Leitungen sind in Ordnung. Das Kabel ist nicht das Problem.

Markus schaut auf den Switch im Netzwerkschrank. Er sucht den Port, an dem Herrn Fischers Kabel angeschlossen ist: Port 14. Die LED für Port 14 ist aus. Alle anderen Ports leuchten grün.

Markus nimmt das Kabel und steckt es in Port 15. Sofort leuchtet die LED auf. Auch am Computer von Herrn Fischer erscheint eine Verbindungsanzeige.

„Testen Sie bitte den Browser", sagt Markus. Das Internet funktioniert sofort.

„Port 14 am Switch ist defekt", erklärt Markus. „Das ist Hardware – wir können den Port nicht reparieren. Aber wir haben freie Ports." Er klebt einen roten Aufkleber auf Port 14: „DEFEKT – nicht verwenden." Er prüft auch alle anderen Ports und findet noch einen weiteren defekten.

Lösung: Switch-Port 14 war defekt. Kabel in Port 15 umgesteckt. Defekte Ports markiert und dokumentiert.`,
        englishTranslation: `Mr. Fischer's computer showed no network connection — the NIC LED wasn't lit. Markus tested the cable (all fine), then examined the switch: port 14's LED was dark while all others were green. Moving the cable to port 15 immediately gave Mr. Fischer full network access. Markus labeled defective ports and documented them.

Solution: Switch port hardware failure. Moving the cable to a working port immediately restored the connection.`
    },
    {
        id: 13,
        title: "Problem 9: DHCP Pool Exhausted",
        category: "network",
        germanTitle: "Problem 9: DHCP-Pool voll – Keine IP-Adressen mehr verfügbar",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der DHCP-Server", english: "DHCP server" },
            { german: "der IP-Adresspool", english: "IP address pool" },
            { german: "automatisch", english: "automatically" },
            { german: "erweitern", english: "to expand" },
            { german: "die Lease-Zeit", english: "lease time" }
        ],
        germanText: `Das Unternehmen bekommt heute 20 neue Mitarbeiter. Sie bringen ihre Laptops mit und schließen sie ans Netzwerk an. Aber viele Laptops bekommen keine IP-Adresse. Sie zeigen Adressen, die mit 169.254 beginnen – das sind sogenannte APIPA-Adressen. Das bedeutet: Der DHCP-Server konnte keine Adresse vergeben.

Markus bekommt viele Anrufe und geht sofort zum DHCP-Server.

Die Konfiguration zeigt das Problem: Der IP-Adresspool geht von 192.168.1.1 bis 192.168.1.100 – maximal 100 Adressen. Derzeit sind 98 Adressen belegt. Die neuen Laptops können keine Adresse mehr bekommen.

Markus erweitert den Pool auf 192.168.1.1 bis 192.168.1.250 und schafft so Platz für 250 Geräte. Er prüft auch die Lease-Zeit: 30 Tage – das ist viel zu lang. Computer, die das Büro verlassen haben, blockieren noch Adressen. Markus reduziert die Lease-Zeit auf 8 Stunden.

Nach den Änderungen bekommen alle neuen Laptops sofort eine IP-Adresse.

„Informieren Sie mich bitte rechtzeitig, wenn viele neue Mitarbeiter kommen", sagt Markus. „Dann kann ich den Pool vorher anpassen."

Lösung: DHCP-Pool war erschöpft. Pool auf 250 Adressen erweitert. Lease-Zeit von 30 Tagen auf 8 Stunden reduziert.`,
        englishTranslation: `20 new employees joined with laptops, exhausting the DHCP pool (only 100 addresses, 98 in use). New devices received APIPA addresses (169.254.x.x) instead of valid IPs. Markus expanded the pool to 250 addresses and reduced the lease time from 30 days to 8 hours so inactive devices release addresses faster.

Solution: DHCP pool was too small. Expanding it to 250 addresses and shortening the lease time resolved the issue immediately.`
    },
    {
        id: 14,
        title: "Problem 10: Weak Wi-Fi Signal",
        category: "network",
        germanTitle: "Problem 10: Schwaches WLAN-Signal im Besprechungsraum",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Signalstärke", english: "signal strength" },
            { german: "der Repeater", english: "Wi-Fi repeater" },
            { german: "messen", english: "to measure" },
            { german: "die Betonwand", english: "concrete wall" },
            { german: "verstärken", english: "to boost / amplify" }
        ],
        germanText: `Der Besprechungsraum im dritten Stock hat seit Wochen ein Problem. Das WLAN-Signal ist sehr schwach. Bei Videokonferenzen gibt es ständig Verbindungsabbrüche. Die Mitarbeiter müssen ihre Handys als Hotspot verwenden – das ist unprofessionell.

Markus nimmt seinen Laptop und geht in den Raum. Er öffnet eine WLAN-Analyse-App. Das Ergebnis: -85 dBm. Das ist sehr schwach. Eine gute Verbindung liegt bei -50 dBm oder besser. Bei -85 dBm gibt es sehr viele Abbrüche.

Markus analysiert die Situation. Der nächste Access Point ist im Erdgeschoss. Zwischen dem Erdgeschoss und dem dritten Stock gibt es viele Betonwände und Stahlbetondecken. Diese Materialien blockieren WLAN-Signale sehr stark.

Die Lösung: Markus installiert einen WLAN-Repeater im zweiten Stock, direkt zwischen dem Erdgeschoss-Access-Point und dem Besprechungsraum. Der Repeater empfängt das Signal und sendet es verstärkt weiter.

Nach der Installation misst Markus erneut: -58 dBm. Das ist deutlich besser!

Beim nächsten Meeting testet das Team die Verbindung. Alles ist stabil. Keine Abbrüche mehr.

Lösung: WLAN-Signal war durch Betonwände stark geschwächt. Installation eines Repeaters im zweiten Stock verbesserte die Signalstärke von -85 auf -58 dBm.`,
        englishTranslation: `The third-floor meeting room had chronic weak Wi-Fi (-85 dBm), causing dropped video calls. Markus found the nearest access point was on the ground floor, blocked by multiple concrete floors and walls. A Wi-Fi repeater installed on the second floor boosted the signal to -58 dBm. The next meeting ran without any interruptions.

Solution: Wi-Fi repeater installed on intermediate floor boosted signal strength significantly.`
    },
    {
        id: 15,
        title: "Problem 11: High Network Latency",
        category: "network",
        germanTitle: "Problem 11: Hohe Netzwerklatenz – Verzögerungen bei Videokonferenzen",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die Latenz", english: "latency / delay" },
            { german: "QoS", english: "Quality of Service" },
            { german: "priorisieren", english: "to prioritize" },
            { german: "der Datenverkehr", english: "data traffic" },
            { german: "begrenzen", english: "to limit" }
        ],
        germanText: `Jeden Nachmittag haben Videokonferenzen starke Verzögerungen. Man spricht etwas und der Gesprächspartner hört es erst Sekunden später. Video und Audio passen nicht zusammen. Das macht Business-Meetings sehr schwierig.

Markus analysiert den Netzwerkverkehr mit einem Monitoring-Tool. Er sieht, was nachmittags passiert: Viele Mitarbeiter laden große Dateien herunter und schauen Streaming-Videos. Diese Downloads verbrauchen fast die gesamte Bandbreite. Für die Videokonferenz-Daten bleibt kaum Platz.

Das Problem heißt fehlende Priorisierung. Alle Datenpakete werden gleich behandelt. Ein großer Download hat dieselbe Priorität wie ein Videokonferenzpaket.

Die Lösung: Markus konfiguriert QoS (Quality of Service) im Router. Mit QoS kann er bestimmten Daten eine höhere Priorität geben. Er priorisiert Videokonferenz-Daten (Teams, Zoom) und limitiert Downloads und Streaming auf maximal 50% der Bandbreite während der Arbeitszeit.

Das Team testet eine Videokonferenz. Kein Abbruch. Keine Verzögerung.

„QoS ist wie eine Vorfahrtstraße für wichtige Daten", erklärt Markus. „Kritische Verbindungen bekommen immer Vorrang. So kann ein einzelner Download das ganze Büro nicht mehr lahmlegen."

Lösung: QoS im Router aktiviert. Videokonferenz-Daten werden priorisiert. Verzögerungen sind verschwunden.`,
        englishTranslation: `Afternoon video calls had severe delays because file downloads and streaming were consuming nearly all bandwidth. Markus configured QoS (Quality of Service) in the router to prioritize video conference traffic (Teams, Zoom) and limit streaming/downloads to 50% bandwidth.

"QoS is like a priority lane for important data," Markus explained.

Solution: QoS configured to prioritize video conference traffic. Delays were completely eliminated.`
    },
    {
        id: 16,
        title: "Problem 12: Packet Loss",
        category: "network",
        germanTitle: "Problem 12: Paketverlust – Schlechte Tonqualität bei Telefonaten",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "der Paketverlust", english: "packet loss" },
            { german: "das Datenpaket", english: "data packet" },
            { german: "beschädigt", english: "damaged" },
            { german: "der Ping", english: "ping" },
            { german: "austauschen", english: "to replace" }
        ],
        germanText: `Die VoIP-Telefonkonferenzen im Büro haben seit einigen Tagen ein Problem. Es gibt Unterbrechungen, Knackgeräusche und manchmal fällt der Ton komplett aus. Die Gespräche sind kaum verständlich. Die Mitarbeiter müssen alles mehrmals wiederholen.

Herr Neumann ruft Markus an: „Unsere Telefonqualität ist katastrophal."

Markus testet die Verbindung mit dem Ping-Befehl: Von 100 gesendeten Paketen kommen 12 nicht zurück. Das ist 12% Paketverlust. Für normale Daten ist das tolerierbar. Für VoIP-Telefonie ist es eine Katastrophe: Jedes verlorene Paket ist ein fehlendes Stück Audio.

Markus beginnt eine physische Inspektion aller Netzwerkkabel. Im zweiten Kabel findet er das Problem: Das Kabel ist stark abgeknickt und das Isoliermaterial ist beschädigt. Dort gehen Datenpakete verloren.

Markus ersetzt das Kabel durch ein neues. Er verlegt es sorgfältig ohne scharfe Biegungen.

Nach dem Austausch testet er den Ping erneut: 0% Paketverlust! Er testet auch die Telefonqualität – der Ton ist klar und ohne Unterbrechungen.

„Beschädigte Kabel sind eine häufige Ursache von Paketverlust", erklärt Markus. „Regelmäßige physische Inspektion der Kabel ist wichtig."

Lösung: Beschädigtes Netzwerkkabel verursachte 12% Paketverlust. Austausch des Kabels löste das Problem vollständig.`,
        englishTranslation: `VoIP phone calls had terrible quality — interruptions and crackling. Markus's ping test revealed 12% packet loss (catastrophic for voice over IP). Physical inspection found a severely kinked cable with damaged insulation. Replacing the cable brought packet loss to 0% and call quality was immediately perfect.

Solution: Damaged network cable caused 12% packet loss. Cable replacement eliminated the problem.`
    },
    {
        id: 17,
        title: "Problem 13: VLAN Configuration Error",
        category: "network",
        germanTitle: "Problem 13: VLAN-Konfigurationsfehler – Kein Zugriff auf den Server",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das VLAN", english: "VLAN (Virtual Local Area Network)" },
            { german: "der Fileserver", english: "file server" },
            { german: "die Zuordnung", english: "assignment / mapping" },
            { german: "korrigieren", english: "to correct" },
            { german: "trennen", english: "to separate" }
        ],
        germanText: `Die Buchhaltungsabteilung kann plötzlich nicht mehr auf den Fileserver zugreifen. Alle anderen Abteilungen haben Zugriff – nur die Buchhaltung nicht. Das ist sehr seltsam, denn gestern hat noch alles funktioniert.

Frau Müller ruft Markus an: „Wir können nicht mehr auf unsere Dateien zugreifen."

Markus prüft zuerst den Fileserver: Er läuft normal und ist aus anderen Abteilungen erreichbar. Dann denkt er: „Vielleicht ein VLAN-Problem."

VLANs trennen das Netzwerk in logische Bereiche. Die Buchhaltung hat ihr eigenes VLAN. Für den Zugriff auf den Fileserver muss die Kommunikation zwischen den VLANs erlaubt sein.

Markus öffnet die Switch-Konfiguration und prüft die VLAN-Zuordnungen. Er findet das Problem: Gestern wurde ein neues Telefonsystem installiert. Der Techniker hat dabei versehentlich einen Switch-Port in der Buchhaltung in das falsche VLAN verschoben.

Markus ändert die VLAN-Zuordnung zurück auf das richtige VLAN. Innerhalb von Sekunden haben alle Buchhaltungs-Computer wieder Zugriff auf den Fileserver.

„VLAN-Änderungen können ganze Abteilungen vom Netzwerk trennen", erklärt Markus. „Immer sehr vorsichtig bei solchen Konfigurationsänderungen."

Lösung: Switch-Port hatte falsche VLAN-Zuordnung nach Techniker-Arbeit. Korrektur stellte den Fileserver-Zugriff sofort wieder her.`,
        englishTranslation: `The accounting department suddenly lost access to the file server — all other departments were fine. Markus found the cause in switch configurations: a technician installing a phone system yesterday accidentally placed an accounting switch port into the wrong VLAN. Correcting the VLAN assignment immediately restored file server access.

Solution: Wrong VLAN assignment caused by accidental misconfiguration. Reverting to the correct VLAN instantly restored access.`
    },
    {
        id: 18,
        title: "Problem 14: Missing Default Gateway",
        category: "network",
        germanTitle: "Problem 14: Standard-Gateway fehlt – Kein Internetzugang",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "das Standard-Gateway", english: "default gateway" },
            { german: "lokal", english: "local" },
            { german: "extern", english: "external" },
            { german: "konfigurieren", english: "to configure" },
            { german: "der Befehl", english: "command" }
        ],
        germanText: `Herr Lang hat ein seltsames Problem. Er kann auf alle lokalen Ressourcen zugreifen – den Drucker, den Fileserver, andere Computer im Netzwerk. Aber das Internet funktioniert nicht. Keine externen Websites, keine E-Mails nach außen.

„Ich habe eine IP-Adresse, aber kein Internet", erklärt er beim Anruf.

Markus denkt sofort: „Wahrscheinlich fehlt das Standard-Gateway." Das Gateway ist die Adresse des Routers. Ohne Gateway weiß der Computer nicht, wie er Daten außerhalb des lokalen Netzwerks senden soll.

Markus öffnet die Eingabeaufforderung und gibt „ipconfig" ein. Er sieht:
IP-Adresse: 192.168.1.45
Subnetzmaske: 255.255.255.0
Standard-Gateway: (leer)

Das Gateway fehlt vollständig. Markus öffnet die Netzwerkeinstellungen und trägt die Gateway-Adresse ein: 192.168.1.1 – die IP-Adresse des Routers.

Sofort kann Herr Lang Websites öffnen und E-Mails senden.

„Wie ist das passiert?", fragt er. „Jemand hat die IP-Adresse manuell eingestellt, aber das Gateway vergessen", erklärt Markus. „Am besten DHCP verwenden – dann wird das Gateway automatisch eingestellt."

Lösung: Standard-Gateway fehlte in den Netzwerkeinstellungen. Nach dem Eintragen der Router-Adresse war das Internet sofort erreichbar.`,
        englishTranslation: `Mr. Lang could access local resources (printer, file server) but had no internet. Running "ipconfig" showed the default gateway field was empty — the router's address was missing. Without it, the computer doesn't know how to route data outside the local network. Markus added 192.168.1.1 as the gateway and internet access was immediately restored.

Solution: Default gateway was missing. Adding the router address immediately restored internet access.`
    },
    {
        id: 19,
        title: "Problem 15: MAC Address Blocked",
        category: "network",
        germanTitle: "Problem 15: MAC-Adresse gesperrt – Neues Gerät hat keinen Netzzugang",
        difficulty: "B1",
        readTime: "5 min",
        vocabulary: [
            { german: "die MAC-Adresse", english: "MAC address" },
            { german: "die Whitelist", english: "allowlist / whitelist" },
            { german: "sperren", english: "to block" },
            { german: "registrieren", english: "to register" },
            { german: "die Sicherheitsregel", english: "security rule" }
        ],
        germanText: `Die IT-Abteilung hat einen neuen Laptop für Herrn Keller gekauft. Er öffnet ihn, schließt das Netzwerkkabel an – aber er bekommt keine Verbindung. Kein Internet, keine IP-Adresse, nichts. Er ruft Markus an.

Markus kommt und prüft die Verbindung. Das Kabel ist in Ordnung. Der Switch-Port ist aktiv. Aber der Laptop bekommt keine IP-Adresse.

Markus denkt: „Das könnte MAC-Adress-Filterung sein." Das Unternehmen hat eine Sicherheitsregel: Nur bekannte Geräte dürfen ins Netzwerk. Jedes erlaubte Gerät ist in einer Whitelist mit seiner MAC-Adresse registriert. Die MAC-Adresse ist eine eindeutige Hardware-Kennung jedes Netzwerkgeräts.

Markus prüft die Switch-Konfiguration. Ja, MAC-Adress-Filterung ist aktiv. Der neue Laptop hat eine MAC-Adresse, die nicht in der Whitelist steht. Der Switch blockiert deshalb alle Verbindungen.

Markus liest die MAC-Adresse des Laptops aus und trägt sie in die Whitelist ein. Nach wenigen Sekunden bekommt der Laptop eine IP-Adresse und ist im Netzwerk.

„Jedes neue Gerät muss zuerst registriert werden, bevor es ins Netzwerk darf", erklärt Markus. „Das ist eine wichtige Sicherheitsmaßnahme."

Lösung: Neue MAC-Adresse war nicht in der Whitelist. Nach der Registrierung war das Gerät sofort im Netzwerk.`,
        englishTranslation: `A new laptop for Mr. Keller couldn't connect to the network — cable and switch port were fine, but no IP was assigned. Markus suspected MAC address filtering (a security rule allowing only registered devices). The new laptop's MAC wasn't in the whitelist. After Markus added it, the laptop received an IP address within seconds.

Solution: New device's MAC address wasn't whitelisted. Registration immediately granted network access.`
    }
];
