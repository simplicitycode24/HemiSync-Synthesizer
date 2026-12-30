Haftungsausschluss
Dieses Projekt ist ein privates Audio- & Frequenz-Experimentier-Tool und kein Medizinprodukt. Die Nutzung erfolgt auf eigene Gefahr. Nicht anwenden bei Epilepsie/Anfallsleiden oder während Tätigkeiten, die volle Aufmerksamkeit erfordern (z. B. Autofahren).

# 🎧 Hemi-Sync & Gateway Session Synthesizer

Ein lokaler Mehrkanal-Binaural-Beat- & Hemi-Sync-Synthesizer für Windows (48 kHz Web Audio API) mit echter Links/Rechts-Kanaltrennung (`ChannelMergerNode`), 4 unabhängigen Sinus-Layern, 1/f Pink Noise und automatischen Session-Sequenzern.

## ✨ Funktionen
- **Echte Stereo-Kanaltrennung:** Direkte Zuweisung von linkem und rechtem Kanal über die Web Audio API ohne DSP-Panning-Artefakte.
- **4 Sinus-Layer + Pink Noise:** Frei einstellbare Frequenzen (`1 Hz – 20.000 Hz`), Lautstärke und Balance sowie zuschaltbares 1/f-Rauschen.
- **Bentov / Focus 10 Preset (7.2 Hz):** Zielt auf den Bereich von ~6,8–7,5 Hz inklusive harmonischer Oktave.
- **3 automatische Session-Sequenzer (Cosine-Glättung):**
  - ⚡ **Fokus-Boost (12 Min):** Alpha → Beta (18 Hz) + Gamma (40 Hz) → Alpha
  - ⏱ **Auto-Sequenz (25 Min):** Klassischer Gateway-Bogen (Alpha → 7.2 Hz → Theta → 40 Hz Gamma → Alpha)
  - 🌊 **Tiefensession (40 Min):** Ausgedehnter Zyklus mit längerer Einschwingzeit (Alpha → Focus 10 → Theta/Delta → 40 Hz Gamma → Alpha)
- **Gehirnwellen-Presets:** Direktwahl für Delta (2 Hz), Theta (5.5 Hz), Alpha (10 Hz), Beta (18 Hz) und Gamma (40 Hz) mit interaktiven Hover-Beschreibungen.
- **Integrierter Setup-Guide & Sicherheitshinweise:** Prüf-Checkliste für Kopfhörer & Windows-Audio sowie obligatorischer Haftungsausschluss beim Start.

## 🛠️ Technische Voraussetzungen (Wichtig!)
- **Kabelgebundene Stereo-Kopfhörer (3,5-mm-Klinke oder USB-DAC):** Zwingend erforderlich für akustisch getrennte Signale auf linkem und rechtem Ohr.
- **Kein Bluetooth:** Bluetooth-Codecs (SBC/AAC) nutzen *Joint-Stereo*-Kompression und zerstören die Kanaltrennung bei reinen Sinustönen.
- **Windows-Audio:** *Mono-Audio* sowie *Klangverbesserungen / Raumklang* (Windows Sonic, Dolby, Equalizer) deaktivieren.
- **Browser-Engine:** Nutzt automatisch Google Chrome oder das unter Windows 10/11 vorinstallierte Microsoft Edge im rahmenlosen App-Modus (`--app`).

## 🚀 Start & Kompilierung

### Variante A: Fertige `.exe` starten
Lade `HemiSync_Synthesizer.exe` aus den **Releases** herunter und starte sie per Doppelklick.

### Variante B: PowerShell-Skript direkt ausführen
```powershell
powershell.exe -ExecutionPolicy Bypass -File .\HemiSync_Synthesizer.ps1