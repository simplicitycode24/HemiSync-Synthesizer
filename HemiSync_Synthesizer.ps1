# Hemi-Sync & Gateway Session Synthesizer
# Portable 2-in-1 PowerShell + Web Audio API Engine (Chrome / Edge / Standardbrowser)

$htmlPath = Join-Path $env:TEMP "ToneAmp.html"

$htmlContent = @'
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<title>Hemi-Sync & Gateway Session Synthesizer</title>
<style>
  * { box-sizing: border-box; user-select: none; font-family: 'Segoe UI', system-ui, sans-serif; }
  html, body {
    margin: 0; padding: 0;
    width: 100%; height: 100%;
    background: #18181c; color: #f1f1f1;
    overflow: hidden;
  }
  body {
    padding: 16px 20px;
  }
  .topbar {
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 12px;
  }
  button {
    border: none; border-radius: 5px; padding: 9px 16px;
    font-size: 13px; font-weight: 700; color: #fff;
    cursor: pointer; transition: filter 0.12s, background 0.15s, border-color 0.15s;
  }
  button:hover:not(:disabled) { filter: brightness(1.12); }
  button:disabled { opacity: 0.4; cursor: default; }
  #btnPlay { background: #28a745; }
  #btnStop { background: #dc3545; }
  #status { margin-left: 6px; font-size: 12px; color: #a0a0aa; }
  #status.active { color: #7ee787; }

  .topbar-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .top-info-btn {
    background: #242936;
    border: 1px solid #434c5e;
    color: #d8dee9;
    padding: 8px 12px;
    font-size: 12px;
    font-weight: 600;
  }
  .top-info-btn:hover {
    background: #2e3440;
    border-color: #88c0d0;
    color: #fff;
  }
  .top-info-btn.warn-btn {
    background: #2e2524;
    border-color: #6b4440;
    color: #f2c6c2;
  }
  .top-info-btn.warn-btn:hover {
    background: #3b2d2b;
    border-color: #e06c75;
    color: #fff;
  }

  /* Presets: Zeile 1 = Bentov allein, Zeile 2 = 3 Zeit-Sequenzen, Zeile 3 = Graue Bänder */
  .presets-wrap {
    margin-bottom: 12px;
  }
  .presets-title {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #9a9aa4;
    margin-bottom: 6px;
  }
  .presets-row {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: nowrap;
    margin-bottom: 7px;
  }
  .presets-row:last-child {
    margin-bottom: 0;
  }
  .preset-btn {
    background: #2b2d38; border: 1px solid #3f4252;
    padding: 6px 11px; font-size: 12px; font-weight: 600; color: #d8dee9;
    white-space: nowrap;
  }
  .preset-btn:hover { background: #3b4252; border-color: #5e81ac; }
  .preset-btn.bentov {
    background: #243447; border-color: #4ea1ff; color: #a8d1ff;
  }
  .preset-btn.seq-btn {
    background: #2c3e35; border: 1px solid #48b884; color: #98f5c8;
  }
  .preset-btn.seq-btn.boost {
    background: #3a3423; border-color: #e5c07b; color: #f6dca8;
  }
  .preset-btn.seq-btn.deep {
    background: #292a40; border-color: #81a1c1; color: #c4d7f2;
  }
  .preset-btn.seq-btn.running {
    background: #48b884; border-color: #7ee787; color: #111;
  }

  /* Custom Hover-Tooltip */
  #customTooltip {
    position: fixed;
    z-index: 9000;
    pointer-events: none;
    opacity: 0;
    transform: translateY(4px);
    transition: opacity 0.14s ease, transform 0.14s ease;
    width: 380px;
    background: #13151a;
    border: 1px solid #4ea1ff;
    border-radius: 7px;
    padding: 11px 14px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.72);
    color: #e5e9f0;
    font-size: 12px;
    line-height: 1.45;
  }
  #customTooltip.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .tt-title {
    font-weight: 700;
    font-size: 13px;
    color: #88c0d0;
    margin-bottom: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .tt-freq {
    font-size: 11px;
    background: #242933;
    color: #a3be8c;
    padding: 2px 7px;
    border-radius: 4px;
    font-weight: 600;
    white-space: nowrap;
  }
  .tt-body {
    color: #cfd6e2;
    margin-bottom: 7px;
  }
  .tt-setup {
    font-size: 11px;
    color: #8f9bb3;
    border-top: 1px solid #262b36;
    padding-top: 5px;
    margin-bottom: 8px;
  }
  .tt-effect {
    background: #1a232e;
    border-left: 3px solid #48b884;
    border-radius: 4px;
    padding: 7px 9px;
    color: #dce6f2;
    font-size: 11.5px;
  }
  .tt-effect-label {
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: #7ee787;
    margin-bottom: 2px;
  }

  /* Modal Overlays (Setup & Sicherheit) */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(10, 11, 15, 0.82);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 18px;
  }
  .modal-backdrop.open {
    display: flex;
  }
  .modal-card {
    width: 100%;
    max-width: 680px;
    background: #1b1e26;
    border: 1px solid #434c5e;
    border-radius: 9px;
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.8);
    padding: 18px 20px;
    color: #eceff4;
  }
  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #2e3440;
    padding-bottom: 10px;
    margin-bottom: 12px;
  }
  .modal-header h2 {
    margin: 0;
    font-size: 15px;
    color: #88c0d0;
    letter-spacing: 0.2px;
  }
  #btnCloseModal {
    background: #2e3440;
    color: #d8dee9;
    padding: 4px 10px;
    font-size: 13px;
    border-radius: 4px;
  }
  #btnCloseModal:hover {
    background: #bf616a;
    color: #fff;
  }
  /* Roter OK-Button beim Sicherheits-Modal */
  #btnCloseSafety {
    background: #dc3545;
    color: #fff;
    padding: 5px 14px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.3px;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(220, 53, 69, 0.45);
  }
  #btnCloseSafety:hover {
    background: #e04856;
  }
  .howto-section {
    background: #222630;
    border: 1px solid #303644;
    border-radius: 6px;
    padding: 10px 13px;
    margin-bottom: 10px;
  }
  .howto-section:last-child {
    margin-bottom: 0;
  }
  .howto-section h3 {
    margin: 0 0 6px 0;
    font-size: 12.5px;
    color: #81a1c1;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }
  .howto-list {
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: 12px;
    line-height: 1.45;
    color: #d8dee9;
  }
  .howto-list li {
    margin-bottom: 5px;
    padding-left: 18px;
    position: relative;
  }
  .howto-list li:last-child {
    margin-bottom: 0;
  }
  .howto-list li.ok::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: #7ee787;
    font-weight: 700;
  }
  .howto-list li.no::before {
    content: "✗";
    position: absolute;
    left: 0;
    color: #f7768e;
    font-weight: 700;
  }
  .howto-list li.warn::before {
    content: "!";
    position: absolute;
    left: 2px;
    color: #e5c07b;
    font-weight: 800;
  }
  .howto-list strong {
    color: #fff;
  }

  /* Sequenzer-Fortschrittsleiste */
  .seq-bar-wrap {
    display: none;
    background: #20242c; border: 1px solid #364152;
    border-radius: 6px; padding: 8px 12px;
    margin-bottom: 10px; font-size: 12px;
  }
  .seq-bar-wrap.visible { display: block; }
  .seq-header {
    display: flex; justify-content: space-between; margin-bottom: 5px;
    color: #c8d3e6;
  }
  .seq-track {
    width: 100%; height: 6px; background: #14171c; border-radius: 3px; overflow: hidden;
  }
  .seq-fill {
    width: 0%; height: 100%; background: linear-gradient(90deg, #4ea1ff, #48b884);
    transition: width 0.25s linear;
  }

  /* Live Beat-Monitor */
  .beat-monitor {
    display: flex; gap: 20px;
    background: #22232a; border: 1px solid #32343f;
    border-radius: 6px; padding: 8px 14px;
    margin-bottom: 12px; font-size: 12px;
  }
  .beat-box strong { color: #61afef; }
  .band-tag {
    display: inline-block; padding: 1px 7px; border-radius: 4px;
    background: #2e3440; color: #88c0d0; font-weight: 700; margin-left: 4px;
  }

  .header-row {
    display: grid;
    grid-template-columns: 100px 230px 180px 190px 70px;
    padding: 0 12px 5px 12px;
    font-size: 11px; color: #8e8e98;
  }
  .layer-row {
    display: grid;
    grid-template-columns: 100px 230px 180px 190px 70px;
    align-items: center;
    background: #26262c;
    border-radius: 6px;
    padding: 9px 12px;
    margin-bottom: 8px;
  }
  .layer-row.noise-row {
    background: #232730;
    border: 1px solid #343b48;
    margin-top: 10px;
  }
  .layer-row.muted { background: #3f2020; border-color: #5a2a2a; }
  .layer-name { font-weight: 700; font-size: 13px; }
  .control-group { display: flex; align-items: center; gap: 8px; }
  input[type="range"] { accent-color: #4ea1ff; cursor: pointer; height: 4px; }
  .freq-slider { width: 135px; }
  .amp-slider, .pan-slider { width: 120px; }
  input[type="number"] {
    width: 68px; padding: 3px 6px;
    background: #35353d; color: #fff;
    border: 1px solid #50505a; border-radius: 4px;
    font-size: 12px;
  }
  .val-label { font-size: 12px; width: 42px; color: #d0d0d8; }
  .mute-label { display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; }
  input[type="checkbox"] { width: 15px; height: 15px; accent-color: #dc3545; cursor: pointer; }
</style>
</head>
<body>

  <!-- Hover-Tooltip für Presets -->
  <div id="customTooltip">
    <div class="tt-title">
      <span id="ttTitleText">Titel</span>
      <span class="tt-freq" id="ttFreqText">Hz</span>
    </div>
    <div class="tt-body" id="ttBodyText">Beschreibung</div>
    <div class="tt-setup" id="ttSetupText">Setup</div>
    <div class="tt-effect">
      <span class="tt-effect-label">Konkreter Effekt beim Hören</span>
      <span id="ttEffectText">Wirkung beim Hören</span>
    </div>
  </div>

  <!-- Sicherheits- & Haftungs-Modal (beim Start immer geöffnet) -->
  <div class="modal-backdrop open" id="safetyModal">
    <div class="modal-card">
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
    </div>
  </div>

  <!-- How-To / Setup-Modal -->
  <div class="modal-backdrop" id="howToModal">
    <div class="modal-card">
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
    </div>
  </div>

  <div class="topbar">
    <button id="btnPlay">▶ PLAY</button>
    <button id="btnStop" disabled>■ STOP</button>
    <span id="status">Status: Bereit (Kabel-Kopfhörer empfohlen)</span>
    <div class="topbar-right">
      <button id="btnSafety" class="top-info-btn warn-btn">⚠️ Sicherheit & Haftung</button>
      <button id="btnHowTo" class="top-info-btn">🎧 Setup & How To</button>
    </div>
  </div>

  <!-- Presets: Zeile 1 = Bentov allein, Zeile 2 = 3 Zeit-Sequenzen, Zeile 3 = Graue Frequenzbänder -->
  <div class="presets-wrap">
    <span class="presets-title">Presets:</span>
    <div class="presets-row">
      <button class="preset-btn bentov" data-preset="bentov" data-tip="bentov">Bentov / Focus 10 (7.2 Hz)</button>
    </div>
    <div class="presets-row">
      <button class="preset-btn seq-btn boost" data-seq="boost" data-tip="boost">⚡ Fokus-Boost (12 Min)</button>
      <button class="preset-btn seq-btn" data-seq="standard" data-tip="sequence">⏱ Auto-Sequenz (25 Min)</button>
      <button class="preset-btn seq-btn deep" data-seq="deep" data-tip="deep">🌊 Tiefensession (40 Min)</button>
    </div>
    <div class="presets-row">
      <button class="preset-btn" data-preset="delta" data-tip="delta">Delta (2 Hz)</button>
      <button class="preset-btn" data-preset="theta" data-tip="theta">Theta (5.5 Hz)</button>
      <button class="preset-btn" data-preset="alpha" data-tip="alpha">Alpha (10 Hz)</button>
      <button class="preset-btn" data-preset="beta" data-tip="beta">Beta (18 Hz)</button>
      <button class="preset-btn" data-preset="gamma" data-tip="gamma">Gamma (40 Hz)</button>
    </div>
  </div>

  <div class="seq-bar-wrap" id="seqBox">
    <div class="seq-header">
      <span id="seqPhaseText">Phase 1: Einstieg</span>
      <span id="seqTimeText">00:00 / 25:00</span>
    </div>
    <div class="seq-track"><div class="seq-fill" id="seqFill"></div></div>
  </div>

  <div class="beat-monitor">
    <div class="beat-box">Paar 1 (L1 ↔ R1): <strong id="beat1Info">7.2 Hz</strong> <span class="band-tag" id="band1Tag">Bentov-Resonanz (7.2 Hz)</span></div>
    <div class="beat-box">Paar 2 (L2 ↔ R2): <strong id="beat2Info">7.2 Hz</strong> <span class="band-tag" id="band2Tag">Bentov-Resonanz (7.2 Hz)</span></div>
  </div>

  <div class="header-row">
    <div>Layer</div>
    <div>Frequenz (Hz)</div>
    <div>Lautstärke (%)</div>
    <div>Balance (L ↔ R)</div>
    <div>Mute</div>
  </div>

  <div id="layersContainer"></div>

  <!-- 5. Layer: Pink Noise -->
  <div class="layer-row noise-row" id="noiseRow">
    <div class="layer-name" style="color:#88c0d0;">Pink Noise</div>
    <div style="font-size:12px; color:#8e8e98;">1/f Rausch-Teppich</div>
    <div class="control-group">
      <input type="range" class="amp-slider" id="noiseAmp" min="0" max="100" step="1" value="14">
      <span class="val-label" id="noiseAmpVal">14%</span>
    </div>
    <div style="font-size:12px; color:#8e8e98;">Stereo Mitte</div>
    <label class="mute-label">
      <input type="checkbox" id="noiseMute"> Mute
    </label>
  </div>

<script>
  // Fenstergröße beim Laden fest auf Zielgröße einrasten
  try {
    window.resizeTo(845, 720);
  } catch (e) {}

  // How-To & Sicherheits-Modal Steuerung
  const howToModal  = document.getElementById('howToModal');
  const safetyModal = document.getElementById('safetyModal');

  function isAnyModalOpen() {
    return howToModal.classList.contains('open') || safetyModal.classList.contains('open');
  }

  document.getElementById('btnHowTo').addEventListener('click', () => {
    hideTooltip();
    safetyModal.classList.remove('open');
    howToModal.classList.add('open');
  });
  document.getElementById('btnSafety').addEventListener('click', () => {
    hideTooltip();
    howToModal.classList.remove('open');
    safetyModal.classList.add('open');
  });

  // How-To lässt sich per X, Klick daneben oder ESC schließen
  document.getElementById('btnCloseModal').addEventListener('click', () => howToModal.classList.remove('open'));
  howToModal.addEventListener('click', (e) => {
    if (e.target === howToModal) howToModal.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && howToModal.classList.contains('open')) {
      howToModal.classList.remove('open');
    }
  });

  // Sicherheits-Modal schließt nur gezielt über das rote OK
  document.getElementById('btnCloseSafety').addEventListener('click', () => {
    safetyModal.classList.remove('open');
  });

  // Tooltip-Texte passend zum Gateway-/Bentov-Modell inklusive konkretem Hör-Effekt
  const tooltipData = {
    bentov: {
      title: "Bentov / Focus 10 Resonanz",
      freq: "7.2 Hz · Erd-Resonanz",
      body: "Zielt auf den Bereich von 6,8–7,5 Hz: Das Herz-Kreislauf-System beruhigt sich so weit, dass das Aorta-Echo abklingt und der Körper als stehende Sinuswelle mit dem Erdfeld resoniert.",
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
  };

  // Hover-Tooltip Logik
  const tooltipEl = document.getElementById('customTooltip');
  const ttTitle   = document.getElementById('ttTitleText');
  const ttFreq    = document.getElementById('ttFreqText');
  const ttBody    = document.getElementById('ttBodyText');
  const ttSetup   = document.getElementById('ttSetupText');
  const ttEffect  = document.getElementById('ttEffectText');

  function showTooltip(btn) {
    if (isAnyModalOpen()) return;
    const data = tooltipData[btn.dataset.tip];
    if (!data) return;

    ttTitle.textContent  = data.title;
    ttFreq.textContent   = data.freq;
    ttBody.textContent   = data.body;
    ttSetup.textContent  = data.setup;
    ttEffect.textContent = data.effect;

    tooltipEl.classList.add('visible');

    const rect = btn.getBoundingClientRect();
    const ttRect = tooltipEl.getBoundingClientRect();
    let left = rect.left;
    let top  = rect.bottom + 8;

    if (left + ttRect.width > window.innerWidth - 12) {
      left = window.innerWidth - ttRect.width - 12;
    }
    if (left < 12) left = 12;

    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top  = `${top}px`;
  }

  function hideTooltip() {
    tooltipEl.classList.remove('visible');
  }

  document.querySelectorAll('[data-tip]').forEach(btn => {
    btn.addEventListener('mouseenter', () => showTooltip(btn));
    btn.addEventListener('mouseleave', hideTooltip);
    btn.addEventListener('mousedown', hideTooltip);
  });

  // Startwert direkt auf Bentov / Focus 10 (7.2 Hz)
  const layers = [
    { name: "L Layer 1", freq: 180.0, amp: 25, pan: -100, mute: false },
    { name: "L Layer 2", freq: 360.0, amp: 9,  pan: -100, mute: false },
    { name: "R Layer 1", freq: 187.2, amp: 25, pan:  100, mute: false },
    { name: "R Layer 2", freq: 367.2, amp: 9,  pan:  100, mute: false }
  ];

  const presets = {
    bentov: {
      noise: 14,
      layers: [
        { freq: 180.0, amp: 25, pan: -100, mute: false },
        { freq: 360.0, amp: 9,  pan: -100, mute: false },
        { freq: 187.2, amp: 25, pan:  100, mute: false },
        { freq: 367.2, amp: 9,  pan:  100, mute: false }
      ]
    },
    delta: {
      noise: 15,
      layers: [
        { freq: 150.0, amp: 32, pan: -100, mute: false },
        { freq: 300.0, amp: 10, pan: -100, mute: true  },
        { freq: 152.0, amp: 32, pan:  100, mute: false },
        { freq: 304.0, amp: 10, pan:  100, mute: true  }
      ]
    },
    theta: {
      noise: 14,
      layers: [
        { freq: 200.0, amp: 28, pan: -100, mute: false },
        { freq: 400.0, amp: 10, pan: -100, mute: true  },
        { freq: 205.5, amp: 28, pan:  100, mute: false },
        { freq: 411.0, amp: 10, pan:  100, mute: true  }
      ]
    },
    alpha: {
      noise: 12,
      layers: [
        { freq: 220.0, amp: 28, pan: -100, mute: false },
        { freq: 440.0, amp: 10, pan: -100, mute: true  },
        { freq: 230.0, amp: 28, pan:  100, mute: false },
        { freq: 460.0, amp: 10, pan:  100, mute: true  }
      ]
    },
    beta: {
      noise: 10,
      layers: [
        { freq: 260.0, amp: 26, pan: -100, mute: false },
        { freq: 520.0, amp: 10, pan: -100, mute: true  },
        { freq: 278.0, amp: 26, pan:  100, mute: false },
        { freq: 556.0, amp: 10, pan:  100, mute: true  }
      ]
    },
    gamma: {
      noise: 12,
      layers: [
        { freq: 320.0, amp: 24, pan: -100, mute: false },
        { freq: 640.0, amp: 10, pan: -100, mute: true  },
        { freq: 360.0, amp: 24, pan:  100, mute: false },
        { freq: 720.0, amp: 10, pan:  100, mute: true  }
      ]
    }
  };

  let audioCtx = null;
  let merger = null;
  let masterGain = null;
  let limiter = null;
  let nodes = [];
  let noiseNode = null;
  let noiseGain = null;
  let isPlaying = false;
  let seqTimer = null;
  let activeSeqKey = null;
  let seqStartTime = 0;
  const rowRefs = [];

  const container = document.getElementById('layersContainer');

  function formatPan(val) {
    if (val === 0) return "Mitte";
    return val < 0 ? `L ${Math.abs(val)}` : `R ${val}`;
  }

  function getBandName(diff) {
    if (diff < 0.5) return "Synchron (0 Hz)";
    if (diff < 4)   return "Delta (0.5–4 Hz)";
    if (Math.abs(diff - 7.2) < 0.15) return "Bentov-Resonanz (7.2 Hz)";
    if (diff < 8)   return "Theta (4–8 Hz)";
    if (diff <= 13) return "Alpha (8–13 Hz)";
    if (diff <= 35) return "Beta (13–35 Hz)";
    return "Gamma (35+ Hz)";
  }

  function updateBeatMonitor() {
    if (layers[0].mute || layers[2].mute) {
      document.getElementById('beat1Info').textContent = "Inaktiv (Mute)";
      document.getElementById('band1Tag').textContent = "-";
    } else {
      const d1 = Math.abs(layers[2].freq - layers[0].freq);
      document.getElementById('beat1Info').textContent = `${d1.toFixed(1)} Hz`;
      document.getElementById('band1Tag').textContent = getBandName(d1);
    }

    if (layers[1].mute || layers[3].mute) {
      document.getElementById('beat2Info').textContent = "Inaktiv (Mute)";
      document.getElementById('band2Tag').textContent = "-";
    } else {
      const d2 = Math.abs(layers[3].freq - layers[1].freq);
      document.getElementById('beat2Info').textContent = `${d2.toFixed(1)} Hz`;
      document.getElementById('band2Tag').textContent = getBandName(d2);
    }
  }

  function calcLR(ampPercent, panVal, isMuted) {
    if (isMuted || ampPercent <= 0) return { l: 0, r: 0 };
    const a = ampPercent / 100;
    const p = panVal / 100;
    return {
      l: a * (p <= 0 ? 1.0 : (1.0 - p)),
      r: a * (p >= 0 ? 1.0 : (1.0 + p))
    };
  }

  layers.forEach((layer, idx) => {
    const row = document.createElement('div');
    row.className = 'layer-row' + (layer.mute ? ' muted' : '');
    row.innerHTML = `
      <div class="layer-name">${layer.name}</div>
      <div class="control-group">
        <input type="range" class="freq-slider" min="50" max="1000" step="1" value="${layer.freq}">
        <input type="number" class="freq-num" min="1" max="20000" step="0.1" value="${layer.freq}">
      </div>
      <div class="control-group">
        <input type="range" class="amp-slider" min="0" max="100" step="1" value="${layer.amp}">
        <span class="val-label amp-val">${layer.amp}%</span>
      </div>
      <div class="control-group">
        <input type="range" class="pan-slider" min="-100" max="100" step="1" value="${layer.pan}">
        <span class="val-label pan-val">${formatPan(layer.pan)}</span>
      </div>
      <label class="mute-label">
        <input type="checkbox" class="mute-chk" ${layer.mute ? 'checked' : ''}> Mute
      </label>
    `;
    container.appendChild(row);

    const freqSlider = row.querySelector('.freq-slider');
    const freqNum    = row.querySelector('.freq-num');
    const ampSlider  = row.querySelector('.amp-slider');
    const ampVal     = row.querySelector('.amp-val');
    const panSlider  = row.querySelector('.pan-slider');
    const panVal     = row.querySelector('.pan-val');
    const muteChk    = row.querySelector('.mute-chk');

    function syncAudio() {
      updateBeatMonitor();
      if (!isPlaying || !nodes[idx]) return;
      const now = audioCtx.currentTime;
      const lr = calcLR(layers[idx].amp, layers[idx].pan, layers[idx].mute);
      nodes[idx].osc.frequency.setTargetAtTime(layers[idx].freq, now, 0.03);
      nodes[idx].gainL.gain.setTargetAtTime(lr.l, now, 0.03);
      nodes[idx].gainR.gain.setTargetAtTime(lr.r, now, 0.03);
    }

    rowRefs.push({ row, freqSlider, freqNum, ampSlider, ampVal, panSlider, panVal, muteChk, syncAudio });

    freqSlider.addEventListener('input', () => {
      stopSequence();
      freqNum.value = freqSlider.value;
      layers[idx].freq = parseFloat(freqSlider.value);
      syncAudio();
    });

    freqNum.addEventListener('input', () => {
      stopSequence();
      const v = parseFloat(freqNum.value);
      if (!isNaN(v) && v >= 1 && v <= 20000) {
        if (v >= 50 && v <= 1000) freqSlider.value = Math.round(v);
        layers[idx].freq = v;
        syncAudio();
      }
    });

    ampSlider.addEventListener('input', () => {
      stopSequence();
      const v = parseInt(ampSlider.value, 10);
      layers[idx].amp = v;
      ampVal.textContent = `${v}%`;
      syncAudio();
    });

    panSlider.addEventListener('input', () => {
      stopSequence();
      const v = parseInt(panSlider.value, 10);
      layers[idx].pan = v;
      panVal.textContent = formatPan(v);
      syncAudio();
    });

    muteChk.addEventListener('change', () => {
      stopSequence();
      layers[idx].mute = muteChk.checked;
      row.classList.toggle('muted', muteChk.checked);
      syncAudio();
    });
  });

  function applyLayerState(idx, freq, amp, pan, mute) {
    layers[idx].freq = Math.round(freq * 10) / 10;
    layers[idx].amp  = Math.round(amp);
    layers[idx].pan  = Math.round(pan);
    layers[idx].mute = mute;

    const r = rowRefs[idx];
    r.freqSlider.value = Math.min(1000, Math.max(50, Math.round(layers[idx].freq)));
    r.freqNum.value    = layers[idx].freq.toFixed(1);
    r.ampSlider.value  = layers[idx].amp;
    r.ampVal.textContent = `${layers[idx].amp}%`;
    r.panSlider.value  = layers[idx].pan;
    r.panVal.textContent = formatPan(layers[idx].pan);
    r.muteChk.checked  = layers[idx].mute;
    r.row.classList.toggle('muted', layers[idx].mute);
    r.syncAudio();
  }

  // Statische Presets
  document.querySelectorAll('.preset-btn[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      stopSequence();
      const p = presets[btn.dataset.preset];
      if (!p) return;
      p.layers.forEach((cfg, idx) => {
        applyLayerState(idx, cfg.freq, cfg.amp, cfg.pan, cfg.mute);
      });
      noiseAmpSlider.value = p.noise;
      noiseAmpVal.textContent = `${p.noise}%`;
      syncNoise();
    });
  });

  // --- DREI AUTOMATISCHE SESSION-SEQUENZER (12 Min / 25 Min / 40 Min) ---
  const sequences = {
    boost: {
      btnLabel: "⚡ Fokus-Boost (12 Min)",
      totalSec: 720,
      totalText: "12:00",
      base1: 220.0,
      base2: 440.0,
      keyframes: [
        [0,   10.0, 26, 10.0, 0,  11, "Phase 1: Alpha Zentrierung (10.0 Hz · Ankommen)"],
        [120, 10.0, 26, 10.0, 0,  11, "Phase 2: Hochfahren auf Beta + Gamma-Fokus"],
        [210, 18.0, 25, 40.0, 12, 10, "Phase 3: Fokus-Plateau (18 Hz Beta + 40 Hz Gamma)"],
        [540, 18.0, 25, 40.0, 12, 10, "Phase 4: Sanfte Rückkehr zu Alpha (10.0 Hz)"],
        [705, 10.0, 20, 10.0, 0,  10, "Phase 5: Weicher Ausklang"],
        [720, 10.0,  0, 10.0, 0,   0, "Fokus-Boost beendet"]
      ]
    },
    standard: {
      btnLabel: "⏱ Auto-Sequenz (25 Min)",
      totalSec: 1500,
      totalText: "25:00",
      base1: 180.0,
      base2: 360.0,
      keyframes: [
        [0,    10.0, 26, 10.0, 0,  14, "Phase 1: Alpha Einstieg (10.0 Hz · Beruhigung)"],
        [300,  10.0, 26, 10.0, 0,  14, "Phase 2: Sanfter Übergang Alpha → Bentov (7.2 Hz)"],
        [480,   7.2, 26,  7.2, 6,  14, "Phase 3: Focus 10 / Bentov-Resonanz (7.2 Hz)"],
        [840,   7.2, 26,  7.2, 8,  14, "Phase 4: Absinken in tiefes Theta (4.5 Hz)"],
        [1080,  4.5, 25,  7.2, 10, 15, "Phase 5: Theta-Verankerung + Gamma-Aufbau (40 Hz)"],
        [1260,  7.2, 24, 40.0, 14, 13, "Phase 6: Kohärenz-Plateau (7.2 Hz + 40 Hz Gamma)"],
        [1380,  7.2, 24, 40.0, 14, 13, "Phase 7: Sanfte Rückkehr zu Alpha (10.0 Hz)"],
        [1490, 10.0, 20, 10.0, 0,  12, "Phase 8: Weicher Ausklang"],
        [1500, 10.0,  0, 10.0, 0,   0, "Session beendet"]
      ]
    },
    deep: {
      btnLabel: "🌊 Tiefensession (40 Min)",
      totalSec: 2400,
      totalText: "40:00",
      base1: 180.0,
      base2: 360.0,
      keyframes: [
        [0,    10.0, 26, 10.0, 0,  15, "Phase 1: Ruhiger Alpha-Einstieg (10.0 Hz · 7 Min)"],
        [420,  10.0, 26, 10.0, 0,  15, "Phase 2: Übergang zu Bentov / Focus 10 (7.2 Hz)"],
        [600,   7.2, 26,  7.2, 7,  15, "Phase 3: Focus 10 Körper-Resonanz (7.2 Hz)"],
        [1080,  7.2, 26,  7.2, 8,  15, "Phase 4: Tiefer Übergang in Theta / Delta (4.5 → 3.0 Hz)"],
        [1320,  4.5, 25,  4.5, 9,  16, "Phase 5: Tiefen-Trance Plateau (3.0 Hz Delta + 4.5 Hz Theta)"],
        [1800,  3.0, 25,  4.5, 9,  16, "Phase 6: Sanfter Aufstieg zu Bentov + Gamma (40 Hz)"],
        [1980,  7.2, 24, 40.0, 13, 14, "Phase 7: Laser-Kohärenz Plateau (7.2 Hz + 40 Hz Gamma)"],
        [2160,  7.2, 24, 40.0, 13, 14, "Phase 8: Sanfte Rückkehr zu Alpha (10.0 Hz)"],
        [2385, 10.0, 20, 10.0, 0,  12, "Phase 9: Weicher Ausklang"],
        [2400, 10.0,  0, 10.0, 0,   0, "Tiefensession beendet"]
      ]
    }
  };

  function lerp(a, b, t) {
    const smoothT = (1 - Math.cos(t * Math.PI)) / 2;
    return a + (b - a) * smoothT;
  }

  function resetAllSeqButtons() {
    document.querySelectorAll('.preset-btn[data-seq]').forEach(b => {
      const cfg = sequences[b.dataset.seq];
      b.classList.remove('running');
      if (cfg) b.innerHTML = cfg.btnLabel;
    });
  }

  function stopSequence() {
    if (seqTimer) {
      clearInterval(seqTimer);
      seqTimer = null;
    }
    activeSeqKey = null;
    resetAllSeqButtons();
    document.getElementById('seqBox').classList.remove('visible');
  }

  document.querySelectorAll('.preset-btn[data-seq]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const clickedKey = btn.dataset.seq;
      const wasSame = (seqTimer && activeSeqKey === clickedKey);

      stopSequence();
      if (wasSame) return;

      const seqCfg = sequences[clickedKey];
      if (!seqCfg) return;

      if (!isPlaying) {
        await startAudio();
      }

      activeSeqKey = clickedKey;
      btn.classList.add('running');
      btn.innerHTML = "⏹ Aktiv (Klick = Stop)";
      document.getElementById('seqBox').classList.add('visible');

      seqStartTime = performance.now();

      function tickSequence() {
        const elapsed = (performance.now() - seqStartTime) / 1000;
        if (elapsed >= seqCfg.totalSec) {
          stopSequence();
          stopAudio();
          return;
        }

        const kf = seqCfg.keyframes;
        let k0 = kf[0];
        let k1 = kf[kf.length - 1];
        for (let i = 0; i < kf.length - 1; i++) {
          if (elapsed >= kf[i][0] && elapsed <= kf[i + 1][0]) {
            k0 = kf[i];
            k1 = kf[i + 1];
            break;
          }
        }

        const span = Math.max(0.001, k1[0] - k0[0]);
        const t = Math.min(1, Math.max(0, (elapsed - k0[0]) / span));

        const beat1 = lerp(k0[1], k1[1], t);
        const amp1  = lerp(k0[2], k1[2], t);
        const beat2 = lerp(k0[3], k1[3], t);
        const amp2  = lerp(k0[4], k1[4], t);
        const noise = lerp(k0[5], k1[5], t);

        applyLayerState(0, seqCfg.base1,         amp1, -100, amp1 < 0.5);
        applyLayerState(2, seqCfg.base1 + beat1, amp1,  100, amp1 < 0.5);
        applyLayerState(1, seqCfg.base2,         amp2, -100, amp2 < 0.5);
        applyLayerState(3, seqCfg.base2 + beat2, amp2,  100, amp2 < 0.5);

        noiseAmpSlider.value = Math.round(noise);
        noiseAmpVal.textContent = `${Math.round(noise)}%`;
        syncNoise();

        const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
        const secs = String(Math.floor(elapsed % 60)).padStart(2, '0');
        document.getElementById('seqPhaseText').textContent = k0[6];
        document.getElementById('seqTimeText').textContent = `${mins}:${secs} / ${seqCfg.totalText}`;
        document.getElementById('seqFill').style.width = `${(elapsed / seqCfg.totalSec) * 100}%`;
      }

      tickSequence();
      seqTimer = setInterval(tickSequence, 250);
    });
  });

  // Pink Noise Steuerung
  const noiseAmpSlider = document.getElementById('noiseAmp');
  const noiseAmpVal    = document.getElementById('noiseAmpVal');
  const noiseMuteChk   = document.getElementById('noiseMute');
  const noiseRow       = document.getElementById('noiseRow');

  function syncNoise() {
    if (!isPlaying || !noiseGain) return;
    const target = noiseMuteChk.checked ? 0 : (parseInt(noiseAmpSlider.value, 10) / 100) * 0.25;
    noiseGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.04);
  }

  noiseAmpSlider.addEventListener('input', () => {
    noiseAmpVal.textContent = `${noiseAmpSlider.value}%`;
    syncNoise();
  });

  noiseMuteChk.addEventListener('change', () => {
    noiseRow.classList.toggle('muted', noiseMuteChk.checked);
    syncNoise();
  });

  function createPinkNoiseBuffer(ctx) {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  async function startAudio() {
    if (isPlaying) return;

    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' });
    }
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    merger = audioCtx.createChannelMerger(2);

    // Headroom (-1.4 dB) + Brickwall-Limiter gegen Summen-Clipping
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.85, now);

    limiter = audioCtx.createDynamicsCompressor();
    limiter.threshold.setValueAtTime(-1.5, now);
    limiter.knee.setValueAtTime(3.0, now);
    limiter.ratio.setValueAtTime(20.0, now);
    limiter.attack.setValueAtTime(0.002, now);
    limiter.release.setValueAtTime(0.08, now);

    merger.connect(masterGain);
    masterGain.connect(limiter);
    limiter.connect(audioCtx.destination);

    nodes = layers.map(layer => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(layer.freq, now);

      const lr = calcLR(layer.amp, layer.pan, layer.mute);
      const gainL = audioCtx.createGain();
      gainL.gain.setValueAtTime(0, now);
      gainL.gain.linearRampToValueAtTime(lr.l, now + 0.08);

      const gainR = audioCtx.createGain();
      gainR.gain.setValueAtTime(0, now);
      gainR.gain.linearRampToValueAtTime(lr.r, now + 0.08);

      osc.connect(gainL);
      osc.connect(gainR);
      gainL.connect(merger, 0, 0);
      gainR.connect(merger, 0, 1);
      osc.start(now);
      return { osc, gainL, gainR };
    });

    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = createPinkNoiseBuffer(audioCtx);
    noiseNode.loop = true;

    noiseGain = audioCtx.createGain();
    const startNoise = noiseMuteChk.checked ? 0 : (parseInt(noiseAmpSlider.value, 10) / 100) * 0.25;
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(startNoise, now + 0.08);

    noiseNode.connect(noiseGain);
    noiseGain.connect(merger, 0, 0);
    noiseGain.connect(merger, 0, 1);
    noiseNode.start(now);

    isPlaying = true;
    document.getElementById('btnPlay').disabled = true;
    document.getElementById('btnStop').disabled = false;
    const st = document.getElementById('status');
    st.textContent = `Status: Hemi-Sync Stream aktiv (${audioCtx.sampleRate} Hz)`;
    st.classList.add('active');
  }

  function stopAudio() {
    stopSequence();
    if (!isPlaying) return;
    const now = audioCtx.currentTime;

    nodes.forEach(n => {
      n.gainL.gain.cancelScheduledValues(now);
      n.gainR.gain.cancelScheduledValues(now);
      n.gainL.gain.setValueAtTime(n.gainL.gain.value, now);
      n.gainR.gain.setValueAtTime(n.gainR.gain.value, now);
      n.gainL.gain.linearRampToValueAtTime(0, now + 0.08);
      n.gainR.gain.linearRampToValueAtTime(0, now + 0.08);
      n.osc.stop(now + 0.09);
    });

    if (noiseNode && noiseGain) {
      noiseGain.gain.cancelScheduledValues(now);
      noiseGain.gain.setValueAtTime(noiseGain.gain.value, now);
      noiseGain.gain.linearRampToValueAtTime(0, now + 0.08);
      noiseNode.stop(now + 0.09);
    }

    nodes = [];
    noiseNode = null;
    isPlaying = false;
    document.getElementById('btnPlay').disabled = false;
    document.getElementById('btnStop').disabled = true;
    const st = document.getElementById('status');
    st.textContent = "Status: Gestoppt";
    st.classList.remove('active');
  }

  document.getElementById('btnPlay').addEventListener('click', startAudio);
  document.getElementById('btnStop').addEventListener('click', stopAudio);

  updateBeatMonitor();
</script>
</body>
</html>
'@

[System.IO.File]::WriteAllText($htmlPath, $htmlContent, [System.Text.Encoding]::UTF8)

$browserPaths = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
)
$browserExe = $browserPaths | Where-Object { Test-Path $_ } | Select-Object -First 1
$appProfile = Join-Path $env:TEMP "ToneAmp_AppProfile"

if ($browserExe) {
    $uri = (New-Object System.Uri($htmlPath)).AbsoluteUri
    Start-Process -FilePath $browserExe -ArgumentList "--app=`"$uri`" --user-data-dir=`"$appProfile`" --window-size=845,720 --autoplay-policy=no-user-gesture-required"
} else {
    Start-Process $htmlPath
}