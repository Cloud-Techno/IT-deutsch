// ==================== DEVOPS READINGS PART 1 (id 95–109) ====================
export const devopsReadings1 = [
    {
        id: 95,
        title: "DevOps Problem 1: Build Pipeline Fails",
        category: "devops",
        germanTitle: "DevOps-Problem 1: Build-Pipeline schlägt fehl – Code kann nicht gebaut werden",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "die Pipeline", english: "pipeline" },
            { german: "der Build", english: "build" },
            { german: "fehlschlagen", english: "to fail" },
            { german: "die Abhängigkeit", english: "dependency" },
            { german: "das Log", english: "log" }
        ],
        germanText: `Das Entwicklungsteam von Frau Hansen hat heute Morgen einen neuen Code in das Git-Repository gepusht. Kurz danach sendet das CI/CD-System eine rote Benachrichtigung: „Build FAILED." Kein Code kann deployed werden, bis das Problem gelöst ist.

Frau Hansen öffnet die Build-Logs. Sie sieht den Fehler: „npm install: peer dep conflict. Package 'react@18' requires 'react-dom@18', but found 'react-dom@17'."

Das klingt nach einem Abhängigkeitsproblem. Markus kommt dazu und schaut sich die Situation an.

Er öffnet die package.json-Datei. Er sieht: Jemand hat gestern react von Version 17 auf Version 18 aktualisiert. Aber react-dom wurde nicht gleichzeitig aktualisiert. react und react-dom müssen immer die gleiche Versionsnummer haben.

Markus erklärt: „In modernen JavaScript-Projekten gibt es Hunderte von Abhängigkeiten. Wenn eine aktualisiert wird, müssen manchmal auch andere aktualisiert werden, weil sie voneinander abhängen – das nennt man Peer Dependencies."

Er löst das Problem:
1. Er aktualisiert react-dom auf Version 18: npm install react-dom@18
2. Er prüft, ob andere Pakete ebenfalls inkompatibel sind: npm audit
3. Er findet 2 weitere Pakete mit Kompatibilitätsproblemen und aktualisiert sie

Dann pusht er die aktualisierten package.json und package-lock.json ins Repository. Die CI/CD-Pipeline startet automatisch neu.

Diesmal ist der Build erfolgreich. Die grüne Benachrichtigung erscheint: „Build PASSED."

Markus empfiehlt eine Praxis: „Wenn Sie eine Kernabhängigkeit wie React aktualisieren, führen Sie danach immer npm outdated und npm audit aus, um alle verwandten Pakete zu prüfen."

Lösung: react und react-dom Versionsmismatch nach teilweisem Update. react-dom und 2 weitere Pakete auf kompatible Versionen aktualisiert. Build erfolgreich.`,
        englishTranslation: `After pushing new code, the CI/CD build pipeline failed: "peer dep conflict — 'react@18' requires 'react-dom@18', but found 'react-dom@17'." Someone updated React from v17 to v18 without updating react-dom (which must always match the React version).

Markus updated react-dom to v18, ran npm audit to find two other incompatible packages, and updated them. After pushing updated package.json and package-lock.json, the pipeline reran successfully.

Recommendation: When updating core dependencies, always run npm outdated and npm audit to check all related packages.

Solution: Version mismatch from partial dependency update. All related packages updated; build passed.`
    },
    {
        id: 96,
        title: "DevOps Problem 2: Container Port Conflict",
        category: "devops",
        germanTitle: "DevOps-Problem 2: Container startet nicht – Port bereits belegt",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Container", english: "container" },
            { german: "der Port", english: "port" },
            { german: "belegt", english: "occupied / in use" },
            { german: "der Konflikt", english: "conflict" },
            { german: "identifizieren", english: "to identify" }
        ],
        germanText: `Das DevOps-Team versucht, eine neue Version der Anwendung als Docker-Container zu starten. Der Befehl lautet: „docker run -p 8080:8080 company-app:v2.1"

Aber sofort erscheint die Fehlermeldung: „Error response from daemon: driver failed programming external connectivity on endpoint: Bind for 0.0.0.0:8080 failed: port is already allocated."

Herr Weber aus dem DevOps-Team versteht das Problem: Port 8080 ist bereits von einem anderen Prozess besetzt. Aber von welchem?

Markus hilft ihm bei der Untersuchung.

Er führt den Befehl aus: „netstat -tlnp | grep 8080" (auf Linux). Die Ausgabe zeigt: Port 8080 wird vom Prozess mit der PID 14582 verwendet.

Er fragt: „ps aux | grep 14582". Das zeigt den genauen Prozess: Es ist eine alte Version des gleichen Docker-Containers! Jemand hat die alte Version gestartet und nicht gestoppt, bevor die neue gestartet wurde.

Markus zeigt alle laufenden Docker-Container: „docker ps". Er sieht einen Container mit dem Namen „company-app-v1.9" – der läuft noch.

Er stoppt und entfernt den alten Container: „docker stop company-app-v1.9 && docker rm company-app-v1.9"

Dann startet er erneut den neuen Container: „docker run -p 8080:8080 --name company-app company-app:v2.1"

Diesmal startet der Container erfolgreich. Port 8080 ist jetzt frei und wird vom neuen Container verwendet.

Markus richtet einen schnellen Workflow ein: Vor jedem Start eines neuen Containers führt das Team „docker ps -a" aus, um alte Container zu prüfen, und stoppt sie, wenn nötig.

Lösung: Alter Docker-Container belegte Port 8080. Alten Container gestoppt und entfernt. Neuer Container startet erfolgreich.`,
        englishTranslation: `Docker failed to start a new container: "port is already allocated." Port 8080 was occupied by a running process. Investigation with "netstat -tlnp | grep 8080" and then "ps aux" revealed an old version of the same container (v1.9) was still running.

Markus stopped and removed the old container, then started the new one successfully. A pre-deployment checklist item was added: run "docker ps -a" to check for and stop old container versions before starting new ones.

Solution: Old container occupying the port. Stopped old container; new container started immediately.`
    },
    {
        id: 97,
        title: "DevOps Problem 3: Docker Image Too Large",
        category: "devops",
        germanTitle: "DevOps-Problem 3: Docker-Image zu groß – Deploy dauert zu lang",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Docker-Image", english: "Docker image" },
            { german: "der Layer", english: "layer (Docker layer)" },
            { german: "optimieren", english: "to optimize" },
            { german: "das Basis-Image", english: "base image" },
            { german: "das Multi-Stage-Build", english: "multi-stage build" }
        ],
        germanText: `Das Deployment-Team beschwert sich: Jedes Deployment dauert 15-20 Minuten – hauptsächlich wegen des Ladens des Docker-Images. Das ist zu lang. Im wettbewerbsintensiven Markt brauchen sie schnellere Deployments.

Markus schaut sich das Docker-Image an. Er führt aus: „docker images company-app:latest". Das Ergebnis: Das Image ist 4,2 GB groß. Das ist extrem groß für eine Webanwendung.

Markus untersucht das Dockerfile. Er findet mehrere Probleme:

Problem 1 – Falsches Basis-Image: Die Anwendung verwendet „ubuntu:22.04" als Basis (800 MB). Aber für eine Node.js-Anwendung gibt es spezialisierte, viel kleinere Images wie „node:20-alpine" (nur 60 MB).

Problem 2 – Build-Tools im finalen Image: Das Dockerfile installiert Build-Werkzeuge (gcc, make, python3) für die Kompilierung – und lässt sie im finalen Image. Nach der Kompilierung werden sie nicht mehr gebraucht.

Problem 3 – Unnötige Dateien: node_modules (600 MB) und Entwicklungs-Abhängigkeiten sind im Image enthalten, obwohl nur Produktions-Abhängigkeiten benötigt werden.

Markus optimiert das Dockerfile:

Er implementiert einen Multi-Stage-Build:
- Stage 1 (Builder): Verwendet das große Ubuntu-Image, installiert Build-Tools, kompiliert den Code
- Stage 2 (Production): Verwendet das kleine alpine-Image, kopiert nur die kompilierten Dateien – kein Build-Tool, kein Entwicklungs-Code

Das Ergebnis: Das neue Image ist 156 MB groß. Von 4,2 GB auf 156 MB – 96% kleiner!

Deployment-Zeit: 2-3 Minuten statt 15-20 Minuten.

Lösung: Docker-Image mit Multi-Stage-Build optimiert. Image von 4,2 GB auf 156 MB reduziert. Deployment von 20 Minuten auf 3 Minuten beschleunigt.`,
        englishTranslation: `Each deployment took 15-20 minutes due to a 4.2 GB Docker image. Investigation revealed three issues: wrong base image (ubuntu:22.04 at 800 MB vs node:20-alpine at 60 MB), build tools left in the final image unnecessarily, and development dependencies included in production.

Markus implemented a multi-stage build: Stage 1 uses the large Ubuntu image with build tools to compile the code; Stage 2 copies only the compiled output into a tiny Alpine image. Result: 156 MB image (96% smaller). Deployment time: 2-3 minutes instead of 15-20 minutes.

Solution: Multi-stage Docker build reduced image size by 96%, cutting deployment time by 85%.`
    },
    {
        id: 98,
        title: "DevOps Problem 4: Kubernetes Deployment Failed",
        category: "devops",
        germanTitle: "DevOps-Problem 4: Kubernetes Deployment fehlgeschlagen – Pods nicht bereit",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Deployment", english: "deployment" },
            { german: "das Ressourcen-Limit", english: "resource limit" },
            { german: "anfordern", english: "to request" },
            { german: "der Node", english: "node (Kubernetes)" },
            { german: "planen", english: "to schedule" }
        ],
        germanText: `Das Team deployed eine neue Version der API auf Kubernetes. Die Pods starten aber nicht. Der Status lautet: „Pending." Das bedeutet: Kubernetes konnte den Pod keinem Server zuweisen. Er wartet – und wartet.

Herr Richter beschreibt das Problem Markus.

Markus prüft den Status: „kubectl describe pod <pod-name>". Er liest die Events am Ende der Ausgabe. Er sieht: „0/3 nodes are available: 3 Insufficient memory."

Das bedeutet: Der Pod benötigt mehr Arbeitsspeicher (RAM), als auf irgendeinem der 3 Kubernetes-Nodes noch verfügbar ist. Kubernetes kann den Pod nicht platzieren.

Markus prüft die Resource Requests im Deployment-YAML. Er sieht:

```yaml
resources:
            requests:
        memory: "8Gi"
  limits:
            memory: "16Gi"
