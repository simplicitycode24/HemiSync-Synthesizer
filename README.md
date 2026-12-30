<div align="center">

# 🎧 Hemi-Sync & Gateway Session Synthesizer

Portabler Mehrkanal-Binaural-Beat- & Hemi-Sync-Synthesizer für Windows (`48 kHz Web Audio API`) mit echter Links/Rechts-Kanaltrennung (`ChannelMergerNode`), 4 unabhängigen Sinus-Layern, 1/f Pink Noise und automatischen Session-Sequenzern.

[![Download Release](https://img.shields.io/badge/Download-Windows_.exe_(v1.0.1)-28a745?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/simplicitycode24/HemiSync-Synthesizer/releases/latest)

</div>

---

## 🖥️ Benutzeroberfläche & Vorschau

<img width="1030" height="840" alt="Screenshot 2026-12-30 163750" src="https://github.com/user-attachments/assets/b9bcaab7-c7c1-41e8-a216-3c1a7693f393" />

### Aufbau der Oberfläche
* **Topbar & Status-Anzeige:** Direkte Steuerung über **PLAY / STOP** mit Live-Anzeige der aktiven Abtastrate (`48000 Hz`) sowie Schnellzugriff auf **⚠️ Sicherheit & Haftung** und **🎧 Setup & How To**.
* **Live Beat-Monitor:** Berechnet in Echtzeit die exakte Differenzfrequenz ($\Delta f = |f_R - f_L|$) für **Paar 1 (`L1 ↔ R1`)** und **Paar 2 (`L2 ↔ R2`)** inklusive automatischer Zuordnung zum jeweiligen Gehirnwellen-Band.
* **4 unabhängige Sinus-Layer + Pink Noise:** Jedes Layer lässt sich frei zwischen `1 Hz` und `20.000 Hz` per Schieberegler oder Nachkomma-Direkteingabe einstellen, im Panorama (`L 100` bis `R 100`) platzieren und einzeln muten. Ein zuschaltbarer **1/f Pink-Noise-Teppich** bettet die reinen Sinustöne weich ein.

---

## 💡 Interaktive Hover-Tooltips & Preset-Erklärungen

Fährt man mit der Maus über einen Preset- oder Sequenzer-Button, öffnet sich ein Kontext-Tooltip mit Frequenzband, Träger-Setup und der konkreten akustisch-mentalen Wirkung beim Hören:

<img width="1031" height="845" alt="Screenshot 2026-12-30 163845" src="https://github.com/user-attachments/assets/f5494479-7e34-4ee1-8f46-555fe8b8c0b3" />

### Verfügbare Presets & Frequenzbänder

| Preset / Button | Differenzfrequenz | Träger-Setup (Standard) | Fokus & Wirkung |
| :--- | :--- | :--- | :--- |
| **Bentov / Focus 10** | `7.2 Hz` | `180.0 Hz` (L) / `187.2 Hz` (R) + Oktave (`9 %`) | Zielt auf die ~7,2-Hz-Resonanz („Körper schläft, Geist bleibt hellwach“). |
| **Delta** | `2.0 Hz` | `150.0 Hz` (L) / `152.0 Hz` (R) | Tiefes Herunterfahren der Körperwahrnehmung, regenerative Ruhe (`0.5–4 Hz`). |
| **Theta** | `5.5 Hz` | `200.0 Hz` (L) / `205.5 Hz` (R) | Meditativer Trancezustand, innere Bilder & Intuition (`4–8 Hz`). |
| **Alpha** | `10.0 Hz` | `220.0 Hz` (L) / `230.0 Hz` (R) | Beruhigung des Gedankenflusses, entspannte Zentrierung (`8–13 Hz`). |
| **Beta** | `18.0 Hz` | `260.0 Hz` (L) / `278.0 Hz` (R) | Wache Konzentration und aktives Problemlösen (`13–35 Hz`). |
| **Gamma** | `40.0 Hz` | `320.0 Hz` (L) / `360.0 Hz` (R) | Hohe mentale Wachheit und synchronisierte Fokus-Kohärenz (`35+ Hz`). |

---

## ⏱️ Automatische Session-Sequenzer (Cosine-Glättung)

Alle drei Zeitprogramme starten die Audio-Engine automatisch, zeigen den aktuellen Phasenverlauf samt Fortschrittsbalken an und blenden die Frequenzen über weiche Cosine-Rampen ineinander über:

* **⚡ Fokus-Boost (`12 Min`):** Kompakter Reset für zwischendurch — `Alpha (10 Hz)` → `Beta (18 Hz) + Gamma-Oktave (40 Hz)` → sanfte Rückkehr zu `Alpha`.
* **⏱ Auto-Sequenz (`25 Min`):** Klassischer Gateway-Bogen — `Alpha (10 Hz)` → `Bentov / Focus 10 (7.2 Hz)` → tiefes `Theta (4.5 Hz)` → `Gamma-Impuls (40 Hz)` → `Alpha`.
* **🌊 Tiefensession (`40 Min`):** Ausgedehnter Zyklus mit langer Einschwingphase — `Alpha (10 Hz)` → `Focus 10 (7.2 Hz)` → `Theta / Delta-Plateau (4.5 → 3.0 Hz)` → `Gamma (40 Hz)` → `Alpha`.

---

## 🛡️ Audio-Architektur & Übersteuerungsschutz

* **Keine DSP-Panning-Verluste:** Linke und rechte Kanäle werden über einen `ChannelMergerNode(2)` getrennt angesteuert.
* **Headroom & Brickwall-Limiter:** Ein Master-Headroom (`0.85` / `-1.4 dB`) vor einem transparenten `DynamicsCompressorNode`-Limiter verhindert digitales Clipping, selbst wenn mehrere Sinus-Layer gleichzeitig hochgezogen werden.
* **Sicherheits-Gate beim Start:** Obligatorischer Hinweis-Dialog zu Epilepsie, Gehörschutz und Nutzungsumgebung vor dem ersten Start.

---

## 🛠️ Technische Voraussetzungen (Wichtig!)

1. **Kabelgebundene Stereo-Kopfhörer (`3,5 mm` Klinke oder USB-DAC):** Zwingend erforderlich für echte akustische Kanaltrennung.
2. **Kein Bluetooth:** Codecs wie SBC oder AAC nutzen *Joint-Stereo*-Kompression und zerstören die Kanaltrennung bei konstanten Sinustönen.
3. **Windows-Audio-Check:** In den Windows-Soundeinstellungen **Mono-Audio** sowie sämtliche **Klangverbesserungen / Raumklang** (Windows Sonic, Dolby, Equalizer) deaktivieren.
4. **Browser-Engine:** Nutzt automatisch Google Chrome oder das unter Windows 10/11 vorinstallierte Microsoft Edge im rahmenlosen App-Modus (`--app`).

---

## 🚀 Installation, Start & Kompilierung

### Variante A: Fertige `.exe` starten (empfohlen)
Lade `HemiSync_Synthesizer.exe` aus den **[Releases](https://github.com/simplicitycode24/HemiSync-Synthesizer/releases/latest)** herunter und starte sie per Doppelklick. *(Falls Windows SmartScreen beim ersten Start meldet, dass die Datei unbekannt ist: **Weitere Informationen → Trotzdem ausführen**.)*

### Variante B: PowerShell-Skript direkt ausführen
```powershell
powershell.exe -ExecutionPolicy Bypass -File .\HemiSync_Synthesizer.ps1
