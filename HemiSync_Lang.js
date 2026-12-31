window.HEMI_I18N = {
  de: {
    langName: "DE",
    title: "Hemi-Sync & Gateway Session Synthesizer",
    statusReady: "Status: Bereit (Kabel-Kopfhörer empfohlen)",
    statusActive: "Status: Hemi-Sync Stream aktiv ({rate} Hz)",
    statusStopped: "Status: Gestoppt",
    btnSafety: "⚠️ Sicherheit & Haftung",
    btnHowTo: "🎧 Setup & How To",
    presetsTitle: "Presets:",
    presetBentov: "Bentov / Focus 10 (7.2 Hz)",
    seqBoostBtn: "⚡ Fokus-Boost (12 Min)",
    seqStdBtn: "⏱ Auto-Sequenz (25 Min)",
    seqDeepBtn: "🌊 Tiefensession (40 Min)",
    seqStopBtn: "⏹ Aktiv (Klick = Stop)",
    presetDelta: "Delta (2 Hz)",
    presetTheta: "Theta (5.5 Hz)",
    presetAlpha: "Alpha (10 Hz)",
    presetBeta: "Beta (18 Hz)",
    presetGamma: "Gamma (40 Hz)",
    pair1Label: "Paar 1 (L1 ↔ R1):",
    pair2Label: "Paar 2 (L2 ↔ R2):",
    inactiveMute: "Inaktiv (Mute)",
    panCenter: "Mitte",
    bandSync: "Synchron (0 Hz)",
    bandDelta: "Delta (0.5–4 Hz)",
    bandBentov: "Bentov-Resonanz (7.2 Hz)",
    bandTheta: "Theta (4–8 Hz)",
    bandAlpha: "Alpha (8–13 Hz)",
    bandBeta: "Beta (13–35 Hz)",
    bandGamma: "Gamma (35+ Hz)",
    colLayer: "Layer",
    colFreq: "Frequenz (Hz)",
    colAmp: "Lautstärke (%)",
    colPan: "Balance (L ↔ R)",
    colMute: "Mute",
    noiseSub: "1/f Rausch-Teppich",
    noisePan: "Stereo Mitte",
    ttEffectLabel: "Konkreter Effekt beim Hören",
    tooltips: {
      bentov: {
        title: "Bentov / Focus 10 Resonanz",
        freq: "7.2 Hz · Erd-Resonanz",
        body: "Zielt auf den Bereich von 6.8–7.5 Hz: Das Herz-Kreislauf-System beruhigt sich so weit, dass das Aorta-Echo abklingt und der Körper als stehende Sinuswelle mit dem Erdfeld resoniert.",
        setup: "Träger: 180.0 Hz (L) / 187.2 Hz (R) + sanfte Oktave (9%) & 14% Pink Noise",
        effect: "„Körper schläft, Geist bleibt hellwach“ – tiefe körperliche Schwere und Entspannung ohne Einschlafen; Gefühl einer ruhigen, gleichmäßigen Schwingung im ganzen Körper."
      },
      boost: {
        title: "12-Minuten Fokus-Boost",
        freq: "12 Min · Alpha → Beta/Gamma",
        body: "Kompakte Kurz-Session für zwischendurch: Startet 2 Min ruhig bei 10 Hz Alpha zum Zentrieren, steigert dann auf 18 Hz Beta + 40 Hz Gamma-Oktave für 7 Min wache Spitzenkonzentration und kehrt sanft zu Alpha zurück.",
        setup: "Basis 220 Hz + 440 Hz Oktave · 10% Pink Noise · Cosine-Übergänge",
        effect: "Schneller mentaler Reset: vertreibt Müdigkeit, bündelt die Aufmerksamkeit ohne tiefes Wegträumen und sorgt für wache Klarheit beim Arbeiten."
      },
      sequence: {
        title: "Automatischer Gateway-Sequenzer",
        freq: "25 Min · Gleitende Rampe",
        body: "Bildet den klassischen Tape-Ablauf nach: 5 Min Alpha-Einstieg (10 Hz) → Absinken auf Bentov-Resonanz (7.2 Hz) & tiefes Theta (4.5 Hz) → Beschleunigung auf 40 Hz Gamma → Rückkehr.",
        setup: "Basis 180 Hz + 360 Hz Oktave · Startet Audio automatisch · Cosine-Glättung",
        effect: "Geführte Klangreise: erst ruhiges Loslassen, dann tiefes körperliches Absinken (Focus 10), gefolgt von einem klaren Gamma-Energieimpuls und sanftem Auftauchen."
      },
      deep: {
        title: "40-Minuten Tiefensession",
        freq: "40 Min · Kassetten-Vollzyklus",
        body: "Ausgedehnte Session nach der Länge originaler Monroe-Kassetten: 7 Min sanftes Ankommen in Alpha → 8 Min Focus 10 (7.2 Hz) → 14 Min tiefes Theta/Delta-Plateau (4.5 → 3.0 Hz) → 6 Min Gamma-Kohärenz (40 Hz) → 5 Min weiche Rückkehr.",
        setup: "Basis 180 Hz + 360 Hz Oktave · 14–16% Pink Noise · Extra weiche Rampen",
        effect: "Maximale körperliche Entkopplung und tiefe Trance: gibt dem Körper genug Einschwingzeit, um komplett loszulassen, bevor der wache Kohärenz-Impuls einsetzt."
      },
      delta: {
        title: "Delta-Zustand · Tiefschlaf",
        freq: "2.0 Hz · Band 0.5–4 Hz",
        body: "Versetzt den physischen Körper über die Frequency Following Response (FFR) in einen tiefen, schlafähnlichen Ruhezustand, während das Bewusstsein beobachtend bleibt.",
        setup: "Träger: 150.0 Hz (L) / 152.0 Hz (R) · Paar 2 gemutet · 15% Pink Noise",
        effect: "Starkes Herunterfahren der äußeren Körperwahrnehmung, tiefe innere Stille und Übergang in einen regenerativen, schläfrigen Tiefen-Zustand."
      },
      theta: {
        title: "Theta-Zustand · Meditation",
        freq: "5.5 Hz · Band 4–8 Hz",
        body: "Führt das Gehirn aus dem wachen Beta-Rhythmus in einen tiefen meditativen Trancezustand – die Schwelle zu Focus 10 und intuitiver Wahrnehmung.",
        setup: "Träger: 200.0 Hz (L) / 205.5 Hz (R) · Paar 2 gemutet · 14% Pink Noise",
        effect: "Wachtraum-artige Entspannung mit lebhaften inneren Bildern, Symbolen, spontanen Einfällen und losgelöstem Gedankenfluss."
      },
      alpha: {
        title: "Alpha-Zustand · Reflexion",
        freq: "10.0 Hz · Band 8–13 Hz",
        body: "Beruhigt die linke, analytische Gehirnhälfte und baut eine erste stabile Kohärenz (Gleichtakt in Frequenz und Amplitude) zwischen beiden Hemisphären auf.",
        setup: "Träger: 220.0 Hz (L) / 230.0 Hz (R) · Paar 2 gemutet · 12% Pink Noise",
        effect: "Spürbares Nachlassen von innerer Unruhe und Gedankenkreisen; ein ruhiger, gelassener und zentrierter Wachzustand stellt sich ein."
      },
      beta: {
        title: "Beta-Zustand · Wacher Fokus",
        freq: "18.0 Hz · Band 13–35 Hz",
        body: "Unterstützt aktives Problemlösen, gerichtete Aufmerksamkeit und kognitive Verarbeitung im wachen Zustand ohne Schläfrigkeit.",
        setup: "Träger: 260.0 Hz (L) / 278.0 Hz (R) · Paar 2 gemutet · 10% Pink Noise",
        effect: "Wache geistige Präsenz, klarere Konzentration auf Aufgaben und aktives, strukturiertes Denken."
      },
      gamma: {
        title: "Gamma-Zustand · Laser-Kohärenz",
        freq: "40.0 Hz · Band 35+ Hz",
        body: "Nach dem 'Lampe vs. Laser'-Prinzip: Bündelt die Gehirnenergie in ein schmales, hochfrequentes Band für gesteigerte Wahrnehmung und synchronisierte Spitzenaktivität.",
        setup: "Träger: 320.0 Hz (L) / 360.0 Hz (R) · Paar 2 gemutet · 12% Pink Noise",
        effect: "Gefühl von gestochen scharfer Wachheit („Laser-Fokus“), erhöhter mentaler Energie und synchronisierter Klarheit im Kopf."
      }
    },
    seqPhases: {
      boost: [
        "Phase 1: Alpha Zentrierung (10.0 Hz · Ankommen)",
        "Phase 2: Hochfahren auf Beta + Gamma-Fokus",
        "Phase 3: Fokus-Plateau (18 Hz Beta + 40 Hz Gamma)",
        "Phase 4: Sanfte Rückkehr zu Alpha (10.0 Hz)",
        "Phase 5: Weicher Ausklang",
        "Fokus-Boost beendet"
      ],
      standard: [
        "Phase 1: Alpha Einstieg (10.0 Hz · Beruhigung)",
        "Phase 2: Sanfter Übergang Alpha → Bentov (7.2 Hz)",
        "Phase 3: Focus 10 / Bentov-Resonanz (7.2 Hz)",
        "Phase 4: Absinken in tiefes Theta (4.5 Hz)",
        "Phase 5: Theta-Verankerung + Gamma-Aufbau (40 Hz)",
        "Phase 6: Kohärenz-Plateau (7.2 Hz + 40 Hz Gamma)",
        "Phase 7: Sanfte Rückkehr zu Alpha (10.0 Hz)",
        "Phase 8: Weicher Ausklang",
        "Session beendet"
      ],
      deep: [
        "Phase 1: Ruhiger Alpha-Einstieg (10.0 Hz · 7 Min)",
        "Phase 2: Übergang zu Bentov / Focus 10 (7.2 Hz)",
        "Phase 3: Focus 10 Körper-Resonanz (7.2 Hz)",
        "Phase 4: Tiefer Übergang in Theta / Delta (4.5 → 3.0 Hz)",
        "Phase 5: Tiefen-Trance Plateau (3.0 Hz Delta + 4.5 Hz Theta)",
        "Phase 6: Sanfter Aufstieg zu Bentov + Gamma (40 Hz)",
        "Phase 7: Laser-Kohärenz Plateau (7.2 Hz + 40 Hz Gamma)",
        "Phase 8: Sanfte Rückkehr zu Alpha (10.0 Hz)",
        "Phase 9: Weicher Ausklang",
        "Tiefensession beendet"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ Sicherheitshinweise & Haftungsausschluss</h2>
        <button id="btnCloseSafety" title="Verstanden & Akzeptieren">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. Nutzung auf eigene Gefahr & kein Medizinprodukt</h3>
        <ul class="howto-list">
          <li class="warn"><strong>Hobby- & Experimentier-Tool:</strong> Diese Anwendung dient ausschließlich der privaten Klang- und Frequenz-Exploration und ersetzt keine ärztliche, psychotherapeutische oder medizinische Beratung, Diagnose oder Behandlung.</li>
          <li class="warn"><strong>Eigenverantwortung:</strong> Die Nutzung erfolgt vollständig auf eigene Gefahr. Bei Unwohlsein, Schwindel, Kopfschmerzen oder innerer Unruhe die Wiedergabe sofort über <strong>STOP</strong> beenden und die Kopfhörer abnehmen.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Gesundheitliche Einschränkungen & Ausschlussgründe</h3>
        <ul class="howto-list">
          <li class="no"><strong>Epilepsie & Anfallsleiden:</strong> Bei bekannter Epilepsie, Neigung zu Krampfanfällen oder ausgeprägter neurologischer Empfindlichkeit auf rhythmische Reize darf das Tool nicht verwendet werden.</li>
          <li class="no"><strong>Herzschrittmacher & psychische Vorerkrankungen:</strong> Bei schweren psychischen Erkrankungen, akuten Krisen oder Herz-Kreislauf-Beschwerden vor der Nutzung ärztlichen Rat einholen.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Gehörschutz & Umgebungssicherheit</h3>
        <ul class="howto-list">
          <li class="no"><strong>Nicht im Straßenverkehr oder an Maschinen:</strong> Niemals beim Autofahren, Bedienen von Maschinen oder bei Tätigkeiten nutzen, die volle Reaktionsfähigkeit erfordern.</li>
          <li class="ok"><strong>Gehörschutz beachten:</strong> Lautstärke am PC und im Tool immer moderat einstellen. Zu hohe Pegel bei dauerhaften Sinustönen können das Gehör belasten oder Tinnitus begünstigen.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Hemi-Sync Kopfhörer-Setup & Technische Bedingungen</h2>
        <button id="btnCloseModal" title="Schließen (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. Hardware-Voraussetzungen (Pflicht für echte Kanaltrennung)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Kabelgebundene Stereo-Kopfhörer (Klinke oder USB-DAC):</strong> Zwingend nötig, damit linkes und rechtes Ohr komplett getrennte Signale erhalten. Erst dadurch bildet das Gehirn die Differenzfrequenz (Frequency Following Response).</li>
          <li class="no"><strong>Kein Bluetooth verwenden:</strong> Bluetooth-Codecs (SBC/AAC) komprimieren unterschiedliche linke und rechte Sinustöne per <em>Joint-Stereo</em> – das zerstört die Kanaltrennung und führt zu periodischem Pumpen oder Aussetzern.</li>
          <li class="no"><strong>Keine Lautsprecher:</strong> Im offenen Raum vermischen sich linker und rechter Schall bereits vor dem Ohr.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Windows- & Soundkarten-Check (Unverfälschtes Signal)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Mono-Audio ausschalten:</strong> Unter <em>Windows-Einstellungen → Barrierefreiheit → Audio</em> sicherstellen, dass „Mono-Audio“ deaktiviert ist.</li>
          <li class="ok"><strong>Klangverbesserungen & Raumklang deaktivieren:</strong> Unter <em>System → Sound → Ausgabegerät</em> alle Effekte (Audioverbesserungen, Windows Sonic, Dolby, Equalizer) auf <strong>Aus</strong> stellen, damit Treiber-DSP konstante Sinustöne nicht wegregelt.</li>
          <li class="ok"><strong>Standard-Abtastrate:</strong> 24 Bit / 48.000 Hz im Windows-Soundgerät läuft 1:1 synchron mit der Browser-Audio-Engine.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Optimale Nutzung im Tool</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Harte L/R-Trennung beibehalten:</strong> <em>L Layer 1 & 2</em> auf <strong>L 100</strong> und <em>R Layer 1 & 2</em> auf <strong>R 100</strong> lassen.</li>
          <li class="ok"><strong>Pink Noise als Teppich:</strong> 10–15 % Pink Noise betten die reinen Sinustöne weich ein und machen längere Sessions (wie die Auto-Sequenzen) deutlich angenehmer.</li>
          <li class="ok"><strong>Moderater Pegel:</strong> Leise bis mittlere Lautstärke genügt völlig – die Wirkung entsteht durch die Frequenzdifferenz, nicht durch hohen Schalldruck. (Wirkung der einzelnen Presets: einfach mit der Maus über die Preset-Buttons fahren.)</li>
        </ul>
      </div>
    `
  },

  en: {
    langName: "EN",
    title: "Hemi-Sync & Gateway Session Synthesizer",
    statusReady: "Status: Ready (Wired headphones recommended)",
    statusActive: "Status: Hemi-Sync stream active ({rate} Hz)",
    statusStopped: "Status: Stopped",
    btnSafety: "⚠️ Safety & Disclaimer",
    btnHowTo: "🎧 Setup & How To",
    presetsTitle: "Presets:",
    presetBentov: "Bentov / Focus 10 (7.2 Hz)",
    seqBoostBtn: "⚡ Focus Boost (12 Min)",
    seqStdBtn: "⏱ Auto Sequence (25 Min)",
    seqDeepBtn: "🌊 Deep Session (40 Min)",
    seqStopBtn: "⏹ Active (Click = Stop)",
    presetDelta: "Delta (2 Hz)",
    presetTheta: "Theta (5.5 Hz)",
    presetAlpha: "Alpha (10 Hz)",
    presetBeta: "Beta (18 Hz)",
    presetGamma: "Gamma (40 Hz)",
    pair1Label: "Pair 1 (L1 ↔ R1):",
    pair2Label: "Pair 2 (L2 ↔ R2):",
    inactiveMute: "Inactive (Mute)",
    panCenter: "Center",
    bandSync: "Synchronous (0 Hz)",
    bandDelta: "Delta (0.5–4 Hz)",
    bandBentov: "Bentov Resonance (7.2 Hz)",
    bandTheta: "Theta (4–8 Hz)",
    bandAlpha: "Alpha (8–13 Hz)",
    bandBeta: "Beta (13–35 Hz)",
    bandGamma: "Gamma (35+ Hz)",
    colLayer: "Layer",
    colFreq: "Frequency (Hz)",
    colAmp: "Volume (%)",
    colPan: "Balance (L ↔ R)",
    colMute: "Mute",
    noiseSub: "1/f Noise Bed",
    noisePan: "Stereo Center",
    ttEffectLabel: "Concrete Listening Effect",
    tooltips: {
      bentov: {
        title: "Bentov / Focus 10 Resonance",
        freq: "7.2 Hz · Earth Resonance",
        body: "Targets the 6.8–7.5 Hz range: the cardiovascular system calms enough for the aorta echo to subside, allowing the body to resonate as a standing sine wave with the Earth's field.",
        setup: "Carrier: 180.0 Hz (L) / 187.2 Hz (R) + soft octave (9%) & 14% Pink Noise",
        effect: "“Mind awake, body asleep” – deep physical heaviness and relaxation without falling asleep; sensation of a calm, steady oscillation throughout the body."
      },
      boost: {
        title: "12-Minute Focus Boost",
        freq: "12 Min · Alpha → Beta/Gamma",
        body: "Compact short session: starts with 2 min of calm 10 Hz Alpha centering, ramps up to 18 Hz Beta + 40 Hz Gamma octave for 7 min of peak alertness, and gently returns to Alpha.",
        setup: "Base 220 Hz + 440 Hz octave · 10% Pink Noise · Cosine transitions",
        effect: "Fast mental reset: clears fatigue, sharpens focus without drifting off, and provides alert clarity for concentrated work."
      },
      sequence: {
        title: "Automatic Gateway Sequencer",
        freq: "25 Min · Smooth Ramp",
        body: "Replicates the classic tape progression: 5 min Alpha entry (10 Hz) → descent to Bentov resonance (7.2 Hz) & deep Theta (4.5 Hz) → acceleration to 40 Hz Gamma → gentle return.",
        setup: "Base 180 Hz + 360 Hz octave · Starts audio automatically · Cosine smoothing",
        effect: "Guided sound journey: initial calm letting go, followed by deep physical sinking (Focus 10), a clear Gamma energy pulse, and smooth re-emergence."
      },
      deep: {
        title: "40-Minute Deep Session",
        freq: "40 Min · Full Tape Cycle",
        body: "Extended session modeled after original Monroe tape lengths: 7 min Alpha settling → 8 min Focus 10 (7.2 Hz) → 14 min deep Theta/Delta plateau (4.5 → 3.0 Hz) → 6 min Gamma coherence (40 Hz) → 5 min soft return.",
        setup: "Base 180 Hz + 360 Hz octave · 14–16% Pink Noise · Extra smooth ramps",
        effect: "Maximum physical decoupling and deep trance: gives the body ample settling time to let go completely before the awake coherence pulse begins."
      },
      delta: {
        title: "Delta State · Deep Sleep",
        freq: "2.0 Hz · Band 0.5–4 Hz",
        body: "Guides the physical body via Frequency Following Response (FFR) into a deep, sleep-like restorative state while awareness remains observant.",
        setup: "Carrier: 150.0 Hz (L) / 152.0 Hz (R) · Pair 2 muted · 15% Pink Noise",
        effect: "Strong reduction of external bodily awareness, deep inner stillness, and transition into a regenerative, drowsy deep state."
      },
      theta: {
        title: "Theta State · Meditation",
        freq: "5.5 Hz · Band 4–8 Hz",
        body: "Shifts the brain from waking Beta rhythms into a deep meditative trance state – the threshold to Focus 10 and intuitive perception.",
        setup: "Carrier: 200.0 Hz (L) / 205.5 Hz (R) · Pair 2 muted · 14% Pink Noise",
        effect: "Waking-dream relaxation with vivid internal imagery, symbols, spontaneous insights, and detached thought flow."
      },
      alpha: {
        title: "Alpha State · Reflection",
        freq: "10.0 Hz · Band 8–13 Hz",
        body: "Calms the analytical left hemisphere and builds initial stable coherence (phase and amplitude alignment) between both hemispheres.",
        setup: "Carrier: 220.0 Hz (L) / 230.0 Hz (R) · Pair 2 muted · 12% Pink Noise",
        effect: "Noticeable easing of inner restlessness and racing thoughts; a calm, composed, and centered waking state emerges."
      },
      beta: {
        title: "Beta State · Alert Focus",
        freq: "18.0 Hz · Band 13–35 Hz",
        body: "Supports active problem-solving, directed attention, and cognitive processing in an alert waking state without drowsiness.",
        setup: "Carrier: 260.0 Hz (L) / 278.0 Hz (R) · Pair 2 muted · 10% Pink Noise",
        effect: "Alert mental presence, clearer concentration on tasks, and active, structured thinking."
      },
      gamma: {
        title: "Gamma State · Laser Coherence",
        freq: "40.0 Hz · Band 35+ Hz",
        body: "Following the 'lamp vs. laser' principle: focuses brain energy into a narrow high-frequency band for heightened perception and synchronized peak activity.",
        setup: "Carrier: 320.0 Hz (L) / 360.0 Hz (R) · Pair 2 muted · 12% Pink Noise",
        effect: "Sensation of razor-sharp alertness (“laser focus”), heightened mental energy, and synchronized clarity."
      }
    },
    seqPhases: {
      boost: [
        "Phase 1: Alpha Centering (10.0 Hz · Settling in)",
        "Phase 2: Ramping up to Beta + Gamma Focus",
        "Phase 3: Focus Plateau (18 Hz Beta + 40 Hz Gamma)",
        "Phase 4: Gentle Return to Alpha (10.0 Hz)",
        "Phase 5: Soft Fade-out",
        "Focus Boost finished"
      ],
      standard: [
        "Phase 1: Alpha Entry (10.0 Hz · Calming)",
        "Phase 2: Smooth Transition Alpha → Bentov (7.2 Hz)",
        "Phase 3: Focus 10 / Bentov Resonance (7.2 Hz)",
        "Phase 4: Descent into Deep Theta (4.5 Hz)",
        "Phase 5: Theta Anchoring + Gamma Buildup (40 Hz)",
        "Phase 6: Coherence Plateau (7.2 Hz + 40 Hz Gamma)",
        "Phase 7: Gentle Return to Alpha (10.0 Hz)",
        "Phase 8: Soft Fade-out",
        "Session finished"
      ],
      deep: [
        "Phase 1: Calm Alpha Entry (10.0 Hz · 7 Min)",
        "Phase 2: Transition to Bentov / Focus 10 (7.2 Hz)",
        "Phase 3: Focus 10 Body Resonance (7.2 Hz)",
        "Phase 4: Deep Descent into Theta / Delta (4.5 → 3.0 Hz)",
        "Phase 5: Deep Trance Plateau (3.0 Hz Delta + 4.5 Hz Theta)",
        "Phase 6: Gentle Ascent to Bentov + Gamma (40 Hz)",
        "Phase 7: Laser Coherence Plateau (7.2 Hz + 40 Hz Gamma)",
        "Phase 8: Gentle Return to Alpha (10.0 Hz)",
        "Phase 9: Soft Fade-out",
        "Deep Session finished"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ Safety Instructions & Disclaimer</h2>
        <button id="btnCloseSafety" title="Understood & Accept">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. Use at Your Own Risk & Not a Medical Device</h3>
        <ul class="howto-list">
          <li class="warn"><strong>Hobby & Experimental Tool:</strong> This application is intended solely for private sound and frequency exploration and does not replace medical, psychotherapeutic, or clinical advice, diagnosis, or treatment.</li>
          <li class="warn"><strong>Personal Responsibility:</strong> Use is entirely at your own risk. If you experience discomfort, dizziness, headaches, or restlessness, stop playback immediately via <strong>STOP</strong> and remove your headphones.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Health Restrictions & Contraindications</h3>
        <ul class="howto-list">
          <li class="no"><strong>Epilepsy & Seizure Disorders:</strong> Do not use this tool if you have known epilepsy, a history of seizures, or heightened neurological sensitivity to rhythmic stimuli.</li>
          <li class="no"><strong>Pacemakers & Psychiatric Conditions:</strong> Consult a physician before use if you have severe psychiatric conditions, acute crises, or cardiovascular disorders.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Hearing Protection & Environmental Safety</h3>
        <ul class="howto-list">
          <li class="no"><strong>Do Not Use While Driving or Operating Machinery:</strong> Never use while driving, operating machinery, or performing tasks requiring full reaction capability.</li>
          <li class="ok"><strong>Protect Your Hearing:</strong> Always keep PC and tool volume at moderate levels. Excessive volume with continuous sine tones can strain hearing or trigger tinnitus.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Hemi-Sync Headphone Setup & Technical Requirements</h2>
        <button id="btnCloseModal" title="Close (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. Hardware Requirements (Mandatory for True Channel Separation)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Wired Stereo Headphones (3.5 mm Jack or USB DAC):</strong> Essential so left and right ears receive completely isolated signals, enabling the brain to generate the Frequency Following Response (FFR).</li>
          <li class="no"><strong>Do Not Use Bluetooth:</strong> Bluetooth codecs (SBC/AAC) compress differing left and right sine tones via <em>Joint Stereo</em> – destroying channel separation and causing periodic pumping or dropouts.</li>
          <li class="no"><strong>No Loudspeakers:</strong> In open air, left and right sound waves mix before reaching your ears.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Windows & Sound Card Check (Unaltered Signal)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Disable Mono Audio:</strong> Under <em>Windows Settings → Accessibility → Audio</em>, ensure “Mono audio” is turned off.</li>
          <li class="ok"><strong>Disable Audio Enhancements & Spatial Sound:</strong> Under <em>System → Sound → Output device</em>, set all effects (Audio Enhancements, Windows Sonic, Dolby, Equalizer) to <strong>Off</strong> so driver DSP does not attenuate steady sine waves.</li>
          <li class="ok"><strong>Standard Sample Rate:</strong> 24-bit / 48,000 Hz in Windows sound settings runs 1:1 in sync with the browser audio engine.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Optimal Usage in the Tool</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Keep Hard L/R Separation:</strong> Leave <em>L Layer 1 & 2</em> at <strong>L 100</strong> and <em>R Layer 1 & 2</em> at <strong>R 100</strong>.</li>
          <li class="ok"><strong>Pink Noise Bed:</strong> 10–15% Pink Noise softens pure sine tones and makes longer sessions (such as Auto Sequences) significantly more comfortable.</li>
          <li class="ok"><strong>Moderate Volume:</strong> Low to medium volume is completely sufficient – the effect comes from frequency difference, not high sound pressure. (Hover over preset buttons to view their specific effects.)</li>
        </ul>
      </div>
    `
  },

  es: {
    langName: "ES",
    title: "Sintetizador de Sesiones Hemi-Sync y Gateway",
    statusReady: "Estado: Listo (se recomiendan auriculares con cable)",
    statusActive: "Estado: Flujo Hemi-Sync activo ({rate} Hz)",
    statusStopped: "Estado: Detenido",
    btnSafety: "⚠️ Seguridad y Aviso Legal",
    btnHowTo: "🎧 Configuración y Guía",
    presetsTitle: "Preajustes:",
    presetBentov: "Bentov / Focus 10 (7.2 Hz)",
    seqBoostBtn: "⚡ Impulso de Enfoque (12 min)",
    seqStdBtn: "⏱ Secuencia Auto (25 min)",
    seqDeepBtn: "🌊 Sesión Profunda (40 min)",
    seqStopBtn: "⏹ Activo (Clic = Detener)",
    presetDelta: "Delta (2 Hz)",
    presetTheta: "Theta (5.5 Hz)",
    presetAlpha: "Alfa (10 Hz)",
    presetBeta: "Beta (18 Hz)",
    presetGamma: "Gamma (40 Hz)",
    pair1Label: "Par 1 (L1 ↔ R1):",
    pair2Label: "Par 2 (L2 ↔ R2):",
    inactiveMute: "Inactivo (Mute)",
    panCenter: "Centro",
    bandSync: "Síncrono (0 Hz)",
    bandDelta: "Delta (0.5–4 Hz)",
    bandBentov: "Resonancia Bentov (7.2 Hz)",
    bandTheta: "Theta (4–8 Hz)",
    bandAlpha: "Alfa (8–13 Hz)",
    bandBeta: "Beta (13–35 Hz)",
    bandGamma: "Gamma (35+ Hz)",
    colLayer: "Capa",
    colFreq: "Frecuencia (Hz)",
    colAmp: "Volumen (%)",
    colPan: "Balance (L ↔ R)",
    colMute: "Mute",
    noiseSub: "Colchón de ruido 1/f",
    noisePan: "Centro estéreo",
    ttEffectLabel: "Efecto concreto al escuchar",
    tooltips: {
      bentov: {
        title: "Resonancia Bentov / Focus 10",
        freq: "7.2 Hz · Resonancia Terrestre",
        body: "Apunta al rango de 6.8–7.5 Hz: el sistema cardiovascular se calma lo suficiente para que el eco de la aorta disminuya y el cuerpo resuene como una onda estacionaria con el campo terrestre.",
        setup: "Portadora: 180.0 Hz (L) / 187.2 Hz (R) + octava suave (9%) y 14% ruido rosa",
        effect: "«Cuerpo dormido, mente despierta» – profunda pesadez física y relajación sin quedarse dormido; sensación de vibración tranquila y uniforme en todo el cuerpo."
      },
      boost: {
        title: "Impulso de Enfoque de 12 Minutos",
        freq: "12 min · Alfa → Beta/Gamma",
        body: "Sesión corta de reinicio: comienza 2 min en Alfa (10 Hz) para centrarse, sube a Beta (18 Hz) + octava Gamma (40 Hz) durante 7 min de máxima concentración y regresa suavemente a Alfa.",
        setup: "Base 220 Hz + octava 440 Hz · 10% ruido rosa · Transiciones coseno",
        effect: "Reinicio mental rápido: despeja el cansancio, concentra la atención sin divagar y aporta claridad alerta para trabajar."
      },
      sequence: {
        title: "Secuenciador Automático Gateway",
        freq: "25 min · Rampa Suave",
        body: "Reproduce la progresión clásica de las cintas: 5 min de entrada Alfa (10 Hz) → descenso a resonancia Bentov (7.2 Hz) y Theta profundo (4.5 Hz) → aceleración a 40 Hz Gamma → retorno.",
        setup: "Base 180 Hz + octava 360 Hz · Inicio automático · Suavizado coseno",
        effect: "Viaje sonoro guiado: primero liberación tranquila, luego inmersión física profunda (Focus 10), seguida de un pulso claro de energía Gamma y retorno suave."
      },
      deep: {
        title: "Sesión Profunda de 40 Minutos",
        freq: "40 min · Ciclo Completo",
        body: "Sesión extendida basada en la duración original de las cintas Monroe: 7 min en Alfa → 8 min Focus 10 (7.2 Hz) → 14 min meseta profunda Theta/Delta (4.5 → 3.0 Hz) → 6 min Gamma (40 Hz) → 5 min retorno.",
        setup: "Base 180 Hz + octava 360 Hz · 14–16% ruido rosa · Rampas ultrasuaves",
        effect: "Máxima desvinculación física y trance profundo: da al cuerpo tiempo suficiente para soltarse por completo antes del impulso de coherencia despierta."
      },
      delta: {
        title: "Estado Delta · Sueño Profundo",
        freq: "2.0 Hz · Banda 0.5–4 Hz",
        body: "Conduce el cuerpo físico mediante la Respuesta de Seguimiento de Frecuencia (FFR) a un estado de reposo profundo similar al sueño, manteniendo la consciencia observadora.",
        setup: "Portadora: 150.0 Hz (L) / 152.0 Hz (R) · Par 2 silenciado · 15% ruido rosa",
        effect: "Fuerte reducción de la percepción corporal externa, quietud interior profunda y transición hacia un estado regenerativo."
      },
      theta: {
        title: "Estado Theta · Meditación",
        freq: "5.5 Hz · Banda 4–8 Hz",
        body: "Lleva al cerebro desde el ritmo Beta despierto hacia un estado de trance meditativo profundo, el umbral hacia Focus 10 y la percepción intuitiva.",
        setup: "Portadora: 200.0 Hz (L) / 205.5 Hz (R) · Par 2 silenciado · 14% ruido rosa",
        effect: "Relajación de ensueño consciente con imágenes internas vívidas, símbolos, ideas espontáneas y flujo mental libre."
      },
      alpha: {
        title: "Estado Alfa · Reflexión",
        freq: "10.0 Hz · Banda 8–13 Hz",
        body: "Calma el hemisferio izquierdo analítico y establece una primera coherencia estable (sincronía de frecuencia y amplitud) entre ambos hemisferios.",
        setup: "Portadora: 220.0 Hz (L) / 230.0 Hz (R) · Par 2 silenciado · 12% ruido rosa",
        effect: "Disminución notable de la inquietud interna y los pensamientos acelerados; surge un estado despierto tranquilo y centrado."
      },
      beta: {
        title: "Estado Beta · Enfoque Alerta",
        freq: "18.0 Hz · Banda 13–35 Hz",
        body: "Favorece la resolución activa de problemas, la atención dirigida y el procesamiento cognitivo en estado despierto sin somnolencia.",
        setup: "Portadora: 260.0 Hz (L) / 278.0 Hz (R) · Par 2 silenciado · 10% ruido rosa",
        effect: "Presencia mental despierta, concentración más nítida en las tareas y pensamiento activo y estructurado."
      },
      gamma: {
        title: "Estado Gamma · Coherencia Láser",
        freq: "40.0 Hz · Banda 35+ Hz",
        body: "Según el principio «lámpara frente a láser»: concentra la energía cerebral en una banda estrecha de alta frecuencia para mayor percepción y actividad sincronizada.",
        setup: "Portadora: 320.0 Hz (L) / 360.0 Hz (R) · Par 2 silenciado · 12% ruido rosa",
        effect: "Sensación de lucidez afilada («enfoque láser»), mayor energía mental y claridad sincronizada."
      }
    },
    seqPhases: {
      boost: [
        "Fase 1: Centrado Alfa (10.0 Hz · Inicio)",
        "Fase 2: Subida hacia enfoque Beta + Gamma",
        "Fase 3: Meseta de enfoque (18 Hz Beta + 40 Hz Gamma)",
        "Fase 4: Retorno suave a Alfa (10.0 Hz)",
        "Fase 5: Desvanecimiento suave",
        "Impulso de enfoque finalizado"
      ],
      standard: [
        "Fase 1: Entrada Alfa (10.0 Hz · Calma)",
        "Fase 2: Transición suave Alfa → Bentov (7.2 Hz)",
        "Fase 3: Focus 10 / Resonancia Bentov (7.2 Hz)",
        "Fase 4: Descenso a Theta profundo (4.5 Hz)",
        "Fase 5: Anclaje Theta + subida Gamma (40 Hz)",
        "Fase 6: Meseta de coherencia (7.2 Hz + 40 Hz Gamma)",
        "Fase 7: Retorno suave a Alfa (10.0 Hz)",
        "Fase 8: Desvanecimiento suave",
        "Sesión finalizada"
      ],
      deep: [
        "Fase 1: Entrada Alfa tranquila (10.0 Hz · 7 min)",
        "Fase 2: Transición a Bentov / Focus 10 (7.2 Hz)",
        "Fase 3: Resonancia corporal Focus 10 (7.2 Hz)",
        "Fase 4: Descenso profundo a Theta / Delta (4.5 → 3.0 Hz)",
        "Fase 5: Meseta de trance profundo (3.0 Hz Delta + 4.5 Hz Theta)",
        "Fase 6: Ascenso suave a Bentov + Gamma (40 Hz)",
        "Fase 7: Meseta de coherencia láser (7.2 Hz + 40 Hz Gamma)",
        "Fase 8: Retorno suave a Alfa (10.0 Hz)",
        "Fase 9: Desvanecimiento suave",
        "Sesión profunda finalizada"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ Instrucciones de Seguridad y Exención de Responsabilidad</h2>
        <button id="btnCloseSafety" title="Entendido y Aceptar">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. Uso bajo su propio riesgo · No es un dispositivo médico</h3>
        <ul class="howto-list">
          <li class="warn"><strong>Herramienta experimental y recreativa:</strong> Esta aplicación está destinada exclusivamente a la exploración privada de sonido y frecuencias, y no sustituye el consejo, diagnóstico o tratamiento médico o psicoterapéutico.</li>
          <li class="warn"><strong>Responsabilidad personal:</strong> El uso es totalmente bajo su propio riesgo. Si siente mareos, dolor de cabeza o malestar, detenga inmediatamente la reproducción con <strong>STOP</strong> y quítese los auriculares.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Restricciones de salud y contraindicaciones</h3>
        <ul class="howto-list">
          <li class="no"><strong>Epilepsia y trastornos convulsivos:</strong> No utilice esta herramienta si padece epilepsia, tendencia a convulsiones o alta sensibilidad neurológica a estímulos rítmicos.</li>
          <li class="no"><strong>Marcapasos y afecciones psiquiátricas:</strong> Consulte a un médico antes de usarla si padece trastornos psiquiátricos graves o afecciones cardiovasculares.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Protección auditiva y seguridad del entorno</h3>
        <ul class="howto-list">
          <li class="no"><strong>No usar al conducir ni manejar maquinaria:</strong> Nunca lo utilice mientras conduce o realiza tareas que requieran plena capacidad de reacción.</li>
          <li class="ok"><strong>Cuide su audición:</strong> Mantenga siempre un volumen moderado. Un nivel excesivo con tonos senoidales continuos puede fatigar el oído.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Configuración de Auriculares Hemi-Sync y Requisitos Técnicos</h2>
        <button id="btnCloseModal" title="Cerrar (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. Requisitos de hardware (obligatorio para separación real de canales)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Auriculares estéreo con cable (jack 3.5 mm o DAC USB):</strong> Imprescindibles para que el oído izquierdo y derecho reciban señales aisladas y el cerebro genere la Respuesta de Seguimiento de Frecuencia (FFR).</li>
          <li class="no"><strong>No usar Bluetooth:</strong> Los códecs Bluetooth (SBC/AAC) comprimen tonos distintos por canal mediante <em>Joint-Stereo</em>, destruyendo la separación estéreo.</li>
          <li class="no"><strong>Sin altavoces:</strong> En el aire abierto las ondas izquierda y derecha se mezclan antes de llegar al oído.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Verificación de Windows y tarjeta de sonido</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Desactivar audio mono:</strong> En <em>Configuración de Windows → Accesibilidad → Audio</em>, asegúrese de que «Audio mono» esté desactivado.</li>
          <li class="ok"><strong>Desactivar mejoras de audio y sonido espacial:</strong> En <em>Sistema → Sonido → Dispositivo de salida</em>, ponga todos los efectos (Windows Sonic, Dolby, ecualizador) en <strong>Desactivado</strong>.</li>
          <li class="ok"><strong>Frecuencia de muestreo estándar:</strong> 24 bits / 48.000 Hz en Windows funciona sincronizado 1:1 con el motor de audio del navegador.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Uso óptimo dentro de la herramienta</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Mantener separación dura L/R:</strong> Deje <em>L Layer 1 & 2</em> en <strong>L 100</strong> y <em>R Layer 1 & 2</em> en <strong>R 100</strong>.</li>
          <li class="ok"><strong>Ruido rosa como base:</strong> Un 10–15% de ruido rosa suaviza los tonos puros y hace más cómodas las sesiones largas.</li>
          <li class="ok"><strong>Volumen moderado:</strong> Un volumen bajo o medio es suficiente; el efecto surge de la diferencia de frecuencias, no de la presión sonora.</li>
        </ul>
      </div>
    `
  },

  fr: {
    langName: "FR",
    title: "Synthétiseur de Sessions Hemi-Sync & Gateway",
    statusReady: "Statut : Prêt (casque filaire recommandé)",
    statusActive: "Statut : Flux Hemi-Sync actif ({rate} Hz)",
    statusStopped: "Statut : Arrêté",
    btnSafety: "⚠️ Sécurité & Avertissement",
    btnHowTo: "🎧 Configuration & Guide",
    presetsTitle: "Préréglages :",
    presetBentov: "Bentov / Focus 10 (7.2 Hz)",
    seqBoostBtn: "⚡ Boost Focus (12 min)",
    seqStdBtn: "⏱ Séquence Auto (25 min)",
    seqDeepBtn: "🌊 Session Profonde (40 min)",
    seqStopBtn: "⏹ Actif (Clic = Stop)",
    presetDelta: "Delta (2 Hz)",
    presetTheta: "Thêta (5.5 Hz)",
    presetAlpha: "Alpha (10 Hz)",
    presetBeta: "Bêta (18 Hz)",
    presetGamma: "Gamma (40 Hz)",
    pair1Label: "Paire 1 (L1 ↔ R1) :",
    pair2Label: "Paire 2 (L2 ↔ R2) :",
    inactiveMute: "Inactif (Mute)",
    panCenter: "Centre",
    bandSync: "Synchrone (0 Hz)",
    bandDelta: "Delta (0.5–4 Hz)",
    bandBentov: "Résonance Bentov (7.2 Hz)",
    bandTheta: "Thêta (4–8 Hz)",
    bandAlpha: "Alpha (8–13 Hz)",
    bandBeta: "Bêta (13–35 Hz)",
    bandGamma: "Gamma (35+ Hz)",
    colLayer: "Couche",
    colFreq: "Fréquence (Hz)",
    colAmp: "Volume (%)",
    colPan: "Balance (L ↔ R)",
    colMute: "Mute",
    noiseSub: "Tapis de bruit 1/f",
    noisePan: "Centre stéréo",
    ttEffectLabel: "Effet concret à l'écoute",
    tooltips: {
      bentov: {
        title: "Résonance Bentov / Focus 10",
        freq: "7.2 Hz · Résonance Terrestre",
        body: "Cible la plage de 6.8–7.5 Hz : le système cardiovasculaire s'apaise suffisamment pour que l'écho de l'aorte s'estompe et que le corps résonne comme une onde stationnaire avec le champ terrestre.",
        setup: "Porteuse : 180.0 Hz (L) / 187.2 Hz (R) + octave douce (9%) et 14% bruit rose",
        effect: "« Corps endormi, esprit éveillé » – lourdeur physique profonde et détente sans s'endormir ; sensation d'oscillation calme et régulière dans tout le corps."
      },
      boost: {
        title: "Boost Focus de 12 Minutes",
        freq: "12 min · Alpha → Bêta/Gamma",
        body: "Session courte de recentrage : 2 min en Alpha (10 Hz) pour se poser, montée vers Bêta (18 Hz) + octave Gamma (40 Hz) pendant 7 min de concentration maximale, puis retour doux en Alpha.",
        setup: "Base 220 Hz + octave 440 Hz · 10% bruit rose · Transitions cosinus",
        effect: "Réinitialisation mentale rapide : dissipe la fatigue, focalise l'attention sans somnolence et procure une clarté alerte pour travailler."
      },
      sequence: {
        title: "Séquenceur Automatique Gateway",
        freq: "25 min · Rampe Douce",
        body: "Reproduit la progression classique des bandes : 5 min d'entrée Alpha (10 Hz) → descente vers la résonance Bentov (7.2 Hz) et Thêta profond (4.5 Hz) → accélération à 40 Hz Gamma → retour.",
        setup: "Base 180 Hz + octave 360 Hz · Démarrage audio auto · Lissage cosinus",
        effect: "Voyage sonore guidé : lâcher-prise initial, puis immersion physique profonde (Focus 10), suivie d'une impulsion claire d'énergie Gamma et d'un retour en douceur."
      },
      deep: {
        title: "Session Profonde de 40 Minutes",
        freq: "40 min · Cycle Complet",
        body: "Session étendue calquée sur la durée des bandes Monroe originales : 7 min Alpha → 8 min Focus 10 (7.2 Hz) → 14 min plateau profond Thêta/Delta (4.5 → 3.0 Hz) → 6 min Gamma (40 Hz) → 5 min retour.",
        setup: "Base 180 Hz + octave 360 Hz · 14–16% bruit rose · Rampes ultra-douces",
        effect: "Découplage physique maximal et transe profonde : laisse au corps le temps nécessaire pour relâcher toute tension avant l'impulsion de cohérence éveillée."
      },
      delta: {
        title: "État Delta · Sommeil Profond",
        freq: "2.0 Hz · Bande 0.5–4 Hz",
        body: "Amène le corps physique via la réponse d'entraînement fréquentiel (FFR) dans un état de repos profond proche du sommeil, tout en gardant une conscience observatrice.",
        setup: "Porteuse : 150.0 Hz (L) / 152.0 Hz (R) · Paire 2 muette · 15% bruit rose",
        effect: "Forte diminution des perceptions corporelles externes, calme intérieur profond et transition vers un état profond régénérateur."
      },
      theta: {
        title: "État Thêta · Méditation",
        freq: "5.5 Hz · Bande 4–8 Hz",
        body: "Fait passer le cerveau du rythme Bêta éveillé à un état de transe méditative profonde – le seuil vers Focus 10 et la perception intuitive.",
        setup: "Porteuse : 200.0 Hz (L) / 205.5 Hz (R) · Paire 2 muette · 14% bruit rose",
        effect: "Relaxation de type rêve éveillé avec imagerie intérieure vive, symboles, intuitions spontanées et flux de pensées détaché."
      },
      alpha: {
        title: "État Alpha · Réflexion",
        freq: "10.0 Hz · Bande 8–13 Hz",
        body: "Apaise l'hémisphère gauche analytique et établit une première cohérence stable (synchronisation en fréquence et amplitude) entre les deux hémisphères.",
        setup: "Porteuse : 220.0 Hz (L) / 230.0 Hz (R) · Paire 2 muette · 12% bruit rose",
        effect: "Apaisement notable de l'agitation intérieure et du flot de pensées ; un état d'éveil calme, posé et centré s'installe."
      },
      beta: {
        title: "État Bêta · Concentration Active",
        freq: "18.0 Hz · Bande 13–35 Hz",
        body: "Soutient la résolution active de problèmes, l'attention dirigée et le traitement cognitif à l'état éveillé sans somnolence.",
        setup: "Porteuse : 260.0 Hz (L) / 278.0 Hz (R) · Paire 2 muette · 10% bruit rose",
        effect: "Présence mentale vive, concentration plus nette sur les tâches et pensée active et structurée."
      },
      gamma: {
        title: "État Gamma · Cohérence Laser",
        freq: "40.0 Hz · Bande 35+ Hz",
        body: "Selon le principe « lampe vs laser » : concentre l'énergie cérébrale dans une bande étroite à haute fréquence pour une perception accrue et une activité synchronisée.",
        setup: "Porteuse : 320.0 Hz (L) / 360.0 Hz (R) · Paire 2 muette · 12% bruit rose",
        effect: "Sensation d'éveil ultra-net (« focus laser »), d'énergie mentale accrue et de clarté synchronisée."
      }
    },
    seqPhases: {
      boost: [
        "Phase 1 : Centrage Alpha (10.0 Hz · Installation)",
        "Phase 2 : Montée vers focus Bêta + Gamma",
        "Phase 3 : Plateau Focus (18 Hz Bêta + 40 Hz Gamma)",
        "Phase 4 : Retour doux vers Alpha (10.0 Hz)",
        "Phase 5 : Extinction progressive",
        "Boost Focus terminé"
      ],
      standard: [
        "Phase 1 : Entrée Alpha (10.0 Hz · Apaisement)",
        "Phase 2 : Transition douce Alpha → Bentov (7.2 Hz)",
        "Phase 3 : Focus 10 / Résonance Bentov (7.2 Hz)",
        "Phase 4 : Descente vers Thêta profond (4.5 Hz)",
        "Phase 5 : Ancrage Thêta + montée Gamma (40 Hz)",
        "Phase 6 : Plateau de cohérence (7.2 Hz + 40 Hz Gamma)",
        "Phase 7 : Retour doux vers Alpha (10.0 Hz)",
        "Phase 8 : Extinction progressive",
        "Session terminée"
      ],
      deep: [
        "Phase 1 : Entrée Alpha calme (10.0 Hz · 7 min)",
        "Phase 2 : Transition vers Bentov / Focus 10 (7.2 Hz)",
        "Phase 3 : Résonance corporelle Focus 10 (7.2 Hz)",
        "Phase 4 : Descente profonde vers Thêta / Delta (4.5 → 3.0 Hz)",
        "Phase 5 : Plateau de transe profonde (3.0 Hz Delta + 4.5 Hz Thêta)",
        "Phase 6 : Remontée douce vers Bentov + Gamma (40 Hz)",
        "Phase 7 : Plateau de cohérence laser (7.2 Hz + 40 Hz Gamma)",
        "Phase 8 : Retour doux vers Alpha (10.0 Hz)",
        "Phase 9 : Extinction progressive",
        "Session profonde terminée"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ Consignes de Sécurité & Clause de Non-Responsabilité</h2>
        <button id="btnCloseSafety" title="Compris et Accepter">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. Utilisation à vos propres risques · Pas un dispositif médical</h3>
        <ul class="howto-list">
          <li class="warn"><strong>Outil expérimental et de loisir :</strong> Cette application est destinée uniquement à l'exploration privée des sons et fréquences et ne remplace aucun avis, diagnostic ou traitement médical ou psychothérapeutique.</li>
          <li class="warn"><strong>Responsabilité personnelle :</strong> L'utilisation s'effectue entièrement à vos propres risques. En cas d'inconfort, de vertiges ou de maux de tête, arrêtez immédiatement via <strong>STOP</strong> et retirez votre casque.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Restrictions de santé et contre-indications</h3>
        <ul class="howto-list">
          <li class="no"><strong>Épilepsie et troubles convulsifs :</strong> N'utilisez pas cet outil en cas d'épilepsie connue, d'antécédents de convulsions ou de sensibilité neurologique aux stimuli rythmiques.</li>
          <li class="no"><strong>Stimulateurs cardiaques et troubles psychiatriques :</strong> Consultez un médecin avant utilisation en cas de troubles psychiatriques sévères ou cardiovasculaires.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Protection auditive et sécurité</h3>
        <ul class="howto-list">
          <li class="no"><strong>Ne pas utiliser en conduisant ou sur machines :</strong> Ne jamais utiliser au volant ou lors de tâches nécessitant toute votre vigilance.</li>
          <li class="ok"><strong>Protégez votre audition :</strong> Réglez toujours un volume modéré. Un niveau sonore trop élevé sur des ondes sinusoïdales continues peut fatiguer l'audition.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Configuration Casque Hemi-Sync & Conditions Techniques</h2>
        <button id="btnCloseModal" title="Fermer (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. Matériel requis (indispensable pour une vraie séparation des canaux)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Casque stéréo filaire (jack 3.5 mm ou DAC USB) :</strong> Indispensable pour que l'oreille gauche et l'oreille droite reçoivent des signaux isolés, permettant au cerveau de générer la réponse FFR.</li>
          <li class="no"><strong>Ne pas utiliser de Bluetooth :</strong> Les codecs Bluetooth (SBC/AAC) compressent les sinusoïdes gauche et droite via <em>Joint-Stereo</em>, ce qui détruit la séparation des canaux.</li>
          <li class="no"><strong>Pas de haut-parleurs :</strong> En champ libre, les sons gauche et droit se mélangent avant d'atteindre les oreilles.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Vérification Windows & carte son</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Désactiver l'audio mono :</strong> Dans <em>Paramètres Windows → Accessibilité → Audio</em>, vérifiez que « Audio mono » est désactivé.</li>
          <li class="ok"><strong>Désactiver les améliorations audio et le son spatial :</strong> Dans <em>Système → Son → Périphérique de sortie</em>, réglez tous les effets (Windows Sonic, Dolby, égaliseur) sur <strong>Désactivé</strong>.</li>
          <li class="ok"><strong>Fréquence d'échantillonnage standard :</strong> 24 bits / 48 000 Hz sous Windows fonctionne en synchronisation 1:1 avec le moteur audio du navigateur.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Utilisation optimale dans l'outil</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Conserver la séparation stricte L/R :</strong> Laissez <em>L Layer 1 & 2</em> sur <strong>L 100</strong> et <em>R Layer 1 & 2</em> sur <strong>R 100</strong>.</li>
          <li class="ok"><strong>Bruit rose en arrière-plan :</strong> 10 à 15 % de bruit rose adoucissent les sons purs et rendent les longues sessions bien plus agréables.</li>
          <li class="ok"><strong>Volume modéré :</strong> Un volume faible à moyen suffit amplement : l'effet provient de l'écart de fréquence, non de la pression acoustique.</li>
        </ul>
      </div>
    `
  },

  ru: {
    langName: "RU",
    title: "Синтезатор сессий Hemi-Sync и Gateway",
    statusReady: "Статус: Готов (рекомендуются проводные наушники)",
    statusActive: "Статус: Поток Hemi-Sync активен ({rate} Гц)",
    statusStopped: "Статус: Остановлено",
    btnSafety: "⚠️ Безопасность и отказ от ответственности",
    btnHowTo: "🎧 Настройка и инструкция",
    presetsTitle: "Пресеты:",
    presetBentov: "Бентов / Фокус 10 (7.2 Гц)",
    seqBoostBtn: "⚡ Фокус-буст (12 мин)",
    seqStdBtn: "⏱ Авто-секвенция (25 мин)",
    seqDeepBtn: "🌊 Глубокая сессия (40 мин)",
    seqStopBtn: "⏹ Активно (клик = стоп)",
    presetDelta: "Дельта (2 Гц)",
    presetTheta: "Тета (5.5 Гц)",
    presetAlpha: "Альфа (10 Гц)",
    presetBeta: "Бета (18 Гц)",
    presetGamma: "Гамма (40 Гц)",
    pair1Label: "Пара 1 (L1 ↔ R1):",
    pair2Label: "Пара 2 (L2 ↔ R2):",
    inactiveMute: "Неактивно (Mute)",
    panCenter: "Центр",
    bandSync: "Синхронно (0 Гц)",
    bandDelta: "Дельта (0.5–4 Гц)",
    bandBentov: "Резонанс Бентова (7.2 Гц)",
    bandTheta: "Тета (4–8 Гц)",
    bandAlpha: "Альфа (8–13 Гц)",
    bandBeta: "Бета (13–35 Гц)",
    bandGamma: "Гамма (35+ Гц)",
    colLayer: "Слой",
    colFreq: "Частота (Гц)",
    colAmp: "Громкость (%)",
    colPan: "Баланс (L ↔ R)",
    colMute: "Mute",
    noiseSub: "1/f Розовый шум",
    noisePan: "Стерео центр",
    ttEffectLabel: "Эффект при прослушивании",
    tooltips: {
      bentov: {
        title: "Резонанс Бентова / Фокус 10",
        freq: "7.2 Гц · Резонанс Земли",
        body: "Нацелен на диапазон 6.8–7.5 Гц: сердечно-сосудистая система успокаивается настолько, что эхо аорты затухает, и тело резонирует как стоячая синусоида с полем Земли.",
        setup: "Несущая: 180.0 Гц (L) / 187.2 Гц (R) + мягкая октава (9%) и 14% розового шума",
        effect: "«Тело спит, разум бодрствует» — глубокая физическая тяжесть и расслабление без засыпания; ощущение ровной, спокойной вибрации во всём теле."
      },
      boost: {
        title: "12-минутный Фокус-буст",
        freq: "12 мин · Альфа → Бета/Гамма",
        body: "Короткая сессия для перезагрузки: 2 мин спокойного Альфа (10 Гц), затем 7 мин Бета (18 Гц) + Гамма-октава (40 Гц) для пиковой концентрации и мягкий возврат к Альфа.",
        setup: "База 220 Гц + октава 440 Гц · 10% розового шума · Косинусные переходы",
        effect: "Быстрая ментальная перезагрузка: снимает усталость, собирает внимание без ухода в сонливость и даёт ясную концентрацию для работы."
      },
      sequence: {
        title: "Автоматический секвенсор Gateway",
        freq: "25 мин · Плавная рампа",
        body: "Воспроизводит классический цикл кассет Gateway: 5 мин Альфа (10 Гц) → снижение до резонанса Бентова (7.2 Гц) и глубокой Теты (4.5 Гц) → импульс Гамма (40 Гц) → возврат.",
        setup: "База 180 Гц + октава 360 Гц · Автозапуск звука · Косинусное сглаживание",
        effect: "Направленное звуковое путешествие: сначала спокойное отпускание, затем глубокое погружение тела (Фокус 10), ясный импульс Гаммы и мягкое возвращение."
      },
      deep: {
        title: "40-минутная глубокая сессия",
        freq: "40 мин · Полный цикл",
        body: "Расширенная сессия по длительности оригинальных кассет Монро: 7 мин Альфа → 8 мин Фокус 10 (7.2 Гц) → 14 мин глубокое плато Тета/Дельта (4.5 → 3.0 Гц) → 6 мин Гамма (40 Гц) → 5 мин возврат.",
        setup: "База 180 Гц + октава 360 Гц · 14–16% розового шума · Сверхплавные переходы",
        effect: "Максимальное физическое отключение и глубокий транс: даёт телу достаточно времени для полного расслабления перед фазой высокой когерентности."
      },
      delta: {
        title: "Дельта-состояние · Глубокий сон",
        freq: "2.0 Гц · Диапазон 0.5–4 Гц",
        body: "Переводит физическое тело через реакцию следования частоте (FFR) в глубокое состояние покоя, подобное сну, при сохранении наблюдающего сознания.",
        setup: "Несущая: 150.0 Гц (L) / 152.0 Гц (R) · Пара 2 отключена · 15% розового шума",
        effect: "Сильное снижение телесных ощущений, глубокая внутренняя тишина и переход в восстановительное глубокое состояние."
      },
      theta: {
        title: "Тета-состояние · Медитация",
        freq: "5.5 Гц · Диапазон 4–8 Гц",
        body: "Переводит мозг из бодрствующего Бета-ритма в глубокий медитативный транс — порог к Фокусу 10 и интуитивному восприятию.",
        setup: "Несущая: 200.0 Гц (L) / 205.5 Гц (R) · Пара 2 отключена · 14% розового шума",
        effect: "Расслабление на границе сна с яркими внутренними образами, символами, спонтанными идеями и свободным потоком мыслей."
      },
      alpha: {
        title: "Альфа-состояние · Рефлексия",
        freq: "10.0 Гц · Диапазон 8–13 Гц",
        body: "Успокаивает аналитическое левое полушарие и формирует стабильную когерентность (синхронность частоты и амплитуды) между полушариями.",
        setup: "Несущая: 220.0 Гц (L) / 230.0 Гц (R) · Пара 2 отключена · 12% розового шума",
        effect: "Заметное снижение внутреннего напряжения и потока мыслей; наступает спокойное, уравновешенное и центрированное состояние."
      },
      beta: {
        title: "Бета-состояние · Активный фокус",
        freq: "18.0 Гц · Диапазон 13–35 Гц",
        body: "Поддерживает активное решение задач, направленное внимание и когнитивную обработку в бодрствующем состоянии без сонливости.",
        setup: "Несущая: 260.0 Гц (L) / 278.0 Гц (R) · Пара 2 отключена · 10% розового шума",
        effect: "Бодрое присутствие, чёткая концентрация на задачах и активное, структурированное мышление."
      },
      gamma: {
        title: "Гамма-состояние · Лазерная когерентность",
        freq: "40.0 Гц · Диапазон 35+ Гц",
        body: "По принципу «лампа против лазера»: концентрирует энергию мозга в узкой высокочастотной полосе для обострённого восприятия и синхронной активности.",
        setup: "Несущая: 320.0 Гц (L) / 360.0 Гц (R) · Пара 2 отключена · 12% розового шума",
        effect: "Ощущение кристально ясной бодрости («лазерный фокус»), повышенной ментальной энергии и синхронизированной ясности."
      }
    },
    seqPhases: {
      boost: [
        "Фаза 1: Альфа-центрирование (10.0 Гц · Вход)",
        "Фаза 2: Переход к Бета + Гамма-фокусу",
        "Фаза 3: Плато фокуса (18 Гц Бета + 40 Гц Гамма)",
        "Фаза 4: Мягкий возврат к Альфа (10.0 Гц)",
        "Фаза 5: Плавное затухание",
        "Фокус-буст завершён"
      ],
      standard: [
        "Фаза 1: Альфа-вход (10.0 Гц · Успокоение)",
        "Фаза 2: Плавный переход Альфа → Бентов (7.2 Гц)",
        "Фаза 3: Фокус 10 / Резонанс Бентова (7.2 Гц)",
        "Фаза 4: Погружение в глубокую Тету (4.5 Гц)",
        "Фаза 5: Закрепление Теты + подъём Гаммы (40 Гц)",
        "Фаза 6: Плато когерентности (7.2 Гц + 40 Гц Гамма)",
        "Фаза 7: Мягкий возврат к Альфа (10.0 Гц)",
        "Фаза 8: Плавное затухание",
        "Сессия завершена"
      ],
      deep: [
        "Фаза 1: Спокойный Альфа-вход (10.0 Гц · 7 мин)",
        "Фаза 2: Переход к Бентову / Фокус 10 (7.2 Гц)",
        "Фаза 3: Телесный резонанс Фокус 10 (7.2 Гц)",
        "Фаза 4: Глубокий переход в Тету / Дельту (4.5 → 3.0 Гц)",
        "Фаза 5: Плато глубокого транса (3.0 Гц Дельта + 4.5 Гц Тета)",
        "Фаза 6: Плавный подъём к Бентову + Гамма (40 Гц)",
        "Фаза 7: Плато лазерной когерентности (7.2 Гц + 40 Гц Гамма)",
        "Фаза 8: Мягкий возврат к Альфа (10.0 Гц)",
        "Фаза 9: Плавное затухание",
        "Глубокая сессия завершена"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ Правила безопасности и отказ от ответственности</h2>
        <button id="btnCloseSafety" title="Понятно и принимаю">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. Использование на свой страх и риск · Не является медицинским изделием</h3>
        <ul class="howto-list">
          <li class="warn"><strong>Экспериментальный инструмент:</strong> Приложение предназначено исключительно для частного изучения звука и частот и не заменяет медицинскую или психотерапевтическую консультацию, диагностику или лечение.</li>
          <li class="warn"><strong>Личная ответственность:</strong> Использование осуществляется на ваш собственный риск. При дискомфорте, головокружении или головной боли немедленно нажмите <strong>STOP</strong> и снимите наушники.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Медицинские ограничения и противопоказания</h3>
        <ul class="howto-list">
          <li class="no"><strong>Эпилепсия и судорожные расстройства:</strong> Запрещается использовать при эпилепсии, склонности к судорогам или повышенной неврологической чувствительности к ритмическим стимулам.</li>
          <li class="no"><strong>Кардиостимуляторы и психические заболевания:</strong> При тяжёлых психических расстройствах или сердечно-сосудистых заболеваниях перед использованием проконсультируйтесь с врачом.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Защита слуха и безопасность</h3>
        <ul class="howto-list">
          <li class="no"><strong>Не использовать за рулём и при работе с техникой:</strong> Никогда не включайте во время вождения автомобиля или выполнения задач, требующих полной концентрации.</li>
          <li class="ok"><strong>Берегите слух:</strong> Всегда устанавливайте умеренную громкость. Слишком высокий уровень непрерывных синусоидальных тонов может перегружать слух.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Настройка наушников Hemi-Sync и технические требования</h2>
        <button id="btnCloseModal" title="Закрыть (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. Требования к оборудованию (обязательно для разделения каналов)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Проводные стереонаушники (3,5 мм или USB-ЦАП):</strong> Необходимы для полной изоляции левого и правого каналов, чтобы мозг формировал разностную частоту (FFR).</li>
          <li class="no"><strong>Не используйте Bluetooth:</strong> Кодеки Bluetooth (SBC/AAC) сжимают разные сигналы левого и правого каналов через <em>Joint-Stereo</em>, разрушая разделение каналов.</li>
          <li class="no"><strong>Без колонок:</strong> В открытом пространстве звук левого и правого каналов смешивается до попадания в уши.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Проверка настроек Windows и звуковой карты</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Отключите моно-звук:</strong> В разделе <em>Параметры Windows → Специальные возможности → Звук</em> убедитесь, что «Монозвук» выключен.</li>
          <li class="ok"><strong>Отключите улучшение звука и пространственный звук:</strong> В свойствах устройства вывода переведите все эффекты (Windows Sonic, Dolby, эквалайзер) в положение <strong>Выкл</strong>.</li>
          <li class="ok"><strong>Частота дискретизации:</strong> 24 бит / 48 000 Гц в Windows работает синхронно 1:1 с аудиодвижком браузера.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. Оптимальные настройки в программе</h3>
        <ul class="howto-list">
          <li class="ok"><strong>Сохраняйте жёсткое разделение L/R:</strong> Оставьте <em>L Layer 1 & 2</em> на <strong>L 100</strong>, а <em>R Layer 1 & 2</em> на <strong>R 100</strong>.</li>
          <li class="ok"><strong>Розовый шум как фон:</strong> 10–15% розового шума смягчают чистые синусоиды и делают длительные сессии комфортнее.</li>
          <li class="ok"><strong>Умеренная громкость:</strong> Достаточно тихой или средней громкости — эффект создаётся разницей частот, а не звуковым давлением.</li>
        </ul>
      </div>
    `
  },

  zh: {
    langName: "ZH",
    title: "Hemi-Sync 与 Gateway 脑波会话合成器",
    statusReady: "状态：就绪（建议使用有线立体声耳机）",
    statusActive: "状态：Hemi-Sync 音频流运行中 ({rate} Hz)",
    statusStopped: "状态：已停止",
    btnSafety: "⚠️ 安全须知与免责声明",
    btnHowTo: "🎧 设备设置与指南",
    presetsTitle: "预设模式：",
    presetBentov: "本托夫 / 专注 10 (7.2 Hz)",
    seqBoostBtn: "⚡ 专注加速 (12 分钟)",
    seqStdBtn: "⏱ 自动序列 (25 分钟)",
    seqDeepBtn: "🌊 深度会话 (40 分钟)",
    seqStopBtn: "⏹ 运行中（点击停止）",
    presetDelta: "德尔塔 Delta (2 Hz)",
    presetTheta: "西塔 Theta (5.5 Hz)",
    presetAlpha: "阿尔法 Alpha (10 Hz)",
    presetBeta: "贝塔 Beta (18 Hz)",
    presetGamma: "伽马 Gamma (40 Hz)",
    pair1Label: "声道对 1 (L1 ↔ R1)：",
    pair2Label: "声道对 2 (L2 ↔ R2)：",
    inactiveMute: "未启用（静音）",
    panCenter: "居中",
    bandSync: "同步 (0 Hz)",
    bandDelta: "Delta 波 (0.5–4 Hz)",
    bandBentov: "本托夫共振 (7.2 Hz)",
    bandTheta: "Theta 波 (4–8 Hz)",
    bandAlpha: "Alpha 波 (8–13 Hz)",
    bandBeta: "Beta 波 (13–35 Hz)",
    bandGamma: "Gamma 波 (35+ Hz)",
    colLayer: "声层",
    colFreq: "频率 (Hz)",
    colAmp: "音量 (%)",
    colPan: "声像平衡 (L ↔ R)",
    colMute: "静音",
    noiseSub: "1/f 粉红噪声底噪",
    noisePan: "立体声居中",
    ttEffectLabel: "聆听时的具体效果",
    tooltips: {
      bentov: {
        title: "本托夫 / 专注 10 (Focus 10) 共振",
        freq: "7.2 Hz · 地球共振频率",
        body: "瞄准 6.8–7.5 Hz 频段：心血管系统充分平静，主动脉回波减弱，使身体作为驻波与地球磁场产生谐振。",
        setup: "载波：180.0 Hz (L) / 187.2 Hz (R) + 柔和八度音 (9%) 与 14% 粉红噪声",
        effect: "“身体熟睡，意识清醒”——深度的身体沉重感与放松而不入睡，全身感受到平稳、宁静的节律振动。"
      },
      boost: {
        title: "12 分钟专注加速",
        freq: "12 分钟 · Alpha → Beta/Gamma",
        body: "紧凑型短时重置：先以 10 Hz Alpha 波静心 2 分钟，随后提升至 18 Hz Beta + 40 Hz Gamma 八度音维持 7 分钟高效专注，最后柔和回到 Alpha 波。",
        setup: "基频 220 Hz + 440 Hz 八度 · 10% 粉红噪声 · 余弦平滑过渡",
        effect: "快速思维重置：驱散困倦，在不陷入昏沉的情况下凝聚注意力，为工作提供清醒敏锐的专注力。"
      },
      sequence: {
        title: "Gateway 自动序列器",
        freq: "25 分钟 · 平滑变频",
        body: "还原经典磁带引导流程：5 分钟 Alpha 波导入 (10 Hz) → 下降至本托夫共振 (7.2 Hz) 与深度 Theta 波 (4.5 Hz) → 加速至 40 Hz Gamma 波 → 柔和返回。",
        setup: "基频 180 Hz + 360 Hz 八度 · 自动启动音频 · 余弦平滑算法",
        effect: "引导式声波旅程：先平静放松，随后身体深度下沉（专注 10），接着迎来清晰的 Gamma 能量脉冲并平稳回归。"
      },
      deep: {
        title: "40 分钟深度会话",
        freq: "40 分钟 · 完整磁带周期",
        body: "参照原始门罗磁带时长的深度循环：7 分钟 Alpha 安定 → 8 分钟专注 10 (7.2 Hz) → 14 分钟深度 Theta/Delta 平台 (4.5 → 3.0 Hz) → 6 分钟 Gamma 相干 (40 Hz) → 5 分钟柔和返回。",
        setup: "基频 180 Hz + 360 Hz 八度 · 14–16% 粉红噪声 · 超平滑渐变",
        effect: "最大程度的身体解离与深度入定：在清醒相干脉冲开始前，给予身体充分的安定时间以彻底放松。"
      },
      delta: {
        title: "Delta 状态 · 深度睡眠",
        freq: "2.0 Hz · 频段 0.5–4 Hz",
        body: "通过频率跟随反应（FFR）引导身体进入类似深度睡眠的修复性休息状态，同时保持觉察意识。",
        setup: "载波：150.0 Hz (L) / 152.0 Hz (R) · 声道对 2 静音 · 15% 粉红噪声",
        effect: "外部身体感知大幅降低，进入深沉的内在宁静与恢复性深度放松状态。"
      },
      theta: {
        title: "Theta 状态 · 深度冥想",
        freq: "5.5 Hz · 频段 4–8 Hz",
        body: "将大脑从清醒的 Beta 节律引导至深度冥想出神状态——通往专注 10 与直觉感知的门槛。",
        setup: "载波：200.0 Hz (L) / 205.5 Hz (R) · 声道对 2 静音 · 14% 粉红噪声",
        effect: "清醒梦般的深度放松，伴随生动的脑海画面、符号、自发灵感以及超然的思绪流动。"
      },
      alpha: {
        title: "Alpha 状态 · 静心内省",
        freq: "10.0 Hz · 频段 8–13 Hz",
        body: "安抚负责逻辑分析的左脑，在左右脑半球之间建立初步稳定的相干性（频率与振幅同步）。",
        setup: "载波：220.0 Hz (L) / 230.0 Hz (R) · 声道对 2 静音 · 12% 粉红噪声",
        effect: "内在浮躁与杂念明显平息，呈现出平静、从容且集中的清醒状态。"
      },
      beta: {
        title: "Beta 状态 · 清醒专注",
        freq: "18.0 Hz · 频段 13–35 Hz",
        body: "支持清醒状态下的主动问题解决、定向注意力以及高效认知处理，避免困倦。",
        setup: "载波：260.0 Hz (L) / 278.0 Hz (R) · 声道对 2 静音 · 10% 粉红噪声",
        effect: "头脑清醒敏锐，任务专注度提升，思维更加条理清晰。"
      },
      gamma: {
        title: "Gamma 状态 · 激光相干",
        freq: "40.0 Hz · 频段 35+ Hz",
        body: "基于“灯泡与激光”原理：将大脑能量汇聚到窄幅高频段，实现高度敏锐的感知与同步峰值活跃度。",
        setup: "载波：320.0 Hz (L) / 360.0 Hz (R) · 声道对 2 静音 · 12% 粉红噪声",
        effect: "体验刀锋般锐利的清醒感（“激光专注”）、充沛的精神能量与高度同步的头脑清晰度。"
      }
    },
    seqPhases: {
      boost: [
        "阶段 1：Alpha 中心安定 (10.0 Hz · 导入)",
        "阶段 2：爬升至 Beta + Gamma 专注频段",
        "阶段 3：专注平台期 (18 Hz Beta + 40 Hz Gamma)",
        "阶段 4：柔和回归 Alpha (10.0 Hz)",
        "阶段 5：平稳淡出",
        "专注加速已完成"
      ],
      standard: [
        "阶段 1：Alpha 导入 (10.0 Hz · 平静放松)",
        "阶段 2：平滑过渡 Alpha → 本托夫 (7.2 Hz)",
        "阶段 3：专注 10 / 本托夫共振 (7.2 Hz)",
        "阶段 4：下潜至深度 Theta (4.5 Hz)",
        "阶段 5：Theta 锚定 + Gamma 爬升 (40 Hz)",
        "阶段 6：相干平台期 (7.2 Hz + 40 Hz Gamma)",
        "阶段 7：柔和回归 Alpha (10.0 Hz)",
        "阶段 8：平稳淡出",
        "会话已完成"
      ],
      deep: [
        "阶段 1：宁静 Alpha 导入 (10.0 Hz · 7 分钟)",
        "阶段 2：过渡至本托夫 / 专注 10 (7.2 Hz)",
        "阶段 3：专注 10 身体共振 (7.2 Hz)",
        "阶段 4：深度下潜至 Theta / Delta (4.5 → 3.0 Hz)",
        "阶段 5：深度入定平台期 (3.0 Hz Delta + 4.5 Hz Theta)",
        "阶段 6：柔和上升至本托夫 + Gamma (40 Hz)",
        "阶段 7：激光相干平台期 (7.2 Hz + 40 Hz Gamma)",
        "阶段 8：柔和回归 Alpha (10.0 Hz)",
        "阶段 9：平稳淡出",
        "深度会话已完成"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ 安全须知与免责声明</h2>
        <button id="btnCloseSafety" title="已知晓并同意">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. 风险自负 · 非医疗器械</h3>
        <ul class="howto-list">
          <li class="warn"><strong>个人实验与音频探索工具：</strong>本程序仅用于个人声音与频率探索，不能替代医生或心理治疗师的专业医疗建议、诊断或治疗。</li>
          <li class="warn"><strong>个人责任：</strong>使用本工具的风险完全由您自行承担。如感到不适、头晕、头痛或烦躁，请立即点击 <strong>STOP</strong> 停止播放并摘下耳机。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. 健康限制与禁忌人群</h3>
        <ul class="howto-list">
          <li class="no"><strong>癫痫及惊厥病史：</strong>已知患有癫痫、有惊厥发作倾向或对节律性刺激存在神经敏感者，严禁使用本工具。</li>
          <li class="no"><strong>心脏起搏器及精神疾病患者：</strong>患有严重精神疾病、急性心理危机或心血管疾病者，使用前请务必咨询医生。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. 听力保护与环境安全</h3>
        <ul class="howto-list">
          <li class="no"><strong>严禁在驾驶或操作机械时使用：</strong>切勿在开车、操作机器或需要高度集中注意力的活动中使用。</li>
          <li class="ok"><strong>注意保护听力：</strong>请始终将电脑与软件音量调至适中水平。持续高音量的纯正弦波可能会损伤听力或诱发耳鸣。</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Hemi-Sync 耳机设置与技术条件</h2>
        <button id="btnCloseModal" title="关闭 (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. 硬件要求（实现真正左右声道分离的必要条件）</h3>
        <ul class="howto-list">
          <li class="ok"><strong>有线立体声耳机（3.5mm 接口或 USB-DAC）：</strong>必须使用有线耳机，以确保左右耳接收完全独立的信号，使大脑产生频率跟随反应（FFR）。</li>
          <li class="no"><strong>切勿使用蓝牙耳机：</strong>蓝牙编码（SBC/AAC）会通过 <em>Joint-Stereo（联合立体声）</em> 压缩左右声道的不同正弦波，从而破坏声道分离效果。</li>
          <li class="no"><strong>切勿使用外放扬声器：</strong>在开放空间中，左右声道声波在进入耳朵前就会相互混合。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Windows 与声卡设置检查（保持信号纯净）</h3>
        <ul class="howto-list">
          <li class="ok"><strong>关闭单声道音频：</strong>请在 <em>Windows 设置 → 辅助功能 → 音频</em> 中确保“单声道音频”处于关闭状态。</li>
          <li class="ok"><strong>关闭音频增强与空间音效：</strong>在 <em>系统 → 声音 → 输出设备</em> 中将所有音效（Windows Sonic、Dolby、均衡器）设为 <strong>关闭</strong>，防止驱动 DSP 削弱持续正弦波。</li>
          <li class="ok"><strong>标准采样率：</strong>Windows 声音设备中的 24 位 / 48,000 Hz 可与浏览器音频引擎实现 1:1 同步。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. 软件内的最佳使用方式</h3>
        <ul class="howto-list">
          <li class="ok"><strong>保持左右声道硬分离：</strong>请将 <em>L Layer 1 & 2</em> 保持在 <strong>L 100</strong>，将 <em>R Layer 1 & 2</em> 保持在 <strong>R 100</strong>。</li>
          <li class="ok"><strong>粉红噪声作为底噪铺垫：</strong>10–15% 的粉红噪声可以柔化纯正弦波，让长时间会话（如自动序列）更加舒适。</li>
          <li class="ok"><strong>适中音量即可：</strong>较低至中等音量完全足够——效果源于左右耳频率差，而非高声压。（将鼠标悬停在预设按钮上可查看具体效果。）</li>
        </ul>
      </div>
    `
  },

  jp: {
    langName: "JP",
    title: "Hemi-Sync & Gateway セッション・シンセサイザー",
    statusReady: "ステータス: 準備完了（有線ヘッドホン推奨）",
    statusActive: "ステータス: Hemi-Sync ストリーム再生中 ({rate} Hz)",
    statusStopped: "ステータス: 停止中",
    btnSafety: "⚠️ 安全上の注意・免責事項",
    btnHowTo: "🎧 セットアップ & 使い方",
    presetsTitle: "プリセット:",
    presetBentov: "ベントフ / フォーカス10 (7.2 Hz)",
    seqBoostBtn: "⚡ フォーカス・ブースト (12分)",
    seqStdBtn: "⏱ オート・シーケンス (25分)",
    seqDeepBtn: "🌊 ディープ・セッション (40分)",
    seqStopBtn: "⏹ 再生中 (クリックで停止)",
    presetDelta: "デルタ (2 Hz)",
    presetTheta: "シータ (5.5 Hz)",
    presetAlpha: "アルファ (10 Hz)",
    presetBeta: "ベータ (18 Hz)",
    presetGamma: "ガンマ (40 Hz)",
    pair1Label: "ペア 1 (L1 ↔ R1):",
    pair2Label: "ペア 2 (L2 ↔ R2):",
    inactiveMute: "無効 (ミュート)",
    panCenter: "中央",
    bandSync: "同期 (0 Hz)",
    bandDelta: "デルタ波 (0.5–4 Hz)",
    bandBentov: "ベントフ共鳴 (7.2 Hz)",
    bandTheta: "シータ波 (4–8 Hz)",
    bandAlpha: "アルファ波 (8–13 Hz)",
    bandBeta: "ベータ波 (13–35 Hz)",
    bandGamma: "ガンマ波 (35+ Hz)",
    colLayer: "レイヤー",
    colFreq: "周波数 (Hz)",
    colAmp: "音量 (%)",
    colPan: "バランス (L ↔ R)",
    colMute: "ミュート",
    noiseSub: "1/f ピンクノイズ",
    noisePan: "ステレオ中央",
    ttEffectLabel: "聴取時の具体的な効果",
    tooltips: {
      bentov: {
        title: "ベントフ / フォーカス10 共鳴",
        freq: "7.2 Hz · 地球共鳴周波数",
        body: "6.8〜7.5 Hz の帯域をターゲットにします。心血管系が十分に落ち着くことで大動脈エコーが収まり、身体が定常正弦波として地球の磁場と共鳴します。",
        setup: "キャリア: 180.0 Hz (L) / 187.2 Hz (R) + オクターブ (9%) & ピンクノイズ 14%",
        effect: "「身体は眠り、意識は目覚めている」状態。眠りに落ちることなく深い身体的リラックスと全身の穏やかな振動感を得られます。"
      },
      boost: {
        title: "12分間 フォーカス・ブースト",
        freq: "12分 · アルファ → ベータ/ガンマ",
        body: "短時間のリセット用セッション：10 Hz アルファ波で2分間心を整えた後、18 Hz ベータ波＋40 Hz ガンマ波で7分間集中力を高め、穏やかにアルファ波へ戻ります。",
        setup: "ベース 220 Hz + 440 Hz オクターブ · ピンクノイズ 10% · コサイン遷移",
        effect: "素早いメンタルリセット：眠気を払い、意識を散漫にさせずに作業への鋭い集中力と明晰さを引き出します。"
      },
      sequence: {
        title: "オート・ゲートウェイ・シーケンサー",
        freq: "25分 · スムーズランプ",
        body: "従来のテープ進行を再現：5分間のアルファ導入 (10 Hz) → ベントフ共鳴 (7.2 Hz) ＆ 深いシータ波 (4.5 Hz) へ下降 → 40 Hz ガンマ波へ加速 → 帰還。",
        setup: "ベース 180 Hz + 360 Hz オクターブ · 自動再生 · コサイン平滑化",
        effect: "ガイド付きの音の旅：穏やかな解放から深い身体的沈降（フォーカス10）、明晰なガンマ波パルスを経て穏やかに覚醒へ戻ります。"
      },
      deep: {
        title: "40分間 ディープ・セッション",
        freq: "40分 · フルサイクル",
        body: "オリジナルテープの長さに合わせた本格セッション：7分アルファ導入 → 8分フォーカス10 (7.2 Hz) → 14分シータ/デルタ深層 (4.5 → 3.0 Hz) → 6分ガンマ (40 Hz) → 5分帰還。",
        setup: "ベース 180 Hz + 360 Hz オクターブ · ピンクノイズ 14–16% · 超滑らか遷移",
        effect: "最大限の身体的弛緩と深いトランス状態：身体が完全に力を抜くための十分な時間を確保してから、高いコヒーレンス状態へ導きます。"
      },
      delta: {
        title: "デルタ波状態 · 深睡眠",
        freq: "2.0 Hz · 帯域 0.5–4 Hz",
        body: "周波数追従反応（FFR）により、観察する意識を保ったまま肉体を深い睡眠のような休息状態へ導きます。",
        setup: "キャリア: 150.0 Hz (L) / 152.0 Hz (R) · ペア2ミュート · ピンクノイズ 15%",
        effect: "外部の身体感覚が大きく静まり、深い内なる静寂と回復的な深い休息状態へ移行します。"
      },
      theta: {
        title: "シータ波状態 · 瞑想",
        freq: "5.5 Hz · 帯域 4–8 Hz",
        body: "覚醒時のベータ波から深い瞑想トランス状態へと導きます。フォーカス10および直感的知覚への入り口です。",
        setup: "キャリア: 200.0 Hz (L) / 205.5 Hz (R) · ペア2ミュート · ピンクノイズ 14%",
        effect: "まどろみのような深いリラックスの中で、鮮やかな内的イメージや直感的なひらめきが浮かびやすくなります。"
      },
      alpha: {
        title: "アルファ波状態 · 内省",
        freq: "10.0 Hz · 帯域 8–13 Hz",
        body: "分析的な左脳を落ち着かせ、左右の脳半球間に安定したコヒーレンス（周波数と振幅の同調）を構築します。",
        setup: "キャリア: 220.0 Hz (L) / 230.0 Hz (R) · ペア2ミュート · ピンクノイズ 12%",
        effect: "内面の落ち着かなさや思考の堂々巡りが和らぎ、穏やかで安定した覚醒状態が訪れます。"
      },
      beta: {
        title: "ベータ波状態 · 覚醒集中",
        freq: "18.0 Hz · 帯域 13–35 Hz",
        body: "眠気を伴わない覚醒状態で、能動的な問題解決、意識的な注意集中、認知処理をサポートします。",
        setup: "キャリア: 260.0 Hz (L) / 278.0 Hz (R) · ペア2ミュート · ピンクノイズ 10%",
        effect: "明晰な意識と課題への明確な集中力、論理的でアクティブな思考を促します。"
      },
      gamma: {
        title: "ガンマ波状態 · レーザー・コヒーレンス",
        freq: "40.0 Hz · 帯域 35+ Hz",
        body: "「ランプ対レーザー」の原理に基づき、脳のエネルギーを狭い高周波帯域に集中させ、知覚と同期活動を最大化します。",
        setup: "キャリア: 320.0 Hz (L) / 360.0 Hz (R) · ペア2ミュート · ピンクノイズ 12%",
        effect: "研ぎ澄まされた覚醒感（「レーザーフォーカス」）、高い精神エネルギーと頭脳の明晰さをもたらします。"
      }
    },
    seqPhases: {
      boost: [
        "フェーズ 1: アルファ波センタリング (10.0 Hz · 導入)",
        "フェーズ 2: ベータ波 + ガンマ波フォーカスへ上昇",
        "フェーズ 3: フォーカス・プラトー (18 Hz ベータ + 40 Hz ガンマ)",
        "フェーズ 4: アルファ波へ穏やかに帰還 (10.0 Hz)",
        "フェーズ 5: ソフトフェードアウト",
        "フォーカス・ブースト完了"
      ],
      standard: [
        "フェーズ 1: アルファ導入 (10.0 Hz · 鎮静)",
        "フェーズ 2: アルファ → ベントフへ滑らかに移行 (7.2 Hz)",
        "フェーズ 3: フォーカス10 / ベントフ共鳴 (7.2 Hz)",
        "フェーズ 4: 深いシータ波へ下降 (4.5 Hz)",
        "フェーズ 5: シータ定着 + ガンマ上昇 (40 Hz)",
        "フェーズ 6: コヒーレンス・プラトー (7.2 Hz + 40 Hz ガンマ)",
        "フェーズ 7: アルファ波へ穏やかに帰還 (10.0 Hz)",
        "フェーズ 8: ソフトフェードアウト",
        "セッション完了"
      ],
      deep: [
        "フェーズ 1: 穏やかなアルファ導入 (10.0 Hz · 7分)",
        "フェーズ 2: ベントフ / フォーカス10へ移行 (7.2 Hz)",
        "フェーズ 3: フォーカス10 身体共鳴 (7.2 Hz)",
        "フェーズ 4: シータ / デルタ深層へ下降 (4.5 → 3.0 Hz)",
        "フェーズ 5: 深いトランス・プラトー (3.0 Hz デルタ + 4.5 Hz シータ)",
        "フェーズ 6: ベントフ + ガンマへ穏やかに上昇 (40 Hz)",
        "フェーズ 7: レーザー・コヒーレンス・プラトー (7.2 Hz + 40 Hz ガンマ)",
        "フェーズ 8: アルファ波へ穏やかに帰還 (10.0 Hz)",
        "フェーズ 9: ソフトフェードアウト",
        "ディープ・セッション完了"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ 安全上の注意事項および免責事項</h2>
        <button id="btnCloseSafety" title="理解して同意する">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. 自己責任での使用・医療機器ではありません</h3>
        <ul class="howto-list">
          <li class="warn"><strong>実験・趣味用ツール:</strong> 本アプリは個人の音響・周波数探索のみを目的としており、医師や専門家による医療・心理的アドバイス、診断、治療に代わるものではありません。</li>
          <li class="warn"><strong>自己責任:</strong> ご自身の責任においてご使用ください。気分が悪くなったり、めまいや頭痛を感じた場合は直ちに <strong>STOP</strong> を押してヘッドホンを外してください。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. 健康上の制限および使用禁止事項</h3>
        <ul class="howto-list">
          <li class="no"><strong>てんかん・発作性疾患:</strong> てんかんの既往歴がある方、けいれん発作を起こしやすい方、リズミカルな刺激に神経学的に敏感な方は使用しないでください。</li>
          <li class="no"><strong>ペースメーカー・精神疾患:</strong> 重度の精神疾患や循環器系疾患をお持ちの方は、使用前に必ず医師にご相談ください。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. 聴覚保護と周囲の安全</h3>
        <ul class="howto-list">
          <li class="no"><strong>運転中・機械操作中の使用禁止:</strong> 自動車の運転中や機械の操作中など、十分な注意力が必要な作業中は絶対に使用しないでください。</li>
          <li class="ok"><strong>聴覚の保護:</strong> 音量は常に控えめに設定してください。連続した正弦波を大音量で聴くと聴覚に負担をかける恐れがあります。</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Hemi-Sync ヘッドホン設定と技術的条件</h2>
        <button id="btnCloseModal" title="閉じる (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. ハードウェア要件（完全な左右チャンネル分離に必須）</h3>
        <ul class="howto-list">
          <li class="ok"><strong>有線ステレオヘッドホン（3.5mmジャックまたはUSB-DAC）:</strong> 左右の耳に完全に分離した信号を届けるために必須です。これにより脳が周波数追従反応（FFR）を生成します。</li>
          <li class="no"><strong>Bluetoothは使用不可:</strong> Bluetoothコーデック（SBC/AAC）は <em>Joint-Stereo</em> 圧縮により左右の異なる正弦波を混合するため、チャンネル分離が失われます。</li>
          <li class="no"><strong>スピーカー不可:</strong> 空間内で左右の音が混ざってしまうため効果が得られません。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Windows ＆ サウンドカードの確認</h3>
        <ul class="howto-list">
          <li class="ok"><strong>モノラルオーディオをオフ:</strong> <em>Windows 設定 → アクセシビリティ → オーディオ</em> で「モノラルオーディオ」がオフになっていることを確認してください。</li>
          <li class="ok"><strong>オーディオ拡張機能・立体音響をオフ:</strong> <em>システム → サウンド → 出力デバイス</em> ですべてのエフェクト（Windows Sonic、Dolby、イコライザー）を <strong>オフ</strong> にしてください。</li>
          <li class="ok"><strong>標準サンプルレート:</strong> Windows側の 24ビット / 48,000 Hz 設定がブラウザのオーディオエンジンと1:1で同期します。</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. ツール内の最適な設定</h3>
        <ul class="howto-list">
          <li class="ok"><strong>左右分離の維持:</strong> <em>L Layer 1 & 2</em> は <strong>L 100</strong>、<em>R Layer 1 & 2</em> は <strong>R 100</strong> のままにしてください。</li>
          <li class="ok"><strong>ピンクノイズの併用:</strong> 10〜15%のピンクノイズを加えると純粋な正弦波が和らぎ、長時間のセッションが快適になります。</li>
          <li class="ok"><strong>適度な音量:</strong> 小さめ〜中程度の音量で十分です。効果は音圧ではなく周波数差によって生じます。</li>
        </ul>
      </div>
    `
  },

  ko: {
    langName: "KO",
    title: "Hemi-Sync & Gateway 세션 신시사이저",
    statusReady: "상태: 준비됨 (유선 헤드폰 권장)",
    statusActive: "상태: Hemi-Sync 스트림 재생 중 ({rate} Hz)",
    statusStopped: "상태: 정지됨",
    btnSafety: "⚠️ 안전 수칙 및 면책 조항",
    btnHowTo: "🎧 설정 및 사용법",
    presetsTitle: "프리셋:",
    presetBentov: "벤토프 / 포커스 10 (7.2 Hz)",
    seqBoostBtn: "⚡ 포커스 부스트 (12분)",
    seqStdBtn: "⏱ 자동 시퀀스 (25분)",
    seqDeepBtn: "🌊 딥 세션 (40분)",
    seqStopBtn: "⏹ 실행 중 (클릭 = 정지)",
    presetDelta: "델타 (2 Hz)",
    presetTheta: "세타 (5.5 Hz)",
    presetAlpha: "알파 (10 Hz)",
    presetBeta: "베타 (18 Hz)",
    presetGamma: "감마 (40 Hz)",
    pair1Label: "페어 1 (L1 ↔ R1):",
    pair2Label: "페어 2 (L2 ↔ R2):",
    inactiveMute: "비활성 (음소거)",
    panCenter: "중앙",
    bandSync: "동기화 (0 Hz)",
    bandDelta: "델타파 (0.5–4 Hz)",
    bandBentov: "벤토프 공명 (7.2 Hz)",
    bandTheta: "세타파 (4–8 Hz)",
    bandAlpha: "알파파 (8–13 Hz)",
    bandBeta: "베타파 (13–35 Hz)",
    bandGamma: "감마파 (35+ Hz)",
    colLayer: "레이어",
    colFreq: "주파수 (Hz)",
    colAmp: "볼륨 (%)",
    colPan: "밸런스 (L ↔ R)",
    colMute: "음소거",
    noiseSub: "1/f 핑크 노이즈",
    noisePan: "스테레오 중앙",
    ttEffectLabel: "청취 시 구체적 효과",
    tooltips: {
      bentov: {
        title: "벤토프 / 포커스 10 공명",
        freq: "7.2 Hz · 지구 공명 주파수",
        body: "6.8~7.5 Hz 대역을 목표로 합니다. 심혈관계가 충분히 안정되어 대동맥 에코가 가라앉고 신체가 정상파 형태로 지구 자기장과 공명합니다.",
        setup: "캐리어: 180.0 Hz (L) / 187.2 Hz (R) + 부드러운 옥타브 (9%) & 핑크 노이즈 14%",
        effect: "“몸은 잠들고 의식은 깨어 있는 상태” – 잠들지 않으면서 깊은 신체적 이완과 온몸에 퍼지는 차분한 진동감을 경험합니다."
      },
      boost: {
        title: "12분 포커스 부스트",
        freq: "12분 · 알파 → 베타/감마",
        body: "짧은 리셋 세션: 10 Hz 알파파로 2분간 마음을 가다듬은 뒤 18 Hz 베타 + 40 Hz 감마 옥타브로 7분간 집중력을 높이고 부드럽게 알파파로 복귀합니다.",
        setup: "기본 220 Hz + 440 Hz 옥타브 · 핑크 노이즈 10% · 코사인 전환",
        effect: "빠른 정신적 리셋: 피로를 덜어내고 산만함 없이 업무에 필요한 또렷한 집중력과 명료함을 제공합니다."
      },
      sequence: {
        title: "자동 게이트웨이 시퀀서",
        freq: "25분 · 부드러운 램프",
        body: "전통적인 테이프 진행을 재현: 5분 알파 진입 (10 Hz) → 벤토프 공명 (7.2 Hz) 및 깊은 세타파 (4.5 Hz) 하강 → 40 Hz 감마 가속 → 복귀.",
        setup: "기본 180 Hz + 360 Hz 옥타브 · 오디오 자동 시작 · 코사인 스무딩",
        effect: "안내된 사운드 여정: 차분한 이완 후 깊은 신체적 침잠(포커스 10), 선명한 감마 에너지 펄스를 거쳐 부드럽게 복귀합니다."
      },
      deep: {
        title: "40분 딥 세션",
        freq: "40분 · 풀 사이클",
        body: "오리지널 테이프 길이에 맞춘 심화 세션: 7분 알파 진입 → 8분 포커스 10 (7.2 Hz) → 14분 세타/델타 심층 구간 (4.5 → 3.0 Hz) → 6분 감마 (40 Hz) → 5분 복귀.",
        setup: "기본 180 Hz + 360 Hz 옥타브 · 핑크 노이즈 14–16% · 초정밀 부드러운 전환",
        effect: "최대한의 신체 이완과 깊은 트랜스: 신체가 완전히 긴장을 풀 수 있는 충분한 시간을 제공한 뒤 높은 일관성(코히어런스) 상태로 이끕니다."
      },
      delta: {
        title: "델타파 상태 · 깊은 수면",
        freq: "2.0 Hz · 대역 0.5–4 Hz",
        body: "주파수 추종 반응(FFR)을 통해 관찰하는 의식을 유지하면서 신체를 깊은 수면과 유사한 휴식 상태로 유도합니다.",
        setup: "캐리어: 150.0 Hz (L) / 152.0 Hz (R) · 페어 2 음소거 · 핑크 노이즈 15%",
        effect: "외부 신체 감각이 크게 줄어들고 깊은 내면의 고요함과 회복적인 심층 휴식 상태로 전환됩니다."
      },
      theta: {
        title: "세타파 상태 · 명상",
        freq: "5.5 Hz · 대역 4–8 Hz",
        body: "깨어 있는 베타 리듬에서 깊은 명상적 트랜스 상태로 뇌를 유도합니다. 포커스 10과 직관적 지각으로 들어가는 문턱입니다.",
        setup: "캐리어: 200.0 Hz (L) / 205.5 Hz (R) · 페어 2 음소거 · 핑크 노이즈 14%",
        effect: "선잠에 든 듯한 깊은 이완 속에서 생생한 내면의 이미지, 상징, 직관적인 영감이 자연스럽게 떠오릅니다."
      },
      alpha: {
        title: "알파파 상태 · 성찰",
        freq: "10.0 Hz · 대역 8–13 Hz",
        body: "분석적인 좌뇌를 진정시키고 양반구 사이에 안정적인 일관성(주파수 및 진폭 동기화)을 형성합니다.",
        setup: "캐리어: 220.0 Hz (L) / 230.0 Hz (R) · 페어 2 음소거 · 핑크 노이즈 12%",
        effect: "내면의 불안과 잡념이 눈에 띄게 가라앉으며 차분하고 중심이 잡힌 각성 상태가 찾아옵니다."
      },
      beta: {
        title: "베타파 상태 · 각성 집중",
        freq: "18.0 Hz · 대역 13–35 Hz",
        body: "졸음 없는 각성 상태에서 능동적인 문제 해결, 의식적 주의 집중 및 인지 처리를 지원합니다.",
        setup: "캐리어: 260.0 Hz (L) / 278.0 Hz (R) · 페어 2 음소거 · 핑크 노이즈 10%",
        effect: "또렷한 정신적 현존감과 과제에 대한 명확한 집중력, 구조적인 사고를 돕습니다."
      },
      gamma: {
        title: "감마파 상태 · 레이저 코히어런스",
        freq: "40.0 Hz · 대역 35+ Hz",
        body: "‘램프 대 레이저’ 원리에 따라 뇌 에너지를 좁은 고주파 대역으로 집중시켜 지각 능력과 동기화된 최고 활성을 유도합니다.",
        setup: "캐리어: 320.0 Hz (L) / 360.0 Hz (R) · 페어 2 음소거 · 핑크 노이즈 12%",
        effect: "면도날처럼 예리한 각성감(‘레이저 포커스’), 높은 정신 에너지와 명료함을 경험합니다."
      }
    },
    seqPhases: {
      boost: [
        "1단계: 알파파 센터링 (10.0 Hz · 도입)",
        "2단계: 베타 + 감마 포커스로 상승",
        "3단계: 포커스 플래토 (18 Hz 베타 + 40 Hz 감마)",
        "4단계: 알파파로 부드럽게 복귀 (10.0 Hz)",
        "5단계: 부드러운 페이드 아웃",
        "포커스 부스트 완료"
      ],
      standard: [
        "1단계: 알파 진입 (10.0 Hz · 안정)",
        "2단계: 알파 → 벤토프 부드러운 전환 (7.2 Hz)",
        "3단계: 포커스 10 / 벤토프 공명 (7.2 Hz)",
        "4단계: 깊은 세타파로 하강 (4.5 Hz)",
        "5단계: 세타 정착 + 감마 상승 (40 Hz)",
        "6단계: 코히어런스 플래토 (7.2 Hz + 40 Hz 감마)",
        "7단계: 알파파로 부드럽게 복귀 (10.0 Hz)",
        "8단계: 부드러운 페이드 아웃",
        "세션 완료"
      ],
      deep: [
        "1단계: 차분한 알파 진입 (10.0 Hz · 7분)",
        "2단계: 벤토프 / 포커스 10으로 전환 (7.2 Hz)",
        "3단계: 포커스 10 신체 공명 (7.2 Hz)",
        "4단계: 세타 / 델타 심층 하강 (4.5 → 3.0 Hz)",
        "5단계: 깊은 트랜스 플래토 (3.0 Hz 델타 + 4.5 Hz 세타)",
        "6단계: 벤토프 + 감마로 부드러운 상승 (40 Hz)",
        "7단계: 레이저 코히어런스 플래토 (7.2 Hz + 40 Hz 감마)",
        "8단계: 알파파로 부드럽게 복귀 (10.0 Hz)",
        "9단계: 부드러운 페이드 아웃",
        "딥 세션 완료"
      ]
    },
    safetyHTML: `
      <div class="modal-header">
        <h2 style="color:#e5c07b;">⚠️ 안전 수칙 및 면책 조항</h2>
        <button id="btnCloseSafety" title="이해 및 동의">OK</button>
      </div>
      <div class="howto-section">
        <h3>1. 본인 책임 하의 사용 · 의료 기기가 아님</h3>
        <ul class="howto-list">
          <li class="warn"><strong>실험 및 취미용 도구:</strong> 본 애플리케이션은 개인적인 음향 및 주파수 탐색만을 목적으로 하며 의학적, 심리치료적 상담이나 진단, 치료를 대체하지 않습니다.</li>
          <li class="warn"><strong>자기 책임:</strong> 사용에 따른 책임은 전적으로 사용자 본인에게 있습니다. 불편함, 어지러움, 두통이 느껴지면 즉시 <strong>STOP</strong>을 누르고 헤드폰을 벗으세요.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. 건강상 제한 및 사용 금지 대상</h3>
        <ul class="howto-list">
          <li class="no"><strong>뇌전증 및 발작 질환:</strong> 뇌전증 병력이 있거나 경련성 발작 경향, 리듬 자극에 신경학적으로 민감한 분은 사용하지 마십시오.</li>
          <li class="no"><strong>심박조율기 및 정신과적 질환:</strong> 중증 정신 질환이나 심혈관 질환이 있는 경우 사용 전 반드시 의사와 상담하십시오.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. 청력 보호 및 주변 안전</h3>
        <ul class="howto-list">
          <li class="no"><strong>운전 및 기계 조작 중 사용 금지:</strong> 자동차 운전 중이나 기계 조작 등 완전한 주의력이 필요한 작업 중에는 절대 사용하지 마십시오.</li>
          <li class="ok"><strong>청력 보호:</strong> 볼륨은 항상 적당한 수준으로 유지하세요. 연속된 정현파를 높은 음량으로 들으면 청력에 무리를 줄 수 있습니다.</li>
        </ul>
      </div>
    `,
    howtoHTML: `
      <div class="modal-header">
        <h2>🎧 Hemi-Sync 헤드폰 설정 및 기술적 조건</h2>
        <button id="btnCloseModal" title="닫기 (ESC)">✕</button>
      </div>
      <div class="howto-section">
        <h3>1. 하드웨어 요구 사항 (완전한 좌우 채널 분리를 위해 필수)</h3>
        <ul class="howto-list">
          <li class="ok"><strong>유선 스테레오 헤드폰 (3.5mm 단자 또는 USB-DAC):</strong> 좌우 귀에 완전히 분리된 신호를 전달하기 위해 필수적이며, 이를 통해 뇌가 주파수 추종 반응(FFR)을 생성합니다.</li>
          <li class="no"><strong>블루투스 사용 금지:</strong> 블루투스 코덱(SBC/AAC)은 <em>Joint-Stereo</em> 압축으로 좌우의 서로 다른 정현파를 혼합하여 채널 분리를 손상시킵니다.</li>
          <li class="no"><strong>스피커 사용 금지:</strong> 열린 공간에서는 좌우 소리가 귀에 도달하기 전에 섞여버립니다.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>2. Windows 및 사운드 카드 확인</h3>
        <ul class="howto-list">
          <li class="ok"><strong>모노 오디오 끄기:</strong> <em>Windows 설정 → 접근성 → 오디오</em>에서 ‘모노 오디오’가 꺼져 있는지 확인하세요.</li>
          <li class="ok"><strong>오디오 향상 및 공간 음향 끄기:</strong> <em>시스템 → 소리 → 출력 장치</em>에서 모든 효과(Windows Sonic, Dolby, 이퀄라이저)를 <strong>끔</strong>으로 설정하세요.</li>
          <li class="ok"><strong>표준 샘플 레이트:</strong> Windows의 24비트 / 48,000 Hz 설정이 브라우저 오디오 엔진과 1:1로 동기화됩니다.</li>
        </ul>
      </div>
      <div class="howto-section">
        <h3>3. 도구 내 최적 사용법</h3>
        <ul class="howto-list">
          <li class="ok"><strong>좌우 분리 유지:</strong> <em>L Layer 1 & 2</em>는 <strong>L 100</strong>, <em>R Layer 1 & 2</em>는 <strong>R 100</strong>으로 유지하세요.</li>
          <li class="ok"><strong>핑크 노이즈 배경:</strong> 10~15%의 핑크 노이즈를 더하면 순수 정현파가 부드러워져 장시간 세션이 훨씬 편안해집니다.</li>
          <li class="ok"><strong>적당한 볼륨:</strong> 작거나 중간 정도의 볼륨이면 충분합니다. 효과는 음압이 아니라 주파수 차이에서 발생합니다.</li>
        </ul>
      </div>
    `
  }
};