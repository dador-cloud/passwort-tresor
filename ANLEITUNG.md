PASSWORT-TRESOR – ANLEITUNG
Version 2.12  ·  Stand 12.12.2026, 09:38 Uhr
======================================================================


Ihre Passwörter liegen verschlüsselt in einer einzigen Datei
auf OneDrive: «Passwort-Tresor.json».

Ohne YubiKey oder Hauptpasswort ist diese Datei nur Zeichensalat.

Adresse der App:  https://dador-cloud.github.io/passwort-tresor/



1. DIE DREI DATEIEN IM TRESOR-ORDNER
----------------------------------------------------------------------

   Passwort-Tresor.json
      Ihre Passwörter. Nie löschen oder umbenennen.

   Passwort-Tresor öffnen.url
      Öffnet die App im Browser (zum Installieren).

   Passwort-Tresor.html
      Reserve: öffnet den Tresor per Doppelklick im Browser,
      nur mit Hauptpasswort (ohne YubiKey).



2. APP INSTALLIEREN
   (pro PC und Windows-Benutzer einmal, ohne Administratorrechte)
----------------------------------------------------------------------

1. Im Tresor-Ordner auf OneDrive Doppelklick auf
   «Passwort-Tresor öffnen.url».

2. Auf der Seite oben auf «Als App installieren» klicken.

3. «Installieren» bestätigen.

4. Fertig: «Passwort-Tresor» ist jetzt auf dem Desktop und
   im Startmenü. Ab jetzt immer dieses Symbol verwenden.

TIPP: Erscheint der Knopf nicht, ist die App auf diesem PC schon
      installiert (Startmenü → «Passwort-Tresor»).



3. TRESOR ÖFFNEN AUF EINEM NEUEN PC
----------------------------------------------------------------------

1. YubiKey einstecken.

2. In der App auf «Bestehenden Tresor öffnen» klicken.

3. Im Windows-Fenster links «OneDrive» wählen und den Tresor-Ordner
   anklicken (den Ordner, in dem «Passwort-Tresor.json» liegt).

4. Unten auf «Ordner auswählen» klicken.

5. Fragt der Browser, ob Dateien bearbeitet werden dürfen:
   «Dateien bearbeiten» bzw. «Zulassen».

6. Auf «Mit YubiKey entsperren» klicken und den YubiKey berühren,
   sobald er blinkt.

Das Hauptpasswort brauchen Sie dafür nicht.



4. YUBIKEYS EINRICHTEN
   (einmal pro YubiKey, nicht pro PC)
----------------------------------------------------------------------

1. Einstellungen (Zahnrad oben rechts) → «YubiKey hinzufügen».

2. Einen Namen eingeben, z. B. «YubiKey 5C NFC».

3. Auf den Knopf klicken, YubiKey einstecken und berühren,
   sobald er blinkt (eventuell zweimal).

4. Für jeden weiteren YubiKey wiederholen.

Die YubiKeys stehen in der Tresor-Datei. Sie funktionieren dadurch
automatisch auf jedem PC.



5. GRUPPEN UND FAVORITEN
----------------------------------------------------------------------

Gruppe anlegen:
   Einstellungen → «Gruppen verwalten» → auf das Symbol-Feld klicken
   und ein Symbol wählen → Namen eintippen → «Gruppe anlegen».

Untergruppe:
   Gleich wie oben, bei «Unter welcher Gruppe?» die Hauptgruppe
   wählen (z. B. «Firma» → «Kunden»).

Schnell beim Erfassen:
   Im Feld «Gruppe» ganz unten «+ Neue Gruppe …» wählen.

Umbenennen, Reihenfolge, Löschen:
   In «Gruppen verwalten» mit Stift, Pfeilen und Papierkorb.
   Beim Löschen gehen keine Passwörter verloren.

Favoriten:
   Auf den Stern bei einem Passwort klicken. Favoriten stehen
   immer zuoberst.



6. EINMAL AM TAG ENTSPERREN
----------------------------------------------------------------------

   Der Tresor bleibt bis Mitternacht offen, auch wenn Sie die App
   schliessen.

   Er sperrt sich sofort mit «Sperren».

   Einstellungen → «Automatisch sperren, wenn der PC gesperrt wird»
   → «Einschalten»: Dann sperrt Windows-Taste + L auch den Tresor.



7. OHNE INTERNET
----------------------------------------------------------------------

1. Im Datei-Explorer Rechtsklick auf den Tresor-Ordner in OneDrive.

2. «Immer auf diesem Gerät behalten» wählen.

3. Es erscheint ein grüner Kreis mit weissem Häkchen.



8. WENN DIE APP NACH DEM TRESOR-ORDNER FRAGT
----------------------------------------------------------------------

