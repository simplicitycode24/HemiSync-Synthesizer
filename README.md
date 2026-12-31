<div align="center">

# 🎧 Hemi-Sync & Gateway Session Synthesizer

Portabler Mehrkanal-Binaural-Beat- & Hemi-Sync-Synthesizer für Windows (`48 kHz Web Audio API`) mit echter Links/Rechts-Kanaltrennung (`ChannelMergerNode`), 4 unabhängigen Sinus-Layern, 1/f Pink Noise, automatischen Session-Sequenzern und **8 Sprachen** (`DE`, `EN`, `ES`, `FR`, `RU`, `ZH`, `JP`, `KO`).

[![Download Release](https://img.shields.io/badge/Download-Windows_.exe_(v1.0.2)-28a745?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/simplicitycode24/HemiSync-Synthesizer/releases/latest)

</div>

---

## 🖥️ Benutzeroberfläche & Vorschau

<img width="1030" height="840" alt="Screenshot 2026-12-30 163750" src="https://github.com/user-attachments/assets/b9bcaab7-c7c1-41e8-a216-3c1a7693f393" />

### Aufbau der Oberfläche
- **Topbar & Status-Anzeige:** Direkte Steuerung über **PLAY / STOP** mit Live-Anzeige der aktiven Abtastrate (`48000 Hz`), dem **🌐 Sprachumschalter** sowie Schnellzugriff auf **⚠️ Sicherheit & Haftung** und **🎧 Setup & How To**.
- **Live Beat-Monitor:** Berechnet in Echtzeit die exakte Differenzfrequenz ($\Delta f = |f_R - f_L|$) für **Paar 1 (`L1 ↔ R1`)** und **Paar 2 (`L2 ↔ R2`)** inklusive automatischer Zuordnung zum jeweiligen Gehirnwellen-Band.
- **4 unabhängige Sinus-Layer + Pink Noise:** Jedes Layer lässt sich frei zwischen `1 Hz` und `20.000 Hz` per Schieberegler oder Nachkomma-Direkteingabe einstellen, im Panorama (`L 100` bis `R 100`) platzieren und einzeln muten. Ein zuschaltbarer **1/f Pink-Noise-Teppich** bettet die reinen Sinustöne weich ein.

---

## 🌐 Mehrsprachigkeit (8 Sprachen live umschaltbar)

Das gesamte Tool inklusive aller Hover-Tooltips, Sequenzer-Phasen, Sicherheits- und Setup-Hinweise lässt sich sowohl direkt im Start-Dialog neben dem **OK**-Button als auch oben rechts in der Topbar umschalten (`DE`, `EN`, `ES`, `FR`, `RU`, `ZH`, `JP`, `KO`). Die gewählte Sprache wird automatisch gespeichert.

<img width="1045" height="862" alt="Screenshot 2026-12-31 091511" src="https://github.com/user-attachments/assets/bb850e43-9ba0-4b64-a975-fece027ea10e" />

<img width="1042" height="857" alt="Screenshot 2026-12-31 091637" src="https://github.com/user-attachments/assets/670f5de7-270a-437e-9807-8909613dd8ae" />

---

## 💡 Interaktive Hover-Tooltips & Preset-Erklärungen

Fährt man mit der Maus über einen Preset- oder Sequenzer-Button, öffnet sich ein Kontext-Tooltip mit Frequenzband, Träger-Setup und der konkreten akustisch-mentalen Wirkung beim Hören:

<img width="1031" height="845" alt="Screenshot 2026-12-30 163845" src="https://github.com/user-attachments/assets/f5494479-7e34-4ee1-8f46-555fe8b8c0b3" />

### Verfügbare Presets & Frequenzbänder

| Preset / Button | Differenzfrequenz | Träger-Setup (Standard) | Fokus & Wirkung |
| :--- | :--- | :--- | :--- |
| **Bentov / Focus 10** | `7.2 Hz` | `180.0 Hz` (L) / `187.2 Hz` (R) + Oktave (`9 %`) | Zielt auf die ~7.2-Hz-Resonanz („Körper schläft, Geist bleibt hellwach“). |
| **Delta** | `2.0 Hz` | `150.0 Hz` (L) / `152.0 Hz` (R) | Tiefes Herunterfahren der Körperwahrnehmung, regenerative Ruhe (`0.5–4 Hz`). |
| **Theta** | `5.5 Hz` | `200.0 Hz` (L) / `205.5 Hz` (R) | Meditativer Trancezustand, innere Bilder & Intuition (`4–8 Hz`). |
| **Alpha** | `10.0 Hz` | `220.0 Hz` (L) / `230.0 Hz` (R) | Beruhigung des Gedankenflusses, entspannte Zentrierung (`8–13 Hz`). |
| **Beta** | `18.0 Hz` | `260.0 Hz` (L) / `278.0 Hz` (R) | Wache Konzentration und aktives Problemlösen (`13–35 Hz`). |
| **Gamma** | `40.0 Hz` | `320.0 Hz` (L) / `360.0 Hz` (R) | Hohe mentale Wachheit und synchronisierte Fokus-Kohärenz (`35+ Hz`). |

---

## ⏱️ Automatische Session-Sequenzer (Cosine-Glättung)

Alle drei Zeitprogramme starten die Audio-Engine automatisch, zeigen den aktuellen Phasenverlauf samt Fortschrittsbalken an und blenden die Frequenzen über weiche Cosine-Rampen ineinander über:

- **⚡ Fokus-Boost (`12 Min`):** Kompakter Reset für zwischendurch — `Alpha (10 Hz)` → `Beta (18 Hz) + Gamma-Oktave (40 Hz)` → sanfte Rückkehr zu `Alpha`.
- **⏱ Auto-Sequenz (`25 Min`):** Klassischer Gateway-Bogen — `Alpha (10 Hz)` → `Bentov / Focus 10 (7.2 Hz)` → tiefes `Theta (4.5 Hz)` → `Gamma-Impuls (40 Hz)` → `Alpha`.
- **🌊 Tiefensession (`40 Min`):** Ausgedehnter Zyklus mit langer Einschwingphase — `Alpha (10 Hz)` → `Focus 10 (7.2 Hz)` → `Theta / Delta-Plateau (4.5 → 3.0 Hz)` → `Gamma (40 Hz)` → `Alpha`.

---

## 🛡️ Audio-Architektur & Übersteuerungsschutz

- **Keine DSP-Panning-Verluste:** Linke und rechte Kanäle werden über einen `ChannelMergerNode(2)` getrennt angesteuert.
- **Headroom & Brickwall-Limiter:** Ein Master-Headroom (`0.85` / `-1.4 dB`) vor einem transparenten `DynamicsCompressorNode`-Limiter verhindert digitales Clipping, selbst wenn mehrere Sinus-Layer gleichzeitig hochgezogen werden.
- **Sicherheits-Gate beim Start:** Obligatorischer Hinweis-Dialog zu Epilepsie, Gehörschutz und Nutzungsumgebung vor dem ersten Start.

---

## 🛠️ Anforderungen & Kopfhörer-Setup (Wichtig!)

Für die **Frequency Following Response (FFR)** müssen linkes und rechtes Ohr akustisch komplett getrennte Signale erhalten. Alle wichtigen Einstellungen sind zusätzlich direkt in der App unter **🎧 Setup & How To** abrufbar:

<img width="1027" height="847" alt="Screenshot 2026-12-30 164234" src="https://github.com/user-attachments/assets/fa26533b-fc21-4509-8b37-ebb9ae037112" />

### 1. Hardware-Voraussetzungen
- **Kabelgebundene Stereo-Kopfhörer (`3,5 mm` Klinke oder USB-DAC):** Zwingend erforderlich, damit linker und rechter Kanal ohne Übersprechen getrennt am Ohr ankommen.
- **Kein Bluetooth verwenden:** Bluetooth-Codecs (SBC / AAC) komprimieren unterschiedliche linke und rechte Sinustöne per *Joint-Stereo* – das zerstört die Kanaltrennung und führt zu periodischem Pumpen oder Aussetzern.
- **Keine Lautsprecher:** Im offenen Raum vermischen sich linker und rechter Schall bereits vor dem Ohr.

### 2. Windows- & Soundkarten-Einstellungen
- **Mono-Audio ausschalten:** Unter *Windows-Einstellungen → Barrierefreiheit → Audio* sicherstellen, dass „Mono-Audio“ deaktiviert ist.
- **Klangverbesserungen & Raumklang deaktivieren:** Unter *System → Sound → Ausgabegerät* alle Effekte (Audioverbesserungen, Windows Sonic, Dolby, Equalizer) auf **Aus** stellen, damit Treiber-DSP konstante Sinustöne nicht wegregelt.
- **Abtastrate:** `24 Bit / 48.000 Hz` im Windows-Soundgerät läuft 1:1 synchron mit der Browser-Audio-Engine.

### 3. Systemvoraussetzungen & Browser-Engine
- **Betriebssystem:** Windows 10 oder Windows 11 (keine Installation erforderlich).
- **Browser-Engine:** Nutzt automatisch Google Chrome oder das vorinstallierte Microsoft Edge im rahmenlosen App-Modus (`--app`).

---

## 🚀 Installation & Start

### Fertige `.exe` starten (empfohlen)
1. Lade sowohl **`HemiSync_Synthesizer.exe`** als auch das Sprachmodul **`HemiSync_Lang.js`** aus den **[Releases](https://github.com/simplicitycode24/HemiSync-Synthesizer/releases/latest)** herunter.
2. Lege **beide Dateien in denselben Ordner** und starte `HemiSync_Synthesizer.exe` per Doppelklick. *(Falls Windows SmartScreen beim ersten Start meldet, dass die Datei unbekannt ist: **Weitere Informationen → Trotzdem ausführen**.)*

---

## ⚠️ Haftungsausschluss

Dieses Projekt ist ein privates Audio- und Frequenz-Experimentier-Tool und **kein Medizinprodukt**. Die Nutzung erfolgt auf eigene Gefahr. Nicht anwenden bei Epilepsie/Anfallsleiden oder während Tätigkeiten, die volle Aufmerksamkeit erfordern (z. B. Autofahren oder Bedienen von Maschinen).
