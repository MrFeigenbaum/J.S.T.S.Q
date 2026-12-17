// themes.js - J.S.T.S.Q Theme & Local OST Bridge
// 3 Authentic Fan-Made Themes: Postal 2, Cyberpunk 2077 (SAMURAI), The Witcher 3 (Wild Hunt / Gaunter O'Dimm)
// Strictly scoped to the extension Shadow DOM (zero host-page DOM/CSS pollution).

(function () {
  'use strict';

  const OST_TRACKS = {
    postal: {
      file: 'audio/postal2_map.mp3',
      title: 'Map Muzak',
      artist: 'Postal 2 OST'
    },
    cyberpunk: {
      file: 'audio/cyberpunk_rebel_path.mp3',
      title: 'The Rebel Path (Cello Version)',
      artist: 'Cyberpunk 2077 OST'
    },
    witcher: {
      file: 'audio/witcher3_gaunter_odimm.mp3',
      title: "Gaunter O'Dimm's Song (Extended)",
      artist: 'The Witcher 3: Hearts of Stone OST'
    }
  };

  function getAssetUrl(path) {
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
        return chrome.runtime.getURL(path);
      }
    } catch { }
    return path;
  }

  const THEMES = {
    postal: {
      id: 'postal',
      name: 'Postal 2',
      subtitle: 'Paradise, Arizona',
      motto: 'Paradise, Arizona - Just Solve The Stupid Quiz!',
      description: 'Scorched asphalt, sunset amber & dusk crimson with Postal Dude',
      swatches: ['#121113', '#C93F32', '#EB7B34', '#F2B749'],
      ost: OST_TRACKS.postal,

      colors: {
        bg: '#121113',
        surf: '#1B181C',
        card: '#231F24',
        card2: '#2C262C',
        border: 'rgba(242,183,73,0.14)',
        border2: 'rgba(235,123,52,0.36)',
        white: '#F4EDE4',
        sub: '#B3A497',
        dim: '#75685F',
        cyan: '#F2B749',
        mint: '#3ECF8E',
        amber: '#EB7B34',
        red: '#C93F32',
        purple: '#D95D39',
        gc: 'rgba(242,183,73,0.26)',
        gm: 'rgba(62,207,142,0.25)',
        ga: 'rgba(235,123,52,0.28)',
        gr: 'rgba(201,63,50,0.3)',
        gp: 'rgba(217,93,57,0.26)'
      },

      fonts: {
        main: "'Segoe UI', 'Inter', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
        display: "'Segoe UI', 'Inter', sans-serif",
        mono: "'Cascadia Mono', 'DM Mono', 'Consolas', ui-monospace, monospace"
      },

      logo: {
        type: 'image',
        getSrc: () => getAssetUrl('icons/PostalDude.jpeg')
      },

      sounds: {
        hover: { freq: 330, dur: 0.05, wave: 'triangle', gain: 0.06 },
        click: { freq: 220, dur: 0.08, wave: 'square', gain: 0.08 },
        scan: { freq: [196, 262, 330], dur: 0.25, wave: 'sine', gain: 0.08 },
        success: { freq: [262, 330, 392], dur: 0.35, wave: 'triangle', gain: 0.1 },
        error: { freq: [180, 120], dur: 0.28, wave: 'sawtooth', gain: 0.1 }
      },

      panelCss: `
        @keyframes postalDust {
          0%   { transform: translateY(0) translateX(0) scale(0.7); opacity: 0; }
          18%  { opacity: 0.72; }
          80%  { opacity: 0.45; }
          100% { transform: translateY(-460px) translateX(26px) scale(0.25); opacity: 0; }
        }
        @keyframes postalFabPulse {
          0%, 100% { box-shadow: 0 0 0 2px rgba(235,123,52,0.78), 0 0 18px rgba(235,123,52,0.34), 0 8px 24px rgba(0,0,0,0.72); }
          50%      { box-shadow: 0 0 0 2.5px #F2B749, 0 0 26px rgba(242,183,73,0.48), 0 10px 28px rgba(0,0,0,0.8); }
        }
        #fab {
          border-radius: 50%;
          background: #121113;
          animation: postalFabPulse 3.6s ease-in-out infinite;
        }
        #fab:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 0 0 2.5px #F2B749, 0 0 28px rgba(235,123,52,0.6), 0 12px 30px rgba(0,0,0,0.84);
        }
        .fab-mini-btn {
          border-radius: 50%;
          border: 1.5px solid rgba(235,123,52,0.58);
          background: rgba(18,17,19,0.92);
          color: #F4EDE4;
          box-shadow: 0 4px 14px rgba(0,0,0,0.65);
        }
        .fab-mini-btn:hover {
          border-color: #F2B749;
          color: #F2B749;
          box-shadow: 0 0 14px rgba(242,183,73,0.45);
        }
        #fab-ost-btn.playing {
          border-color: #3ECF8E;
          color: #3ECF8E;
          box-shadow: 0 0 14px rgba(62,207,142,0.45);
        }
        #fab-close-btn:hover {
          border-color: #C93F32;
          color: #FF7868;
          box-shadow: 0 0 14px rgba(201,63,50,0.5);
        }
        #panel {
          border-radius: 10px;
          border: 1px solid rgba(235,123,52,0.34);
          border-top: 3px solid #EB7B34;
          background: linear-gradient(180deg, #171418 0%, #121113 100%);
          box-shadow: 0 0 32px rgba(201,63,50,0.18), 0 22px 64px rgba(0,0,0,0.88);
        }
        #hdr, #filters, #foot, #settings-hdr, #settings-foot {
          background: rgba(13,12,14,0.95);
          border-color: rgba(242,183,73,0.16);
        }
        #hdr::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: repeating-linear-gradient(-45deg, #C93F32 0 10px, #EB7B34 10px 20px, #F2B749 20px 26px);
          opacity: 0.72;
        }
        #hdr-logo {
          border-radius: 50%;
          border: 1.5px solid rgba(235,123,52,0.8);
          box-shadow: 0 0 12px rgba(235,123,52,0.35);
        }
        #hdr-motto {
          color: #F2B749;
        }
        .scard, .card {
          border-radius: 8px;
          border: 1px solid rgba(242,183,73,0.14);
          background: rgba(27,24,28,0.94);
        }
        .scard:hover, .card:hover {
          border-color: rgba(235,123,52,0.45);
          box-shadow: 0 6px 20px rgba(201,63,50,0.14);
        }
        .s-save, .scan-btn, #ai-btn {
          color: #FFF9F2 !important;
          font-weight: 800;
          background: linear-gradient(90deg, #C93F32 0%, #EB7B34 55%, #F2B749 100%);
          border: 1px solid rgba(242,183,73,0.45);
          box-shadow: 0 4px 14px rgba(201,63,50,0.28);
        }
        .s-save:hover, .scan-btn:hover, #ai-btn:hover {
          box-shadow: 0 0 20px rgba(235,123,52,0.45);
        }
        #scroll::-webkit-scrollbar-thumb, #settings-body::-webkit-scrollbar-thumb {
          background: rgba(235,123,52,0.48);
        }
      `,

      buildPanelVfx: () => {
        const layer = document.createElement('div');
        layer.id = 'theme-vfx-layer';
        layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;';

        const glow = document.createElement('div');
        glow.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at 50% 102%, rgba(235,123,52,0.15) 0%, transparent 62%), radial-gradient(ellipse at 50% 0%, rgba(201,63,50,0.12) 0%, transparent 50%);';
        layer.appendChild(glow);

        for (let i = 0; i < 14; i++) {
          const mote = document.createElement('div');
          const size = 2 + (i % 3);
          const left = 5 + ((i * 7.3) % 90);
          const delay = ((i * 1.1) % 8).toFixed(1);
          const dur = (7 + (i % 5) * 1.6).toFixed(1);
          const color = i % 3 === 0 ? '#F2B749' : '#EB7B34';
          mote.style.cssText = `position:absolute;bottom:-8px;left:${left.toFixed(1)}%;width:${size}px;height:${size}px;border-radius:50%;background:${color};box-shadow:0 0 7px ${color};opacity:0;animation:postalDust ${dur}s linear ${delay}s infinite;`;
          layer.appendChild(mote);
        }
        return layer;
      }
    },

    cyberpunk: {
      id: 'cyberpunk',
      name: 'Cyberpunk 2077',
      subtitle: 'SAMURAI / Silverhand',
      motto: 'SAMURAI // Never Fade Away.',
      description: 'Pitch black cyber-oni crimson, ember sparks & weathered steel with Relic cyan',
      swatches: ['#060608', '#E63B28', '#EFEBE0', '#00E5FF'],
      ost: OST_TRACKS.cyberpunk,

      colors: {
        bg: '#060608',
        surf: '#0F0D11',
        card: '#171319',
        card2: '#211A22',
        border: 'rgba(230,59,40,0.28)',
        border2: 'rgba(255,107,53,0.48)',
        white: '#EFEBE0',
        sub: '#B5AEA0',
        dim: '#6E6860',
        cyan: '#00E5FF',
        mint: '#00E5FF',
        amber: '#FF5733',
        red: '#E63B28',
        purple: '#FF3326',
        gc: 'rgba(0,229,255,0.28)',
        gm: 'rgba(0,229,255,0.28)',
        ga: 'rgba(255,87,51,0.34)',
        gr: 'rgba(230,59,40,0.36)',
        gp: 'rgba(255,51,38,0.32)'
      },

      fonts: {
        main: "'Rajdhani', 'Segoe UI', -apple-system, sans-serif",
        display: "'Orbitron', 'Rajdhani', sans-serif",
        mono: "'DM Mono', 'Cascadia Mono', 'Consolas', monospace"
      },

      logo: {
        type: 'image',
        getSrc: () => getAssetUrl('icons/Samurai.jpg')
      },

      sounds: {
        hover: { freq: 920, dur: 0.04, wave: 'sawtooth', gain: 0.05 },
        click: { freq: 520, dur: 0.07, wave: 'square', gain: 0.07 },
        scan: { freq: [330, 660, 990], dur: 0.24, wave: 'sawtooth', gain: 0.06 },
        success: { freq: [523, 784, 1046], dur: 0.3, wave: 'triangle', gain: 0.08 },
        error: { freq: [160, 110], dur: 0.28, wave: 'sawtooth', gain: 0.09 }
      },

      panelCss: `
        @keyframes cpGlitch {
          0%, 91%, 100% { text-shadow: 0 0 10px rgba(230,59,40,0.55); transform: translateX(0); }
          93% { text-shadow: -2px 0 #E63B28, 2px 0 #00E5FF; transform: translateX(-1px); }
          95% { text-shadow: 2px 0 #E63B28, -2px 0 #00E5FF; transform: translateX(1px); }
          97% { text-shadow: 0 0 12px rgba(0,229,255,0.65); transform: translateX(0); }
        }
        @keyframes cpScanBeam {
          0%   { transform: translateY(-18%); opacity: 0; }
          10%  { opacity: 0.72; }
          90%  { opacity: 0.55; }
          100% { transform: translateY(580px); opacity: 0; }
        }
        @keyframes cpSpark {
          0%   { transform: translateY(0) translateX(0) scale(0.8); opacity: 0; }
          16%  { opacity: 0.9; }
          80%  { opacity: 0.65; }
          100% { transform: translateY(-500px) translateX(-14px) scale(0.2); opacity: 0; }
        }
        @keyframes cpFabGlow {
          0%, 100% { box-shadow: 0 0 0 2px #E63B28, 0 0 18px rgba(230,59,40,0.5), 0 8px 24px rgba(0,0,0,0.88); }
          50%      { box-shadow: 0 0 0 2.5px #FF5733, 0 0 28px rgba(255,87,51,0.68), 0 10px 28px rgba(0,0,0,0.92); }
        }
        #fab {
          border-radius: 12px;
          clip-path: polygon(20% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%);
          background: #000000;
          animation: cpFabGlow 3s ease-in-out infinite;
        }
        #fab:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 0 0 2.5px #00E5FF, 0 0 26px rgba(0,229,255,0.58), 0 10px 28px rgba(0,0,0,0.9);
        }
        .fab-mini-btn {
          border-radius: 6px;
          clip-path: polygon(18% 0%, 100% 0%, 100% 82%, 82% 100%, 0% 100%, 0% 18%);
          border: 1.5px solid rgba(230,59,40,0.7);
          background: rgba(6,6,8,0.94);
          color: #EFEBE0;
          box-shadow: 0 0 12px rgba(230,59,40,0.28);
        }
        .fab-mini-btn:hover {
          border-color: #00E5FF;
          color: #00E5FF;
          box-shadow: 0 0 14px rgba(0,229,255,0.5);
        }
        #fab-ost-btn.playing {
          border-color: #00E5FF;
          color: #00E5FF;
          box-shadow: 0 0 15px rgba(0,229,255,0.55);
        }
        #fab-close-btn:hover {
          border-color: #E63B28;
          color: #FF6B5B;
          box-shadow: 0 0 15px rgba(230,59,40,0.65);
        }
        #fab-dot {
          top: 4px; right: 4px;
          background: #00E5FF;
          border-color: #060608;
        }
        #panel {
          border-radius: 2px;
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
          border: 1px solid rgba(230,59,40,0.52);
          border-top: 3px solid #E63B28;
          background: linear-gradient(180deg, #0E0B0F 0%, #060608 100%);
          box-shadow: 0 0 40px rgba(230,59,40,0.24), inset 0 0 24px rgba(230,59,40,0.08), 0 22px 64px rgba(0,0,0,0.92);
        }
        #hdr, #filters, #foot, #settings-hdr, #settings-foot {
          background: rgba(8,7,9,0.95);
          border-color: rgba(230,59,40,0.26);
        }
        #hdr-text h1, .settings-title-row h2 {
          font-family: var(--display);
          letter-spacing: 1.5px;
          color: #EFEBE0;
          animation: cpGlitch 4.8s infinite;
        }
        #hdr-motto {
          color: #FF5733;
          font-family: var(--mono);
          letter-spacing: 0.45px;
          text-shadow: 0 0 10px rgba(230,59,40,0.35);
        }
        #hdr-logo {
          border-radius: 6px;
          border: 1.5px solid #E63B28;
          background: #000000;
          box-shadow: 0 0 14px rgba(230,59,40,0.45);
        }
        .scard, .card {
          border-radius: 4px;
          border: 1px solid rgba(230,59,40,0.24);
          background: rgba(15,13,17,0.94);
        }
        .scard:hover, .card:hover {
          border-color: rgba(0,229,255,0.55);
          box-shadow: 0 0 16px rgba(0,229,255,0.16);
        }
        .s-save, .scan-btn, #ai-btn {
          color: #FFF7F4 !important;
          font-weight: 800;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          background: linear-gradient(90deg, #B81D13 0%, #E63B28 55%, #FF5733 100%);
          border: 1px solid rgba(239,235,224,0.32);
          box-shadow: 0 0 16px rgba(230,59,40,0.38);
        }
        .s-save:hover, .scan-btn:hover, #ai-btn:hover {
          box-shadow: 0 0 24px rgba(255,87,51,0.58);
        }
        .card-answer-pill, .ai-badge {
          background: #00E5FF;
          color: #060608;
        }
        .choice.ai-correct {
          border-color: #00E5FF !important;
          background: linear-gradient(90deg, rgba(0,229,255,0.2) 0%, rgba(0,229,255,0.05) 100%) !important;
          box-shadow: 0 0 14px rgba(0,229,255,0.26) !important;
        }
        .choice.ai-correct .cltr {
          background: #00E5FF !important;
          color: #060608 !important;
        }
        .stoggle.on {
          background: #00E5FF;
        }
        .stoggle.on .stoggle-thumb {
          background: #060608;
        }
        #scroll::-webkit-scrollbar-thumb, #settings-body::-webkit-scrollbar-thumb {
          background: rgba(230,59,40,0.55);
        }
      `,

      buildPanelVfx: () => {
        const layer = document.createElement('div');
        layer.id = 'theme-vfx-layer';
        layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;';

        const grid = document.createElement('div');
        grid.style.cssText = [
          'position:absolute', 'inset:0',
          'background-image: linear-gradient(90deg, rgba(230,59,40,0.045) 1px, transparent 1px), linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px)',
          'background-size: 26px 26px'
        ].join(';');

        const scan = document.createElement('div');
        scan.style.cssText = [
          'position:absolute', 'inset:0',
          'background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.26) 2px, rgba(0,0,0,0.26) 4px)',
          'opacity: 0.48'
        ].join(';');

        const beam = document.createElement('div');
        beam.style.cssText = [
          'position:absolute', 'left:0', 'right:0', 'top:0', 'height:64px',
          'background: linear-gradient(180deg, transparent 0%, rgba(230,59,40,0.16) 45%, rgba(0,229,255,0.12) 55%, transparent 100%)',
          'animation: cpScanBeam 5.5s linear infinite'
        ].join(';');

        const glow = document.createElement('div');
        glow.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%, rgba(230,59,40,0.16) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(255,87,51,0.12) 0%, transparent 55%);';

        layer.appendChild(grid);
        layer.appendChild(scan);
        layer.appendChild(glow);
        layer.appendChild(beam);

        for (let i = 0; i < 18; i++) {
          const spark = document.createElement('div');
          const size = 2 + (i % 3);
          const left = 4 + ((i * 5.4) % 92);
          const delay = ((i * 0.85) % 7).toFixed(2);
          const dur = (4.8 + (i % 5) * 1.1).toFixed(1);
          const color = i % 4 === 0 ? '#00E5FF' : (i % 2 === 0 ? '#E63B28' : '#FF733B');
          spark.style.cssText = `position:absolute;bottom:-8px;left:${left.toFixed(1)}%;width:${size}px;height:${size * 1.8}px;border-radius:2px;background:${color};box-shadow:0 0 8px ${color};opacity:0;animation:cpSpark ${dur}s linear ${delay}s infinite;`;
          layer.appendChild(spark);
        }
        return layer;
      }
    },

    witcher: {
      id: 'witcher',
      name: 'The Witcher 3',
      subtitle: "Wild Hunt / O'Dimm",
      motto: 'Wild Hunt // A pact once struck...',
      description: 'Wild Hunt blood-crimson claw on pitch obsidian with steel silver & ash runes',
      swatches: ['#060607', '#E51924', '#F0EBE5', '#D6A456'],
      ost: OST_TRACKS.witcher,

      colors: {
        bg: '#060607',
        surf: '#100C0E',
        card: '#181114',
        card2: '#23171C',
        border: 'rgba(229,25,36,0.26)',
        border2: 'rgba(229,25,36,0.52)',
        white: '#F0EBE5',
        sub: '#B5ABA6',
        dim: '#6E6360',
        cyan: '#D6A456',
        mint: '#4FD18B',
        amber: '#E51924',
        red: '#E51924',
        purple: '#9E0F18',
        gc: 'rgba(214,164,86,0.28)',
        gm: 'rgba(79,209,139,0.26)',
        ga: 'rgba(229,25,36,0.34)',
        gr: 'rgba(229,25,36,0.4)',
        gp: 'rgba(158,15,24,0.34)'
      },

      fonts: {
        main: "'Inter', 'Segoe UI', -apple-system, sans-serif",
        display: "'Cinzel', Georgia, serif",
        mono: "'DM Mono', 'Cascadia Mono', Consolas, monospace"
      },

      logo: {
        type: 'image',
        getSrc: () => getAssetUrl('icons/Witcher3.jpg')
      },

      sounds: {
        hover: { freq: 392, dur: 0.08, wave: 'sine', gain: 0.06 },
        click: { freq: 294, dur: 0.12, wave: 'triangle', gain: 0.08 },
        scan: { freq: [196, 294, 392], dur: 0.35, wave: 'sine', gain: 0.07 },
        success: { freq: [392, 494, 587], dur: 0.45, wave: 'sine', gain: 0.09 },
        error: { freq: [196, 147], dur: 0.35, wave: 'triangle', gain: 0.09 }
      },

      panelCss: `
        @keyframes witcherEmber {
          0%   { transform: translateY(0) translateX(0) scale(0.8); opacity: 0; }
          18%  { opacity: 0.85; }
          80%  { opacity: 0.55; }
          100% { transform: translateY(-510px) translateX(20px) scale(0.18); opacity: 0; }
        }
        @keyframes witcherMist {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 0.78; transform: scale(1.06); }
        }
        @keyframes witcherFabPulse {
          0%, 100% { box-shadow: 0 0 0 2px #E51924, 0 0 20px rgba(229,25,36,0.48), 0 8px 24px rgba(0,0,0,0.9); }
          50%      { box-shadow: 0 0 0 2.5px #FF3B47, 0 0 32px rgba(229,25,36,0.72), 0 10px 28px rgba(0,0,0,0.92); }
        }
        #fab {
          border-radius: 50%;
          background: #000000;
          animation: witcherFabPulse 3.4s ease-in-out infinite;
        }
        #fab:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 0 0 2.5px #F0EBE5, 0 0 32px rgba(229,25,36,0.78), 0 10px 28px rgba(0,0,0,0.94);
        }
        .fab-mini-btn {
          border-radius: 50%;
          border: 1.5px solid rgba(229,25,36,0.68);
          background: rgba(8,6,7,0.94);
          color: #F0EBE5;
          box-shadow: 0 0 12px rgba(229,25,36,0.3);
        }
        .fab-mini-btn:hover {
          border-color: #D6A456;
          color: #D6A456;
          box-shadow: 0 0 14px rgba(214,164,86,0.45);
        }
        #fab-ost-btn.playing {
          border-color: #E51924;
          color: #FF6B74;
          box-shadow: 0 0 16px rgba(229,25,36,0.62);
        }
        #fab-close-btn:hover {
          border-color: #E51924;
          color: #FF5964;
          box-shadow: 0 0 15px rgba(229,25,36,0.65);
        }
        #panel {
          border-radius: 10px;
          border: 1px solid rgba(229,25,36,0.48);
          border-top: 3px solid #E51924;
          background: linear-gradient(180deg, #100B0D 0%, #060607 100%);
          box-shadow: inset 0 0 28px rgba(229,25,36,0.12), 0 0 42px rgba(229,25,36,0.22), 0 24px 70px rgba(0,0,0,0.94);
        }
        #hdr, #filters, #foot, #settings-hdr, #settings-foot {
          background: rgba(8,6,7,0.95);
          border-color: rgba(229,25,36,0.24);
        }
        #hdr-text h1, .settings-title-row h2, .scard-title {
          font-family: var(--display);
          letter-spacing: 0.9px;
          color: #F0EBE5;
          text-shadow: 0 0 12px rgba(229,25,36,0.42);
        }
        #hdr-motto {
          font-family: var(--display);
          color: #E51924;
          font-style: italic;
          text-shadow: 0 0 10px rgba(229,25,36,0.4);
        }
        #hdr-logo {
          border-radius: 50%;
          border: 1.5px solid #E51924;
          background: #000000;
          box-shadow: 0 0 14px rgba(229,25,36,0.46);
        }
        .scard, .card {
          border-radius: 8px;
          border: 1px solid rgba(229,25,36,0.22);
          background: rgba(18,12,15,0.94);
        }
        .scard:hover, .card:hover {
          border-color: rgba(229,25,36,0.58);
          box-shadow: 0 6px 22px rgba(229,25,36,0.18);
        }
        .s-save, .scan-btn, #ai-btn {
          color: #FAF6F2 !important;
          font-weight: 800;
          letter-spacing: 0.45px;
          background: linear-gradient(90deg, #7A0B12 0%, #C4121B 52%, #E51924 100%);
          border: 1px solid rgba(240,235,229,0.28);
          box-shadow: 0 0 16px rgba(229,25,36,0.34);
        }
        .s-save:hover, .scan-btn:hover, #ai-btn:hover {
          box-shadow: 0 0 24px rgba(229,25,36,0.56);
        }
        .stoggle.on {
          background: #E51924;
        }
        #scroll::-webkit-scrollbar-thumb, #settings-body::-webkit-scrollbar-thumb {
          background: rgba(229,25,36,0.52);
        }
      `,

      buildPanelVfx: () => {
        const layer = document.createElement('div');
        layer.id = 'theme-vfx-layer';
        layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;';

        const glow = document.createElement('div');
        glow.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at 50% 100%, rgba(229,25,36,0.18) 0%, transparent 64%), radial-gradient(ellipse at 50% 0%, rgba(158,15,24,0.16) 0%, transparent 52%);';
        layer.appendChild(glow);

        const mist = document.createElement('div');
        mist.style.cssText = 'position:absolute;inset:-20px;background:radial-gradient(circle at 20% 75%, rgba(229,25,36,0.09) 0%, transparent 45%), radial-gradient(circle at 80% 25%, rgba(214,164,86,0.06) 0%, transparent 40%);animation:witcherMist 7s ease-in-out infinite;';
        layer.appendChild(mist);

        for (let i = 0; i < 22; i++) {
          const ember = document.createElement('div');
          const size = 2 + (i % 3);
          const left = 4 + ((i * 4.4) % 92);
          const delay = ((i * 0.9) % 8.5).toFixed(1);
          const dur = (6.2 + (i % 5) * 1.4).toFixed(1);
          const isGold = i % 6 === 0;
          const core = isGold ? '#D6A456' : '#FF3B47';
          const halo = isGold ? 'rgba(214,164,86,0.75)' : 'rgba(229,25,36,0.85)';
          ember.style.cssText = `position:absolute;bottom:-8px;left:${left.toFixed(1)}%;width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle,#FFF2EE 0%,${core} 60%,transparent 100%);box-shadow:0 0 8px ${halo};opacity:0;animation:witcherEmber ${dur}s linear ${delay}s infinite;`;
          layer.appendChild(ember);
        }
        return layer;
      }
    }
  };

  let currentThemeId = 'postal';
  let shadowRef = null;
  let uiRefs = { fab: null, hdrLogo: null, hdrMotto: null, panel: null };
  let themeChangeCallbacks = [];
  let audioContext = null;
  let sfxEnabled = true;

  try {
    const storedSfx = localStorage.getItem('jstsq_sfx_enabled');
    if (storedSfx === 'false') sfxEnabled = false;
  } catch { }

  function getTheme(themeId = currentThemeId) {
    return THEMES[themeId] || THEMES.postal;
  }

  function getAllThemes() {
    return Object.values(THEMES).map(t => ({
      id: t.id,
      name: t.name,
      subtitle: t.subtitle,
      motto: t.motto,
      description: t.description,
      swatches: t.swatches,
      ost: t.ost
    }));
  }

  function initAudioContext(fromGesture = false) {
    if (!audioContext && fromGesture) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioContext = new Ctx();
    }
    if (audioContext && audioContext.state === 'suspended' && fromGesture) {
      audioContext.resume().catch(() => { });
    }
    return audioContext;
  }

  function playSound(name, volume = 0.5) {
    if (!sfxEnabled) return;
    const theme = getTheme();
    const spec = theme.sounds?.[name];
    if (!spec) return;
    try {
      const ctx = initAudioContext(true);
      if (!ctx || ctx.state !== 'running') return;

      const freqs = Array.isArray(spec.freq) ? spec.freq : [spec.freq];
      const dur = spec.dur || 0.12;
      const baseGain = (spec.gain || 0.08) * Math.max(0, Math.min(1, volume));
      const now = ctx.currentTime;

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = spec.wave || 'sine';
        const startAt = now + (freqs.length > 1 ? idx * (dur / freqs.length) * 0.6 : 0);
        const noteDur = freqs.length > 1 ? dur / freqs.length + 0.05 : dur;
        osc.frequency.setValueAtTime(f, startAt);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.001, baseGain), startAt + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + noteDur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + noteDur + 0.01);
      });
    } catch { }
  }

  function ensureShadowFonts(sh) {
    if (!sh || sh.getElementById('jstsq-theme-fonts')) return;
    const link = document.createElement('link');
    link.id = 'jstsq-theme-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Orbitron:wght@600;700;800&family=Rajdhani:wght@500;600;700&display=swap';
    sh.appendChild(link);
  }

  function renderLogoInto(container, theme, size) {
    if (!container || !theme?.logo) return;
    container.innerHTML = '';
    if (theme.logo.type === 'image') {
      const img = document.createElement('img');
      img.src = theme.logo.getSrc();
      img.alt = theme.name;
      img.referrerPolicy = 'no-referrer';
      img.style.cssText = `width:${size}px;height:${size}px;object-fit:cover;object-position:center;border-radius:inherit;background:#000000;display:block;user-select:none;-webkit-user-drag:none;`;
      img.addEventListener('error', () => {
        const badge = document.createElement('span');
        badge.textContent = (theme.name || 'J').charAt(0).toUpperCase();
        const bgCol = theme.colors?.red || '#C93F32';
        const fgCol = theme.colors?.white || '#FAFAFA';
        badge.style.cssText = `width:${size}px;height:${size}px;border-radius:inherit;background:${bgCol};color:${fgCol};font-weight:800;font-size:${Math.max(12, Math.round(size * 0.48))}px;display:flex;align-items:center;justify-content:center;user-select:none;`;
        img.replaceWith(badge);
      });
      container.appendChild(img);
    } else if (theme.logo.type === 'svg') {
      const wrap = document.createElement('div');
      wrap.style.cssText = `width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;overflow:hidden;`;
      wrap.innerHTML = theme.logo.svg;
      container.appendChild(wrap);
    }
  }

  function applyThemeToShadow(theme) {
    if (!shadowRef) return;
    ensureShadowFonts(shadowRef);

    const vars = Object.entries(theme.colors)
      .map(([k, v]) => `--${k}: ${v} !important;`)
      .join(' ');
    const fontVars = [
      `--font: ${theme.fonts.main} !important;`,
      `--mono: ${theme.fonts.mono} !important;`,
      `--display: ${theme.fonts.display} !important;`
    ].join(' ');

    const oldStyle = shadowRef.getElementById('jstsq-theme-styles');
    if (oldStyle) oldStyle.remove();

    const style = document.createElement('style');
    style.id = 'jstsq-theme-styles';
    style.textContent = `
      :host { ${vars} ${fontVars} }
      ${theme.panelCss || ''}
      #hdr, #settings, #filters, #ai-bar, #scroll, #foot, #key-banner, #toast { position: relative; z-index: 1; }
      #settings { position: absolute !important; z-index: 25 !important; }
      #toast { position: absolute !important; z-index: 100 !important; }
    `;
    shadowRef.appendChild(style);

    // Update FAB & Header Logos
    if (uiRefs.fab) {
      const existingDot = uiRefs.fab.querySelector('#fab-dot');
      renderLogoInto(uiRefs.fab, theme, 54);
      if (existingDot) uiRefs.fab.appendChild(existingDot);
    }
    if (uiRefs.hdrLogo) {
      renderLogoInto(uiRefs.hdrLogo, theme, 36);
    }
    if (uiRefs.hdrMotto) {
      uiRefs.hdrMotto.textContent = theme.motto;
    }

    // Update inside-panel VFX layer
    if (uiRefs.panel) {
      const oldVfx = uiRefs.panel.querySelector('#theme-vfx-layer');
      if (oldVfx) oldVfx.remove();
      if (typeof theme.buildPanelVfx === 'function') {
        const vfx = theme.buildPanelVfx();
        if (vfx) uiRefs.panel.insertBefore(vfx, uiRefs.panel.firstChild);
      }
    }
  }

  function sendAudioMessage(payload) {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
        resolve({ success: false, error: 'Extension runtime unavailable' });
        return;
      }
      try {
        chrome.runtime.sendMessage(payload, (res) => {
          if (chrome.runtime.lastError) {
            resolve({ success: false, error: chrome.runtime.lastError.message });
          } else {
            resolve(res || { success: false });
          }
        });
      } catch (e) {
        resolve({ success: false, error: e.message });
      }
    });
  }

  function applyTheme(themeId, save = true) {
    if (!THEMES[themeId]) return false;
    currentThemeId = themeId;
    const theme = THEMES[themeId];

    applyThemeToShadow(theme);

    if (save) {
      try { localStorage.setItem('jstsq_theme', themeId); } catch { }
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        try { chrome.storage.local.set({ jstsq_theme: themeId }, () => { void chrome.runtime?.lastError; }); } catch { }
      }
      sendAudioMessage({ type: 'AUDIO_SET_THEME', themeId }).then((res) => {
        if (res?.state) {
          window.dispatchEvent(new CustomEvent('jstsq-ost-state', { detail: res.state }));
        }
      });
    }

    themeChangeCallbacks.forEach(cb => {
      try { cb(themeId, theme); } catch { }
    });
    window.dispatchEvent(new CustomEvent('jstsq-theme-changed', { detail: { themeId, theme } }));
    return true;
  }

  function attachShadowRoot(sh, refs = {}) {
    shadowRef = sh;
    uiRefs = { ...uiRefs, ...refs };
    applyThemeToShadow(getTheme(currentThemeId));

    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get(['jstsq_theme', 'jstsq_sfx_enabled'], (data) => {
        if (data?.jstsq_sfx_enabled !== undefined) {
          sfxEnabled = data.jstsq_sfx_enabled !== false;
        }
        if (data?.jstsq_theme && THEMES[data.jstsq_theme] && data.jstsq_theme !== currentThemeId) {
          applyTheme(data.jstsq_theme, false);
        }
      });
    }
  }

  function playOST(themeId = currentThemeId, volume) {
    return sendAudioMessage({ type: 'AUDIO_PLAY', themeId, volume });
  }

  function autoStartOST() {
    return sendAudioMessage({ type: 'AUDIO_AUTOSTART' });
  }

  function pauseOST() {
    return sendAudioMessage({ type: 'AUDIO_PAUSE' });
  }

  function stopOST() {
    return sendAudioMessage({ type: 'AUDIO_STOP' });
  }

  function toggleOST(themeId = currentThemeId) {
    return sendAudioMessage({ type: 'AUDIO_TOGGLE', themeId });
  }

  function setOSTVolume(volume) {
    return sendAudioMessage({ type: 'AUDIO_SET_VOLUME', volume });
  }

  function getOSTState() {
    return sendAudioMessage({ type: 'AUDIO_GET_STATE' });
  }

  function isSfxEnabled() {
    return sfxEnabled;
  }

  function setSfxEnabled(val) {
    sfxEnabled = !!val;
    try { localStorage.setItem('jstsq_sfx_enabled', sfxEnabled ? 'true' : 'false'); } catch { }
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      try { chrome.storage.local.set({ jstsq_sfx_enabled: sfxEnabled }, () => { void chrome.runtime?.lastError; }); } catch { }
    }
  }

  function onThemeChange(callback) {
    themeChangeCallbacks.push(callback);
    return () => { themeChangeCallbacks = themeChangeCallbacks.filter(cb => cb !== callback); };
  }

  function initThemeSystem() {
    let savedTheme = 'postal';
    try {
      const fromLocal = localStorage.getItem('jstsq_theme');
      if (fromLocal && THEMES[fromLocal]) savedTheme = fromLocal;
    } catch { }
    currentThemeId = savedTheme;

    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get(['jstsq_theme', 'jstsq_sfx_enabled'], (data) => {
        if (data?.jstsq_sfx_enabled !== undefined) {
          sfxEnabled = data.jstsq_sfx_enabled !== false;
        }
        if (data?.jstsq_theme && THEMES[data.jstsq_theme]) {
          applyTheme(data.jstsq_theme, false);
        }
      });

      chrome.storage.onChanged?.addListener((changes, area) => {
        if (area !== 'local') return;
        if (changes.jstsq_theme?.newValue && THEMES[changes.jstsq_theme.newValue]) {
          if (changes.jstsq_theme.newValue !== currentThemeId) {
            applyTheme(changes.jstsq_theme.newValue, false);
          }
        }
        if (changes.jstsq_sfx_enabled !== undefined) {
          sfxEnabled = changes.jstsq_sfx_enabled.newValue !== false;
        }
      });
    }

    window.addEventListener('storage', (e) => {
      if (e.key === 'jstsq_theme' && e.newValue && THEMES[e.newValue] && e.newValue !== currentThemeId) {
        applyTheme(e.newValue, false);
      }
    });

    console.log('[JSTSQ] Theme system initialized:', currentThemeId);
  }

  window.JSTSQ_Theme = {
    THEMES,
    OST_TRACKS,
    getTheme,
    getAllThemes,
    getCurrentThemeId: () => currentThemeId,
    applyTheme,
    attachShadowRoot,
    renderLogoInto,
    onThemeChange,
    playSound,
    playOST,
    autoStartOST,
    pauseOST,
    stopOST,
    toggleOST,
    setOSTVolume,
    getOSTState,
    isSfxEnabled,
    setSfxEnabled,
    initThemeSystem,
    initAudioContext
  };

  initThemeSystem();
})();