Das ist normal, z. B. nach einem Neustart des PCs. Der Browser
vergisst manchmal, dass die App die Datei bearbeiten darf.

1. Auf «Tresor-Ordner bestätigen» klicken.

2. Im Windows-Fenster den Tresor-Ordner anklicken
   (meist ist er schon ausgewählt).

3. «Ordner auswählen» klicken.

4. Fragt der Browser nach: «Dateien bearbeiten» bzw. «Zulassen».

Danach geht es automatisch weiter.


Knopf zeigt «Datei wird gelesen …» und es passiert nichts:

   OneDrive liefert die Datei nicht. Prüfen Sie, ob OneDrive läuft
   (Wolke unten rechts, nicht pausiert), und siehe Punkt 7.


«Die Tresor-Datei liegt nicht mehr am gespeicherten Ort»:

   Die Datei wurde verschoben oder umbenannt.
   Auf «Tresor-Ordner neu wählen» klicken, den neuen Ordner wählen
   und «Ordner auswählen». Die App merkt sich den neuen Ort.



9. HAUPTPASSWORT VERGESSEN?
----------------------------------------------------------------------

Mit einem YubiKey können Sie ein neues festlegen:

1. App öffnen und mit YubiKey entsperren.

2. Einstellungen → «Hauptpasswort ändern».

3. Neues Passwort zweimal eingeben → «Hauptpasswort ändern».

4. Mit dem YubiKey bestätigen.

WICHTIG: Ohne Hauptpasswort UND ohne YubiKey kann niemand den
         Tresor öffnen. Das neue Hauptpasswort auf Papier
         schreiben und sicher aufbewahren.



10. AUF DEM HANDY (ANDROID)
----------------------------------------------------------------------

Auf dem Handy können Sie Passwörter ANSEHEN und KOPIEREN
und NEUE Passwörter erfassen (siehe Abschnitt 11).
Bestehende Passwörter ändern Sie am PC.

WICHTIG: Die Tresor-Datei NICHT in OneDrive oder unter
         «Downloads» antippen. Das Handy weiss nicht, was es
         damit tun soll. Die Datei immer über die App öffnen.


Einmalig einrichten:

1. Auf dem Handy die OneDrive-App installieren und anmelden
   (falls noch nicht gemacht).

2. In Chrome diese Adresse öffnen:
   https://dador-cloud.github.io/passwort-tresor/

3. Auf «Als App installieren» tippen.
   Erscheint der Knopf nicht: oben rechts auf die drei Punkte
   tippen → «Zum Startbildschirm hinzufügen» → «Installieren».

4. Die App «Tresor» auf dem Startbildschirm öffnen.

5. Auf «Tresor-Datei wählen» tippen.

6. Im Auswahl-Fenster oben links auf die drei Striche tippen
   und «OneDrive» wählen.

7. Zum Tresor-Ordner gehen und «Passwort-Tresor.json» antippen.

8. Auf «Mit YubiKey entsperren» tippen und den YubiKey 5C NFC
   hinten ans Handy halten, bis es piepst oder vibriert.
   Klappt das nicht: «Stattdessen Hauptpasswort eingeben».


Erscheint OneDrive nicht, oder ist die Datei grau? Dann so:

1. Die App wie oben in Schritt 2 und 3 installieren.

2. Die OneDrive-App öffnen und zum Tresor-Ordner gehen.

3. Bei «Passwort-Tresor.json» auf die drei Punkte tippen
   → «Teilen» → «Kopie senden».

4. In der Liste «Tresor» wählen.
   Der Tresor öffnet sich und fragt nach YubiKey oder Passwort.

TIPP: Eine heruntergeladene Datei geht gleich: In der App
      «Dateien» bzw. «Eigene Dateien» unter «Downloads» die Datei
      lange drücken → «Teilen» → «Tresor».


Danach:

   Die App merkt sich die Datei. Beim nächsten Mal nur noch
   entsperren, auch ohne Internet.

   Haben Sie am PC etwas geändert: In der App auf «Sperren»
   tippen, dann «Neue Version aus OneDrive laden» und wieder
   «Passwort-Tresor.json» wählen (oder wieder aus der
   OneDrive-App an «Tresor» teilen).

   Ganz unten in der App steht die Versionsnummer.
   Aktuell ist «Version 2.12».

   Unter dem Dateinamen steht «Stand …». So sehen Sie, wie
   aktuell die Kopie auf dem Handy ist.

TIPP: Nicht die Datei «Passwort-Tresor.html» wählen.
      Die ist nur für den PC gedacht.



11. NEUES PASSWORT AUF DEM HANDY ERFASSEN
----------------------------------------------------------------------

Auf dem Handy:

1. Im Tresor auf «+ Neues Passwort» tippen.

