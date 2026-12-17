const MCSS = '\n  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n\n  :host {\n    all: initial !important;\n    position: fixed !important;\n    bottom: 24px !important;\n    right: 24px !important;\n    width: 0 !important;\n    height: 0 !important;\n    overflow: visible !important;\n    z-index: 2147483647 !important;\n    pointer-events: none !important;\n    display: block !important;\n    margin: 0 !important;\n    padding: 0 !important;\n    border: none !important;\n    background: transparent !important;\n\n    --bg:      #16181B;\n    --surf:    #1E2024;\n    --card:    #25282D;\n    --card2:   #2C3037;\n    --border:  rgba(255,255,255,0.08);\n    --border2: rgba(255,255,255,0.15);\n    --white:   #ECEEF0;\n    --sub:     #9BA1A8;\n    --dim:     #636972;\n\n    --cyan:   #D4A853;\n    --mint:   #3ECF8E;\n    --amber:  #D97742;\n    --red:    #C4453D;\n    --purple: #C86A44;\n\n    --gc: rgba(212,168,83,0.22);\n    --gm: rgba(62,207,142,0.24);\n    --ga: rgba(217,119,66,0.24);\n    --gr: rgba(196,69,61,0.26);\n    --gp: rgba(200,106,68,0.24);\n\n    --font: \'Segoe UI\', -apple-system, BlinkMacSystemFont, \'Inter\', Roboto, sans-serif;\n    --mono: \'Cascadia Mono\', \'Consolas\', \'DM Mono\', ui-monospace, monospace;\n\n    font-family: var(--font);\n    color: var(--white);\n  }\n\n  /* ======== FAB (Round Logo + Dock Satellite Controls) ======== */\n  #fab-dock {\n    position: absolute;\n    bottom: 0;\n    right: 0;\n    display: flex;\n    align-items: flex-end;\n    gap: 7px;\n    pointer-events: none;\n    z-index: 5;\n  }\n  #fab-controls {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    pointer-events: auto;\n    margin-bottom: 2px;\n  }\n  .fab-mini-btn {\n    width: 24px;\n    height: 24px;\n    border-radius: 50%;\n    border: 1.5px solid var(--border2);\n    background: rgba(16,16,20,0.92);\n    color: var(--sub);\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    outline: none;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.6);\n    transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;\n  }\n  .fab-mini-btn:hover {\n    transform: scale(1.12);\n    color: var(--white);\n    border-color: var(--amber);\n    box-shadow: 0 0 12px var(--ga);\n  }\n  .fab-mini-btn:active {\n    transform: scale(0.92);\n  }\n  #fab-ost-btn.playing {\n    color: var(--mint);\n    border-color: var(--mint);\n    box-shadow: 0 0 12px var(--gm);\n    animation: fabOstPulse 2.1s ease-in-out infinite;\n  }\n  #fab-close-btn:hover {\n    color: #FF6B6B;\n    border-color: var(--red);\n    box-shadow: 0 0 12px var(--gr);\n  }\n  @keyframes fabOstPulse {\n    0%, 100% { transform: scale(1); }\n    50%      { transform: scale(1.06); }\n  }\n  #fab {\n    position: relative;\n    flex-shrink: 0;\n    width: 54px;\n    height: 54px;\n    border-radius: 50%;\n    cursor: pointer;\n    user-select: none;\n    outline: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    pointer-events: auto;\n    padding: 0;\n    font-family: var(--font);\n    transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease;\n\n    background: var(--surf);\n    box-shadow:\n      0 0 0 2px rgba(217,119,66,0.65),\n      0 8px 24px rgba(0,0,0,0.65);\n  }\n  #fab:hover {\n    transform: translateY(-2px) scale(1.05);\n    box-shadow:\n      0 0 0 2.5px var(--amber),\n      0 10px 28px rgba(0,0,0,0.75);\n  }\n  #fab:active { transform: scale(0.96); }\n  #fab.open {\n    box-shadow:\n      0 0 0 2.5px var(--red),\n      0 8px 26px rgba(0,0,0,0.72);\n  }\n\n  #fab-dot {\n    position: absolute;\n    top: 2px; right: 2px;\n    width: 11px; height: 11px;\n    border-radius: 50%;\n    background: var(--mint);\n    border: 2px solid var(--bg);\n    display: none;\n    z-index: 2;\n  }\n  #fab-dot.on {\n    display: block;\n    animation: pulseDot 2.2s ease-in-out infinite;\n  }\n  @keyframes pulseDot {\n    0%, 100% { box-shadow: 0 0 4px var(--gm); transform: scale(1); }\n    50%      { box-shadow: 0 0 10px var(--gm); transform: scale(1.1); }\n  }\n\n  /* ======== PANEL (Calm Postal 2 Graphite Theme) ======== */\n  #panel {\n    position: absolute;\n    bottom: 64px;\n    right: 0;\n    width: 420px;\n    height: 560px;\n    max-height: calc(100vh - 90px);\n    min-height: 380px;\n    display: flex;\n    flex-direction: column;\n    overflow: hidden;\n    border-radius: 10px;\n    font-family: var(--font);\n\n    background: var(--bg);\n    border: 1px solid var(--border2);\n    border-top: 2px solid var(--red);\n    box-shadow: 0 22px 64px rgba(0,0,0,0.82);\n\n    opacity: 0;\n    transform: translateY(16px) scale(0.96);\n    pointer-events: none;\n    transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n  }\n  #panel.open {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n    pointer-events: all;\n  }\n\n  /* Header (2-row layout so motto never truncates) */\n  #hdr {\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n    padding: 10px 14px;\n    background: #111214;\n    border-bottom: 1px solid var(--border);\n    flex-shrink: 0;\n  }\n  #hdr-top {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    min-width: 0;\n  }\n  #hdr-sub {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    flex-wrap: wrap;\n  }\n  #hdr-motto {\n    font-size: 11px;\n    font-weight: 600;\n    color: var(--amber);\n    line-height: 1.3;\n    white-space: normal;\n    overflow: visible;\n  }\n  #hdr-pills {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    margin-left: auto;\n    flex-shrink: 0;\n  }\n  #hdr-logo {\n    width: 36px; height: 36px;\n    border-radius: 50%;\n    display: flex; align-items: center; justify-content: center;\n    background: var(--surf);\n    border: 1.5px solid rgba(217,119,66,0.65);\n    box-shadow: 0 2px 8px rgba(0,0,0,0.45);\n    overflow: hidden;\n    flex-shrink: 0;\n  }\n  #hdr-text { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 1px; overflow: hidden; }\n  #hdr-text h1 {\n    font-size: 15px; font-weight: 800;\n    color: var(--white); letter-spacing: 0.7px;\n    line-height: 1.15;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    max-width: 100%;\n  }\n  #hdr-text p {\n    font-size: 10px; color: var(--dim);\n    font-family: var(--mono);\n    white-space: nowrap;\n    line-height: 1.1;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    max-width: 100%;\n  }\n  #hdr-stat {\n    font-family: var(--mono);\n    font-size: 9px; font-weight: 600;\n    color: var(--cyan);\n    background: rgba(212,168,83,0.1);\n    border: 1px solid rgba(212,168,83,0.28);\n    padding: 2px 7px; border-radius: 4px;\n    letter-spacing: 0.4px;\n    display: none;\n    flex-shrink: 0;\n  }\n  #hdr-auto-pill, #hdr-afk-pill {\n    font-family: var(--mono);\n    font-size: 8.5px; font-weight: 700;\n    color: var(--mint);\n    background: rgba(62,207,142,0.12);\n    border: 1px solid rgba(62,207,142,0.35);\n    padding: 2px 7px; border-radius: 4px;\n    letter-spacing: 0.4px;\n    display: none;\n    cursor: pointer;\n    flex-shrink: 0;\n  }\n  #hdr-afk-pill {\n    color: var(--amber);\n    background: rgba(217,119,66,0.12);\n    border-color: rgba(217,119,66,0.42);\n  }\n  #hdr-gear, #hdr-close, #hdr-music {\n    width: 26px; height: 26px;\n    border-radius: 6px;\n    border: 1px solid var(--border);\n    background: rgba(255,255,255,0.04);\n    cursor: pointer;\n    display: flex; align-items: center; justify-content: center;\n    color: var(--sub);\n    font-size: 13px;\n    transition: all 0.15s;\n    flex-shrink: 0;\n  }\n  #hdr-gear:hover, #hdr-music:hover { color: var(--amber); border-color: var(--border2); transform: scale(1.05); }\n  #hdr-music.playing {\n    color: var(--mint);\n    border-color: var(--mint);\n    background: rgba(62,207,142,0.14);\n    box-shadow: 0 0 10px var(--gm);\n  }\n  #hdr-close:hover { color: var(--white); border-color: var(--border2); transform: scale(1.05); }\n\n  /* Key prompt banner */\n  #key-banner {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin: 8px 14px 4px;\n    padding: 10px 14px;\n    background: var(--surf);\n    border: 1px solid rgba(217,119,66,0.4);\n    border-radius: 8px;\n    box-shadow: 0 2px 8px rgba(0,0,0,0.3);\n    cursor: pointer;\n    transition: transform 0.15s, border-color 0.15s;\n    flex-shrink: 0;\n  }\n  #key-banner:hover {\n    transform: translateY(-1px);\n    border-color: rgba(217,119,66,0.65);\n  }\n  #key-banner-icon { font-size: 18px; color: var(--amber); flex-shrink: 0; }\n  #key-banner-text { flex: 1; min-width: 0; }\n  #key-banner-title {\n    font-size: 12px; font-weight: 700; color: var(--amber); margin-bottom: 2px;\n  }\n  #key-banner-sub {\n    font-size: 10px; color: var(--sub); line-height: 1.35;\n  }\n  #key-banner-arrow {\n    color: var(--amber); font-size: 14px; font-weight: bold; flex-shrink: 0;\n  }\n\n  /* ======== SETTINGS (COLLISION-FREE WITH DEDICATED SCROLL) ======== */\n  #settings {\n    position: absolute;\n    inset: 0;\n    background: var(--bg);\n    border-radius: 10px;\n    display: flex;\n    flex-direction: column;\n    z-index: 25;\n    transform: translateX(100%);\n    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n    overflow: hidden;\n  }\n  #settings.open { transform: translateX(0); }\n\n  #settings-hdr {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 12px 18px;\n    border-bottom: 1px solid var(--border);\n    background: #111214;\n    flex-shrink: 0;\n  }\n  .settings-title-row { display: flex; align-items: center; gap: 8px; }\n  .settings-title-row h2 { font-size: 14px; font-weight: 700; color: var(--white); }\n  .settings-icon-tag { font-size: 15px; color: var(--amber); }\n  .settings-close {\n    width: 24px; height: 24px;\n    border-radius: 5px;\n    border: 1px solid var(--border);\n    background: rgba(255,255,255,0.03);\n    cursor: pointer;\n    display: flex; align-items: center; justify-content: center;\n    color: var(--sub);\n    font-size: 14px;\n    transition: all 0.15s;\n  }\n  .settings-close:hover { color: var(--white); border-color: var(--border2); }\n\n  #settings-body {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding: 14px 18px;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n  }\n  #settings-body::-webkit-scrollbar { width: 6px; }\n  #settings-body::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 3px; }\n  #settings-body::-webkit-scrollbar-thumb {\n    background: var(--dim);\n    border-radius: 3px;\n  }\n  #settings-body::-webkit-scrollbar-thumb:hover { background: var(--amber); }\n\n  .scard {\n    border-radius: 8px;\n    background: var(--surf);\n    border: 1px solid var(--border);\n    padding: 13px 15px;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    flex-shrink: 0;\n    box-shadow: 0 2px 8px rgba(0,0,0,0.25);\n  }\n  .scard-hd { display: flex; align-items: center; gap: 8px; }\n  .scard-icon { display: inline-flex; align-items: center; justify-content: center; color: var(--amber); width: 18px; height: 18px; flex-shrink: 0; }\n  .scard-title { font-size: 12.5px; font-weight: 700; color: var(--white); flex: 1; }\n  .scard-pill {\n    font-family: var(--mono); font-size: 8px; font-weight: 700;\n    color: var(--cyan); background: rgba(212,168,83,0.1);\n    border: 1px solid rgba(212,168,83,0.28);\n    padding: 2px 6px; border-radius: 4px;\n    letter-spacing: 0.4px;\n  }\n  .scard-desc { font-size: 11px; color: var(--sub); line-height: 1.5; }\n\n  .sfield { display: flex; flex-direction: column; gap: 6px; }\n  .sfield label {\n    font-size: 10px; font-weight: 700;\n    color: var(--amber); letter-spacing: 0.6px;\n    text-transform: uppercase;\n  }\n  .sinput-wrap {\n    display: flex; align-items: center;\n    background: #111214;\n    border: 1px solid var(--border2);\n    border-radius: 6px;\n    overflow: hidden;\n    transition: border-color 0.15s, box-shadow 0.15s;\n  }\n  .sinput-wrap:focus-within {\n    border-color: var(--amber);\n    box-shadow: 0 0 0 2px rgba(217,119,66,0.16);\n  }\n  .sinput-wrap input {\n    flex: 1; min-width: 0;\n    font-family: var(--mono); font-size: 11.5px;\n    color: var(--white); background: transparent;\n    border: none; padding: 10px 12px;\n    outline: none;\n  }\n  .sinput-wrap input::placeholder { color: var(--dim); }\n  .s-eye-btn {\n    background: transparent; border: none;\n    color: var(--sub); cursor: pointer;\n    padding: 0 12px; font-size: 13px;\n    display: flex; align-items: center; justify-content: center;\n    transition: color 0.15s;\n  }\n  .s-eye-btn:hover { color: var(--white); }\n\n  .cookie-note {\n    display: flex; align-items: flex-start; gap: 9px;\n    font-size: 10.5px;\n    color: var(--mint);\n    line-height: 1.5;\n    background: rgba(62,207,142,0.08);\n    border: 1px solid rgba(62,207,142,0.25);\n    border-radius: 6px;\n    padding: 8px 11px;\n  }\n  .cookie-note strong { color: var(--white); font-weight: 600; }\n\n  .edx-caution {\n    display: flex; align-items: flex-start; gap: 9px;\n    font-size: 10.5px;\n    color: #F2C97D;\n    line-height: 1.5;\n    background: rgba(217,119,66,0.1);\n    border: 1px solid rgba(217,119,66,0.38);\n    border-left: 3px solid var(--red);\n    border-radius: 6px;\n    padding: 8px 11px;\n  }\n  .edx-caution strong { color: var(--white); font-weight: 700; }\n\n  .s-key-link {\n    color: var(--cyan); font-size: 11px; text-decoration: underline;\n    align-self: flex-start;\n  }\n\n  .stoggle-list { display: flex; flex-direction: column; gap: 11px; }\n  .stoggle-row {\n    display: flex; align-items: center; justify-content: space-between; gap: 12px;\n    flex-shrink: 0;\n  }\n  .stoggle-info { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }\n  .stoggle-title { font-size: 12px; font-weight: 500; color: var(--white); }\n  .stoggle-desc  { font-size: 10px; color: var(--sub); line-height: 1.4; }\n  .stoggle {\n    position: relative;\n    width: 38px; height: 22px;\n    border-radius: 11px;\n    background: rgba(255,255,255,0.14);\n    cursor: pointer;\n    transition: background 0.2s;\n    flex-shrink: 0;\n  }\n  .stoggle.on {\n    background: var(--mint);\n  }\n  .stoggle-thumb {\n    position: absolute;\n    top: 3px; left: 3px;\n    width: 16px; height: 16px;\n    border-radius: 50%;\n    background: #FFFFFF;\n    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n    box-shadow: 0 1px 4px rgba(0,0,0,0.4);\n  }\n  .stoggle.on .stoggle-thumb {\n    transform: translateX(16px);\n    background: #111214;\n  }\n\n  #settings-foot {\n    display: flex; gap: 8px;\n    padding: 12px 18px;\n    border-top: 1px solid var(--border);\n    background: #111214;\n    flex-shrink: 0;\n  }\n  .s-save {\n    flex: 1;\n    font-family: var(--font); font-size: 12px; font-weight: 700;\n    color: #FAFAFA; background: linear-gradient(90deg, #C4453D 0%, #D97742 100%);\n    border: 1px solid rgba(255,255,255,0.14); border-radius: 6px; padding: 10px 18px; cursor: pointer;\n    box-shadow: 0 2px 8px rgba(0,0,0,0.35);\n    transition: filter 0.15s, transform 0.1s;\n    text-align: center;\n  }\n  .s-save:hover { filter: brightness(1.07); transform: translateY(-1px); }\n  .s-back {\n    font-family: var(--font); font-size: 12px; font-weight: 500;\n    color: var(--sub);\n    background: rgba(255,255,255,0.04);\n    border: 1px solid var(--border);\n    border-radius: 6px; padding: 10px 16px; cursor: pointer;\n    transition: all 0.15s;\n  }\n  .s-back:hover { color: var(--white); border-color: var(--border2); }\n\n  /* Filters */\n  #filters {\n    display: none;\n    align-items: center;\n    gap: 5px;\n    padding: 8px 16px;\n    background: #111214;\n    border-bottom: 1px solid var(--border);\n    flex-shrink: 0;\n  }\n  .flbl {\n    font-size: 9px; font-weight: 600; color: var(--dim);\n    letter-spacing: 1px; text-transform: uppercase;\n    margin-right: 4px; flex-shrink: 0;\n  }\n  .fbtn {\n    font-family: var(--font); font-size: 10.5px; font-weight: 500;\n    padding: 4px 9px; border-radius: 5px;\n    border: 1px solid var(--border);\n    background: var(--surf);\n    color: var(--sub); cursor: pointer;\n    transition: all 0.15s;\n    flex-shrink: 0;\n    white-space: nowrap;\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n  }\n  .fbtn:hover { color: var(--white); border-color: var(--border2); }\n  .fbtn.on[data-f="all"]  {\n    color: var(--white); border-color: rgba(196,69,61,0.65);\n    background: rgba(196,69,61,0.18);\n  }\n  .fbtn.on[data-f="quiz"] {\n    color: var(--amber); border-color: rgba(217,119,66,0.5);\n    background: rgba(217,119,66,0.12);\n  }\n  .fbtn.on[data-f="open"] {\n    color: #60A5FA; border-color: rgba(96,165,250,0.55);\n    background: rgba(96,165,250,0.14);\n  }\n  .fbtn.on[data-f="mc"]   {\n    color: var(--mint); border-color: rgba(62,207,142,0.5);\n    background: rgba(62,207,142,0.12);\n  }\n  .fbtn.on[data-f="info"] {\n    color: var(--cyan); border-color: rgba(212,168,83,0.5);\n    background: rgba(212,168,83,0.12);\n  }\n\n  /* AI Solve bar */\n  #ai-bar {\n    display: none;\n    align-items: center;\n    justify-content: space-between;\n    padding: 8px 16px;\n    background: rgba(217,119,66,0.06);\n    border-bottom: 1px solid var(--border);\n    flex-shrink: 0;\n    gap: 8px;\n  }\n  #ai-status {\n    display: inline-flex; align-items: center; gap: 6px;\n    font-size: 11px; color: var(--amber);\n    font-family: var(--mono);\n    flex: 1; min-width: 0;\n    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  }\n  #ai-status > span { overflow: hidden; text-overflow: ellipsis; }\n  #ai-btn {\n    display: inline-flex; align-items: center; gap: 6px;\n    font-family: var(--font); font-size: 11px; font-weight: 700;\n    color: #FAFAFA;\n    background: linear-gradient(135deg, #C4453D 0%, #D97742 100%);\n    border: none; border-radius: 5px; padding: 5px 14px; cursor: pointer;\n    box-shadow: 0 2px 6px rgba(0,0,0,0.35);\n    transition: filter 0.15s, transform 0.1s;\n    white-space: nowrap; flex-shrink: 0;\n  }\n  #ai-btn:hover { filter: brightness(1.07); transform: translateY(-1px); }\n  #ai-btn:disabled { opacity: 0.45; cursor: wait; }\n\n  /* Main Scroll area */\n  #scroll {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding: 10px 14px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  #scroll::-webkit-scrollbar { width: 6px; }\n  #scroll::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 3px; }\n  #scroll::-webkit-scrollbar-thumb {\n    background: var(--dim);\n    border-radius: 3px;\n  }\n  #scroll::-webkit-scrollbar-thumb:hover { background: var(--amber); }\n\n  .sbox {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 12px;\n    padding: 44px 24px;\n    text-align: center;\n    flex-shrink: 0;\n  }\n  .sbox-icon {\n    width: 52px; height: 52px; border-radius: 50%;\n    background: var(--surf);\n    border: 1.5px solid rgba(217,119,66,0.5);\n    box-shadow: 0 4px 12px rgba(0,0,0,0.45);\n    display: flex; align-items: center; justify-content: center;\n    font-size: 20px; flex-shrink: 0;\n    color: var(--amber);\n  }\n  .sbox h3 { font-size: 14px; font-weight: 700; color: var(--white); }\n  .sbox p  { font-size: 11.5px; color: var(--sub); line-height: 1.7; max-width: 270px; }\n  .scan-btn {\n    font-family: var(--font); font-size: 12.5px; font-weight: 700;\n    color: #FAFAFA;\n    background: linear-gradient(135deg, #C4453D 0%, #D97742 100%);\n    border: none; border-radius: 6px; padding: 10px 24px; cursor: pointer;\n    box-shadow: 0 3px 10px rgba(0,0,0,0.4);\n    transition: filter 0.15s, transform 0.1s;\n    flex-shrink: 0;\n  }\n  .scan-btn:hover { filter: brightness(1.07); transform: translateY(-1px); }\n\n  .loader {\n    width: 24px; height: 24px;\n    border: 2.5px solid rgba(255,255,255,0.1);\n    border-top-color: var(--amber);\n    border-radius: 50%;\n    animation: spinLoader 0.65s linear infinite;\n    flex-shrink: 0;\n  }\n  @keyframes spinLoader { to { transform: rotate(360deg); } }\n\n  /* ======== CARDS (Calm Matte Graphite) ======== */\n  .card {\n    border-radius: 8px;\n    background: var(--surf);\n    border: 1px solid var(--border);\n    box-shadow: 0 2px 10px rgba(0,0,0,0.32);\n    overflow: hidden;\n    transition: border-color 0.15s, transform 0.12s, box-shadow 0.15s;\n    position: relative;\n    flex-shrink: 0;\n  }\n  .card:hover {\n    border-color: var(--border2);\n    transform: translateY(-1px);\n  }\n  .card.active-on-screen {\n    border-color: rgba(62,207,142,0.5);\n    box-shadow: 0 0 12px rgba(62,207,142,0.14), 0 3px 10px rgba(0,0,0,0.4);\n  }\n\n  .card-hd {\n    display: flex;\n    align-items: flex-start;\n    gap: 10px;\n    padding: 11px 14px;\n    cursor: pointer;\n    user-select: none;\n    flex-shrink: 0;\n  }\n\n  .stripe {\n    width: 3px; flex-shrink: 0; border-radius: 3px;\n    align-self: stretch; min-height: 20px; margin-top: 2px;\n    background: var(--dim);\n  }\n  .stripe.quiz { background: var(--amber); }\n  .stripe.open { background: #60A5FA; }\n  .stripe.mc   { background: var(--mint); }\n  .stripe.info { background: var(--cyan); }\n\n  .card-text { flex: 1; min-width: 0; }\n  .card-tags-row { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; flex-wrap: wrap; }\n  .card-tag {\n    font-family: var(--mono); font-size: 8px; font-weight: 600;\n    letter-spacing: 1px; text-transform: uppercase;\n    color: var(--dim);\n  }\n  .card-tag.quiz { color: var(--amber); }\n  .card-tag.open { color: #60A5FA; }\n  .card-tag.mc   { color: var(--mint); }\n  .card-tag.info { color: var(--cyan); }\n\n  /* Pill showing the answer directly on the card header! */\n  .card-answer-pill {\n    font-family: var(--mono); font-size: 8px; font-weight: 700;\n    color: #111214; background: var(--mint);\n    padding: 2px 7px; border-radius: 4px;\n    letter-spacing: 0.4px;\n    display: none;\n  }\n  .card.has-answer .card-answer-pill { display: inline-block; }\n\n  .active-badge {\n    font-family: var(--mono); font-size: 7.5px; font-weight: 700;\n    color: var(--mint); background: rgba(62,207,142,0.12);\n    border: 1px solid rgba(62,207,142,0.32);\n    padding: 1px 5px; border-radius: 3px;\n    letter-spacing: 0.4px;\n    display: none;\n  }\n  .card.active-on-screen .active-badge { display: inline-block; }\n\n  .card-q {\n    font-size: 12.5px; font-weight: 500;\n    line-height: 1.5; color: var(--white);\n    word-break: break-word;\n  }\n\n  .chevron {\n    font-size: 9px; color: var(--dim); flex-shrink: 0; margin-top: 5px;\n    transition: transform 0.2s ease; font-style: normal;\n  }\n  .card.open .chevron { transform: rotate(180deg); }\n\n  /* Card body */\n  .card-bd {\n    padding: 0 14px 12px;\n    border-top: 1px solid var(--border);\n    padding-top: 9px;\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n  }\n  .card.open .card-bd { display: flex; }\n\n  .meta { display: flex; gap: 5px; margin-bottom: 3px; flex-shrink: 0; }\n  .mpill {\n    font-family: var(--mono); font-size: 9px;\n    padding: 2px 8px; border-radius: 4px;\n    background: rgba(255,255,255,0.04);\n    border: 1px solid var(--border);\n    color: var(--sub);\n    flex-shrink: 0;\n  }\n  .mpill.t { color: var(--amber); border-color: rgba(217,119,66,0.28); background: rgba(217,119,66,0.08); }\n  .mpill.s { color: var(--mint);  border-color: rgba(62,207,142,0.28); background: rgba(62,207,142,0.08); }\n\n  /* ======== HIGHLIGHTING IN J.S.T.S.Q ======== */\n  .choice {\n    display: flex; align-items: center; gap: 9px;\n    padding: 8px 12px; border-radius: 6px;\n    background: var(--card);\n    border: 1px solid var(--border);\n    transition: all 0.18s ease;\n    position: relative;\n    flex-shrink: 0;\n    min-height: 38px;\n  }\n  .choice:hover { border-color: var(--border2); }\n\n  /* CLEAR CALM EMERALD HIGHLIGHT ON THE CORRECT CHOICE */\n  .choice.ai-correct {\n    border: 1.5px solid #3ECF8E !important;\n    background: linear-gradient(90deg, rgba(62,207,142,0.18) 0%, rgba(62,207,142,0.06) 100%) !important;\n    box-shadow: 0 0 10px rgba(62,207,142,0.2) !important;\n  }\n  .choice.ai-correct .cltr {\n    background: #3ECF8E !important;\n    color: #111214 !important;\n    font-weight: 800 !important;\n    border-radius: 4px !important;\n    padding: 1px 0 !important;\n  }\n  .choice.ai-correct .ctxt {\n    color: #FFFFFF !important;\n    font-weight: 600 !important;\n  }\n\n  /* Gently dim other choices in a solved card so correct one pops */\n  .card.has-answer .choice:not(.ai-correct) {\n    opacity: 0.58 !important;\n  }\n\n  .cltr {\n    font-family: var(--mono); font-size: 10px;\n    color: var(--dim); flex-shrink: 0; width: 17px; text-align: center;\n    transition: all 0.15s;\n  }\n  .ctxt {\n    font-size: 12px; color: var(--white);\n    line-height: 1.45; flex: 1; min-width: 0;\n    word-break: break-word;\n    transition: color 0.15s;\n  }\n\n  .choice-badges {\n    display: flex; align-items: center; gap: 5px;\n    flex-shrink: 0; margin-left: auto;\n  }\n\n  .ai-badge {\n    font-family: var(--mono); font-size: 8.5px; font-weight: 700;\n    color: #111214; background: var(--mint);\n    letter-spacing: 0.4px;\n    padding: 2px 7px; border-radius: 4px;\n    flex-shrink: 0; white-space: nowrap;\n    display: none;\n  }\n  .choice.ai-correct .ai-badge { display: inline-block; }\n\n  .auto-badge {\n    font-family: var(--mono); font-size: 8px; font-weight: 600;\n    color: var(--cyan); letter-spacing: 0.3px;\n    background: rgba(212,168,83,0.12);\n    border: 1px solid rgba(212,168,83,0.32);\n    padding: 1px 5px; border-radius: 3px;\n    flex-shrink: 0; white-space: nowrap;\n    display: none;\n  }\n  .choice.auto-selected .auto-badge { display: inline-block; }\n\n  .ai-spin {\n    width: 12px; height: 12px;\n    border: 1.5px solid rgba(217,119,66,0.22);\n    border-top-color: var(--amber);\n    border-radius: 50%;\n    animation: spinLoader 0.65s linear infinite;\n    flex-shrink: 0;\n    display: none;\n  }\n  .choice.ai-thinking .ai-spin { display: block; }\n\n  .itext {\n    font-size: 11.5px; color: var(--sub);\n    line-height: 1.75; padding: 3px 0;\n    border-top: none;\n    word-break: break-word;\n  }\n\n  /* Footer */\n  #foot {\n    display: none;\n    align-items: center;\n    justify-content: space-between;\n    padding: 8px 16px;\n    background: #111214;\n    border-top: 1px solid var(--border);\n    flex-shrink: 0;\n  }\n  #foot-note {\n    font-family: var(--mono); font-size: 9.5px; color: var(--dim);\n    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  }\n  .rescan-btn {\n    display: inline-flex; align-items: center; gap: 5px;\n    font-family: var(--font); font-size: 10.5px; font-weight: 600;\n    color: var(--sub);\n    background: var(--surf);\n    border: 1px solid var(--border);\n    border-radius: 5px; padding: 4px 12px; cursor: pointer;\n    transition: all 0.15s;\n    flex-shrink: 0;\n  }\n  .rescan-btn:hover { color: var(--amber); border-color: rgba(217,119,66,0.45); }\n\n  /* Toast notification */\n  #toast {\n    position: absolute;\n    bottom: 54px;\n    left: 12px;\n    right: 12px;\n    background: var(--surf);\n    border: 1px solid rgba(217,119,66,0.55);\n    box-shadow: 0 6px 20px rgba(0,0,0,0.65);\n    border-radius: 8px;\n    padding: 9px 13px;\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    font-size: 11.5px;\n    color: var(--white);\n    opacity: 0;\n    transform: translateY(8px);\n    pointer-events: none;\n    transition: opacity 0.25s, transform 0.25s;\n    z-index: 100;\n  }\n  #toast.show {\n    opacity: 1;\n    transform: translateY(0);\n    pointer-events: all;\n  }\n  #toast-icon {\n    display: inline-flex; align-items: center; justify-content: center;\n    color: var(--mint);\n    flex-shrink: 0;\n  }\n  #toast-msg {\n    flex: 1;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n\n  #hdr-sleep {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    background: rgba(255, 255, 255, 0.04);\n    border: 1px solid var(--border);\n    color: var(--sub);\n    font-family: var(--mono);\n    font-size: 10px;\n    font-weight: 600;\n    padding: 3px 8px;\n    border-radius: 5px;\n    cursor: pointer;\n    transition: all 0.15s;\n    flex-shrink: 0;\n  }\n  #hdr-sleep:hover {\n    color: var(--amber);\n    border-color: rgba(217, 119, 66, 0.45);\n    background: rgba(217, 119, 66, 0.12);\n  }\n\n  #hdr-quiz {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    background: rgba(212, 168, 83, 0.12);\n    border: 1px solid rgba(212, 168, 83, 0.38);\n    color: var(--cyan);\n    font-family: var(--mono);\n    font-size: 9.5px;\n    font-weight: 700;\n    padding: 3px 8px;\n    border-radius: 5px;\n    cursor: pointer;\n    transition: all 0.15s;\n    flex-shrink: 0;\n  }\n  #hdr-quiz:hover {\n    color: var(--white);\n    border-color: var(--amber);\n    background: rgba(217, 119, 66, 0.2);\n  }\n\n  /* ======== CREATE QUIZ MODAL ======== */\n  #quiz-modal {\n    position: absolute;\n    inset: 0;\n    background: var(--bg);\n    border-radius: 10px;\n    display: flex;\n    flex-direction: column;\n    z-index: 26;\n    transform: translateX(100%);\n    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n    overflow: hidden;\n  }\n  #quiz-modal.open { transform: translateX(0); }\n  #quiz-hdr {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 12px 18px;\n    border-bottom: 1px solid var(--border);\n    background: #111214;\n    flex-shrink: 0;\n  }\n  #quiz-body {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding: 13px 16px;\n    display: flex;\n    flex-direction: column;\n    gap: 11px;\n  }\n  #quiz-body::-webkit-scrollbar { width: 6px; }\n  #quiz-body::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 3px; }\n  #quiz-body::-webkit-scrollbar-thumb { background: var(--dim); border-radius: 3px; }\n  #quiz-body::-webkit-scrollbar-thumb:hover { background: var(--amber); }\n  #quiz-foot {\n    display: flex;\n    gap: 8px;\n    padding: 12px 16px;\n    border-top: 1px solid var(--border);\n    background: #111214;\n    flex-shrink: 0;\n  }\n  .qb-card {\n    border-radius: 8px;\n    background: var(--surf);\n    border: 1px solid var(--border);\n    padding: 12px 14px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    flex-shrink: 0;\n    box-shadow: 0 2px 8px rgba(0,0,0,0.25);\n  }\n  .qb-card-hd {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n  }\n  .qb-sec-title {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: var(--cyan);\n    letter-spacing: 0.3px;\n  }\n  .qb-textarea, .qb-input {\n    width: 100%;\n    background: transparent;\n    border: none;\n    outline: none;\n    color: var(--white);\n    font-family: var(--font);\n    font-size: 12px;\n    line-height: 1.45;\n  }\n  .qb-textarea {\n    resize: vertical;\n    min-height: 44px;\n    max-height: 140px;\n  }\n  .qb-textarea::placeholder, .qb-input::placeholder { color: var(--dim); }\n  .qb-divider { height: 1px; background: var(--border); }\n  .qb-type-pills { display: inline-flex; align-items: center; gap: 4px; }\n  .qb-type-pill {\n    font-family: var(--mono);\n    font-size: 9px;\n    font-weight: 700;\n    padding: 3px 7px;\n    border-radius: 4px;\n    border: 1px solid var(--border2);\n    background: #111214;\n    color: var(--sub);\n    cursor: pointer;\n    transition: all 0.14s ease;\n  }\n  .qb-type-pill:hover { color: var(--white); border-color: var(--amber); }\n  .qb-type-pill.active { color: var(--white); border-color: var(--amber); background: rgba(217,119,66,0.2); }\n  .qb-options-list { display: flex; flex-direction: column; gap: 6px; }\n  .qb-opt-row {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    background: var(--card);\n    border: 1px solid var(--border);\n    border-radius: 6px;\n    padding: 5px 8px;\n    transition: border-color 0.15s;\n  }\n  .qb-opt-row:focus-within { border-color: var(--amber); }\n  .qb-opt-ltr {\n    width: 20px;\n    height: 20px;\n    border-radius: 4px;\n    background: var(--surf);\n    border: 1px solid var(--border2);\n    color: var(--cyan);\n    font-family: var(--mono);\n    font-size: 10px;\n    font-weight: 700;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n  }\n  .qb-opt-inp {\n    flex: 1;\n    min-width: 0;\n    background: transparent;\n    border: none;\n    outline: none;\n    color: var(--white);\n    font-family: var(--font);\n    font-size: 12px;\n    padding: 2px 0;\n  }\n  .qb-opt-inp::placeholder { color: var(--dim); }\n  .qb-opt-del {\n    width: 20px;\n    height: 20px;\n    border-radius: 4px;\n    border: none;\n    background: transparent;\n    color: var(--dim);\n    font-size: 14px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n  }\n  .qb-opt-del:hover { color: #FF7B72; background: rgba(255,107,107,0.14); }\n  .qb-add-btn {\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    width: 100%;\n    padding: 6px 2px 2px;\n    background: transparent;\n    border: none;\n    color: var(--cyan);\n    font-family: var(--font);\n    font-size: 12px;\n    font-weight: 600;\n    cursor: pointer;\n    text-align: left;\n  }\n  .qb-add-btn:hover { opacity: 0.85; }\n  .qb-add-btn:disabled { opacity: 0.4; cursor: not-allowed; }\n  .qb-add-icon {\n    width: 19px;\n    height: 19px;\n    border-radius: 50%;\n    background: var(--cyan);\n    color: #111214;\n    font-size: 14px;\n    font-weight: 800;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    line-height: 1;\n    flex-shrink: 0;\n  }\n  .qb-err {\n    display: none;\n    padding: 8px 11px;\n    border-radius: 6px;\n    background: rgba(196,69,61,0.16);\n    border: 1px solid rgba(196,69,61,0.45);\n    color: #FFB4AE;\n    font-size: 11px;\n    line-height: 1.4;\n  }\n  .qb-loading {\n    display: none;\n    align-items: center;\n    justify-content: center;\n    gap: 9px;\n    padding: 11px;\n    border-radius: 8px;\n    background: var(--surf);\n    border: 1px solid var(--border);\n    font-size: 11px;\n    color: var(--cyan);\n    font-family: var(--mono);\n  }\n  .qb-result {\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    background: var(--surf);\n    border: 1px solid rgba(62,207,142,0.38);\n    border-left: 3px solid var(--mint);\n    border-radius: 8px;\n    padding: 11px 13px;\n    flex-shrink: 0;\n  }\n  .qb-result.is-warn { border-color: rgba(217,119,66,0.45); border-left-color: var(--amber); }\n  .qb-res-badges { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }\n  .qb-ver-pill {\n    font-family: var(--mono);\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 3px 8px;\n    border-radius: 999px;\n    background: rgba(62,207,142,0.16);\n    border: 1px solid rgba(62,207,142,0.45);\n    color: var(--mint);\n  }\n  .qb-result.is-warn .qb-ver-pill { background: rgba(217,119,66,0.16); border-color: rgba(217,119,66,0.45); color: var(--amber); }\n  .qb-model-pill { font-family: var(--mono); font-size: 9px; color: var(--sub); background: #111214; border: 1px solid var(--border); padding: 2px 7px; border-radius: 4px; }\n  .qb-res-summary { font-size: 12px; font-weight: 700; color: var(--mint); line-height: 1.4; }\n  .qb-result.is-warn .qb-res-summary { color: var(--amber); }\n  .qb-res-opts { display: flex; flex-direction: column; gap: 5px; }\n  .qb-res-opt { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 6px; background: var(--card); border: 1px solid var(--border); font-size: 11.5px; color: var(--sub); }\n  .qb-res-opt.is-correct { background: linear-gradient(90deg, rgba(62,207,142,0.2) 0%, rgba(62,207,142,0.06) 100%); border-color: var(--mint); color: #FFFFFF; font-weight: 600; }\n  .qb-res-opt-tag { margin-left: auto; font-family: var(--mono); font-size: 8.5px; font-weight: 800; padding: 2px 6px; border-radius: 4px; background: var(--mint); color: #111214; }\n  .qb-res-open { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 9px 11px; border-radius: 6px; background: rgba(62,207,142,0.1); border: 1px solid rgba(62,207,142,0.35); color: var(--white); font-size: 12px; font-weight: 600; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }\n  .qb-copy-btn { background: rgba(62,207,142,0.16); color: var(--mint); border: 1px solid rgba(62,207,142,0.4); border-radius: 5px; padding: 4px 8px; font-family: var(--mono); font-size: 9px; font-weight: 700; cursor: pointer; flex-shrink: 0; }\n  .qb-copy-btn:hover { background: var(--mint); color: #111214; }\n  .qb-exp-box { padding: 9px 11px; border-radius: 6px; background: #111214; border: 1px solid var(--border); display: flex; flex-direction: column; gap: 4px; }\n  .qb-exp-title { font-family: var(--mono); font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: var(--cyan); }\n  .qb-exp-body { font-size: 11.5px; color: var(--white); line-height: 1.5; white-space: pre-wrap; word-break: break-word; }\n  .qb-passes { font-family: var(--mono); font-size: 9px; color: var(--dim); line-height: 1.4; }\n  .qb-dropzone { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 11px; border: 1.5px dashed var(--border2); border-radius: 7px; background: rgba(0,0,0,0.22); color: var(--sub); font-size: 11px; font-weight: 600; cursor: pointer; transition: border-color 0.15s, color 0.15s, background 0.15s; text-align: center; }\n  .qb-dropzone:hover, .qb-dropzone.dragover { border-color: var(--cyan); color: var(--white); background: rgba(212,168,83,0.08); }\n  .qb-img-previews { display: none; flex-wrap: wrap; gap: 7px; margin-top: 2px; }\n  .qb-img-thumb { position: relative; width: 68px; height: 52px; border-radius: 6px; overflow: hidden; border: 1px solid var(--border2); background: #111214; flex-shrink: 0; }\n  .qb-img-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  .qb-img-rm { position: absolute; top: 2px; right: 2px; width: 17px; height: 17px; border-radius: 50%; border: none; background: rgba(17,18,20,0.88); color: #FFFFFF; font-size: 12px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; }\n  .qb-img-rm:hover { background: var(--red); }\n\n';
(
  function () {
    'use strict';
    const __host = (window.location.hostname || '').toLowerCase();
    if (/(?:^|\.)(?:edx\.org|openedx\.org|epam\.com)$/.test(__host) || __host.includes('openedx')) return;
    const IS_TOP_FRAME = (window === window.top);
    if (IS_TOP_FRAME && document.getElementById('__mc')) return;

    function safeStorageSet(obj) {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          chrome.storage.local.set(obj, () => { void chrome.runtime?.lastError; });
        }
      } catch { }
    }

    function safeStorageRemove(keys) {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          chrome.storage.local.remove(keys, () => { void chrome.runtime?.lastError; });
        }
      } catch { }
    }

    function sendRuntimeMsg(payload) {
      return new Promise((resolve) => {
        try {
          if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
            resolve({ success: false, error: 'Extension runtime unavailable' });
            return;
          }
          chrome.runtime.sendMessage(payload, (res) => {
            if (chrome.runtime?.lastError) {
              resolve({ success: false, error: chrome.runtime.lastError.message });
              return;
            }
            resolve(res);
          });
        } catch (err) {
          resolve({ success: false, error: err?.message || 'Runtime messaging error' });
        }
      });
    }

    function ensurePageWorldBridge() {
      try {
        if (document.documentElement.getAttribute('data-jstsq-pw') === '1') return;
        if (typeof chrome === 'undefined' || !chrome.runtime?.getURL) return;
        const s = document.createElement('script');
        s.src = chrome.runtime.getURL('pageWorld.js');
        s.onload = () => { try { s.remove(); } catch { } };
        s.onerror = () => { try { s.remove(); } catch { } };
        (document.head || document.documentElement).appendChild(s);
      } catch { }
    }
    ensurePageWorldBridge();

    // Observer refs for cleanup
    let frameMutationObserver = null;
    let pageMutationObserver = null;
    let elementWatcher = null;

    // Initialize platform registry
    if (window.JSTSQ_Utils) {
      const { registerPlatform, logger } = window.JSTSQ_Utils;
      const log = logger('Content');

      // Register known platforms
      registerPlatform('mentimeter', {
        hostnamePatterns: ['menti.com', 'mentimeter.com'],
        domSelectors: ['[data-functional-selector*="answer"]', '[class*="presentation"]'],
        priority: 10
      });
      registerPlatform('kahoot', {
        hostnamePatterns: ['kahoot.it'],
        domSelectors: ['[data-functional-selector^="answer-"]', '[data-functional-selector^="multi-select-quiz-answer-"]'],
        priority: 10
      });
      registerPlatform('quizizz', {
        hostnamePatterns: ['quizizz.com', 'wayground.com'],
        domSelectors: ['.question-text-color', '[data-testid="question-container"]'],
        priority: 10
      });
      registerPlatform('google-forms', {
        hostnamePatterns: ['docs.google.com/forms', 'forms.google.com'],
        domSelectors: '[data-item-id], .freebirdFormviewerViewFormCard, .geS5n, .Qr7Oae',
        priority: 10
      });
      registerPlatform('microsoft-forms', {
        hostnamePatterns: ['forms.office.com', 'forms.cloud.microsoft'],
        domSelectors: '[data-automation-id="questionItem"]',
        priority: 10
      });
      registerPlatform('canvas', {
        hostnamePatterns: ['instructure.com', 'canvas.'],
        domSelectors: '.ic-Layout-contentMain, [data-testid="question-text"]',
        priority: 8
      });
      registerPlatform('blackboard', {
        hostnamePatterns: ['blackboard.'],
        domSelectors: '.question-text, .vtbegenerated',
        priority: 8
      });
      registerPlatform('moodle', {
        hostnamePatterns: ['moodle.'],
        domSelectors: '.que, .qtext',
        priority: 8
      });
      registerPlatform('blooket', {
        hostnamePatterns: ['blooket.com'],
        domSelectors: '[data-testid="question-text"], .game-question',
        priority: 8
      });
      registerPlatform('gimkit', {
        hostnamePatterns: ['gimkit.com'],
        domSelectors: '.kit-question, .question-text',
        priority: 8
      });
      registerPlatform('quizlet', {
        hostnamePatterns: ['quizlet.com'],
        domSelectors: '.TermText, .SetPageTerm-wordText',
        priority: 8
      });
      registerPlatform('slido', {
        hostnamePatterns: ['sli.do', 'slido.com'],
        domSelectors: '[data-cy="question-text"], .poll-question',
        priority: 8
      });
      registerPlatform('typeform', {
        hostnamePatterns: ['typeform.com'],
        domSelectors: '.Question, [data-question]',
        priority: 8
      });
      registerPlatform('wooclap', {
        hostnamePatterns: ['wooclap.com'],
        domSelectors: '.question-content, .woo-question',
        priority: 8
      });
      registerPlatform('ahaslides', {
        hostnamePatterns: ['ahaslides.com'],
        domSelectors: '.slide-question, .question-text',
        priority: 8
      });
      registerPlatform('socrative', {
        hostnamePatterns: ['socrative.com'],
        domSelectors: '.question-text, .question-container',
        priority: 8
      });

      log.info('Platform registry initialized:', window.JSTSQ_Utils.getAllPlatforms());
    }

    function isQuizPlatformOrHasQuestions() {
      const h = window.location.hostname.toLowerCase();
      const quizDomains = [
        'menti.com', 'kahoot.it', 'quizizz.com', 'wayground.com',
        'forms.google.com', 'docs.google.com', 'forms.office.com', 'forms.cloud.microsoft',
        'canvas', 'instructure.com', 'blackboard', 'moodle', 'schoology',
        'blooket.com', 'gimkit.com', 'quizlet.com', 'typeform.com',
        'sli.do', 'slido.com', 'socrative.com', 'ahaslides.com', 'wooclap.com'
      ];
      if (quizDomains.some(d => h.includes(d))) return true;
      return Boolean(document.querySelector(
        '[data-functional-selector*="answer"], [class*="quiz"], [class*="question"], ' +
        '[role="radiogroup"], input[type="radio"], input[type="checkbox"], [role="checkbox"], .que'
      ));
    }

    /* -- SHARED HIGHLIGHT STYLE & OPEN EDX / IFRAME ENGINE (RUNS IN ALL FRAMES) -- */
    const SHARED_PAGE_ATTR = 'data-mc-answer';

    const JSTSQ_ICONS = {
      shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
      alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
      bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
      moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
      key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
      user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      gamepad: '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
      sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
      edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
      copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
      refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
      music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
      close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      plus: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/>',
      volume2: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'
    };

    function svgIcon(name, size = 14) {
      const body = JSTSQ_ICONS[name] || JSTSQ_ICONS.check;
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;flex-shrink:0;">${body}</svg>`;
    }

    function setIconLabel(node, iconName, text, size = 13) {
      if (!node) return;
      node.innerHTML = svgIcon(iconName, size);
      const sp = document.createElement('span');
      sp.textContent = String(text ?? '');
      node.appendChild(sp);
    }

    function injectHighlightStyle(doc = document) {
      if (!doc || !doc.head || doc.getElementById('__mc-page-style')) return;
      const st = doc.createElement('style');
      st.id = '__mc-page-style';
      st.textContent = `
        [data-mc-answer="correct"] {
          outline: 2.5px solid #3ECF8E !important;
          outline-offset: 1px !important;
          border-color: #3ECF8E !important;
          box-shadow: 0 0 14px rgba(62,207,142,0.35), inset 0 0 8px rgba(62,207,142,0.14) !important;
          background: rgba(62,207,142,0.12) !important;
          position: relative !important;
          transition: outline 0.25s ease, box-shadow 0.25s ease, background 0.25s ease !important;
        }
        [data-mc-answer="correct"]::after {
          content: "\u2713 CORRECT";
          position: absolute;
          top: 50% !important;
          right: 18px !important;
          transform: translateY(-50%) !important;
          background: #3ECF8E;
          color: #111214;
          font-size: 9.5px;
          font-weight: 700;
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
          letter-spacing: 0.5px;
          padding: 4px 10px;
          border-radius: 4px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.45);
          z-index: 999999;
          pointer-events: none;
          animation: mcPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        input[data-mc-answer="correct"]::after,
        textarea[data-mc-answer="correct"]::after,
        select[data-mc-answer="correct"]::after {
          display: none !important;
          content: none !important;
        }
        @keyframes mcPop {
          from { opacity: 0; transform: translateY(calc(-50% + 4px)) scale(0.9); }
          to   { opacity: 1; transform: translateY(-50%) scale(1); }
        }
        [data-mc-answer="wrong"] {
          opacity: 0.54 !important;
          transition: opacity 0.3s ease !important;
        }
      `;
      doc.head.appendChild(st);
    }

    function extractElementImages(container, prefixLabel = 'Question Figure', excludeSelector = '') {
      if (!container) return [];
      const found = [];
      const seenKeys = new Set();
      const media = Array.from(container.querySelectorAll('img, svg'));

      for (const el of media) {
        if (el.closest?.('#__mc, .status-icon, .icon, .fa, .sr, .notification')) continue;
        if (excludeSelector && el.closest?.(excludeSelector)) continue;

        if (el.tagName === 'IMG') {
          const src = (el.currentSrc || el.getAttribute('src') || '').trim();
          if (!src || src.startsWith('javascript:')) continue;
          const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0, height: 0 };
          const w = el.naturalWidth || el.width || rect.width || 0;
          const h = el.naturalHeight || el.height || rect.height || 0;
          if (el.complete && el.naturalWidth > 0 && (el.naturalWidth < 28 || el.naturalHeight < 28)) continue;
          if (w > 0 && h > 0 && (w < 28 || h < 28)) continue;
          const alt = (el.getAttribute('alt') || el.getAttribute('title') || '').trim();
          const key = 'img:' + src;
          if (seenKeys.has(key)) continue;
          seenKeys.add(key);
          found.push({ el, url: src, alt, label: prefixLabel, isSvg: false });
        } else if (el.tagName === 'SVG') {
          if (el.closest?.('button, .status-icon, .icon')) continue;
          const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0, height: 0 };
          if (rect.width < 48 || rect.height < 48) continue;
          const svgKey = 'svg:' + Math.round(rect.width) + 'x' + Math.round(rect.height) + ':' + (el.innerHTML || '').slice(0, 60);
          if (seenKeys.has(svgKey)) continue;
          seenKeys.add(svgKey);
          found.push({
            el,
            url: '',
            alt: (el.getAttribute('aria-label') || 'Diagram').trim(),
            label: `${prefixLabel} Diagram`,
            isSvg: true
          });
        }
      }
      return found;
    }

    async function serializeSlideImages(rawImages) {
      if (!Array.isArray(rawImages) || rawImages.length === 0) return [];
      const out = [];

      function blobToBase64(blob) {
        return new Promise((resolve) => {
          try {
            const reader = new FileReader();
            reader.onloadend = () => {
              const res = String(reader.result || '');
              const idx = res.indexOf(',');
              resolve(idx !== -1 ? res.slice(idx + 1) : '');
            };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(blob);
          } catch { resolve(''); }
        });
      }

      async function rasterizeToData(imgEl, isSvg, url) {
        try {
          let srcImg = imgEl;
          let revokeUrl = null;
          if (isSvg && imgEl) {
            const xml = new XMLSerializer().serializeToString(imgEl);
            const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
            revokeUrl = URL.createObjectURL(svgBlob);
            srcImg = await new Promise((res) => {
              const im = new Image();
              im.onload = () => res(im);
              im.onerror = () => res(null);
              im.src = revokeUrl;
            });
          }
          if (!srcImg) {
            if (revokeUrl) URL.revokeObjectURL(revokeUrl);
            return null;
          }
          const natW = srcImg.naturalWidth || srcImg.width || srcImg.getBoundingClientRect?.().width || 0;
          const natH = srcImg.naturalHeight || srcImg.height || srcImg.getBoundingClientRect?.().height || 0;
          if (!natW || !natH) {
            if (revokeUrl) URL.revokeObjectURL(revokeUrl);
            return null;
          }
          const scale = Math.min(1, 1280 / Math.max(natW, natH));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(natW * scale));
          canvas.height = Math.max(1, Math.round(natH * scale));
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(srcImg, 0, 0, canvas.width, canvas.height);
            const mimeType = isSvg ? 'image/png' : 'image/jpeg';
            const dataUrl = canvas.toDataURL(mimeType, 0.85);
            if (revokeUrl) URL.revokeObjectURL(revokeUrl);
            const comma = dataUrl.indexOf(',');
            if (comma !== -1) {
              return { mimeType, data: dataUrl.slice(comma + 1) };
            }
          }
          if (revokeUrl) URL.revokeObjectURL(revokeUrl);
        } catch { }

        if (url && /^https?:\/\//i.test(url)) {
          try {
            const resp = await fetch(url, { credentials: 'include' });
            if (resp.ok) {
              const blob = await resp.blob();
              if (blob.size > 0 && blob.size <= 5 * 1024 * 1024 && blob.type.startsWith('image/') && !blob.type.includes('svg')) {
                const data = await blobToBase64(blob);
                if (data) return { mimeType: blob.type, data };
              }
            }
          } catch { }
        }
        return null;
      }

      for (const item of rawImages.slice(0, 6)) {
        if (!item) continue;
        if (item.data) {
          out.push({ mimeType: item.mimeType || 'image/jpeg', data: item.data, url: item.url || '', label: item.label || 'Figure', alt: item.alt || '' });
          continue;
        }
        let absUrl = item.url || '';
        if (absUrl && !absUrl.startsWith('data:') && !/^https?:\/\//i.test(absUrl)) {
          try { absUrl = new URL(absUrl, document.baseURI).href; } catch { }
        }
        if (absUrl.startsWith('data:image/') && !absUrl.startsWith('data:image/svg')) {
          const comma = absUrl.indexOf(',');
          const hdr = absUrl.slice(5, comma);
          const mimeType = hdr.split(';')[0] || 'image/png';
          if (comma !== -1) {
            out.push({ mimeType, data: absUrl.slice(comma + 1), url: '', label: item.label || 'Figure', alt: item.alt || '' });
            continue;
          }
        }
        const encoded = await rasterizeToData(item.el, !!item.isSvg, absUrl);
        if (encoded?.data) {
          out.push({ mimeType: encoded.mimeType, data: encoded.data, url: absUrl, label: item.label || 'Figure', alt: item.alt || '' });
        } else if (absUrl) {
          out.push({ mimeType: 'image/jpeg', data: '', url: absUrl, label: item.label || 'Figure', alt: item.alt || '', needsBgFetch: true });
        }
      }
      return out;
    }

    if (!IS_TOP_FRAME) return;

    /* -- API KEY & STORAGE HELPERS (CHROME.STORAGE.LOCAL + LOCALSTORAGE ONLY, NO COOKIES) -- */
    let cachedApiKey = '';

    function cleanApiKey(raw) {
      if (!raw) return '';
      return String(raw)
        .trim()
        .replace(/^bearer\s+/i, '')
        .replace(/^key=/i, '')
        .replace(/^["'`]|["'`]$/g, '')
        .trim();
    }

    function getCookie(name) {
      try {
        const cname = name + '=';
        const decoded = decodeURIComponent(document.cookie || '');
        const parts = decoded.split(';');
        for (let i = 0; i < parts.length; i++) {
          let c = parts[i].trim();
          if (c.indexOf(cname) === 0) return c.substring(cname.length, c.length);
        }
      } catch { }
      return '';
    }

    function deleteCookie(name) {
      try {
        const isSecure = location.protocol === 'https:' ? ';Secure' : '';
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;SameSite=Lax' + isSecure;
      } catch { }
    }

    let keyLoadPromise = null;

    function getCurrentProvider() {
      return localStorage.getItem('mc_ai_provider') || 'gemini';
    }

    function getProviderKeyStorageKey(provider) {
      return provider === 'nvidia' ? 'mc_nvidia_key' : 'mc_gemini_key';
    }

    function getProviderKeyPrefix(provider) {
      return provider === 'nvidia' ? ['nvapi-'] : ['AIza', 'AQ.'];
    }

    function getApiKey(provider) {
      const prov = provider || getCurrentProvider();
      const storageKey = getProviderKeyStorageKey(prov);
      const fromStorage = localStorage.getItem(storageKey) || '';
      return cleanApiKey(fromStorage);
    }

    function ensureApiKeyLoaded(provider) {
      const prov = provider || getCurrentProvider();
      const storageKey = getProviderKeyStorageKey(prov);
      const cachedKeyName = '__mc_cached_' + prov + '_key';
      const fromStorage = localStorage.getItem(storageKey) || '';
      const cached = localStorage.getItem(cachedKeyName) || '';
      const immediate = cleanApiKey(fromStorage || cached);
      if (immediate) {
        try { localStorage.setItem(cachedKeyName, immediate); } catch { }
        return Promise.resolve(immediate);
      }
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        const lookupKeys = prov === 'gemini' ? [storageKey, 'mc_key'] : [storageKey];
        return new Promise((resolve) => {
          chrome.storage.local.get(lookupKeys, (res) => {
            const raw = prov === 'gemini' ? (res?.mc_gemini_key || res?.mc_key || '') : (res?.[storageKey] || '');
            const cleaned = cleanApiKey(raw);
            if (cleaned) {
              try {
                localStorage.setItem(storageKey, cleaned);
                localStorage.setItem(cachedKeyName, cleaned);
              } catch { }
            }
            resolve(cleaned);
          });
        });
      }
      return Promise.resolve('');
    }

    function saveApiKey(raw, provider) {
      const prov = provider || getCurrentProvider();
      const storageKey = getProviderKeyStorageKey(prov);
      const cachedKeyName = '__mc_cached_' + prov + '_key';
      const key = cleanApiKey(raw);
      // Always clear any legacy cookies on the host so API keys are never sent in Cookie headers
      deleteCookie('mc_gemini_key');
      deleteCookie('mc_nvidia_key');
      if (key) {
        try { localStorage.setItem(storageKey, key); } catch { }
        try { localStorage.setItem(cachedKeyName, key); } catch { }
        safeStorageSet({ [storageKey]: key });
      }
      else {
        try { localStorage.removeItem(storageKey); } catch { }
        try { localStorage.removeItem(cachedKeyName); } catch { }
        safeStorageRemove([storageKey]);
      }
    }

    // One-time migration from legacy cookies (then immediately delete them) + preload keys from chrome.storage.local
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get
        (
          ['mc_ai_provider', 'mc_gemini_key', 'mc_nvidia_key', 'mc_key'], (res) => {
            if (res?.mc_ai_provider === 'gemini' || res?.mc_ai_provider === 'nvidia') {
              try { localStorage.setItem('mc_ai_provider', res.mc_ai_provider); } catch { }
            }
            const legacyGemCookie = cleanApiKey(getCookie('mc_gemini_key'));
            const legacyNvCookie = cleanApiKey(getCookie('mc_nvidia_key'));
            deleteCookie('mc_gemini_key');
            deleteCookie('mc_nvidia_key');

            const gemRaw = res?.mc_gemini_key || res?.mc_key || legacyGemCookie || '';
            if (gemRaw) {
              cachedApiKey = cleanApiKey(gemRaw);
              try {
                localStorage.setItem('mc_gemini_key', cachedApiKey);
                localStorage.setItem('__mc_cached_gemini_key', cachedApiKey);
              } catch { }
              if (!res?.mc_gemini_key && legacyGemCookie) {
                safeStorageSet({ mc_gemini_key: cachedApiKey });
              }
            }
            const nvRaw = res?.mc_nvidia_key || legacyNvCookie || '';
            if (nvRaw) {
              const cleanedNv = cleanApiKey(nvRaw);
              try {
                localStorage.setItem('mc_nvidia_key', cleanedNv);
                localStorage.setItem('__mc_cached_nvidia_key', cleanedNv);
              } catch { }
              if (!res?.mc_nvidia_key && legacyNvCookie) {
                safeStorageSet({ mc_nvidia_key: cleanedNv });
              }
            }
          }
        );
    }


    /* -- RESPONSE DELAY CONFIG (EXACT MILLISECONDS, SUPPORTS 0ms / 0.01ms) -- */
    function parseDelayMs(val, fallback = 50) {
      if (val === null || val === undefined || val === '') return fallback;
      const n = typeof val === 'number' ? val : parseFloat(String(val).trim());
      if (!Number.isFinite(n) || n < 0) return fallback;
      return n;
    }

    function formatDelayMs(ms) {
      const n = Math.max(0, Number(ms) || 0);
      if (n === 0) return '0ms';
      if (n < 1) return `${parseFloat(n.toFixed(2))}ms`;
      if (n < 1000) return `${parseFloat(n.toFixed(1))}ms`;
      return `${(n / 1000).toFixed(2)}s`;
    }

    let cfgDelayMin = parseDelayMs(localStorage.getItem('mc_delay_min'), 50);
    let cfgDelayMax = parseDelayMs(localStorage.getItem('mc_delay_max'), 50);











    /* -- PLAYER NAME CONFIG -- */
    let cfgPlayerName = localStorage.getItem('mc_player_name') || '';
    let cfgAutoName = localStorage.getItem('mc_auto_name') !== 'false';

    // Preload player name from chrome.storage.local
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get(['mc_player_name', 'mc_auto_name', 'mc_delay_min', 'mc_delay_max'], (data) => {
        if (data?.mc_delay_min !== undefined) cfgDelayMin = parseDelayMs(data.mc_delay_min, cfgDelayMin);
        if (data?.mc_delay_max !== undefined) cfgDelayMax = Math.max(cfgDelayMin, parseDelayMs(data.mc_delay_max, cfgDelayMax));
        if (data?.mc_player_name !== undefined) {
          cfgPlayerName = data.mc_player_name;
          try { localStorage.setItem('mc_player_name', cfgPlayerName); } catch (e) { }
        }
        if (data?.mc_auto_name !== undefined) {
          cfgAutoName = data.mc_auto_name;
          try { localStorage.setItem('mc_auto_name', cfgAutoName ? 'true' : 'false'); } catch (e) { }
        }
      });
    }

    /* -- HOST + SHADOW ROOT -- */
    const host = document.createElement('div');
    host.id = '__mc';
    host.style.cssText =
      [
        'all: initial !important',
        'position: fixed !important',
        'bottom: 24px !important',
        'right: 24px !important',
        'width: 0 !important',
        'height: 0 !important',
        'overflow: visible !important',
        'z-index: 2147483647 !important',
        'pointer-events: none !important',
        'margin: 0 !important',
        'padding: 0 !important',
        'border: none !important',
        'background: transparent !important',
        'display: block !important'
      ].join('; ');

    (document.documentElement || document.body).appendChild(host);
    const sh = host.attachShadow({ mode: 'open' });

    /* -- INJECT FONTS & STYLES -- */
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=DM+Mono:wght@400;500;700&display=swap';
    sh.appendChild(fontLink);

    const styleEl = document.createElement('style');
    styleEl.textContent = MCSS;
    sh.appendChild(styleEl);

    /* -- POSTAL 2 LOGO HELPER -- */
    function getPostalLogoUrl() {
      try {
        if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
          return chrome.runtime.getURL('icons/PostalDude.jpeg');
        }
      } catch { }
      return '';
    }

    function createPostalLogoImg(size, isCircle = true) {
      const img = document.createElement('img');
      const d = size || 34;
      const url = getPostalLogoUrl();
      if (url) img.src = url;
      img.alt = 'J.S.T.S.Q';
      img.style.cssText =
        [
          `width: ${d}px`,
          `height: ${d}px`,
          'object-fit: cover',
          'object-position: center',
          `border-radius: ${isCircle !== false ? '50%' : '6px'}`,
          'display: block',
          'user-select: none',
          '-webkit-user-drag: none'
        ].join('; ');
      img.addEventListener('error', () => {
        const badge = document.createElement('span');
        badge.textContent = 'J';
        badge.style.cssText = `width:${d}px;height:${d}px;border-radius:50%;background:#C4453D;color:#FAFAFA;font-weight:800;font-size:${Math.max(11, Math.round(d * 0.5))}px;display:flex;align-items:center;justify-content:center;`;
        img.replaceWith(badge);
      });
      return img;
    }

    function el(tag, cls, styles) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (styles) Object.assign(e.style, styles);
      return e;
    }

    /* FAB & Dock Controls (OST Play/Pause + Close) */
    const fabDock = el('div');
    fabDock.id = 'fab-dock';
    const fabControls = el('div');
    fabControls.id = 'fab-controls';
    const fabOstBtn = el('button', 'fab-mini-btn');
    fabOstBtn.id = 'fab-ost-btn';
    fabOstBtn.type = 'button';
    fabOstBtn.innerHTML = svgIcon('play', 12);
    fabOstBtn.setAttribute('aria-label', 'Play or Pause Theme OST');
    fabOstBtn.title = 'Play / Pause Theme OST';
    const fabCloseBtn = el('button', 'fab-mini-btn');
    fabCloseBtn.id = 'fab-close-btn';
    fabCloseBtn.type = 'button';
    fabCloseBtn.innerHTML = svgIcon('close', 12);
    fabCloseBtn.setAttribute('aria-label', 'Close J.S.T.S.Q button on this page');
    fabCloseBtn.title = 'Close J.S.T.S.Q button on this page';
    fabControls.appendChild(fabOstBtn);
    fabControls.appendChild(fabCloseBtn);

    const fab = el('div');
    fab.id = 'fab';
    fab.setAttribute('tabindex', '0');
    fab.setAttribute('role', 'button');
    fab.setAttribute('aria-label', 'J.S.T.S.Q - Just Solve The Stupid Quiz!');
    fab.setAttribute('title', 'J.S.T.S.Q - Just Solve The Stupid Quiz!');
    fab.appendChild(createPostalLogoImg(50, true));
    const fabDot = el('div'); fabDot.id = 'fab-dot';
    fab.appendChild(fabDot);
    fabDock.appendChild(fabControls);
    fabDock.appendChild(fab);

    /* PANEL */
    const panel = el('div'); panel.id = 'panel';

    /* Header (2 clean rows: logo + title + controls on row 1, full motto + pills on row 2) */
    const hdr = el('div'); hdr.id = 'hdr';
    const hdrTop = el('div'); hdrTop.id = 'hdr-top';
    const hdrLogo = el('div'); hdrLogo.id = 'hdr-logo';
    hdrLogo.appendChild(createPostalLogoImg(34, true));
    const hdrText = el('div'); hdrText.id = 'hdr-text';
    const hdrH1 = el('h1'); hdrH1.textContent = 'J.S.T.S.Q';
    const hdrP = el('p'); hdrP.textContent = 'D4SHW00D';
    hdrText.appendChild(hdrH1); hdrText.appendChild(hdrP);
    const hdrQuiz = el('button'); hdrQuiz.id = 'hdr-quiz'; setIconLabel(hdrQuiz, 'plus', 'Quiz', 11);
    hdrQuiz.title = 'Create a custom quiz & verify answer with AI';
    const hdrMusic = el('button'); hdrMusic.id = 'hdr-music'; hdrMusic.innerHTML = svgIcon('music', 14);
    hdrMusic.title = 'Play / Pause Theme OST Music';
    const hdrGear = el('button'); hdrGear.id = 'hdr-gear'; hdrGear.innerHTML = svgIcon('gear', 14);
    hdrGear.title = 'Settings (API Key & Toggles)';
    const hdrSleep = el('button'); hdrSleep.id = 'hdr-sleep'; setIconLabel(hdrSleep, 'stop', 'Standby', 11);
    hdrSleep.title = 'Put J.S.T.S.Q into Standby (Stop seeking & answering)';
    const hdrClose = el('button'); hdrClose.id = 'hdr-close'; hdrClose.textContent = '\u00D7';
    hdrClose.title = 'Close HUD';
    hdrTop.appendChild(hdrLogo); hdrTop.appendChild(hdrText);
    hdrTop.appendChild(hdrQuiz); hdrTop.appendChild(hdrMusic); hdrTop.appendChild(hdrGear); hdrTop.appendChild(hdrSleep); hdrTop.appendChild(hdrClose);

    const hdrSub = el('div'); hdrSub.id = 'hdr-sub';
    const hdrMotto = el('span'); hdrMotto.id = 'hdr-motto';
    hdrMotto.textContent = 'Just Solve The Stupid Quiz!';
    const hdrPills = el('div'); hdrPills.id = 'hdr-pills';
    const hdrStat = el('div'); hdrStat.id = 'hdr-stat';
    const hdrAutoPill = el('div'); hdrAutoPill.id = 'hdr-auto-pill';
    hdrAutoPill.textContent = 'AUTO ON';
    hdrAutoPill.title = 'Click to toggle auto-answer on presentation slide';
    const hdrAfkPill = el('div'); hdrAfkPill.id = 'hdr-afk-pill';
    hdrAfkPill.textContent = 'AFK';
    hdrAfkPill.title = 'AFK / Fullscreen Game Mode: keeps quiz tab unthrottled in background (click to toggle)';
    hdrPills.appendChild(hdrStat); hdrPills.appendChild(hdrAutoPill); hdrPills.appendChild(hdrAfkPill);
    hdrSub.appendChild(hdrMotto); hdrSub.appendChild(hdrPills);

    hdr.appendChild(hdrTop);
    hdr.appendChild(hdrSub);

    hdrSleep.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAQC();
    });

    /* Prominent Banner when Key is not set */
    const keyBanner = el('div');
    keyBanner.id = 'key-banner';
    const kbIcon = el('div'); kbIcon.id = 'key-banner-icon'; kbIcon.innerHTML = svgIcon('key', 18);
    const kbText = el('div'); kbText.id = 'key-banner-text';
    const kbTitle = el('div'); kbTitle.id = 'key-banner-title'; kbTitle.textContent = 'Put your API key here';
    const kbSub = el('div'); kbSub.id = 'key-banner-sub'; kbSub.textContent = 'Stored locally in extension storage - click to connect Gemini AI';
    kbText.appendChild(kbTitle); kbText.appendChild(kbSub);
    const kbArrow = el('div'); kbArrow.id = 'key-banner-arrow'; kbArrow.textContent = '\u2192';
    keyBanner.appendChild(kbIcon); keyBanner.appendChild(kbText); keyBanner.appendChild(kbArrow);

    /* ======== SETTINGS MODAL ======== */
    const settings = el('div'); settings.id = 'settings';

    const sHdr = el('div'); sHdr.id = 'settings-hdr';
    const sTitleRow = el('div', 'settings-title-row');
    const sIconTag = el('span', 'settings-icon-tag'); sIconTag.innerHTML = svgIcon('gear', 15);
    const sH2 = el('h2'); sH2.textContent = 'Settings';
    sTitleRow.appendChild(sIconTag); sTitleRow.appendChild(sH2);
    const sCloseX = el('button', 'settings-close'); sCloseX.textContent = '\u00D7';
    sCloseX.title = 'Close settings';
    sHdr.appendChild(sTitleRow); sHdr.appendChild(sCloseX);

    const sBody = el('div'); sBody.id = 'settings-body';

    /* Quiz Player Name Card */
    const scardName = el('div', 'scard');
    const scHdName = el('div', 'scard-hd');
    const scIconName = el('span', 'scard-icon'); scIconName.innerHTML = svgIcon('user', 15);
    const scTitleName = el('span', 'scard-title'); scTitleName.textContent = 'Menti Quiz Player Name';
    const scPillName = el('span', 'scard-pill'); scPillName.textContent = 'AUTO-JOIN';
    scHdName.appendChild(scIconName); scHdName.appendChild(scTitleName); scHdName.appendChild(scPillName);

    const scDescName = el('div', 'scard-desc');
    scDescName.textContent = 'Automatically types your name into the Mentimeter quiz lobby (so you never appear as Thomas or a random name on the leaderboard) and joins the quiz.';

    const sFieldName = el('div', 'sfield');
    const sLabelName = el('label'); sLabelName.textContent = 'Put your real name';
    const sWrapName = el('div', 'sinput-wrap');
    const sInputName = el('input');
    sInputName.type = 'text';
    sInputName.placeholder = 'e.g. Adrian Finch, Viktoriya ...';
    sInputName.maxLength = 30;
    sInputName.value = cfgPlayerName;
    sWrapName.appendChild(sInputName);
    sFieldName.appendChild(sLabelName);
    sFieldName.appendChild(sWrapName);

    const sTListName = el('div', 'stoggle-list');
    const rowNameTog = el('div', 'stoggle-row');
    const infoNameTog = el('div', 'stoggle-info');
    const tNameTog = el('div', 'stoggle-title'); tNameTog.textContent = 'Auto-fill name & join lobby';
    const dNameTog = el('div', 'stoggle-desc'); dNameTog.textContent = 'Automatically enters your name and clicks Join Quiz when lobby appears';
    infoNameTog.appendChild(tNameTog); infoNameTog.appendChild(dNameTog);
    const togName = el('div', 'stoggle' + (cfgAutoName ? ' on' : ''));
    const thumbName = el('div', 'stoggle-thumb');
    togName.appendChild(thumbName);
    rowNameTog.appendChild(infoNameTog); rowNameTog.appendChild(togName);
    sTListName.appendChild(rowNameTog);

    scardName.appendChild(scHdName);
    scardName.appendChild(scDescName);
    scardName.appendChild(sFieldName);


    scardName.appendChild(sTListName);

    const scardAuto = el('div', 'scard');
    const scHd2 = el('div', 'scard-hd');
    const scIcon2 = el('span', 'scard-icon'); scIcon2.innerHTML = svgIcon('bolt', 15);
    const scTitle2 = el('span', 'scard-title'); scTitle2.textContent = 'Automation Controls';
    scHd2.appendChild(scIcon2); scHd2.appendChild(scTitle2);

    const sTList = el('div', 'stoggle-list');

    const rowHl = el('div', 'stoggle-row');
    const infoHl = el('div', 'stoggle-info');
    const tHl = el('div', 'stoggle-title'); tHl.textContent = 'Green highlight on slide';
    const dHl = el('div', 'stoggle-desc'); dHl.textContent = 'Highlights the correct answer directly on the page';
    infoHl.appendChild(tHl); infoHl.appendChild(dHl);
    const togHl = el('div', 'stoggle on');
    const thumbHl = el('div', 'stoggle-thumb');
    togHl.appendChild(thumbHl);
    rowHl.appendChild(infoHl); rowHl.appendChild(togHl);

    const rowSel = el('div', 'stoggle-row');
    const infoSel = el('div', 'stoggle-info');
    const tSel = el('div', 'stoggle-title'); tSel.textContent = 'Auto-answer on slide (configured delay)';
    const dSel = el('div', 'stoggle-desc'); dSel.textContent = 'Automatically clicks correct choice on presentation slide after options appear using your configured delay. When disabled, answers are only shown inside J.S.T.S.Q.';
    infoSel.appendChild(tSel); infoSel.appendChild(dSel);
    const togSel = el('div', 'stoggle on');
    const thumbSel = el('div', 'stoggle-thumb');
    togSel.appendChild(thumbSel);
    rowSel.appendChild(infoSel); rowSel.appendChild(togSel);

    const rowSub = el('div', 'stoggle-row');
    const infoSub = el('div', 'stoggle-info');
    const tSub = el('div', 'stoggle-title'); tSub.textContent = 'Auto-submit if button present';
    const dSub = el('div', 'stoggle-desc'); dSub.textContent = 'Submits multiple-choice polls requiring explicit submit (open questions are autofilled only so you can check and submit manually)';
    infoSub.appendChild(tSub); infoSub.appendChild(dSub);
    const togSub = el('div', 'stoggle on');
    const thumbSub = el('div', 'stoggle-thumb');
    togSub.appendChild(thumbSub);
    rowSub.appendChild(infoSub); rowSub.appendChild(togSub);

    const rowAfk = el('div', 'stoggle-row');
    const infoAfk = el('div', 'stoggle-info');
    const tAfk = el('div', 'stoggle-title'); tAfk.textContent = 'AFK / Fullscreen Game Mode';
    const dAfk = el('div', 'stoggle-desc'); dAfk.textContent = 'Keeps quiz tab alive & unthrottled when minimized, switched away, or playing fullscreen games';
    infoAfk.appendChild(tAfk); infoAfk.appendChild(dAfk);
    const togAfk = el('div', 'stoggle on');
    const thumbAfk = el('div', 'stoggle-thumb');
    togAfk.appendChild(thumbAfk);
    rowAfk.appendChild(infoAfk); rowAfk.appendChild(togAfk);

    sTList.appendChild(rowHl);
    sTList.appendChild(rowSel);
    sTList.appendChild(rowSub);
    sTList.appendChild(rowAfk);
    scardAuto.appendChild(scHd2);
    scardAuto.appendChild(sTList);

    /* Response Delay / Speed Card (Exact Milliseconds) */
    const scardSpeed = el('div', 'scard');
    const scHdSpeed = el('div', 'scard-hd');
    const scIconSpeed = el('span', 'scard-icon'); scIconSpeed.innerHTML = svgIcon('clock', 15);
    const scTitleSpeed = el('span', 'scard-title'); scTitleSpeed.textContent = 'Auto-Answer Speed / Delay';
    const scPillSpeed = el('span', 'scard-pill'); scPillSpeed.textContent = 'EXACT MS';
    scHdSpeed.appendChild(scIconSpeed); scHdSpeed.appendChild(scTitleSpeed); scHdSpeed.appendChild(scPillSpeed);

    const scDescSpeed = el('div', 'scard-desc');
    scDescSpeed.textContent = 'Exact delay in milliseconds (ms) after options appear. Supports 0ms / 0.01ms.';

    const sSpeedPresets = el('div');
    sSpeedPresets.style.cssText = 'display:flex;gap:5px;margin-top:2px;flex-wrap:wrap;';

    const pZero = el('button', 'fbtn' + (cfgDelayMax === 0 ? ' on' : '')); setIconLabel(pZero, 'bolt', '0ms', 11);
    const pUltra = el('button', 'fbtn' + (cfgDelayMax > 0 && cfgDelayMax <= 60 ? ' on' : '')); setIconLabel(pUltra, 'bolt', '50ms', 11);
    const pTurbo = el('button', 'fbtn' + (cfgDelayMax > 60 && cfgDelayMax <= 180 ? ' on' : '')); setIconLabel(pTurbo, 'rocket', '150ms', 11);
    const pFast = el('button', 'fbtn' + (cfgDelayMax > 180 && cfgDelayMax <= 450 ? ' on' : '')); setIconLabel(pFast, 'clock', '350ms', 11);
    const pStealth = el('button', 'fbtn' + (cfgDelayMax > 450 ? ' on' : '')); setIconLabel(pStealth, 'target', '1.0s', 11);
    sSpeedPresets.appendChild(pZero);
    sSpeedPresets.appendChild(pUltra);
    sSpeedPresets.appendChild(pTurbo);
    sSpeedPresets.appendChild(pFast);
    sSpeedPresets.appendChild(pStealth);

    const sCustomSpeedRow = el('div');
    sCustomSpeedRow.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:4px;';
    const sMinWrap = el('div', 'sinput-wrap');
    const sMinInput = el('input');
    sMinInput.type = 'number';
    sMinInput.min = '0';
    sMinInput.max = '5000';
    sMinInput.step = '0.01';
    sMinInput.style.padding = '6px 8px';
    sMinInput.value = String(cfgDelayMin);
    sMinWrap.appendChild(sMinInput);

    const sToLabel = el('span');
    sToLabel.style.cssText = 'font-size:10px;color:var(--sub);font-family:var(--mono);';
    sToLabel.textContent = 'to';

    const sMaxWrap = el('div', 'sinput-wrap');
    const sMaxInput = el('input');
    sMaxInput.type = 'number';
    sMaxInput.min = '0';
    sMaxInput.max = '5000';
    sMaxInput.step = '0.01';
    sMaxInput.style.padding = '6px 8px';
    sMaxInput.value = String(cfgDelayMax);
    sMaxWrap.appendChild(sMaxInput);

    const sSecLabel = el('span');
    sSecLabel.style.cssText = 'font-size:10px;color:var(--cyan);font-family:var(--mono);font-weight:600;';
    sSecLabel.textContent = 'ms delay';

    sCustomSpeedRow.appendChild(sMinWrap);
    sCustomSpeedRow.appendChild(sToLabel);
    sCustomSpeedRow.appendChild(sMaxWrap);
    sCustomSpeedRow.appendChild(sSecLabel);

    scardSpeed.appendChild(scHdSpeed);
    scardSpeed.appendChild(scDescSpeed);
    scardSpeed.appendChild(sSpeedPresets);
    scardSpeed.appendChild(sCustomSpeedRow);

    /* Theme Switcher & Local OST Card */
    const scardTheme = el('div', 'scard');
    const scHdTheme = el('div', 'scard-hd');
    const scIconTheme = el('span', 'scard-icon'); scIconTheme.innerHTML = svgIcon('image', 15);
    const scTitleTheme = el('span', 'scard-title'); scTitleTheme.textContent = 'Theme & Local OST';
    const scPillTheme = el('span', 'scard-pill'); scPillTheme.textContent = 'VISUALS + OST';
    scHdTheme.appendChild(scIconTheme); scHdTheme.appendChild(scTitleTheme); scHdTheme.appendChild(scPillTheme);

    const scDescTheme = el('p', 'scard-desc');
    scDescTheme.textContent = 'Choose a fan-made theme. Its OST track plays locally via Chrome\'s background audio engine and keeps playing across page reloads and tab switches.';

    const themeApi = window.JSTSQ_Theme;
    const themeOptions = themeApi?.getAllThemes ? themeApi.getAllThemes() : [
      { id: 'postal', name: 'Postal 2', subtitle: 'Paradise, Arizona', swatches: ['#121113', '#C93F32', '#EB7B34', '#F2B749'], ost: { title: 'Map Muzak', artist: 'Postal 2 OST' } },
      { id: 'cyberpunk', name: 'Cyberpunk 2077', subtitle: 'SAMURAI / Silverhand', swatches: ['#060608', '#E63B28', '#EFEBE0', '#00E5FF'], ost: { title: 'The Rebel Path (Cello Version)', artist: 'Cyberpunk 2077 OST' } },
      { id: 'witcher', name: 'The Witcher 3', subtitle: "Wild Hunt / O'Dimm", swatches: ['#060607', '#E51924', '#F0EBE5', '#D6A456'], ost: { title: "Gaunter O'Dimm's Song (Extended)", artist: 'The Witcher 3: Hearts of Stone OST' } }
    ];

    const themeButtons = el('div');
    themeButtons.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:4px;';

    function getActiveThemeId() {
      return themeApi?.getCurrentThemeId?.() || localStorage.getItem('jstsq_theme') || 'postal';
    }

    function refreshThemeCardSelection(activeId) {
      themeButtons.querySelectorAll('button[data-theme-id]').forEach(b => {
        const isSel = b.dataset.themeId === activeId;
        b.style.borderColor = isSel ? 'var(--amber)' : 'var(--border)';
        b.style.boxShadow = isSel ? '0 0 12px var(--ga)' : 'none';
        b.classList.toggle('active', isSel);
      });
    }

    themeOptions.forEach(t => {
      const btn = el('button');
      btn.type = 'button';
      btn.dataset.themeId = t.id;
      btn.style.cssText = 'padding:10px 8px;border-radius:8px;border:1.5px solid var(--border);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;transition:all 0.2s;background:var(--card);text-align:center;';

      const preview = el('div');
      preview.style.cssText = 'width:34px;height:34px;border-radius:50%;overflow:hidden;border:1.5px solid var(--border2);display:flex;align-items:center;justify-content:center;flex-shrink:0;';
      if (themeApi?.renderLogoInto && themeApi?.getTheme) {
        themeApi.renderLogoInto(preview, themeApi.getTheme(t.id), 32);
      }

      const nameEl = el('strong');
      nameEl.textContent = t.name;
      nameEl.style.cssText = 'font-size:11.5px;color:var(--white);line-height:1.2;';

      const subEl = el('span');
      subEl.textContent = t.subtitle;
      subEl.style.cssText = 'font-size:9.5px;color:var(--amber);font-weight:600;line-height:1.2;';

      const swatchRow = el('div');
      swatchRow.style.cssText = 'display:flex;gap:3px;margin-top:2px;';
      (t.swatches || []).forEach(hex => {
        const dot = el('span');
        dot.style.cssText = `width:9px;height:9px;border-radius:50%;background:${hex};border:1px solid rgba(255,255,255,0.22);display:inline-block;`;
        swatchRow.appendChild(dot);
      });

      const ostMini = el('span');
      ostMini.textContent = t.ost?.title || '';
      ostMini.style.cssText = 'font-size:8.5px;font-family:var(--mono);color:var(--sub);line-height:1.25;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';

      btn.appendChild(preview);
      btn.appendChild(nameEl);
      btn.appendChild(subEl);
      btn.appendChild(swatchRow);
      btn.appendChild(ostMini);

      btn.addEventListener('click', () => {
        if (themeApi?.applyTheme) {
          themeApi.applyTheme(t.id);
          refreshThemeCardSelection(t.id);
          updateOstTrackLabels(t.id);
          showToast(`Theme switched to ${t.name}`, 'sparkles');
          themeApi.playSound?.('click', 0.4);
        } else {
          showToast('Theme system not loaded yet', 'warn');
        }
      });
      themeButtons.appendChild(btn);
    });
    refreshThemeCardSelection(getActiveThemeId());

    /* Persistent Local OST Player Box */
    const ostBox = el('div');
    ostBox.style.cssText = 'margin-top:4px;padding:10px 12px;background:var(--card);border:1px solid var(--border2);border-radius:8px;display:flex;flex-direction:column;gap:8px;';

    const ostTopRow = el('div');
    ostTopRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;';

    const ostMeta = el('div');
    ostMeta.style.cssText = 'display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;';
    const ostTrackTitle = el('div');
    ostTrackTitle.style.cssText = 'font-size:11.5px;font-weight:700;color:var(--white);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    const ostTrackArtist = el('div');
    ostTrackArtist.style.cssText = 'font-size:9.5px;font-family:var(--mono);color:var(--cyan);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    ostMeta.appendChild(ostTrackTitle);
    ostMeta.appendChild(ostTrackArtist);

    const ostPlayBtn = el('button');
    ostPlayBtn.type = 'button';
    ostPlayBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:6px;border:1px solid var(--border2);background:rgba(255,255,255,0.06);color:var(--white);font-family:var(--font);font-size:11px;font-weight:700;cursor:pointer;flex-shrink:0;transition:all 0.15s;';

    ostTopRow.appendChild(ostMeta);
    ostTopRow.appendChild(ostPlayBtn);

    const ostVolRow = el('div');
    ostVolRow.style.cssText = 'display:flex;align-items:center;gap:8px;';
    const ostVolIcon = el('span');
    ostVolIcon.innerHTML = svgIcon('volume2', 13);
    ostVolIcon.style.cssText = 'color:var(--sub);display:inline-flex;flex-shrink:0;';
    const ostVolSlider = el('input');
    ostVolSlider.type = 'range';
    ostVolSlider.min = '0';
    ostVolSlider.max = '100';
    ostVolSlider.step = '1';
    ostVolSlider.value = '35';
    ostVolSlider.style.cssText = 'flex:1;accent-color:var(--amber);cursor:pointer;height:4px;';
    const ostVolVal = el('span');
    ostVolVal.style.cssText = 'font-family:var(--mono);font-size:10px;color:var(--sub);width:34px;text-align:right;flex-shrink:0;';
    ostVolVal.textContent = '35%';
    ostVolRow.appendChild(ostVolIcon);
    ostVolRow.appendChild(ostVolSlider);
    ostVolRow.appendChild(ostVolVal);

    const sfxRow = el('div', 'stoggle-row');
    sfxRow.style.marginTop = '2px';
    const sfxInfo = el('div', 'stoggle-info');
    const sfxTitle = el('div', 'stoggle-title'); sfxTitle.textContent = 'UI sound effects';
    const sfxDesc = el('div', 'stoggle-desc'); sfxDesc.textContent = 'Subtle theme click/scan tones on interactions';
    sfxInfo.appendChild(sfxTitle); sfxInfo.appendChild(sfxDesc);
    const togSfx = el('div', 'stoggle' + (themeApi?.isSfxEnabled?.() !== false ? ' on' : ''));
    const thumbSfx = el('div', 'stoggle-thumb');
    togSfx.appendChild(thumbSfx);
    sfxRow.appendChild(sfxInfo);
    sfxRow.appendChild(togSfx);

    togSfx.addEventListener('click', () => {
      const next = !(themeApi?.isSfxEnabled?.() !== false);
      themeApi?.setSfxEnabled?.(next);
      togSfx.classList.toggle('on', next);
      if (next) themeApi?.playSound?.('click', 0.4);
    });

    ostBox.appendChild(ostTopRow);
    ostBox.appendChild(ostVolRow);
    ostBox.appendChild(sfxRow);

    let ostPlaying = false;
    let ostReqSeq = 0;

    function updateOstTrackLabels(themeId = getActiveThemeId()) {
      const t = themeApi?.getTheme?.(themeId);
      const track = t?.ost || { title: 'Theme OST', artist: 'Local Audio' };
      ostTrackTitle.textContent = track.title;
      ostTrackArtist.textContent = `${track.artist} - Local Persistent`;
    }

    function applyOstPlaybackState(state) {
      if (state && typeof state.playing === 'boolean') ostPlaying = state.playing;
      if (state && typeof state.volume === 'number') {
        const pct = Math.round(Math.max(0, Math.min(1, state.volume)) * 100);
        ostVolSlider.value = String(pct);
        ostVolVal.textContent = `${pct}%`;
      }
      const activeId = getActiveThemeId();
      const activeTrack = themeApi?.getTheme?.(activeId)?.ost;
      updateOstTrackLabels(activeId);
      setIconLabel(ostPlayBtn, ostPlaying ? 'pause' : 'play', ostPlaying ? 'Pause OST' : 'Play OST', 12);
      ostPlayBtn.style.borderColor = ostPlaying ? 'var(--mint)' : 'var(--border2)';
      ostPlayBtn.style.color = ostPlaying ? 'var(--mint)' : 'var(--white)';
      hdrMusic.classList.toggle('playing', ostPlaying);
      hdrMusic.title = ostPlaying ? `Pause Theme OST (${activeTrack?.title || 'OST'})` : `Play Theme OST (${activeTrack?.title || 'OST'})`;
      fabOstBtn.innerHTML = svgIcon(ostPlaying ? 'pause' : 'play', 12);
      fabOstBtn.classList.toggle('playing', ostPlaying);
      fabOstBtn.title = ostPlaying
        ? `Pause Theme OST (${activeTrack?.title || 'OST'})`
        : `Resume Theme OST (${activeTrack?.title || 'OST'})`;
    }

    async function refreshOstUiState() {
      const seq = ++ostReqSeq;
      const res = await themeApi?.getOSTState?.();
      if (seq !== ostReqSeq) return;
      if (res?.state) applyOstPlaybackState(res.state);
      else updateOstTrackLabels(getActiveThemeId());
    }

    async function handleToggleOst() {
      const res = await themeApi?.toggleOST?.(getActiveThemeId());
      if (res?.state) {
        applyOstPlaybackState(res.state);
        showToast(res.state.playing ? `Playing: ${res.state.title}` : 'OST paused', res.state.playing ? 'music' : 'moon');
      } else if (res?.error) {
        showToast('Audio error: ' + res.error, 'error');
      }
    }

    ostPlayBtn.addEventListener('click', handleToggleOst);
    hdrMusic.addEventListener('click', (e) => {
      e.stopPropagation();
      handleToggleOst();
    });
    fabOstBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleToggleOst();
    });

    ostVolSlider.addEventListener('input', () => {
      const pct = Math.max(0, Math.min(100, parseInt(ostVolSlider.value, 10) || 0));
      ostVolVal.textContent = `${pct}%`;
      themeApi?.setOSTVolume?.(pct / 100);
    });

    themeApi?.onThemeChange?.((newId) => {
      refreshThemeCardSelection(newId);
      updateOstTrackLabels(newId);
    });
    window.addEventListener('jstsq-ost-state', (e) => {
      if (e?.detail) applyOstPlaybackState(e.detail);
    });

    scardTheme.appendChild(scHdTheme);
    scardTheme.appendChild(scDescTheme);
    scardTheme.appendChild(themeButtons);
    scardTheme.appendChild(ostBox);

    /* AI Provider Card (Single Unified Key Field - No Duplicate Gemini/Nvidia Boxes) */
    const scardAIProvider = el('div', 'scard');
    const scHdAI = el('div', 'scard-hd');
    const scIconAI = el('span', 'scard-icon'); scIconAI.innerHTML = svgIcon('sparkles', 15);
    const scTitleAI = el('span', 'scard-title'); scTitleAI.textContent = 'AI Provider & Key';
    const scPillAI = el('span', 'scard-pill'); scPillAI.textContent = 'LOCAL STORAGE';
    scHdAI.appendChild(scIconAI); scHdAI.appendChild(scTitleAI); scHdAI.appendChild(scPillAI);

    const scDescAI = el('p', 'scard-desc');
    scDescAI.textContent = 'Select your active AI model provider and enter its API key (each provider stores its own key separately):';

    const PROVIDER_META = {
      gemini: {
        id: 'gemini',
        name: 'Google Gemini',
        short: 'Gemini',
        desc: 'Fast, free tier available, supports images & 3-pass verification',
        keyLabel: 'Gemini API Key',
        keyPrefixes: ['AIza', 'AQ.'],
        keyHint: 'Paste your Gemini API key (AIza... or AQ....)',
        storageKey: 'mc_gemini_key',
        linkText: 'Get a free Gemini API key (Google AI Studio)',
        linkUrl: 'https://aistudio.google.com/app/apikey'
      },
      nvidia: {
        id: 'nvidia',
        name: 'Nvidia NIM (Fast)',
        short: 'Nemotron Lightning',
        desc: 'Fast Nemotron 3.5 Lightning / Llama 3.3 70B with thinking off & auto fallback (text-only; requires nvapi- key)',
        keyLabel: 'Nvidia NGC API Key',
        keyPrefixes: ['nvapi-'],
        keyHint: 'Paste your Nvidia API key (nvapi-...)',
        storageKey: 'mc_nvidia_key',
        linkText: 'Get an Nvidia API key (build.nvidia.com)',
        linkUrl: 'https://build.nvidia.com/'
      }
    };

    let currentProvider = getCurrentProvider();
    if (!PROVIDER_META[currentProvider]) currentProvider = 'gemini';

    const providerTabs = el('div');
    providerTabs.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px;';

    const aiField = el('div', 'sfield');
    const aiKeyLabel = el('label');
    const aiKeyWrap = el('div', 'sinput-wrap');
    const aiKeyInput = el('input');
    aiKeyInput.type = 'password';
    const aiKeyEye = el('button', 's-eye-btn');
    aiKeyEye.type = 'button';
    aiKeyEye.innerHTML = svgIcon('eye', 14);
    aiKeyEye.title = 'Show/Hide API key';
    aiKeyEye.addEventListener('click', () => {
      aiKeyInput.type = aiKeyInput.type === 'password' ? 'text' : 'password';
    });
    aiKeyWrap.appendChild(aiKeyInput);
    aiKeyWrap.appendChild(aiKeyEye);

    const aiProviderDesc = el('div');
    aiProviderDesc.style.cssText = 'font-size:10.5px;color:var(--sub);line-height:1.4;';
    const aiKeyLink = el('a', 's-key-link');
    aiKeyLink.target = '_blank';
    aiKeyLink.rel = 'noopener noreferrer';

    aiField.appendChild(aiKeyLabel);
    aiField.appendChild(aiKeyWrap);
    aiField.appendChild(aiProviderDesc);
    aiField.appendChild(aiKeyLink);

    const aiTestStatus = el('span');
    aiTestStatus.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:10px;font-family:var(--mono);color:var(--sub);flex:1;line-height:1.35;word-break:break-word;';

    function syncAiProviderUI() {
      const meta = PROVIDER_META[currentProvider] || PROVIDER_META.gemini;
      providerTabs.querySelectorAll('button[data-provider-id]').forEach(btn => {
        const active = btn.dataset.providerId === currentProvider;
        btn.style.borderColor = active ? 'var(--amber)' : 'var(--border)';
        btn.style.background = active ? 'var(--card2)' : 'var(--card)';
        btn.style.boxShadow = active ? '0 0 10px var(--ga)' : 'none';
      });
      aiKeyLabel.textContent = meta.keyLabel;
      aiKeyInput.placeholder = meta.keyHint;
      aiKeyInput.value = getApiKey(currentProvider);
      aiProviderDesc.textContent = meta.desc;
      aiKeyLink.textContent = meta.linkText;
      aiKeyLink.href = meta.linkUrl;
    }

    Object.values(PROVIDER_META).forEach(meta => {
      const tabBtn = el('button');
      tabBtn.type = 'button';
      tabBtn.dataset.providerId = meta.id;
      tabBtn.style.cssText = 'padding:9px 10px;border-radius:8px;border:1.5px solid var(--border);background:var(--card);cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:2px;transition:all 0.15s;text-align:left;';
      tabBtn.innerHTML = `<strong style="font-size:11.5px;color:var(--white);">${meta.name}</strong><span style="font-size:9.5px;font-family:var(--mono);color:var(--amber);">${meta.short}</span>`;
      tabBtn.addEventListener('click', async () => {
        // Persist any edit in the current field before switching tabs
        const curText = aiKeyInput.value.trim();
        if (curText !== getApiKey(currentProvider)) {
          saveApiKey(curText, currentProvider);
        }
        currentProvider = meta.id;
        try { localStorage.setItem('mc_ai_provider', currentProvider); } catch { }
        safeStorageSet({ mc_ai_provider: currentProvider });
        aiTestStatus.textContent = '';
        await ensureApiKeyLoaded(currentProvider);
        syncAiProviderUI();
        updateAiBar();
        showToast(`AI Provider: ${meta.name}`, 'sparkles');
      });
      providerTabs.appendChild(tabBtn);
    });

    aiKeyInput.addEventListener('change', () => {
      saveApiKey(aiKeyInput.value, currentProvider);
      updateAiBar();
    });

    syncAiProviderUI();
    ensureApiKeyLoaded(currentProvider).then(() => {
      syncAiProviderUI();
      updateAiBar();
    });

    const aiTestRow = el('div');
    aiTestRow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:4px;';
    const aiTestBtn = el('button');
    aiTestBtn.type = 'button';
    setIconLabel(aiTestBtn, 'bolt', 'Test Connection', 12);
    aiTestBtn.style.cssText = [
      'display:inline-flex', 'align-items:center', 'gap:5px',
      'font-family:var(--font)', 'font-size:11px', 'font-weight:600',
      'color:var(--white)', 'background:rgba(255,255,255,0.06)',
      'border:1px solid var(--border2)', 'border-radius:5px',
      'padding:5px 12px', 'cursor:pointer', 'transition:all 0.15s',
      'white-space:nowrap'
    ].join(';');
    aiTestBtn.addEventListener('mouseenter', () => { aiTestBtn.style.borderColor = 'var(--cyan)'; });
    aiTestBtn.addEventListener('mouseleave', () => { aiTestBtn.style.borderColor = 'var(--border2)'; });

    aiTestBtn.addEventListener('click', async () => {
      const meta = PROVIDER_META[currentProvider] || PROVIDER_META.gemini;
      const rawVal = cleanApiKey(aiKeyInput.value);
      if (!rawVal) {
        aiTestStatus.style.color = 'var(--amber)';
        aiTestStatus.textContent = 'Please paste your API key first';
        return;
      }
      const prefixes = Array.isArray(meta.keyPrefixes) ? meta.keyPrefixes : [meta.keyPrefix];
      if (!prefixes.some(p => rawVal.startsWith(p))) {
        aiTestStatus.style.color = 'var(--amber)';
        aiTestStatus.textContent = `Key should start with ${prefixes.join(' or ')}`;
        return;
      }
      saveApiKey(rawVal, currentProvider);
      aiKeyInput.value = rawVal;
      updateAiBar();

      aiTestBtn.disabled = true;
      aiTestStatus.style.color = 'var(--cyan)';
      aiTestStatus.textContent = `Testing ${meta.name}...`;

      try {
        aiTestStatus.textContent = `Testing ${meta.name}... (waiting for background)`;
        
        // Use Promise with timeout to detect background script issues
        const res = await Promise.race([
          chrome.runtime.sendMessage({
            type: currentProvider === 'gemini' ? 'TEST_KEY' : 'TEST_NVIDIA_KEY',
            key: rawVal
          }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Background script timeout - try reloading extension')), 15000))
        ]);
        
        aiTestBtn.disabled = false;
        if (chrome.runtime.lastError) {
          aiTestStatus.style.color = 'var(--red)';
          const msg = chrome.runtime.lastError.message || '';
          if (msg.includes('invalidated')) aiTestStatus.innerHTML = `${svgIcon('xCircle', 12)} Extension reloaded: refresh page (F5)`;
          else aiTestStatus.innerHTML = `${svgIcon('xCircle', 12)} Extension error: ${msg}`;
          return;
        }
        if (res?.success) {
          aiTestStatus.style.color = 'var(--mint)';
          aiTestStatus.innerHTML = `${svgIcon('check', 12)} Working! (${res.model} connected)`;
          showToast(`${meta.name} connected!`, 'check');
        } else {
          aiTestStatus.style.color = 'var(--red)';
          aiTestStatus.innerHTML = `${svgIcon('xCircle', 12)} ${res?.error || 'Invalid API key'}`;
          showToast('API Key error: ' + (res?.error || 'Check key'), 'error');
        }
      } catch (e) {
        aiTestBtn.disabled = false;
        aiTestStatus.style.color = 'var(--red)';
        const errMsg = String(e?.message || 'Connection failed');
        aiTestStatus.innerHTML = errMsg.includes('invalidated')
          ? `${svgIcon('xCircle', 12)} Extension reloaded: refresh page (F5)`
          : `${svgIcon('xCircle', 12)} ${errMsg}`;
        console.error('[JSTSQ] Test connection error:', e);
      }
    });

    aiTestRow.appendChild(aiTestBtn);
    aiTestRow.appendChild(aiTestStatus);
    scardAIProvider.appendChild(scHdAI);
    scardAIProvider.appendChild(scDescAI);
    scardAIProvider.appendChild(providerTabs);
    scardAIProvider.appendChild(aiField);
    scardAIProvider.appendChild(aiTestRow);

    const scardAuthor = el('div', 'scard');
    scardAuthor.style.cssText =
      [
        'padding: 14px 16px',
        'display: flex',
        'flex-direction: column',
        'gap: 4px',
        'align-items: center',
        'justify-content: center',
        'background: var(--surf)',
        'border: 1px solid rgba(217,119,66,0.38)',
        'border-radius: 8px',
        'box-shadow: 0 2px 8px rgba(0,0,0,0.28)',
        'cursor: default',
        'user-select: text'
      ].join('; ');
    const nickEl = el('span');
    nickEl.textContent = 'D4SHW00D';
    nickEl.style.cssText =
      [
        'font-family: var(--mono)',
        'font-size: 18px',
        'font-weight: 800',
        'letter-spacing: 4px',
        'color: var(--amber)',
        'text-align: center'
      ].join('; ');
    const tagLineEl = el('span');
    tagLineEl.textContent = 'J.S.T.S.Q - Just Solve The Stupid Quiz!';
    tagLineEl.style.cssText = 'font-size:10.5px;font-weight:600;color:var(--sub);text-align:center;';
    scardAuthor.appendChild(nickEl);
    scardAuthor.appendChild(tagLineEl);

    sBody.appendChild(scardName);
    sBody.appendChild(scardAuto);
    sBody.appendChild(scardSpeed);
    sBody.appendChild(scardTheme);
    sBody.appendChild(scardAIProvider);
    sBody.appendChild(scardAuthor);

    const sFoot = el('div'); sFoot.id = 'settings-foot';
    const sSave = el('button', 's-save'); sSave.textContent = 'Save Settings';
    const sBack = el('button', 's-back'); sBack.textContent = '\u2190 Back';
    sFoot.appendChild(sSave); sFoot.appendChild(sBack);

    settings.appendChild(sHdr);
    settings.appendChild(sBody);
    settings.appendChild(sFoot);

    /* Filters */
    const filters = el('div'); filters.id = 'filters';
    const flbl = el('span', 'flbl'); flbl.textContent = 'Show';
    filters.appendChild(flbl);
    [['all', 'All'], ['quiz', 'Quiz'], ['open', 'Open-ended'], ['mc', 'Poll'], ['info', 'Info']].forEach
      (
        ([f, label]) => {
          const b = el('button', 'fbtn' + (f === 'all' ? ' on' : ''));
          b.dataset.f = f; b.textContent = label;
          filters.appendChild(b);
        }
      );

    /* AI bar */
    const aiBar = el('div'); aiBar.id = 'ai-bar';
    const aiStatus = el('span'); aiStatus.id = 'ai-status'; aiStatus.textContent = 'AI ready';
    const aiBtn = el('button'); aiBtn.id = 'ai-btn'; setIconLabel(aiBtn, 'sparkles', 'Solve with AI', 12);
    aiBar.appendChild(aiStatus); aiBar.appendChild(aiBtn);

    /* Scroll */
    const scroll = el('div'); scroll.id = 'scroll';

    /* Toast */
    const toast = el('div'); toast.id = 'toast';
    const toastIcon = el('div'); toastIcon.id = 'toast-icon'; toastIcon.innerHTML = svgIcon('check', 14);
    const toastMsg = el('div'); toastMsg.id = 'toast-msg';
    toast.appendChild(toastIcon); toast.appendChild(toastMsg);

    /* Footer */
    const foot = el('div'); foot.id = 'foot';
    const footNote = el('span'); footNote.id = 'foot-note';
    const footAuthor = el('span');
    footAuthor.id = 'foot-author';
    footAuthor.style.cssText = 'font-family:var(--mono);font-size:9.5px;color:var(--cyan);opacity:0.9;margin-left:auto;margin-right:12px;white-space:nowrap;';
    footAuthor.textContent = 'Author: D4SHW00D';
    const rescanBtn = el('button', 'rescan-btn'); setIconLabel(rescanBtn, 'refresh', 'Rescan', 12);
    foot.appendChild(footNote); foot.appendChild(footAuthor); foot.appendChild(rescanBtn);

    panel.appendChild(settings);

    /* ======== CREATE QUIZ MODAL ======== */
    const quizModal = el('div'); quizModal.id = 'quiz-modal';
    const qHdr = el('div'); qHdr.id = 'quiz-hdr';
    const qTitleRow = el('div', 'settings-title-row');
    const qIconTag = el('span', 'settings-icon-tag'); qIconTag.innerHTML = svgIcon('plus', 15);
    const qH2 = el('h2'); qH2.textContent = 'Create Quiz';
    qTitleRow.appendChild(qIconTag); qTitleRow.appendChild(qH2);
    const qCloseX = el('button', 'settings-close'); qCloseX.textContent = '\u00D7';
    qCloseX.title = 'Close Create Quiz';
    qHdr.appendChild(qTitleRow); qHdr.appendChild(qCloseX);

    const qBody = el('div'); qBody.id = 'quiz-body';

    const qCardQ = el('div', 'qb-card');
    const qCardQHd = el('div', 'qb-card-hd');
    const qCardQTitle = el('span', 'qb-sec-title'); qCardQTitle.textContent = 'Question';
    const qbSpeedPills = el('div', 'qb-type-pills');
    qbSpeedPills.title = 'Fast runs 1 pass (~1-2s); Verify runs 2 parallel passes';
    const qbSpeedBtns = {};
    [['fast', 'Fast ~1-2s'], ['verify', 'Verify 2-Pass']].forEach(([sm, label]) => {
      const sp = el('button', 'qb-type-pill' + (sm === 'fast' ? ' active' : ''));
      sp.type = 'button';
      sp.dataset.speed = sm;
      sp.textContent = label;
      qbSpeedBtns[sm] = sp;
      qbSpeedPills.appendChild(sp);
    });
    qCardQHd.appendChild(qCardQTitle);
    qCardQHd.appendChild(qbSpeedPills);
    const qbQuestion = el('textarea', 'qb-textarea');
    qbQuestion.rows = 2;
    qbQuestion.placeholder = 'Type your question (or just paste a screenshot below)';
    const qbDivider = el('div', 'qb-divider');
    const qbContext = el('input', 'qb-input');
    qbContext.type = 'text';
    qbContext.placeholder = 'Description / topic context (optional)';
    const qbDropzone = el('div', 'qb-dropzone');
    qbDropzone.tabIndex = 0;
    qbDropzone.innerHTML = `${svgIcon('image', 14)}<span>Paste screenshot (Ctrl+V), drop image, or click to upload</span>`;
    const qbFileInput = el('input');
    qbFileInput.type = 'file';
    qbFileInput.accept = 'image/*';
    qbFileInput.multiple = true;
    qbFileInput.style.display = 'none';
    const qbImgPreviews = el('div', 'qb-img-previews');
    qCardQ.appendChild(qCardQHd);
    qCardQ.appendChild(qbQuestion);
    qCardQ.appendChild(qbDivider);
    qCardQ.appendChild(qbContext);
    qCardQ.appendChild(qbDropzone);
    qCardQ.appendChild(qbFileInput);
    qCardQ.appendChild(qbImgPreviews);

    const qCardOpts = el('div', 'qb-card');
    const qCardOptsHd = el('div', 'qb-card-hd');
    const qCardOptsTitle = el('span', 'qb-sec-title'); qCardOptsTitle.textContent = 'Answer Options';
    const qbTypePills = el('div', 'qb-type-pills');
    const qbModePills = {};
    [['single', 'Single'], ['multi', 'Multiple'], ['open', 'Open']].forEach(([m, label]) => {
      const p = el('button', 'qb-type-pill' + (m === 'single' ? ' active' : ''));
      p.type = 'button';
      p.dataset.qtype = m;
      p.textContent = label;
      qbModePills[m] = p;
      qbTypePills.appendChild(p);
    });
    qCardOptsHd.appendChild(qCardOptsTitle);
    qCardOptsHd.appendChild(qbTypePills);

    const qbOptionsList = el('div', 'qb-options-list');
    const qbOpenHint = el('div');
    qbOpenHint.style.cssText = 'display:none;font-size:11px;color:var(--sub);line-height:1.45;padding:4px 0;';
    qbOpenHint.textContent = 'Open-ended mode: AI will generate and verify a direct answer with explanation (no options needed).';

    const qbAddBtn = el('button', 'qb-add-btn');
    qbAddBtn.type = 'button';
    const qbAddIcon = el('span', 'qb-add-icon'); qbAddIcon.textContent = '+';
    const qbAddTxt = el('span'); qbAddTxt.textContent = 'Add option...';
    qbAddBtn.appendChild(qbAddIcon);
    qbAddBtn.appendChild(qbAddTxt);

    qCardOpts.appendChild(qCardOptsHd);
    qCardOpts.appendChild(qbOptionsList);
    qCardOpts.appendChild(qbOpenHint);
    qCardOpts.appendChild(qbAddBtn);

    const qbErr = el('div', 'qb-err');
    const qbLoading = el('div', 'qb-loading');
    const qbLoader = el('div', 'loader');
    qbLoader.style.cssText = 'width:16px;height:16px;border-width:2px;';
    const qbLoadTxt = el('span'); qbLoadTxt.textContent = 'Analyzing & verifying with AI...';
    qbLoading.appendChild(qbLoader);
    qbLoading.appendChild(qbLoadTxt);

    const qbResult = el('div', 'qb-result');
    const qbResBadges = el('div', 'qb-res-badges');
    const qbResVer = el('span', 'qb-ver-pill');
    const qbResModel = el('span', 'qb-model-pill');
    qbResBadges.appendChild(qbResVer);
    qbResBadges.appendChild(qbResModel);
    const qbResSummary = el('div', 'qb-res-summary');
    const qbResOpts = el('div', 'qb-res-opts');
    const qbResOpen = el('div', 'qb-res-open'); qbResOpen.style.display = 'none';
    const qbResOpenTxt = el('span'); qbResOpenTxt.style.flex = '1';
    const qbResCopy = el('button', 'qb-copy-btn'); qbResCopy.type = 'button'; qbResCopy.textContent = 'Copy';
    qbResOpen.appendChild(qbResOpenTxt);
    qbResOpen.appendChild(qbResCopy);
    const qbExpBox = el('div', 'qb-exp-box');
    const qbExpTitle = el('div', 'qb-exp-title'); qbExpTitle.textContent = 'Explanation';
    const qbExpBody = el('div', 'qb-exp-body');
    qbExpBox.appendChild(qbExpTitle);
    qbExpBox.appendChild(qbExpBody);
    const qbResPasses = el('div', 'qb-passes');

    qbResult.appendChild(qbResBadges);
    qbResult.appendChild(qbResSummary);
    qbResult.appendChild(qbResOpts);
    qbResult.appendChild(qbResOpen);
    qbResult.appendChild(qbExpBox);
    qbResult.appendChild(qbResPasses);

    qBody.appendChild(qCardQ);
    qBody.appendChild(qCardOpts);
    qBody.appendChild(qbErr);
    qBody.appendChild(qbLoading);
    qBody.appendChild(qbResult);

    const qFoot = el('div'); qFoot.id = 'quiz-foot';
    const qbSubmitBtn = el('button', 's-save'); qbSubmitBtn.type = 'button'; setIconLabel(qbSubmitBtn, 'sparkles', 'Submit', 12);
    qbSubmitBtn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:6px;';
    const qbClearBtn = el('button', 's-back'); qbClearBtn.type = 'button'; qbClearBtn.textContent = 'Clear';
    const qbBackBtn = el('button', 's-back'); qbBackBtn.type = 'button'; qbBackBtn.textContent = '\u2190 Back';
    qFoot.appendChild(qbSubmitBtn);
    qFoot.appendChild(qbClearBtn);
    qFoot.appendChild(qbBackBtn);

    quizModal.appendChild(qHdr);
    quizModal.appendChild(qBody);
    quizModal.appendChild(qFoot);

    let qbMode = 'single';
    let qbSpeedMode = 'fast';
    const qbAttachedImages = [];

    function compressHudImageFile(file) {
      return new Promise((resolve) => {
        try {
          const reader = new FileReader();
          reader.onload = () => {
            const img = new Image();
            img.onload = () => {
              try {
                const natW = img.naturalWidth || img.width || 1;
                const natH = img.naturalHeight || img.height || 1;
                const scale = Math.min(1, 1280 / Math.max(natW, natH));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(natW * scale));
                canvas.height = Math.max(1, Math.round(natH * scale));
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                const comma = dataUrl.indexOf(',');
                if (comma !== -1) {
                  resolve({
                    data: dataUrl.slice(comma + 1),
                    mimeType: 'image/jpeg',
                    previewUrl: dataUrl,
                    label: file.name || `Screenshot ${qbAttachedImages.length + 1}`
                  });
                  return;
                }
              } catch { }
              resolve(null);
            };
            img.onerror = () => resolve(null);
            img.src = String(reader.result || '');
          };
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        } catch {
          resolve(null);
        }
      });
    }

    function renderHudAttachedImages() {
      qbImgPreviews.innerHTML = '';
      qbAttachedImages.forEach((imgObj, idx) => {
        const box = el('div', 'qb-img-thumb');
        const im = document.createElement('img');
        im.src = imgObj.previewUrl;
        im.alt = imgObj.label || `Image ${idx + 1}`;
        const rm = el('button', 'qb-img-rm');
        rm.type = 'button';
        rm.textContent = '\u00D7';
        rm.title = 'Remove image';
        rm.addEventListener('click', (e) => {
          e.stopPropagation();
          qbAttachedImages.splice(idx, 1);
          renderHudAttachedImages();
        });
        box.appendChild(im);
        box.appendChild(rm);
        qbImgPreviews.appendChild(box);
      });
      qbImgPreviews.style.display = qbAttachedImages.length > 0 ? 'flex' : 'none';
    }

    async function addHudImageFiles(fileList) {
      const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
      if (!files.length) return;
      showHudQbError('');
      for (const file of files) {
        if (qbAttachedImages.length >= 3) {
          showHudQbError('Maximum 3 screenshots can be attached at once.');
          break;
        }
        const compressed = await compressHudImageFile(file);
        if (compressed) qbAttachedImages.push(compressed);
      }
      renderHudAttachedImages();
    }

    Object.entries(qbSpeedBtns).forEach(([sm, btn]) => {
      btn.addEventListener('click', () => {
        qbSpeedMode = sm;
        Object.entries(qbSpeedBtns).forEach(([k, b]) => b.classList.toggle('active', k === sm));
      });
    });

    qbDropzone.addEventListener('click', () => qbFileInput.click());
    qbFileInput.addEventListener('change', () => {
      if (qbFileInput.files?.length) addHudImageFiles(qbFileInput.files);
      qbFileInput.value = '';
    });
    qbDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      qbDropzone.classList.add('dragover');
    });
    qbDropzone.addEventListener('dragleave', () => qbDropzone.classList.remove('dragover'));
    qbDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      qbDropzone.classList.remove('dragover');
      if (e.dataTransfer?.files?.length) addHudImageFiles(e.dataTransfer.files);
    });
    document.addEventListener('paste', (e) => {
      if (!panelOpen || !quizModal.classList.contains('open')) return;
      const items = Array.from(e.clipboardData?.items || []);
      const imageFiles = items
        .filter(it => it.kind === 'file' && it.type.startsWith('image/'))
        .map(it => it.getAsFile())
        .filter(Boolean);
      if (imageFiles.length > 0) {
        e.preventDefault();
        addHudImageFiles(imageFiles);
      }
    });

    function showHudQbError(msg) {
      if (!msg) {
        qbErr.style.display = 'none';
        qbErr.textContent = '';
      } else {
        qbErr.textContent = String(msg);
        qbErr.style.display = 'block';
      }
    }

    function relabelHudOptionRows() {
      const rows = Array.from(qbOptionsList.querySelectorAll('.qb-opt-row'));
      rows.forEach((row, idx) => {
        const ltr = row.querySelector('.qb-opt-ltr');
        const inp = row.querySelector('.qb-opt-inp');
        const del = row.querySelector('.qb-opt-del');
        if (ltr) ltr.textContent = String.fromCharCode(65 + idx);
        if (inp) inp.placeholder = `Option ${idx + 1} - Type the option`;
        if (del) del.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
      });
      qbAddBtn.disabled = rows.length >= 12;
    }

    function createHudOptionRow(initialVal = '', shouldFocus = false) {
      if (qbOptionsList.querySelectorAll('.qb-opt-row').length >= 12) return null;
      const row = el('div', 'qb-opt-row');
      const ltr = el('span', 'qb-opt-ltr');
      const inp = el('input', 'qb-opt-inp');
      inp.type = 'text';
      inp.value = String(initialVal || '');
      const del = el('button', 'qb-opt-del');
      del.type = 'button';
      del.textContent = '\u00D7';
      del.title = 'Remove option';

      del.addEventListener('click', () => {
        if (qbOptionsList.querySelectorAll('.qb-opt-row').length <= 1) return;
        row.remove();
        relabelHudOptionRows();
      });

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const allRows = Array.from(qbOptionsList.querySelectorAll('.qb-opt-row'));
          if (allRows[allRows.length - 1] === row && allRows.length < 12) {
            createHudOptionRow('', true);
          } else {
            const nextIdx = allRows.indexOf(row) + 1;
            allRows[nextIdx]?.querySelector('.qb-opt-inp')?.focus();
          }
        }
      });

      row.appendChild(ltr);
      row.appendChild(inp);
      row.appendChild(del);
      qbOptionsList.appendChild(row);
      relabelHudOptionRows();
      if (shouldFocus) inp.focus();
      return row;
    }

    function resetHudOptionRows() {
      qbOptionsList.innerHTML = '';
      createHudOptionRow('', false);
      createHudOptionRow('', false);
    }

    function setHudBuilderMode(mode) {
      qbMode = mode;
      Object.entries(qbModePills).forEach(([k, pill]) => pill.classList.toggle('active', k === mode));
      const isOpenMode = mode === 'open';
      qbOptionsList.style.display = isOpenMode ? 'none' : 'flex';
      qbAddBtn.style.display = isOpenMode ? 'none' : 'flex';
      qbOpenHint.style.display = isOpenMode ? 'block' : 'none';
      if (!isOpenMode && qbOptionsList.querySelectorAll('.qb-opt-row').length < 2) {
        while (qbOptionsList.querySelectorAll('.qb-opt-row').length < 2) createHudOptionRow('', false);
      }
    }

    Object.entries(qbModePills).forEach(([m, pill]) => {
      pill.addEventListener('click', () => setHudBuilderMode(m));
    });
    qbAddBtn.addEventListener('click', () => createHudOptionRow('', true));

    qbResCopy.addEventListener('click', () => {
      const val = qbResOpenTxt.textContent || '';
      if (!val) return;
      navigator.clipboard.writeText(val).then(() => {
        qbResCopy.textContent = 'Copied!';
        setTimeout(() => { qbResCopy.textContent = 'Copy'; }, 1200);
      }).catch(() => { });
    });

    qbClearBtn.addEventListener('click', () => {
      qbQuestion.value = '';
      qbContext.value = '';
      qbAttachedImages.length = 0;
      renderHudAttachedImages();
      resetHudOptionRows();
      setHudBuilderMode('single');
      showHudQbError('');
      qbResult.style.display = 'none';
      qbQuestion.focus();
    });

    hdrQuiz.addEventListener('click', (e) => {
      e.stopPropagation();
      settings.classList.remove('open');
      quizModal.classList.add('open');
      setTimeout(() => qbQuestion.focus(), 80);
    });
    qCloseX.addEventListener('click', () => quizModal.classList.remove('open'));
    qbBackBtn.addEventListener('click', () => quizModal.classList.remove('open'));

    qbSubmitBtn.addEventListener('click', async () => {
      showHudQbError('');
      const question = qbQuestion.value.trim();
      const context = qbContext.value.trim();
      const hasImages = qbAttachedImages.length > 0;
      if (!question && !hasImages) {
        showHudQbError('Type a question or paste/upload a screenshot first.');
        qbQuestion.focus();
        return;
      }

      const rawOptions = Array.from(qbOptionsList.querySelectorAll('.qb-opt-inp'))
        .map(i => i.value.trim())
        .filter(Boolean);
      const isOpen = qbMode === 'open' || rawOptions.length === 0;
      if (qbMode !== 'open' && rawOptions.length === 1) {
        showHudQbError('Add at least 2 options, or leave options blank / switch to Open mode.');
        return;
      }

      const provider = getCurrentProvider();
      const key = await ensureApiKeyLoaded(provider);
      const fallbackGeminiKey = provider === 'nvidia' ? await ensureApiKeyLoaded('gemini') : key;
      if (!key && !(hasImages && provider === 'nvidia' && fallbackGeminiKey)) {
        showHudQbError(`No ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key saved. Opening Settings...`);
        showToast(`Please add your ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key in Settings`, 'key');
        setTimeout(() => {
          quizModal.classList.remove('open');
          hdrGear.click();
        }, 650);
        return;
      }

      qbResult.style.display = 'none';
      qbLoading.style.display = 'flex';
      qbSubmitBtn.disabled = true;

      try {
        const payloadImages = qbAttachedImages.map(im => ({
          data: im.data,
          mimeType: im.mimeType,
          label: im.label
        }));
        const res = await sendRuntimeMsg({
          type: 'SOLVE_CUSTOM_QUIZ',
          key,
          fallbackGeminiKey,
          provider,
          speedMode: qbSpeedMode,
          question,
          choices: isOpen ? [] : rawOptions,
          isOpen,
          isMultiSelect: qbMode === 'multi',
          context,
          images: payloadImages
        });

        if (!res?.success) {
          showHudQbError(res?.error || 'AI could not solve this question.');
          return;
        }

        const verified = res.verified === true;
        const agreement = res.agreement || (verified ? 'FAST' : 'CHECK');
        const usedProv = res.provider || provider;
        const providerLabel = (usedProv === 'nvidia' ? 'Nvidia' : 'Gemini') + (res.visionFallback ? ' (Vision)' : '');
        const secStr = typeof res.elapsedMs === 'number' ? ` - ${(res.elapsedMs / 1000).toFixed(1)}s` : '';
        qbResult.classList.toggle('is-warn', !verified);
        qbResVer.textContent = verified ? `VERIFIED (${agreement})` : `CHECK RECOMMENDED (${agreement})`;
        qbResModel.textContent = `${res.model ? `${providerLabel}: ${res.model}` : providerLabel}${secStr}`;

        if (isOpen) {
          qbResOpts.innerHTML = '';
          qbResOpts.style.display = 'none';
          qbResSummary.textContent = 'Suggested Answer:';
          qbResOpenTxt.textContent = res.answerText || '(No answer returned)';
          qbResOpen.style.display = 'flex';
        } else {
          qbResOpen.style.display = 'none';
          const letters = Array.isArray(res.letters) && res.letters.length > 0
            ? res.letters
            : (res.letter ? [res.letter] : []);
          const letterSet = new Set(letters);
          const summaryItems = letters.map(l => {
            const idx = l.charCodeAt(0) - 65;
            const txt = rawOptions[idx] || '';
            return txt ? `${l}) ${txt}` : l;
          });
          qbResSummary.textContent = summaryItems.length
            ? `Answer: ${summaryItems.join(' | ')}`
            : 'Could not map answer to an option';

          qbResOpts.innerHTML = '';
          qbResOpts.style.display = 'flex';
          rawOptions.forEach((optText, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isCorrect = letterSet.has(letter);
            const rEl = el('div', 'qb-res-opt' + (isCorrect ? ' is-correct' : ''));
            const ltrSpan = el('span', 'qb-opt-ltr');
            if (isCorrect) {
              ltrSpan.style.background = '#3ECF8E';
              ltrSpan.style.color = '#111214';
              ltrSpan.style.borderColor = '#3ECF8E';
            }
            ltrSpan.textContent = letter;
            const txtSpan = el('span');
            txtSpan.style.flex = '1';
            txtSpan.textContent = optText;
            rEl.appendChild(ltrSpan);
            rEl.appendChild(txtSpan);
            if (isCorrect) {
              const tag = el('span', 'qb-res-opt-tag');
              tag.textContent = 'CORRECT';
              rEl.appendChild(tag);
            }
            qbResOpts.appendChild(rEl);
          });
        }

        qbExpBody.textContent = (res.reason && String(res.reason).trim())
          ? String(res.reason).trim()
          : 'No detailed explanation returned.';
        const passes = Array.isArray(res.passes) ? res.passes.filter(Boolean) : [];
        qbResPasses.textContent = passes.length ? `Verification passes: ${passes.join(' | ')}` : '';
        qbResPasses.style.display = passes.length ? 'block' : 'none';

        qbResult.style.display = 'flex';
        setTimeout(() => qbResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
      } catch (err) {
        showHudQbError(err?.message || 'Extension communication error.');
      } finally {
        qbLoading.style.display = 'none';
        qbSubmitBtn.disabled = false;
      }
    });

    resetHudOptionRows();
    setHudBuilderMode('single');

    panel.appendChild(quizModal);
    panel.appendChild(hdr);
    panel.appendChild(keyBanner);
    panel.appendChild(filters);
    panel.appendChild(aiBar);
    panel.appendChild(scroll);
    panel.appendChild(toast);
    panel.appendChild(foot);

    sh.appendChild(panel);
    sh.appendChild(fabDock);
    window.JSTSQ_Theme?.attachShadowRoot?.(sh, { fab, hdrLogo, hdrMotto, panel });
    updateOstTrackLabels(getActiveThemeId());
    themeApi?.autoStartOST?.().then((res) => {
      if (res?.state) applyOstPlaybackState(res.state);
      else refreshOstUiState();
    });

    /* -- STATE -- */
    const STREAMING_DOMAINS = ['netflix.com', 'youtube.com', 'twitch.tv', 'primevideo.com', 'hulu.com', 'disneyplus.com'];
    const isStreamingSite = STREAMING_DOMAINS.some(d => window.location.hostname.includes(d));

    let fabDismissed = false;
    let isAQCActive = false;
    try {
      if (!isStreamingSite && sessionStorage.getItem('aqc_launched') === 'true') {
        isAQCActive = true;
      }
    } catch { }

    function isElementInFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement);
    }

    function updateLauncherUI() {
      const hideInFullscreen = isStreamingSite && isElementInFullscreen();
      fabDock.style.display = (hideInFullscreen || fabDismissed) ? 'none' : 'flex';
      if (!isAQCActive) {
        panel.classList.remove('open');
        fab.classList.remove('open');
        fabDot.classList.remove('on');
      }
    }

    document.addEventListener('fullscreenchange', () => {
      updateLauncherUI();
    });

    fabCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fabDismissed = true;
      stopAQC();
      updateLauncherUI();
    });

    function launchAQC() {
      fabDismissed = false;
      isAQCActive = true;
      try { sessionStorage.setItem('aqc_launched', 'true'); } catch { }
      updateLauncherUI();
      openPanel(true);
      if (cfgAfkMode) connectAfkPort();
      doScan();
      updateToggleUI();
      themeApi?.autoStartOST?.().then((res) => {
        if (res?.state) applyOstPlaybackState(res.state);
      });
      showToast('J.S.T.S.Q Launched! Just Solve The Stupid Quiz!', 'bolt');
    }

    function stopAQC() {
      isAQCActive = false;
      try { sessionStorage.removeItem('aqc_launched'); } catch { }
      disconnectAfkPort(true);
      clearPageHighlights();
      closePanel();
      updateLauncherUI();
      updateToggleUI();
      showToast('J.S.T.S.Q in Standby mode', 'moon');
    }

    let allSlides = [];
    let curFilter = 'all';
    let panelOpen = false;
    let solving = false;
    let toastTimer = null;
    let pageToastEl = null;
    let activeSlideOnScreen = null;
    let hasFullSlideDeck = false;
    let lastDomSignature = '';

    /* Settings State */
    let cfgAutoHl = localStorage.getItem('mc_autohl') !== 'false';
    let cfgAutoSel = localStorage.getItem('mc_autosel') !== 'false';
    let cfgAutoSub = localStorage.getItem('mc_autosub') !== 'false';
    let cfgAfkMode = localStorage.getItem('mc_afk_mode') !== 'false';

    /* -- AFK / FULLSCREEN-GAME UNTHROTTLED PORT & TIMER BRIDGE -- */
    let afkPort = null;
    let afkReconnectTimer = null;
    let afkNextTimerId = 1;
    const afkPendingTimers = new Map();

    function afkClearTimeout(handle) {
      if (!handle) return;
      if (typeof handle === 'number') {
        clearTimeout(handle);
        return;
      }
      if (handle.cancel) handle.cancel();
      if (handle.localId != null) clearTimeout(handle.localId);
      if (handle.afkId != null) {
        afkPendingTimers.delete(handle.afkId);
        if (afkPort) {
          try { afkPort.postMessage({ type: 'AFK_CLEAR_TIMER', id: handle.afkId }); } catch { }
        }
      }
    }

    function afkSetTimeout(fn, delayMs) {
      const ms = Math.max(0, Number(delayMs) || 0);
      if (ms <= 0) {
        let cancelled = false;
        queueMicrotask(() => { if (!cancelled) fn(); });
        return { kind: 'micro', cancel: () => { cancelled = true; }, localId: null, afkId: null };
      }

      const isBg = Boolean(cfgAfkMode && (document.hidden || !document.hasFocus()));
      if (isBg && afkPort) {
        const afkId = afkNextTimerId++;
        const handle = { kind: 'afk', afkId, localId: null };
        let done = false;
        const runOnce = () => {
          if (done) return;
          done = true;
          afkPendingTimers.delete(afkId);
          if (handle.localId != null) { clearTimeout(handle.localId); handle.localId = null; }
          fn();
        };
        afkPendingTimers.set(afkId, runOnce);
        handle.localId = setTimeout(runOnce, ms + 1500);
        try {
          afkPort.postMessage({ type: 'AFK_SET_TIMER', id: afkId, delayMs: ms });
        } catch {
          clearTimeout(handle.localId);
          handle.localId = setTimeout(runOnce, ms);
        }
        return handle;
      }

      const tid = setTimeout(fn, ms);
      return { kind: 'local', afkId: null, localId: tid };
    }

    function disconnectAfkPort(explicitStop = false) {
      clearTimeout(afkReconnectTimer);
      afkReconnectTimer = null;
      if (afkPort) {
        const p = afkPort;
        afkPort = null;
        if (explicitStop) {
          try { p.postMessage({ type: 'AFK_STOP' }); } catch { }
        }
        try { p.disconnect(); } catch { }
      } else if (explicitStop && typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
        try { chrome.runtime.sendMessage({ type: 'AFK_SET_TAB_PROTECT', enabled: false }, () => { void chrome.runtime.lastError; }); } catch { }
      }
    }

    function connectAfkPort() {
      if (!isAQCActive || !cfgAfkMode) return;
      if (afkPort) return;
      if (typeof chrome === 'undefined' || !chrome.runtime?.connect) return;
      try {
        const p = chrome.runtime.connect({ name: 'jstsq-afk' });
        afkPort = p;

        p.onMessage.addListener((msg) => {
          if (!msg || p !== afkPort) return;
          if (msg.type === 'AFK_TIMER_FIRE') {
            const cb = afkPendingTimers.get(msg.id);
            if (cb) cb();
          } else if (msg.type === 'AFK_TICK') {
            if (!isAQCActive) return;
            checkAndFillQuizName();
            if (!hasFullSlideDeck) checkForDynamicQuestionChange();
            syncPageHighlightAndSelect(performance.now());
          }
        });

        p.onDisconnect.addListener(() => {
          void chrome.runtime.lastError;
          if (afkPort === p) afkPort = null;
          if (isAQCActive && cfgAfkMode) {
            clearTimeout(afkReconnectTimer);
            afkReconnectTimer = setTimeout(() => {
              afkReconnectTimer = null;
              if (isAQCActive && cfgAfkMode && !afkPort) connectAfkPort();
            }, 800);
          }
        });

        clearTimeout(afkReconnectTimer);
        afkReconnectTimer = setTimeout(() => {
          if (afkPort === p && isAQCActive && cfgAfkMode) {
            try { p.disconnect(); } catch { }
            afkPort = null;
            connectAfkPort();
          }
        }, 240000);
      } catch {
        afkPort = null;
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!isAQCActive) return;
      if (cfgAfkMode && !afkPort) connectAfkPort();
      if (!hasFullSlideDeck) checkForDynamicQuestionChange();
      syncPageHighlightAndSelect(performance.now());
    });

    window.addEventListener('blur', () => {
      if (!isAQCActive) return;
      if (cfgAfkMode && !afkPort) connectAfkPort();
    });

    updateLauncherUI();

    function updateToggleUI() {
      togHl.classList.toggle('on', cfgAutoHl);
      togSel.classList.toggle('on', cfgAutoSel);
      togSub.classList.toggle('on', cfgAutoSub);
      togAfk.classList.toggle('on', cfgAfkMode);
      if (hdrAfkPill) {
        hdrAfkPill.style.display = isAQCActive ? 'block' : 'none';
        if (cfgAfkMode) {
          hdrAfkPill.textContent = 'AFK ON';
          hdrAfkPill.style.color = 'var(--amber)';
          hdrAfkPill.style.borderColor = 'rgba(217,119,66,0.42)';
          hdrAfkPill.style.background = 'rgba(217,119,66,0.12)';
        } else {
          hdrAfkPill.textContent = 'AFK OFF';
          hdrAfkPill.style.color = 'var(--sub)';
          hdrAfkPill.style.borderColor = 'var(--border)';
          hdrAfkPill.style.background = 'rgba(255,255,255,0.04)';
        }
      }
      const speedRangeTxt = cfgDelayMin === cfgDelayMax
        ? formatDelayMs(cfgDelayMin)
        : `${formatDelayMs(cfgDelayMin)}-${formatDelayMs(cfgDelayMax)}`;
      if (cfgAutoSel) {
        hdrAutoPill.textContent = 'AUTO ON';
        hdrAutoPill.style.color = 'var(--mint)';
        hdrAutoPill.style.borderColor = 'rgba(62,207,142,0.38)';
        hdrAutoPill.style.background = 'rgba(62,207,142,0.1)';
        hdrAutoPill.title = `Auto-answer on slide is ENABLED (${speedRangeTxt}). Click to disable`;
      }
      else {
        hdrAutoPill.textContent = 'AUTO OFF';
        hdrAutoPill.style.color = 'var(--sub)';
        hdrAutoPill.style.borderColor = 'var(--border)';
        hdrAutoPill.style.background = 'rgba(255,255,255,0.04)';
        hdrAutoPill.title = 'Auto-answer on slide is DISABLED (answers only shown in J.S.T.S.Q). Click to enable';
      }
    }

    /* Speed preset event listeners */
    function updatePresetButtons() {
      pZero.classList.toggle('on', cfgDelayMax === 0);
      pUltra.classList.toggle('on', cfgDelayMax > 0 && cfgDelayMax <= 60);
      pTurbo.classList.toggle('on', cfgDelayMax > 60 && cfgDelayMax <= 180);
      pFast.classList.toggle('on', cfgDelayMax > 180 && cfgDelayMax <= 450);
      pStealth.classList.toggle('on', cfgDelayMax > 450);
    }

    function applySpeedPreset(minMs, maxMs, silent = false) {
      const cleanMin = Math.max(0, parseDelayMs(minMs, 50));
      const cleanMax = Math.max(cleanMin, parseDelayMs(maxMs, cleanMin));
      cfgDelayMin = cleanMin;
      cfgDelayMax = cleanMax;
      sMinInput.value = String(cleanMin);
      sMaxInput.value = String(cleanMax);
      localStorage.setItem('mc_delay_min', String(cleanMin));
      localStorage.setItem('mc_delay_max', String(cleanMax));
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ mc_delay_min: cleanMin, mc_delay_max: cleanMax });
      }
      updatePresetButtons();
      updateToggleUI();
      if (!silent) {
        const label = cleanMin === cleanMax ? formatDelayMs(cleanMin) : `${formatDelayMs(cleanMin)} - ${formatDelayMs(cleanMax)}`;
        showToast(`Speed set to ${label}`, 'bolt');
      }
    }

    pZero.addEventListener('click', () => applySpeedPreset(0, 0));
    pUltra.addEventListener('click', () => applySpeedPreset(50, 50));
    pTurbo.addEventListener('click', () => applySpeedPreset(100, 150));
    pFast.addEventListener('click', () => applySpeedPreset(250, 400));
    pStealth.addEventListener('click', () => applySpeedPreset(800, 1200));

    function onCustomSpeedInput() {
      const minV = Math.max(0, parseDelayMs(sMinInput.value, 0));
      let maxV = Math.max(0, parseDelayMs(sMaxInput.value, minV));
      if (maxV < minV) {
        maxV = minV;
        sMaxInput.value = String(maxV);
      }
      cfgDelayMin = minV;
      cfgDelayMax = maxV;
      localStorage.setItem('mc_delay_min', String(minV));
      localStorage.setItem('mc_delay_max', String(maxV));
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ mc_delay_min: minV, mc_delay_max: maxV });
      }
      updatePresetButtons();
      updateToggleUI();
    }

    sMinInput.addEventListener('input', onCustomSpeedInput);
    sMinInput.addEventListener('change', onCustomSpeedInput);
    sMaxInput.addEventListener('input', onCustomSpeedInput);
    sMaxInput.addEventListener('change', onCustomSpeedInput);

    /* Player Name & Auto-Join Event Listeners */
    sInputName.addEventListener('input', () => {
      cfgPlayerName = sInputName.value.trim();
      localStorage.setItem('mc_player_name', cfgPlayerName);
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ mc_player_name: cfgPlayerName });
      }
      checkAndFillQuizName();
    });

    togName.addEventListener('click', () => {
      cfgAutoName = !cfgAutoName;
      togName.classList.toggle('on', cfgAutoName);
      localStorage.setItem('mc_auto_name', cfgAutoName ? 'true' : 'false');
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ mc_auto_name: cfgAutoName });
      }
      showToast(cfgAutoName ? 'Auto-name enabled' : 'Auto-name disabled');
      if (cfgAutoName) checkAndFillQuizName();
    });

    togHl.addEventListener
      (
        'click', () => {
          cfgAutoHl = !cfgAutoHl;
          localStorage.setItem('mc_autohl', cfgAutoHl ? 'true' : 'false');
          if (typeof chrome !== 'undefined' && chrome.storage?.local) chrome.storage.local.set({ mc_autohl: cfgAutoHl });
          updateToggleUI();
          showToast(cfgAutoHl ? 'Green highlight enabled' : 'Green highlight disabled');
          syncPageHighlightAndSelect();
        }
      );

    togSel.addEventListener
      (
        'click', () => {
          cfgAutoSel = !cfgAutoSel;
          localStorage.setItem('mc_autosel', cfgAutoSel ? 'true' : 'false');
          if (typeof chrome !== 'undefined' && chrome.storage?.local) chrome.storage.local.set({ mc_autosel: cfgAutoSel });
          updateToggleUI();
          if (!cfgAutoSel) {
            allSlides.forEach(s => {
              if (s.onSlideTimer) {
                afkClearTimeout(s.onSlideTimer);
                s.onSlideTimer = null;
              }
            });
            showToast('Auto-answer disabled (shown only in J.S.T.S.Q)');
          }
          else {
            const delayLabel = cfgDelayMin === cfgDelayMax
              ? formatDelayMs(cfgDelayMin)
              : `${formatDelayMs(cfgDelayMin)} - ${formatDelayMs(cfgDelayMax)}`;
            showToast(`Auto-answer enabled (${delayLabel})`);
            syncPageHighlightAndSelect();
          }
        }
      );

    togSub.addEventListener
      (
        'click', () => {
          cfgAutoSub = !cfgAutoSub;
          localStorage.setItem('mc_autosub', cfgAutoSub ? 'true' : 'false');

          const nameVal = sInputName.value.trim();
          cfgPlayerName = nameVal;
          localStorage.setItem('mc_player_name', nameVal);
          localStorage.setItem('mc_auto_name', cfgAutoName ? 'true' : 'false');
          if (typeof chrome !== 'undefined' && chrome.storage?.local) {
            chrome.storage.local.set({ mc_player_name: nameVal, mc_auto_name: cfgAutoName });
          }
          checkAndFillQuizName();
          if (typeof chrome !== 'undefined' && chrome.storage?.local) chrome.storage.local.set({ mc_autosub: cfgAutoSub });
          updateToggleUI();
        }
      );

    togAfk.addEventListener('click', () => {
      cfgAfkMode = !cfgAfkMode;
      localStorage.setItem('mc_afk_mode', cfgAfkMode ? 'true' : 'false');
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ mc_afk_mode: cfgAfkMode });
      }
      if (cfgAfkMode && isAQCActive) connectAfkPort();
      else disconnectAfkPort(true);
      updateToggleUI();
      showToast(cfgAfkMode ? 'AFK / Game Mode ON (works while away/gaming)' : 'AFK / Game Mode OFF', cfgAfkMode ? 'gamepad' : 'moon');
    });

    hdrAfkPill.addEventListener('click', (e) => {
      e.stopPropagation();
      togAfk.click();
    });

    hdrAutoPill.addEventListener
      (
        'click', (e) => {
          e.stopPropagation();
          togSel.click();
        }
      );

    /* Sync settings with extension storage */
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get
        (
          ['mc_autosel', 'mc_autohl', 'mc_autosub', 'mc_afk_mode', 'mc_player_name', 'mc_auto_name', 'mc_delay_min', 'mc_delay_max'], (data) => {
            if (data.mc_player_name !== undefined) { cfgPlayerName = data.mc_player_name; sInputName.value = cfgPlayerName; }
            if (data.mc_auto_name !== undefined) { cfgAutoName = data.mc_auto_name; togName.classList.toggle('on', cfgAutoName); }
            if (data.mc_autosel !== undefined) cfgAutoSel = data.mc_autosel;
            if (data.mc_autohl !== undefined) cfgAutoHl = data.mc_autohl;
            if (data.mc_autosub !== undefined) cfgAutoSub = data.mc_autosub;
            if (data.mc_afk_mode !== undefined) {
              cfgAfkMode = data.mc_afk_mode !== false;
              localStorage.setItem('mc_afk_mode', cfgAfkMode ? 'true' : 'false');
              if (cfgAfkMode && isAQCActive) connectAfkPort();
              else if (!cfgAfkMode) disconnectAfkPort(true);
            }
            if (data.mc_delay_min !== undefined) {
              cfgDelayMin = parseDelayMs(data.mc_delay_min, cfgDelayMin);
              sMinInput.value = String(cfgDelayMin);
              localStorage.setItem('mc_delay_min', String(cfgDelayMin));
            }
            if (data.mc_delay_max !== undefined) {
              cfgDelayMax = Math.max(cfgDelayMin, parseDelayMs(data.mc_delay_max, cfgDelayMax));
              sMaxInput.value = String(cfgDelayMax);
              localStorage.setItem('mc_delay_max', String(cfgDelayMax));
            }
            updatePresetButtons();
            updateToggleUI();
          }
        );
      chrome.storage.onChanged.addListener
        (
          (changes, area) => {
            if (area === 'local') {

              if (changes.mc_player_name !== undefined) {
                cfgPlayerName = changes.mc_player_name.newValue || '';
                sInputName.value = cfgPlayerName;
                checkAndFillQuizName();
              }
              if (changes.mc_auto_name !== undefined) {
                cfgAutoName = changes.mc_auto_name.newValue !== false;
                togName.classList.toggle('on', cfgAutoName);
              }
              if (changes.mc_delay_min !== undefined || changes.mc_delay_max !== undefined) {
                if (changes.mc_delay_min !== undefined) {
                  cfgDelayMin = parseDelayMs(changes.mc_delay_min.newValue, cfgDelayMin);
                  sMinInput.value = String(cfgDelayMin);
                  localStorage.setItem('mc_delay_min', String(cfgDelayMin));
                }
                if (changes.mc_delay_max !== undefined) {
                  cfgDelayMax = Math.max(cfgDelayMin, parseDelayMs(changes.mc_delay_max.newValue, cfgDelayMax));
                  sMaxInput.value = String(cfgDelayMax);
                  localStorage.setItem('mc_delay_max', String(cfgDelayMax));
                }
                updatePresetButtons();
                updateToggleUI();
              }
            }
            if (area === 'local' && changes.mc_autosel !== undefined) {
              cfgAutoSel = changes.mc_autosel.newValue;
              localStorage.setItem('mc_autosel', cfgAutoSel ? 'true' : 'false');
              updateToggleUI();
            }
            if (area === 'local' && changes.mc_afk_mode !== undefined) {
              cfgAfkMode = changes.mc_afk_mode.newValue !== false;
              localStorage.setItem('mc_afk_mode', cfgAfkMode ? 'true' : 'false');
              if (cfgAfkMode && isAQCActive) connectAfkPort();
              else disconnectAfkPort(true);
              updateToggleUI();
            }
            if (area === 'local' && changes.jstsq_theme?.newValue) {
              refreshThemeCardSelection(changes.jstsq_theme.newValue);
              updateOstTrackLabels(changes.jstsq_theme.newValue);
            }
            if (area === 'local' && (changes.jstsq_music_enabled !== undefined || changes.jstsq_music_volume !== undefined || changes.jstsq_theme !== undefined)) {
              refreshOstUiState();
            }
            if (area === 'local' && changes.jstsq_sfx_enabled !== undefined) {
              togSfx.classList.toggle('on', changes.jstsq_sfx_enabled.newValue !== false);
            }
            if (area === 'local' && (changes.mc_ai_provider !== undefined || changes.mc_gemini_key !== undefined || changes.mc_nvidia_key !== undefined)) {
              if (changes.mc_ai_provider?.newValue && PROVIDER_META[changes.mc_ai_provider.newValue]) {
                currentProvider = changes.mc_ai_provider.newValue;
                try { localStorage.setItem('mc_ai_provider', currentProvider); } catch { }
              }
              if (changes.mc_gemini_key !== undefined) {
                const v = cleanApiKey(changes.mc_gemini_key.newValue || '');
                try {
                  if (v) { localStorage.setItem('mc_gemini_key', v); localStorage.setItem('__mc_cached_gemini_key', v); }
                  else { localStorage.removeItem('mc_gemini_key'); localStorage.removeItem('__mc_cached_gemini_key'); }
                } catch { }
              }
              if (changes.mc_nvidia_key !== undefined) {
                const v = cleanApiKey(changes.mc_nvidia_key.newValue || '');
                try {
                  if (v) { localStorage.setItem('mc_nvidia_key', v); localStorage.setItem('__mc_cached_nvidia_key', v); }
                  else { localStorage.removeItem('mc_nvidia_key'); localStorage.removeItem('__mc_cached_nvidia_key'); }
                } catch { }
              }
              syncAiProviderUI();
              updateAiBar();
            }
          }
        );
    }

    if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener
        (
          (request, sender, sendResponse) => {
            if (request.type === 'LAUNCH_AQC') {
              launchAQC();
              if (sendResponse) sendResponse({ success: true, active: true });
            }
            if (request.type === 'STOP_AQC') {
              stopAQC();
              if (sendResponse) sendResponse({ success: true, active: false });
            }
            if (request.type === 'TOGGLE_LAUNCH_AQC') {
              if (isAQCActive) stopAQC();
              else launchAQC();
              if (sendResponse) sendResponse({ success: true, active: isAQCActive });
            }
            if (request.type === 'GET_AQC_STATUS') {
              if (sendResponse) sendResponse({ active: isAQCActive });
            }
            if (request.type === 'SET_SPEED_PRESET') {
              applySpeedPreset(request.min, request.max);
            }

            if (request.type === 'SET_PLAYER_NAME') {
              cfgPlayerName = request.value || '';
              localStorage.setItem('mc_player_name', cfgPlayerName);
              sInputName.value = cfgPlayerName;
              checkAndFillQuizName();
            }
            if (request.type === 'SET_AUTO_SEL') {
              cfgAutoSel = !!request.value;
              localStorage.setItem('mc_autosel', cfgAutoSel ? 'true' : 'false');
              updateToggleUI();
            }
            if (request.type === 'SET_AFK_MODE') {
              cfgAfkMode = !!request.value;
              localStorage.setItem('mc_afk_mode', cfgAfkMode ? 'true' : 'false');
              if (cfgAfkMode && isAQCActive) connectAfkPort();
              else disconnectAfkPort(true);
              updateToggleUI();
            }
            if (request.type === 'SCAN_PAGE') {
              fabDismissed = false;
              updateLauncherUI();
              if (!isAQCActive) launchAQC();
              else {
                openPanel();
                doScan();
              }
            }
          }
        );
    }

    updateToggleUI();

    /* -- TOAST NOTIFICATIONS -- */
    function resolveToastIconName(rawIcon) {
      if (!rawIcon) return 'check';
      if (JSTSQ_ICONS[rawIcon]) return rawIcon;
      if (rawIcon === '\u274C' || rawIcon === '❌') return 'error';
      if (rawIcon === '\u26A1' || rawIcon === '⚡') return 'bolt';
      if (rawIcon === '\uD83D\uDCA4' || rawIcon === '💤') return 'moon';
      if (rawIcon === '\u26A0' || rawIcon === '⚠') return 'warn';
      if (rawIcon === '\uD83C\uDFAE' || rawIcon === '🎮') return 'gamepad';
      if (rawIcon === '\uD83D\uDD11' || rawIcon === '🔑') return 'key';
      return 'check';
    }

    function showToast(msg, customIcon) {
      let cleanMsg = String(msg || '').trim();
      let iconName = customIcon ? resolveToastIconName(customIcon) : 'check';

      if (/^[\u2713✓]/.test(cleanMsg)) {
        iconName = 'check';
        cleanMsg = cleanMsg.replace(/^[\u2713✓]\s*/, '');
      } else if (/^[\u274C❌]/.test(cleanMsg)) {
        iconName = 'error';
        cleanMsg = cleanMsg.replace(/^[\u274C❌]\s*/, '');
      } else if (/^[\u26A0⚠]/.test(cleanMsg)) {
        iconName = 'warn';
        cleanMsg = cleanMsg.replace(/^[\u26A0⚠]\s*/, '');
      } else if (/^[\u26A1⚡]/.test(cleanMsg)) {
        iconName = 'bolt';
        cleanMsg = cleanMsg.replace(/^[\u26A1⚡]\s*/, '');
      } else {
        cleanMsg = cleanMsg.replace(/^(?:\uD83D\uDCA4|\uD83C\uDFAE|\uD83D\uDD11)\s*/, '');
      }

      const mapIcon = iconName === 'error' ? 'xCircle' : iconName === 'warn' ? 'alertTriangle' : iconName;
      toastIcon.innerHTML = svgIcon(mapIcon, 14);
      toastIcon.style.color = iconName === 'error' ? 'var(--red)' :
        (iconName === 'warn' || iconName === 'bolt' || iconName === 'gamepad' || iconName === 'key') ? 'var(--amber)' :
        iconName === 'moon' ? 'var(--sub)' : 'var(--mint)';
      toastMsg.textContent = cleanMsg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function showPageBanner(msg, iconName = 'check') {
      if (document.hidden) return;
      if (!pageToastEl) {
        pageToastEl = document.createElement('div');
        pageToastEl.id = '__mc-page-banner';
        Object.assign
          (
            pageToastEl.style,
            {
              position: 'fixed',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%) translateY(-24px)',
              background: '#16181B',
              color: '#ECEEF0',
              border: '1.5px solid #3ECF8E',
              borderRadius: '30px',
              padding: '9px 22px',
              fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: '13px',
              fontWeight: '600',
              boxShadow: '0 6px 20px rgba(0,0,0,0.65)',
              zIndex: '2147483646',
              opacity: '0',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '9px'
            }
          );
        document.body.appendChild(pageToastEl);
      }
      const cleanMsg = String(msg || '').replace(/^[\u2713✓\u23F1⏱\u26A1⚡\s]+/, '').trim();
      pageToastEl.innerHTML = `<span style="color:#3ECF8E;display:inline-flex;align-items:center;">${svgIcon(iconName, 15)}</span>`;
      const txtNode = document.createElement('span');
      txtNode.textContent = cleanMsg;
      pageToastEl.appendChild(txtNode);
      requestAnimationFrame
        (
          () => {
            pageToastEl.style.opacity = '1';
            pageToastEl.style.transform = 'translateX(-50%) translateY(0)';
          }
        );
      setTimeout(() => {
        if (pageToastEl) {
          pageToastEl.style.opacity = '0';
          pageToastEl.style.transform = 'translateX(-50%) translateY(-24px)';
        }
      }, 3400);
    }

    /* -- PANEL TOGGLE -- */
    function openPanel(skipScan = false) {
      panelOpen = true;
      panel.classList.add('open');
      fab.classList.add('open');
      if (!skipScan && !allSlides.length) doScan();
    }
    function closePanel() { panelOpen = false; panel.classList.remove('open'); fab.classList.remove('open'); }
    function togglePanel() {
      if (!isAQCActive) {
        launchAQC();
        return;
      }
      panelOpen ? closePanel() : openPanel();
    }

    fab.addEventListener('click', togglePanel);
    fab.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePanel();
      }
    });
    hdrClose.addEventListener('click', closePanel);
    // Panel stays open and does NOT autoclose on outside clicks! Only closes via [x] or FAB toggle.

    keyBanner.addEventListener
      (
        'click', () => {
          hdrGear.click();
          setTimeout(() => {
            const cards = settings.querySelectorAll('.scard');
            for (const card of cards) {
              const title = card.querySelector('.scard-title');
              if (title && title.textContent.includes('AI Provider')) {
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                break;
              }
            }
          }, 250);
        }
      );

    /* -- SETTINGS INTERACTIONS -- */
    hdrGear.addEventListener
      (
        'click', () => {
          quizModal.classList.remove('open');
          syncAiProviderUI();
          refreshOstUiState();
          settings.classList.add('open');
          updateToggleUI();
        }
      );
    sCloseX.addEventListener('click', () => settings.classList.remove('open'));
    sBack.addEventListener('click', () => settings.classList.remove('open'));

    sSave.addEventListener
      (
        'click', () => {
          saveApiKey(aiKeyInput.value, currentProvider);
          try { localStorage.setItem('mc_ai_provider', currentProvider); } catch { }
          safeStorageSet({ mc_ai_provider: currentProvider });
          localStorage.setItem('mc_autohl', cfgAutoHl ? 'true' : 'false');
          localStorage.setItem('mc_autosel', cfgAutoSel ? 'true' : 'false');
          localStorage.setItem('mc_autosub', cfgAutoSub ? 'true' : 'false');

          settings.classList.remove('open');
          updateAiBar();
          updateToggleUI();
          showToast('Settings saved');

          /* Trigger solver immediately */
          setTimeout(() => runSolver(), 200);
        }
      );

    function updateAiBar() {
      const provider = getCurrentProvider();
      const providerLabel = provider === 'nvidia' ? 'Nvidia Nemotron' : 'Gemini';
      const key = getApiKey(provider);
      kbSub.textContent = `Stored locally in extension storage - click to connect ${providerLabel}`;
      if (key) {
        keyBanner.style.display = 'none';
        if (allSlides.length) {
          aiBar.style.display = 'flex';
          setIconLabel(aiStatus, 'lock', `${providerLabel} key loaded`, 12);
          hdrAutoPill.style.display = 'block';
        }
        else {
          aiBar.style.display = 'none';
          hdrAutoPill.style.display = 'none';
        }
      }
      else {
        keyBanner.style.display = 'flex';
        aiBar.style.display = 'none';
        hdrAutoPill.style.display = 'none';
      }
    }

    /* -- RENDER STATES -- */
    function showLoading() {
      scroll.innerHTML = '';
      const box = el('div', 'sbox');
      const loader = el('div', 'loader');
      const p = el('p'); p.textContent = 'Scanning quiz questions\u2026';
      box.appendChild(loader); box.appendChild(p);
      scroll.appendChild(box);
    }
    function showError(msg) {
      scroll.innerHTML = '';
      const box = el('div', 'sbox');
      const icon = el('div', 'sbox-icon'); icon.textContent = '!';
      const h = el('h3'); h.textContent = 'Nothing found';
      const p = el('p'); p.innerHTML = msg;
      const btn = el('button', 'scan-btn'); btn.textContent = 'Try again';
      btn.addEventListener('click', doScan);
      box.appendChild(icon); box.appendChild(h); box.appendChild(p); box.appendChild(btn);
      scroll.appendChild(box);
    }
    function showEmpty() {
      scroll.innerHTML = '';
      const box = el('div', 'sbox');
      const icon = el('div', 'sbox-icon'); icon.textContent = '\u2014';
      const h = el('h3'); h.textContent = 'No slides here';
      const p = el('p'); p.textContent = 'Try a different filter.';
      box.appendChild(icon); box.appendChild(h); box.appendChild(p);
      scroll.appendChild(box);
    }

    /* -- BUILD CARDS (USES PERMANENT ALLSLIDES INDEX) -- */
    function isOpenEndedSlide(s) {
      return Boolean(s && (s.isOpenQuestion || s.slideType === 'free-text' || s.slideType === 'open-ended'));
    }

    const STRIPE = t =>
      t === 'quiz-choice' ? 'quiz' :
        t === 'multiple-choice' ? 'mc' :
          ['free-text', 'open-ended'].includes(t) ? 'open' :
            ['heading', 'list'].includes(t) ? 'info' : '';

    const LABEL = t =>
      (
        {
          'quiz-choice': 'QUIZ', 'multiple-choice': 'POLL',
          'heading': 'HEADING', 'free-text': 'TEXT', 'list': 'LIST',
          'word-cloud': 'WORDS', 'open-ended': 'OPEN',
          'leaderboard': 'BOARD', 'instructions': 'INTRO', 'paragraph': 'SLIDE'
        }
      )[t] ?? (t || 'SLIDE').toUpperCase();

    function buildCard(s) {
      const permIdx = allSlides.indexOf(s);
      const isMulti = s.isMultiSelect || s.slideType === 'checkbox';
      const stripeType = isOpenEndedSlide(s) ? 'open' : (isMulti ? 'quiz' : STRIPE(s.slideType));
      const labelText = s.isOpenQuestion ? 'OPEN QUESTION' :
        isMulti ? 'CHECKBOX' : LABEL(s.slideType);
      const questionText = s.question || s.title || '';

      const correctList = Array.isArray(s.correctIndices) && s.correctIndices.length > 0 ? s.correctIndices :
        (s.correctIndex != null ? [s.correctIndex] : []);
      const hasAnswer = (correctList.length > 0) || (s.isOpenQuestion && s.answerText);
      const card = el('div', 'card' + (!s.isInfo ? ' open' : '') + (hasAnswer ? ' has-answer' : ''));
      card.dataset.slideIdx = permIdx;

      /* Header */
      const hd = el('div', 'card-hd');
      const stripe = el('div', 'stripe ' + stripeType);
      const cardText = el('div', 'card-text');

      const tagsRow = el('div', 'card-tags-row');
      const tag = el('div', 'card-tag ' + stripeType);
      tag.textContent = labelText;

      const ansPill = el('span', 'card-answer-pill');
      if (hasAnswer) {
        if (s.isOpenQuestion) {
          ansPill.textContent = s.answerText.length > 20 ? s.answerText.slice(0, 18) + '...' : s.answerText;
        } else {
          const ltrs = correctList.map(i => String.fromCharCode(65 + i)).join(', ');
          ansPill.textContent = 'ANSWER: ' + ltrs;
        }
        ansPill.style.display = 'inline-block';
      }

      const actBadge = el('span', 'active-badge');
      actBadge.textContent = 'ON SCREEN';

      tagsRow.appendChild(tag);
      tagsRow.appendChild(ansPill);
      tagsRow.appendChild(actBadge);

      if (s.imageCount > 0) {
        const imgPill = el('span');
        imgPill.className = 'active-badge';
        imgPill.style.cssText = 'display:inline-flex;align-items:center;gap:4px;color:var(--amber);background:rgba(217,119,66,0.12);border-color:rgba(217,119,66,0.35);';
        setIconLabel(imgPill, 'image', `${s.imageCount} IMG`, 10);
        tagsRow.appendChild(imgPill);
      }

      const verPill = el('span', 'card-verify-pill');
      verPill.style.cssText = 'font-family:var(--mono);font-size:7.5px;font-weight:700;padding:1px 6px;border-radius:3px;display:' + (s.verificationBadge ? 'inline-block' : 'none') + ';';
      if (s.verificationBadge) {
        verPill.textContent = s.verificationBadge;
        const ok = s.verified !== false;
        verPill.style.color = ok ? 'var(--mint)' : 'var(--amber)';
        verPill.style.background = ok ? 'rgba(62,207,142,0.12)' : 'rgba(217,119,66,0.14)';
        verPill.style.border = ok ? '1px solid rgba(62,207,142,0.38)' : '1px solid rgba(217,119,66,0.42)';
      }
      tagsRow.appendChild(verPill);

      const solvePill = el('span', 'card-solving-pill');
      solvePill.style.cssText = 'font-family:var(--mono);font-size:7.5px;font-weight:700;padding:1px 6px;border-radius:3px;color:var(--amber);background:rgba(217,119,66,0.14);border:1px solid rgba(217,119,66,0.38);display:none;align-items:center;gap:4px;';
      setIconLabel(solvePill, 'clock', 'VERIFYING...', 10);
      tagsRow.appendChild(solvePill);

      const q = el('div', 'card-q');
      q.textContent = questionText;
      cardText.appendChild(tagsRow); cardText.appendChild(q);
      const chev = el('i', 'chevron'); chev.textContent = '\u25BE';
      hd.appendChild(stripe); hd.appendChild(cardText); hd.appendChild(chev);

      /* Body */
      const bd = el('div', 'card-bd');
      bd.dataset.slideIdx = permIdx;

      if (s.isInfo) {
        const itxt = el('div', 'itext');
        itxt.textContent = s.content;
        bd.appendChild(itxt);
      }
      else if (s.isOpenQuestion) {
        const openWrap = el('div', 'open-q-wrap');
        openWrap.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:6px 0;';

        const openBadgeRow = el('div');
        openBadgeRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';

        const openTypeLabel = el('span');
        openTypeLabel.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:10px;font-family:var(--mono);color:var(--amber);text-transform:uppercase;letter-spacing:0.5px;';
        setIconLabel(openTypeLabel, 'edit', s.isLongAnswer ? 'Written Answer / Explanation' : 'Short Answer / Open Question', 11);

        openBadgeRow.appendChild(openTypeLabel);
        openWrap.appendChild(openBadgeRow);

        const answerBox = el('div', 'open-answer-box' + (s.answerText ? ' ai-correct' : ''));
        answerBox.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:7px;background:rgba(255,255,255,0.04);border:1px solid var(--border);';
        if (s.answerText) {
          answerBox.style.border = '1.5px solid #3ECF8E';
          answerBox.style.background = 'rgba(62,207,142,0.12)';
          answerBox.style.boxShadow = '0 0 10px rgba(62,207,142,0.18)';
          answerBox.dataset.copyVal = s.answerText;
        }

        const openTopBar = el('div', 'open-answer-top');
        openTopBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';

        const topLeft = el('div');
        topLeft.style.cssText = 'display:flex;align-items:center;gap:6px;';

        const statusBadge = el('span', 'ai-badge');
        statusBadge.textContent = 'ANSWER';
        if (s.answerText) statusBadge.style.display = 'inline-block';

        const spin = el('div', 'ai-spin');
        if (s.solvingAI) spin.style.display = 'block';

        topLeft.appendChild(statusBadge);
        topLeft.appendChild(spin);

        const copyBtn = el('button', 'open-copy-btn');
        copyBtn.type = 'button';
        setIconLabel(copyBtn, 'copy', 'Copy', 11);
        copyBtn.style.cssText = 'font-family:var(--mono);font-size:10px;font-weight:700;padding:2px 9px;border-radius:4px;cursor:pointer;border:1px solid rgba(62,207,142,0.45);background:rgba(62,207,142,0.14);color:var(--white);align-items:center;gap:4px;display:' + (s.answerText ? 'inline-flex' : 'none') + ';';
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const val = answerBox.dataset.copyVal || ansTxt.textContent || '';
          if (!val || val === 'Awaiting AI answer...') return;
          try {
            navigator.clipboard.writeText(val).then(() => {
              setIconLabel(copyBtn, 'check', 'Copied!', 11);
              setTimeout(() => { setIconLabel(copyBtn, 'copy', 'Copy', 11); }, 1200);
            }).catch(() => { });
          } catch { }
        });

        openTopBar.appendChild(topLeft);
        openTopBar.appendChild(copyBtn);

        const ansTxt = el('span', 'open-answer-text');
        ansTxt.style.cssText = 'font-size:12px;font-weight:500;line-height:1.55;color:var(--white);font-family:var(--font);white-space:pre-wrap;word-break:break-word;user-select:text;';
        ansTxt.textContent = s.answerText ? s.answerText : 'Awaiting AI answer...';

        answerBox.appendChild(openTopBar);
        answerBox.appendChild(ansTxt);
        openWrap.appendChild(answerBox);

        if (!s.answerText) {
          const solveRow = el('div');
          solveRow.className = 'card-solve-row';
          solveRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:7px;padding-top:7px;border-top:1px dashed var(--border);gap:8px;';

          const sBtn = el('button');
          sBtn.className = 'rescan-btn';
          sBtn.style.cssText = 'color:var(--amber);border-color:rgba(217,119,66,0.42);padding:5px 12px;font-size:11px;font-weight:600;display:flex;align-items:center;gap:6px;cursor:pointer;';
          setIconLabel(sBtn, 'sparkles', 'Solve with AI', 11);

          const sErr = el('span');
          sErr.style.cssText = 'font-size:10px;font-family:var(--mono);color:var(--red);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';

          sBtn.addEventListener
            (
              'click', async (e) => {
                e.stopPropagation();
                sBtn.disabled = true;
                sBtn.textContent = 'Thinking...';
                sErr.textContent = '';
                await solveSingleSlide(s);
                sBtn.disabled = false;
                setIconLabel(sBtn, 'sparkles', 'Solve with AI', 11);
                if (s.answerText) solveRow.remove();
                else if (lastSolverError) sErr.textContent = lastSolverError;
              }
            );

          solveRow.appendChild(sBtn);
          solveRow.appendChild(sErr);
          openWrap.appendChild(solveRow);
        }

        bd.appendChild(openWrap);
      }
      else {
        if (s.countdown || s.scoring) {
          const meta = el('div', 'meta');
          if (s.countdown) {
            const p = el('span', 'mpill t');
            p.textContent = s.countdown + 's timer';
            meta.appendChild(p);
          }
          if (s.scoring) {
            const p = el('span', 'mpill s');
            p.textContent = s.scoring.replace(/_/g, ' ');
            meta.appendChild(p);
          }
          bd.appendChild(meta);
        }

        s.choices.forEach
          (
            (ch, ci) => {
              const isThisCorrect = correctList.includes(ci);
              const row = el('div', 'choice' + (isThisCorrect ? ' ai-correct' : ''));
              row.dataset.ci = ci;
              const ltr = el('span', 'cltr');
              ltr.textContent = String.fromCharCode(65 + ci);
              const ctxt = el('span', 'ctxt');
              ctxt.textContent = ch.text || ch;

              const badgeWrap = el('div', 'choice-badges');
              const badge = el('span', 'ai-badge');
              badge.textContent = 'CORRECT ANSWER';
              const autoBadge = el('span', 'auto-badge');
              autoBadge.textContent = 'AUTO-SELECTED';
              const spin = el('div', 'ai-spin');

              badgeWrap.appendChild(autoBadge);
              badgeWrap.appendChild(badge);
              badgeWrap.appendChild(spin);

              row.appendChild(ltr);
              row.appendChild(ctxt);
              row.appendChild(badgeWrap);

              if (s.hasAutoSelected && isThisCorrect) row.classList.add('auto-selected');

              bd.appendChild(row);
            }
          );

        if (!hasAnswer) {
          const solveRow = el('div');
          solveRow.className = 'card-solve-row';
          solveRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:7px;padding-top:7px;border-top:1px dashed var(--border);gap:8px;';

          const sBtn = el('button');
          sBtn.className = 'rescan-btn';
          sBtn.style.cssText = 'color:var(--amber);border-color:rgba(217,119,66,0.42);padding:5px 12px;font-size:11px;font-weight:600;display:flex;align-items:center;gap:6px;cursor:pointer;';
          setIconLabel(sBtn, 'sparkles', 'Solve with AI', 11);

          const sErr = el('span');
          sErr.style.cssText = 'font-size:10px;font-family:var(--mono);color:var(--red);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';

          sBtn.addEventListener
            (
              'click', async (e) => {
                e.stopPropagation();
                sBtn.disabled = true;
                sBtn.textContent = 'Thinking...';
                sErr.textContent = '';
                await solveSingleSlide(s);
                sBtn.disabled = false;
                setIconLabel(sBtn, 'sparkles', 'Solve with AI', 11);
                if (s.correctIndex != null) solveRow.remove();
                else if (lastSolverError) sErr.textContent = lastSolverError;
              }
            );

          solveRow.appendChild(sBtn);
          solveRow.appendChild(sErr);
          bd.appendChild(solveRow);
        }
      }

      if (s.verificationReason) renderVerifyReasonBox(bd, s);

      hd.addEventListener('click', () => card.classList.toggle('open'));
      card.appendChild(hd); card.appendChild(bd);
      return card;
    }

    function render(slides) {
      if (!slides.length) { showEmpty(); return; }
      scroll.innerHTML = '';
      const frag = document.createDocumentFragment();
      slides.forEach(s => frag.appendChild(buildCard(s)));
      scroll.appendChild(frag);
      updateActiveSlideUI();
    }

    function applyFilter(f) {
      curFilter = f;
      const out =
        f === 'quiz' ? allSlides.filter(s => !isOpenEndedSlide(s) && (s.slideType === 'quiz-choice' || s.slideType === 'checkbox' || s.isMultiSelect)) :
          f === 'open' ? allSlides.filter(s => isOpenEndedSlide(s)) :
            f === 'mc' ? allSlides.filter(s => s.slideType === 'multiple-choice') :
              f === 'info' ? allSlides.filter(s => s.isInfo) :
                allSlides;
      render(out);
      updateAiBar();
    }

    filters.querySelectorAll('.fbtn').forEach
      (
        btn => {
          btn.addEventListener
            (
              'click', () => {
                filters.querySelectorAll('.fbtn').forEach(b => b.classList.remove('on'));
                btn.classList.add('on');
                applyFilter(btn.dataset.f);
              }
            );
        }
      );

    /* Update all visual cards in MentiChecker panel when an answer is found */
    function renderVerifyReasonBox(bd, slide) {
      if (!bd || !slide?.verificationReason) return;
      const isOk = slide.verified !== false;
      let rBox = bd.querySelector('.verify-reason-box');
      if (!rBox) {
        rBox = el('div', 'verify-reason-box');
        bd.appendChild(rBox);
      }
      rBox.style.cssText = `display:flex;align-items:flex-start;gap:8px;margin-top:4px;font-size:11px;color:var(--white);background:${isOk ? 'rgba(62,207,142,0.08)' : 'rgba(217,119,66,0.1)'};border:1px solid ${isOk ? 'rgba(62,207,142,0.32)' : 'rgba(217,119,66,0.38)'};border-left:3px solid ${isOk ? 'var(--mint)' : 'var(--amber)'};border-radius:6px;padding:8px 10px;line-height:1.48;`;
      rBox.innerHTML = `<span style="color:${isOk ? 'var(--mint)' : 'var(--amber)'};display:inline-flex;margin-top:2px;flex-shrink:0;">${svgIcon(isOk ? 'shieldCheck' : 'alertTriangle', 14)}</span>`;
      const textWrap = document.createElement('div');
      textWrap.style.cssText = 'display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;';
      const lbl = document.createElement('span');
      lbl.style.cssText = `font-family:var(--mono);font-size:8.5px;font-weight:700;letter-spacing:0.6px;color:${isOk ? 'var(--mint)' : 'var(--amber)'};text-transform:uppercase;`;
      lbl.textContent = 'EXPLANATION';
      const rSpan = document.createElement('span');
      rSpan.style.cssText = 'color:var(--white);word-break:break-word;';
      rSpan.textContent = slide.verificationReason;
      textWrap.appendChild(lbl);
      textWrap.appendChild(rSpan);
      rBox.appendChild(textWrap);
    }

    function updateCardVerificationUI(card, slide) {
      if (!card || !slide) return;
      const verPill = card.querySelector('.card-verify-pill');
      if (verPill && slide.verificationBadge) {
        verPill.textContent = slide.verificationBadge;
        const ok = slide.verified !== false;
        verPill.style.display = 'inline-block';
        verPill.style.color = ok ? 'var(--mint)' : 'var(--amber)';
        verPill.style.background = ok ? 'rgba(62,207,142,0.12)' : 'rgba(217,119,66,0.14)';
        verPill.style.border = ok ? '1px solid rgba(62,207,142,0.38)' : '1px solid rgba(217,119,66,0.42)';
      }
      if (slide.verificationReason) {
        const bd = card.querySelector('.card-bd');
        if (bd) renderVerifyReasonBox(bd, slide);
      }
    }

    function markCardAsSolved(slideIdx, correctCi) {
      const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
      if (card) {
        card.classList.add('has-answer');
        card.classList.add('open');

        const indices = Array.isArray(correctCi) ? correctCi : [correctCi];
        const letterList = indices.map(i => String.fromCharCode(65 + i)).join(', ');

        const ansPill = card.querySelector('.card-answer-pill');
        if (ansPill) {
          ansPill.textContent = 'ANSWER: ' + letterList;
          ansPill.style.display = 'inline-block';
        }

        const rows = card.querySelectorAll('.choice');
        rows.forEach
          (
            (r, ci) => {
              if (indices.includes(ci)) r.classList.add('ai-correct');
              else r.classList.remove('ai-correct');
            }
          );

        updateCardVerificationUI(card, allSlides[slideIdx]);

        const solvePill = card.querySelector('.card-solving-pill');
        if (solvePill) solvePill.style.display = 'none';

        const solveRow = card.querySelector('.card-solve-row');
        if (solveRow) solveRow.remove();
      }
    }

    function markOpenCardAsSolved(slideIdx, answerText) {
      const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
      if (card) {
        card.classList.add('has-answer');
        card.classList.add('open');

        const ansPill = card.querySelector('.card-answer-pill');
        if (ansPill) {
          ansPill.textContent = answerText.length > 26 ? 'ANSWER READY' : answerText;
          ansPill.style.display = 'inline-block';
        }

        const openBox = card.querySelector('.open-answer-box');
        if (openBox) {
          openBox.classList.add('ai-correct');
          openBox.style.border = '1.5px solid #3ECF8E';
          openBox.style.background = 'rgba(62,207,142,0.12)';
          openBox.style.boxShadow = '0 0 10px rgba(62,207,142,0.18)';
          openBox.dataset.copyVal = answerText;

          const textEl = openBox.querySelector('.open-answer-text');
          if (textEl) textEl.textContent = answerText;

          const badge = openBox.querySelector('.ai-badge');
          if (badge) {
            badge.style.display = 'inline-block';
            badge.textContent = 'ANSWER';
          }

          const copyBtn = openBox.querySelector('.open-copy-btn');
          if (copyBtn) copyBtn.style.display = 'inline-flex';

          const spin = openBox.querySelector('.ai-spin');
          if (spin) spin.style.display = 'none';
        }

        updateCardVerificationUI(card, allSlides[slideIdx]);

        const solvePill = card.querySelector('.card-solving-pill');
        if (solvePill) solvePill.style.display = 'none';

        const solveRow = card.querySelector('.card-solve-row');
        if (solveRow) solveRow.remove();
      }
    }

    /* -- DATA EXTRACTION -- */
    function extractSlideDeck() {
      for (const sc of document.querySelectorAll('script')) {
        const txt = sc.textContent || '';
        if (!txt.includes('slideDeck')) continue;
        const re = /self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g;
        let m, combined = '';
        while ((m = re.exec(txt)) !== null) { try { combined += JSON.parse('"' + m[1] + '"'); } catch { combined += m[1]; } }
        const start = combined.indexOf('{"slideDeck":');
        if (start === -1) continue;
        let depth = 0, inStr = false, esc = false, end = -1;
        for (let i = start; i < combined.length; i++) {
          const c = combined[i];
          if (esc) { esc = false; continue; }
          if (c === '\\') { esc = true; continue; }
          if (c === '"') { inStr = !inStr; continue; }
          if (!inStr) { if (c === '{') depth++; else if (c === '}' && --depth === 0) { end = i + 1; break; } }
        }
        if (end === -1) continue;
        try { return JSON.parse(combined.slice(start, end)); } catch { }
      }
      return null;
    }

    function parseSlides(raw) {
      function extractText(n) {
        if (!n) return [];
        if (typeof n === 'string') return [n];
        if (Array.isArray(n)) return n.flatMap(extractText);
        if (n.type === 'text' && n.text) return [n.text];
        return Object.values(n).flatMap(extractText);
      }
      function getChoiceText(c) {
        if (!c) return '';
        if (typeof c === 'string') return c.trim();
        if (typeof c === 'number') return String(c);
        return String(c.title || c.text || c.label || c.content || c.body || c.answer || c.value || c.name || '').trim();
      }

      const SKIP = ['Open-ended', 'Word cloud'];
      const result = [];
      for (const slide of (raw?.slideDeck?.slides ?? [])) {
        const type = slide?.staticContent?.type ?? 'unknown';
        const title = slide?.title ?? '';
        const items = (slide?.interactiveContents?.length) ? slide.interactiveContents : [slide];
        for (const item of items) {
          const rawChoices = item?.choices || item?.options || slide?.choices || slide?.options || slide?.staticContent?.choices || [];
          const parsedChoices = rawChoices.map
            (
              (c, idx) =>
              (
                {
                  text: getChoiceText(c),
                  isCorrect: (typeof c === 'object') ? (c?.isCorrect ?? c?.correct ?? c?.is_correct ?? null) : null,
                  id: (typeof c === 'object' && (c?.interactiveContentChoiceId || c?.id)) ? (c.interactiveContentChoiceId || c.id) : String(idx)
                }
              )
            ).filter(c => c.text);

          const isOpenMentimeter = /open-ended|type-answer|short-answer/i.test(type) ||
            /open-ended|type-answer|short-answer/i.test(item?.type || '') ||
            (parsedChoices.length === 1 && /^Open-ended/i.test(parsedChoices[0].text));
          if (isOpenMentimeter) {
            const qTextOpen = String(
              item?.title || title || slide?.staticContent?.heading || slide?.staticContent?.subheading || item?.question || item?.label || ''
            ).trim();
            if (qTextOpen) {
              result.push({
                slideType: 'free-text',
                type: 'free-text',
                isOpenQuestion: true,
                isLongAnswer: /open-ended/i.test(type || item?.type || ''),
                isMultiSelect: false,
                question: qTextOpen,
                choices: [],
                countdown: item?.countdown ?? null,
                scoring: item?.scoring ?? null,
                correctIndex: null,
                correctIndices: [],
                correctLetters: [],
                correctText: null,
                answerText: null,
                hasAutoSelected: false,
                slideTimerFired: false,
                onSlideTimer: null,
                solvingAI: false
              });
            }
            continue;
          }
          if (!parsedChoices.length) continue;
          if (parsedChoices.length === 1 && SKIP.some(s => parsedChoices[0].text.startsWith(s))) continue;

          const knownCorrectIdx = parsedChoices.findIndex(c => c.isCorrect === true);
          const qText = String
            (
              item.title ||
              title ||
              slide?.staticContent?.heading ||
              slide?.staticContent?.subheading ||
              item?.question ||
              item?.label ||
              ''
            ).trim();

          // Check native platform metadata if provided (no hardcoded answers)
          let resolvedIdx = knownCorrectIdx !== -1 ? knownCorrectIdx : null;
          let resolvedIndices = knownCorrectIdx !== -1 ? [knownCorrectIdx] : [];
          let resolvedLetters = knownCorrectIdx !== -1
            ? [String.fromCharCode(65 + knownCorrectIdx)]
            : [];

          result.push
            (
              {
                slideType: type,
                isMultiSelect: false,
                question: qText,
                choices: parsedChoices,
                countdown: item.countdown ?? null,
                scoring: item.scoring ?? null,
                correctIndex: resolvedIdx,
                correctIndices: resolvedIndices,
                correctLetters: resolvedLetters,
                correctText: resolvedIdx != null ? (parsedChoices[resolvedIdx]?.text || null) : null,
                hasAutoSelected: false,
                slideTimerFired: false,
                onSlideTimer: null,
                solvingAI: false
              }
            );
        }
        if (!items.length && ['heading', 'free-text', 'list'].includes(type)) {
          const sc = slide.staticContent ?? {}, parts = [];
          if (sc.heading) parts.push(sc.heading);
          if (sc.subheading) parts.push(sc.subheading);
          (sc.list?.items ?? []).forEach(it => parts.push('- ' + (it.content ?? '')));
          if (sc.styledColumns) parts.push(...extractText(sc.styledColumns).filter(t => t.trim()).slice(0, 5));
          if (parts.length) result.push({ slideType: type, isInfo: true, title, content: parts.join('\n') });
        }
      }
      return result;
    }

    /* -- GOOGLE FORMS SCANNER (SUPPORTS BOTH VIEWFORM AND EDIT MODES + DROPDOWNS) -- */
    function scanGoogleForms() {
      const isGForms = window.location.hostname.includes('docs.google.com') && window.location.pathname.includes('/forms');
      const hasGFormsDom = document.querySelector('[data-item-id], .freebirdFormeditorViewFormEditor, .freebirdFormviewerViewFormCard, .geS5n, .Qr7Oae, .c2YQe');
      if (!isGForms && !hasGFormsDom) return [];

      const detected = [];
      const seenQuestions = new Set();

      function getCleanText(node) {
        if (!node) return '';
        if (node.value !== undefined && typeof node.value === 'string' && node.value.trim()) {
          return node.value.trim();
        }
        return (node.innerText || node.textContent || '').trim();
      }

      function cleanQuestionTitle(raw) {
        if (!raw) return '';
        return raw
          .replace(/\s*\*\s*$/, '')
          .replace(/\s*\(\s*\d+\s*(?:балл[а-я]*|points?|pts?)\s*\)\s*$/i, '')
          .replace(/\s*\d+\s*(?:балл[а-я]*|points?|pts?)\s*$/i, '')
          .trim();
      }

      // --- 1. Respondent View (/viewform, /formResponse) ---
      const viewformCards = Array.from(document.querySelectorAll('[role="listitem"], .geS5n, .Qr7Oae, .freebirdFormviewerViewNumberedItemContainer'))
        .filter(el => !host.contains(el) && !el.closest('header, nav, [class*="companion"], [class*="gemini"], [class*="side-panel"], [role="banner"]'));

      for (const card of viewformCards) {
        const titleEl = card.querySelector('[role="heading"], .M7eMe, .freebirdFormviewerViewItemsItemItemTitle');
        const qText = cleanQuestionTitle(getCleanText(titleEl));
        if (!qText || qText.length < 3 || seenQuestions.has(qText.toLowerCase())) continue;

        // Collect option rows first (prefer full clickable row container for highlight, inner role for click)
        const rawToggles = Array.from(card.querySelectorAll('.docssharedWizToggleLabeledContainer, [role="radio"], [role="checkbox"], label'))
          .filter(c => !host.contains(c) && !isNonChoiceElement(c));

        // Keep outer row containers and discard inner elements already contained inside a captured row
        const rowCandidates = rawToggles.filter(c => !rawToggles.some(other => other !== c && other.contains(c)));

        const choices = [];
        for (const cel of rowCandidates) {
          const innerToggle = cel.matches('[role="radio"], [role="checkbox"]')
            ? cel
            : cel.querySelector('[role="radio"], [role="checkbox"], input[type="radio"], input[type="checkbox"]');
          const textEl = cel.querySelector('.M7eMe, .aDTYNe, span[dir="auto"], span') || cel;
          let raw = (innerToggle?.getAttribute('data-value')) ||
            cel.getAttribute('data-value') ||
            getCleanText(textEl) ||
            (innerToggle?.getAttribute('aria-label')) ||
            cel.getAttribute('aria-label') || '';
          raw = raw.replace(/\r?\n/g, ' ').trim();
          const lower = raw.toLowerCase();
          if (!raw || lower.includes('добавить вариант') || lower.includes('add option') || lower.includes('добавить "другое"') || lower.includes('add "other"')) continue;
          if (!choices.some(c => c.text.toLowerCase() === lower)) {
            choices.push({ id: 'c' + choices.length, text: raw, el: cel, clickEl: innerToggle || cel });
          }
        }

        const isCheckbox = card.querySelector('[role="checkbox"], input[type="checkbox"], [class*="checkbox" i]') !== null ||
          /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(qText);

        if (choices.length >= 2) {
          seenQuestions.add(qText.toLowerCase());
          detected.push({
            id: 'gform-view-' + (detected.length + 1),
            platform: 'google-forms',
            question: qText,
            choices,
            type: isCheckbox ? 'checkbox' : 'quiz-choice',
            slideType: isCheckbox ? 'checkbox' : 'quiz-choice',
            isMultiSelect: isCheckbox,
            isOpenQuestion: false,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          });
          continue;
        }

        // Dropdown [role="listbox"] inside Google Forms card
        const listbox = card.querySelector('[role="listbox"]');
        if (listbox && !host.contains(listbox)) {
          const dropOptions = Array.from(listbox.querySelectorAll('[role="option"][data-value]'))
            .map(opt => ({
              val: (opt.getAttribute('data-value') || '').trim(),
              txt: getCleanText(opt).replace(/\r?\n/g, ' ').trim(),
              el: opt
            }))
            .filter(o => o.val && o.txt && !/^(choose|выбрать|select)$/i.test(o.txt));
          if (dropOptions.length >= 2) {
            seenQuestions.add(qText.toLowerCase());
            const ddChoices = dropOptions.map((o, idx) => ({ id: 'dd' + idx, text: o.txt, el: listbox }));
            detected.push({
              id: 'gform-dd-' + (detected.length + 1),
              platform: 'google-forms',
              question: qText,
              choices: ddChoices,
              type: 'quiz-choice',
              slideType: 'quiz-choice',
              isDropdown: true,
              listboxEl: listbox,
              isMultiSelect: false,
              isOpenQuestion: false,
              isInfo: false,
              correctIndex: null,
              correctIndices: [],
              correctLetters: [],
              correctText: null,
              solvingAI: false
            });
            continue;
          }
        }

        // Open question text field (Short answer, Number, Email, or Paragraph)
        const openInput = card.querySelector('input[type="text"], input[type="number"], input[type="email"], textarea, input.whsOnd, textarea.KHxj8b, [contenteditable="true"][role="textbox"]');
        if (openInput && !host.contains(openInput) && !isNonChoiceElement(openInput)) {
          const isLongAnswer = Boolean(
            openInput.tagName === 'TEXTAREA' ||
            openInput.matches?.('textarea.KHxj8b') ||
            openInput.isContentEditable ||
            openInput.getAttribute?.('contenteditable') === 'true'
          );
          seenQuestions.add(qText.toLowerCase());
          detected.push({
            id: 'gform-open-' + (detected.length + 1),
            platform: 'google-forms',
            question: qText,
            choices: [],
            type: 'free-text',
            slideType: 'free-text',
            isOpenQuestion: true,
            isLongAnswer,
            inputEl: openInput,
            isInfo: false,
            correctIndex: null,
            correctText: null,
            answerText: null,
            solvingAI: false
          });
        }
      }

      if (detected.length > 0) return detected;

      // --- 2. Creator / Editor View (/edit) ---
      const editorCards = Array.from(document.querySelectorAll('[data-item-id], .c2YQe, [class*="c2YQe"], [class*="QuestionCard"], .freebirdFormeditorViewQuestionCardView, [role="listitem"]'))
        .filter(el => !host.contains(el) && !el.closest('header, nav, [class*="companion"], [class*="gemini"], [class*="side-panel"], [role="banner"], [class*="gb_"]'));

      // Filter out containers that contain other question cards
      const dedupedCards = editorCards.filter(c => !editorCards.some(other => other !== c && c.contains(other)));

      for (const card of dedupedCards) {
        // Question title: check textarea/input, contenteditable, heading, or preview title
        const titleInput = card.querySelector('textarea[aria-label*="Question" i], input[aria-label*="Question" i], textarea[aria-label*="Вопрос" i], input[aria-label*="Вопрос" i], textarea.exportTextarea, input.exportInput');
        const titleHeading = card.querySelector('[role="heading"], .M7eMe, [class*="QuestionTitle"], [class*="wh7Dnd"], [class*="Title"], [class*="header"]');
        const contentEditable = card.querySelector('div[contenteditable="true"]');

        let qText = getCleanText(titleInput) || getCleanText(titleHeading) || (contentEditable ? contentEditable.innerText.trim() : '');
        if (!qText) {
          const firstText = card.querySelector('p, div[dir="auto"], span[dir="auto"]');
          if (firstText) qText = getCleanText(firstText);
        }
        qText = cleanQuestionTitle(qText);

        if (!qText || qText.length < 3) continue;

        // Skip the form main header card if it has description and no options
        if (card.querySelector('.freebirdFormeditorViewHeaderDescription, [aria-label*="Form description" i], [aria-label*="Описание формы" i]')) {
          const hasAnyOptions = card.querySelector('input[aria-label*="Option" i], input[aria-label*="Вариант" i], [role="radio"]');
          if (!hasAnyOptions) continue;
        }

        if (seenQuestions.has(qText.toLowerCase())) continue;

        // Choices: check option inputs first, then option rows / radio items
        const optionInputs = Array.from(card.querySelectorAll('input[aria-label*="Option" i], input[aria-label*="Option value" i], input[aria-label*="Вариант" i], input[aria-label*="Значение варианта" i], input.exportInput'))
          .filter(inp => inp !== titleInput && !host.contains(inp));

        const choices = [];
        for (const inp of optionInputs) {
          let raw = (inp.value || inp.getAttribute('value') || '').trim();
          const lower = raw.toLowerCase();
          if (!raw || lower.includes('добавить вариант') || lower.includes('add option') || lower.includes('добавить "другое"') || lower.includes('add "other"')) continue;
          if (!choices.some(c => c.text.toLowerCase() === lower)) {
            const targetEl = inp.closest('[class*="OptionRow"], [class*="optionRow"], .freebirdFormeditorViewItemOptionRow, .docssharedWizToggleLabeledContainer, [role="radio"]') || inp;
            choices.push({ id: 'c' + choices.length, text: raw, el: targetEl });
          }
        }

        if (choices.length < 2) {
          const optionRows = Array.from(card.querySelectorAll('[class*="OptionRow"], [class*="optionRow"], .freebirdFormeditorViewItemOptionRow, [role="radio"], [role="checkbox"], .docssharedWizToggleLabeledContainer, label'))
            .filter(r => !host.contains(r) && !isNonChoiceElement(r));

          for (const row of optionRows) {
            const valEl = row.querySelector('input[type="text"]') || row.querySelector('.M7eMe, span, label') || row;
            let raw = getCleanText(valEl).replace(/\r?\n/g, ' ').trim();
            const lower = raw.toLowerCase();
            if (!raw || lower.includes('добавить вариант') || lower.includes('add option') || lower.includes('добавить "другое"') || lower.includes('add "other"')) continue;
            if (!choices.some(c => c.text.toLowerCase() === lower)) {
              choices.push({ id: 'c' + choices.length, text: raw, el: row });
            }
          }
        }

        if (choices.length < 2) {
          const textBlocks = Array.from(card.querySelectorAll('div[dir="auto"], span[dir="auto"], .freebirdFormeditorViewQuestionCardPreviewOption'))
            .filter(b => !host.contains(b) && b !== titleHeading && !titleHeading?.contains(b));

          for (const b of textBlocks) {
            let raw = getCleanText(b);
            const lower = raw.toLowerCase();
            if (!raw || lower === qText.toLowerCase() || lower.includes('добавить вариант') || lower.includes('add option')) continue;
            if (raw.length < 100 && !choices.some(c => c.text.toLowerCase() === lower)) {
              choices.push({ id: 'c' + choices.length, text: raw, el: b });
            }
          }
        }

        const isCheckbox = card.querySelector('[role="checkbox"], input[type="checkbox"], [class*="checkbox" i], [aria-label*="checkbox" i], [aria-label*="флажок" i]') !== null ||
          /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(qText);

        if (choices.length >= 2) {
          seenQuestions.add(qText.toLowerCase());
          detected.push({
            id: 'gform-edit-' + (detected.length + 1),
            platform: 'google-forms',
            question: qText,
            choices,
            type: isCheckbox ? 'checkbox' : 'quiz-choice',
            slideType: isCheckbox ? 'checkbox' : 'quiz-choice',
            isMultiSelect: isCheckbox,
            isOpenQuestion: false,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          });
        } else {
          const isShortAnswer = card.querySelector('[aria-label*="Short answer" i], [aria-label*="Краткий ответ" i], [class*="shortAnswer"], [class*="paragraph"]') ||
            card.textContent.includes('Краткий ответ') || card.textContent.includes('Short answer') ||
            card.textContent.includes('Текст ответа') || card.textContent.includes('paragraph');
          if (isShortAnswer) {
            const openInput = card.querySelector('input[type="text"], textarea') || card;
            const isLongAnswer = Boolean(
              openInput.tagName === 'TEXTAREA' ||
              card.querySelector('[class*="paragraph"]') ||
              /paragraph|абзац|длинный|развернут/i.test(card.textContent || '')
            );
            seenQuestions.add(qText.toLowerCase());
            detected.push({
              id: 'gform-open-edit-' + (detected.length + 1),
              platform: 'google-forms',
              question: qText,
              choices: [],
              type: 'free-text',
              slideType: 'free-text',
              isOpenQuestion: true,
              isLongAnswer,
              inputEl: openInput,
              isInfo: false,
              correctIndex: null,
              correctText: null,
              answerText: null,
              solvingAI: false
            });
          }
        }
      }

      return detected;
    }

    /* -- KAHOOT SCANNER -- */
    function scanKahoot() {
      const hostName = window.location.hostname.toLowerCase();
      const hasKahootDom = document.querySelector(
        '[data-functional-selector^="answer-"], [data-functional-selector^="multi-select-quiz-answer-"], ' +
        '[data-functional-selector^="true-false-answer-"], [data-functional-selector="text-answer-input"]'
      );
      if (!hostName.includes('kahoot.') && !hasKahootDom) return [];

      const titleEl = document.querySelector(
        '[data-functional-selector="block-title"], [data-functional-selector="question-title"], ' +
        '[data-functional-selector="quiz-question-title"], h1[data-functional-selector], [class*="question-title"]'
      );
      const qText = (titleEl && !host.contains(titleEl)) ? (titleEl.innerText || titleEl.textContent || '').trim() : '';

      // Type-answer open question
      const typeInput = document.querySelector('input[data-functional-selector="text-answer-input"], input[data-functional-selector="open-ended-input"]');
      if (typeInput && !host.contains(typeInput) && isElementVisuallyVisible(typeInput)) {
        const q = qText || getPageQuestionHeading() || 'Enter the correct answer';
        return [{
          id: 'kahoot-open-' + q.slice(0, 24),
          platform: 'kahoot',
          question: q,
          choices: [],
          type: 'free-text',
          slideType: 'free-text',
          isOpenQuestion: true,
          isSingleQuestionLive: true,
          inputEl: typeInput,
          submitSelector: '[data-functional-selector="text-answer-submit-button"], button[type="submit"]',
          isInfo: false,
          correctIndex: null,
          correctText: null,
          answerText: null,
          solvingAI: false
        }];
      }

      // Strictly match outer answer buttons (no duplicate child spans!)
      const rawAns = Array.from(document.querySelectorAll(
        'button[data-functional-selector^="answer-"], button[data-functional-selector^="multi-select-quiz-answer-"], ' +
        'button[data-functional-selector^="true-false-answer-"], [data-functional-selector^="answer-"]'
      )).filter(el => !host.contains(el) && isElementVisuallyVisible(el));

      const answerBtns = rawAns.filter(el => !rawAns.some(other => other !== el && other.contains(el)));
      if (answerBtns.length < 2) return [];

      const texts = answerBtns.map(el => (el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim());
      const nonEmptyTexts = texts.filter(t => t.length > 0 && !/^(answer|choice|option)\s*\d*$/i.test(t));

      // Detect Kahoot hidden-text mode (host only displays question/answers on projector)
      if (!qText && nonEmptyTexts.length === 0) {
        return [{
          slideType: 'info',
          isInfo: true,
          title: 'Kahoot Screen Mode',
          content: 'Host disabled "Show questions & answers on player devices". Question text is only on the projector screen, so AI cannot read it from this tab.'
        }];
      }

      const isMultiSelect = Boolean(
        document.querySelector('[data-functional-selector="multi-select-submit-button"], [data-functional-selector^="multi-select-quiz-answer-"]')
      );
      const finalQ = qText || 'Select the correct answer';
      const choices = answerBtns.map((el, i) => ({
        id: 'k' + i,
        text: texts[i] || ('Option ' + String.fromCharCode(65 + i)),
        el
      }));

      return [{
        id: 'kahoot-' + finalQ.slice(0, 24),
        platform: 'kahoot',
        question: finalQ,
        choices,
        type: isMultiSelect ? 'checkbox' : 'quiz-choice',
        slideType: isMultiSelect ? 'checkbox' : 'quiz-choice',
        isMultiSelect,
        isSingleQuestionLive: true,
        isButtonOnly: !isMultiSelect,
        submitSelector: isMultiSelect ? '[data-functional-selector="multi-select-submit-button"]' : null,
        isInfo: false,
        correctIndex: null,
        correctIndices: [],
        correctLetters: [],
        correctText: null,
        solvingAI: false
      }];
    }

    /* -- QUIZIZZ / WAYGROUND SCANNER -- */
    function scanQuizizz() {
      const hostName = window.location.hostname.toLowerCase();
      const hasQz = document.querySelector('.question-text-color, [data-testid="question-container-text"], [data-testid="question-container"], [data-testid^="option-"]');
      if (!hostName.includes('quizizz.') && !hostName.includes('wayground.') && !hasQz) return [];

      const qEl = document.querySelector('.question-text-color, [data-testid="question-container-text"], .question-media-text, [data-testid="question-container"], .question-text');
      const qText = (qEl && !host.contains(qEl)) ? (qEl.innerText || qEl.textContent || '').trim() : '';

      // Open-ended / fill-in-the-blank
      const openEl = document.querySelector('textarea[data-testid="open-ended-textarea"], input.typed-option-input, .typing-input input, [data-testid="typed-answer-input"]');
      if (openEl && !host.contains(openEl) && isElementVisuallyVisible(openEl) && qText) {
        return [{
          id: 'quizizz-open-' + qText.slice(0, 24),
          platform: 'quizizz',
          question: qText,
          choices: [],
          type: 'free-text',
          slideType: 'free-text',
          isOpenQuestion: true,
          isSingleQuestionLive: true,
          inputEl: openEl,
          submitSelector: '[data-testid="submit-button"], button[data-cy="submit-button"]',
          isInfo: false,
          correctIndex: null,
          correctText: null,
          answerText: null,
          solvingAI: false
        }];
      }

      const rawOpts = Array.from(document.querySelectorAll('button.option, .option-container, [data-testid^="option-"], .options-container [role="button"], .option'))
        .filter(el => !host.contains(el) && isElementVisuallyVisible(el));
      const optEls = rawOpts.filter(el => !rawOpts.some(other => other !== el && other.contains(el)));
      if (optEls.length < 2) return [];

      const submitBtn = document.querySelector('[data-testid="submit-button"], button[data-cy="submit-button"]');
      const isMulti = Boolean(
        submitBtn ||
        document.querySelector('.options-container [role="checkbox"], [data-testid*="checkbox"]') ||
        /(?:select all|choose all|multiple|выберите все|несколько)/i.test(qText)
      );

      const choices = optEls.map((el, i) => ({
        id: 'qz' + i,
        text: (el.innerText || el.textContent || ('Option ' + String.fromCharCode(65 + i))).replace(/\r?\n/g, ' ').trim(),
        el
      }));
      const finalQ = qText || 'Current Question';

      return [{
        id: 'quizizz-' + finalQ.slice(0, 24),
        platform: 'quizizz',
        question: finalQ,
        choices,
        type: isMulti ? 'checkbox' : 'quiz-choice',
        slideType: isMulti ? 'checkbox' : 'quiz-choice',
        isMultiSelect: isMulti,
        isSingleQuestionLive: true,
        isButtonOnly: !isMulti,
        submitSelector: isMulti ? '[data-testid="submit-button"], button[data-cy="submit-button"]' : null,
        isInfo: false,
        correctIndex: null,
        correctIndices: [],
        correctLetters: [],
        correctText: null,
        solvingAI: false
      }];
    }

    /* -- MICROSOFT FORMS SCANNER -- */
    function scanMicrosoftForms() {
      const qItems = Array.from(document.querySelectorAll('[data-automation-id="questionItem"]')).filter(el => !host.contains(el));
      if (!qItems.length) return [];

      const detected = [];
      for (const item of qItems) {
        const titleEl = item.querySelector('[data-automation-id="questionTitle"], .text-format-content');
        const qText = (titleEl?.innerText || titleEl?.textContent || '').replace(/\s*\*\s*$/, '').trim();
        if (!qText) continue;

        const choiceEls = Array.from(item.querySelectorAll('[data-automation-id="choiceItem"], [role="radio"], [role="checkbox"]'))
          .filter(el => !host.contains(el));
        const dedupRows = choiceEls.filter(el => !choiceEls.some(other => other !== el && other.contains(el)));

        if (dedupRows.length >= 2) {
          const isCheckbox = item.querySelector('[role="checkbox"], input[type="checkbox"]') !== null;
          const choices = dedupRows.map((cel, i) => ({
            id: 'ms' + i,
            text: (cel.innerText || cel.textContent || ('Option ' + String.fromCharCode(65 + i))).replace(/\r?\n/g, ' ').trim(),
            el: cel,
            clickEl: cel.querySelector('input[type="radio"], input[type="checkbox"], [role="radio"], [role="checkbox"]') || cel
          })).filter(c => c.text);
          if (choices.length >= 2) {
            detected.push({
              id: 'msform-' + (detected.length + 1),
              platform: 'ms-forms',
              question: qText,
              choices,
              type: isCheckbox ? 'checkbox' : 'quiz-choice',
              slideType: isCheckbox ? 'checkbox' : 'quiz-choice',
              isMultiSelect: isCheckbox,
              isOpenQuestion: false,
              isInfo: false,
              correctIndex: null,
              correctIndices: [],
              correctLetters: [],
              correctText: null,
              solvingAI: false
            });
            continue;
          }
        }

        const openInput = item.querySelector('[data-automation-id="textInput"] input, [data-automation-id="textInput"] textarea, input[type="text"], textarea');
        if (openInput && !host.contains(openInput)) {
          const isLongAnswer = Boolean(openInput.tagName === 'TEXTAREA');
          detected.push({
            id: 'msform-open-' + (detected.length + 1),
            platform: 'ms-forms',
            question: qText,
            choices: [],
            type: 'free-text',
            slideType: 'free-text',
            isOpenQuestion: true,
            isLongAnswer,
            inputEl: openInput,
            isInfo: false,
            correctIndex: null,
            correctText: null,
            answerText: null,
            solvingAI: false
          });
        }
      }

      return detected;
    }

    /* -- LMS PLATFORMS (CANVAS, MOODLE, BLACKBOARD, SCHOOLOGY) -- */
    function scanLMSQuizzes() {
      const detected = [];
      let qIdx = 1;

      // Canvas / Blackboard / Generic LMS
      const canvasQuestions = Array.from(document.querySelectorAll('.question_holder, .quiz_sortable .question, .form-question, .takeQuestionDiv'))
        .filter(el => !host.contains(el));
      if (canvasQuestions.length > 0) {
        for (const cq of canvasQuestions) {
          const qText = (cq.querySelector('.question_text, .text, .vtbegenerated')?.innerText || '').trim();
          const ansEls = Array.from(cq.querySelectorAll('.answer, .answer_label, label.answer, .possible_answer, [role="radio"], [role="checkbox"]'))
            .filter(el => !host.contains(el));
          const dedupAns = ansEls.filter(el => !ansEls.some(other => other !== el && other.contains(el)));
          const isCheckbox = cq.querySelector('input[type="checkbox"], [role="checkbox"]') !== null ||
            /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(qText);
          if (qText && dedupAns.length >= 2) {
            const choices = dedupAns.map((el, i) => ({
              id: 'c' + i,
              text: (el.innerText || el.textContent || '').replace(/\r?\n/g, ' ').trim(),
              el,
              clickEl: el.querySelector('input[type="radio"], input[type="checkbox"]') || el
            })).filter(c => c.text);
            if (choices.length >= 2) {
              detected.push({
                id: 'lms-' + (qIdx++),
                platform: 'lms',
                question: qText,
                choices,
                type: isCheckbox ? 'checkbox' : 'quiz-choice',
                slideType: isCheckbox ? 'checkbox' : 'quiz-choice',
                isMultiSelect: isCheckbox,
                isOpenQuestion: false,
                isInfo: false,
                correctIndex: null,
                correctIndices: [],
                correctLetters: [],
                correctText: null,
                solvingAI: false
              });
              continue;
            }
          }
          if (qText) {
            const openInput = cq.querySelector('input[type="text"], input[type="number"], textarea, [contenteditable="true"][role="textbox"], .mce-content-body[contenteditable="true"]');
            if (openInput && !host.contains(openInput)) {
              const isCE = openInput.isContentEditable || openInput.getAttribute?.('contenteditable') === 'true';
              const isLongAnswer = Boolean(openInput.tagName === 'TEXTAREA' || isCE);
              detected.push({
                id: 'lms-open-' + (qIdx++),
                platform: 'lms',
                question: qText,
                choices: [],
                type: 'free-text',
                slideType: 'free-text',
                isOpenQuestion: true,
                isLongAnswer,
                inputEl: openInput,
                isInfo: false,
                correctIndex: null,
                correctIndices: [],
                correctLetters: [],
                correctText: null,
                answerText: null,
                solvingAI: false
              });
            }
          }
        }
        if (detected.length > 0) return detected;
      }

      // Moodle (.que)
      const moodleQs = Array.from(document.querySelectorAll('.que')).filter(el => !host.contains(el));
      if (moodleQs.length > 0) {
        for (const mq of moodleQs) {
          const qText = (mq.querySelector('.qtext')?.innerText || '').trim();
          if (!qText) continue;
          const rows = Array.from(mq.querySelectorAll('.answer > div, .answer tr, .answer label')).filter(el => !host.contains(el));
          const dedupRows = rows.filter(el => !rows.some(other => other !== el && other.contains(el)));
          const isCheckbox = mq.querySelector('input[type="checkbox"]') !== null;
          if (dedupRows.length >= 2) {
            const choices = dedupRows.map((el, i) => ({
              id: 'md' + i,
              text: (el.innerText || el.textContent || '').replace(/^[a-h]\.\s*/i, '').replace(/\r?\n/g, ' ').trim(),
              el,
              clickEl: el.querySelector('input[type="radio"], input[type="checkbox"]') || el
            })).filter(c => c.text);
            if (choices.length >= 2) {
              detected.push({
                id: 'moodle-' + (qIdx++),
                platform: 'moodle',
                question: qText,
                choices,
                type: isCheckbox ? 'checkbox' : 'quiz-choice',
                slideType: isCheckbox ? 'checkbox' : 'quiz-choice',
                isMultiSelect: isCheckbox,
                isOpenQuestion: false,
                isInfo: false,
                correctIndex: null,
                correctIndices: [],
                correctLetters: [],
                correctText: null,
                solvingAI: false
              });
              continue;
            }
          }
          const openInput = mq.querySelector('.answer input[type="text"], .answer input[type="number"], .answer textarea, .editor_atto_content[contenteditable="true"], .mce-content-body[contenteditable="true"], [contenteditable="true"][role="textbox"], input[type="text"]:not([type="hidden"])');
          if (openInput && !host.contains(openInput)) {
            const isCE = openInput.isContentEditable || openInput.getAttribute?.('contenteditable') === 'true';
            const isLongAnswer = Boolean(openInput.tagName === 'TEXTAREA' || isCE);
            detected.push({
              id: 'moodle-open-' + (qIdx++),
              platform: 'moodle',
              question: qText,
              choices: [],
              type: 'free-text',
              slideType: 'free-text',
              isOpenQuestion: true,
              isLongAnswer,
              inputEl: openInput,
              isInfo: false,
              correctIndex: null,
              correctIndices: [],
              correctLetters: [],
              correctText: null,
              answerText: null,
              solvingAI: false
            });
          }
        }
      }

      return detected;
    }

    /* -- BLOOKET / TYPEFORM / SLIDO / QUIZLET SCANNER -- */
    function scanOtherQuizPlatforms() {
      // Blooket
      const blooketQ = document.querySelector('[class*="questionText"]');
      const blooketAns = Array.from(document.querySelectorAll('[class*="answerContainer"]')).filter(el => !host.contains(el) && isElementVisuallyVisible(el));
      if (blooketQ && blooketAns.length >= 2) {
        const qText = (blooketQ.innerText || '').trim();
        const choices = blooketAns.map((el, i) => ({ id: 'blk' + i, text: (el.innerText || ('Option ' + String.fromCharCode(65 + i))).trim(), el }));
        return [{
          id: 'blooket-' + qText.slice(0, 24),
          platform: 'blooket',
          question: qText,
          choices,
          type: 'quiz-choice',
          slideType: 'quiz-choice',
          isSingleQuestionLive: true,
          isButtonOnly: true,
          isInfo: false,
          correctIndex: null,
          correctIndices: [],
          correctLetters: [],
          correctText: null,
          solvingAI: false
        }];
      }

      // Typeform
      const tfHeader = document.querySelector('[data-qa="question-header"]');
      if (tfHeader && !host.contains(tfHeader) && isElementVisuallyVisible(tfHeader)) {
        const qText = (tfHeader.innerText || '').trim();
        const tfChoices = Array.from(document.querySelectorAll('[data-qa="choice"], [role="radio"], [role="checkbox"]')).filter(el => !host.contains(el) && isElementVisuallyVisible(el));
        if (qText && tfChoices.length >= 2) {
          const isMulti = document.querySelector('[role="checkbox"], [data-qa*="multiple"]') !== null;
          const choices = tfChoices.map((el, i) => ({ id: 'tf' + i, text: (el.innerText || '').replace(/\r?\n/g, ' ').trim(), el })).filter(c => c.text);
          if (choices.length >= 2) {
            return [{
              id: 'typeform-' + qText.slice(0, 24),
              platform: 'typeform',
              question: qText,
              choices,
              type: isMulti ? 'checkbox' : 'quiz-choice',
              slideType: isMulti ? 'checkbox' : 'quiz-choice',
              isMultiSelect: isMulti,
              isSingleQuestionLive: true,
              isInfo: false,
              correctIndex: null,
              correctIndices: [],
              correctLetters: [],
              correctText: null,
              solvingAI: false
            }];
          }
        }
        const tfInput = document.querySelector('[data-qa="short-text-input"], [data-qa="long-text-input"]');
        if (qText && tfInput && isElementVisuallyVisible(tfInput)) {
          const isLongAnswer = Boolean(tfInput.tagName === 'TEXTAREA' || tfInput.getAttribute?.('data-qa') === 'long-text-input');
          return [{
            id: 'typeform-open-' + qText.slice(0, 24),
            platform: 'typeform',
            question: qText,
            choices: [],
            type: 'free-text',
            slideType: 'free-text',
            isOpenQuestion: true,
            isLongAnswer,
            isSingleQuestionLive: true,
            inputEl: tfInput,
            isInfo: false,
            correctIndex: null,
            correctText: null,
            answerText: null,
            solvingAI: false
          }];
        }
      }

      // Slido
      const slidoQ = document.querySelector('[data-testid="poll-question-title"]');
      const slidoOpts = Array.from(document.querySelectorAll('[data-testid="poll-option"]')).filter(el => !host.contains(el) && isElementVisuallyVisible(el));
      if (slidoQ && slidoOpts.length >= 2) {
        const qText = (slidoQ.innerText || '').trim();
        const choices = slidoOpts.map((el, i) => ({ id: 'sl' + i, text: (el.innerText || '').trim(), el })).filter(c => c.text);
        if (choices.length >= 2) {
          return [{
            id: 'slido-' + qText.slice(0, 24),
            platform: 'slido',
            question: qText,
            choices,
            type: 'quiz-choice',
            slideType: 'quiz-choice',
            isSingleQuestionLive: true,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          }];
        }
      }

      // Quizlet
      const qzletQ = document.querySelector('[data-testid="TestModeQuestion"], .QuestionText .FormattedText');
      const qzletOpts = Array.from(document.querySelectorAll('[data-testid*="MCQ"] button, [data-testid*="option"], .MultipleChoiceQuestionPrompt [role="button"]'))
        .filter(el => !host.contains(el) && isElementVisuallyVisible(el));
      if (qzletQ && qzletOpts.length >= 2) {
        const qText = (qzletQ.innerText || '').trim();
        const choices = qzletOpts.map((el, i) => ({ id: 'ql' + i, text: (el.innerText || '').replace(/\r?\n/g, ' ').trim(), el })).filter(c => c.text);
        if (choices.length >= 2) {
          return [{
            id: 'quizlet-' + qText.slice(0, 24),
            platform: 'quizlet',
            question: qText,
            choices,
            type: 'quiz-choice',
            slideType: 'quiz-choice',
            isSingleQuestionLive: true,
            isButtonOnly: true,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          }];
        }
      }

      return [];
    }

    /* -- GENERIC MULTI-QUESTION RADIO / CHECKBOX GROUP SCANNER -- */
    function scanGenericFormGroups() {
      // Skip Google Search results pages
      if (isGoogleSearchResultsPage()) return [];

      const detected = [];
      const seenContainers = new Set();

      function findGroupContainer(inputs) {
        if (!inputs.length) return null;
        let cur = inputs[0].parentElement;
        while (cur && cur !== document.body) {
          if (inputs.every(inp => cur.contains(inp))) {
            // Stop at reasonable question block if there is text or heading beyond just the choice labels
            const txt = (cur.innerText || '').trim();
            const inputsTxt = inputs.map(inp => (inp.closest('label')?.innerText || '').trim()).join(' ');
            if (txt.length > inputsTxt.length + 5 || cur.matches('fieldset, [role="group"], [role="radiogroup"], [class*="question" i]')) {
              return cur;
            }
          }
          cur = cur.parentElement;
        }
        return null;
      }

      function extractGroupQuestionText(container, choiceEls) {
        if (!container) return '';
        const qEl = container.querySelector('legend, h1, h2, h3, h4, [role="heading"], [class*="question" i], [class*="prompt" i], [class*="title" i], p');
        if (qEl && !choiceEls.some(c => c.contains(qEl) || qEl.contains(c))) {
          const t = (qEl.innerText || qEl.textContent || '').trim();
          if (t.length >= 4 && t.length <= 500) return t;
        }
        // Fallback: first non-empty line in container that is not one of the choice texts
        const choiceSet = new Set(choiceEls.map(c => (c.innerText || '').trim().toLowerCase()));
        const lines = (container.innerText || '').split('\n').map(l => l.trim()).filter(Boolean);
        for (const line of lines) {
          if (line.length >= 4 && !choiceSet.has(line.toLowerCase())) return line;
        }
        return '';
      }

      // 1. Group visible <input type="radio"> by name
      const radiosByName = new Map();
      const allRadios = Array.from(document.querySelectorAll('input[type="radio"]'))
        .filter(r => !host.contains(r) && r.name && !r.closest('header, nav, [role="banner"]'));
      for (const r of allRadios) {
        const label = r.closest('label') || (r.id ? document.querySelector(`label[for="${CSS.escape(r.id)}"]`) : null) || r.parentElement;
        if (!label || (!isElementVisuallyVisible(r) && !isElementVisuallyVisible(label))) continue;
        if (!radiosByName.has(r.name)) radiosByName.set(r.name, []);
        radiosByName.get(r.name).push({ input: r, label });
      }

      for (const [, group] of radiosByName.entries()) {
        if (group.length < 2) continue;
        const container = findGroupContainer(group.map(g => g.input));
        if (!container || seenContainers.has(container)) continue;
        const choiceEls = group.map(g => g.label);
        const qText = extractGroupQuestionText(container, choiceEls);
        if (!qText) continue;
        const choices = group.map((g, i) => ({
          id: 'gr' + i,
          text: (g.label.innerText || g.label.textContent || g.input.value || '').replace(/\r?\n/g, ' ').trim(),
          el: g.label,
          clickEl: g.input
        })).filter(c => c.text && !isNonChoiceElement(c.el));
        if (choices.length >= 2) {
          seenContainers.add(container);
          detected.push({
            id: 'gen-group-' + (detected.length + 1),
            platform: 'generic-form',
            question: qText,
            choices,
            type: 'quiz-choice',
            slideType: 'quiz-choice',
            isMultiSelect: false,
            isOpenQuestion: false,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          });
        }
      }

      // 2. Checkbox groups inside fieldset / [role="group"] / question blocks
      const cbContainers = Array.from(document.querySelectorAll('fieldset, [role="group"], [class*="question" i]'))
        .filter(el => !host.contains(el) && !seenContainers.has(el) && !el.closest('header, nav, [role="banner"]'));
      for (const container of cbContainers) {
        const cbs = Array.from(container.querySelectorAll('input[type="checkbox"]')).filter(cb => !host.contains(cb));
        if (cbs.length < 2 || cbs.length > 10) continue;
        const items = cbs.map(cb => ({
          input: cb,
          label: cb.closest('label') || (cb.id ? document.querySelector(`label[for="${CSS.escape(cb.id)}"]`) : null) || cb.parentElement
        })).filter(it => it.label && (isElementVisuallyVisible(it.input) || isElementVisuallyVisible(it.label)));
        if (items.length < 2) continue;
        const qText = extractGroupQuestionText(container, items.map(it => it.label));
        if (!qText) continue;
        const choices = items.map((it, i) => ({
          id: 'gcb' + i,
          text: (it.label.innerText || it.label.textContent || it.input.value || '').replace(/\r?\n/g, ' ').trim(),
          el: it.label,
          clickEl: it.input
        })).filter(c => c.text && !isNonChoiceElement(c.el));
        if (choices.length >= 2) {
          seenContainers.add(container);
          detected.push({
            id: 'gen-cb-' + (detected.length + 1),
            platform: 'generic-form',
            question: qText,
            choices,
            type: 'checkbox',
            slideType: 'checkbox',
            isMultiSelect: true,
            isOpenQuestion: false,
            isInfo: false,
            correctIndex: null,
            correctIndices: [],
            correctLetters: [],
            correctText: null,
            solvingAI: false
          });
        }
      }

      // 3. Open-question text inputs, textareas, and contenteditable boxes in question blocks
      const openContainers = Array.from(document.querySelectorAll('fieldset, [role="group"], [class*="question" i], [class*="prompt" i], .form-group, .field'))
        .filter(el => !host.contains(el) && !seenContainers.has(el) && !el.closest('header, nav, [role="banner"], [class*="search" i]'));
      for (const container of openContainers) {
        if (container.querySelector('input[type="radio"], input[type="checkbox"]')) continue;
        const inp = container.querySelector('textarea, input[type="text"], input[type="number"], input:not([type]), [contenteditable="true"][role="textbox"]');
        if (!inp || host.contains(inp) || isNonChoiceElement(inp)) continue;
        if (!isElementVisuallyVisible(inp)) continue;
        const metaStr = ((inp.name || '') + ' ' + (inp.id || '') + ' ' + (inp.placeholder || '') + ' ' + (inp.getAttribute?.('aria-label') || '')).toLowerCase();
        if (/\b(search|login|email|password|username|name|comment|filter|chat)\b/.test(metaStr)) continue;
        const qText = extractGroupQuestionText(container, [inp]);
        if (!qText || qText.length < 4) continue;
        seenContainers.add(container);
        const isCE = inp.isContentEditable || inp.getAttribute?.('contenteditable') === 'true';
        const isLongAnswer = Boolean(inp.tagName === 'TEXTAREA' || isCE);
        detected.push({
          id: 'gen-open-' + (detected.length + 1),
          platform: 'generic-form',
          question: qText,
          choices: [],
          type: 'free-text',
          slideType: 'free-text',
          isOpenQuestion: true,
          isLongAnswer,
          inputEl: inp,
          isInfo: false,
          correctIndex: null,
          correctIndices: [],
          correctLetters: [],
          correctText: null,
          answerText: null,
          solvingAI: false
        });
      }

      return detected;
    }

    // Helper: Detect Google Search results page to avoid false positives
    function isGoogleSearchResultsPage(doc = document) {
      const hostname = location.hostname.toLowerCase();
      if (!/(^|\.)google\.(com|ru|kz|by|ua|md|uz|kg|tj|tm|az|ge|am|cz|sk|pl|hu|ro|bg|hr|si|rs|ba|me|mk|al|gr|cy|mt|ee|lv|lt|fi|se|no|dk|de|at|ch|fr|be|lu|nl|ie|gb|es|pt|it|jp|kr|cn|tw|hk|sg|my|th|vn|ph|id|in|au|nz|ca|mx|br|ar|cl|co|pe|ve|ec|uy|py|bo|za|ng|ke|gh|eg|ma|tn|dz|ly|sd|et|zw|mw|zm|bw|na|sz|ls|mu|sc|km|mg|re|yt|pf|nc|wf|tk|tv|nr|fm|mh|pw|ki|to|ws|nu|ck|pn|as|gu|mp|vi|pr|um|io|sh|ac|vg|tc|ai|ms|gd|lc|vc|tt|bb|jm|ht|do|cu|bs|ky)\b/i.test(hostname)) {
        return false;
      }
      const hasSearchResults = doc.querySelector('#search, #rso, [data-ved], .g, .tF2Cxc, .VwiC3b, .yuRUbf, .LC20lb, .DKV0Md');
      const hasSearchBox = doc.querySelector('input[name="q"], textarea[name="q"], [role="combobox"][aria-label*="Search"], [role="searchbox"]');
      const isSearchPath = /^\/search/.test(location.pathname) || /\?q=/.test(location.search);
      return hasSearchResults || (hasSearchBox && isSearchPath);
    }

    /* -- UNIVERSAL LIVE QUESTION SCANNER (WORKS ON ANY QUIZ PLATFORM) -- */
    function scanUniversalPage() {
      // 0. Skip Google Search results pages entirely - they have UI buttons that look like quiz choices
      if (isGoogleSearchResultsPage()) return [];

      // 1. Google Forms (Respondent & Editor views)
      const gForms = scanGoogleForms();
      if (gForms && gForms.length > 0) return gForms;

      // 2. Kahoot
      const kahoot = scanKahoot();
      if (kahoot && kahoot.length > 0) return kahoot;

      // 3. Quizizz / Wayground
      const quizizz = scanQuizizz();
      if (quizizz && quizizz.length > 0) return quizizz;

      // 4. Microsoft Forms
      const msForms = scanMicrosoftForms();
      if (msForms && msForms.length > 0) return msForms;

      // 5. Canvas LMS / Blackboard / Moodle / Schoology
      const lms = scanLMSQuizzes();
      if (lms && lms.length > 0) return lms;

      // 6. Blooket / Typeform / Slido / Quizlet
      const other = scanOtherQuizPlatforms();
      if (other && other.length > 0) return other;

      // 7. Generic multi-question radio / checkbox groups
      const genericGroups = scanGenericFormGroups();
      if (genericGroups && genericGroups.length > 0) return genericGroups;

      // 8. Generic single-question heading + buttons fallback
      const pageHeading = getPageQuestionHeading();
      const freshChoices = findPageChoiceElements();
      const isHeadingMulti = /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(pageHeading || '');
      const hasPageCheckboxes = document.querySelector('input[type="checkbox"], [role="checkbox"]') !== null || isHeadingMulti;
      if (pageHeading && freshChoices.length >= 2) {
        const choices = freshChoices.map((el, i) => ({
          id: 'gen-' + i,
          text: (el.innerText || el.textContent || '').trim(),
          el
        }));
        return [{
          id: 'generic-current',
          platform: 'generic',
          question: pageHeading,
          choices,
          type: hasPageCheckboxes ? 'checkbox' : 'quiz-choice',
          slideType: hasPageCheckboxes ? 'checkbox' : 'quiz-choice',
          isMultiSelect: hasPageCheckboxes,
          isSingleQuestionLive: true,
          isOpenQuestion: false,
          isInfo: false,
          correctIndex: null,
          correctIndices: [],
          correctLetters: [],
          correctText: null,
          solvingAI: false
        }];
      } else if (pageHeading) {
        const openInput = document.querySelector('textarea, input[type="text"]:not([class*="search"]):not([id*="search"]), input[type="number"], [contenteditable="true"][role="textbox"]');
        if (openInput && !host.contains(openInput) && !isNonChoiceElement(openInput)) {
          const isCE = openInput.isContentEditable || openInput.getAttribute?.('contenteditable') === 'true';
          const isLongAnswer = Boolean(openInput.tagName === 'TEXTAREA' || isCE);
          return [{
            id: 'generic-open-current',
            platform: 'generic',
            question: pageHeading,
            choices: [],
            type: 'free-text',
            slideType: 'free-text',
            isOpenQuestion: true,
            isLongAnswer,
            inputEl: openInput,
            isInfo: false,
            correctIndex: null,
            correctText: null,
            answerText: null,
            solvingAI: false
          }];
        }
      }

      return [];
    }

    /* -- ON-PAGE HIGHLIGHTING (ZERO COLLISION) -- */
    const PAGE_ATTR = SHARED_PAGE_ATTR;

    function injectPageStyle() {
      injectHighlightStyle(document);
    }

    function clearPageHighlights() {
      document.querySelectorAll(`[${PAGE_ATTR}]`).forEach(e => e.removeAttribute(PAGE_ATTR));
      if (typeof allSlides !== 'undefined' && Array.isArray(allSlides)) {
        allSlides.forEach(s => { s._lastHighlightSig = ''; });
      }
    }

    function normStrict(str) {
      return String(str ?? '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function normNoPrefix(str) {
      let s = String(str ?? '').trim();
      s = s.replace(/^\s*(?:option|choice)\s*[A-H]\s*[).:\-]\s+/i, '');
      s = s.replace(/^\s*[A-H]\s*[).:\-]\s+/i, '');
      s = s.replace(/^\s*\d+\s*[).:\-]\s+/i, '');
      return normStrict(s);
    }

    function norm(str) {
      return normNoPrefix(str);
    }

    /* -- FILTER OUT NON-CHOICE UI CONTROLS (Open Q&A, Send a comment, Reactions, etc) -- */
    function isNonChoiceElement(el) {
      if (!el) return true;
      const btn = el.closest('button, [role="button"], [role="link"], a') || el;
      const raw = ((btn.innerText || btn.textContent || '') + ' ' + (el.innerText || el.textContent || '')).toLowerCase().trim();
      const aria = ((btn.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('aria-label') || '')).toLowerCase();
      const testId = ((btn.getAttribute('data-testid') || '') + ' ' + (el.getAttribute('data-testid') || '')).toLowerCase();
      const className = String((btn.className || '') + ' ' + (el.className || '')).toLowerCase();

      // 0. Inside Google / Workspace companion, side-panel, Open edX outline/sidebar, header, or user profile
      if (el.closest('header, nav, aside, [class*="companion"], [class*="gemini"], [class*="side-panel"], [class*="course-outline"], [class*="sidebar"], [data-testid*="outline"], [data-testid*="sidebar"], [role="banner"], [class*="gb_"], [class*="gb-"]')) {
        return true;
      }

      if (raw.includes('bookmark this page') || raw.includes('course completion') || raw.includes('graded quiz')) {
        return true;
      }

      // 0b. Google Workspace & Gemini AI suggestions, chips, templates, and buttons
      if (
        raw.includes('собери ответы') || raw.includes('создай') || raw.includes('создать') ||
        raw.includes('опубликовать') || raw.includes('помоги мне создать') || raw.includes('сгенерировать') ||
        raw.includes('добавить вопрос') || raw.includes('импортировать') || raw.includes('добавить раздел') ||
        raw.includes('добавить название') || raw.includes('добавить вариант') || raw.includes('добавить другое') ||
        raw.includes('добавить "другое"') || raw.includes('добавить описание') ||
        raw.includes('help me create') || raw.includes('create form') || raw.includes('publish') ||
        raw.includes('add question') || raw.includes('import question') || raw.includes('add section') ||
        raw.includes('add title') || raw.includes('add option') || raw.includes('add other') || raw.includes('add "other"') ||
        raw.includes('google account') || raw.includes('аккаунт google') || raw.includes('john doe') ||
        raw === 'краткий ответ' || raw === 'один из списка' || raw === 'несколько из списка' ||
        aria.includes('help me create') || aria.includes('помоги мне создать') ||
        aria.includes('add question') || aria.includes('добавить вопрос') ||
        aria.includes('google account') || aria.includes('аккаунт google') ||
        aria.includes('add option') || aria.includes('добавить вариант') ||
        className.includes('companion') || className.includes('gemini') || className.includes('side-panel')
      ) return true;

      // 0c. Google Search results page UI elements (navigation, filters, location, feedback)
      if (
        raw.includes('ещё') || raw === 'more' ||
        raw.includes('развернуть') || raw === 'expand' ||
        raw.includes('обновить') || raw === 'refresh' || raw === 'reload' ||
        raw.includes('отправить отзыв') || raw.includes('send feedback') || raw.includes('report') ||
        raw.includes('определено по ip') || raw.includes('determined by ip') || raw.includes('by ip') ||
        raw.includes('ташкент') || raw.includes('tashkent') ||
        raw.includes('ieee xplore') ||
        raw.includes('search tools') || raw.includes('инструменты поиска') ||
        raw.includes('all results') || raw.includes('все результаты') ||
        raw.includes('images') || raw.includes('картинки') || raw === 'images' ||
        raw.includes('videos') || raw.includes('видео') || raw === 'videos' ||
        raw.includes('news') || raw.includes('новости') || raw === 'news' ||
        raw.includes('maps') || raw === 'maps' ||
        raw.includes('shopping') || raw.includes('покупки') ||
        raw.includes('books') || raw.includes('книги') ||
        raw.includes('flights') || raw.includes('рейсы') ||
        raw.includes('finance') || raw.includes('финансы') ||
        aria.includes('search') || aria.includes('google') ||
        className.includes('gb_') || className.includes('gb-') ||
        className.includes('search') && (className.includes('button') || className.includes('nav') || className.includes('filter'))
      ) return true;

      // 1. Q&A and Audience question controls
      if
        (
        raw.includes('q&a') || raw.includes('q & a') || raw.includes('qna') ||
        raw.includes('open q') || raw.includes('ask a question') || raw.includes('ask question') ||
        (raw.includes('question') && (raw.includes('open') || raw.includes('ask'))) ||
        aria.includes('q&a') || aria.includes('q & a') || aria.includes('open q') || aria.includes('question') ||
        testId.includes('qna') || testId.includes('qa') || testId.includes('open-qa') ||
        className.includes('qna') || className.includes('qa-') || className.includes('open-qa')
      ) return true;

      // 1b. Comments & Feedback controls (e.g. "Send a comment", "Comments", "Add comment")
      if
        (
        raw.includes('comment') || raw.includes('feedback') || raw.includes('chat') ||
        raw.startsWith('send a ') || raw.startsWith('open ') || raw.startsWith('ask ') ||
        aria.includes('comment') || aria.includes('feedback') || aria.includes('chat') ||
        testId.includes('comment') || testId.includes('feedback') || testId.includes('chat') ||
        className.includes('comment') || className.includes('feedback') || className.includes('chat')
      ) return true;

      // 2. Submit / Vote / Navigation / Reset controls
      if
        (
        raw === 'submit' || raw === 'vote' || raw === 'submit answer' || raw === 'next' ||
        raw === 'back' || raw === 'close' || raw === 'skip' || raw === 'exit' ||
        raw.includes('clear selection') || raw.includes('отменить выбор') ||
        raw.includes('clear form') || raw.includes('очистить форму') ||
        testId.includes('submit') || testId.includes('vote') || testId.includes('next-button')
      ) return true;

      // 3. Reactions & Leaderboard
      if
        (
        raw.includes('reaction') || aria.includes('reaction') || testId.includes('reaction') ||
        raw.includes('leaderboard') || raw.includes('scores') || testId.includes('leaderboard') ||
        raw === '❤️' || raw === '👍' || raw === '👎' || raw === '❓' || raw === '🐱' ||
        testId.includes('avatar') || testId.includes('emoji')
      ) return true;

      // 4. Menti branding & links
      if (raw.includes('mentimeter') || raw.includes('menti.com')) return true;

      // 5. Drawer, toolbar, header, footer containers, interaction bars (unless explicitly a choice testid)
      if (el.closest('header, nav, footer, [class*="action-bar"], [class*="drawer"], [class*="toolbar"], [class*="bottom-bar"], [class*="bottomBar"], [class*="actionbar"], [class*="interaction-bar"], [class*="reaction"], [data-testid*="footer"], [data-testid*="header"]'))
        if (!testId.includes('choice') && !testId.includes('option') && !testId.includes('answer')) return true;

      return false;
    }

    /* -- VISIBLE OPTIONS DETECTOR (FAST BOUNDING CHECK + BACKGROUND / GAME AFK SAFE) -- */
    function isElementVisuallyVisible(el) {
      if (!el || !el.isConnected) return false;

      const isBgAfk = Boolean(cfgAfkMode && (document.hidden || !document.hasFocus()));

      // Check DOM display/visibility (and opacity when foreground)
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      if (!isBgAfk && parseFloat(style.opacity || '1') < 0.01) return false;

      // Check parent containers for hidden state (skip paused fade-in opacity check while backgrounded)
      let p = el.parentElement;
      let depth = 0;
      while (p && depth < 6 && p !== document.body) {
        if (p.hasAttribute('hidden') || p.getAttribute('aria-hidden') === 'true') return false;
        const pStyle = window.getComputedStyle(p);
        if (pStyle.display === 'none' || pStyle.visibility === 'hidden') return false;
        if (!isBgAfk && parseFloat(pStyle.opacity || '1') < 0.01) return false;
        p = p.parentElement;
        depth++;
      }

      if (isBgAfk) {
        return el.getClientRects().length > 0;
      }

      // Fast geometry check when tab is visible & focused
      const rect = el.getBoundingClientRect();
      if (rect.width < 15 || rect.height < 15) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.bottom < 0 || rect.top > vh + 150) return false;

      return true;
    }

    function findPageChoiceElements() {
      const SELECTORS =
        [
          'button', '[role="button"]', '[role="option"]', '[role="radio"]', '[role="checkbox"]',
          'label', '[class*="choice"]', '[class*="option"]', '[class*="answer"]', '[class*="quiz"]',
          '[class*="Choice"]', '[class*="Option"]', '[class*="Answer"]', '[class*="Quiz"]',
          '[data-testid*="choice"]', '[data-testid*="option"]', '[data-testid*="button"]',
          '[data-testid*="answer"]', '[data-testid*="quiz"]'
        ].join(',');

      const all = Array.from(document.querySelectorAll(SELECTORS));
      const filtered = all.filter(el => {
        if (host.contains(el)) return false;

        // MUST BE VISUALLY DISPLAYED ON SCREEN!
        if (!isElementVisuallyVisible(el)) return false;

        const t = (el.textContent || '').trim();
        if (!t || t.length > 300) return false;

        // Skip non-choice UI controls like "Open Q&A", "Submit", etc.
        if (isNonChoiceElement(el)) return false;

        return true;
      });

      // 1. Discard container elements that contain multiple choice candidates
      const nonContainers = filtered.filter(el => {
        const subCandidates = el.querySelectorAll('button, [role="button"], [role="option"], [role="radio"]');
        return subCandidates.length <= 1;
      });

      // 2. Discard child elements when their parent candidate is also in the list (prevent nested double-highlighting)
      const deduped = nonContainers.filter(el => { return !nonContainers.some(other => other !== el && other.contains(el)); });

      return deduped;
    }

    function areOptionsVisuallyAppeared(slide, cachedPageChoices) {
      if (!slide) return false;
      if (slide.isOpenQuestion) {
        return !!(slide.inputEl && isElementVisuallyVisible(slide.inputEl));
      }
      if (slide.isDropdown) {
        return !!(slide.listboxEl && isElementVisuallyVisible(slide.listboxEl));
      }
      if (!slide.choices || slide.choices.length === 0) return false;

      // Direct-element check (Kahoot, Quizizz, Google Forms, etc.)
      if (slide.choices.some(c => c?.el && document.body.contains(c.el))) {
        let visibleDirect = 0;
        for (const c of slide.choices) {
          if (c?.el && isElementVisuallyVisible(c.el)) visibleDirect++;
        }
        return visibleDirect >= Math.min(2, slide.choices.length);
      }

      const pageChoices = cachedPageChoices || findPageChoiceElements();
      if (!pageChoices.length) return false;

      // Check if mapped choice is visible
      const matchedMap = mapChoicesToSlide(slide, pageChoices);
      if (matchedMap.size === 0) return false;

      const correctList = Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0 ? slide.correctIndices :
        (slide.correctIndex != null ? [slide.correctIndex] : []);
      if (correctList.length > 0) {
        for (const [el, idx] of matchedMap.entries()) {
          if (correctList.includes(idx) && isElementVisuallyVisible(el)) return true;
        }
      }

      // General fallback: if at least 2 verified mapped choices are visually rendered
      let visibleCount = 0;
      for (const [el] of matchedMap.entries()) {
        if (isElementVisuallyVisible(el)) visibleCount++;
      }
      return visibleCount >= Math.min(2, slide.choices.length);
    }

    /* -- LIVE QUESTION HEADING DETECTOR (DIRECT DOM INSPECTION) -- */
    function getPageQuestionHeading() {
      const selectors =
        [
          '[data-testid*="question"]', '[data-testid*="slide-title"]',
          '[class*="Question"]', '[class*="question"]',
          '[class*="SlideTitle"]', '[class*="slide-title"]',
          'h1', 'h2', 'h3'
        ];
      const headings = Array.from(document.querySelectorAll(selectors.join(',')))
        .filter(el => !host.contains(el) && !isNonChoiceElement(el) && !el.closest('header, nav, aside, [role="banner"], [role="navigation"], [class*="course-outline"], [class*="sidebar"], [class*="account"], [class*="profile"], [class*="user"], [class*="gb_"]'));

      const questionWordRegex = /\b(?:which|what|why|when|where|who|how|choose|select|identify|define|does|is|are|can|true|false|какой|какая|какое|какие|что|где|когда|выберите|укажите)\b/i;

      // Common search results / non-quiz page headings to skip
      const skipHeadings = [
        'search results', 'результаты поиска', 'search result', 'результат поиска',
        'web results', 'веб результаты', 'all results', 'все результаты',
        'top results', 'лучшие результаты', 'found', 'найдено',
        'about', 'примерно', 'results for', 'результаты по',
        'did you mean', 'возможно вы имели в виду', 'showing results', 'показаны результаты'
      ];

      // Pass 1: Headings with explicit question mark or question keywords
      for (const h of headings) {
        const t = (h.textContent || '').trim();
        if (t.length >= 6 && t.length <= 400) {
          const lower = t.toLowerCase();
          if (lower.includes('mentimeter') || lower.includes('join at') || lower.includes('enter the code') || lower.includes('google') || lower.includes('john doe')) continue;
          if (skipHeadings.some(s => lower.includes(s))) continue;
          if (t.includes('?') || questionWordRegex.test(lower) || h.matches('[data-testid*="question"], [class*="Question"], [class*="question"]')) {
            return norm(t);
          }
        }
      }

      // Pass 2: Clean titles that don't match account or brand names
      for (const h of headings) {
        const t = (h.textContent || '').trim();
        if (t.length >= 10 && t.length <= 300) {
          const lower = t.toLowerCase();
          if (!lower.includes('mentimeter') && !lower.includes('join at') && !lower.includes('enter the code') && !lower.includes('google') && !lower.includes('john doe') && !lower.includes('account') && !lower.includes('sign in')) {
            if (skipHeadings.some(s => lower.includes(s))) continue;
            return norm(t);
          }
        }
      }
      return '';
    }

    function detectActiveSlide(cachedPageChoices) {
      if (!allSlides.length) return null;

      const interactive = allSlides.filter(s => !s.isInfo && (s.choices?.length > 0 || s.isOpenQuestion));

      // 0. Direct element viewport tracking (multi-question pages: Google Forms, LMS, etc.)
      let bestViewportSlide = null;
      let minDistanceToCenter = Infinity;
      const vCenter = window.innerHeight / 2;

      for (const s of interactive) {
        const firstEl = s.choices?.[0]?.el || s.inputEl;
        if (firstEl && document.body.contains(firstEl)) {
          const rect = firstEl.getBoundingClientRect();
          if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
            const dist = Math.abs((rect.top + rect.bottom) / 2 - vCenter);
            if (dist < minDistanceToCenter) {
              minDistanceToCenter = dist;
              bestViewportSlide = s;
            }
          }
        }
      }
      if (bestViewportSlide) return bestViewportSlide;

      // 1. Check direct slide heading match FIRST to avoid synchronous layout reflow (document.body.innerText)
      const pageHeading = getPageQuestionHeading();
      let best = null;
      let bestScore = 0;

      if (pageHeading) {
        const isPageNegative = /\b(?:not|does not|doesn t|never)\b/i.test(pageHeading);
        for (const s of interactive) {
          let score = 0;
          const qNorm = norm(s.question);
          const isSlideNegative = /\b(?:not|does not|doesn t|never)\b/i.test(qNorm);
          if (isPageNegative !== isSlideNegative) score -= 500;
          else if (pageHeading === qNorm) score += 1000;
          else if (pageHeading.length > 8 && (pageHeading.includes(qNorm) || qNorm.includes(pageHeading))) score += 600;
          else {
            const pWords = pageHeading.split(' ').filter(w => w.length > 3);
            const qWords = qNorm.split(' ').filter(w => w.length > 3);
            const common = pWords.filter(w => qWords.includes(w)).length;
            if (pWords.length > 0 && common / pWords.length >= 0.7) score += 400;
          }
          if (score > bestScore && score >= 400) {
            bestScore = score;
            best = s;
          }
        }
        if (best) return best;
      }

      // 2. Fallback: choice & textContent scoring (avoids document.body.innerText layout reflow)
      const bodyText = norm(document.body.textContent || '');
      const pageChoices = cachedPageChoices || findPageChoiceElements();
      const pageChoiceTexts = pageChoices.map(el => norm((el.textContent || '') + ' ' + (el.getAttribute('aria-label') || '')));

      for (const s of interactive) {
        let score = 0;
        const qNorm = norm(s.question);

        if (pageHeading) {
          const isPageNegative = /\b(?:not|does not|doesn t|never)\b/i.test(pageHeading);
          const isSlideNegative = /\b(?:not|does not|doesn t|never)\b/i.test(qNorm);
          if (isPageNegative !== isSlideNegative) score -= 500;
        }

        if (qNorm.length > 5 && bodyText.includes(qNorm)) score += 15;
        else if (qNorm.length > 8) {
          const words = qNorm.split(' ').filter(w => w.length > 3);
          const matches = words.filter(w => bodyText.includes(w)).length;
          if (words.length > 0 && matches / words.length > 0.45) score += 8;
        }

        let choiceHits = 0;
        for (const ch of s.choices) {
          const cNorm = norm(ch.text);
          if (cNorm.length > 2) {
            if (bodyText.includes(cNorm)) choiceHits++;
            if (pageChoiceTexts.some(pt => pt.includes(cNorm) || cNorm.includes(pt))) choiceHits += 2;
          }
        }

        if (choiceHits > 0) score += choiceHits * 4;

        if (score > bestScore && score >= 4) {
          bestScore = score;
          best = s;
        }
      }

      return best;
    }

    function updateActiveSlideUI() {
      const cards = sh.querySelectorAll('.card');
      cards.forEach
        (
          c => {
            const idx = parseInt(c.dataset.slideIdx, 10);
            const isCur = activeSlideOnScreen && allSlides.indexOf(activeSlideOnScreen) === idx;
            c.classList.toggle('active-on-screen', isCur);
          }
        );
    }

    /* -- CHOICE MATCHING HELPER (EXACT-FIRST 1-TO-1 BIPARTITE SCORING) -- */
    function mapChoicesToSlide(slide, pageChoices) {
      const matchedMap = new Map();
      if (!slide || !slide.choices || !pageChoices || !pageChoices.length) return matchedMap;

      // 0. Direct element mapping for universal scanner choices
      let hasDirectElements = false;
      for (let i = 0; i < slide.choices.length; i++) {
        const c = slide.choices[i];
        if (c?.el && document.body.contains(c.el)) {
          matchedMap.set(c.el, i);
          hasDirectElements = true;
        }
      }
      if (hasDirectElements && matchedMap.size > 0) return matchedMap;

      const choiceMeta = slide.choices.map((c, ci) => {
        const raw = typeof c === 'string' ? c : (c?.text || '');
        const cStrict = normStrict(raw);
        const cNoPrefix = normNoPrefix(raw);
        const words = Array.from(new Set(cNoPrefix.split(' ').filter(w => w.length >= 2)));
        const cid = (typeof c === 'object' && c?.id != null) ? String(c.id).trim() : '';
        return { ci, raw, cStrict, cNoPrefix, words, cid };
      });

      const candidates = [];
      for (const elmt of pageChoices) {
        if (isNonChoiceElement(elmt)) continue;
        const rawText = (elmt.innerText || elmt.textContent || '').trim();
        const ariaLabel = (elmt.getAttribute('aria-label') || '').trim();
        const testId = (elmt.getAttribute('data-testid') || '').trim();
        const elId = (elmt.id || '').trim();
        const innerInput = elmt.matches?.('input') ? elmt : (elmt.querySelector?.('input') || null);
        const inputVal = (elmt.value || innerInput?.value || '').trim();
        const inputId = (innerInput?.id || '').trim();

        const elStrict = normStrict(rawText);
        const elNoPrefix = normNoPrefix(rawText);
        const ariaStrict = normStrict(ariaLabel);

        let badgeStripped = '';
        const textLines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        if (textLines.length >= 2 && (/^[A-H]$/i.test(textLines[0]) || /^[1-8]$/.test(textLines[0]))) {
          badgeStripped = normStrict(textLines.slice(1).join(' '));
        }

        const elWords = Array.from(new Set((elNoPrefix || elStrict).split(' ').filter(w => w.length >= 2)));

        let explicitLetterIdx = -1;
        const standaloneLetter =
          rawText.match(/^\s*(?:option|choice)\s+([A-H])\s*$/i) ||
          rawText.match(/^\s*([A-H])\s*[).:]?\s*$/i) ||
          ariaLabel.match(/^\s*(?:option|choice)\s+([A-H])\s*$/i) ||
          ariaLabel.match(/^\s*([A-H])\s*[).:]?\s*$/i);
        if (standaloneLetter) {
          explicitLetterIdx = standaloneLetter[1].toUpperCase().charCodeAt(0) - 65;
        }

        let testIdNum = null;
        let testIdLetterIdx = -1;
        const tm = testId.match(/choice[-_]?(\d+|[A-H])\b/i);
        if (tm) {
          const tok = tm[1].toUpperCase();
          if (tok >= 'A' && tok <= 'H') testIdLetterIdx = tok.charCodeAt(0) - 65;
          else if (/^\d+$/.test(tok)) testIdNum = parseInt(tok, 10);
        }

        candidates.push({
          elmt,
          rawText,
          ariaLabel,
          testId,
          elId,
          inputVal,
          inputId,
          elStrict,
          elNoPrefix,
          ariaStrict,
          badgeStripped,
          elWords,
          explicitLetterIdx,
          testIdNum,
          testIdLetterIdx
        });
      }

      if (!candidates.length) return matchedMap;

      // Detect 1-based vs 0-based numeric data-testid indexing (e.g. choice-1..choice-4 vs choice-0..choice-3)
      const testNums = candidates.map(c => c.testIdNum).filter(n => n !== null);
      let isOneBasedTestId = false;
      if (testNums.length > 0) {
        const minNum = Math.min(...testNums);
        const maxNum = Math.max(...testNums);
        if (minNum === 1 && maxNum === slide.choices.length) isOneBasedTestId = true;
      }

      const pairs = [];
      for (const cand of candidates) {
        const mappedTestIdx = cand.testIdLetterIdx >= 0
          ? cand.testIdLetterIdx
          : (cand.testIdNum !== null ? (isOneBasedTestId ? cand.testIdNum - 1 : cand.testIdNum) : -1);

        for (const ch of choiceMeta) {
          let score = 0;

          if (ch.cid.length >= 3 && (
            cand.elId === ch.cid || cand.testId === ch.cid ||
            cand.inputVal === ch.cid || cand.inputId === ch.cid ||
            cand.testId.includes(ch.cid) || cand.elId.includes(ch.cid)
          )) {
            score = Math.max(score, 1000);
          }

          if ((cand.elStrict && ch.cStrict && cand.elStrict === ch.cStrict) ||
            (cand.elNoPrefix && ch.cNoPrefix && cand.elNoPrefix === ch.cNoPrefix)) {
            score = Math.max(score, 950);
          }

          if (cand.ariaStrict && ch.cStrict && cand.ariaStrict === ch.cStrict) {
            score = Math.max(score, 900);
          }

          if (cand.badgeStripped && ch.cStrict && cand.badgeStripped === ch.cStrict) {
            score = Math.max(score, 880);
          }

          if (score < 880 && cand.elNoPrefix.length >= 3 && ch.cNoPrefix.length >= 3) {
            if (cand.elNoPrefix.includes(ch.cNoPrefix) || ch.cNoPrefix.includes(cand.elNoPrefix)) {
              const minL = Math.min(cand.elNoPrefix.length, ch.cNoPrefix.length);
              const maxL = Math.max(cand.elNoPrefix.length, ch.cNoPrefix.length);
              const subScore = Math.max(200, Math.round((minL / maxL) * 650));
              score = Math.max(score, subScore);
            }
          }

          if (score < 450 && cand.elWords.length > 0 && ch.words.length > 0) {
            const setB = new Set(ch.words);
            let inter = 0;
            for (const w of cand.elWords) { if (setB.has(w)) inter++; }
            const union = new Set([...cand.elWords, ...ch.words]).size;
            const jaccard = union > 0 ? (inter / union) : 0;
            if (jaccard >= 0.6) {
              score = Math.max(score, Math.round(jaccard * 450));
            }
          }

          if (cand.explicitLetterIdx === ch.ci) {
            score = Math.max(score, 300);
          }

          if (mappedTestIdx === ch.ci && mappedTestIdx >= 0 && mappedTestIdx < slide.choices.length) {
            score = Math.max(score, 250);
          }

          if (score > 0) {
            pairs.push({ elmt: cand.elmt, ci: ch.ci, score });
          }
        }
      }

      // Greedy strictly one-to-one assignment sorted by highest score
      pairs.sort((a, b) => b.score - a.score);
      const usedEls = new Set();
      const usedIndices = new Set();
      for (const p of pairs) {
        if (!usedEls.has(p.elmt) && !usedIndices.has(p.ci)) {
          matchedMap.set(p.elmt, p.ci);
          usedEls.add(p.elmt);
          usedIndices.add(p.ci);
        }
      }

      // Safe positional fallback ONLY within a single parent container owning exact N candidates
      if (usedIndices.size < slide.choices.length && candidates.length >= slide.choices.length) {
        const byParent = new Map();
        for (const cand of candidates) {
          const parent = cand.elmt.parentElement;
          if (!parent) continue;
          if (!byParent.has(parent)) byParent.set(parent, []);
          byParent.get(parent).push(cand.elmt);
        }
        let exactContainerEls = null;
        for (const groupEls of byParent.values()) {
          if (groupEls.length === slide.choices.length) {
            exactContainerEls = groupEls;
            break;
          }
        }
        if (exactContainerEls) {
          for (let i = 0; i < slide.choices.length; i++) {
            const el = exactContainerEls[i];
            if (el && !usedEls.has(el) && !usedIndices.has(i)) {
              matchedMap.set(el, i);
              usedEls.add(el);
              usedIndices.add(i);
            }
          }
        }
      }

      return matchedMap;
    }

    /* -- SELECTION VERIFICATION HELPER -- */
    function isButtonItselfSelected(el) {
      if (!el || !document.body.contains(el)) return false;
      const btn = el.tagName === 'BUTTON' ? el : (el.closest('button, [role="button"], [role="radio"], [role="checkbox"]') || el);

      // 1. ARIA state
      if (
        btn.getAttribute('aria-pressed') === 'true' ||
        btn.getAttribute('aria-checked') === 'true' ||
        btn.getAttribute('aria-selected') === 'true' ||
        btn.dataset?.selected === 'true'
      ) return true;

      // 2. Class names (exact token match, ignoring Tailwind variant modifiers containing ':')
      const tokens = Array.from(btn.classList || []);
      if (tokens.some(tok => !tok.includes(':') && /^(selected|is-selected|active|is-active|voted|checked|is-checked)$/i.test(tok))) {
        return true;
      }

      // 3. Radio/Checkbox inputs
      const input = (btn.matches?.('input[type="radio"], input[type="checkbox"]') ? btn : null) ||
        btn.querySelector?.('input[type="radio"], input[type="checkbox"]') ||
        el.querySelector?.('input[type="radio"], input[type="checkbox"]');
      if (input && input.checked) return true;

      return false;
    }

    function isPageAlreadySubmitted() {
      const txt = (document.body.textContent || '').toLowerCase();
      return (
        txt.includes('waiting for presenter') ||
        txt.includes('waiting for the next') ||
        txt.includes('answer received') ||
        txt.includes('you have answered') ||
        txt.includes('thank you for voting')
      );
    }

    function isChoiceSelectedOnPage(el) {
      return isButtonItselfSelected(el) || isPageAlreadySubmitted();
    }

    /* -- ROBUST CLICK SIMULATION (USES AQC_MAIN_CMD ATTRIBUTE BRIDGE SO MV3 CROSS-WORLD DETAIL IS NEVER NULL) -- */
    function sendMainCommand(cmdObj) {
      try {
        document.documentElement.setAttribute('data-aqc-cmd', JSON.stringify(cmdObj));
        document.dispatchEvent(new Event('AQC_MAIN_CMD'));
        document.documentElement.removeAttribute('data-aqc-cmd');
      } catch { }
    }

    function dispatchReactClick(el, choiceIndex, opts = {}) {
      if (!el || !document.body.contains(el)) return;

      try { el.focus({ preventScroll: true }); } catch { try { el.focus(); } catch { } }

      const marker = 'mc-target-' + Math.random().toString(36).slice(2);
      try { el.setAttribute('data-mc-click', marker); } catch { }

      // 1. Dispatch via DOM attribute + AQC_MAIN_CMD (handled synchronously by pageWorld.js in MAIN world)
      sendMainCommand({
        action: 'CLICK',
        selector: `[data-mc-click="${marker}"]`,
        marker,
        index: choiceIndex,
        forceEnable: !!opts.forceEnable,
        reactFallback: !!opts.reactFallback
      });

      const mainWorldHandled = el.getAttribute('data-mc-clicked') === marker;
      if (mainWorldHandled) {
        try { el.removeAttribute('data-mc-clicked'); } catch { }
      } else {
        // 2. Isolated-world single click fallback (ONLY if pageWorld.js did not handle it)
        try {
          const rect = el.getBoundingClientRect();
          const evtOpts = {
            bubbles: true,
            cancelable: true,
            composed: true,
            view: window,
            clientX: rect.left + rect.width / 2,
            clientY: rect.top + rect.height / 2,
            button: 0,
            buttons: 1
          };
          el.dispatchEvent(new PointerEvent('pointerdown', { ...evtOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
          el.dispatchEvent(new MouseEvent('mousedown', evtOpts));
          el.dispatchEvent(new PointerEvent('pointerup', { ...evtOpts, buttons: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
          el.dispatchEvent(new MouseEvent('mouseup', { ...evtOpts, buttons: 0 }));
          el.click();
        } catch { }
      }

      setTimeout(() => {
        try {
          el.removeAttribute('data-mc-click');
          el.removeAttribute('data-mc-clicked');
        } catch { }
      }, 1000);
    }

    /* -- ON-PAGE HIGHLIGHTING APPLICATION -- */
    function applySlideHighlights(slide, cachedPageChoices) {
      const correctList = Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0 ? slide.correctIndices :
        (slide.correctIndex != null ? [slide.correctIndex] : []);
      if (!cfgAutoHl || correctList.length === 0) return;
      const pageChoices = cachedPageChoices || findPageChoiceElements();
      if (!pageChoices.length) return;
      const matchedMap = mapChoicesToSlide(slide, pageChoices);
      if (hasFullSlideDeck || !slide.choices?.some(c => c?.el)) {
        document.querySelectorAll('[' + PAGE_ATTR + ']').forEach(el => {
          if (!matchedMap.has(el)) el.removeAttribute(PAGE_ATTR);
        });
      }
      for (const [elmt, matchIdx] of matchedMap.entries()) {
        const isCorrect = correctList.includes(matchIdx);
        elmt.setAttribute(PAGE_ATTR, isCorrect ? 'correct' : 'wrong');
      }
    }

    /* -- ROBUST SINGLE-ACTION-PER-ATTEMPT SELECTION (NEVER DOUBLE-CLICKS OR UNCHECKS) -- */
    function selectChoiceElement(choiceEl, opts = {}) {
      if (!choiceEl || !document.body.contains(choiceEl)) return false;

      const attemptNum = opts.attemptNum || 0;
      const toggle = (choiceEl.matches && choiceEl.matches('[role="radio"], [role="checkbox"], .appsMaterialWizToggleRadiogroupEl, .quantumWizTogglePapermergecheckboxEl')) ? choiceEl :
        (choiceEl.querySelector ? choiceEl.querySelector('[role="radio"], [role="checkbox"], .appsMaterialWizToggleRadiogroupEl, .quantumWizTogglePapermergecheckboxEl') : null);
      const input = (choiceEl.matches && choiceEl.matches('input[type="radio"], input[type="checkbox"]')) ? choiceEl :
        (choiceEl.querySelector ? choiceEl.querySelector('input[type="radio"], input[type="checkbox"]') : null);
      const btn = (choiceEl.matches && choiceEl.matches('button, [role="button"]')) ? choiceEl :
        (choiceEl.querySelector ? choiceEl.querySelector('button, [role="button"]') : null);

      function checkStatus() {
        return (toggle && (toggle.getAttribute('aria-checked') === 'true' || toggle.classList.contains('isChecked'))) ||
          (input && input.checked) ||
          (btn && (btn.getAttribute('aria-pressed') === 'true' || btn.getAttribute('aria-checked') === 'true')) ||
          (choiceEl.getAttribute && (choiceEl.getAttribute('aria-checked') === 'true' || choiceEl.getAttribute('aria-pressed') === 'true' || choiceEl.getAttribute('aria-selected') === 'true')) ||
          (choiceEl.querySelector && choiceEl.querySelector('[aria-checked="true"], [aria-pressed="true"]') !== null) ||
          (choiceEl.classList && (choiceEl.classList.contains('selected') || choiceEl.classList.contains('checked') || choiceEl.classList.contains('is-selected')));
      }

      // CRITICAL FOR CHECKBOXES: IF ALREADY CHECKED, NEVER CLICK AGAIN!
      if (checkStatus()) {
        return true;
      }

      // A. One-shot button (Kahoot, Quizizz, Blooket, Quizlet): click ONCE and do not re-click
      if (opts.isButtonOnly && !input && !toggle) {
        const targetBtn = btn || choiceEl;
        dispatchReactClick(targetBtn, undefined, { forceEnable: true, reactFallback: attemptNum >= 1 });
        return true;
      }

      // B. Standard HTML <input type="radio" | "checkbox"> — ONE action per attempt
      if (input) {
        if (attemptNum === 0) {
          const r = input.getBoundingClientRect();
          const clickTarget = (r.width >= 4 && r.height >= 4) ? input : (input.closest('label') || choiceEl);
          dispatchReactClick(clickTarget);
        } else {
          try {
            input.checked = true;
            input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
            input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
          } catch { }
        }
        return checkStatus();
      }

      // C. ARIA / Google Forms Polymer toggle ([role="radio"], [role="checkbox"]) — ONE action per attempt
      const primary = toggle || btn || choiceEl;
      if (attemptNum === 0) {
        dispatchReactClick(primary, undefined, { forceEnable: true });
      } else if (attemptNum === 1) {
        const alt = choiceEl !== primary ? choiceEl : primary;
        dispatchReactClick(alt, undefined, { forceEnable: true, reactFallback: !toggle });
      } else {
        try {
          primary.focus({ preventScroll: true });
          primary.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true, composed: true }));
          primary.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true, composed: true }));
        } catch { }
      }

      return checkStatus();
    }

    /* -- DROPDOWN OPTION SELECTOR (GOOGLE FORMS [role="listbox"]) -- */
    function selectDropdownOption(listboxEl, answerText) {
      if (!listboxEl || !document.body.contains(listboxEl) || !answerText) return false;
      if (listboxEl.dataset.mcDdBusy === '1') return false;
      listboxEl.dataset.mcDdBusy = '1';

      dispatchReactClick(listboxEl, undefined, { forceEnable: true });

      setTimeout(() => {
        try {
          const cleanTarget = norm(answerText);
          const allOpts = Array.from(document.querySelectorAll('[role="option"]'))
            .filter(o => !host.contains(o) && isElementVisuallyVisible(o));
          let matchOpt = allOpts.find(o => {
            const t = norm(o.innerText || o.textContent || o.getAttribute('data-value') || '');
            return t && (t === cleanTarget || t.includes(cleanTarget) || cleanTarget.includes(t));
          });
          if (!matchOpt) {
            const innerOpts = Array.from(listboxEl.querySelectorAll('[role="option"]'));
            matchOpt = innerOpts.find(o => {
              const t = norm(o.innerText || o.textContent || o.getAttribute('data-value') || '');
              return t && (t === cleanTarget || t.includes(cleanTarget) || cleanTarget.includes(t));
            });
          }
          if (matchOpt) {
            dispatchReactClick(matchOpt, undefined, { forceEnable: true });
            listboxEl.setAttribute(PAGE_ATTR, 'correct');
          }
        } finally {
          setTimeout(() => { try { delete listboxEl.dataset.mcDdBusy; } catch { } }, 300);
        }
      }, 170);

      return true;
    }

    /* -- OPEN QUESTION INPUT FILLER (GOOGLE FORMS, KAHOOT, QUIZIZZ, CANVAS, LMS, TEXTAREAS, CONTENTEDITABLE) -- */
    function fillOpenQuestionInput(inputEl, answerText) {
      if (!inputEl || !answerText) return;
      try {
        const realInput = (inputEl.matches && (inputEl.matches('input, textarea') || inputEl.isContentEditable || inputEl.getAttribute?.('contenteditable') === 'true'))
          ? inputEl
          : (inputEl.querySelector ? inputEl.querySelector('input.whsOnd, textarea.KHxj8b, input[type="text"], input[type="number"], textarea, [contenteditable="true"]') : null) || inputEl;
        if (!realInput || !document.body.contains(realInput)) return;

        if (realInput.isContentEditable || realInput.getAttribute?.('contenteditable') === 'true') {
          realInput.focus({ preventScroll: true });
          realInput.textContent = answerText;
          try {
            realInput.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, data: answerText, inputType: 'insertText' }));
          } catch {
            realInput.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
          }
          realInput.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
          realInput.setAttribute(PAGE_ATTR, 'correct');
          realInput.blur();
          return;
        }

        const marker = 'mc-in-' + Math.random().toString(36).slice(2);
        realInput.setAttribute('data-mc-input-target', marker);
        realInput.focus({ preventScroll: true });

        const proto = realInput.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        const setVal = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        if (setVal) {
          setVal.call(realInput, answerText);
        } else {
          realInput.value = answerText;
        }

        realInput.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        realInput.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        realInput.setAttribute(PAGE_ATTR, 'correct');

        // Also trigger MAIN world bridge targeting ONLY this exact input element via DOM attribute
        sendMainCommand({
          action: 'SET_INPUT',
          selector: `[data-mc-input-target="${marker}"]`,
          value: answerText,
          submit: false
        });

        realInput.blur();
        setTimeout(() => {
          try { realInput.removeAttribute('data-mc-input-target'); } catch { }
        }, 500);
      } catch (e) {
        console.warn('[AQC-47] fillOpenQuestionInput error:', e);
      }
    }

    /* -- DIRECT-DOM AUTO-ANSWER EXECUTOR (WITH CENTRAL COOLDOWN) -- */
    function isSingleQuestionAutoBlocked(slides = allSlides) {
      return (slides || []).filter(s => s && !s.isInfo).length === 1;
    }

    function autoAnswerDirectSlide(slide) {
      if (!slide || slide.isInfo || slide.hasAutoSelected) return true;
      if (isSingleQuestionAutoBlocked()) return false;

      const now = Date.now();
      if (slide._lastClickTime && now - slide._lastClickTime < 380) return false;
      slide._lastClickTime = now;

      // 1. Open question (autofill only - NEVER auto-submit so user can review first)
      if (slide.isOpenQuestion && slide.answerText) {
        const inp = (slide.inputEl && document.body.contains(slide.inputEl)) ? slide.inputEl : null;
        if (inp) {
          fillOpenQuestionInput(inp, slide.answerText);
          slide.hasAutoSelected = true;
          showPageBanner('Auto-filled (check & submit manually)', 'check');
          return true;
        }
        return false;
      }

      // 2. Dropdown question
      if (slide.isDropdown && slide.correctText && slide.listboxEl && document.body.contains(slide.listboxEl)) {
        selectDropdownOption(slide.listboxEl, slide.correctText);
        slide.hasAutoSelected = true;
        showPageBanner(`Auto-selected: ${slide.correctText}`, 'check');
        return true;
      }

      // 3. Multiple choice / Checkbox / Button quiz
      const correctList = Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0 ? slide.correctIndices :
        (slide.correctIndex != null ? [slide.correctIndex] : []);
      if (correctList.length === 0 || !slide.choices) return false;

      const attemptNum = slide._clickAttempts || 0;
      let allChecked = true;
      for (const ci of correctList) {
        const choice = slide.choices[ci];
        const targetEl = (choice?.clickEl && document.body.contains(choice.clickEl)) ? choice.clickEl : choice?.el;
        if (targetEl && document.body.contains(targetEl)) {
          const isChecked = selectChoiceElement(targetEl, { isButtonOnly: !!slide.isButtonOnly, attemptNum });
          if (!isChecked) allChecked = false;
        } else {
          allChecked = false;
        }
      }

      if (allChecked) {
        slide.hasAutoSelected = true;
        const lettersStr = correctList.map(ci => String.fromCharCode(65 + ci)).join(', ');
        showPageBanner(`Auto-selected ${lettersStr}`, 'check');
        const sIdx = allSlides.indexOf(slide);
        const card = sh.querySelector(`.card[data-slide-idx="${sIdx}"]`);
        if (card) {
          const rows = card.querySelectorAll('.choice');
          correctList.forEach(ci => { if (rows[ci]) rows[ci].classList.add('auto-selected'); });
        }
        if (cfgAutoSub && slide.submitSelector) {
          afkSetTimeout(() => {
            const sBtn = document.querySelector(slide.submitSelector);
            if (sBtn && !host.contains(sBtn)) dispatchReactClick(sBtn, undefined, { forceEnable: true });
          }, 160);
        }
      } else {
        slide._clickAttempts = attemptNum + 1;
        if (slide._clickAttempts >= 3) slide.hasAutoSelected = true;
      }
      return allChecked;
    }

    /* -- RELIABLE CHOICE SELECTION (MENTIMETER / INDIRECT SLIDES) -- */
    function resolveClickableTarget(el, allMatchedEls) {
      if (!el) return el;
      if (el.matches?.('button, [role="button"], [role="radio"], [role="checkbox"], input[type="radio"], input[type="checkbox"]')) {
        return el;
      }
      const ancestorBtn = el.closest?.('button, [role="button"]');
      if (ancestorBtn) {
        const containsOtherChoice = Array.isArray(allMatchedEls) && allMatchedEls.some(other => other !== el && ancestorBtn.contains(other));
        if (!containsOtherChoice) return ancestorBtn;
      }
      const innerCtrl = el.querySelector?.('button, [role="button"], input[type="radio"], input[type="checkbox"]');
      if (innerCtrl) return innerCtrl;
      return el;
    }

    function attemptChoiceSelection(slide, attemptCount, targetDelayMs, detectedAt, cachedPageChoices) {
      if (!cfgAutoSel || slide.hasAutoSelected || slide._isSelecting) return;
      if (isSingleQuestionAutoBlocked()) return;
      if (activeSlideOnScreen && activeSlideOnScreen !== slide) return;

      const correctList = Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0 ? slide.correctIndices :
        (slide.correctIndex != null ? [slide.correctIndex] : []);
      if (correctList.length === 0) return;

      const freshChoices = cachedPageChoices || findPageChoiceElements();
      const map = mapChoicesToSlide(slide, freshChoices);
      const targets = [];

      for (const ci of correctList) {
        let elForCi = null;
        for (const [el, idx] of map.entries()) {
          if (idx === ci) { elForCi = el; break; }
        }
        if (elForCi) targets.push({ ci, el: elForCi });
      }

      if (targets.length === 0) {
        if (attemptCount < 60) afkSetTimeout(() => attemptChoiceSelection(slide, attemptCount + 1, targetDelayMs, detectedAt), 8);
        return;
      }

      const allMatchedEls = Array.from(map.keys());
      const primaryTarget = targets[0].el;
      if (!primaryTarget || !isElementVisuallyVisible(primaryTarget)) {
        if (attemptCount < 60) afkSetTimeout(() => attemptChoiceSelection(slide, attemptCount + 1, targetDelayMs, detectedAt), 8);
        return;
      }

      const firstBtn = resolveClickableTarget(primaryTarget, allMatchedEls);
      if (firstBtn.hasAttribute('disabled') || firstBtn.getAttribute('aria-disabled') === 'true' || firstBtn.disabled) {
        if (attemptCount < 60) {
          afkSetTimeout(() => attemptChoiceSelection(slide, attemptCount + 1, targetDelayMs, detectedAt), 8);
          return;
        }
      }

      if (!document.hidden) {
        const r = firstBtn.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) {
          try { firstBtn.scrollIntoView({ behavior: 'instant', block: 'nearest' }); } catch { }
        }
      }

      slide._isSelecting = true;

      const excludedChoiceEls = new Set(allMatchedEls);
      targets.forEach(t => {
        excludedChoiceEls.add(t.el);
        excludedChoiceEls.add(resolveClickableTarget(t.el, allMatchedEls));
      });

      function executeClickAction(useReactFallback) {
        for (const t of targets) {
          if (cfgAutoHl) {
            try { t.el.setAttribute(PAGE_ATTR, 'correct'); } catch { }
          }
          const btn = resolveClickableTarget(t.el, allMatchedEls);
          if (isButtonItselfSelected(btn) || isButtonItselfSelected(t.el)) continue;
          const domSnippet = (t.el.innerText || t.el.textContent || '').trim().slice(0, 60);
          console.log(`[J.S.T.S.Q] Clicking Choice ${String.fromCharCode(65 + t.ci)} -> "${domSnippet}"`);
          dispatchReactClick(btn, t.ci, { forceEnable: true, reactFallback: useReactFallback });
        }
      }

      // First attempt uses clean native click; retries enable React Fiber fallback
      const firedAt = performance.now();
      executeClickAction(false);
      if (cfgAutoSub && !slide.isMultiSelect) trySubmit(0, excludedChoiceEls);

      const startRef = detectedAt || slide._optionsDetectedAt || firedAt;
      const clickElapsedMs = Math.max(0, firedAt - startRef);

      let verifyAttempts = 0;
      function verifySelectionLoop() {
        verifyAttempts++;
        const allSelected = targets.every(t => {
          const btn = resolveClickableTarget(t.el, allMatchedEls);
          return isButtonItselfSelected(btn) || isButtonItselfSelected(t.el);
        }) || isPageAlreadySubmitted();
        if (allSelected || verifyAttempts >= 12) {
          slide._isSelecting = false;
          slide.hasAutoSelected = true;

          const lettersStr = correctList.map(ci => String.fromCharCode(65 + ci)).join(', ');
          const answerTitle = correctList.map(ci => slide.choices[ci]?.text || '').join(', ');
          const targetLabel = formatDelayMs(targetDelayMs != null ? targetDelayMs : 0);
          showPageBanner(`Auto-selected Choice ${lettersStr} (${formatDelayMs(clickElapsedMs)} · target ${targetLabel}): ${answerTitle}`, 'check');

          const sIdx = allSlides.indexOf(slide);
          const card = sh.querySelector(`.card[data-slide-idx="${sIdx}"]`);
          if (card) {
            const rows = card.querySelectorAll('.choice');
            correctList.forEach(ci => { if (rows[ci]) rows[ci].classList.add('auto-selected'); });
          }

          if (cfgAutoSub) {
            trySubmit(0, excludedChoiceEls);
            afkSetTimeout(() => trySubmit(0, excludedChoiceEls), 30);
          }
        } else {
          executeClickAction(verifyAttempts >= 2);
          afkSetTimeout(verifySelectionLoop, 25);
        }
      }
      afkSetTimeout(verifySelectionLoop, 25);
    }

    function trySubmit(retryCount = 0, excludedEls = null) {
      if (!cfgAutoSub) return;
      // NEVER auto-submit open-ended / free-text questions (autofill only so user can review first)
      if (isOpenEndedSlide(activeSlideOnScreen)) return;
      // NEVER auto-submit multi-question forms
      const h = window.location.hostname.toLowerCase();
      if (
        (h.includes('docs.google.com') && window.location.pathname.includes('/forms')) ||
        h.includes('forms.office.com') ||
        h.includes('forms.cloud.microsoft') ||
        document.querySelector('.question_holder, .que, .takeQuestionDiv') ||
        (!hasFullSlideDeck && allSlides.filter(s => !s.isInfo && !s.isSingleQuestionLive).length > 1)
      ) {
        return;
      }

      const activeChoicesNorm = new Set(
        (activeSlideOnScreen?.choices || [])
          .map(c => normStrict(typeof c === 'string' ? c : (c?.text || '')))
          .filter(Boolean)
      );

      const btns = Array.from(document.querySelectorAll('button, [role="button"], input[type="submit"]'))
        .filter(b => !host.contains(b) && isElementVisuallyVisible(b));
      let submitted = false;
      for (const b of btns) {
        if (b.closest('header, nav, [role="banner"]')) continue;
        if (b.hasAttribute(PAGE_ATTR) || b.closest(`[${PAGE_ATTR}]`) || b.querySelector(`[${PAGE_ATTR}]`)) continue;
        if (b.matches('[data-testid*="choice"], [data-testid*="option"], [data-testid*="answer"], [data-functional-selector*="answer"], [role="radio"], [role="checkbox"], [role="option"]')) continue;
        if (excludedEls) {
          let isExcluded = false;
          for (const ex of excludedEls) {
            if (ex && (ex === b || b.contains(ex) || ex.contains(b))) { isExcluded = true; break; }
          }
          if (isExcluded) continue;
        }

        const t = (b.textContent || b.value || '').trim().toLowerCase();
        if (activeChoicesNorm.has(normStrict(t))) continue;

        const testId = (b.getAttribute('data-testid') || '').toLowerCase();
        const funcSel = (b.getAttribute('data-functional-selector') || '').toLowerCase();
        const ariaLabel = (b.getAttribute('aria-label') || '').toLowerCase();
        const attrTextMatch = /^(?:submit|vote|submit\s+answer|submit\s+vote|confirm|confirm\s+answer|send\s+answer|отправить|подтвердить|голосовать)$/i.test(t);
        const attrMeta = `${testId} ${funcSel} ${ariaLabel}`;
        const explicitMetaMatch = /(?:^|[-_\s])(submit|vote|confirm)(?:$|[-_\s])/i.test(attrMeta) &&
          !/(?:choice|option|answer-\d)/i.test(attrMeta);
        const explicitHtmlSubmit = b.tagName === 'INPUT'
          ? (b.getAttribute('type') || '').toLowerCase() === 'submit'
          : (b.getAttribute('type') || '').toLowerCase() === 'submit';

        if (attrTextMatch || explicitMetaMatch || explicitHtmlSubmit) {
          dispatchReactClick(b, undefined, { forceEnable: true });
          console.log('[AQC-47] Auto-submitted answer');
          submitted = true;
          break;
        }
      }
      if (!submitted && retryCount < 6) {
        setTimeout(() => trySubmit(retryCount + 1, excludedEls), 50);
      }
    }


    /* -- AUTO-FILL QUIZ PLAYER NAME & JOIN LOBBY -- */





    let hasAutoFilledQuizName = false;

    const LOBBY_NAME_DOMAINS = [
      'menti.com', 'kahoot.it', 'quizizz.com', 'wayground.com',
      'blooket.com', 'gimkit.com', 'ahaslides.com', 'sli.do', 'slido.com', 'wooclap.com'
    ];

    function checkAndFillQuizName() {
      if (!isAQCActive) return;
      if (!cfgAutoName || !cfgPlayerName) return;
      const hostLower = window.location.hostname.toLowerCase();
      if (!LOBBY_NAME_DOMAINS.some(d => hostLower.includes(d))) return;

      const NAME_SELECTORS = [
        'input[data-testid="quiz-player-name"]',
        'input[data-functional-selector="username-input"]',
        'input[data-testid="enter-name-input"]',
        'input#quiz-name',
        'input[name="quiz-name"]',
        'input[data-testid*="player-name"]',
        'input[data-testid*="quiz-name"]',
        'input[placeholder*="name" i]',
        'input[aria-label*="name" i]'
      ].join(',');

      const allInputs = Array.from(document.querySelectorAll(NAME_SELECTORS))
        .filter(inp => !host.contains(inp) && isElementVisuallyVisible(inp));

      if (!allInputs.length) {
        if (hasAutoFilledQuizName && !document.querySelector(NAME_SELECTORS)) {
          hasAutoFilledQuizName = false;
        }
        return;
      }

      const input = allInputs[0];

      if (hasAutoFilledQuizName && input.dataset.mcFilled === cfgPlayerName) {
        return;
      }

      const currentVal = (input.value || '').trim();
      const needsChange = (currentVal !== cfgPlayerName);

      if (needsChange) {
        console.log(`[AQC-47] Auto-filling quiz name "${cfgPlayerName}" (was "${currentVal}")`);

        try { input.focus(); } catch (e) { }

        if (input.hasAttribute('disabled') || input.disabled) {
          input.removeAttribute('disabled');
          try { input.disabled = false; } catch (e) { }
        }

        // 1. Native prototype setter to bypass React controlled component barrier
        try {
          const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
          if (nativeSetter) nativeSetter.call(input, cfgPlayerName);
          else input.value = cfgPlayerName;
        } catch (e) {
          input.value = cfgPlayerName;
        }

        // 2. Dispatch React-compatible events
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));

        // 3. Trigger via MAIN world bridge using DOM attribute command
        const nameMarker = 'mc-name-' + Math.random().toString(36).slice(2);
        try { input.setAttribute('data-mc-input-target', nameMarker); } catch { }
        sendMainCommand({
          action: 'SET_INPUT',
          selector: `[data-mc-input-target="${nameMarker}"]`,
          value: cfgPlayerName,
          submit: true
        });
        setTimeout(() => { try { input.removeAttribute('data-mc-input-target'); } catch { } }, 500);

        input.dataset.mcFilled = cfgPlayerName;
        showPageBanner(`Auto-entered Quiz Name: ${cfgPlayerName}`, 'user');
        showToast(`Auto-entered Quiz Name: ${cfgPlayerName}`, 'user');
      }

      // Find the join / submit button
      const form = input.closest('form');
      let submitBtn = document.querySelector('button[data-testid="quiz-player-form-submit"], button[data-functional-selector="join-button-username"], button[data-testid="start-game-button"]');
      if (!submitBtn && form) {
        submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('button');
      }
      if (!submitBtn) {
        const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
          .filter(b => !host.contains(b) && isElementVisuallyVisible(b));
        for (const b of btns) {
          const t = (b.textContent || '').trim().toLowerCase();
          if (t === 'join quiz' || t === 'join' || t === 'enter quiz' || t === 'ready' || t === 'go!' || t === 'go' || t === 'participate') {
            submitBtn = b;
            break;
          }
        }
      }

      if (submitBtn) {
        afkSetTimeout(() => {
          if (submitBtn.hasAttribute('disabled') || submitBtn.disabled) {
            submitBtn.removeAttribute('disabled');
            try { submitBtn.disabled = false; } catch (e) { }
          }
          console.log('[J.S.T.S.Q] Submitting quiz name form');
          dispatchReactClick(submitBtn);
          hasAutoFilledQuizName = true;
        }, 180);
      } else if (form) {
        afkSetTimeout(() => {
          try {
            form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
            hasAutoFilledQuizName = true;
          } catch (e) { }
        }, 180);
      }
    }

    /* -- EXACT DRIFT-COMPENSATED SCHEDULER & SYNC -- */
    function isSlideSolved(slide) {
      if (!slide || slide.isInfo) return true;
      if (slide.isOpenQuestion) return !!slide.answerText;
      return (Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0) || slide.correctIndex != null;
    }

    function scheduleExactAutoAnswer(slide, detectedAt, targetDelayMs, onFire) {
      if (isSingleQuestionAutoBlocked()) return;
      const targetTime = detectedAt + targetDelayMs;
      const remaining = targetTime - performance.now();

      if (remaining <= 0) {
        slide.slideTimerFired = true;
        slide.onSlideTimer = null;
        onFire();
        return;
      }

      if (remaining <= 4) {
        while (performance.now() < targetTime && (targetTime - performance.now()) <= 4.5) { /* bounded spin */ }
        slide.slideTimerFired = true;
        slide.onSlideTimer = null;
        onFire();
        return;
      }

      const coarseMs = Math.max(0, Math.floor(remaining - 4));
      slide.onSlideTimer = afkSetTimeout(() => {
        slide.onSlideTimer = null;
        if (!isAQCActive || !cfgAutoSel || isSingleQuestionAutoBlocked() || slide.hasAutoSelected) return;
        while (performance.now() < targetTime && (targetTime - performance.now()) <= 5) { /* bounded spin */ }
        slide.slideTimerFired = true;
        onFire();
      }, coarseMs);
    }

    function syncPageHighlightAndSelect(eventTimestamp) {
      if (!isAQCActive) return;
      const singleItemGuard = isSingleQuestionAutoBlocked();
      const allowAutoSelect = cfgAutoSel && !singleItemGuard;
      const nowPerf = eventTimestamp || performance.now();
      checkAndFillQuizName();

      // Cache DOM choice lookup once per sync pass
      const cachedPageChoices = findPageChoiceElements();
      const current = detectActiveSlide(cachedPageChoices);
      if (current && activeSlideOnScreen && activeSlideOnScreen !== current) {
        if (activeSlideOnScreen.onSlideTimer) {
          afkClearTimeout(activeSlideOnScreen.onSlideTimer);
          activeSlideOnScreen.onSlideTimer = null;
        }
        // Only clear highlights if there are no direct slide elements (single-slide presentations like Mentimeter)
        const hasDirectElements = allSlides.some(s => s.choices?.[0]?.el && document.body.contains(s.choices[0].el));
        if (!hasDirectElements) clearPageHighlights();
      }
      if (current) activeSlideOnScreen = current;
      updateActiveSlideUI();

      injectPageStyle();

      // 1. APPLY ON-PAGE HIGHLIGHTS AND SELECTIONS TO ALL SOLVED SLIDES WITH DIRECT DOM ELEMENTS
      // Highlighting and auto-selection are independent so turning off highlight never blocks auto-answering!
      let anyDirectHighlighted = false;

      for (const slide of allSlides) {
        if (slide.isInfo) continue;

        // Open questions: highlight & fill input
        if (slide.isOpenQuestion) {
          if (slide.inputEl && document.body.contains(slide.inputEl)) {
            if (cfgAutoHl) {
              anyDirectHighlighted = true;
              if (slide.answerText) slide.inputEl.setAttribute(PAGE_ATTR, 'correct');
            }
            if (allowAutoSelect && slide.answerText && !slide.hasAutoSelected) {
              autoAnswerDirectSlide(slide);
            }
          }
          continue;
        }

        const correctList = Array.isArray(slide.correctIndices) && slide.correctIndices.length > 0 ? slide.correctIndices :
          (slide.correctIndex != null ? [slide.correctIndex] : []);
        if (correctList.length === 0) continue;

        // Dropdown [role="listbox"]
        if (slide.isDropdown && slide.listboxEl && document.body.contains(slide.listboxEl)) {
          if (cfgAutoHl) {
            anyDirectHighlighted = true;
            slide.listboxEl.setAttribute(PAGE_ATTR, 'correct');
          }
          if (allowAutoSelect && !slide.hasAutoSelected) {
            autoAnswerDirectSlide(slide);
          }
          continue;
        }

        // Multiple choice / checkbox / button options with direct DOM elements
        let hasDirect = false;
        for (let i = 0; i < slide.choices.length; i++) {
          const c = slide.choices[i];
          if (c?.el && document.body.contains(c.el)) {
            hasDirect = true;
            if (cfgAutoHl) {
              anyDirectHighlighted = true;
              const isCorrect = correctList.includes(i);
              c.el.setAttribute(PAGE_ATTR, isCorrect ? 'correct' : 'wrong');
            }
          }
        }

        if (hasDirect && allowAutoSelect && !slide.hasAutoSelected) {
          // Timed live single-question quizzes (Kahoot, Quizizz, Blooket, etc.) respect speed delay preset
          if (slide.isSingleQuestionLive && !slide.slideTimerFired) {
            if (!slide._optionsDetectedAt) slide._optionsDetectedAt = nowPerf;
            if (!slide.onSlideTimer) {
              const minD = Math.max(0, parseDelayMs(cfgDelayMin, 50));
              const maxD = Math.max(minD, parseDelayMs(cfgDelayMax, minD));
              const delayMs = (minD === maxD) ? minD : (minD + Math.random() * (maxD - minD));
              slide.slideDelayMs = delayMs;
              slide.slideDelaySec = (delayMs / 1000).toFixed(2);

              if (delayMs > 25) {
                const lettersStr = correctList.map(ci => String.fromCharCode(65 + ci)).join(', ');
                showPageBanner(`Choice ${lettersStr} auto-selecting in ${formatDelayMs(delayMs)}...`, 'clock');
              }

              scheduleExactAutoAnswer(slide, slide._optionsDetectedAt, delayMs, () => {
                if (isAQCActive && allowAutoSelect && !slide.hasAutoSelected) {
                  autoAnswerDirectSlide(slide);
                }
              });
            }
          } else {
            autoAnswerDirectSlide(slide);
          }
        }
      }

      if (!activeSlideOnScreen) {
        if (!anyDirectHighlighted && !cfgAutoHl) clearPageHighlights();
        return;
      }

      const slideToUse = activeSlideOnScreen;

      // Auto-retry solving if multiple interactive slides exist and current one is still unsolved for this signature
      if (!singleItemGuard && !isSlideSolved(slideToUse) && !solving && lastDomSignature && lastAutoSolveSig !== lastDomSignature) {
        ensureApiKeyLoaded(getCurrentProvider()).then(k => {
          if (k && !singleItemGuard && !solving && lastAutoSolveSig !== lastDomSignature) runSolver();
        });
      }

      // Direct-DOM slides (Kahoot, Google Forms, Quizizz, LMS, MS Forms) were already handled above;
      // NEVER let them fall through into Mentimeter's indirect attemptChoiceSelection() loop!
      const slideUsesDirectDom = slideToUse.isDropdown ||
        (slideToUse.isOpenQuestion && slideToUse.inputEl && document.body.contains(slideToUse.inputEl)) ||
        (slideToUse.choices && slideToUse.choices.some(c => c?.el && document.body.contains(c.el)));
      if (slideUsesDirectDom) return;

      const activeCorrectList = Array.isArray(slideToUse.correctIndices) && slideToUse.correctIndices.length > 0 ? slideToUse.correctIndices :
        (slideToUse.correctIndex != null ? [slideToUse.correctIndex] : []);
      const hasCorrectAnswer = (activeCorrectList.length > 0) || (slideToUse.isOpenQuestion && !!slideToUse.answerText);

      if (!hasCorrectAnswer) {
        if (!anyDirectHighlighted) clearPageHighlights();
        if (!singleItemGuard && !slideToUse.solvingAI) ensureApiKeyLoaded(getCurrentProvider()).then(key => { if (key && !singleItemGuard && !hasCorrectAnswer && !slideToUse.solvingAI) solveSingleSlide(slideToUse); });
        return;
      }

      if (slideToUse.isOpenQuestion) {
        let openTarget = (slideToUse.inputEl && document.body.contains(slideToUse.inputEl)) ? slideToUse.inputEl : null;
        if (!openTarget) {
          const candidates = Array.from(document.querySelectorAll('textarea, input[type="text"], input[type="number"], [contenteditable="true"][role="textbox"]'))
            .filter(el => !host.contains(el) && isElementVisuallyVisible(el) && !el.closest('header, nav, [role="banner"]'));
          openTarget = candidates.find(el => !/(?:search|name|email|login|password)/i.test((el.placeholder || '') + ' ' + (el.getAttribute?.('aria-label') || '') + ' ' + (el.getAttribute?.('data-testid') || ''))) || null;
          if (openTarget) slideToUse.inputEl = openTarget;
        }
        if (openTarget && document.body.contains(openTarget)) {
          if (cfgAutoHl) openTarget.setAttribute(PAGE_ATTR, 'correct');
          if (allowAutoSelect && !slideToUse.hasAutoSelected) {
            fillOpenQuestionInput(openTarget, slideToUse.answerText);
            slideToUse.hasAutoSelected = true;
            showPageBanner('Auto-filled (check & submit manually)', 'check');
          }
        }
        return;
      }

      // CRITICAL REQUIREMENT: START AUTOPICK ONLY WHEN OPTIONS LIST IS VISUALLY APPEARED ON THE PAGE!
      const optionsVisible = areOptionsVisuallyAppeared(slideToUse, cachedPageChoices);
      if (!optionsVisible) {
        if (slideToUse.onSlideTimer) {
          afkClearTimeout(slideToUse.onSlideTimer);
          slideToUse.onSlideTimer = null;
        }
        slideToUse.slideTimerFired = false;
        slideToUse._optionsDetectedAt = null;
        return;
      }

      if (!slideToUse._optionsDetectedAt) slideToUse._optionsDetectedAt = nowPerf;

      // 1b. Single slide presentation highlight fallback (e.g. Mentimeter without direct elements)
      if (cfgAutoHl && !anyDirectHighlighted) applySlideHighlights(slideToUse, cachedPageChoices);
      else if (!cfgAutoHl) clearPageHighlights();

      // 2. START AUTOPICK CLICK WITH EXACT TIMING
      if (allowAutoSelect && !slideToUse.hasAutoSelected) {
        if (!slideToUse.slideTimerFired) {
          if (!slideToUse.onSlideTimer) {
            const minD = Math.max(0, parseDelayMs(cfgDelayMin, 50));
            const maxD = Math.max(minD, parseDelayMs(cfgDelayMax, minD));
            const delayMs = (minD === maxD) ? minD : (minD + Math.random() * (maxD - minD));
            slideToUse.slideDelayMs = delayMs;
            slideToUse.slideDelaySec = (delayMs / 1000).toFixed(2);

            if (delayMs > 25) {
              const letter = String.fromCharCode(65 + slideToUse.correctIndex);
              showPageBanner(`Choice ${letter} auto-selecting in ${formatDelayMs(delayMs)}...`, 'clock');
            }

            let firedSync = true;
            scheduleExactAutoAnswer(slideToUse, slideToUse._optionsDetectedAt, delayMs, () => {
              if (allowAutoSelect && !slideToUse.hasAutoSelected) {
                attemptChoiceSelection(slideToUse, 0, delayMs, slideToUse._optionsDetectedAt, firedSync ? cachedPageChoices : null);
              }
            });
            firedSync = false;
          }
        }
        else {
          const targetMs = slideToUse.slideDelayMs != null ? slideToUse.slideDelayMs : parseDelayMs(cfgDelayMin, 50);
          attemptChoiceSelection(slideToUse, 0, targetMs, slideToUse._optionsDetectedAt, cachedPageChoices);
        }
      }
    }

    /* -- ANSWER PARSER (HANDLES ALL FORMATS LIKE **A**, A), A, ETC) -- */
    function parseLettersFromAIResponse(rawText, choices) {
      if (!rawText) return [];
      const up = rawText.trim().toUpperCase();

      // Find all uppercase letters A-H that appear as answers (e.g. "A, B, C", "A and B", "Answers: A, C")
      const letterMatches = up.match(/\b([A-H])\b/g);
      if (letterMatches && letterMatches.length > 0) {
        return Array.from(new Set(letterMatches));
      }

      // Check choice text matching
      const found = [];
      const cleanUp = up.toLowerCase().replace(/[^a-z0-9]/g, ' ');
      for (let i = 0; i < choices.length; i++) {
        const raw = typeof choices[i] === 'string' ? choices[i] : (choices[i]?.text || '');
        const chText = raw.toLowerCase().replace(/^[a-h][).\s:-]+/i, '').replace(/[^a-z0-9]/g, ' ').trim();
        if (chText && cleanUp.includes(chText)) {
          found.push(String.fromCharCode(65 + i));
        }
      }
      return Array.from(new Set(found));
    }

    function parseLetterFromAIResponse(rawText, choices) {
      if (!rawText) return null;
      const up = rawText.trim().toUpperCase();

      // 1. Direct single letter A-H
      if (/^[A-H]$/.test(up)) return up;

      // 2. Starts with letter: A), A., A -, **A**
      const m1 = up.match(/^[\*\s\"\']*([A-H])(?:\)|\.|\s|\*|\:|$)/);
      if (m1) return m1[1];

      // 3. Contains 'Answer: X' or 'Option X' or '**X**'
      const m2 = up.match(/(?:ANSWER|OPTION|CHOICE|IS|SELECTED|\*\*)\s*[:\-\s\*\(\[]*([A-H])\b/);
      if (m2) return m2[1];

      // 4. Any standalone uppercase letter A-H
      const m3 = up.match(/\b([A-H])\b/);
      if (m3) return m3[1];

      // 5. Match by choice text similarity (supports "Yes", "No", "True", "False", etc)
      const cleanUp = up.toLowerCase().replace(/[^a-z0-9]/g, ' ');
      for (let i = 0; i < choices.length; i++) {
        const rawText = typeof choices[i] === 'string' ? choices[i] : (choices[i]?.text || '');
        const chText = rawText.toLowerCase().replace(/^[a-h][).\s:-]+/i, '').replace(/[^a-z0-9]/g, ' ').trim();
        if (chText && cleanUp.includes(chText)) return String.fromCharCode(65 + i);
      }

      return null;
    }

    let lastSolverError = null;

    function buildSlideQueryText(slide) {
      if (!slide) return '';
      const choiceTxt = Array.isArray(slide.choices)
        ? slide.choices.map(c => c?.text || c || '').join(' ')
        : '';
      return `${slide.question || ''} ${choiceTxt}`.trim();
    }

    function getPageQuizContext(queryText = '', frameContext = '') {
      let title = '';
      let desc = '';

      // 1. Google Forms
      const gTitleEl = document.querySelector('.F9iSGe, .freebirdFormviewerViewHeaderTitle, [role="heading"][aria-level="1"], .M7eMe');
      if (gTitleEl && !host.contains(gTitleEl)) {
        title = (gTitleEl.innerText || gTitleEl.textContent || '').trim();
      }
      const gDescEl = document.querySelector('.freebirdFormviewerViewHeaderDescription, [aria-label*="Form description" i]');
      if (gDescEl && !host.contains(gDescEl)) {
        desc = (gDescEl.innerText || gDescEl.textContent || '').trim();
      }

      // 2. Generic quiz headers
      if (!title) {
        const h1 = document.querySelector('h1, [data-testid*="title"], [data-functional-selector*="title"]');
        if (h1 && !host.contains(h1)) title = (h1.innerText || h1.textContent || '').trim();
      }

      // 3. Document title fallback
      if (!title && document.title) {
        title = document.title
          .replace(/\s*-\s*Google Forms\s*$/i, '')
          .replace(/\s*-\s*Mentimeter\s*$/i, '')
          .replace(/\s*-\s*Kahoot!\s*$/i, '')
          .replace(/\s*-\s*Quizizz\s*$/i, '')
          .trim();
      }

      let baseContext = '';
      if (title && title.length > 3 && !title.toLowerCase().includes('google forms') && !title.toLowerCase().includes('mentimeter')) {
        baseContext = desc ? `${title} (${desc})` : title;
      }

      const cleanFrame = String(frameContext || '').trim();
      const headerParts = [];
      if (cleanFrame) headerParts.push(cleanFrame);
      if (baseContext && baseContext.toLowerCase() !== cleanFrame.toLowerCase()) {
        headerParts.push(baseContext);
      }
      const headerContext = headerParts.join(' - ');
      return headerContext;
    }

    async function getSlideSerializedImages(slide) {
      if (!slide) return [];
      if (Array.isArray(slide.images) && slide.images.length > 0) return slide.images;
      if (Array.isArray(slide.rawImages) && slide.rawImages.length > 0) {
        slide.images = await serializeSlideImages(slide.rawImages);
        slide.imageCount = slide.images.length;
        return slide.images;
      }
      return [];
    }

    async function solveWithVerifiedAI(key, slide, context = '', opts = {}) {
      const images = await getSlideSerializedImages(slide);
      const quizContext = context || getPageQuizContext(buildSlideQueryText(slide), slide.frameContext);
      return await new Promise((resolve) => {
        chrome.runtime.sendMessage({
          type: 'SOLVE_VERIFIED',
          key,
          provider: getCurrentProvider(),
          question: slide.question,
          choices: slide.isOpenQuestion ? [] : (slide.choices || []).map(c => c.text || c),
          isOpen: !!slide.isOpenQuestion,
          isLongAnswer: !!slide.isLongAnswer,
          isMultiSelect: !!slide.isMultiSelect,
          context: quizContext,
          images,
          detailedExplanation: true,
          singlePass: !!opts.singlePass
        }, (res) => {
          if (chrome.runtime.lastError) {
            const msg = chrome.runtime.lastError.message || 'Background connection failed';
            lastSolverError = msg.includes('invalidated')
              ? 'Extension reloaded: please refresh page (F5)'
              : ('Background error: ' + msg);
            resolve(null);
          } else {
            resolve(res || null);
          }
        });
      });
    }

    const solvedAnswersCache = new Map();

    function getSlideCacheKeys(slide) {
      if (!slide || slide.isInfo) return [];
      const keys = [];
      if (slide.qid) keys.push('QID:' + String(slide.qid));
      const qNorm = norm(slide.question || slide.title || '');
      const chNorm = (slide.choices || []).map(c => norm(c?.text || c)).join(',');
      if (qNorm) keys.push(`QC:${qNorm}|${chNorm}|${slide.isOpenQuestion ? 'OPEN' : 'MC'}`);
      return keys;
    }

    function saveSlideToSolvedCache(slide) {
      if (!isSlideSolved(slide)) return;
      const entry = {
        answerText: slide.answerText || null,
        correctIndex: slide.correctIndex ?? null,
        correctIndices: Array.isArray(slide.correctIndices) ? [...slide.correctIndices] : [],
        correctLetters: Array.isArray(slide.correctLetters) ? [...slide.correctLetters] : [],
        correctText: slide.correctText || null,
        verificationBadge: slide.verificationBadge || null,
        verificationReason: slide.verificationReason || '',
        verified: slide.verified
      };
      for (const k of getSlideCacheKeys(slide)) {
        solvedAnswersCache.set(k, entry);
      }
    }

    function clearSlideFromSolvedCache(slide) {
      for (const k of getSlideCacheKeys(slide)) {
        solvedAnswersCache.delete(k);
      }
    }

    function hydrateSlideFromSolvedCache(slide) {
      if (!slide || slide.isInfo || isSlideSolved(slide)) return false;
      for (const k of getSlideCacheKeys(slide)) {
        const cached = solvedAnswersCache.get(k);
        if (!cached) continue;
        if (slide.isOpenQuestion) {
          if (cached.answerText) {
            slide.answerText = cached.answerText;
            slide.verificationBadge = cached.verificationBadge;
            slide.verificationReason = cached.verificationReason || '';
            slide.verified = cached.verified;
            return true;
          }
          continue;
        }
        const chLen = (slide.choices || []).length;
        const validIndices = (cached.correctIndices || []).filter(ci => ci >= 0 && ci < chLen);
        const validIdx = (cached.correctIndex != null && cached.correctIndex >= 0 && cached.correctIndex < chLen)
          ? cached.correctIndex
          : (validIndices[0] ?? null);
        if (validIndices.length > 0 || validIdx != null) {
          slide.correctIndices = validIndices.length > 0 ? validIndices : [validIdx];
          slide.correctIndex = validIdx;
          slide.correctLetters = Array.isArray(cached.correctLetters) ? [...cached.correctLetters] : [];
          slide.correctText = cached.correctText || slide.correctIndices.map(idx => slide.choices[idx]?.text || '').join(', ');
          slide.verificationBadge = cached.verificationBadge;
          slide.verificationReason = cached.verificationReason || '';
          slide.verified = cached.verified;
          return true;
        }
      }
      return false;
    }

    function applyVerifiedResultToSlide(slide, slideIdx, vRes) {
      if (!vRes || !vRes.success) {
        if (vRes?.error) lastSolverError = vRes.error;
        return false;
      }
      slide.verified = !!vRes.verified;
      slide.verificationBadge = vRes.verified
        ? `VERIFIED ${vRes.agreement || '2/3'}`
        : `CHECK ${vRes.agreement || '1/3'}`;
      slide.verificationReason = vRes.reason || '';

      if (slide.isOpenQuestion) {
        if (vRes.answerText) {
          slide.answerText = vRes.answerText;
          markOpenCardAsSolved(slideIdx, vRes.answerText);
          saveSlideToSolvedCache(slide);
          return true;
        }
        return false;
      }

      const letterArr = (Array.isArray(vRes.letters) && vRes.letters.length > 0)
        ? vRes.letters
        : (vRes.letter ? [vRes.letter] : []);
      const indices = [];
      for (const l of letterArr) {
        const cleanL = String(l || '').replace(/[^A-Za-z]/g, '').toUpperCase();
        if (cleanL) {
          const ci = cleanL.charCodeAt(0) - 65;
          if (ci >= 0 && ci < slide.choices.length && !indices.includes(ci)) indices.push(ci);
        }
      }
      if (indices.length > 0) {
        slide.correctIndices = indices;
        slide.correctIndex = indices[0];
        slide.correctLetters = letterArr;
        slide.correctText = indices.map(idx => slide.choices[idx]?.text || '').join(', ');
        markCardAsSolved(slideIdx, indices);
        saveSlideToSolvedCache(slide);
        return true;
      }
      return false;
    }

    /* -- AI SOLVER (BRIDGES TO BACKGROUND SCRIPT TO BYPASS CSP) -- */
    async function solveWithAI(question, choices, isOpen = false, isMultiSelect = false, context = '', images = [], isLongAnswer = false) {
      const provider = getCurrentProvider();
      const key = await ensureApiKeyLoaded(provider);
      if (!key) {
        lastSolverError = `No ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key entered in Settings`;
        return null;
      }

      const quizContext = context || getPageQuizContext();
      const solveType = provider === 'nvidia' ? 'SOLVE_NVIDIA' : 'SOLVE_GEMINI';

      // Try Background Script (runs in extension origin, bypasses page CSP)
      try {
        const bgResponse = await new Promise
          (
            (resolve) => {
              chrome.runtime.sendMessage
                (
                  {
                    type: solveType,
                    key,
                    question,
                    choices,
                    isOpen: !!isOpen,
                    isLongAnswer: !!isLongAnswer,
                    isMultiSelect: !!isMultiSelect,
                    context: quizContext,
                    images: Array.isArray(images) ? images : []
                  }, (res) => {
                    if (chrome.runtime.lastError) {
                      const msg = chrome.runtime.lastError.message || '';
                      if (msg.includes('invalidated')) lastSolverError = 'Extension reloaded: please refresh page (F5)';
                      else lastSolverError = 'Background error: ' + msg;
                      console.warn('[AQC-47] BG runtime error:', msg);
                      resolve(null);
                    }
                    else resolve(res);
                  }
                );
            }
          );

        if (bgResponse) {
          if (bgResponse.success && bgResponse.text) {
            if (isOpen) {
              const clean = bgResponse.text.trim().replace(/^Answer:\s*/i, '').replace(/^[*_~`]+|[*_~`]+$/g, '').trim();
              return clean;
            }
            if (isMultiSelect) {
              const multi = parseLettersFromAIResponse(bgResponse.text, choices);
              if (multi.length > 0) return multi;
            }
            const parsed = parseLetterFromAIResponse(bgResponse.text, choices);
            if (parsed) return isMultiSelect ? [parsed] : parsed;
            lastSolverError = 'AI response format error: ' + bgResponse.text.slice(0, 30);
          }
          else if (bgResponse.error) {
            lastSolverError = bgResponse.error;
            console.warn('[AQC-47] Gemini API error:', bgResponse.error);
          }
        }
      }
      catch (e) {
        lastSolverError = e.message;
        console.warn('[AQC-47] BG Bridge failed:', e);
      }

      return null;
    }

    async function solveSingleSlide(slide) {
      if (slide.solvingAI || (slide.correctIndices && slide.correctIndices.length > 0) || slide.correctIndex != null || (slide.isOpenQuestion && slide.answerText)) return;
      slide.solvingAI = true;
      const slideIdx = allSlides.indexOf(slide);

      const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
      const panelChoices = card?.querySelectorAll('.choice') ?? [];
      panelChoices.forEach(c => c.classList.add('ai-thinking'));

      const openSpin = card?.querySelector('.open-answer-box .ai-spin');
      if (openSpin) openSpin.style.display = 'block';

      const quizContext = getPageQuizContext(buildSlideQueryText(slide), slide.frameContext);
      const provider = getCurrentProvider();

      const key = await ensureApiKeyLoaded(provider);
      if (!key) {
        slide.solvingAI = false;
        panelChoices.forEach(c => c.classList.remove('ai-thinking'));
        if (openSpin) openSpin.style.display = 'none';
        lastSolverError = `No ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key entered in Settings`;
        return;
      }
      const vRes = await solveWithVerifiedAI(key, slide, quizContext);
      slide.solvingAI = false;
      panelChoices.forEach(c => c.classList.remove('ai-thinking'));
      if (openSpin) openSpin.style.display = 'none';
      if (applyVerifiedResultToSlide(slide, slideIdx, vRes)) {
        syncPageHighlightAndSelect();
      }
    }

    let solveGen = 0;
    let lastAutoSolveSig = '';

    async function runSolver(force = false) {
      if (solving && !force && lastAutoSolveSig === lastDomSignature) return;
      if (!force && isSingleQuestionAutoBlocked()) {
        setIconLabel(aiStatus, 'alertTriangle', '1 item found - manual mode (click Solve with AI)', 12);
        return;
      }
      const provider = getCurrentProvider();
      const key = await ensureApiKeyLoaded(provider);
      if (!key) {
        let localSolved = 0;
        allSlides.forEach((slide, sIdx) => {
          if (slide.isOpenQuestion && slide.answerText) {
            markOpenCardAsSolved(sIdx, slide.answerText);
            localSolved++;
          } else if (!slide.isInfo && (slide.correctIndex != null || (slide.correctIndices && slide.correctIndices.length > 0))) {
            const list = (slide.correctIndices && slide.correctIndices.length > 0) ? slide.correctIndices : [slide.correctIndex];
            markCardAsSolved(sIdx, list);
            localSolved++;
          }
        });
        const interactiveCount = allSlides.filter(s => !s.isInfo).length;
        if (localSolved > 0) {
          setIconLabel(aiStatus, 'check', `${localSolved} / ${interactiveCount} solved`, 12);
          showToast(`${localSolved} correct answers highlighted`, 'check');
          syncPageHighlightAndSelect();
          return;
        }
        showToast(`Enter your ${provider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key in Settings to solve`, 'key');
        hdrGear.click();
        return;
      }

      const myGen = ++solveGen;
      solving = true;
      lastSolverError = null;
      lastAutoSolveSig = lastDomSignature;
      aiBtn.disabled = true;
      setIconLabel(aiBtn, 'bolt', 'Solving...', 12);

      const interactive = allSlides.filter(s => !s.isInfo);
      let solvedCount = 0;
      let submittedSkipped = 0;

      // Explicit manual "Re-solve" clears cached answers for current slides so they get freshly solved
      if (force) {
        for (const slide of interactive) {
          clearSlideFromSolvedCache(slide);
          slide.correctIndex = null;
          slide.correctIndices = [];
          slide.correctLetters = [];
          slide.correctText = null;
          slide.answerText = null;
          slide.verificationBadge = null;
          slide.verificationReason = '';
          slide.verified = undefined;
          slide._lastHighlightSig = null;
        }
      }

      // 1. Check already-solved / cached / already-submitted slides so we NEVER re-check them
      const remainingToSolve = [];
      for (let i = 0; i < interactive.length; i++) {
        const slide = interactive[i];
        const slideIdx = allSlides.indexOf(slide);

        if (!force) hydrateSlideFromSolvedCache(slide);

        if (slide.isOpenQuestion) {
          if (slide.answerText) {
            solvedCount++;
            markOpenCardAsSolved(slideIdx, slide.answerText);
            saveSlideToSolvedCache(slide);
            continue;
          }
          if (!force && slide.alreadySubmitted) {
            submittedSkipped++;
            continue;
          }
          remainingToSolve.push(slide);
          continue;
        }

        if (slide.correctIndices && slide.correctIndices.length > 0) {
          solvedCount++;
          markCardAsSolved(slideIdx, slide.correctIndices);
          saveSlideToSolvedCache(slide);
          continue;
        }

        if (slide.correctIndex != null) {
          solvedCount++;
          markCardAsSolved(slideIdx, slide.correctIndex);
          saveSlideToSolvedCache(slide);
          continue;
        }

        if (!force && slide.alreadySubmitted) {
          submittedSkipped++;
          continue;
        }

        remainingToSolve.push(slide);
      }

      if (remainingToSolve.length === 0) {
        const statusMsg = submittedSkipped > 0 && solvedCount < interactive.length
          ? `${solvedCount} solved · ${submittedSkipped} already submitted`
          : `All ${interactive.length} questions solved!`;
        setIconLabel(aiStatus, 'check', statusMsg, 12);
        showToast(statusMsg, 'check');
        if (myGen === solveGen) {
          solving = false;
          aiBtn.disabled = false;
          setIconLabel(aiBtn, 'refresh', 'Re-solve', 12);
        }
        syncPageHighlightAndSelect();
        return;
      }

      // Show thinking spinners & collapsed-card header pill on cards being solved
      remainingToSolve.forEach
        (
          slide => {
            const slideIdx = allSlides.indexOf(slide);
            const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
            const panelChoices = card?.querySelectorAll('.choice') ?? [];
            panelChoices.forEach(c => c.classList.add('ai-thinking'));
            const spin = card?.querySelector('.open-answer-box .ai-spin');
            if (spin) spin.style.display = 'block';
            const solvePill = card?.querySelector('.card-solving-pill');
            if (solvePill) solvePill.style.display = 'inline-flex';
          }
        );

      const needsVerifiedPipeline = true;

      if (needsVerifiedPipeline) {
        const isHardTerminalErr = (msg) => Boolean(msg && /401|403|api[_\s-]?key|invalidated|\bper\s*day\b|PerDay|GenerateRequestsPerDay/i.test(msg));
        try {
          const textOnlySlides = remainingToSolve.filter(s => !(s.images?.length > 0) && !(s.rawImages?.length > 0));
          const imageSlides = remainingToSolve.filter(s => (s.images?.length > 0) || (s.rawImages?.length > 0));

          const runVerifiedBatchChunk = async (chunk, statusText) => {
            if (!chunk.length || myGen !== solveGen) return;
            setIconLabel(aiStatus, 'search', statusText, 12);
            const batchQuery = chunk.map(s => buildSlideQueryText(s)).join('\n');
            const batchCtx = getPageQuizContext(batchQuery, chunk[0]?.frameContext);
            const payload = chunk.map(s => ({
              question: s.question,
              choices: s.isOpenQuestion ? [] : (s.choices || []).map(c => c.text || c),
              isOpen: !!s.isOpenQuestion,
              isLongAnswer: !!s.isLongAnswer,
              isMultiSelect: !!s.isMultiSelect
            }));

            const batchRes = await new Promise((resolve) => {
              chrome.runtime.sendMessage({
                type: 'SOLVE_VERIFIED_BATCH',
                key,
                provider: getCurrentProvider(),
                questions: payload,
                context: batchCtx
              }, (r) => {
                if (chrome.runtime.lastError) {
                  const msg = chrome.runtime.lastError.message || 'Background connection failed';
                  lastSolverError = msg.includes('invalidated')
                    ? 'Extension reloaded: please refresh page (F5)'
                    : ('Background error: ' + msg);
                  resolve(null);
                } else {
                  resolve(r || null);
                }
              });
            });

            if (myGen !== solveGen) return;

            if (batchRes && batchRes.success && Array.isArray(batchRes.results)) {
              for (let j = 0; j < chunk.length; j++) {
                const s = chunk[j];
                const sIdx = allSlides.indexOf(s);
                if (applyVerifiedResultToSlide(s, sIdx, batchRes.results[j])) {
                  solvedCount++;
                }
              }
              syncPageHighlightAndSelect();
            } else if (batchRes?.error) {
              lastSolverError = batchRes.error;
            }
          };

          // 1. Batch-verify text-only questions in chunks of 40 (so <=40 questions finish in 1 batch!)
          for (let start = 0; start < textOnlySlides.length; start += 40) {
            if (myGen !== solveGen || isHardTerminalErr(lastSolverError)) break;
            const chunk = textOnlySlides.slice(start, start + 40);
            await runVerifiedBatchChunk(chunk, `Verifying ${chunk.length} question(s) (2-3 step AI check)...`);
            if (isHardTerminalErr(lastSolverError)) break;
          }

          // 2. Retry any missed text-only questions together in ONE single batch instead of 1-by-1 calls
          const missedTextSlides = textOnlySlides.filter(s => !isSlideSolved(s));
          if (missedTextSlides.length > 0 && myGen === solveGen && !isHardTerminalErr(lastSolverError)) {
            await runVerifiedBatchChunk(missedTextSlides, `Retrying ${missedTextSlides.length} missed question(s) in 1 batch...`);
          }

          // 3. Solve image questions (1 image = full 2-3 pass; 2+ images = low-quota singlePass worker pool, concurrency 2)
          if (imageSlides.length > 0 && !isHardTerminalErr(lastSolverError)) {
            const useBulkSinglePass = imageSlides.length >= 2;
            const workerCount = useBulkSinglePass ? Math.min(2, imageSlides.length) : 1;
            let nextImgIdx = 0;
            let completedImgs = 0;

            const imgWorker = async (workerSlot) => {
              if (workerSlot > 0) await new Promise(r => setTimeout(r, 200 * workerSlot));
              while (myGen === solveGen && !isHardTerminalErr(lastSolverError)) {
                const idx = nextImgIdx++;
                if (idx >= imageSlides.length) break;
                const slide = imageSlides[idx];
                if (isSlideSolved(slide)) continue;
                const slideIdx = allSlides.indexOf(slide);
                setIconLabel(
                  aiStatus,
                  'search',
                  `Solving image ${Math.min(imageSlides.length, ++completedImgs)}/${imageSlides.length}...`,
                  12
                );
                const vRes = await solveWithVerifiedAI(
                  key,
                  slide,
                  getPageQuizContext(buildSlideQueryText(slide), slide.frameContext),
                  { singlePass: useBulkSinglePass }
                );
                if (myGen !== solveGen) return;
                if (applyVerifiedResultToSlide(slide, slideIdx, vRes)) {
                  solvedCount++;
                  syncPageHighlightAndSelect();
                }
              }
            };

            await Promise.all(Array.from({ length: workerCount }, (_, slot) => imgWorker(slot)));
          }
        }
        catch (err) {
          lastSolverError = err.message;
          console.warn('[AQC-47] Verified solve exception:', err);
        }
        finally {
          if (myGen === solveGen) {
            remainingToSolve.forEach(slide => {
              const slideIdx = allSlides.indexOf(slide);
              const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
              const panelChoices = card?.querySelectorAll('.choice') ?? [];
              panelChoices.forEach(c => c.classList.remove('ai-thinking'));
              const spin = card?.querySelector('.open-answer-box .ai-spin');
              if (spin) spin.style.display = 'none';
              const solvePill = card?.querySelector('.card-solving-pill');
              if (solvePill) solvePill.style.display = 'none';
            });
            setIconLabel(aiBtn, 'refresh', 'Re-solve', 12);
            aiBtn.disabled = false;
            solving = false;
          }
        }
      } else {
        if (solvedCount > 0) setIconLabel(aiStatus, 'bolt', `1-request solving all ${interactive.length} questions (${remainingToSolve.length} via AI, ${solvedCount} pre-solved)...`, 12);
        else setIconLabel(aiStatus, 'bolt', `1-request solving all ${interactive.length} questions...`, 12);

        // 2. SEND EXACTLY ONE API REQUEST FOR ALL QUESTIONS (List of questions -> list of answers)
        const allQuery = remainingToSolve.map(s => buildSlideQueryText(s)).join('\n');
        const quizContext = getPageQuizContext(allQuery, remainingToSolve[0]?.frameContext);
        const questionsPayload = remainingToSolve.map
          (
            s =>
            (
              {
                question: s.question,
                choices: s.isOpenQuestion ? [] : s.choices.map(c => c.text || c),
                isOpen: !!s.isOpenQuestion,
                isLongAnswer: !!s.isLongAnswer,
                isMultiSelect: !!s.isMultiSelect
              }
            )
          );

        try {
          const provider = getCurrentProvider();
          const res = await new Promise(resolve => {
            chrome.runtime.sendMessage({
              type: 'SOLVE_ALL_IN_ONE',
              key,
              provider,
              questions: questionsPayload,
              context: quizContext
            }, r => {
              if (chrome.runtime.lastError) {
                const msg = chrome.runtime.lastError.message || 'Background connection failed';
                lastSolverError = msg.includes('invalidated')
                  ? 'Extension reloaded: please refresh page (F5)'
                  : ('Background error: ' + msg);
                console.warn('[AQC-47] 1-request runtime error:', msg);
                resolve(null);
              } else {
                resolve(r || null);
              }
            });
          });

          if (myGen !== solveGen) return;
          console.log('[AQC-47] 1-request result:', res);

          if (res && res.success) {
            const answers = res.answers || [];
            const letters = res.letters || [];

            remainingToSolve.forEach
              (
                (slide, i) => {
                  const slideIdx = allSlides.indexOf(slide);
                  if (slide.isOpenQuestion) {
                    let ansText = answers[i]?.text || (typeof answers[i] === 'string' ? answers[i] : null);
                    if (!ansText && res.rawText) {
                      const m = res.rawText.match(new RegExp(`(?:^|\\b)(?:Q|Question|\\[)?\\s*${i + 1}[\\.\\:\\)\\s\\]\\-]+(.+)`, 'i'));
                      if (m) ansText = m[1].trim().replace(/^[*_~`]+|[*_~`]+$/g, '').trim();
                    }
                    if (ansText) {
                      slide.answerText = ansText;
                      markOpenCardAsSolved(slideIdx, ansText);
                      saveSlideToSolvedCache(slide);
                      solvedCount++;
                    }
                  } else if (slide.isMultiSelect) {
                    const ansObj = answers[i];
                    let lettersList = [];
                    if (ansObj?.letters && Array.isArray(ansObj.letters)) {
                      lettersList = ansObj.letters;
                    } else if (typeof ansObj?.letter === 'string') {
                      lettersList = ansObj.letter.split(/[\s,]+/).filter(Boolean);
                    } else if (typeof letters[i] === 'string') {
                      lettersList = letters[i].split(/[\s,]+/).filter(Boolean);
                    }
                    const indices = [];
                    lettersList.forEach(lt => {
                      const cleanL = lt.replace(/[^A-Za-z]/g, '').toUpperCase();
                      if (cleanL) {
                        const ci = cleanL.charCodeAt(0) - 65;
                        if (ci >= 0 && ci < slide.choices.length && !indices.includes(ci)) indices.push(ci);
                      }
                    });
                    if (indices.length > 0) {
                      slide.correctIndices = indices;
                      slide.correctIndex = indices[0];
                      slide.correctLetters = lettersList;
                      slide.correctText = indices.map(idx => slide.choices[idx]?.text || '').join(', ');
                      markCardAsSolved(slideIdx, indices);
                      saveSlideToSolvedCache(slide);
                      solvedCount++;
                    }
                  } else {
                    const letter = letters[i] || answers[i]?.letter;
                    if (letter) {
                      const ci = letter.charCodeAt(0) - 65;
                      if (ci >= 0 && ci < slide.choices.length) {
                        slide.correctIndex = ci;
                        slide.correctIndices = [ci];
                        slide.correctText = slide.choices[ci].text;
                        markCardAsSolved(slideIdx, ci);
                        saveSlideToSolvedCache(slide);
                        solvedCount++;
                      }
                    }
                  }
                }
              );
          } else if (res?.error) {
            lastSolverError = res.error;
            console.warn('[AQC-47] 1-request error:', res.error);
          }

          // Fallback: solve any remaining unsolved questions individually unless blocked by auth/key/invalidated/daily quota
          const stillUnsolved = remainingToSolve.filter(s => !isSlideSolved(s));
          const isHardError = Boolean(lastSolverError && /401|403|api[_\s-]?key|invalidated|per day|daily|limit:\s*20/i.test(lastSolverError));
          if (stillUnsolved.length > 0 && !isHardError && myGen === solveGen) {
            setIconLabel(aiStatus, 'bolt', `Fallback solving ${stillUnsolved.length} remaining question(s)...`, 12);
            for (const slide of stillUnsolved) {
              if (myGen !== solveGen) break;
              const slideIdx = allSlides.indexOf(slide);
              if (slide.isOpenQuestion && !slide.answerText) {
                const ans = await solveWithAI(slide.question, [], true, false, quizContext);
                if (myGen !== solveGen) break;
                if (ans) {
                  slide.answerText = ans;
                  markOpenCardAsSolved(slideIdx, ans);
                  saveSlideToSolvedCache(slide);
                  solvedCount++;
                  syncPageHighlightAndSelect();
                }
              } else if (!slide.isOpenQuestion && !isSlideSolved(slide)) {
                const resAns = await solveWithAI(slide.question, slide.choices, false, !!slide.isMultiSelect, quizContext);
                if (myGen !== solveGen) break;
                if (resAns) {
                  if (slide.isMultiSelect || Array.isArray(resAns)) {
                    const lArr = Array.isArray(resAns) ? resAns : [resAns];
                    const idxs = [];
                    lArr.forEach(l => {
                      const ci = l.toUpperCase().charCodeAt(0) - 65;
                      if (ci >= 0 && ci < slide.choices.length && !idxs.includes(ci)) idxs.push(ci);
                    });
                    if (idxs.length > 0) {
                      slide.correctIndices = idxs;
                      slide.correctIndex = idxs[0];
                      slide.correctLetters = lArr;
                      slide.correctText = idxs.map(ci => slide.choices[ci]?.text || '').join(', ');
                      markCardAsSolved(slideIdx, idxs);
                      saveSlideToSolvedCache(slide);
                      solvedCount++;
                      syncPageHighlightAndSelect();
                    }
                  } else {
                    const ci = resAns.charCodeAt(0) - 65;
                    if (ci >= 0 && ci < slide.choices.length) {
                      slide.correctIndex = ci;
                      slide.correctIndices = [ci];
                      slide.correctText = slide.choices[ci].text;
                      markCardAsSolved(slideIdx, ci);
                      saveSlideToSolvedCache(slide);
                      solvedCount++;
                      syncPageHighlightAndSelect();
                    }
                  }
                }
              }
            }
          }
        }
        catch (err) {
          lastSolverError = err.message;
          console.warn('[AQC-47] 1-request exception:', err);
        }
        finally {
          if (myGen === solveGen) {
            remainingToSolve.forEach
              (
                slide => {
                  const slideIdx = allSlides.indexOf(slide);
                  const card = sh.querySelector(`.card[data-slide-idx="${slideIdx}"]`);
                  const panelChoices = card?.querySelectorAll('.choice') ?? [];
                  panelChoices.forEach(c => c.classList.remove('ai-thinking'));
                  const spin = card?.querySelector('.open-answer-box .ai-spin');
                  if (spin) spin.style.display = 'none';
                  const solvePill = card?.querySelector('.card-solving-pill');
                  if (solvePill) solvePill.style.display = 'none';
                }
              );
            setIconLabel(aiBtn, 'refresh', 'Re-solve', 12);
            aiBtn.disabled = false;
            solving = false;
          }
        }
      }

      if (myGen !== solveGen) return;

      if (solvedCount === interactive.length) {
        setIconLabel(aiStatus, 'check', `All ${solvedCount} questions solved!`, 12);
        showToast(`All ${solvedCount} questions solved!`, 'check');
      }
      else if (solvedCount > 0) {
        const failed = interactive.length - solvedCount;
        const errReason = lastSolverError ? `: ${lastSolverError}` : '';
        setIconLabel(aiStatus, 'check', `${solvedCount} / ${interactive.length} solved (${failed} failed${errReason})`, 12);
        showToast(`${solvedCount} solved · ${failed} failed`, 'check');
      }
      else {
        const errTxt = lastSolverError ? lastSolverError : 'Could not solve - check API key in Settings';
        setIconLabel(aiStatus, 'xCircle', errTxt, 12);
        showToast(lastSolverError || 'Could not reach AI - check your API key', 'error');
      }

      syncPageHighlightAndSelect();
    }

    aiBtn.addEventListener('click', () => { runSolver(true); });

    function computeDomSignature(slides) {
      if (!slides || !slides.length) return '';
      return slides.map(s => {
        if (s.isInfo) return 'INFO:' + (s.title || s.content || '');
        const ch = (s.choices || []).map(c => norm(c?.text || c)).join(',');
        return norm(s.question || s.title || '') + '|' + ch + '|' + (s.isOpenQuestion ? 'OPEN' : 'MC');
      }).join('||');
    }

    function applyScannedSlides(slides, sig) {
      if (Array.isArray(slides)) {
        for (const s of slides) hydrateSlideFromSolvedCache(s);
      }
      lastDomSignature = sig || computeDomSignature(slides);
      allSlides = slides;

      const qCount = slides.filter(s => !s.isInfo).length;
      hdrStat.textContent = qCount + ' Q';
      hdrStat.style.display = 'block';
      filters.style.display = 'flex';
      foot.style.display = 'flex';
      footNote.textContent = qCount + ' interactive \u00B7 ' + (slides.length - qCount) + ' info slides';
      fabDot.classList.add('on');

      filters.querySelectorAll('.fbtn').forEach(b => b.classList.remove('on'));
      filters.querySelector('[data-f="all"]').classList.add('on');
      curFilter = 'all';
      applyFilter('all');
      updateAiBar();
      updateToggleUI();

      if (isSingleQuestionAutoBlocked(slides)) {
        setIconLabel(aiStatus, 'alertTriangle', '1 item found - manual mode (click Solve with AI)', 12);
      } else {
        // Trigger solving immediately (0ms delay)!
        runSolver();
      }
      syncPageHighlightAndSelect();
    }

    /* -- SCAN -- */
    let doScanTimer = null;
    function doScan() {
      clearTimeout(doScanTimer);
      doScanTimer = null;
      solveGen++;
      solving = false;
      lastAutoSolveSig = '';
      allSlides.forEach
        (
          s => {
            if (s.onSlideTimer) {
              afkClearTimeout(s.onSlideTimer);
              s.onSlideTimer = null;
            }
            s.slideTimerFired = false;
            s.hasAutoSelected = false;
            s._optionsDetectedAt = null;
          }
        );
      hasFullSlideDeck = false;
      lastDomSignature = '';
      showLoading();
      filters.style.display = 'none';
      foot.style.display = 'none';
      aiBar.style.display = 'none';
      hdrStat.style.display = 'none';
      fabDot.classList.remove('on');
      clearPageHighlights();

      let raw = extractSlideDeck();
      let slides = [];
      if (raw) {
        slides = parseSlides(raw);
        if (slides.length > 0) hasFullSlideDeck = true;
      }
      if (!slides.length) {
        // Universal Quiz Engine: scan live DOM on supported quiz platforms (Kahoot, Quizizz, Google Forms, MS Forms, LMS, etc.)
        slides = scanUniversalPage();
      }
      if (!slides.length) {
        allSlides = [];
        showError('No interactive questions found yet.<br>J.S.T.S.Q is watching and will auto-solve as soon as a question appears.');
        return;
      }
      applyScannedSlides(slides);
    }

    rescanBtn.addEventListener('click', doScan);

    /* -- LIVE DYNAMIC QUESTION WATCHER FOR SPA QUIZZES (KAHOOT, QUIZIZZ, BLOOKET, TYPEFORM, MULTI-PAGE FORMS) -- */
    let lastDomCheckTime = 0;
    function checkForDynamicQuestionChange() {
      if (!isAQCActive || hasFullSlideDeck || solving) return;
      const now = Date.now();
      if (now - lastDomCheckTime < 120) return;
      lastDomCheckTime = now;

      const fresh = scanUniversalPage();
      const newSig = computeDomSignature(fresh);
      if (!newSig || newSig === lastDomSignature) return;

      // Preserve already-solved answers for any unchanged questions
      const oldMap = new Map();
      for (const oldSlide of allSlides) {
        if (oldSlide.isInfo) continue;
        const key = norm(oldSlide.question || '') + '|' + (oldSlide.choices || []).map(c => norm(c?.text || c)).join(',');
        oldMap.set(key, oldSlide);
      }

      for (const s of fresh) {
        if (s.isInfo) continue;
        const key = norm(s.question || '') + '|' + (s.choices || []).map(c => norm(c?.text || c)).join(',');
        const prev = oldMap.get(key);
        if (prev) {
          if (prev.answerText && !s.answerText) s.answerText = prev.answerText;
          if (prev.correctIndex != null && s.correctIndex == null) s.correctIndex = prev.correctIndex;
          if (prev.correctIndices?.length && !s.correctIndices?.length) s.correctIndices = prev.correctIndices;
          if (prev.correctLetters?.length && !s.correctLetters?.length) s.correctLetters = prev.correctLetters;
          if (prev.correctText && !s.correctText) s.correctText = prev.correctText;
          if (prev.hasAutoSelected) s.hasAutoSelected = true;
        }
        hydrateSlideFromSolvedCache(s);
      }

      // Clear stale timers on replaced slides
      for (const oldSlide of allSlides) {
        if (oldSlide.onSlideTimer) {
          afkClearTimeout(oldSlide.onSlideTimer);
          oldSlide.onSlideTimer = null;
        }
      }

      // Invalidate any stale in-flight solve generation for the previous screen
      solveGen++;
      solving = false;

      console.log('[AQC-47] Dynamic quiz change detected — updating questions & solving...');
      applyScannedSlides(fresh, newSig);
    }

    /* -- CONTINUOUS PAGE WATCHER / OBSERVER (ZERO-LAG MICROTASK SYNC) -- */
    let syncPending = false;
    let pendingMutatedAt = 0;
    let dynamicRescanTimer = null;
    function triggerSync(mutatedAt) {
      if (!isAQCActive) return;
      if (!hasFullSlideDeck) {
        clearTimeout(dynamicRescanTimer);
        dynamicRescanTimer = setTimeout(() => {
          if (isAQCActive && !hasFullSlideDeck) checkForDynamicQuestionChange();
        }, 60);
      }
      if (!pendingMutatedAt) pendingMutatedAt = mutatedAt || performance.now();
      if (syncPending) return;
      syncPending = true;
      queueMicrotask(() => {
        const ts = pendingMutatedAt || performance.now();
        pendingMutatedAt = 0;
        syncPending = false;
        if (isAQCActive) syncPageHighlightAndSelect(ts);
      });
    }

    const observer = new MutationObserver
      (
        (mutations) => {
          if (!isAQCActive) return;
          const mutatedAt = performance.now();
          const relevant = mutations.some(m => !host.contains(m.target));
          if (relevant) triggerSync(mutatedAt);
        }
      );

    observer.observe
      (
        document.body,
        {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['disabled', 'aria-disabled', 'class', 'style', 'hidden', 'aria-hidden', 'data-state']
        }
      );

    setInterval(() => {
      if (!isAQCActive) return;
      syncPageHighlightAndSelect(performance.now());
      checkAndFillQuizName();
    }, 15);

    setInterval(() => {
      if (!isAQCActive || hasFullSlideDeck) return;
      checkForDynamicQuestionChange();
    }, 200);

    /* -- INITIALIZATION -- */
    const autoInit = () => setTimeout(() => {
      updateLauncherUI();
      if (isAQCActive) {
        if (cfgAfkMode) connectAfkPort();
        updateToggleUI();
        doScan();
      }
    }, 700);

    if (document.readyState === 'complete') autoInit();
    else window.addEventListener('load', autoInit);

  }
)();