```

Der Pod fordert 8 GB RAM. Aber die 3 Nodes haben zusammen noch 12 GB frei – zersplittert auf mehrere Nodes mit je 4 GB frei. Kein einzelner Node hat 8 GB frei.

Markus prüft, ob die 8 GB korrekt sind. Er analysiert den tatsächlichen Speicherverbrauch der Vorgängerversion: Diese verwendete durchschnittlich 512 MB, maximal 1,2 GB. Jemand hat die Resource Requests viel zu hoch gesetzt.

Er ändert die Werte auf:
```yaml
resources:
            requests:
        memory: "512Mi"
  limits:
            memory: "2Gi"
```

Nach dem Update kann Kubernetes den Pod sofort platzieren. Er startet in 30 Sekunden.

Lösung: Viel zu hohe Memory-Requests (8 GB für eine Anwendung, die nur 512 MB braucht). Realistic-Werte gesetzt. Pod startet sofort.`,
        englishTranslation: `New Kubernetes pods were stuck in "Pending" state — "0/3 nodes are available: 3 Insufficient memory." The pods requested 8 GB RAM each, but no single node had 8 GB free (only 4 GB per node available).

Checking the previous version's actual memory usage revealed it averaged 512 MB and peaked at 1.2 GB. Someone had set the resource requests far too high. Markus corrected the requests to 512 Mi (request) and 2 Gi (limit). Pods immediately started within 30 seconds.

Solution: Grossly oversized resource requests prevented pod scheduling. Realistic values based on actual usage fixed the issue immediately.`
    },
    {
        id: 99,
        title: "DevOps Problem 5: Git Merge Conflict",
        category: "devops",
        germanTitle: "DevOps-Problem 5: Git-Merge-Konflikt – Code kann nicht zusammengeführt werden",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "der Merge-Konflikt", english: "merge conflict" },
            { german: "der Branch", english: "branch" },
            { german: "zusammenführen", english: "to merge" },
            { german: "auflösen", english: "to resolve" },
            { german: "die Version", english: "version" }
        ],
        germanText: `Frau Klein möchte ihren Feature-Branch in den Haupt-Branch (main) mergen. Aber Git meldet einen Konflikt: „CONFLICT (content): Merge conflict in app/utils/helpers.js. Automatic merge failed; fix conflicts and then commit the result."

Sie kommt zu Markus: „Ich verstehe nicht, was ich tun soll. Da sind komische Zeichen in meiner Datei."

Markus erklärt ihr das Problem: „Ein Merge-Konflikt tritt auf, wenn zwei verschiedene Entwickler die gleiche Stelle in einer Datei auf unterschiedliche Weise geändert haben. Git kann nicht automatisch entscheiden, welche Version korrekt ist, und braucht menschliche Hilfe."

Er öffnet die Datei helpers.js in einem Code-Editor. Er sieht den typischen Konfliktmarker:

```
<<<<<<< HEAD
function formatDate(date) {
        return date.toLocaleDateString('de-DE');
    }
