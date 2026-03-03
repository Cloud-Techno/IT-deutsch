// ==================== DEVOPS READINGS PART 2 (id 110–124) ====================
export const devopsReadings2 = [
    {
        id: 110,
        title: "DevOps Problem 16: Kubernetes Resource Limits Missing",
        category: "devops",
        germanTitle: "DevOps-Problem 16: Kubernetes Ressourcen-Limits fehlen – Ein Pod blockiert alle",
        difficulty: "B1",
        readTime: "6 min",
        vocabulary: [
            { german: "das Ressourcen-Limit", english: "resource limit" },
            { german: "das Limit", english: "limit" },
            { german: "die Anforderung", english: "request" },
            { german: "blockieren", english: "to block" },
            { german: "konfigurieren", english: "to configure" }
        ],
        germanText: `Ein neuer Microservice wurde im Kubernetes-Cluster deployed. Kurz danach werden andere Dienste langsam oder nicht mehr erreichbar. Es scheint keinen direkten Zusammenhang zu geben – aber das Timing passt.

Markus schaut auf die Cluster-Ressourcen. Er sieht das Problem sofort: Ein einziger Pod – der neue Reporting-Service – verbraucht 14 von 16 verfügbaren CPU-Kernen des gesamten Clusters. Das lässt nur 2 Kerne für alle anderen Dienste übrig.

Markus schaut auf die Deployment-Konfiguration des Reporting-Service. Er sieht: Keine Ressourcen-Limits konfiguriert!

In Kubernetes kann ein Pod ohne Limits so viele Ressourcen verwenden, wie der Node (der physische Server) hat. Das ist gefährlich. Der Reporting-Service führt intensive Berechnungen aus, und ohne Limit nimmt er sich alle verfügbaren CPU-Ressourcen.

Markus fügt sofort Ressourcen-Limits hinzu:

```yaml
resources:
            requests:
        cpu: "500m"      # 0.5 CPU- Kern(garantiert)
    memory: "512Mi"  # 512 MB RAM(garantiert)
  limits:
    cpu: "2"         # Maximal 2 CPU - Kerne
    memory: "1Gi"    # Maximal 1 GB RAM
        ```

Requests: Das ist das Minimum, das der Pod garantiert bekommt.
Limits: Das ist das Maximum, das der Pod nutzen darf.

Er wendet die Konfiguration an. Der Reporting-Service wird jetzt auf 2 CPU-Kerne begrenzt. Die anderen Dienste bekommen sofort ihre Ressourcen zurück und laufen wieder normal.

Als Prävention konfiguriert Markus LimitRange-Objekte im Cluster. Diese definieren Standard-Limits für alle Pods, die keine expliziten Limits haben:

```yaml
apiVersion: v1
kind: LimitRange
metadata:
    name: default -limits
spec:
    limits:
    - default:
    cpu: "500m"
      memory: "256Mi"
    type: Container
        ```

Lösung: Fehlende Ressourcen-Limits erlaubten einem Pod, 14/16 CPU-Kerne zu nutzen. Limits konfiguriert. LimitRange als Standard für alle Pods eingerichtet.`,
    englishTranslation: `A new Reporting Service pod with no resource limits was consuming 14 of 16 available cluster CPU cores, leaving only 2 for all other services. Without limits, a pod can use all available node resources.

Markus added resource requests (guaranteed minimum) and limits (maximum allowed): 0.5 CPU cores guaranteed, 2 CPU cores maximum; 512 MB RAM guaranteed, 1 GB maximum. Other services immediately recovered. He also configured cluster-wide LimitRange objects as default limits for all pods without explicit limits.

Solution: Resource limits added to the runaway pod; cluster-wide defaults prevent future unbounded resource consumption.`
    },
{
    id: 111,
        title: "DevOps Problem 17: Helm Chart Upgrade Failed",
            category: "devops",
                germanTitle: "DevOps-Problem 17: Helm-Chart-Upgrade fehlgeschlagen – Rollback nötig",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Helm Chart", english: "Helm chart (Kubernetes package)" },
                                { german: "das Upgrade", english: "upgrade" },
                                { german: "das Rollback", english: "rollback" },
                                { german: "die values.yaml", english: "values.yaml (Helm configuration file)" },
                                { german: "fehlschlagen", english: "to fail" }
                            ],
                                germanText: `Das Team macht ein Helm-Upgrade des Datenbank-Clusters. Helm ist ein Paket-Manager für Kubernetes. Der Befehl: „helm upgrade postgresql bitnami/postgresql --values values.yaml"

Während des Upgrades erscheinen Fehlermeldungen. Das Upgrade schlägt fehl und die Datenbank ist danach im Teilbetrieb – manche Replikas laufen, manche nicht.

Markus wird gerufen. Er prüft den Zustand des Clusters: „helm status postgresql". Der Status: Upgrade fehlgeschlagen, Status FAILED.

Er schaut auf die values.yaml, die für das Upgrade verwendet wurde. Er findet das Problem: In der neuen Chart-Version wurde der Parameter-Name geändert. In der alten Version hieß er „postgresqlPassword". In der neuen Version heißt er „auth.postgresqlPassword". Der alte Parametername wird ignoriert – das Passwort wurde nicht übertragen.

Markus entscheidet: Sofort Rollback auf die funktionierende Version.

Er führt aus: „helm rollback postgresql 1"

Das rollt den PostgreSQL-Cluster auf die letzte bekannte gute Version zurück. Der Rollback dauert 2 Minuten. Danach läuft die Datenbank wieder vollständig.

Dann macht Markus das Upgrade richtig:
1. Er liest die Release Notes der neuen Chart-Version sorgfältig
2. Er findet alle geänderten Parameter-Namen
3. Er aktualisiert die values.yaml mit den neuen Namen
4. Er macht das Upgrade zuerst in einer Testumgebung
5. Erst nach erfolgreichem Test in der Produktion

Mit der korrekten values.yaml läuft das Upgrade in der Produktion reibungslos.

Lösung: Geänderter Parameter-Name in neuer Chart-Version. Rollback auf funktionierende Version. Upgrade nach Lesen der Release Notes und Korrektur der values.yaml erfolgreich.`,
                                    englishTranslation: `A Helm upgrade of the PostgreSQL cluster failed — parameter names changed in the new chart version (postgresqlPassword → auth.postgresqlPassword), so the old values.yaml was silently ignoring the password, leaving the database cluster partially broken.

Markus immediately ran: "helm rollback postgresql 1" — restoring the working version within 2 minutes. For the actual upgrade: he read the release notes carefully, identified all changed parameter names, updated values.yaml, tested in a staging environment, then performed the production upgrade successfully.

Solution: Rollback from failed upgrade; correct procedure: read release notes before upgrading Helm charts.`
},
{
    id: 112,
        title: "DevOps Problem 18: GitOps Sync Conflict",
            category: "devops",
                germanTitle: "DevOps-Problem 18: GitOps-Sync-Konflikt – Manuelle Änderung überschrieben",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "GitOps", english: "GitOps" },
                                { german: "der Sync", english: "sync (synchronization)" },
                                { german: "überschreiben", english: "to overwrite" },
                                { german: "die Drift", english: "drift (configuration drift)" },
                                { german: "das Repository", english: "repository" }
                            ],
                                germanText: `Das Team verwendet ArgoCD für GitOps. GitOps bedeutet: Der gewünschte Zustand des Kubernetes-Clusters ist in einem Git-Repository definiert. ArgoCD synchronisiert den Cluster automatisch mit dem Repository.

Frau Stein hat während eines Incidents direkt in Kubernetes eine manuelle Änderung gemacht: „kubectl patch deployment webapp --patch {'spec': {'replicas': 5}}". Sie hat die Replikas von 3 auf 5 erhöht, um mehr Kapazität zu haben.

Aber 5 Minuten später sendet ArgoCD eine Benachrichtigung: „Sync completed. State: Synced." Und die Replikas sind wieder auf 3. ArgoCD hat die manuelle Änderung überschrieben.

Frau Stein ist frustriert: „Ich habe 5 Replikas eingestellt und ArgoCD hat es rückgängig gemacht!"

Markus erklärt: „Das ist das korrekte Verhalten von GitOps. Das Git-Repository sagt: 3 Replikas. ArgoCD macht: 3 Replikas. Wenn du 5 willst, musst du es im Repository ändern. Manuelle Kubernetes-Änderungen werden von ArgoCD immer überschrieben."

Das ist das Kernprinzip von GitOps: Git ist die einzige Wahrheitsquelle. Manuelle Änderungen direkt am Cluster sind Configuration Drift und werden automatisch korrigiert.

Markus erklärt den richtigen Weg bei einem Incident:
1. Ändere die Replika-Anzahl in der deployment.yaml im Git-Repository
2. Pushe den Commit
3. ArgoCD synchronisiert automatisch und setzt 5 Replikas

Er zeigt auch, wie man bei Incidents schnell handeln kann: Ein spezieller „hotfix"-Branch erlaubt schnelle Commits, die sofort in ArgoCD synchronisiert werden.

Lösung: Manuelle kubectl-Änderung von ArgoCD überschrieben (korrektes Verhalten). Team über GitOps-Prinzip aufgeklärt. Hotfix-Workflow eingerichtet.`,
                                    englishTranslation: `The team uses ArgoCD for GitOps (Git repository defines the desired cluster state; ArgoCD continuously syncs). A developer manually scaled replicas from 3 to 5 via kubectl during an incident. ArgoCD synced 5 minutes later and reverted to 3 (Git says 3 replicas, so cluster must have 3).

This is correct GitOps behavior — Git is the single source of truth; manual cluster changes (configuration drift) are automatically corrected. The right approach: change the replica count in the Git repository, push, ArgoCD applies it automatically.

Markus established a hotfix branch workflow for rapid incident response that still goes through Git.

Solution: Educating team on GitOps principles; hotfix workflow for rapid but proper incident changes.`
},
{
    id: 113,
        title: "DevOps Problem 19: Load Test Reveals Performance Issue",
            category: "devops",
                germanTitle: "DevOps-Problem 19: Last-Test zeigt Performance-Problem vor Produktionsrelease",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Last-Test", english: "load test" },
                                { german: "die Performance", english: "performance" },
                                { german: "der Engpass", english: "bottleneck" },
                                { german: "die Antwortzeit", english: "response time" },
                                { german: "parallel", english: "parallel / concurrent" }
                            ],
                                germanText: `Vor dem Launch eines neuen Features führt das Team einen Last-Test durch. Das Tool ist k6, das gleichzeitige Benutzer simuliert. Der Test simuliert 500 gleichzeitige Benutzer.

Nach 2 Minuten sind die Ergebnisse alarmierend: Die durchschnittliche Antwortzeit liegt bei 8,3 Sekunden. 23% aller Anfragen schlagen mit einem Timeout-Fehler fehl.

Markus analysiert die Ergebnisse. Er schaut auf die System-Metriken während des Tests.

Die Datenbankverbindungen: 100% ausgelastet. In jedem Moment warten viele Anfragen auf eine freie Datenbankverbindung.

Markus untersucht das Problem tiefer. Er aktiviert das langsame Abfragen-Logging der Datenbank. Er findet eine kritische Abfrage, die bei hoher Last 4 Sekunden dauert. Bei 500 gleichzeitigen Benutzern wird diese Abfrage Hunderte Male gleichzeitig ausgeführt – und blockiert den Verbindungs-Pool komplett.

Markus analysiert die Abfrage. Sie liest eine große Datenmenge aus 4 verknüpften Tabellen ohne Index auf die Join-Spalten.

Er optimiert:
1. Fehlende Indizes auf den Join-Spalten hinzugefügt
2. Die Abfrage mit einem 5-Minuten-Cache versehen (die Daten ändern sich selten)
3. Nicht benötigte Spalten aus dem SELECT entfernt

Nach der Optimierung führt er den Last-Test erneut durch. 500 gleichzeitige Benutzer. Antwortzeit: 0,8 Sekunden. Fehlerrate: 0,1%.

Der Launch wird freigegeben.

„Last-Tests vor jedem großen Feature-Launch sind unverzichtbar", sagt Markus. „Er hat uns heute einen Produktionsfehler erspart."

Lösung: Last-Test identifizierte langsame Datenbankabfrage als Engpass. Indizes hinzugefügt, Caching eingeführt. Antwortzeit von 8,3 Sekunden auf 0,8 Sekunden verbessert.`,
                                    englishTranslation: `A pre-launch load test with k6 (500 concurrent users) revealed 8.3-second average response times and 23% timeout errors. Database connections were 100% saturated — all connections waiting for a single slow query that took 4 seconds under high load, blocking the entire connection pool.

Markus optimized the query: added missing indexes on join columns, added 5-minute caching (data rarely changes), and removed unneeded SELECT columns. Re-test with 500 users: 0.8-second response time, 0.1% error rate. Launch approved.

Solution: Load testing caught a critical performance bottleneck before production. Query optimization + caching reduced response time by 90%.`
},
{
    id: 114,
        title: "DevOps Problem 20: Canary Deployment Goes Wrong",
            category: "devops",
                germanTitle: "DevOps-Problem 20: Canary-Deployment geht schief – Neue Version fehlerhaft",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Canary-Deployment", english: "canary deployment" },
                                { german: "der Prozentsatz", english: "percentage" },
                                { german: "überwachen", english: "to monitor" },
                                { german: "zurückrollen", english: "to roll back" },
                                { german: "die Fehlerrate", english: "error rate" }
                            ],
                                germanText: `Das Team führt ein Canary-Deployment durch. Canary-Deployment ist eine Technik, bei der eine neue Version zunächst nur an einen kleinen Prozentsatz der Benutzer ausgeliefert wird. So kann man das Verhalten in der Produktion beobachten, bevor alle Benutzer die neue Version bekommen.

Das Setup: 5% der Benutzer bekommen Version 2.1, 95% bleiben auf Version 2.0.

Nach 15 Minuten schaut Markus auf das Monitoring. Er sieht: Die Fehlerrate der neuen Version 2.1 beträgt 18%. Die alte Version 2.0 hat eine Fehlerrate von 0,1%.

Das Canary hat das Problem aufgedeckt: Die neue Version hat einen Fehler, der nur in der Produktion sichtbar ist (zum Beispiel mit echten Daten, die auf Staging nicht existieren).

Markus handelt sofort: Er setzt den Canary-Traffic auf 0% zurück. Alle Benutzer gehen wieder auf Version 2.0. Die Fehlerrate sinkt sofort auf 0,1%.

Nur 5% der Benutzer (und für 15 Minuten) haben den Fehler gesehen, nicht alle. Das ist der Vorteil des Canary-Deployments.

Markus analysiert die Fehler der neuen Version. Er sieht: Ein neues Feature versucht, auf ein Feld zuzugreifen, das in der Produktionsdatenbank nicht existiert (es wurde in der Staging-Datenbank hinzugefügt, aber das Datenbankmigrationsscript wurde nicht korrekt für die Produktion deployed).

Das Entwicklungsteam behebt den Fehler und das Migrationsproblem. Nach einem neuen Canary-Test (ebenfalls 5%, 30 Minuten, Fehlerrate 0,1%) wird die neue Version auf 100% ausgerollt.

Lösung: Canary-Deployment erkannte Fehler bei 5% Traffic. Rollback auf v2.0. Bugfix und Datenbankmigration korrigiert. Zweiter Canary-Test erfolgreich.`,
                                    englishTranslation: `Canary deployment (5% on v2.1, 95% on v2.0) revealed an 18% error rate on the new version within 15 minutes — a bug only visible with real production data. Only 5% of users were affected.

Markus immediately reduced canary traffic to 0%, returning all users to v2.0 (error rate dropped to 0.1%). Investigation revealed the new feature accessed a database field that existed in staging but wasn't migrated to production correctly.

After fixing the bug and migration, a second canary test at 5% ran for 30 minutes with 0.1% error rate — new version then rolled to 100%.

Solution: Canary deployment caught a critical bug with minimal user impact. Canary's value: fail small, fix, then scale.`
},
{
    id: 115,
        title: "DevOps Problem 21: Artifact Registry Full",
            category: "devops",
                germanTitle: "DevOps-Problem 21: Artifact-Registry voll – Build-Artefakte nicht speicherbar",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Artefakt", english: "artifact (build output)" },
                                { german: "die Registry", english: "registry / repository" },
                                { german: "bereinigen", english: "to clean up" },
                                { german: "die Aufbewahrungsrichtlinie", english: "retention policy" },
                                { german: "automatisch", english: "automatic" }
                            ],
                                germanText: `Das CI/CD-System schlägt fehl beim Speichern neuer Build-Artefakte. Der Fehler: „Artifact upload failed: storage quota exceeded. Used: 100 GB / 100 GB."

Die Artifact-Registry (ein Nexus-Server) ist voll. Neue Build-Ergebnisse – JAR-Dateien, Docker-Images, NPM-Pakete – können nicht mehr gespeichert werden. Das blockiert alle Releases.

Markus öffnet die Nexus-Verwaltungsoberfläche. Er analyzed den Speicher nach Inhalt:
- 45 GB: Maven JAR-Dateien (Build-Ergebnisse von Java-Projekten)
- 32 GB: Docker-Images
- 15 GB: NPM-Pakete
- 8 GB: Sonstige

Er schaut genauer auf die Maven-Dateien. Es gibt Build-Artefakte von über 800 verschiedenen Versionen, von denen viele aus über einem Jahr stammen. Die allermeisten werden nie mehr benötigt.

Markus definiert sinnvolle Aufbewahrungsrichtlinien:

Für SNAPSHOT-Builds (tägliche Entwicklungsversionen):
- Behalte nur die letzten 5 Builds pro Projekt

Für RELEASE-Builds (offizielle Versionen):
- Behalte alle Versionen der letzten 12 Monate
- Danach: Nur Major-Releases behalten

Er konfiguriert diese Richtlinien in Nexus. Dann führt er die Bereinigung manuell aus: 67 GB werden freigegeben.

Der Speicher zeigt jetzt: 33 GB / 100 GB. Die CI/CD-Pipeline kann wieder Artefakte speichern.

Er konfiguriert die Aufbewahrungsrichtlinien als täglichen Job. So wird die Registry in Zukunft nie wieder voll.

Lösung: Keine Aufbewahrungsrichtlinie füllte Artifact-Registry auf 100 GB. Bereinigung freie 67 GB. Automatische tägliche Aufbewahrungsrichtlinie konfiguriert.`,
                                    englishTranslation: `CI/CD artifact uploads failed: "storage quota exceeded: 100 GB / 100 GB." The Nexus artifact registry stored 800+ Maven versions (many over a year old), plus Docker images and npm packages with no cleanup.

Markus defined retention policies: SNAPSHOT builds (daily dev builds) — keep last 5 per project; RELEASE builds — keep all versions for 12 months, then only major releases. Running the cleanup freed 67 GB (usage to 33 GB / 100 GB). Policies configured as daily automated jobs.

Solution: Retention policies freed 67 GB and prevent future registry fill-up.`
},
{
    id: 116,
        title: "DevOps Problem 22: No Tests Exist for Legacy Code",
            category: "devops",
                germanTitle: "DevOps-Problem 22: Keine Tests für Legacy-Code – Änderungen sind riskant",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Legacy-Code", english: "legacy code" },
                                { german: "der Test", english: "test" },
                                { german: "die Testabdeckung", english: "test coverage" },
                                { german: "automatisiert", english: "automated" },
                                { german: "das Refactoring", english: "refactoring" }
                            ],
                                germanText: `Das Team soll einen wichtigen Legacy-Code-Modul erweitern. Das Modul verarbeitet Zahlungen und ist seit 5 Jahren in Betrieb. Problem: Es gibt keine einzige automatisierte Test. Jede Änderung ist riskant – man kann nie sicher sein, ob man etwas kaputt gemacht hat.

Das Entwicklungsteam hat in der Vergangenheit bereits Fehler bei Änderungen gemacht, die wichtige Berechnungen kaputt gemacht haben.

Markus setzt sich mit dem Team zusammen. Er erklärt: „Bevor wir neue Features hinzufügen, müssen wir zuerst Tests schreiben. Das nennt man 'Characterization Tests' oder 'Golden Master Tests'. Wir dokumentieren das aktuelle Verhalten, auch wenn wir es nicht vollständig verstehen."

Der Prozess:
1. Das Team führt die Zahlung-Funktion mit vielen verschiedenen Inputs aus und speichert die Outputs.
2. Diese Input-Output-Paare werden zu Tests: „Wenn ich X eingebe, erwarte ich Y."
3. Jetzt kann man sicher refactoren: Wenn ein Test fehlschlägt, hat man etwas kaputt gemacht.

Das Team schreibt in einer Woche 87 automatisierte Tests für das Zahlungsmodul. Die Testabdeckung steigt von 0% auf 73%.

Dann fügen sie das neue Feature hinzu. Ein Test zeigt einen Fehler an, als sie einen Randfall vergessen hatten. Der Test hat einen potenziellen Produktionsfehler verhindert!

Markus richtet auch ein Minimum-Code-Coverage-Limit in der CI/CD-Pipeline ein: Neuer Code muss mindestens 80% Testabdeckung haben, sonst schlägt der Build fehl.

Lösung: 87 Characterization-Tests für Legacy-Zahlungsmodul geschrieben (0% → 73% Coverage). Tests erkannten Fehler beim Feature-Hinzufügen. Minimum-Coverage-Requirement in Pipeline eingeführt.`,
                                    englishTranslation: `A critical 5-year-old payment module had zero tests. Every change was risky — the team had previously broken calculations without knowing. Rather than adding features immediately, Markus guided writing "Characterization Tests": run existing functions with many inputs, capture outputs, and use them as test cases documenting current behavior.

The team wrote 87 automated tests in one week (0% → 73% coverage). When adding the new feature, a test immediately caught a missed edge case — preventing a production bug. Markus also added an 80% minimum test coverage requirement to CI/CD for new code.

Solution: Characterization testing strategy for legacy code; 73% coverage achieved before modifications began.`
},
{
    id: 117,
        title: "DevOps Problem 23: Infrastructure as Code Drift",
            category: "devops",
                germanTitle: "DevOps-Problem 23: Infrastructure-as-Code-Drift – Cloud und Code unterschiedlich",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "die Drift", english: "configuration drift" },
                                { german: "Terraform", english: "Terraform (IaC tool)" },
                                { german: "der Zustand", english: "state" },
                                { german: "importieren", english: "to import" },
                                { german: "anwenden", english: "to apply" }
                            ],
                                germanText: `Das Team verwendet Terraform für Infrastructure as Code. Mit Terraform wird die gesamte Cloud-Infrastruktur als Code definiert. Die Realität soll immer mit dem Code übereinstimmen.

Aber beim Ausführen von „terraform plan" sieht Markus alarmierende Ausgaben: 12 Ressourcen sollen gelöscht werden, 5 sollen geändert werden. Aber niemand hat Code-Änderungen gemacht, die das erklären würden!

Was ist passiert? In den letzten Wochen hat jemand direkte manuelle Änderungen in der Cloud-Konsole vorgenommen, ohne die Terraform-Konfiguration zu aktualisieren. Das ist Configuration Drift – die Realität weicht vom definierten Zustand (Code) ab.

Terraform sieht die Abweichungen und will die Cloud-Umgebung auf den Code-Zustand zurückbringen. Die 12 Löschungen wären gefährlich!

Markus hält sofort an. Er führt keinen Apply aus.

Er analysiert jede Abweichung:
- 3 manuell hinzugefügte Security Group Regeln (für einen Incident)
- 2 verkleinerte EC2-Instanzen (für Kostenoptimierung, vergessen zu dokumentieren)
- 1 neuer S3-Bucket (für Experiment, nicht mehr gebraucht)
- Der Rest: kleine Konfigurationsänderungen

Markus geht Ressource für Ressource durch:
- Nötige Änderungen: Er importiert sie in Terraform (terraform import) und aktualisiert den Code
- Unnötige Änderungen (Experiment-Bucket): Er löscht sie manuell, dann stimmen Code und Realität wieder überein

Nach der Arbeit: Terraform Plan zeigt „No changes." Cloud und Code sind identisch.

Als Prävention einführt er: Terraform-Changes sind nur noch über die CI/CD-Pipeline erlaubt, nicht direkt über die Konsole.

Lösung: Configuration Drift analysiert und bereinigt. Manuelle Änderungen in Terraform importiert. Direkte Konsolen-Änderungen durch Pipeline-Pflicht verhindert.`,
                                    englishTranslation: `"terraform plan" showed 12 resources to delete and 5 to modify — despite no code changes. The cause: team members had been making direct manual cloud console changes without updating Terraform code over several weeks (configuration drift).

Terraform planned to revert the cloud to match the code, but the deletions would be dangerous. Markus analyzed each deviation individually: necessary changes (security group rules, EC2 resizing) were imported into Terraform state and added to code; unnecessary changes (experiment S3 bucket) were deleted manually. Result: "No changes" from Terraform — cloud and code identical.

Prevention: Terraform changes now only allowed through CI/CD pipeline, not direct console.

Solution: Drift analyzed, resolved, and prevented with pipeline-only infrastructure changes.`
},
{
    id: 118,
        title: "DevOps Problem 24: Blue-Green Deployment Switch Failed",
            category: "devops",
                germanTitle: "DevOps-Problem 24: Blue-Green-Deployment Switching-Fehler",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Blue-Green-Deployment", english: "blue-green deployment" },
                                { german: "umschalten", english: "to switch" },
                                { german: "der Traffic", english: "traffic (web)" },
                                { german: "die Umgebung", english: "environment" },
                                { german: "testen", english: "to test" }
                            ],
                                germanText: `Das Team verwendet Blue-Green-Deployments. Das Konzept: Zwei identische Produktionsumgebungen (Blue und Green). Gerade ist Blue aktiv – alle Benutzer nutzen Blue. Green ist die neue Version.

Das Team testet die neue Version auf Green – alles OK. Sie wechseln den Traffic-Switch: Von Blue auf Green. Alle Benutzer sollen jetzt auf Green gehen.

Aber nach dem Switch beschweren sich Benutzer: Die Website ist nicht mehr zugänglich. Hälfte der Benutzer kann sich anmelden, die andere nicht.

Markus schaut sofort auf das Problem. Er sieht: 50% der Anfragen gehen noch auf Blue, 50% auf Green. Der Switch ist nicht vollständig.

Er prüft den Load Balancer. Das Problem: Der Team hat den Traffic-Switch im Load Balancer auf 50/50 für Blue/Green gesetzt, nicht auf 0/100. Das war ein manuelles Tippfehler.

Aber warum können manche Benutzer sich nicht anmelden? Die zwei Umgebungen haben unterschiedliche Session-Speicher. Wenn ein Benutzer sich auf Blue anmeldet (Session in Blue gespeichert), aber eine Anfrage an Green geht, kennt Green die Session nicht. Anmeldung schlägt fehl.

Markus löst sofort den Traffic-Split: 100% auf Green. Alle Benutzer gehen auf Green. Das Anmeldeproblem mit gespaltenen Sessions löst sich automatisch (Sessions auf Green werden neu erstellt).

Als strukturelle Verbesserung: Sessions werden in einem separaten Redis-Cluster gespeichert, der von beiden Umgebungen geteilt wird. So ist das Session-Problem in Zukunft kein Problem mehr, auch wenn der Traffic kurz gespalten ist.

Lösung: 50/50 statt 0/100 Traffic-Split durch Tippfehler. Vollständiger Switch auf Green. Shared Redis Session Store für künftige Deployments implementiert.`,
                                    englishTranslation: `Blue-Green deployment switch failed: instead of 100% Green, the load balancer was accidentally configured to 50/50 (Blue/Green). Half the requests went to each environment. Sessions stored in Blue weren't recognized by Green, causing login failures for users switching between environments.

Markus corrected the traffic split to 100% Green immediately, resolving the session problem. For future deployments, sessions were moved to a shared Redis cluster (accessible by both environments), eliminating session-split issues even during traffic transitions.

Solution: Traffic split set to 100%; shared session storage prevents environment-specific session issues.`
},
{
    id: 119,
        title: "DevOps Problem 25: Service Mesh Misconfigured",
            category: "devops",
                germanTitle: "DevOps-Problem 25: Service-Mesh falsch konfiguriert – Microservices kommunizieren nicht",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Service-Mesh", english: "service mesh" },
                                { german: "die mTLS-Verschlüsselung", english: "mTLS encryption" },
                                { german: "die Richtlinie", english: "policy" },
                                { german: "ablehnen", english: "to reject" },
                                { german: "debuggen", english: "to debug" }
                            ],
                                germanText: `Das Unternehmen hat Istio als Service-Mesh in Kubernetes eingeführt. Ein Service-Mesh verwaltet und sichert die Kommunikation zwischen Microservices.

Nach der Einführung von Istio funktioniert die Kommunikation zwischen manchen Microservices nicht mehr. Service A kann Service B nicht mehr erreichen. Der Fehler: „RBAC: access denied" in den Logs.

Markus untersucht die Istio-Konfiguration. Istio hat eine Policy namens „PeerAuthentication" in den STRICT-Modus gesetzt. Das bedeutet: Alle Verbindungen zwischen Pods müssen mTLS (mutual TLS) verwenden – beide Seiten müssen sich gegenseitig authentifizieren.

Aber der ältere Service B verwendet noch kein Istio-Sidecar. Ohne Sidecar kann er kein mTLS sprechen. Deshalb lehnt die Istio-Policy alle Verbindungen zu Service B ab.

Markus hat zwei Lösungsoptionen:

Option 1 – Istio-Sidecar zu Service B hinzufügen: Er fügt das Label „istio-injection: enabled" zum Namespace von Service B hinzu. Istio injiziert automatisch einen Sidecar-Proxy. Service B kann jetzt mTLS.

Option 2 – PeerAuthentication für Service B auf PERMISSIVE setzen: Service B akzeptiert sowohl mTLS als auch unverschlüsselte Verbindungen. Das ist eine Übergangslösung.

Markus wählt Option 1 (langfristig sicherer). Er fügt das Istio-Label zum Namespace hinzu und startet die Pods neu. Istio injiziert die Sidecars automatisch.

Nach dem Neustart kommunizieren alle Microservices erfolgreich miteinander.

Lösung: Service B fehlte Istio-Sidecar für mTLS. Sidecar-Injektion hinzugefügt. Alle Microservices kommunizieren über mTLS.`,
                                    englishTranslation: `After introducing Istio service mesh, some microservices stopped communicating — "RBAC: access denied" in logs. Istio's PeerAuthentication was set to STRICT mode (all inter-pod connections must use mTLS), but Service B was an older service without an Istio sidecar, so it couldn't speak mTLS and all connections were rejected.

Markus added the "istio-injection: enabled" label to Service B's namespace. Istio automatically injected the sidecar proxy on pod restart, enabling mTLS. All microservices then communicated successfully.

Solution: Missing Istio sidecar prevented mTLS communication. Automatic sidecar injection added; full mTLS communication established.`
},
{
    id: 120,
        title: "DevOps Problem 26: Feature Flag Not Activated",
            category: "devops",
                germanTitle: "DevOps-Problem 26: Feature-Flag vergessen zu aktivieren",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Feature-Flag", english: "feature flag / feature toggle" },
                                { german: "aktivieren", english: "to activate / enable" },
                                { german: "deaktiviert", english: "deactivated / disabled" },
                                { german: "das Release", english: "release" },
                                { german: "schrittweise", english: "gradually / step by step" }
                            ],
                                germanText: `Das Team hat ein neues Feature entwickelt und in die Produktion deployed. Das Feature steht hinter einem Feature-Flag – einem konfigurierbaren Schalter, der das Feature an- oder ausschalten kann. Die Idee: Code kann deployed werden, ohne das Feature sofort zu aktivieren.

Aber nach dem Deployment meldet das Marketing-Team: „Wir sehen das neue Feature nirgends. Kunden fragen danach – wir haben es schon auf sozialen Medien angekündigt!"

Markus untersucht das Problem. Er öffnet das Feature-Flag-Management-System. Er sieht sofort: Das Feature-Flag „new-dashboard" ist auf FALSE gesetzt. Deaktiviert. Jemand hat vergessen, es nach dem Deployment zu aktivieren.

Er aktiviert das Feature-Flag auf TRUE. Sofort können alle Benutzer das neue Dashboard sehen.

Nachher analysiert Markus, wie das passieren konnte. Die Release-Checkliste enthielt den Punkt „Feature-Flag aktivieren" nicht. Außerdem gab es keine Überprüfung nach dem Deployment.

Markus verbessert den Release-Prozess:
1. Checkliste ergänzt: „Feature-Flags prüfen und aktivieren (falls bereit)"
2. Automatisierung: Die CI/CD-Pipeline sendet nach jedem Deployment eine Übersicht aller Feature-Flags und ihren Status. Das Team sieht sofort, welche aktiviert und welche nicht sind.
3. Alerts: Wenn ein Feature-Flag seit mehr als 24 Stunden deployed aber nicht aktiviert ist, wird eine Benachrichtigung gesendet.

„Feature-Flags sind mächtig", sagt Markus. „Aber man muss sie aktiv verwalten. Sie sollten nicht dauerhaft im Code bleiben – nach dem vollständigen Release eines Features sollte das Flag entfernt werden."

Lösung: Feature-Flag vergessen zu aktivieren. Sofort aktiviert. Release-Checkliste und automatische Post-Deployment-Flag-Übersicht eingeführt.`,
                                    englishTranslation: `A deployed new feature was invisible to everyone — the feature flag "new-dashboard" was set to FALSE. A forgotten activation after deployment. Marketing had already announced the feature publicly.

Markus activated the flag immediately. He then improved the release process: added "Verify and activate feature flags" to the release checklist, automated post-deployment flag status summaries, and configured alerts for flags deployed but inactive for 24+ hours.

"Feature flags are powerful, but need active management. After full release, flags should be removed from code," Markus noted.

Solution: Immediate flag activation; improved process with checklist + automated post-deployment flag summaries.`
},
{
    id: 121,
        title: "DevOps Problem 27: On-Call Alert at Night",
            category: "devops",
                germanTitle: "DevOps-Problem 27: On-Call-Alarm um 3 Uhr Nachts – P1 Incident",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der On-Call-Dienst", english: "on-call duty" },
                                { german: "der Incident", english: "incident" },
                                { german: "eskalieren", english: "to escalate" },
                                { german: "die Ursache", english: "root cause" },
                                { german: "das Postmortem", english: "post-mortem" }
                            ],
                                germanText: `Es ist 3:12 Uhr nachts. Markus' Telefon klingelt laut. Das PagerDuty On-Call-System weckt ihn: „P1 INCIDENT: Produktions-Website vollständig nicht erreichbar. 100% Fehlerrate. Seit 8 Minuten."

Markus steht sofort auf und öffnet den Laptop.

Er öffnet das Monitoring-Dashboard. Die Website ist tatsächlich vollständig ausgefallen. Alle HTTP-Anfragen liefern 503-Fehler zurück.

Er prüft systematisch:
Schritt 1 – Load Balancer: funktioniert ✓
Schritt 2 – Kubernetes Pods: alle Pods im Status CrashLoopBackOff ✗

Er liest die Pod-Logs: „FATAL: Cannot connect to database. Connection refused."

Die Datenbank ist nicht erreichbar. Er prüft die Datenbank. Sie läuft – aber die Verbindung schlägt fehl.

Er schaut auf die Netzwerkrichtlinien. Er sieht: Eine automatisch geplante Konfigurationsänderung um 3:00 Uhr hat die Database Security Group modifiziert. Ein falsches Skript hat die eingehende Regel für Port 5432 gelöscht, die die Anwendungspods für die Datenbankverbindung brauchen.

Markus fügt die Firewall-Regel manuell wieder hinzu. In 90 Sekunden kommen alle Pods wieder hoch.

Nach 22 Minuten ist der Incident gelöst.

Am nächsten Tag schreibt Markus ein Postmortem: Root Cause, Timeline, Was hat gut/schlecht funktioniert, Was wird geändert. Die Lösung für die Zukunft: Automatisierte Konfigurationsänderungen in der Nacht werden abgeschafft. Alle Änderungen nur während der Geschäftszeiten.

Lösung: Automatisches Nacht-Skript löschte Database-Firewall-Regel. Regel wiederhergestellt in 22 Minuten. Automatische Nacht-Änderungen abgeschafft.`,
                                    englishTranslation: `3:12 AM on-call alert: production website 100% down. Pods in CrashLoopBackOff — "FATAL: Cannot connect to database. Connection refused." A scheduled 3 AM configuration change had accidentally deleted the inbound Security Group rule allowing application pods to connect to the database on port 5432.

Markus manually restored the firewall rule — all pods came back within 90 seconds. Total incident duration: 22 minutes. Next day: post-mortem written with root cause, timeline, and improvements. Key change: automated configuration changes during night hours abolished; all changes only during business hours.

Solution: Automated night script deleted critical firewall rule. Rule restored; night-time automated changes prohibited.`
},
{
    id: 122,
        title: "DevOps Problem 28: Release Without Rollback Plan",
            category: "devops",
                germanTitle: "DevOps-Problem 28: Release ohne Rollback-Plan – Probleme können nicht schnell behoben werden",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Rollback-Plan", english: "rollback plan" },
                                { german: "das Release", english: "release" },
                                { german: "rückgängig machen", english: "to undo / reverse" },
                                { german: "die Strategie", english: "strategy" },
                                { german: "dokumentieren", english: "to document" }
                            ],
                                germanText: `Das Team deployed heute eine große neue Version mit einer Datenbankmigrierung und mehreren neuen Features. Nach dem Deployment gibt es Probleme: Ein wichtiges Feature funktioniert nicht korrekt. Benutzer können ihre Daten nicht exportieren.

Das Team fragt: „Können wir ein Rollback machen?"

Markus schaut in die Dokumentation des Deployments. Es gibt keinen Rollback-Plan. Die Datenbankmigrierung hat neue Tabellen hinzugefügt und einige Spalten umbenannt. Die alte Anwendungsversion würde mit dem neuen Datenbankschema nicht funktionieren. Ein Rollback ist sehr kompliziert.

Markus erklärt: „Wir haben uns selbst in eine Ecke gedrängt. Deployments ohne Rollback-Plan sind riskant. Jetzt müssen wir das Problem vorwärts lösen – rückwärts ist wegen der Datenbankmigrierung sehr schwierig."

Das Entwicklungsteam debuggt und findet den Fehler schnell. Ein Fix wird deployed – nach 45 Minuten ist der Export-Fehler behoben.

Aber die 45 Minuten mit einem kaputten Feature in der Produktion sind vermeidbar gewesen.

Markus erstellt für das Team eine Release-Richtlinie:

Jedes Release-Dokument muss enthalten:
1. Rollback-Prozess: Wie rollt man in weniger als 5 Minuten zurück?
2. Rollback-Testpunkt: Ist ein Rollback nach diesem Schritt noch möglich? (Datenbankmigrationen oft nicht)
3. Smoke Tests: Welche Checks werden direkt nach dem Deployment gemacht?
4. Supportbereitschaft: Wer ist im Bereitschaftsdienst?

„Ein guter Deploymentplan löst Probleme, bevor er gemacht wird", sagt Markus.

Lösung: Kein Rollback-Plan = Forward-Fix nötig (45 min Downtime bei Feature). Release-Richtlinie mit Pflicht-Rollback-Plan für zukünftige Deployments eingeführt.`,
                                    englishTranslation: `A large deployment with database migrations broke an export feature. The team wanted to roll back, but there was no rollback plan — the database schema changes (renamed columns, new tables) made the old application incompatible with the new schema. Rolling back would have been extremely complex.

The team forward-fixed the bug in 45 minutes. Markus established a release documentation requirement: mandatory rollback process (< 5 minutes), rollback checkpoint identification, post-deployment smoke tests, and on-call designation. "A good deployment plan solves problems before they happen."

Solution: Mandatory rollback planning requirement for all future releases prevents being cornered by irreversible changes.`
},
{
    id: 123,
        title: "DevOps Problem 29: Flaky Tests",
            category: "devops",
                germanTitle: "DevOps-Problem 29: Flaky Tests – Pipeline schlägt manchmal fehl, manchmal nicht",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "der Flaky Test", english: "flaky test (intermittently failing test)" },
                                { german: "unzuverlässig", english: "unreliable / flaky" },
                                { german: "zufällig", english: "random" },
                                { german: "isoliert", english: "isolated" },
                                { german: "reproduzierbar", english: "reproducible" }
                            ],
                                germanText: `Das Team hat ein Problem mit ihrer CI/CD-Pipeline. Manchmal schlägt sie fehl, manchmal nicht – bei komplett identischem Code. Die Fehlermeldungen zeigen verschiedene Tests als fehlgeschlagen, bei jedem Lauf andere. Wenn ein Entwickler die Pipeline einfach neu startet, ohne irgendetwas zu ändern, schlägt sie manchmal fehl, manchmal besteht sie.

Das sind „Flaky Tests" – unzuverlässige Tests. Sie sind sehr schädlich für die Pipeline, weil man dem Testergebnis nicht vertrauen kann.

Markus analysiert die fehlschlagenden Tests systematisch. Er führt jeden Test 50 Mal einzeln aus und sucht nach einem Muster.

Er findet drei Kategorien von Flaky Tests:

Kategorie 1 – Zeitabhängige Tests (3 Tests): Tests, die eine bestimmte Uhrzeit annehmen oder die erwarten, dass weniger als X Millisekunden vergangen sind. Wenn der Server beschäftigt ist, schlägt der Test fehl.

Kategorie 2 – Reihenfolge-abhängige Tests (5 Tests): Tests, die ein Ergebnis aus einem anderen Test voraussetzen. Wenn die Tests in anderer Reihenfolge laufen, schlägt es fehl. Tests müssen unabhängig (isolated) sein.

Kategorie 3 – Netzwerk-abhängige Tests (2 Tests): Tests, die echte externe APIs aufrufen. Wenn die API langsam oder down ist, schlägt der Test fehl.

Markus behebt jeden Flaky Test:
- Zeitabhängige Tests: Mocking der Uhr / großzügige Zeitpuffer
- Reihenfolge-abhängige Tests: setUp/tearDown für jeden Test
- Netzwerk-abhängige Tests: Mocking externer APIs statt echter Verbindungen

Nach den Fixes laufen alle Tests 100 Mal erfolgreich – kein einziger Flaky-Fail.

Lösung: 10 Flaky Tests identifiziert (Zeitabhängigkeit, Test-Reihenfolge, Netzwerkabhängigkeit). Alle behoben. Pipeline-Ergebnisse wieder vertrauenswürdig.`,
                                    englishTranslation: `The CI/CD pipeline randomly failed and passed with identical code — "flaky tests" that sometimes pass and sometimes fail. These undermine trust in the entire test suite.

50-run analysis of each test identified three categories: timing-dependent tests (3) assuming specific response times, order-dependent tests (5) relying on results from other tests, and network-dependent tests (2) calling real external APIs.

Fixes: clock mocking for timing tests, setUp/tearDown isolation for each test, and mocking external APIs. All 10 tests ran 100 consecutive times without failure.

Solution: Categorizing and fixing 10 flaky tests restored full pipeline reliability.`
},
{
    id: 124,
        title: "DevOps Problem 30: Monitoring Dashboards Not Documented",
            category: "devops",
                germanTitle: "DevOps-Problem 30: Monitoring-Dashboards nicht dokumentiert – Neues Team verloren",
                    difficulty: "B1",
                        readTime: "6 min",
                            vocabulary: [
                                { german: "das Dashboard", english: "dashboard" },
                                { german: "dokumentieren", english: "to document" },
                                { german: "das Runbook", english: "runbook (operational playbook)" },
                                { german: "interpretieren", english: "to interpret" },
                                { german: "einarbeiten", english: "to onboard" }
                            ],
                                germanText: `Das Unternehmen hat drei neue DevOps-Ingenieure eingestellt. Am ersten Tag schauen sie sich die Monitoring-Dashboards an. Es gibt 24 Grafana-Dashboards voller Graphen und Metriken. Aber niemand weiß, was sie bedeuten. Die alten Mitarbeiter, die die Dashboards erstellt haben, haben das Unternehmen verlassen.

Neuer Mitarbeiter Herr Pablo fragt: „Was bedeutet 'P99 Latency'? Wann ist sie kritisch? Was soll ich tun, wenn sie hoch ist?"

Niemand kann es erklären. Das ist ein gefährlicher Zustand: Wenn ein Incident passiert, kann das Team die Monitoring-Daten nicht korrekt interpretieren.

Markus entscheidet: Alle Dashboards müssen dokumentiert werden. Er arbeitet eine Woche lang daran, zusammen mit den erfahrensten Ingenieuren.

Für jedes Dashboard erstellt er:
1. Zweck: Was überwacht dieses Dashboard?
2. Metrik-Erklärungen: Was bedeutet jede Metrik?
3. Normale Werte: Was sind normale Werte? Was sind Warnsignale?
4. Aktionen: Was soll man tun, wenn ein Alarm ausgelöst wird? (Runbook)

Er erstellt auch Runbooks – Schritt-für-Schritt-Anleitungen für häufige Incidents. Zum Beispiel: „Wenn die P99-Latenz über 2 Sekunden steigt, prüfe zuerst die Datenbankabfragezeiten. Wenn diese normal sind, prüfe den Cache-Hit-Rate..."

Alle Dashboards und Runbooks werden in Confluence (dem internen Wiki) abgelegt. Sie sind für alle Teammitglieder zugänglich.

Die neuen Mitarbeiter können jetzt die Monitoring-Dashboards verstehen und bei Incidents sicher handeln.

Markus sagt: „Monitoring ohne Dokumentation ist wie ein Kompass ohne Karte. Du siehst Daten, weißt aber nicht, was sie bedeuten."

Lösung: Alle 24 Dashboards dokumentiert mit Metriken, Normalwerten und Runbooks. Neues Team kann Incidents selbständig bearbeiten.`,
                                    englishTranslation: `Three new DevOps engineers couldn't interpret 24 Grafana dashboards — the original creators had left the company. During incidents, the team couldn't correctly read monitoring data.

Markus documented all dashboards over one week with senior engineers: purpose of each dashboard, metric explanations, normal vs. warning values, and step-by-step runbooks for common incidents ("If P99 latency exceeds 2 seconds, first check database query times; if normal, check cache hit rate..."). All documentation added to the internal Confluence wiki.

"Monitoring without documentation is like a compass without a map — you see data but don't know what it means."

Solution: 24 dashboards documented with runbooks. New team members can now independently handle incidents.`
}
];
