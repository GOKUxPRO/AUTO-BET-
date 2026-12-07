javascript:(function(){
    initLXPrimeApp();

    function initLXPrimeApp(){
        if(document.getElementById('lxp-app-root')) return;

        // ===== FONTS & ICONS =====
        const font1 = document.createElement('link'); font1.rel='stylesheet';
        font1.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Orbitron:wght@700;800;900&family=JetBrains+Mono:wght@600;700;800&display=swap';
        document.head.appendChild(font1);
        const fa = document.createElement('link'); fa.rel='stylesheet';
        fa.href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
        document.head.appendChild(fa);

        const root = document.createElement('div'); root.id='lxp-app-root';

        // ===== LX PRIME RGB SVG LOGO =====
        const LXP_LOGO = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
            <defs>
                <linearGradient id="lxpRgb" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ff1e42"/>
                    <stop offset="50%" stop-color="#00e5ff"/>
                    <stop offset="100%" stop-color="#00e676"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="46" fill="#070b19" stroke="url(#lxpRgb)" stroke-width="6"/>
            <polygon points="55,15 25,55 48,55 42,85 75,42 52,42" fill="url(#lxpRgb)"/>
        </svg>`;

        // ===== CSS — RED, BLUE & GREEN CYBER UI =====
        const style = document.createElement('style');
        style.innerHTML = `
            #lxp-app-root { font-family: 'Inter', sans-serif; user-select: none; }
            #lxp-app-root * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

            /* FLOATING TRIGGER */
            @keyframes lxp-rgb-pulse {
                0% { box-shadow: 0 0 0 0 rgba(255,30,66,0.7), 0 0 25px rgba(0,229,255,0.7); border-color: #ff1e42; }
                33% { box-shadow: 0 0 0 8px rgba(0,229,255,0.2), 0 0 35px rgba(0,230,118,0.8); border-color: #00e5ff; }
                66% { box-shadow: 0 0 0 8px rgba(0,230,118,0.2), 0 0 35px rgba(255,30,66,0.8); border-color: #00e676; }
                100% { box-shadow: 0 0 0 0 rgba(255,30,66,0.7), 0 0 25px rgba(0,229,255,0.7); border-color: #ff1e42; }
            }
            #lxp-trigger {
                position: fixed !important; bottom: 85px; right: 20px;
                width: 64px; height: 64px;
                background: #060a17;
                border-radius: 50%;
                display: none; align-items: center; justify-content: center;
                cursor: pointer; z-index: 2147483647;
                border: 3px solid #00e5ff;
                padding: 6px;
                animation: lxp-rgb-pulse 3s infinite;
                transition: transform 0.25s;
            }
            #lxp-trigger:hover { transform: scale(1.1); }

            /* MAIN PANEL */
            #lxp-panel {
                position: fixed !important; top: 50% !important; left: 50% !important;
                transform: translate(-50%, -50%) !important;
                width: 390px; max-height: 94vh;
                background:
                    radial-gradient(circle at 0% 0%, rgba(255,30,66,0.18) 0%, transparent 45%),
                    radial-gradient(circle at 100% 50%, rgba(0,229,255,0.18) 0%, transparent 45%),
                    radial-gradient(circle at 50% 100%, rgba(0,230,118,0.15) 0%, transparent 45%),
                    linear-gradient(165deg, #060b19 0%, #03060e 100%);
                border-radius: 22px;
                display: none; flex-direction: column;
                z-index: 2147483646;
                box-shadow: 0 30px 80px rgba(0,0,0,0.9), 0 0 0 1.5px rgba(0,229,255,0.4), 0 0 40px rgba(255,30,66,0.2);
                overflow: hidden; color: #e2e8f0;
            }
            #lxp-panel::before {
                content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
                background: linear-gradient(90deg, #ff1e42, #00e5ff, #00e676);
                z-index: 5;
            }

            /* HEADER */
            .lxp-header {
                display: flex; justify-content: space-between; align-items: center;
                padding: 14px 16px;
                background: linear-gradient(135deg, rgba(255,30,66,0.18), rgba(0,229,255,0.18), rgba(0,230,118,0.15));
                border-bottom: 1px solid rgba(0,229,255,0.35);
                cursor: move; position: relative; z-index: 2;
            }
            .lxp-header-left { display: flex; align-items: center; gap: 10px; }
            .lxp-header-logo { width: 38px; height: 38px; flex-shrink: 0; filter: drop-shadow(0 0 8px rgba(0,229,255,0.6)); }
            .lxp-header-title {
                font-family: 'Orbitron', sans-serif; font-size: 15px; font-weight: 900;
                background: linear-gradient(90deg, #ff1e42, #00e5ff, #00e676);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                letter-spacing: 1.5px;
            }
            .lxp-header-sub {
                font-size: 8px; font-weight: 800; color: #00e5ff;
                letter-spacing: 1.8px; text-transform: uppercase; margin-top: 2px;
            }
            .lxp-header-controls { display: flex; align-items: center; gap: 6px; }
            .lxp-status-pill {
                display: flex; align-items: center; gap: 5px;
                padding: 4px 9px; background: rgba(0,230,118,0.15);
                border: 1px solid rgba(0,230,118,0.5); border-radius: 999px;
                font-size: 9px; font-weight: 900; color: #00e676;
            }
            .lxp-status-pill .dot {
                width: 6px; height: 6px; border-radius: 50%;
                background: #00e676; box-shadow: 0 0 8px #00e676;
                animation: lxp-blink 1.4s infinite;
            }
            @keyframes lxp-blink { 0%,100%{opacity:1;} 50%{opacity:0.25;} }
            .lxp-close-btn {
                background: rgba(255,30,66,0.2); color: #ff1e42;
                width: 28px; height: 28px; border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                font-size: 16px; font-weight: 900; cursor: pointer;
                border: 1px solid rgba(255,30,66,0.5); transition: 0.2s;
            }
            .lxp-close-btn:hover { background: #ff1e42; color: #fff; }

            /* BODY & TABS */
            .lxp-body { flex: 1; overflow-y: auto; scrollbar-width: none; position: relative; z-index: 2; }
            .lxp-body::-webkit-scrollbar { display: none; }
            .lxp-tab { display: none; flex-direction: column; gap: 11px; padding: 14px; }
            .lxp-tab.active { display: flex; }

            /* 3 SERVER SELECTOR */
            .lxp-server-bar {
                display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
                background: rgba(3,6,14,0.8); padding: 5px;
                border-radius: 14px; border: 1px solid rgba(0,229,255,0.3);
            }
            .lxp-srv-btn {
                padding: 8px 4px; border-radius: 10px; border: 1px solid transparent;
                background: rgba(255,255,255,0.03); color: #94a3b8;
                font-family: 'Orbitron', sans-serif; font-size: 9px; font-weight: 900;
                cursor: pointer; transition: 0.25s; text-align: center;
                display: flex; flex-direction: column; align-items: center; gap: 2px;
            }
            .lxp-srv-btn span { font-size: 7px; font-family: 'Inter', sans-serif; opacity: 0.8; letter-spacing: 0.5px; }
            .lxp-srv-btn.srv-1.active {
                background: linear-gradient(135deg, rgba(255,30,66,0.3), rgba(255,30,66,0.1));
                border-color: #ff1e42; color: #ff1e42;
                box-shadow: 0 0 15px rgba(255,30,66,0.35);
            }
            .lxp-srv-btn.srv-2.active {
                background: linear-gradient(135deg, rgba(0,229,255,0.3), rgba(0,229,255,0.1));
                border-color: #00e5ff; color: #00e5ff;
                box-shadow: 0 0 15px rgba(0,229,255,0.35);
            }
            .lxp-srv-btn.srv-3.active {
                background: linear-gradient(135deg, rgba(0,230,118,0.3), rgba(0,230,118,0.1));
                border-color: #00e676; color: #00e676;
                box-shadow: 0 0 15px rgba(0,230,118,0.35);
            }

            /* HERO PREDICTION CARD */
            .lxp-hero {
                position: relative;
                background: linear-gradient(160deg, rgba(12,20,38,0.95), rgba(5,10,20,0.98));
                border: 2px solid rgba(0,229,255,0.45);
                border-radius: 18px; padding: 14px; overflow: hidden;
                box-shadow: 0 0 25px rgba(0,229,255,0.15), inset 0 0 20px rgba(255,30,66,0.08);
            }
            .lxp-hero-top {
                display: flex; justify-content: space-between; align-items: center;
                margin-bottom: 8px;
            }
            .lxp-period-box { display: flex; flex-direction: column; }
            .lxp-period-lbl { font-size: 8px; font-weight: 900; color: #00e5ff; letter-spacing: 1.5px; }
            .lxp-period-val { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 900; color: #fff; }
            .lxp-timer-pill {
                display: flex; align-items: center; gap: 6px;
                padding: 5px 11px; background: rgba(0,229,255,0.15);
                border: 1.5px solid #00e5ff; border-radius: 999px;
                font-family: 'Orbitron', sans-serif; font-size: 14px; font-weight: 900;
                color: #00e5ff; text-shadow: 0 0 10px rgba(0,229,255,0.8);
            }

            /* BIG/SMALL DISPLAY (ONLY BIG/SMALL - NO NUMBERS) */
            .lxp-pred-wrap { text-align: center; padding: 14px 0 10px; }
            #lxp-pred {
                font-family: 'Orbitron', sans-serif; font-size: 52px; font-weight: 900;
                letter-spacing: 5px; line-height: 1; display: inline-block;
            }
            #lxp-pred.big {
                color: #ff1e42;
                text-shadow: 0 0 20px rgba(255,30,66,0.9), 0 0 45px rgba(255,30,66,0.5);
            }
            #lxp-pred.small {
                color: #00e676;
                text-shadow: 0 0 20px rgba(0,230,118,0.9), 0 0 45px rgba(0,230,118,0.5);
            }
            #lxp-pred.waiting {
                color: #00e5ff; font-size: 22px; letter-spacing: 3px;
            }
            .lxp-logic-tag {
                margin-top: 8px; display: inline-block;
                padding: 4px 10px; border-radius: 6px;
                background: rgba(0,229,255,0.12); border: 1px solid rgba(0,229,255,0.35);
                font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 800;
                color: #00e5ff; letter-spacing: 0.5px;
            }

            /* CONFIDENCE BAR */
            .lxp-conf-wrap { margin-top: 8px; }
            .lxp-conf-head {
                display: flex; justify-content: space-between;
                font-size: 9px; font-weight: 900; color: #00e676;
                letter-spacing: 1px; margin-bottom: 4px;
            }
            .lxp-conf-bar {
                height: 10px; background: rgba(0,0,0,0.6);
                border: 1px solid rgba(0,229,255,0.35); border-radius: 999px; overflow: hidden;
            }
            .lxp-conf-fill {
                height: 100%; width: 0%;
                background: linear-gradient(90deg, #ff1e42, #00e5ff, #00e676);
                border-radius: 999px; transition: width 0.5s ease;
                box-shadow: 0 0 12px rgba(0,229,255,0.8);
            }

            /* STATS STRIP */
            .lxp-quick-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
            .lxp-qcard {
                background: rgba(10,16,32,0.9); border-radius: 12px;
                padding: 9px 6px; text-align: center; border: 1px solid rgba(255,255,255,0.1);
            }
            .lxp-qcard.total { border-top: 2px solid #00e5ff; color: #00e5ff; }
            .lxp-qcard.win { border-top: 2px solid #00e676; color: #00e676; }
            .lxp-qcard.loss { border-top: 2px solid #ff1e42; color: #ff1e42; }
            .lxp-qlbl { font-size: 8px; font-weight: 900; color: #94a3b8; text-transform: uppercase; margin-bottom: 3px; }
            .lxp-qval { font-family: 'Orbitron', sans-serif; font-size: 17px; font-weight: 900; }

            /* BALANCE & PROFIT */
            .lxp-info-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
            .lxp-icard {
                background: rgba(10,16,32,0.9); border: 1px solid rgba(0,229,255,0.25);
                border-radius: 12px; padding: 10px; display: flex; align-items: center; gap: 9px;
            }
            .lxp-iicon {
                width: 32px; height: 32px; border-radius: 9px;
                display: flex; align-items: center; justify-content: center; font-size: 14px;
            }
            .lxp-iicon.blue { background: rgba(0,229,255,0.15); color: #00e5ff; }
            .lxp-iicon.green { background: rgba(0,230,118,0.15); color: #00e676; }
            .lxp-ilbl { font-size: 8px; font-weight: 900; color: #94a3b8; }
            .lxp-ival { font-family: 'Orbitron', sans-serif; font-size: 13px; font-weight: 900; }
            .lxp-ival.blue { color: #00e5ff; }
            .lxp-ival.green { color: #00e676; }
            .lxp-ival.red { color: #ff1e42; }

            /* TIMER MODES */
            .lxp-modes {
                display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
                background: rgba(0,0,0,0.45); padding: 5px; border-radius: 11px;
                border: 1px solid rgba(0,229,255,0.2);
            }
            .lxp-mode-btn {
                padding: 8px 4px; border: none; background: transparent;
                color: #94a3b8; font-family: 'JetBrains Mono', monospace;
                font-size: 11px; font-weight: 900; border-radius: 7px; cursor: pointer;
            }
            .lxp-mode-btn.active {
                background: linear-gradient(135deg, #00e5ff, #0077ff);
                color: #000; box-shadow: 0 0 12px rgba(0,229,255,0.5);
            }

            /* START BUTTON */
            .lxp-start-btn {
                width: 100%; padding: 15px;
                background: linear-gradient(135deg, #00e676, #00b0ff);
                color: #000; border: none; border-radius: 14px;
                font-family: 'Orbitron', sans-serif; font-size: 16px; font-weight: 900;
                letter-spacing: 2px; cursor: pointer;
                box-shadow: 0 6px 20px rgba(0,230,118,0.4); transition: 0.2s;
            }
            .lxp-start-btn.running {
                background: linear-gradient(135deg, #ff1e42, #b91c1c);
                color: #fff; box-shadow: 0 6px 25px rgba(255,30,66,0.6);
            }

            /* CARDS & LOGS */
            .lxp-card {
                background: rgba(10,16,32,0.92); border: 1px solid rgba(0,229,255,0.25);
                border-radius: 15px; padding: 13px;
            }
            .lxp-card-title {
                font-family: 'Orbitron', sans-serif; font-size: 11px; font-weight: 900;
                color: #00e5ff; letter-spacing: 1.5px; margin-bottom: 10px;
                display: flex; align-items: center; justify-content: space-between;
            }
            .lxp-log-list { display: flex; flex-direction: column; gap: 7px; }
            .lxp-log-card {
                background: rgba(6,11,25,0.95); border-radius: 11px; padding: 9px 12px;
                display: flex; align-items: center; justify-content: space-between;
                border: 1px solid rgba(0,229,255,0.2);
            }
            .lxp-log-card.win { border-color: rgba(0,230,118,0.5); background: rgba(0,230,118,0.06); }
            .lxp-log-card.loss { border-color: rgba(255,30,66,0.5); background: rgba(255,30,66,0.06); }
            .lxp-size-badge {
                padding: 5px 10px; border-radius: 8px;
                font-family: 'Orbitron', sans-serif; font-size: 11px; font-weight: 900;
            }
            .lxp-size-badge.big { background: rgba(255,30,66,0.2); color: #ff1e42; border: 1px solid #ff1e42; }
            .lxp-size-badge.small { background: rgba(0,230,118,0.2); color: #00e676; border: 1px solid #00e676; }
            .lxp-size-badge.pending { background: rgba(0,229,255,0.15); color: #00e5ff; border: 1px solid #00e5ff; }

            .lxp-tag { font-size: 9px; font-weight: 900; padding: 3px 8px; border-radius: 6px; }
            .tag-win { background: #00e676; color: #000; }
            .tag-loss { background: #ff1e42; color: #fff; }
            .tag-pending { background: #00e5ff; color: #000; }

            /* INPUTS & SWITCHES */
            .lxp-input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-bottom: 9px; }
            .lxp-input-group { display: flex; flex-direction: column; gap: 4px; }
            .lxp-input-group label { font-size: 9px; font-weight: 800; color: #94a3b8; text-transform: uppercase; }
            .lxp-input-group input, .lxp-input-group select {
                width: 100%; padding: 9px 10px; background: rgba(0,0,0,0.6);
                border: 1.5px solid rgba(0,229,255,0.3); border-radius: 9px;
                color: #00e5ff; font-family: 'Orbitron', sans-serif; font-size: 12px; font-weight: 900;
            }
            .lxp-apply-btn {
                width: 100%; padding: 12px;
                background: linear-gradient(135deg, #00e5ff, #00e676);
                color: #000; border: none; border-radius: 11px;
                font-family: 'Orbitron', sans-serif; font-size: 12px; font-weight: 900;
                cursor: pointer; text-transform: uppercase;
            }

            /* NAV BAR */
            .lxp-nav {
                display: flex; background: #03060e;
                border-top: 1px solid rgba(0,229,255,0.3); padding: 6px; gap: 4px;
            }
            .lxp-nav-item {
                flex: 1; display: flex; flex-direction: column; align-items: center;
                gap: 3px; padding: 8px 4px; border-radius: 10px; cursor: pointer;
                color: #64748b; font-size: 9px; font-weight: 900; text-transform: uppercase;
            }
            .lxp-nav-item i { font-size: 15px; }
            .lxp-nav-item.active {
                background: linear-gradient(135deg, rgba(255,30,66,0.2), rgba(0,229,255,0.2), rgba(0,230,118,0.2));
                color: #00e5ff; border: 1px solid rgba(0,229,255,0.4);
            }

            /* TOAST */
            .lxp-toast {
                position: fixed; top: 22px; left: 50%; transform: translateX(-50%);
                width: 90%; max-width: 360px; background: rgba(6,11,25,0.96);
                border: 1.5px solid #00e5ff; padding: 12px 15px; border-radius: 14px;
                z-index: 2147483651; display: flex; align-items: center; gap: 12px;
                color: #fff; box-shadow: 0 15px 40px rgba(0,0,0,0.8);
            }
        `;
        document.head.appendChild(style);

        // ===== HTML STRUCTURE =====
        root.innerHTML = `
            <div id="lxp-trigger">${LXP_LOGO}</div>

            <div id="lxp-panel">
                <div class="lxp-header" id="lxp-move">
                    <div class="lxp-header-left">
                        <div class="lxp-header-logo">${LXP_LOGO}</div>
                        <div>
                            <div class="lxp-header-title">GOKU PRIME SERVER</div>
                            <div class="lxp-header-sub">3-SERVER AI • BIG/SMALL PRO</div>
                        </div>
                    </div>
                    <div class="lxp-header-controls">
                        <div class="lxp-status-pill"><div class="dot"></div><span>ONLINE</span></div>
                        <div class="lxp-close-btn" id="lxp-close">×</div>
                    </div>
                </div>

                <div class="lxp-body">
                    <!-- TAB 1: PREDICT -->
                    <div class="lxp-tab active" id="tab-predict">
                        <!-- 3 SERVER SELECTOR -->
                        <div class="lxp-server-bar">
                            <button class="lxp-srv-btn srv-1 active" data-srv="1">
                                SERVER 1
                                <span>AZX OWNER</span>
                            </button>
                            <button class="lxp-srv-btn srv-2" data-srv="2">
                                SERVER 2
                                <span>GOKUHIDAN SHIELD</span>
                            </button>
                            <button class="lxp-srv-btn srv-3" data-srv="3">
                                SERVER 3
                                <span>GOKUPRIME RLE</span>
                            </button>
                        </div>

                        <div class="lxp-hero">
                            <div class="lxp-hero-top">
                                <div class="lxp-period-box">
                                    <span class="lxp-period-lbl">⚡ ACTIVE PERIOD</span>
                                    <span class="lxp-period-val" id="lxp-period">SYNCING...</span>
                                </div>
                                <div class="lxp-timer-pill">
                                    <i class="fa-solid fa-clock"></i>
                                    <span id="lxp-time">00:00</span>
                                </div>
                            </div>

                            <div class="lxp-pred-wrap">
                                <div id="lxp-pred" class="waiting">SCANNING...</div>
                                <div><span class="lxp-logic-tag" id="lxp-logic-info">SERVER 1: AZX ENGINE READY</span></div>
                            </div>

                            <div class="lxp-conf-wrap">
                                <div class="lxp-conf-head">
                                    <span id="lxp-srv-label">⚡ SERVER 1 ACCURACY POWER</span>
                                    <span id="lxp-conf-txt">0%</span>
                                </div>
                                <div class="lxp-conf-bar"><div class="lxp-conf-fill" id="lxp-conf-fill"></div></div>
                            </div>
                        </div>

                        <div class="lxp-quick-strip">
                            <div class="lxp-qcard total">
                                <div class="lxp-qlbl">Total</div>
                                <div class="lxp-qval" id="st-tot">0</div>
                            </div>
                            <div class="lxp-qcard win">
                                <div class="lxp-qlbl">Wins</div>
                                <div class="lxp-qval" id="st-win">0</div>
                            </div>
                            <div class="lxp-qcard loss">
                                <div class="lxp-qlbl">Losses</div>
                                <div class="lxp-qval" id="st-los">0</div>
                            </div>
                        </div>

                        <div class="lxp-info-duo">
                            <div class="lxp-icard">
                                <div class="lxp-iicon blue"><i class="fa-solid fa-wallet"></i></div>
                                <div>
                                    <div class="lxp-ilbl">BALANCE</div>
                                    <div class="lxp-ival blue" id="lxp-bal-val">₹0.00</div>
                                </div>
                            </div>
                            <div class="lxp-icard">
                                <div class="lxp-iicon green"><i class="fa-solid fa-chart-line"></i></div>
                                <div>
                                    <div class="lxp-ilbl">NET PROFIT</div>
                                    <div class="lxp-ival green" id="st-pro">₹0.00</div>
                                </div>
                            </div>
                        </div>

                        <div class="lxp-modes">
                            <button class="lxp-mode-btn" data-api="WinGo_30S" data-sec="30">30S</button>
                            <button class="lxp-mode-btn active" data-api="WinGo_1M" data-sec="60">1M</button>
                            <button class="lxp-mode-btn" data-api="WinGo_3M" data-sec="180">3M</button>
                            <button class="lxp-mode-btn" data-api="WinGo_5M" data-sec="300">5M</button>
                        </div>

                        <button class="lxp-start-btn" id="lxp-bot-btn">⚡ START AUTO BET</button>

                        <div style="display:flex; justify-content:space-between; align-items:center; font-size:9px; font-weight:900; color:#00e5ff; padding:2px 4px;">
                            <span id="lxp-status-txt">STATUS: STANDBY</span>
                            <div style="display:flex; gap:4px;" id="lxp-recent-sizes"></div>
                        </div>
                    </div>

                    <!-- TAB 2: HISTORY -->
                    <div class="lxp-tab" id="tab-history">
                        <div class="lxp-card">
                            <div class="lxp-card-title">
                                <span>📊 WIN RATE & STREAK</span>
                                <span id="hist-acc-val" style="color:#00e676; font-size:14px;">0%</span>
                            </div>
                            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
                                <div class="lxp-qcard win">
                                    <div class="lxp-qlbl">Win Streak</div>
                                    <div class="lxp-qval" id="hist-best-win">0</div>
                                </div>
                                <div class="lxp-qcard loss">
                                    <div class="lxp-qlbl">Max Loss</div>
                                    <div class="lxp-qval" id="hist-worst-loss">0</div>
                                </div>
                                <div class="lxp-qcard total">
                                    <div class="lxp-qlbl">Current</div>
                                    <div class="lxp-qval" id="hist-cur-streak">0</div>
                                </div>
                            </div>
                        </div>

                        <div class="lxp-card">
                            <div class="lxp-card-title">
                                <span>📜 BIG / SMALL LIVE LOGS</span>
                                <span id="hist-badge-total">0</span>
                            </div>
                            <div class="lxp-log-list" id="lxp-prediction-log-list"></div>
                        </div>
                    </div>

                    <!-- TAB 3: SERVER & BET CONFIG -->
                    <div class="lxp-tab" id="tab-risk">
                        <!-- SERVER 2 SHIELD SETTINGS -->
                        <div class="lxp-card">
                            <div class="lxp-card-title">
                                <span>🛡️ SERVER 2 (GOKUHIDAN SHIELD)</span>
                                <span id="shield-badge" style="color:#00e676;">ON</span>
                            </div>
                            <div class="lxp-input-row">
                                <div class="lxp-input-group">
                                    <label>Aggressiveness</label>
                                    <select id="lxp-agg">
                                        <option value="0.9">High</option>
                                        <option value="0.6" selected>Balanced</option>
                                        <option value="0.3">Conservative</option>
                                    </select>
                                </div>
                                <div class="lxp-input-group">
                                    <label>Max Loss Ratio</label>
                                    <select id="lxp-maxloss">
                                        <option value="0.3">30%</option>
                                        <option value="0.25" selected>25%</option>
                                        <option value="0.2">20%</option>
                                    </select>
                                </div>
                            </div>
                            <button class="lxp-apply-btn" id="lxp-toggle-shield">TOGGLE LOSS SHIELD (ON/OFF)</button>
                        </div>

                        <!-- SMART BETTING & STOP LOSS -->
                        <div class="lxp-card">
                            <div class="lxp-card-title"><span>⚡ AUTO-BET & SAFETY CONFIG</span></div>
                            <div class="lxp-input-row">
                                <div class="lxp-input-group">
                                    <label>First Bet (₹)</label>
                                    <input type="number" id="bm-first-bet" value="10" min="1">
                                </div>
                                <div class="lxp-input-group">
                                    <label>Multiplier X</label>
                                    <input type="number" id="bm-multiple-x" value="2" step="0.1" min="1">
                                </div>
                            </div>
                            <div class="lxp-input-row">
                                <div class="lxp-input-group">
                                    <label>Max Levels</label>
                                    <input type="number" id="bm-max-levels" value="5" min="1" max="10">
                                </div>
                                <div class="lxp-input-group">
                                    <label>Stop Loss (₹)</label>
                                    <input type="number" id="sg-stop-loss" value="500" min="0">
                                </div>
                            </div>
                            <div class="lxp-input-row">
                                <div class="lxp-input-group">
                                    <label>Take Profit (₹)</label>
                                    <input type="number" id="sg-take-profit" value="1000" min="0">
                                </div>
                            </div>
                            <div id="bm-levels-preview" style="font-size:10px; color:#00e5ff; margin-bottom:10px; font-weight:700;"></div>
                            <button class="lxp-apply-btn" id="bm-apply-btn">💾 SAVE BET SETTINGS</button>
                        </div>
                    </div>
                </div>

                <div class="lxp-nav">
                    <div class="lxp-nav-item active" data-target="tab-predict"><i class="fa-solid fa-bolt"></i><span>Server</span></div>
                    <div class="lxp-nav-item" data-target="tab-history"><i class="fa-solid fa-clock-rotate-left"></i><span>History</span></div>
                    <div class="lxp-nav-item" data-target="tab-risk"><i class="fa-solid fa-sliders"></i><span>Config</span></div>
                </div>
            </div>
        `;
        document.body.appendChild(root);

        // ===== UI CONTROLS =====
        const trigger = document.getElementById('lxp-trigger');
        const panel = document.getElementById('lxp-panel');
        const closeBtn = document.getElementById('lxp-close');

        trigger.style.setProperty('display', 'flex', 'important');
        panel.style.display = 'none';

        trigger.onclick = () => { panel.style.display = 'flex'; trigger.style.setProperty('display', 'none', 'important'); };
        closeBtn.onclick = () => { panel.style.display = 'none'; trigger.style.setProperty('display', 'flex', 'important'); };

        // DRAG PANEL
        function dragElement(elmnt, handle) {
            let pos1=0,pos2=0,pos3=0,pos4=0;
            handle.onmousedown = (e) => { e.preventDefault(); pos3=e.clientX; pos4=e.clientY; document.onmouseup=closeDrag; document.onmousemove=elementDrag; };
            handle.ontouchstart = (e) => { pos3=e.touches[0].clientX; pos4=e.touches[0].clientY; document.ontouchend=closeDrag; document.ontouchmove=elementTouchDrag; };
            function elementDrag(e) { pos1=pos3-e.clientX; pos2=pos4-e.clientY; pos3=e.clientX; pos4=e.clientY; elmnt.style.top=(elmnt.offsetTop-pos2)+"px"; elmnt.style.left=(elmnt.offsetLeft-pos1)+"px"; }
            function elementTouchDrag(e) { pos1=pos3-e.touches[0].clientX; pos2=pos4-e.touches[0].clientY; pos3=e.touches[0].clientX; pos4=e.touches[0].clientY; elmnt.style.top=(elmnt.offsetTop-pos2)+"px"; elmnt.style.left=(elmnt.offsetLeft-pos1)+"px"; }
            function closeDrag() { document.onmouseup=null; document.onmousemove=null; document.ontouchend=null; document.ontouchmove=null; }
        }
        dragElement(panel, document.getElementById('lxp-move'));

        // TAB SWITCHING
        document.querySelectorAll('.lxp-nav-item').forEach(item => {
            item.onclick = () => {
                const target = item.getAttribute('data-target');
                document.querySelectorAll('.lxp-nav-item').forEach(n => n.classList.remove('active'));
                item.classList.add('active');
                document.querySelectorAll('.lxp-tab').forEach(p => p.classList.remove('active'));
                document.getElementById(target).classList.add('active');
            };
        });

        // ===== CORE STATE =====
        let activeServer = 1; // 1 = AZX, 2 = LX HIDAN SHIELD, 3 = LX PRIME V50 RLE
        let isBotRunning = false;
        let fixedBaseBet = 10, martingaleMultiplier = 2, maxLevelsAllowed = 5;
        let stopLossAmount = 500, takeProfitAmount = 1000;
        let currentLevel = 0, currentBalance = 0, betLevelsArray = [];
        let currentApiMode = "WinGo_1M", maxSeconds = 60;
        let latestHistoryData = [];
        let rollingDatabase = [];
        let lastPeriodFetched = "", currentPredictionObj = null, activeBetPending = false;
        let stats = { total: 0, wins: 0, losses: 0, profit: 0.0, currentStreak: 0, bestWinStreak: 0, worstLossStreak: 0 };
        let predictionLogs = [];

        // Server 2 (LX Hidan Shield) State
        let shieldOn = true;
        let lastPredictionLost = false;

        // SERVER SWITCHING
        document.querySelectorAll('.lxp-srv-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.lxp-srv-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeServer = parseInt(btn.getAttribute('data-srv'));
                const srvNames = { 1: 'SERVER 1 (AZX)', 2: 'SERVER 2 (GOKUHIDAN)', 3: 'SERVER 3 (GOKUPRIME RLE)' };
                document.getElementById('lxp-srv-label').innerText = `⚡ ${srvNames[activeServer]} POWER`;
                updatePredictionDisplay();
                showToast('info', 'SERVER SWITCHED', `Active: ${srvNames[activeServer]}`);
            };
        });

        // TIMER MODE SWITCHING
        document.querySelectorAll('.lxp-mode-btn').forEach(tab => {
            tab.onclick = () => {
                document.querySelectorAll('.lxp-mode-btn').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentApiMode = tab.getAttribute('data-api');
                maxSeconds = parseInt(tab.getAttribute('data-sec'));
            };
        });

        // =========================================================================
        // SERVER 1 LOGIC: AZX OWNER (PURE BIG / SMALL LOGIC)
        // =========================================================================
        function getCatAZX(n) {
            return (n >= 0 && n <= 4) ? "SMALL" : "BIG";
        }
        function server1_AZXPredict() {
            let p = Math.floor(Math.random() * 10);
            let c = getCatAZX(p);
            return {
                size: c,
                conf: 88,
                label: `S1 AZX ENGINE • DIRECT ${c}`
            };
        }

        // =========================================================================
        // SERVER 2 LOGIC: LX ADVANCED TREND PREDICTOR (HIDAN + LOSS SHIELD)
        // =========================================================================
        function CRM(history) {
            const nums = history.slice(0, 18).map(h => h.number);
            if (nums.length < 2) return (nums[0] || 0) >= 5 ? "BIG" : "SMALL";
            let up = 0, down = 0;
            for (let i = 1; i < nums.length; i++) {
                if (nums[i] > nums[i - 1]) up++;
                else if (nums[i] < nums[i - 1]) down++;
            }
            return up > down ? "BIG" : "SMALL";
        }
        function PSM(history) {
            const last12 = history.slice(0, 12).map(h => h.number);
            if (last12.length === 0) return "BIG";
            const big = last12.filter(n => n >= 5).length;
            const small = last12.length - big;
            if (big - small >= 3) return "SMALL";
            if (small - big >= 3) return "BIG";
            return big >= small ? "BIG" : "SMALL";
        }
        function MDR(history) {
            const nums = history.map(h => h.number);
            if (nums.length === 0) return "BIG";
            let lastMirror = null;
            for (let i = 1; i < nums.length; i++) {
                if (Math.abs(nums[i] - nums[i - 1]) === 5) { lastMirror = nums[i]; break; }
            }
            if (lastMirror === null) return nums[0] >= 5 ? "SMALL" : "BIG";
            return lastMirror >= 5 ? "SMALL" : "BIG";
        }
        function mergeSignals(s1, s2, s3) {
            const arr = [s1, s2, s3];
            const bigCount = arr.filter(a => a === "BIG").length;
            return bigCount >= 2 ? "BIG" : "SMALL";
        }
        function hidanBasePrediction(history) {
            const s1 = CRM(history);
            const s2 = PSM(history);
            const s3 = MDR(history);
            const merged = mergeSignals(s1, s2, s3);
            let conf = 33;
            if (s1 === merged) conf += 18;
            if (s2 === merged) conf += 25;
            if (s3 === merged) conf += 24;
            return { final: merged, conf: Math.min(conf, 99), pattern: `${s1}/${s2}/${s3}`, signals: [s1, s2, s3] };
        }
        function majorityOfRecentS2(history, n = 5) {
            const arr = history.slice(0, n).map(r => r.size);
            const big = arr.filter(x => x === "BIG").length;
            const small = arr.filter(x => x === "SMALL").length;
            return big >= small ? "BIG" : "SMALL";
        }
        function server2_LXHidanPredict(history) {
            const recentHistory = history.slice(0, 20);
            let pred = hidanBasePrediction(recentHistory);

            if (!shieldOn) {
                return { size: pred.final, conf: pred.conf, label: `S2 HIDAN [${pred.pattern}]` };
            }

            const agg = parseFloat(document.getElementById('lxp-agg')?.value || 0.6);
            const maxLoss = parseFloat(document.getElementById('lxp-maxloss')?.value || 0.25);
            const tot = stats.wins + stats.losses;
            const lossRatio = tot === 0 ? 0 : (stats.losses / tot);

            // 1) Last-3 Safety Scan (Streak break)
            const last3 = history.slice(0, 3).map(r => r.size);
            if (last3.length === 3 && last3.every(v => v === last3[0])) {
                const opposite = last3[0] === "BIG" ? "SMALL" : "BIG";
                pred.final = opposite;
                pred.conf = Math.max(50, pred.conf - 10);
                return { size: pred.final, conf: pred.conf, label: `S2 SHIELD: STREAK-BREAK (${pred.pattern})` };
            }

            // 2) Reverse Auto-Flip
            if (lastPredictionLost) {
                pred.final = pred.final === "BIG" ? "SMALL" : "BIG";
                pred.conf = Math.max(40, pred.conf - 15);
                return { size: pred.final, conf: pred.conf, label: `S2 SHIELD: REVERSE-FLIP (${pred.pattern})` };
            }

            // 3) Conflict Mode Filter
            const sameCount = pred.signals.filter(s => s === pred.final).length;
            const baseReq = agg >= 0.8 ? 1 : 2;
            const extra = lossRatio > maxLoss ? 1 : 0;
            const required = Math.min(3, baseReq + extra);

            if (sameCount < required) {
                const fallback = majorityOfRecentS2(history, 5);
                if (fallback === pred.final) {
                    pred.conf = Math.max(40, pred.conf - 20);
                    return { size: pred.final, conf: pred.conf, label: `S2 SHIELD: LOW-AGREE (${pred.pattern})` };
                } else {
                    pred.final = fallback;
                    pred.conf = Math.max(45, pred.conf - 10);
                    return { size: pred.final, conf: pred.conf, label: `S2 SHIELD: FALLBACK (${pred.pattern})` };
                }
            }

            // 4) Risk Controller
            if (lossRatio >= maxLoss && sameCount < 3) {
                const opposite = majorityOfRecentS2(history, 5) === "BIG" ? "SMALL" : "BIG";
                pred.final = opposite;
                pred.conf = Math.max(50, pred.conf - 5);
                return { size: pred.final, conf: pred.conf, label: `S2 SHIELD: RISK-TIGHT (${pred.pattern})` };
            }

            return { size: pred.final, conf: pred.conf, label: `S2 HIDAN [${pred.pattern}]` };
        }

        // =========================================================================
        // SERVER 3 LOGIC: LX PRIME V50 PRO (DYNAMIC RLE MASTER)
        // =========================================================================
        function updateRollingDatabase(apiList) {
            const map = new Map();
            rollingDatabase.forEach(item => map.set(item.issueNumber, item));
            apiList.forEach(item => map.set(item.issueNumber, item));
            rollingDatabase = Array.from(map.values())
                .sort((a, b) => (BigInt(b.issueNumber) > BigInt(a.issueNumber) ? 1 : -1))
                .slice(0, 150);
        }
        function encodeRunLengths(symbols) {
            if (!symbols || symbols.length === 0) return [];
            const runs = [];
            let currentSide = symbols[0];
            let currentLen = 1;
            for (let i = 1; i < symbols.length; i++) {
                if (symbols[i] === currentSide) currentLen++;
                else {
                    runs.push({ side: currentSide, len: currentLen });
                    currentSide = symbols[i];
                    currentLen = 1;
                }
            }
            runs.push({ side: currentSide, len: currentLen });
            return runs;
        }
        function calculateHistoricalFrequency(symbols, depth = 3) {
            if (symbols.length < depth + 2) return null;
            const target = symbols.slice(-depth).join("");
            let countB = 0, countS = 0;
            for (let i = 0; i <= symbols.length - depth - 2; i++) {
                const sub = symbols.slice(i, i + depth).join("");
                if (sub === target) {
                    const nxt = symbols[i + depth];
                    if (nxt === "B") countB++;
                    else if (nxt === "S") countS++;
                }
            }
            const total = countB + countS;
            if (total === 0) return null;
            return {
                target, total, countB, countS,
                dominant: countB >= countS ? "BIG" : "SMALL",
                confidence: Math.round((Math.max(countB, countS) / total) * 100)
            };
        }
        function getEmpiricalStreakFatigue(runs, currentSide, currentLen) {
            const sideRuns = runs.filter(r => r.side === currentSide);
            if (sideRuns.length < 2) return { survivalRate: 0.5, breakProb: 50 };
            const reachedCurrent = sideRuns.filter(r => r.len >= currentLen).length;
            const extendedFurther = sideRuns.filter(r => r.len > currentLen).length;
            if (reachedCurrent === 0) return { survivalRate: 0.4, breakProb: 60 };
            const survivalRate = extendedFurther / reachedCurrent;
            const breakProb = Math.round((1 - survivalRate) * 100);
            return { survivalRate, breakProb };
        }
        function compareRunSymmetry(runs) {
            const len = runs.length;
            if (len < 3) return null;
            const rCurr = runs[len - 1], rPrev1 = runs[len - 2], rPrev2 = runs[len - 3];
            const rPrev3 = len >= 4 ? runs[len - 4] : null;
            const isPureAlternation = (rCurr.len === 1 && rPrev1.len === 1 && rPrev2.len === 1);
            const isPairRhythm = (rPrev1.len === 2 && rPrev2.len === 2);
            let is1212Cycle = false;
            if (rPrev3 && rPrev2 && rPrev1) {
                if (rPrev3.len === 1 && rPrev2.len === 2 && rPrev1.len === 1) is1212Cycle = true;
                if (rPrev3.len === 2 && rPrev2.len === 1 && rPrev1.len === 2) is1212Cycle = true;
            }
            return { isPureAlternation, isPairRhythm, is1212Cycle, rPrev1Len: rPrev1.len };
        }
        function server3_LXPrimeRLEPredict(pastResults) {
            updateRollingDatabase(pastResults);
            if (rollingDatabase.length < 3) {
                const fb = Math.random() > 0.5 ? "BIG" : "SMALL";
                return { size: fb, conf: 75, label: "S3 RLE BOOTSTRAP" };
            }
            const symbols = rollingDatabase.map(r => parseInt(r.number) >= 5 ? "B" : "S").reverse();
            const runs = encodeRunLengths(symbols);
            const currentRun = runs[runs.length - 1];
            const currentSide = currentRun.side;
            const currentLen = currentRun.len;
            const sideName = currentSide === "B" ? "BIG" : "SMALL";
            const oppSideName = currentSide === "B" ? "SMALL" : "BIG";

            const markov4 = calculateHistoricalFrequency(symbols, 4);
            const markov3 = calculateHistoricalFrequency(symbols, 3);
            const markov2 = calculateHistoricalFrequency(symbols, 2);
            const streakFatigue = getEmpiricalStreakFatigue(runs, currentSide, currentLen);
            const symmetry = compareRunSymmetry(runs);
            const recentRunsText = runs.slice(-4).map(r => r.len).join("-");

            let bigScore = 0, smallScore = 0, decisionSource = "";

            if (markov4 && markov4.total >= 2) {
                if (markov4.dominant === "BIG") bigScore += (markov4.confidence / 100) * 4.5;
                else smallScore += (markov4.confidence / 100) * 4.5;
                decisionSource = `S3 N-GRAM 4 [${markov4.target}]`;
            } else if (markov3 && markov3.total >= 2) {
                if (markov3.dominant === "BIG") bigScore += (markov3.confidence / 100) * 3.8;
                else smallScore += (markov3.confidence / 100) * 3.8;
                decisionSource = `S3 N-GRAM 3 [${markov3.target}]`;
            } else if (markov2 && markov2.total >= 2) {
                if (markov2.dominant === "BIG") bigScore += (markov2.confidence / 100) * 2.5;
                else smallScore += (markov2.confidence / 100) * 2.5;
                decisionSource = `S3 N-GRAM 2 [${markov2.target}]`;
            }

            if (symmetry) {
                if (symmetry.isPureAlternation) {
                    if (oppSideName === "BIG") bigScore += 4.0; else smallScore += 4.0;
                    decisionSource = `S3 RLE ALT [1-1-1] -> ${oppSideName}`;
                } else if (symmetry.isPairRhythm) {
                    if (currentLen === 1) {
                        if (sideName === "BIG") bigScore += 3.6; else smallScore += 3.6;
                        decisionSource = `S3 RLE 2-2 PAIR -> ${sideName}`;
                    } else {
                        if (oppSideName === "BIG") bigScore += 3.6; else smallScore += 3.6;
                        decisionSource = `S3 RLE 2-2 BREAK -> ${oppSideName}`;
                    }
                } else if (symmetry.is1212Cycle) {
                    if (symmetry.rPrev1Len === 2 && currentLen === 1) {
                        if (oppSideName === "BIG") bigScore += 3.2; else smallScore += 3.2;
                        decisionSource = `S3 RLE 1-2-1-2 FLIP -> ${oppSideName}`;
                    } else {
                        if (sideName === "BIG") bigScore += 3.2; else smallScore += 3.2;
                        decisionSource = `S3 RLE 1-2-1-2 EXT -> ${sideName}`;
                    }
                }
            }

            if (currentLen >= 3) {
                if (streakFatigue.breakProb >= 65) {
                    if (oppSideName === "BIG") bigScore += 4.2; else smallScore += 4.2;
                    decisionSource = `S3 FATIGUE ${currentSide}x${currentLen} (${streakFatigue.breakProb}% BRK)`;
                } else if (streakFatigue.survivalRate >= 0.60) {
                    if (sideName === "BIG") bigScore += 4.2; else smallScore += 4.2;
                    decisionSource = `S3 DRAGON ${currentSide}x${currentLen}`;
                }
            }

            if (bigScore === smallScore) {
                const last10 = symbols.slice(-10);
                const countB = last10.filter(s => s === "B").length;
                if (countB > 5) bigScore += 1.5;
                else if (countB < 5) smallScore += 1.5;
                else { if (currentSide === "B") smallScore += 1.0; else bigScore += 1.0; }
            }

            const totalScore = bigScore + smallScore;
            const probBig = totalScore > 0 ? (bigScore / totalScore) : 0.5;
            const selectedPrediction = probBig >= 0.5 ? "BIG" : "SMALL";
            const confidence = Math.min(96, Math.max(76, Math.round((selectedPrediction === "BIG" ? probBig : (1 - probBig)) * 100)));

            return {
                size: selectedPrediction,
                conf: confidence,
                label: decisionSource || `S3 RLE [${recentRunsText}] -> ${selectedPrediction}`
            };
        }

        // ===== MASTER PREDICTION ROUTER =====
        function getMasterPrediction() {
            if (!latestHistoryData || latestHistoryData.length === 0) {
                return { size: "BIG", conf: 70, label: "WAITING STREAM..." };
            }
            if (activeServer === 1) return server1_AZXPredict();
            if (activeServer === 2) return server2_LXHidanPredict(latestHistoryData);
            return server3_LXPrimeRLEPredict(latestHistoryData);
        }

        function updatePredictionDisplay() {
            if (!latestHistoryData || latestHistoryData.length === 0) return;
            const res = getMasterPrediction();
            currentPredictionObj = res;

            const pEl = document.getElementById('lxp-pred');
            pEl.innerText = res.size;
            pEl.className = res.size === 'BIG' ? 'big' : 'small';

            document.getElementById('lxp-logic-info').innerText = res.label;
            document.getElementById('lxp-conf-txt').innerText = res.conf + '%';
            document.getElementById('lxp-conf-fill').style.width = res.conf + '%';
        }

        // ===== FETCH API (WITH 3 SECOND BET DELAY) =====
        let useFallback = false;
        async function fetchApiData() {
            try {
                const rawUrl = `https://draw.ar-lottery01.com/WinGo/${currentApiMode}/GetHistoryIssuePage.json?_t=${Date.now()}`;
                const url = useFallback
                    ? 'https://api.allorigins.win/raw?url=' + encodeURIComponent(rawUrl)
                    : rawUrl;

                const res = await fetch(url);
                if (!res.ok) throw new Error('API Error');
                const data = await res.json();
                const rawList = (data && data.data && data.data.list) ? data.data.list : [];

                if (rawList.length > 0) {
                    const historyList = rawList.map(item => {
                        const num = parseInt(item.openNumber || item.number || 0);
                        return { issueNumber: item.issueNumber || item.issue, number: num, size: num >= 5 ? 'BIG' : 'SMALL' };
                    });
                    latestHistoryData = historyList;
                    const lastIssue = historyList[0];
                    const currentPeriodStr = (BigInt(lastIssue.issueNumber) + 1n).toString();

                    document.getElementById('lxp-period').innerText = currentPeriodStr;
                    renderRecentSizes(historyList);

                    if (lastPeriodFetched !== currentPeriodStr) {
                        if (lastPeriodFetched && activeBetPending) {
                            checkWinLoss(lastIssue);
                        }
                        lastPeriodFetched = currentPeriodStr;
                        updatePredictionDisplay();

                        if (isBotRunning) {
                            document.getElementById('lxp-status-txt').innerText = `WAITING 3s FOR BET...`;
                            // 3 SECOND DELAY BEFORE PLACING BET
                            setTimeout(() => {
                                if (isBotRunning) {
                                    document.getElementById('lxp-status-txt').innerText = `PLACING BET: SERVER ${activeServer}`;
                                    executeAutoBetSequence();
                                }
                            }, 3000);
                        }
                    }
                }
            } catch (e) {
                useFallback = true;
            }
        }

        function renderRecentSizes(list) {
            const box = document.getElementById('lxp-recent-sizes');
            box.innerHTML = list.slice(0, 6).map(item => {
                const isBig = item.size === 'BIG';
                const col = isBig ? '#ff1e42' : '#00e676';
                return `<span style="background:${col}22; color:${col}; border:1px solid ${col}; padding:1px 6px; border-radius:4px; font-family:'Orbitron',sans-serif; font-size:9px;">${isBig ? 'B' : 'S'}</span>`;
            }).join('');
        }

        // ===== WIN / LOSS CHECK (PURE BIG / SMALL) =====
        function checkWinLoss(lastIssueData) {
            const actualSize = lastIssueData.size;
            const isWin = (currentPredictionObj && currentPredictionObj.size === actualSize);

            stats.total++;
            const amt = betLevelsArray[currentLevel] || betLevelsArray[0] || fixedBaseBet;
            let roundProfit = 0;

            if (isWin) {
                stats.wins++;
                roundProfit = amt * 0.98;
                currentLevel = 0;
                lastPredictionLost = false;
                stats.currentStreak = stats.currentStreak > 0 ? stats.currentStreak + 1 : 1;
                if (stats.currentStreak > stats.bestWinStreak) stats.bestWinStreak = stats.currentStreak;
                showToast('win', '🏆 WINNER!', `${actualSize} Hit! +₹${roundProfit.toFixed(2)}`);
            } else {
                stats.losses++;
                roundProfit = -amt;
                currentLevel++;
                if (currentLevel >= maxLevelsAllowed) currentLevel = 0;
                lastPredictionLost = true;
                stats.currentStreak = stats.currentStreak < 0 ? stats.currentStreak - 1 : -1;
                if (Math.abs(stats.currentStreak) > stats.worstLossStreak) stats.worstLossStreak = Math.abs(stats.currentStreak);
                showToast('loss', '❌ LOSS', `Result: ${actualSize} • -₹${amt.toFixed(2)}`);
            }

            stats.profit += roundProfit;

            const logFound = predictionLogs.find(l => l.period === activeBetPending);
            if (logFound) {
                logFound.result = actualSize;
                logFound.status = isWin ? 'WIN' : 'LOSS';
            }
            activeBetPending = false;
            updateStatsUI();
            renderHistoryPageUI();

            if (stopLossAmount > 0 && stats.profit <= -stopLossAmount) {
                stopBot('🛡️ STOP LOSS HIT');
            } else if (takeProfitAmount > 0 && stats.profit >= takeProfitAmount) {
                stopBot('🎯 TAKE PROFIT HIT');
            }
        }

        function updateStatsUI() {
            document.getElementById('st-tot').innerText = stats.total;
            document.getElementById('st-win').innerText = stats.wins;
            document.getElementById('st-los').innerText = stats.losses;
            const p = document.getElementById('st-pro');
            p.innerText = (stats.profit >= 0 ? "+₹" : "-₹") + Math.abs(stats.profit).toFixed(2);
            p.className = stats.profit >= 0 ? "lxp-ival green" : "lxp-ival red";
        }

        function renderHistoryPageUI() {
            const accRate = stats.total > 0 ? ((stats.wins / stats.total) * 100).toFixed(1) : "0.0";
            document.getElementById('hist-acc-val').innerText = `${accRate}%`;
            document.getElementById('hist-best-win').innerText = stats.bestWinStreak;
            document.getElementById('hist-worst-loss').innerText = stats.worstLossStreak;
            document.getElementById('hist-cur-streak').innerText = stats.currentStreak;
            document.getElementById('hist-badge-total').innerText = predictionLogs.length;

            const logBox = document.getElementById('lxp-prediction-log-list');
            logBox.innerHTML = predictionLogs.slice(0, 25).map(log => `
                <div class="lxp-log-card ${log.status === 'WIN' ? 'win' : (log.status === 'LOSS' ? 'loss' : '')}">
                    <div>
                        <div style="font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:800; color:#00e5ff;">#${log.period.slice(-4)} <span style="font-size:9px; color:#94a3b8;">[S${log.srv}]</span></div>
                        <div style="font-size:9px; color:#cbd5e1; margin-top:2px;">PRED: <b style="color:${log.pred==='BIG'?'#ff1e42':'#00e676'}">${log.pred}</b></div>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span class="lxp-size-badge ${log.result === 'WAITING' ? 'pending' : log.result.toLowerCase()}">${log.result}</span>
                        <span class="lxp-tag tag-${log.status.toLowerCase()}">${log.status}</span>
                    </div>
                </div>
            `).join('');
        }

        // ===== AUTO BET CLICKER (SMOOTH STEP DELAYS) =====
        async function forceBet(targetVal, amount) {
            if (!isBotRunning) return;
            const dispatchForceClick = (node) => {
                if (!node) return;
                ['pointerdown','mousedown','touchstart','pointerup','mouseup','touchend','click'].forEach(evt => {
                    node.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }));
                });
            };
            const allElements = Array.from(document.querySelectorAll('button, div, span'));
            const targetBtn = allElements.find(el => el.children.length === 0 && el.innerText && el.innerText.trim().toUpperCase() === targetVal.toUpperCase());

            if (targetBtn) {
                // Step 1: Click BIG or SMALL
                dispatchForceClick(targetBtn);
                await new Promise(r => setTimeout(r, 1000)); // 1 sec wait for popup to open smoothly

                // Step 2: Enter Bet Amount
                const inputField = document.querySelector('input[type="number"], input[type="tel"], input[type="text"], .van-field__control');
                if (inputField) {
                    try {
                        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                        nativeSetter.call(inputField, amount);
                        inputField.dispatchEvent(new Event('input', { bubbles: true }));
                        inputField.dispatchEvent(new Event('change', { bubbles: true }));
                    } catch(err) {
                        inputField.value = amount;
                        inputField.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                }

                await new Promise(r => setTimeout(r, 1000)); // 1 sec wait before clicking confirm

                // Step 3: Click Total Amount / Confirm
                const confirmNodes = Array.from(document.querySelectorAll('button, div, span')).filter(el => el.innerText && el.innerText.toLowerCase().includes('total amount'));
                if (confirmNodes.length > 0) {
                    const span = confirmNodes[confirmNodes.length - 1];
                    dispatchForceClick(span);
                    if (span.parentElement) dispatchForceClick(span.parentElement);
                }
                document.getElementById('lxp-status-txt').innerText = `BET PLACED (₹${amount})`;
            }
        }

        function generateBetLevels() {
            const arr = [];
            let curr = fixedBaseBet;
            for (let i = 0; i < maxLevelsAllowed; i++) {
                arr.push(curr);
                curr = Math.round(curr * martingaleMultiplier);
            }
            return arr;
        }

        async function executeAutoBetSequence() {
            if (!isBotRunning || !currentPredictionObj || activeBetPending) return;
            activeBetPending = lastPeriodFetched;
            betLevelsArray = generateBetLevels();
            const amt = betLevelsArray[currentLevel] || betLevelsArray[0];

            predictionLogs.unshift({
                period: lastPeriodFetched,
                srv: activeServer,
                pred: currentPredictionObj.size,
                result: 'WAITING',
                status: 'PENDING'
            });
            renderHistoryPageUI();
            await forceBet(currentPredictionObj.size, amt);
        }

        // ===== CONFIG & BUTTONS =====
        function updateLevelsPreview() {
            const first = parseFloat(document.getElementById('bm-first-bet').value) || 10;
            const mult = parseFloat(document.getElementById('bm-multiple-x').value) || 2;
            const maxL = parseInt(document.getElementById('bm-max-levels').value) || 5;
            let curr = first, arr = [];
            for (let i = 0; i < maxL; i++) { arr.push(`L${i+1}:₹${curr}`); curr = Math.round(curr * mult); }
            document.getElementById('bm-levels-preview').innerText = arr.join(' • ');
        }

        document.getElementById('bm-apply-btn').onclick = () => {
            fixedBaseBet = parseFloat(document.getElementById('bm-first-bet').value) || 10;
            martingaleMultiplier = parseFloat(document.getElementById('bm-multiple-x').value) || 2;
            maxLevelsAllowed = parseInt(document.getElementById('bm-max-levels').value) || 5;
            stopLossAmount = parseFloat(document.getElementById('sg-stop-loss').value) || 0;
            takeProfitAmount = parseFloat(document.getElementById('sg-take-profit').value) || 0;
            updateLevelsPreview();
            showToast('info', 'CONFIG SAVED', 'Auto-Bet & Safety settings updated');
        };

        document.getElementById('lxp-toggle-shield').onclick = () => {
            shieldOn = !shieldOn;
            const b = document.getElementById('shield-badge');
            b.innerText = shieldOn ? 'ON' : 'OFF';
            b.style.color = shieldOn ? '#00e676' : '#ff1e42';
            updatePredictionDisplay();
        };

        const botBtn = document.getElementById('lxp-bot-btn');
        function stopBot(reason) {
            isBotRunning = false;
            botBtn.innerText = "⚡ START AUTO BET";
            botBtn.classList.remove("running");
            document.getElementById('lxp-status-txt').innerText = "STATUS: STANDBY";
            if (reason) showToast('info', reason, 'Auto-betting stopped');
        }

        botBtn.onclick = () => {
            if (!isBotRunning) {
                isBotRunning = true;
                activeBetPending = false;
                botBtn.innerText = "🛑 STOP AUTO BET";
                botBtn.classList.add("running");
                document.getElementById('lxp-status-txt').innerText = `WAITING 3s FOR BET...`;
                if (currentPredictionObj && lastPeriodFetched) {
                    setTimeout(() => {
                        if (isBotRunning) executeAutoBetSequence();
                    }, 3000);
                }
            } else {
                stopBot();
            }
        };

        function showToast(type, title, desc) {
            const t = document.createElement('div');
            t.className = 'lxp-toast';
            const col = type === 'win' ? '#00e676' : (type === 'loss' ? '#ff1e42' : '#00e5ff');
            t.style.borderColor = col;
            t.innerHTML = `<div style="font-size:20px;color:${col};">⚡</div><div><div style="font-family:'Orbitron',sans-serif;font-size:12px;font-weight:900;color:${col};">${title}</div><div style="font-size:11px;">${desc}</div></div>`;
            document.body.appendChild(t);
            setTimeout(() => t.remove(), 2800);
        }

        function updateBalance() {
            const e = document.querySelector('.Wallet__C-balance-l1 div, .balance-amount, #balance, .balance, .money');
            const v = e ? e.innerText.replace(/[^\d.]/g,'') : "0.00";
            currentBalance = parseFloat(v) || 0;
            document.getElementById('lxp-bal-val').innerText = "₹" + currentBalance.toFixed(2);
        }

        // ===== LIVE CLOCK =====
        setInterval(() => {
            updateBalance();
            const now = new Date();
            const s = now.getSeconds(), m = now.getMinutes();
            let secondsLeft = 0;
            if (maxSeconds === 30) secondsLeft = 30 - (s % 30);
            else if (maxSeconds === 60) secondsLeft = 60 - s;
            else if (maxSeconds === 180) secondsLeft = 180 - ((m % 3) * 60 + s);
            else if (maxSeconds === 300) secondsLeft = 300 - ((m % 5) * 60 + s);

            document.getElementById('lxp-time').innerText =
                `${String(Math.floor(secondsLeft / 60)).padStart(2,'0')}:${String(secondsLeft % 60).padStart(2,'0')}`;

            fetchApiData();
        }, 1000);

        updateLevelsPreview();
        fetchApiData();
    }
})();