2. Ausfüllen und «Speichern» tippen.
   Der Eintrag hat einen gestrichelten Rahmen und den Hinweis
   «Nur auf dem Handy».

3. Oben im gelben Kasten auf «An PC senden» tippen.

4. Im Fenster «OneDrive» wählen.

5. Zum Tresor-Ordner gehen und «Hochladen» bzw. «Speichern»
   tippen. Es entsteht eine Datei «Tresor-Nachtrag-...txt».
   Sie ist verschlüsselt.

Am PC:

6. Den Tresor öffnen. Die App übernimmt das neue Passwort
   automatisch und löscht die Nachtrags-Datei.
   Oben steht dann «Vom Handy übernommen: ...».

Danach wieder auf dem Handy:

7. «Sperren» → «Neue Version aus OneDrive laden» und die
   Tresor-Datei wählen. Der Hinweis «Nur auf dem Handy»
   verschwindet.

WICHTIG: Am PC fragt die App beim ersten Mal:
         «Bitte einmal den Tresor-Ordner bestätigen».
         Auf «Tresor-Ordner bestätigen» klicken und den
         Tresor-Ordner wählen. Das ist auf jedem PC nur
         einmal nötig.

TIPP: Bis der PC das Passwort übernommen hat, sehen Sie es auf
      dem Handy trotzdem. Sie können es dort auch noch ändern
      und nochmals senden.



12. FINGERABDRUCK AUF DEM HANDY
----------------------------------------------------------------------

Einrichten (einmal):

1. Den Tresor auf dem Handy mit YubiKey oder Hauptpasswort
   entsperren.

2. Oben erscheint «Nächstes Mal einfach mit dem Fingerabdruck
   entsperren?». Auf «Fingerabdruck einrichten» tippen.

3. Den Finger auflegen.

Ab dann: Auf «Mit Fingerabdruck entsperren» tippen und den
Finger auflegen.

Weitere Finger fügen Sie in den Einstellungen des Handys hinzu
(«Sicherheit» → «Fingerabdruck»). Jeder dort gespeicherte Finger
öffnet auch den Tresor.

WICHTIG: Statt des Fingers geht auch die Handy-PIN.
         Darum eine gute PIN verwenden, nicht «1234».

Ausschalten: Im Tresor oben im blauen Kasten auf
«Fingerabdruck ausschalten» tippen.

TIPP: Der Fingerabdruck wird nur auf dem Handy gespeichert,
      nicht in der Tresor-Datei. Am PC ändert sich nichts.



13. WER HAT DEN TRESOR GEÖFFNET?
----------------------------------------------------------------------

Wo ist meine Tresor-Datei?

   Auf der Startseite steht, mit welchem Ordner und welcher
   Datei die App verbunden ist, und wann die Datei zuletzt
   geändert wurde.

   Den ganzen Pfad (z. B. C:\Benutzer\...\OneDrive\...) zeigt
   der Browser aus Sicherheitsgründen nicht an, nur den Ordner.


Nach dem Entsperren:

   Die App zeigt, wann der Tresor auf diesem Gerät zuletzt
   entsperrt wurde.

   Hat seither jemand ein falsches Hauptpasswort oder einen
   fremden YubiKey versucht, erscheint eine gelbe Warnung mit
   Anzahl und Uhrzeit.

WICHTIG: Waren Sie das nicht? Dann sofort das Hauptpasswort
         ändern (Einstellungen → «Hauptpasswort ändern»).


Letzte Änderungen:

1. Am PC: Einstellungen (Zahnrad oben rechts).

2. Unter «Name dieses Geräts» einen Namen eingeben,
   z. B. «Mini-PC Büro», und «Speichern» klicken.
   Das auf jedem PC einmal machen.

3. Unter «Letzte Änderungen» sehen Sie die letzten 10
   Änderungen mit Datum, Uhrzeit und Gerät.

TIPP: Die Liste ist in der Tresor-Datei verschlüsselt.
      Nur wer den Tresor öffnen kann, sieht sie.


Bei OneDrive selbst:

   Auf onedrive.live.com Rechtsklick auf die Datei →
   «Versionsverlauf» zeigt alle gespeicherten Versionen.

   Unter account.microsoft.com → «Sicherheit» →
   «Anmeldeaktivität» sehen Sie, wann und wo sich jemand bei
   Ihrem Microsoft-Konto angemeldet hat.



14. WICHTIG ZUM SCHLUSS
----------------------------------------------------------------------

   Den Ersatz-YubiKey zu Hause sicher aufbewahren,
   nicht am Schlüsselbund.

   Frühere Versionen der Tresor-Datei: Rechtsklick auf die Datei
   → «Versionsverlauf».

   Wurde die Datei gleichzeitig auf zwei PCs geändert, fragt die App,
   bevor sie etwas überschreibt.
