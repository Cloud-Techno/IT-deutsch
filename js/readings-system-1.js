// ==================== SYSTEM READINGS PART 1 (id 35–49) ====================
export const systemReadings1 = [
    {
        id: 35,
        title: "System Problem 1: Hard Drive Full",
        category: "system",
        germanTitle: "Systemproblem 1: Festplatte voll – System reagiert sehr langsam",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Festplatte", english: "hard drive" },
            { german: "der Speicherplatz", english: "storage space" },
            { german: "löschen", english: "to delete" },
            { german: "die Auslagerungsdatei", english: "swap file / page file" },
            { german: "bereinigen", english: "to clean up" }
        ],
        germanText: `Frau Schulz arbeitet seit dem Morgen an einem wichtigen Bericht. Aber seit dem Mittag reagiert ihr Computer immer langsamer. Programme brauchen sehr lange zum Öffnen. Manchmal friert der Bildschirm komplett ein. Sie ruft Markus an.

Markus öffnet den Windows-Explorer und schaut auf die Festplatte. Er sieht sofort das Problem: Die Festplatte hat 500 GB Kapazität, aber nur noch 1,2 GB sind frei. Das ist praktisch voll.

Windows braucht freien Speicherplatz auf der Festplatte für die Auslagerungsdatei. Das ist eine spezielle Datei, die Windows verwendet, wenn der Arbeitsspeicher (RAM) nicht ausreicht. Wenn die Festplatte voll ist, kann Windows diese Datei nicht mehr verwenden. Deshalb wird das System sehr langsam.

Markus startet die Windows-Datenträgerbereinigung. Das Tool analysiert die Festplatte und findet unnötige Dateien: temporäre Dateien (12 GB), alte Windows-Update-Dateien (28 GB), Papierkorb-Inhalte (5 GB) und Thumbnails (2 GB). Insgesamt können 47 GB gelöscht werden.

Markus löscht alle diese Dateien. Danach hat die Festplatte 48 GB freien Speicherplatz.

Dann untersucht er, warum die Festplatte so voll geworden ist. Er findet, dass Frau Schulz alle ihre Dateien lokal speichert und nie aufräumt. Markus zeigt ihr, wie sie regelmäßig aufräumen kann. Er richtet auch eine automatische Bereinigung ein, die jeden Monat läuft.

Er empfiehlt außerdem: „Speichern Sie wichtige Dokumente auf dem Unternehmensserver oder in der Cloud. So belegen sie keine lokale Festplatte."

Nach der Bereinigung startet Frau Schulz den Computer neu. Er reagiert sofort wieder normal.

Lösung: Die Festplatte war fast vollständig belegt. Datenträgerbereinigung entfernte 47 GB unnötige Dateien. Automatische monatliche Bereinigung eingerichtet. Empfehlung: Dateien zentral auf dem Server speichern.`,
        englishTranslation: `Ms. Schulz's computer became progressively slower throughout the day — programs took forever to open and the screen froze. Markus found the hard drive had only 1.2 GB free out of 500 GB.

Windows needs free disk space for its page file (swap file), which is used when RAM is insufficient. With the disk nearly full, Windows couldn't use this file, causing extreme slowness.

The Windows Disk Cleanup tool found 47 GB of unnecessary files: temp files (12 GB), old Windows Update files (28 GB), Recycle Bin (5 GB), and thumbnails (2 GB). After deletion, the drive had 48 GB free and the system immediately responded normally.

Markus set up automatic monthly cleanup and recommended saving files to the company server instead of locally.

Solution: Nearly full hard drive caused system slowness. Disk cleanup removed 47 GB of unnecessary files. Automatic cleanup scheduled monthly.`
    },
    {
        id: 36,
        title: "System Problem 2: RAM Overloaded",
        category: "system",
        germanTitle: "Systemproblem 2: RAM überlastet – Computer friert ein",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Arbeitsspeicher (RAM)", english: "RAM (working memory)" },
            { german: "der Prozess", english: "process" },
            { german: "beenden", english: "to terminate / end" },
            { german: "der Task-Manager", english: "Task Manager" },
            { german: "auslasten", english: "to max out / overload" }
        ],
        germanText: `Herr Vogel hat viele Programme gleichzeitig geöffnet: einen Browser mit 30 Tabs, Excel mit einer großen Tabelle, ein Videokonferenz-System und mehrere andere Anwendungen. Plötzlich reagiert der Computer nicht mehr. Die Maus bewegt sich zwar noch, aber nichts reagiert auf Klicks. Herr Vogel ruft Markus an.

Markus öffnet mit der Tastenkombination Strg+Umschalt+Esc den Task-Manager. Er schaut auf den RAM-Verbrauch: 15,8 GB von 16 GB sind belegt. Das ist 99% Auslastung! Der Computer hat fast keinen freien Arbeitsspeicher mehr.

Im Task-Manager sieht Markus, welche Prozesse am meisten RAM verbrauchen. Der Browser allein verbraucht 8,2 GB – das liegt an den 30 geöffneten Tabs. Jeder Browsertab ist ein eigener Prozess, der Speicher verbraucht.

Markus erklärt Herrn Vogel: „Ihr Computer hat 16 GB RAM. Das klingt nach viel, aber 30 Browser-Tabs verbrauchen sehr viel Speicher. Wenn der RAM voll ist, beginnt Windows, Daten auf die Festplatte auszulagern. Das ist viel langsamer und führt zu Einfrierungen."

Markus beendet einige nicht notwendige Prozesse im Task-Manager. Sofort wird der Computer wieder reaktionsfähig. Er schließt dann die nicht benötigten Browser-Tabs.

Als langfristige Lösung empfiehlt Markus ein RAM-Upgrade: von 16 GB auf 32 GB. Für die aktuelle Arbeit von Herrn Vogel ist 16 GB zu wenig. Die IT-Abteilung genehmigt das Upgrade.

Außerdem zeigt Markus Herrn Vogel, wie er den Task-Manager selbst überwachen kann. Er empfiehlt, nicht mehr als 10-15 Browser-Tabs gleichzeitig offen zu haben.

Lösung: RAM war zu 99% ausgelastet durch zu viele Browser-Tabs und Programme. Nicht notwendige Prozesse beendet. RAM-Upgrade von 16 GB auf 32 GB geplant.`,
        englishTranslation: `Mr. Vogel had 30 browser tabs, Excel, video conferencing, and multiple other applications open simultaneously. The computer became completely unresponsive. Task Manager showed 15.8 GB of 16 GB RAM used (99%). The browser alone consumed 8.2 GB across 30 tabs.

Markus explained that when RAM is full, Windows begins swapping data to the hard drive (much slower), causing freezing. He terminated unnecessary processes, immediately restoring responsiveness, and closed excess browser tabs.

Long-term solution: RAM upgrade from 16 GB to 32 GB approved. Recommendation: keep fewer than 15 browser tabs open simultaneously.

Solution: 99% RAM utilization caused by excessive open processes. Immediate relief by closing unnecessary processes; RAM upgrade planned.`
    },
    {
        id: 37,
        title: "System Problem 3: CPU Overheating",
        category: "system",
        germanTitle: "Systemproblem 3: Prozessor überhitzt – Computer schaltet sich ab",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Prozessor (CPU)", english: "processor / CPU" },
            { german: "die Temperatur", english: "temperature" },
            { german: "der Lüfter", english: "fan / cooler" },
            { german: "der Staub", english: "dust" },
            { german: "die Wärmeleitpaste", english: "thermal paste" }
        ],
        germanText: `Frau Neumann hat ein merkwürdiges Problem. Ihr Computer läuft für eine Weile normal, aber nach etwa 20 Minuten schaltet er sich plötzlich und ohne Vorwarnung komplett aus. Dann kann sie ihn sofort wieder einschalten. Aber nach weiteren 20 Minuten das gleiche Problem. Sie ruft Markus an.

Markus hört das Problem und denkt sofort: „Das klingt nach Überhitzung." Windows schaltet den Computer automatisch ab, um Hardware-Schäden zu verhindern, wenn die Temperatur zu hoch steigt.

Markus installiert eine Temperatur-Überwachungssoftware und schaut auf die CPU-Temperatur. Im Leerlauf beträgt sie schon 75°C. Das ist sehr hoch. Unter Last (bei normaler Arbeit) steigt sie auf 97°C. Windows schaltet bei 100°C automatisch ab. Das erklärt die Abstürze.

Markus öffnet das Computergehäuse. Er findet das Problem sofort: Der CPU-Lüfter und der Kühlkörper sind vollständig mit grauem Staub bedeckt. Der Staub blockiert den Luftstrom komplett. So kann die Wärme des Prozessors nicht mehr abgeführt werden.

Markus reinigt den Lüfter und den Kühlkörper mit Druckluft sehr gründlich. Er entfernt alle Staubschichten. Dann prüft er die Wärmeleitpaste zwischen dem Prozessor und dem Kühlkörper. Sie ist ausgetrocknet und rissig – das vermindert die Wärmeübertragung erheblich. Markus trägt neue hochwertige Wärmeleitpaste auf.

Nach der Reinigung und dem Neuauftragen der Wärmeleitpaste startet er den Computer. Die CPU-Temperatur beträgt jetzt im Leerlauf nur noch 42°C. Unter Last steigt sie auf maximal 68°C. Das ist ein normaler, sicherer Wert.

Frau Neumann testet den Computer. Kein einziger Absturz mehr.

Lösung: CPU überhitzte wegen zugestaubtem Lüfter und trockener Wärmeleitpaste. Reinigung und neues Auftragen der Wärmeleitpaste senkten die Temperatur von 97°C auf 68°C. Regelmäßige Reinigung empfohlen.`,
        englishTranslation: `Ms. Neumann's computer ran normally for about 20 minutes then shut down without warning — repeatedly. Markus suspected overheating (Windows auto-shuts down at 100°C to prevent hardware damage).

Temperature monitoring software showed CPU at 75°C at idle, reaching 97°C under load — just below the shutdown threshold. Opening the case revealed the CPU fan and heatsink completely clogged with dust, blocking all airflow. The thermal paste was also dried out and cracked.

Markus cleaned everything with compressed air and applied fresh high-quality thermal paste. CPU temperature dropped from 97°C to 68°C under load. No more crashes.

Solution: CPU overheating due to dust-blocked fan and dry thermal paste. Cleaning and paste replacement reduced temperatures to safe levels.`
    },
    {
        id: 38,
        title: "System Problem 4: Blue Screen of Death (BSOD)",
        category: "system",
        germanTitle: "Systemproblem 4: Bluescreen – Windows stürzt mit Fehlermeldung ab",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Bluescreen", english: "blue screen of death (BSOD)" },
            { german: "der Fehlercode", english: "error code" },
            { german: "der Treiber", english: "driver" },
            { german: "das Minidump", english: "memory dump file" },
            { german: "deinstallieren", english: "to uninstall" }
        ],
        germanText: `Herr Kaufmann hat ein kritisches Problem. Sein Computer zeigt mehrmals täglich einen Bluescreen – einen blauen Bildschirm mit weißem Text und einer Fehlermeldung. Windows stürzt dann komplett ab und startet automatisch neu. Dabei gehen alle nicht gespeicherten Daten verloren. Er ruft Markus dringend an.

Markus kommt sofort. Er sieht den Fehlercode auf dem Bluescreen: „DRIVER_IRQL_NOT_LESS_OR_EQUAL". Das klingt nach einem fehlerhaften Treiber.

Markus analysiert die Minidump-Dateien. Das sind kleine Dateien, die Windows bei jedem Bluescreen automatisch erstellt. Sie enthalten Informationen darüber, was beim Absturz passiert ist. Markus öffnet sie mit einem speziellen Tool: WinDbg.

Die Analyse der Minidump-Dateien zeigt den Schuldigen: „nvlddmkm.sys" – das ist der Grafikkartentreiber von NVIDIA. Dieser Treiber war offensichtlich fehlerhaft.

Markus prüft die Treiberversion: Es ist eine sehr alte Version von vor 2 Jahren. Er geht auf die NVIDIA-Website und lädt die neueste stabile Treiberversion herunter. Er deinstalliert den alten Treiber vollständig mit dem Display Driver Uninstaller (DDU) – einem speziellen Tool, das alle alten Treiberdateien entfernt. Dann installiert er den neuen Treiber.

Nach dem Neustart prüft Markus das System. In den nächsten zwei Stunden tritt kein Bluescreen auf. Er empfiehlt Herrn Kaufmann, das System noch 24 Stunden zu beobachten.

Am nächsten Tag meldet Herr Kaufmann: „Kein einziger Bluescreen! Der Computer läuft perfekt."

Lösung: Fehlerhafter, veralteter NVIDIA-Grafikkartentreiber verursachte BSODs. Vollständige Deinstallation mit DDU und Installation der aktuellen Treiberversion behoben das Problem dauerhaft.`,
        englishTranslation: `Mr. Kaufmann's computer showed a Blue Screen of Death (BSOD) multiple times daily, crashing Windows and losing all unsaved data. The error code "DRIVER_IRQL_NOT_LESS_OR_EQUAL" pointed to a driver issue.

Markus analyzed the minidump files (automatically created by Windows at each crash) using WinDbg. They clearly identified "nvlddmkm.sys" — the NVIDIA graphics driver — as the culprit. The driver was a 2-year-old version.

Using Display Driver Uninstaller (DDU) to completely remove the old driver, then installing the latest stable NVIDIA driver resolved all BSODs. No crashes in 24 hours of testing.

Solution: Outdated NVIDIA graphics driver caused BSODs. Complete driver reinstallation via DDU permanently fixed the issue.`
    },
    {
        id: 39,
        title: "System Problem 5: Windows Update Failed",
        category: "system",
        germanTitle: "Systemproblem 5: Windows-Update fehlgeschlagen – Fehlercode 0x80070005",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Update", english: "update" },
            { german: "der Fehlercode", english: "error code" },
            { german: "die Berechtigung", english: "permission" },
            { german: "der Windows-Update-Dienst", english: "Windows Update service" },
            { german: "das Dienstprogramm", english: "utility / tool" }
        ],
        germanText: `Frau Braun versucht seit Wochen, Windows zu aktualisieren. Jedes Mal wenn sie auf „Nach Updates suchen" klickt, beginnt der Download, aber am Ende erscheint immer dieselbe Fehlermeldung: „Fehler beim Installieren: 0x80070005. Zugriff verweigert." Sie hat das schon dreimal versucht.

Markus kommt und untersucht das Problem. Der Fehlercode 0x80070005 bedeutet „Access Denied" – Windows hat keine ausreichenden Berechtigungen, um die Update-Dateien zu installieren.

Markus prüft zuerst, ob der Windows-Update-Dienst korrekt läuft. Er öffnet die Dienste-Verwaltung und sieht, dass der „Windows Update"-Dienst gestoppt ist. Er startet ihn neu – das allein reicht nicht.

Dann läuft Markus das Microsoft-Tool „Windows Update Troubleshooter". Dieses Tool diagnostiziert und behebt typische Update-Probleme automatisch. Das Tool findet beschädigte Dateien im Windows Update Cache.

Markus öffnet die Eingabeaufforderung als Administrator und gibt eine Reihe von Befehlen ein, die den Windows Update Cache manuell leeren:
- net stop wuauserv
- net stop cryptSvc
- ren C:\Windows\SoftwareDistribution SoftwareDistribution.old
- net start wuauserv
- net start cryptSvc

Diese Befehle stoppen den Update-Dienst, benennen den alten Cache-Ordner um und starten den Dienst neu. Windows erstellt dann automatisch einen neuen, sauberen Cache-Ordner.

Danach führt Markus auch einen System File Checker aus: „sfc /scannow". Dieser Befehl sucht und repariert beschädigte Windows-Systemdateien. Das Tool findet und repariert 12 beschädigte Dateien.

Nach einem Neustart versucht Frau Braun erneut, Windows zu aktualisieren. Diesmal läuft das Update ohne Fehler durch.

Lösung: Beschädigter Windows-Update-Cache und Systemdateien verursachten den Fehler 0x80070005. Cache-Reset, SFC-Scan und Neustart lösten das Problem.`,
        englishTranslation: `Ms. Braun's Windows updates kept failing with error 0x80070005 ("Access Denied"). The Windows Update service was stopped, and the update cache was corrupted.

Markus ran the Windows Update Troubleshooter, then manually cleared the cache by stopping the update service, renaming the SoftwareDistribution folder, and restarting the service. He also ran "sfc /scannow" (System File Checker), which found and repaired 12 corrupted Windows system files.

After restarting, Windows Update completed successfully.

Solution: Corrupted update cache and damaged system files caused the error. Cache reset + System File Checker scan resolved the issue permanently.`
    },
    {
        id: 40,
        title: "System Problem 6: Driver Problem",
        category: "system",
        germanTitle: "Systemproblem 6: Treiberproblem – Gerät wird nicht erkannt",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Treiber", english: "driver" },
            { german: "der Geräte-Manager", english: "Device Manager" },
            { german: "das Ausrufezeichen", english: "exclamation mark" },
            { german: "installieren", english: "to install" },
            { german: "kompatibel", english: "compatible" }
        ],
        germanText: `Herr Klein hat ein neues USB-Headset für Videokonferenzen gekauft. Er schließt es an den Computer an – Windows macht ein Geräusch, als würde ein neues Gerät erkannt. Aber das Headset erscheint nicht in den Audioeinstellungen. Es funktioniert einfach nicht.

Herrn Klein ruft Markus an: „Das Headset wird nicht erkannt. Was kann ich tun?"

Markus öffnet den Geräte-Manager. Er sieht sofort das Problem: Unter „Audioeingabe und -ausgabe" gibt es einen Eintrag mit einem gelben Ausrufezeichen. Das bedeutet: Das Gerät wurde zwar erkannt, aber der Treiber fehlt oder ist defekt.

Der Treiber ist das Programm, das Windows erklärt, wie es mit einem bestimmten Gerät kommunizieren soll. Ohne Treiber funktioniert das Gerät nicht.

Markus schaut auf die genaue Fehlermeldung im Geräte-Manager: „Windows kann den Treiber für dieses Gerät nicht laden (Code 39)." Windows hat keinen passenden Treiber für das Headset.

Markus schaut auf die Verpackung des Headsets. Es gibt einen QR-Code, der auf die Hersteller-Website führt. Er öffnet die Website und findet den neuesten Treiber zum Download. Er lädt ihn herunter und installiert ihn.

Nach der Installation versucht er, das Headset auszustecken und wieder einzustecken. Diesmal erkennt Windows es sofort korrekt. Das Headset erscheint in den Audioeinstellungen.

Herr Klein testet das Headset. Mikrofon und Lautsprecher funktionieren einwandfrei.

Markus erklärt: „Hardware braucht Treiber, damit Windows damit kommunizieren kann. Windows hat oft Treiber eingebaut – aber für spezielle oder neue Geräte muss man den Treiber vom Hersteller installieren."

Lösung: Fehlender Treiber für das USB-Headset. Hersteller-Treiber von der offiziellen Website heruntergeladen und installiert. Gerät funktioniert danach sofort.`,
        englishTranslation: `Mr. Klein's new USB headset was detected by Windows but didn't appear in audio settings. Device Manager showed the device with a yellow exclamation mark and error code 39 ("Windows cannot load the driver for this device").

Markus found the manufacturer's latest driver on their website, downloaded and installed it. After replugging the headset, Windows recognized it correctly and it appeared in audio settings immediately.

"Hardware needs drivers so Windows knows how to communicate with it," Markus explained. "Windows has built-in drivers for common devices, but for specialized hardware you need the manufacturer's driver."

Solution: Missing manufacturer driver. Installing the correct driver from the vendor's website immediately resolved the recognition issue.`
    },
    {
        id: 41,
        title: "System Problem 7: Malware Infection",
        category: "system",
        germanTitle: "Systemproblem 7: Malware-Infektion – Computer verhält sich seltsam",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Malware", english: "malware" },
            { german: "der Virus", english: "virus" },
            { german: "das Antivirenprogramm", english: "antivirus program" },
            { german: "infiziert", english: "infected" },
            { german: "quarantänisieren", english: "to quarantine" }
        ],
        germanText: `Frau Peters hat seit einigen Tagen seltsame Probleme. Der Browser öffnet manchmal von selbst unbekannte Websites. Am Bildschirm erscheinen zufällig Werbefenster. Der Computer ist langsamer als sonst. Und sie hat eine seltsame E-Mail von einem Kollegen erhalten – aber der Kollege sagt, er hat ihr nichts geschickt.

Sie ruft Markus an. Er hört die Beschreibung und sagt: „Das klingt sehr nach Malware."

Markus kommt sofort. Er startet zuerst das eingebaute Windows Defender Antivirenprogramm und führt einen vollständigen Scan durch. Der Scan dauert 35 Minuten. Das Ergebnis: Windows Defender findet 3 infizierte Dateien – einen Browser-Hijacker und ein Trojaner-Programm.

Windows Defender quarantänisiert die gefundenen Dateien. Aber Markus vertraut nicht darauf, dass das genug ist. Er installiert zusätzlich Malwarebytes – ein spezielles Antimalware-Tool. Er führt auch damit einen vollständigen Scan durch. Malwarebytes findet noch 8 weitere schädliche Dateien und einen Registry-Eintrag, der bei jedem Start ausgeführt wurde.

Markus entfernt alle gefundenen Bedrohungen. Er prüft auch alle Browser-Erweiterungen und findet eine unbekannte Erweiterung, die ohne Wissen der Benutzerin installiert wurde. Er entfernt sie.

Dann ändert er alle Passwörter von Frau Peters – ihr Windows-Anmeldekennwort, E-Mail-Passwort und alle wichtigen Dienste. Bei einer Malware-Infektion können Passwörter gestohlen worden sein.

Er führt einen abschließenden Scan mit beiden Tools durch: Keine Bedrohungen mehr.

Markus erklärt ihr: „Malware kommt oft über E-Mail-Anhänge oder unsichere Websites. Öffnen Sie nie Anhänge von unbekannten Absendern. Aktualisieren Sie Ihren Browser und Windows regelmäßig."

Lösung: Malware-Infektion mit Trojaner und Browser-Hijacker. Bereinigung mit Windows Defender und Malwarebytes. Alle Passwörter geändert. Benutzer aufgeklärt.`,
        englishTranslation: `Ms. Peters' computer was opening unknown websites by itself, showing random pop-up ads, running slowly, and sending emails she never wrote — classic malware symptoms.

Windows Defender found 3 infected files (browser hijacker + trojan). Malwarebytes found 8 more malicious files plus a registry entry running at startup. All threats were removed, along with an unauthorized browser extension.

Markus also changed all of Ms. Peters' passwords (Windows, email, key services) since malware can steal credentials. Both tools showed clean results after cleanup.

Solution: Malware infection cleaned with Windows Defender + Malwarebytes. All passwords changed. User educated on safe browsing.`
    },
    {
        id: 42,
        title: "System Problem 8: Account Locked Out",
        category: "system",
        germanTitle: "Systemproblem 8: Benutzerkonto gesperrt – Anmeldung nicht möglich",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Benutzerkonto", english: "user account" },
            { german: "gesperrt", english: "locked" },
            { german: "entsperren", english: "to unlock" },
            { german: "das Active Directory", english: "Active Directory" },
            { german: "fehlerhaft", english: "incorrect / faulty" }
        ],
        germanText: `Herr Hoffmann kommt montagmorgens ins Büro und möchte sich an seinem Computer anmelden. Aber nach der Eingabe seines Passworts erscheint die Meldung: „Ihr Konto wurde gesperrt. Wenden Sie sich an Ihren Administrator."

Er ruft Markus an. „Mein Konto ist gesperrt. Ich komme nicht rein."

Markus öffnet die Active Directory Benutzerverwaltung. Active Directory ist das System, das alle Benutzerkonten im Unternehmen verwaltet. Er sucht nach Herrn Hoffmanns Konto und sieht: Das Konto ist tatsächlich gesperrt.

In den Unternehmensrichtlinien ist folgendes konfiguriert: Nach 5 falschen Passwortversuchen innerhalb von 10 Minuten wird das Konto automatisch für 30 Minuten gesperrt. Das ist eine Sicherheitsmaßnahme gegen Hacker-Angriffe.

Aber wer hat die falschen Passwortversuche gemacht? Markus schaut in die Sicherheits-Logs des Active Directory. Er sieht: Um 7:55 Uhr gab es 5 fehlerhafte Anmeldeversuche – alle vom Computer von Herrn Hoffmann.

Markus denkt: „Wahrscheinlich hat ein Programm versucht, sich mit einem alten, nicht mehr gültigen Passwort anzumelden."

Er entsperrt das Konto mit einem Klick in der Active Directory Verwaltung. Er ruft Herrn Hoffmann an: „Ihr Konto ist wieder aktiv." Dann geht er zu Herrn Hoffmanns Computer.

Er prüft alle Programme, die automatisch starten. Er findet es: Ein E-Mail-Programm hatte noch das alte Passwort von vor 3 Wochen gespeichert. Seitdem Herr Hoffmann sein Passwort geändert hat, versucht das Programm sich mit dem alten Passwort anzumelden – und sperrt so das Konto.

Markus aktualisiert das Passwort im E-Mail-Programm. Problem gelöst.

Lösung: E-Mail-Programm verwendete altes, gespeichertes Passwort und löste Account-Sperrung aus. Konto entsperrt, gespeichertes Passwort aktualisiert.`,
        englishTranslation: `Mr. Hoffmann's Windows account was locked Monday morning — "Your account has been locked. Contact your administrator." Company policy auto-locks accounts after 5 failed login attempts within 10 minutes.

Markus checked Active Directory security logs and found 5 failed login attempts at 7:55 AM from Mr. Hoffmann's own computer. Investigation revealed an email application still storing a 3-week-old password from before his last password change, repeatedly trying to authenticate with the old credentials.

Markus unlocked the account and updated the saved password in the email application.

Solution: Email app with outdated saved password was triggering account lockout. Account unlocked, saved credentials updated.`
    },
    {
        id: 43,
        title: "System Problem 9: Access Denied",
        category: "system",
        germanTitle: "Systemproblem 9: Zugriff verweigert – Benutzer hat keine Berechtigung",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Berechtigung", english: "permission" },
            { german: "verweigern", english: "to deny" },
            { german: "die Gruppe", english: "group" },
            { german: "zuweisen", english: "to assign" },
            { german: "die Sicherheitsrichtlinie", english: "security policy" }
        ],
        germanText: `Frau Wagner hat heute begonnen, in einem neuen Projekt mitzuarbeiten. Sie versucht, auf den Projektordner auf dem Dateiserver zuzugreifen. Aber sie bekommt eine Fehlermeldung: „Zugriff verweigert. Sie haben keine Berechtigung, auf diesen Ordner zuzugreifen."

Sie ruft Markus an.

Markus schaut in die Berechtigungsstruktur des Ordners. Auf dem Dateiserver werden Berechtigungen über Active Directory-Gruppen verwaltet. Der Projektordner ist nur für Mitglieder der Gruppe „Projekt-Alpha-Team" zugänglich.

Markus prüft, in welchen Gruppen Frau Wagner ist: „Buchhaltung-Gruppe", „Alle-Mitarbeiter-Gruppe" und „Drucker-Gruppe". Sie ist nicht in der Gruppe „Projekt-Alpha-Team".

Markus kontaktiert den Projektleiter, Herrn Bauer, um die Berechtigung zu bestätigen: „Soll Frau Wagner Zugriff auf den Projekt-Alpha-Ordner haben?" Herr Bauer bestätigt: „Ja, sie arbeitet ab heute in meinem Team mit."

Markus fügt Frau Wagner zur Active Directory-Gruppe „Projekt-Alpha-Team" hinzu. Aber der Zugriff funktioniert noch nicht sofort. Das liegt daran, dass das Konto von Frau Wagner noch das alte Sicherheitstoken verwendet, das die neue Gruppenmitgliedschaft nicht enthält.

Markus erklärt: „Sie müssen sich einmal abmelden und wieder anmelden. Dann wird das neue Token mit Ihrer neuen Berechtigung geladen."

Frau Wagner meldet sich ab und wieder an. Jetzt öffnet sie den Projectordner – ohne Fehlermeldung. Sie hat vollen Zugriff.

Markus dokumentiert die Berechtigungsänderung im Ticket-System mit Genehmigung des Projektleiters. Das ist wichtig für die Sicherheits-Compliance.

Lösung: Benutzerin war nicht in der richtigen Active Directory-Gruppe. Nach Genehmigung des Vorgesetzten hinzugefügt. Neuanmeldung aktivierte die neuen Berechtigungen sofort.`,
        englishTranslation: `Ms. Wagner couldn't access a project folder — "Access Denied." The folder was restricted to the "Projekt-Alpha-Team" Active Directory group, which Ms. Wagner wasn't in.

Markus verified with the project manager (Mr. Bauer) that access was authorized, then added Ms. Wagner to the group. However, access didn't work immediately — she still had the old security token. After logging out and back in (loading the new token with the new group membership), the folder was immediately accessible.

Markus documented the permission change with manager approval for security compliance.

Solution: User not in the correct AD group. After manager authorization, adding her to the group and re-logging in resolved the access denial.`
    },
    {
        id: 44,
        title: "System Problem 10: Service Won't Start",
        category: "system",
        germanTitle: "Systemproblem 10: Dienst startet nicht – Anwendung nicht verfügbar",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Dienst / Service", english: "service" },
            { german: "starten", english: "to start" },
            { german: "das Ereignisprotokoll", english: "event log" },
            { german: "die Abhängigkeit", english: "dependency" },
            { german: "das Dienstkonto", english: "service account" }
        ],
        germanText: `Das interne CRM-System des Unternehmens ist heute Morgen nicht erreichbar. Wenn Mitarbeiter versuchen, es zu öffnen, erscheint die Meldung: „Verbindung zum Server nicht möglich. Der Dienst ist nicht verfügbar."

Markus bekommt mehrere Anrufe und geht sofort zum Server-Raum.

Er verbindet sich mit dem CRM-Server und öffnet die Windows-Dienstverwaltung. Der CRM-Dienst zeigt den Status „Gestoppt". Markus versucht, ihn manuell zu starten. Der Dienst versucht zu starten, aber nach ein paar Sekunden stoppt er wieder mit der Meldung: „Der Dienst konnte nicht gestartet werden."

Markus öffnet das Windows-Ereignisprotokoll (Event Viewer). Hier schreibt Windows detaillierte Fehlermeldungen für alle Systemereignisse. Er sucht nach Fehlern rund um die Startzeit des Dienstes.

Er findet die Ursache: „Der Dienst konnte das Dienstkonto 'CRM_Service_Account' nicht authentifizieren. Das Passwort des Kontos ist abgelaufen."

Das Dienstkonto ist ein spezielles Benutzerkonto, das nur vom Dienst verwendet wird. Alle Dienstekonten haben in diesem Unternehmen eine Kennwortablaufzeit. Das Passwort des CRM-Dienstkontos ist gestern abgelaufen.

Markus öffnet Active Directory und setzt ein neues Passwort für das Dienstkonto. Dann öffnet er die Diensteigenschaften des CRM-Dienstes und trägt das neue Passwort ein. Er startet den Dienst erneut.

Diesmal startet der Dienst erfolgreich. Alle Mitarbeiter können wieder auf das CRM zugreifen.

Als Lösung für die Zukunft konfiguriert Markus das Passwort des Dienstkontos so, dass es nie abläuft. Das ist für Dienstkonten eine best practice, die er mit dem Sicherheitsteam abspricht.

Lösung: Dienstkonto-Passwort war abgelaufen. Neues Passwort gesetzt und im Dienst eingetragen. CRM-Dienst läuft wieder. Dienstkonto-Passwort auf „Läuft nie ab" gesetzt.`,
        englishTranslation: `The company's CRM system was unavailable to all users. The CRM Windows service was stopped, and manual restart attempts failed after a few seconds.

Event Viewer revealed the cause: "Service could not authenticate the service account 'CRM_Service_Account'. The account password has expired." Service accounts use dedicated accounts that had password expiry configured — the CRM account's password expired yesterday.

Markus set a new password in Active Directory, updated it in the service properties, and restarted the service. CRM was immediately accessible again. He also configured the service account as "Password never expires" (a best practice for service accounts, approved by the security team).

Solution: Expired service account password. New password set and the service account configured to never expire.`
    },
    {
        id: 45,
        title: "System Problem 11: Backup Failed",
        category: "system",
        germanTitle: "Systemproblem 11: Backup schlägt fehl – Daten nicht gesichert",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Backup", english: "backup" },
            { german: "die Datensicherung", english: "data backup" },
            { german: "fehlschlagen", english: "to fail" },
            { german: "das Speichermedium", english: "storage medium" },
            { german: "überprüfen", english: "to verify / check" }
        ],
        germanText: `Markus überprüft jeden Morgen das Backup-Monitoring-System. Heute Morgen sieht er einen roten Alarm: Das nächtliche Backup ist fehlgeschlagen. Das Backup läuft jeden Tag um 2:00 Uhr nachts. Heute Nacht ist es um 2:47 Uhr abgebrochen.

Das ist ernst. Wenn das Backup fehlschlägt und gleichzeitig Daten verloren gehen, können wichtige Unternehmensdaten für immer weg sein.

Markus öffnet die Backup-Software und liest den Fehlerbericht: „Backup abgebrochen: Zieldatenträger hat nicht genug Speicher. Benötigt: 1,2 TB. Verfügbar: 0,8 TB."

Der Backup-Server hat nicht genug Speicherplatz für das heutige Backup. Das Backup-Volume war schon länger fast voll – aber niemand hat es bemerkt, weil das Monitoring nicht richtig konfiguriert war.

Markus analysiert den Backup-Server. Er sieht, dass alte Backup-Versionen von vor 180 Tagen noch gespeichert sind. Die Backup-Aufbewahrungsrichtlinie sagt eigentlich: „Bewahre Backups für 90 Tage auf." Aber diese Einstellung war falsch konfiguriert.

Markus bereinigt die alten Backups: Er löscht alle Versionen, die älter als 90 Tage sind. Das freut 620 GB auf dem Backup-Server.

Jetzt hat der Backup-Server genug Platz. Markus startet das Backup manuell, um das fehlgeschlagene nächtliche Backup nachträglich durchzuführen. Das Backup läuft erfolgreich durch und sichert 1,1 TB Daten.

Dann konfiguriert Markus das Monitoring: Er richtet einen Alarm ein, der ihn benachrichtigt, wenn der Backup-Server weniger als 500 GB freien Speicher hat. So kann er in Zukunft proaktiv reagieren.

Lösung: Backup-Server war voll. Alte Backups über Aufbewahrungszeit gelöscht. Manuelles Backup erfolgreich durchgeführt. Monitoring-Alarm für freien Speicher eingerichtet.`,
        englishTranslation: `Morning monitoring showed the nightly backup failed at 2:47 AM: "Destination volume does not have enough space. Required: 1.2 TB. Available: 0.8 TB."

The backup server had been filling up. Old backups from 180 days ago were still stored despite a 90-day retention policy — misconfigured retention settings. Markus deleted all backups older than 90 days, freeing 620 GB. He then ran the backup manually — it completed successfully, securing 1.1 TB of data.

Markus also configured a monitoring alert to trigger when backup server free space drops below 500 GB. 

Solution: Backup server full due to misconfigured retention policy. Old backups deleted, backup completed manually, monitoring alert added.`
    },
    {
        id: 46,
        title: "System Problem 12: High CPU Usage",
        category: "system",
        germanTitle: "Systemproblem 12: Hohe CPU-Auslastung – Ein Prozess blockiert alles",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die CPU-Auslastung", english: "CPU usage" },
            { german: "der Prozess", english: "process" },
            { german: "der Task-Manager", english: "Task Manager" },
            { german: "analysieren", english: "to analyze" },
            { german: "optimieren", english: "to optimize" }
        ],
        germanText: `Herr Lange beschwert sich, dass sein Computer ständig langsam ist. Nicht nur gelentlich – immer. Jede Aktion dauert zu lang. Das Tippen im Browser hat eine sichtbare Verzögerung. Er hat schon den Computer mehrmals neugestartet, aber das Problem kommt immer zurück.

Markus öffnet den Task-Manager und schaut auf die CPU-Auslastung. Er sieht: Die CPU-Auslastung beträgt konstant 98%. Das ist extrem. Er schaut, welcher Prozess dafür verantwortlich ist.

Der Übeltäter ist schnell gefunden: Der Prozess „SearchIndexer.exe" verbraucht 89% der CPU. Das ist der Windows Search-Indexierungsdienst. Dieser Dienst analysiert alle Dateien auf der Festplatte, damit die Windows-Suche schnell funktioniert.

Normalerweise läuft dieser Dienst nur kurz und dann im Hintergrund. Aber hier läuft er seit Tagen ununterbrochen. Markus schaut in die Logs des Dienstes. Der Indexer versucht, eine stark beschädigte Datei zu indexieren und bleibt dabei in einer Endlosschleife.

Markus löst das Problem in mehreren Schritten:
Erstens stoppt er den Windows Search-Dienst. Sofort sinkt die CPU-Auslastung auf 8%.
Zweitens findet er die problematische Datei mithilfe der Logs und löscht sie.
Drittens löscht er den gesamten Search-Index. Windows erstellt ihn automatisch neu.
Viertens startet er den Windows Search-Dienst neu. Diesmal läuft er normal und verbraucht nur 2-3% CPU während der Neuindexierung.

Herr Lange testet den Computer. Alles ist wieder schnell.

Markus richtet auch ein Monitoring ein: Wenn ein einzelner Prozess mehr als 80% CPU über 10 Minuten verwendet, bekommt er eine Benachrichtigung.

Lösung: Windows Search-Indexer in Endlosschleife wegen beschädigter Datei. Dienst gestoppt, Datei gelöscht, Index neu aufgebaut. Monitoring eingerichtet.`,
        englishTranslation: `Mr. Lange's computer was constantly at 98% CPU usage. Task Manager identified "SearchIndexer.exe" (Windows Search) consuming 89% — stuck in an infinite loop trying to index a severely corrupted file.

Markus stopped the Windows Search service (CPU immediately dropped to 8%), found and deleted the problematic file from service logs, cleared the entire search index, then restarted the service. It rebuilt the index normally, using only 2-3% CPU. The computer ran fast again immediately.

Solution: Windows Search indexer stuck on a corrupted file. Stopping service, removing the file, and rebuilding the index permanently resolved the CPU spike.`
    },
    {
        id: 47,
        title: "System Problem 13: Hard Drive Failure (S.M.A.R.T.)",
        category: "system",
        germanTitle: "Systemproblem 13: Festplattendefekt – S.M.A.R.T. warnt vor Ausfall",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "S.M.A.R.T.", english: "S.M.A.R.T. (Self-Monitoring Analysis and Reporting Technology)" },
            { german: "der Sektor", english: "sector (on a hard drive)" },
            { german: "defekt", english: "defective / faulty" },
            { german: "das Backup", english: "backup" },
            { german: "ersetzen", english: "to replace" }
        ],
        germanText: `Das Monitoring-System sendet Markus einen Alarm: „WARNUNG: Festplatte in Server SRV-03 meldet S.M.A.R.T.-Fehler. Sofortiges Handeln empfohlen."

S.M.A.R.T. steht für Self-Monitoring, Analysis and Reporting Technology. Es ist ein eingebautes Selbstüberwachungssystem moderner Festplatten. Wenn eine Festplatte erkennt, dass sie Probleme hat, meldet sie das über S.M.A.R.T. Das ist eine Frühwarnung – die Festplatte sagt: „Ich werde bald ausfallen."

Markus geht sofort in den Serverraum und verbindet sich mit SRV-03. Er öffnet ein S.M.A.R.T.-Analyse-Tool und liest die detaillierten Werte. Er sieht:
- „Reallocated Sectors Count": 847 (kritisch – normal ist 0)
- „Pending Sectors Count": 124 (Sektoren, die auf Neuzuweisung warten)
- „Uncorrectable Sector Count": 12 (Sektoren, die nicht mehr repariert werden können)

Das ist sehr ernst. Diese Werte zeigen, dass die Festplatte viele defekte Bereiche hat. Ein Totalausfall kann jederzeit passieren.

Markus handelt sofort in zwei Schritten:

Schritt 1 – Backup: Er prüft das letzte Backup von SRV-03. Es ist von gestern Nacht. Er erstellt auch sofort ein manuelles Backup aller kritischen Daten auf einem anderen Speicher.

Schritt 2 – Austausch: Er bestellt sofort eine neue Festplatte. Bis sie ankommt, reduziert er das Backup-Intervall auf stündlich, um Datenverlust zu minimieren.

Zwei Tage später kommt die neue Festplatte. Markus installiert sie und spielt das Backup zurück. Der Server läuft wieder mit neuer, gesunder Festplatte.

„S.M.A.R.T.-Monitoring ist unverzichtbar", erklärt Markus. „Es gibt uns Zeit, zu reagieren bevor die Festplatte komplett ausfällt."

Lösung: S.M.A.R.T. erkannte bevorstehenden Festplattenausfall. Sofort-Backup erstellt, Austausch-Festplatte bestellt, Backup-Intervall auf stündlich reduziert. Festplatte erfolgreich ersetzt.`,
        englishTranslation: `Monitoring alerted Markus to S.M.A.R.T. errors on server SRV-03. S.M.A.R.T. (Self-Monitoring, Analysis and Reporting Technology) is a hard drive self-diagnostic system that warns before failure.

Analysis showed critical values: 847 reallocated sectors, 124 pending sectors, 12 uncorrectable sectors — total failure imminent. Markus immediately created a manual backup of all critical data, then ordered a replacement drive. He also reduced the backup interval to hourly until the new drive arrived and was installed.

Solution: S.M.A.R.T. early warning enabled proactive response before total failure. Data preserved; drive replaced before catastrophic loss.`
    },
    {
        id: 48,
        title: "System Problem 14: RAID Degraded",
        category: "system",
        germanTitle: "Systemproblem 14: RAID-Degradierung – Eine Festplatte ausgefallen",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das RAID", english: "RAID (Redundant Array of Independent Disks)" },
            { german: "degradiert", english: "degraded" },
            { german: "die Redundanz", english: "redundancy" },
            { german: "wiederherstellen", english: "to restore / rebuild" },
            { german: "der RAID-Controller", english: "RAID controller" }
        ],
        germanText: `Das Server-Monitoring meldet einen Alarm: „RAID-Array auf SRV-File-01 ist DEGRADIERT. Eine Festplatte ausgefallen."

Markus kennt RAID-Systeme gut. RAID steht für „Redundant Array of Independent Disks". Es ist ein System, das mehrere Festplatten zu einer logischen Einheit kombiniert. In diesem Fall ist RAID-1 konfiguriert: Es gibt zwei Festplatten, die immer identische Kopien der gleichen Daten speichern. Wenn eine Festplatte ausfällt, läuft der Server weiter mit der zweiten Festplatte – aber ohne Redundanz. Das nennt man „degradiert".

Markus geht sofort in den Serverraum. Er öffnet das RAID-Management-Tool. Er sieht: Festplatte 1 ist aktiv (Online). Festplatte 2 zeigt den Status „Failed" – sie ist physisch ausgefallen.

Wichtig: Die Daten sind noch sicher, weil Festplatte 1 noch funktioniert. Aber wenn Festplatte 1 auch ausfällt, bevor eine neue eingebaut wird, sind alle Daten verloren.

Markus handelt sofort. Der Server hat einen Hot-Swap-RAID-Schacht – das bedeutet, er kann die Festplatte austauschen, ohne den Server auszuschalten. Er hat auch Ersatzfestplatten im Lager.

Er nimmt die ausgefallene Festplatte heraus und steckt eine neue gleiche Kapazität ein. Der RAID-Controller erkennt die neue Festplatte automatisch und beginnt sofort mit dem Rebuild – er kopiert alle Daten von der funktionierenden Festplatte auf die neue.

Der Rebuild dauert 4 Stunden. Während dieser Zeit ist der Server zugänglich, aber Markus überwacht den Fortschritt. Nach 4 Stunden ist der RAID-Status wieder „Optimal".

„RAID schützt vor Datenverlust, aber es ist kein Ersatz für ein Backup", erklärt Markus. „RAID schützt gegen Hardware-Ausfall. Ein Backup schützt gegen versehentliches Löschen, Malware und Brände."

Lösung: RAID-1 Festplatte ausgefallen. Hot-Swap-Austausch ohne Server-Downtime. Automatischer RAID-Rebuild nach 4 Stunden abgeschlossen. RAID wieder im Optimal-Zustand.`,
        englishTranslation: `Server monitoring reported RAID degraded on SRV-File-01 — one drive failed. RAID-1 mirroring kept the server running on the single remaining drive, but without redundancy — if that drive also failed, all data would be lost.

Markus used Hot-Swap capability to replace the failed drive without shutting down the server. The RAID controller automatically began rebuilding — copying all data from the healthy drive to the new one. After 4 hours, RAID status returned to "Optimal."

"RAID protects against hardware failure, but it's not a backup," Markus noted. "Backups protect against accidental deletion, malware, and disaster."

Solution: RAID-1 drive replaced via hot-swap. Automatic rebuild completed in 4 hours with zero downtime.`
    },
    {
        id: 49,
        title: "System Problem 15: Log Files Filling Drive",
        category: "system",
        germanTitle: "Systemproblem 15: Log-Dateien füllen die Festplatte",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Log-Datei", english: "log file" },
            { german: "das Protokoll", english: "log / protocol" },
            { german: "die Rotation", english: "log rotation" },
            { german: "konfigurieren", english: "to configure" },
            { german: "archivieren", english: "to archive" }
        ],
        germanText: `Ein Web-Server des Unternehmens wird immer langsamer. Markus prüft den Server und sieht: Die System-Festplatte ist zu 97% belegt. Das ist sehr kritisch – ein Server braucht freien Speicher, um zu funktionieren.

Markus analysiert, welche Ordner den meisten Speicher belegen. Er findet den Ordner: /var/log/apache2. Dieser Ordner enthält die Log-Dateien des Apache-Webservers. Log-Dateien protokollieren jede Anfrage, die an den Webserver gestellt wird.

Er schaut sich die Dateien an. Es gibt eine einzige Log-Datei: access.log – sie ist 187 GB groß! Diese Datei wächst seit über 8 Monaten, ohne jemals geleert oder aufgeteilt zu werden.

Das Problem ist fehlende Log-Rotation. Log-Rotation ist ein automatischer Prozess, der Log-Dateien regelmäßig aufteilt, komprimiert und alte Logs löscht. Auf diesem Server war Log-Rotation nicht konfiguriert.

Markus löst das Problem sorgfältig:

Schritt 1: Er archiviert die aktuelle große Log-Datei auf einen anderen Storage. Die Daten könnten für Analysen noch wertvoll sein.

Schritt 2: Er konfiguriert „logrotate" – das Standard-Log-Rotation-Tool unter Linux. Die Konfiguration:
- Wöchentliche Rotation der Log-Dateien
- Komprimierung älterer Logs (spart 70% Speicher)
- Automatisches Löschen von Logs älter als 30 Tage
- Maximale Dateigröße: 100 MB

Schritt 3: Er führt die Log-Rotation einmal manuell aus. Die 187-GB-Datei wird aufgeteilt, komprimiert und archiviert. Der freie Speicher steigt auf 78%.

Der Server reagiert sofort wieder normal.

Lösung: Fehlende Log-Rotation führte zu 187 GB großer Log-Datei. Logs archiviert, logrotate konfiguriert mit wöchentlicher Rotation, Komprimierung und 30-Tage-Aufbewahrung.`,
        englishTranslation: `A company web server was slowing down with 97% disk usage. Investigation revealed /var/log/apache2/access.log was 187 GB — 8 months of logs with no rotation configured.

Log rotation is an automated process that periodically splits, compresses, and deletes old log files. It was simply never set up on this server.

Markus archived the large log file to another storage location (potentially valuable for analysis), then configured logrotate: weekly rotation, compression of older logs (saving 70% space), automatic deletion after 30 days, and 100 MB maximum file size. Manual execution freed the disk to 78%, and the server immediately responded normally.

Solution: Missing log rotation caused 187 GB log file. Archiving + proper logrotate configuration resolved and prevented recurrence.`
    }
];