=======
function formatDate(date) {
  return new Intl.DateTimeFormat('de-DE', {dateStyle: 'long'}).format(date);
}
>>>>>>> feature/improved-formatting
        ```

Markus erklärt: „Der Teil zwischen <<<<<<< HEAD und ======= ist die Version aus dem main-Branch. Der Teil zwischen ======= und >>>>>>> ist deine Version aus dem Feature-Branch."

Frau Klein und Markus schauen beide Versionen an. Die Feature-Branch-Version ist besser – sie gibt ein ausführlicheres Datums-Format aus. Aber sie sollten die Funktion auch rückwärts-kompatibel halten.

Sie entscheiden sich für Frau Kleins Version und entfernen alle Konfliktmarker. Dann commiten und pushen sie die Lösung.

Markus empfiehlt als Praxis: „Mergen Sie regelmäßig den main-Branch in Ihren Feature-Branch. So bleiben die Unterschiede klein und Konflikte seltener."

Lösung: Merge-Konflikt in helpers.js manuell aufgelöst. Feature-Branch-Version akzeptiert. Empfehlung: Regelmäßig main in Feature-Branch mergen.`,
    englishTranslation: `Ms. Klein's feature branch merge failed with a conflict in helpers.js. Two developers had modified the same function differently — Git can't automatically decide which version is correct and needs human resolution.

Markus explained the conflict markers (<<<<<<< HEAD = main branch version, >>>>>>> feature = her version). Together they reviewed both versions and chose the feature-branch implementation (more detailed date formatting), removing all conflict markers and committing.

Recommendation: Regularly merge the main branch into feature branches to minimize divergence and reduce the chance of large conflicts.

Solution: Conflict manually resolved by reviewing and selecting the correct version.`
    },
{
    id: 100,
        title: "DevOps Problem 6: Unit Tests Failing",
            category: "devops",
                germanTitle: "DevOps-Problem 6: Unit-Tests schlagen fehl vor dem Merge",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Unit-Test", english: "unit test" },
                                { german: "fehlschlagen", english: "to fail" },
                                { german: "der Testfall", english: "test case" },
                                { german: "debuggen", english: "to debug" },
                                { german: "der Code-Coverage", english: "code coverage" }
                            ],
                                germanText: `Herr Fischer möchte seinen Code in den Haupt-Branch mergen. Aber das GitHub-Repository blockiert den Merge. Eine Schutzregel sagt: „Merge nicht erlaubt: 12 Unit-Tests schlagen fehl."

Herr Fischer ist verwirrt. „Mein Code funktioniert. Ich habe es selbst getestet."

Markus erklärt: „Unit-Tests prüfen Code automatisch. Wenn Sie Code ändern, können andere Teile der Anwendung kaputt gehen, die sie nicht direkt gesehen haben. Das nennt man 'Regression'."

Sie schauen sich die fehlgeschlagenen Tests an. Zum Beispiel:

```
FAIL src / utils / calculator.test.js
  ✗ should calculate correct tax for European customers
    Expected: 19.00
    Received: 0.00
        ```

Markus analysiert den Fehler. Herr Fischer hat die `calculateTax`-Funktion geändert, um eine neue Funktion hinzuzufügen. Dabei hat er versehentlich eine bestehende Bedingung entfernt.

Er öffnet den Code:

```javascript
    // Alte Version
    function calculateTax(amount, country) {
        if (country === 'DE') return amount * 0.19;
        if (country === 'FR') return amount * 0.20;
        return 0;
    }
    ```

In der neuen Version hat er die gesamte alte Logik in ein Objekt umgeschrieben, aber die Rückgabe vergessen:
```javascript
    function calculateTax(amount, country) {
        const rates = { DE: 0.19, FR: 0.20 };
        // FEHLER: Return fehlt!
        amount * rates[country];
    }
    ```

Markus zeigt ihm den Fehler. Herr Fischer korrigiert ihn und pushte den Fix. Alle 12 Tests werden grün. Der Merge wird freigegeben.

Lösung: Fehlende Return-Anweisung in calculateTax verursachte 12 Test-Fehlschläge. Fehler gefunden und korrigiert. Tests grün, Merge freigegeben.`,
        englishTranslation: `Mr. Fischer's code was blocked from merging: "12 unit tests failing." His calculateTax function refactoring accidentally removed the return statement — the function now returns undefined (treated as 0) instead of the calculated tax amount.

Test failure: "Expected: 19.00, Received: 0.00" clearly showed the function wasn't returning anything. Markus identified the missing return statement; Fischer added it and all 12 tests passed.

"When you change code, you might break other parts you didn't directly modify — that's why automated tests exist," Markus explained.

Solution: Missing return statement. Fixed and all tests passed; merge approved.`
},
{
    id: 101,
        title: "DevOps Problem 7: Production Deployment Needs Rollback",
            category: "devops",
                germanTitle: "DevOps-Problem 7: Produktions-Deployment fehlerhaft – Rollback nötig",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Rollback", english: "rollback" },
                                { german: "das Deployment", english: "deployment" },
                                { german: "die Fehlerrate", english: "error rate" },
                                { german: "überwachen", english: "to monitor" },
                                { german: "rückgängig machen", english: "to undo / reverse" }
                            ],
                                germanText: `Freitagnachmittag, 16:30 Uhr. Das Team hat gerade eine neue Version der Webanwendung deployed. Die Monitoring-Dashboards zeigen alarmierende Zahlen: Die Fehlerrate ist von 0,1% auf 23% gestiegen! Ein Viertel aller Benutzeranfragen schlägt fehl.

Markus schaut sofort auf die Logs der neuen Version. Er sieht tausende Fehler: „TypeError: Cannot read properties of undefined (reading 'userId')."

Er analysiert schnell. Der Fehler tritt auf, wenn ein Benutzer ohne aktive Session auf bestimmte Seiten zugreift. Die neue Version hat eine Sicherheitsprüfung hinzugefügt – aber die Behandlung des Falles „kein angemeldeter Benutzer" fehlt. Das war beim internen Testen nicht aufgefallen, weil man immer eingeloggt war.

Das Problem ist klar. Die schnellste Lösung ist ein Rollback – die vorherige funktionierende Version wiederherstellen. Das Debuggen und Beheben des Fehlers kann danach in Ruhe passieren.

Markus führt den Rollback durch: „kubectl rollout undo deployment/webapp". Das dauert 90 Sekunden.

Nach dem Rollback fällt die Fehlerrate sofort auf 0,1% zurück. Die Anwendung läuft wieder normal.

Das Team analysiert den Fehler in Ruhe. Das Entwicklungsteam implementiert die fehlende Fehlerbehandlung und schreibt einen Test, der diesen Fall prüft. Am Montag, nach vollständigen Tests, wird die korrigierte Version deployed.

Markus erklärt: „Monitoring ist entscheidend. Wir haben den Fehler in unter 5 Minuten nach dem Deployment erkannt. Ohne Monitoring hätten wir es vielleicht erst nach Stunden oder nach Kundenbeschwerden gemerkt."

Lösung: Neue Version hatte Fehler bei nicht-eingeloggten Benutzern. Rollback in 90 Sekunden. Fehrerrate von 23% auf 0,1% sofort. Fehler analysiert und korrigiert für das nächste Deployment.`,
                                    englishTranslation: `15 minutes after a production deployment, error rates spiked from 0.1% to 23%. Logs showed "TypeError: Cannot read properties of undefined (reading 'userId')" — the new version added a security check but didn't handle the "no logged-in user" case, which wasn't caught in testing (testers were always logged in).

Markus ran: "kubectl rollout undo deployment/webapp." 90 seconds later, error rate returned to 0.1%. The team fixed the bug and added a test covering the unauthenticated case, deploying the corrected version on Monday.

Solution: Active monitoring detected the 23% error rate within 5 minutes. Rollback resolved it in 90 seconds.`
},
{
    id: 102,
        title: "DevOps Problem 8: Missing Environment Variables in Production",
            category: "devops",
                germanTitle: "DevOps-Problem 8: Umgebungsvariablen fehlen in Production",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "die Umgebungsvariable", english: "environment variable" },
                                { german: "die Umgebung", english: "environment (staging/production)" },
                                { german: "fehlen", english: "to be missing" },
                                { german: "konfigurieren", english: "to configure" },
                                { german: "das Staging", english: "staging environment" }
                            ],
                                germanText: `Die Webanwendung funktioniert einwandfrei auf dem Staging-Server. Aber in der Produktionsumgebung schlägt ein Feature fehl: Die Zahlungsverarbeitung funktioniert nicht. Benutzer können keine Käufe abschließen.

Herr Vogel aus dem Entwicklungsteam kommt zu Markus: „Im Staging funktioniert alles. In Production nicht."

Markus öffnet die Logs der Produktion. Er sieht den Fehler: „Stripe API key not found. Please set the STRIPE_API_KEY environment variable."

Die Zahlungsverarbeitung verwendet die Stripe-API. Für die Verbindung mit Stripe ist ein API-Key notwendig. Dieser Key wird über eine Umgebungsvariable STRIPE_API_KEY übergeben.

Problem: Die Variable ist im Staging konfiguriert – aber in Production nicht. Jemand hat vergessen, sie hinzuzufügen, als die Produktionsumgebung eingerichtet wurde.

Markus öffnet die Kubernetes-Konfiguration der Produktionsumgebung. Er schaut auf die Secrets und ConfigMaps. STRIPE_API_KEY ist nicht vorhanden.

Er fügt das Secret hinzu (sicher, als Kubernetes Secret, nicht als Plaintext):
„kubectl create secret generic payment-secrets --from-literal=STRIPE_API_KEY=sk_live_xxxx"

Dann referenziert er das Secret in der Deployment-Konfiguration. Nach dem Apply starten die Pods neu – diesmal mit dem korrekten API-Key.

Die Zahlungsverarbeitung funktioniert sofort.

Als Langzeitlösung erstellt Markus eine Konfigurationscheckliste: Alle erforderlichen Umgebungsvariablen sind dokumentiert. Vor jedem neuen Deployment in eine Umgebung wird die Checkliste geprüft.

Lösung: Fehlende Umgebungsvariable STRIPE_API_KEY in Production. Als Kubernetes Secret hinzugefügt. Zahlungsverarbeitung sofort funktionsfähig. Konfigurationscheckliste erstellt.`,
                                    englishTranslation: `Payment processing worked in staging but failed in production: "Stripe API key not found. Please set the STRIPE_API_KEY environment variable." The variable was configured in staging but forgotten when the production environment was set up.

Markus added the secret as a Kubernetes Secret (not plaintext): "kubectl create secret generic payment-secrets --from-literal=STRIPE_API_KEY=sk_live_xxxx" and referenced it in the deployment config. After pod restart, payments worked immediately.

Long-term fix: Created a configuration checklist documenting all required environment variables for each environment.

Solution: Missing Stripe API key in production. Added as Kubernetes Secret; configuration checklist prevents future omissions.`
},
{
    id: 103,
        title: "DevOps Problem 9: Database Migration Script Fails",
            category: "devops",
                germanTitle: "DevOps-Problem 9: Datenbank-Migrationsskript schlägt fehl",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Migrationsskript", english: "migration script" },
                                { german: "die Datenbankmigration", english: "database migration" },
                                { german: "das Schema", english: "database schema" },
                                { german: "testen", english: "to test" },
                                { german: "das Rollback", english: "rollback" }
                            ],
                                germanText: `Das Deployment einer neuen Anwendungsversion schlägt fehl. Die Anwendung startet nicht. In den Deployment-Logs steht: „Database migration failed: column 'created_at' of relation 'orders' already exists."

Markus untersucht das Problem. Neue Versionen der Anwendung kommen oft mit Datenbankmigrationen – Skripte, die das Datenbankschema anpassen (Spalten hinzufügen, entfernen, umbenennen etc.).

Er schaut ins Migrationsskript:

```sql
ALTER TABLE orders ADD COLUMN created_at TIMESTAMP DEFAULT NOW();
    ```

Das Skript versucht, die Spalte created_at hinzuzufügen. Aber die Spalte gibt es schon! Jemand hat sie manuell in die Staging-Datenbank hinzugefügt und dabei vergessen, dass das Migrationsskript das in der Produktionsdatenbank erledigen würde.

Das Problem: Das Migrationsskript wurde nicht korrekt getestet. Es wurde nur in einer frischen Testdatenbank getestet – nicht in der Staging-Datenbank, die den Produktionszustand widerspiegelt.

Markus gibt zwei Optionen:

Option 1 – Skript korrigieren: Die Migration so schreiben, dass sie erst prüft, ob die Spalte existiert: „IF NOT EXISTS". Das ist sicherer.

Option 2 – Spalte in Production vorab manuell hinzufügen: Da die Produktionsdatenbank die Spalte noch nicht hat, kann das Skript auf der Produktionsdatenbank normal laufen.

Markus wählt Option 1 – das ist die sauberere Lösung:

```sql
ALTER TABLE orders ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW();
    ```

Er korrigiert das Skript, pusht es und startet das Deployment neu. Das Migrationsskript läuft jetzt erfolgreich, auch wenn die Spalte bereits existiert.

Lösung: Migrationsskript ohne IF NOT EXISTS-Prüfung. Skript korrigiert. Staging-Datenbank muss den Produktionszustand widerspiegeln.`,
        englishTranslation: `Deployment failed: "Database migration failed: column 'created_at' of relation 'orders' already exists." The migration script tried to add a column that was already manually added to staging. The script wasn't tested against staging (which mirrors production state).

Markus fixed the migration script to use "IF NOT EXISTS": "ALTER TABLE orders ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW();" — making it idempotent (safe to run multiple times). The deployment succeeded.

Key lesson: Test migrations against a database that mirrors production state, not a fresh empty database.

Solution: Idempotent migration with IF NOT EXISTS prevents failures on already-migrated tables.`
},
{
    id: 104,
        title: "DevOps Problem 10: Secrets Found in Git History",
            category: "devops",
                germanTitle: "DevOps-Problem 10: Secrets in der Git-History gefunden – Sicherheitsrisiko",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "die Git-History", english: "Git history" },
                                { german: "der API-Schlüssel", english: "API key" },
                                { german: "rotieren", english: "to rotate (credentials)" },
                                { german: "rückschreiben", english: "to rewrite (history)" },
                                { german: "das gitignore", english: ".gitignore file" }
                            ],
                                germanText: `Ein automatischer Sicherheitsscanner hat einen kritischen Fund: In der Git-History des Repositories befindet sich ein AWS-Access-Key in einer Commit-Nachricht von vor 6 Monaten. Jeder mit Zugriff auf das Repository kann diesen Key sehen – auch in alten Commits.

Markus bekommt den Alarm und handelt sofort.

Schritt 1 – Sofort den Key invalidieren: Auch wenn man den Key später aus der History entfernt, muss man annehmen, dass er schon gesehen wurde. Markus deaktiviert den AWS-Key sofort in der IAM-Console und erstellt einen neuen. Der alte Key ist ab sofort wertlos.

Schritt 2 – Key aus der Git-History entfernen: Git-History zu ändern ist komplex und gefährlich, wenn das Repository geteilt wird. Markus verwendet das Tool „git-filter-repo" (der empfohlene Weg). Er führt aus:
„git filter-repo --replace-text replacements.txt"

Er erstellt vorher eine replacements.txt mit dem alten Key und einem Platzhalter. Der Befehl rewritet die gesamte Git-History und ersetzt den Key überall.

Schritt 3 – Alle Mitarbeiter müssen das Repository neu clonen: Nachdem die History umgeschrieben wurde, sind alle lokalen Kopien veraltet. Alle Mitarbeiter müssen das Repository neu klonen.

Schritt 4 – Prävention: Markus installiert einen Pre-Commit-Hook, der prüft, ob neue Commits Secrets enthalten. Er verwendet das Tool „gitleaks" – es scannt Code-Änderungen automatisch auf Muster, die wie API-Keys, Passwörter oder Zertifikate aussehen.

Lösung: AWS-Key sofort rotiert. Git-History mit git-filter-repo bereinigt. Pre-Commit-Hook mit gitleaks verhindert zukünftige Secret-Commits.`,
                                    englishTranslation: `An automated scanner found an AWS Access Key in a Git commit from 6 months ago — visible to anyone with repo access. Markus responded with immediate action:

1. Immediately disabled the old AWS key and created a new one (assume it was already seen).
2. Removed the key from Git history using "git filter-repo" (rewrites entire commit history).
3. Required all team members to re-clone the repository (their copies are now outdated).
4. Installed "gitleaks" as a pre-commit hook to automatically scan new commits for secret patterns before they're added to history.

Solution: Compromised key rotated immediately. History cleaned; automated scanning prevents future secret commits.`
},
{
    id: 105,
        title: "DevOps Problem 11: Dependency Conflict",
            category: "devops",
                germanTitle: "DevOps-Problem 11: Abhängigkeitskonflikt – Pakete sind inkompatibel",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "die Abhängigkeit", english: "dependency" },
                                { german: "inkompatibel", english: "incompatible" },
                                { german: "die Version", english: "version" },
                                { german: "sperren", english: "to lock / pin" },
                                { german: "aktualisieren", english: "to update" }
                            ],
                                germanText: `Das Python-Projekt baut nicht mehr. Die CI/CD-Pipeline schlägt beim Schritt „pip install -r requirements.txt" fehl. Der Fehler: „ERROR: pip's dependency resolver does not currently take into account all the packages that are installed. This behaviour is the source of the following dependency conflicts. numpy 1.24.0 requires scipy<1.9.0, but scipy 1.11.0 is installed."

Frau Kim aus dem Data-Science-Team ruft Markus an.

Markus analysiert das Problem. Das Python-Projekt verwendet numpy 1.24.0 und scipy 1.11.0. Aber numpy 1.24.0 ist nicht kompatibel mit scipy 1.11.0 – scipy ist zu neu.

Er prüft die requirements.txt. Das Problem: Die Versionen der Pakete sind nicht eingesperrt (pinned). Die Datei sieht so aus:

```
    numpy >= 1.20.0
    scipy >= 1.9.0
        ```

Das bedeutet: „Installiere die neueste kompatible Version." Als scipy auf 1.11.0 aktualisiert wurde (weil es die neueste war), entstand der Konflikt.

Markus löst das Problem:

Erstens findet er die kompatible Version: numpy 1.26.0 ist kompatibel mit scipy 1.11.0.

Zweitens sperrt er die Versionen in requirements.txt:

```
    numpy == 1.26.0
    scipy == 1.11.0
    scikit - learn == 1.3.0
    pandas == 2.0.3
        ```

Das == bedeutet: „Installiere genau diese Version." So entsteht kein unkontrolliertes Versionsupgrade.

Drittens erstellt er eine requirements-lock.txt mit den exakten Versionen aller indirekten Abhängigkeiten – ähnlich wie package-lock.json bei npm.

Die Pipeline läuft jetzt erfolgreich.

Lösung: Versionskonflikte durch ungenaue Versions-Spezifikation. Exakte Versionen (==) in requirements.txt. Lock-Datei für reproduzierbare Builds erstellt.`,
        englishTranslation: `Python CI/CD pipeline failed at "pip install -r requirements.txt": numpy 1.24.0 requires scipy<1.9.0, but scipy updated to 1.11.0 (newest available). The conflict arose because requirements.txt used ">=" (install newest compatible) instead of exact version pinning.

Markus found numpy 1.26.0 was compatible with scipy 1.11.0, then pinned all package versions using "==" in requirements.txt and created a lock file for all transitive dependencies.

"Use exact version pinning (==) for reproducible builds — open ranges lead to unexpected upgrades that can break dependencies," Markus explained.

Solution: Exact version pinning in requirements.txt + lock file for reproducible builds.`
},
{
    id: 106,
        title: "DevOps Problem 12: Staging Differs from Production",
            category: "devops",
                germanTitle: "DevOps-Problem 12: Staging unterscheidet sich von Production – Fehler nur in Prod",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Staging", english: "staging environment" },
                                { german: "die Produktion", english: "production environment" },
                                { german: "die Konfiguration", english: "configuration" },
                                { german: "unterscheiden", english: "to differ / to distinguish" },
                                { german: "paritätisch", english: "parity (production parity)" }
                            ],
                                germanText: `„Es funktioniert auf Staging, aber nicht in Production." Das DevOps-Team hört diesen Satz zu oft. Heute wieder: Die neue Funktion funktioniert auf Staging einwandfrei, aber in Production gibt es Fehler.

Markus beginnt eine systematische Untersuchung der Unterschiede zwischen Staging und Production.

Er vergleicht Schritt für Schritt:

1. Software-Versionen: Node.js auf Staging: v20.11. Node.js auf Production: v18.19. Unterschiedliche Major-Versionen! In v18 → v20 gab es Breaking Changes, zum Beispiel der Umgang mit Buffer.

2. Datenbankversionen: Staging PostgreSQL 15, Production PostgreSQL 13. Wieder unterschiedlich.

3. Umgebungsvariablen: Es gibt 3 Variablen, die auf Staging gesetzt sind, aber in Production fehlen.

4. Daten: Staging hat 50.000 Testdatensätze. Production hat 8 Millionen echte Datensätze. Viele Fehler treten erst bei großen Datenmengen auf.

Markus priorisiert: Das Node.js-Versionsunterschied erklärt den heutigen Fehler (Buffer-Handling geändert in v20).

Er aktualisiert Production auf Node.js v20 (nach sorgfältigem Test). Der Fehler verschwindet.

Dann erstellt er einen grundlegenden Plan für „Production Parity" – Staging soll Production so ähnlich sein wie möglich:
- Gleiche Software-Versionen
- Gleiche Konfiguration (via Helm Charts / Kubernetes)
- Regelmäßige Daten-Snapshot-Imports von Production nach Staging (anonymisiert)

Lösung: Node.js-Versionsunterschied (v18 vs v20) verursachte Produktionsfehler. Production aktualisiert. Production-Parity-Plan erstellt.`,
                                    englishTranslation: `"It works in staging but not production" happened yet again. Systematic comparison revealed: Node.js v20.11 in staging vs v18.19 in production (different major versions with breaking changes in Buffer handling), different PostgreSQL versions (15 vs 13), and 3 environment variables set in staging but missing in production.

The Node.js version difference caused the current error. Markus updated production to v20 after careful testing, resolving the issue. He then created a "Production Parity" plan: identical software versions, identical configuration via Kubernetes/Helm, and regular anonymized production data snapshots to staging.

Solution: Version mismatch fixed; production parity plan prevents future environment-specific bugs.`
},
{
    id: 107,
        title: "DevOps Problem 13: Missing Health Check Kills Pods",
            category: "devops",
                germanTitle: "DevOps-Problem 13: Fehlender Health Check – Kubernetes beendet Pods fälschlich",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Health Check", english: "health check" },
                                { german: "der Liveness Probe", english: "liveness probe" },
                                { german: "der Readiness Probe", english: "readiness probe" },
                                { german: "konfigurieren", english: "to configure" },
                                { german: "neu starten", english: "to restart" }
                            ],
                                germanText: `Es gibt ein seltsames Problem. Die Webanwendung läuft – aber teilweise. Manchmal sind Anfragen schnell. Manchmal dauern sie 30 Sekunden. Und manchmal werden laufende Anfragen plötzlich abgebrochen.

Markus schaut auf die Kubernetes-Logs. Er sieht: Pods werden regelmäßig beendet und neu gestartet – ohne dafür einen erkennbaren Grund. Der Neustart passiert alle 20-30 Minuten.

Er prüft die Kubernetes Deployment-Konfiguration. Er sieht: Es gibt einen Liveness Probe konfiguriert:

```yaml
    livenessProbe:
    httpGet:
    path: /api/health
    port: 3000
    initialDelaySeconds: 30
    periodSeconds: 10
    failureThreshold: 1
        ```

Das Problem liegt beim `failureThreshold: 1`. Das bedeutet: Wenn ein einziger Health-Check-Request fehlschlägt, beendet Kubernetes den Pod sofort und startet ihn neu.

Der /api/health Endpoint macht eine Datenbankverbindung. Manchmal (wenn die App beschäftigt ist) antwortet die Datenbank kurz verzögert und der Health Check schlägt fehl – nur kurz, nicht weil die App wirklich down ist.

Markus konfiguriert die Probes korrekt:

```yaml
    livenessProbe:
    httpGet:
    path: /health/live
    port: 3000
    initialDelaySeconds: 30
    periodSeconds: 10
    failureThreshold: 3  # 3 Fehlschläge hintereinander benötigt
    timeoutSeconds: 5    # 5 Sekunden Timeout
    readinessProbe:
    httpGet:
    path: /health/ready   # Separater Endpunkt der AUCH DB - Check macht
    port: 3000
    initialDelaySeconds: 10
    periodSeconds: 5
    failureThreshold: 2
        ```

Der Liveness Probe prüft jetzt /health/live (nur ob der Prozess läuft) und braucht 3 Fehlschläge. Der Readiness Probe prüft /health/ready (inkl. DB) und entfernt den Pod nur aus dem Load Balancer, wenn er nicht bereit ist.

Lösung: failureThreshold zu niedrig. Neue Health-Check-Konfiguration trennt Liveness und Readiness. Unnötige Pod-Neustarts gestoppt.`,
        englishTranslation: `Kubernetes pods were restarting every 20-30 minutes for no apparent reason, causing intermittent slow and aborted requests. The liveness probe had "failureThreshold: 1" — any single health check failure (including brief DB response delays under load) immediately killed and restarted the pod.

Markus fixed the configuration: failureThreshold increased to 3 (three consecutive failures needed), separate /health/live endpoint (just checks if process runs, no DB dependency) for liveness, and /health/ready with DB check for readiness probe (only removes from load balancer, doesn't kill the pod).

Solution: Overly sensitive health check causing unnecessary restarts. Proper liveness/readiness probe separation with reasonable thresholds.`
},
{
    id: 108,
        title: "DevOps Problem 14: Logging Not Configured",
            category: "devops",
                germanTitle: "DevOps-Problem 14: Logging nicht konfiguriert – Probleme nicht nachvollziehbar",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Logging", english: "logging" },
                                { german: "das Logniveau", english: "log level" },
                                { german: "strukturiert", english: "structured" },
                                { german: "nachvollziehen", english: "to trace / understand" },
                                { german: "zentralisieren", english: "to centralize" }
                            ],
                                germanText: `Benutzer berichten, dass bestimmte Transaktionen manchmal fehlschlagen. Aber das Team kann das Problem nicht reproduzieren oder debuggen – es gibt keine aussagekräftigen Logs.

Markus schaut sich die Anwendungs-Logs an. Er sieht: Die Logs bestehen nur aus generischen Meldungen wie „Request received" und „Response sent." Keine Details. Kein Benutzer-ID. Kein Zeitstempel. Keine Fehlerbeschreibung. Wenn ein Fehler passiert, steht nur: „Error occurred."

Das ist unzureichendes Logging. Ohne gutes Logging kann man Probleme nicht debuggen.

Markus definiert eine Logging-Strategie:

Level-Konzept:
- DEBUG: Sehr detaillierte Entwickler-Infos (nur in Entwicklung aktiviert)
- INFO: Normale Operationen (Benutzer meldet sich an, Bestellung erstellt)
- WARNING: Unerwartetes, aber nicht kritisches Verhalten
- ERROR: Fehler, die behoben werden müssen

Strukturiertes Logging: Logs als JSON-Format mit einheitlichen Feldern:
```json
    {
        "timestamp": "2026-03-03T10:23:45Z",
            "level": "ERROR",
                "requestId": "req-8f3a2b1c",
                    "userId": "user-12345",
                        "action": "payment.process",
                            "error": "Stripe API timeout after 5000ms",
                                "duration": 5001
    }
    ```

Zentrales Log-Management: Markus konfiguriert alle Logs zu einem zentralen System (Elasticsearch + Kibana). So kann man alle Logs durchsuchen und filtern.

Nach der Implementierung kann das Team Fehler sofort nachvollziehen. Der ursprüngliche Transaktionsfehler wird schnell gefunden: Stripe-API-Timeouts unter bestimmten Bedingungen.

Lösung: Strukturiertes JSON-Logging mit definierten Leveln eingeführt. Zentrale Log-Plattform (ELK) konfiguriert. Fehler jetzt innerhalb von Minuten debuggbar.`,
        englishTranslation: `Application logs contained only generic "Request received" / "Response sent" messages — no user IDs, no error details, no timestamps. Intermittent transaction failures were impossible to debug.

Markus implemented a proper logging strategy: defined log levels (DEBUG/INFO/WARNING/ERROR), structured JSON logging with consistent fields (timestamp, requestId, userId, action, error, duration), and centralized log management with Elasticsearch + Kibana for searchability.

After implementation, the original transaction failure was immediately identified: Stripe API timeouts under specific conditions.

Solution: Structured JSON logging with log levels and centralized log management enabled debugging within minutes.`
},
{
    id: 109,
        title: "DevOps Problem 15: Docker Registry Authentication Failed",
            category: "devops",
                germanTitle: "DevOps-Problem 15: Docker-Registry Authentifizierung schlägt fehl",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "die Docker-Registry", english: "Docker registry" },
                                { german: "die Authentifizierung", english: "authentication" },
                                { german: "das Token", english: "token" },
                                { german: "erneuern", english: "to renew" },
                                { german: "automatisch", english: "automatic / automatically" }
                            ],
                                germanText: `Das CI/CD-System kann keine Docker-Images mehr aus der privaten Container-Registry herunterladen. Die Pipeline schlägt fehl bei: „docker pull company-registry.azurecr.io/webapp:latest". Fehler: „Error response from daemon: Head ...: unauthorized: authentication required."

Das bedeutet: Das System hat keine Anmeldedaten für die Registry.

Herr Richter aus dem DevOps-Team ruft Markus an.

Markus untersucht die Konfiguration. Das Kubernetes-Cluster verwendet ein „imagePullSecret" – ein gespeichertes Secret mit den Zugangsdaten für die Container-Registry. Damit können Pods Images herunterladen.

Er prüft das Secret: „kubectl get secret acr-pull-secret -o yaml"

Er sieht das Problem: Das Secret enthält ein Authentifizierungstoken für die Azure Container Registry. Azure-Tokens haben eine begrenzte Laufzeit. Dieses Token ist vor 3 Tagen abgelaufen.

Markus erstellt ein neues, gültiges Token in der Azure-Konsole. Er aktualisiert das Kubernetes Secret mit dem neuen Token:

„kubectl create secret docker-registry acr-pull-secret \
  --docker-server=company-registry.azurecr.io \
  --docker-username=company-registry \
  --docker-password=NEW_TOKEN \
  --docker-email=devops@company.de \
  --save-config \
  --dry-run=client \
  -o yaml | kubectl apply -f -"

Das Secret ist jetzt aktuell. Markus startet den fehlgeschlagenen Pipeline-Job neu. Das Image wird erfolgreich heruntergeladen.

Als langfristige Lösung konfiguriert Markus die automatische Token-Rotation: Ein CronJob im Kubernetes-Cluster erneuert das Registry-Token automatisch alle 30 Tage.

Lösung: Registry-Authentifizierungstoken abgelaufen. Neues Token erstellt und Kubernetes Secret aktualisiert. Automatische monatliche Token-Rotation konfiguriert.`,
                                    englishTranslation: `CI/CD pipeline failed to pull Docker images: "unauthorized: authentication required." The Kubernetes imagePullSecret containing Azure Container Registry authentication tokens had an expired token (3 days past expiry).

Markus created a fresh token via Azure portal and updated the Kubernetes secret with a "kubectl apply" command. The pipeline immediately succeeded. He then configured a Kubernetes CronJob for automatic token rotation every 30 days — eliminating future token expiry issues.

Solution: Expired registry authentication token. New token applied; automatic 30-day rotation prevents recurrence.`
}
];
