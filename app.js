// ============================================================
// app-combined.js — UpStaff Assessment Portal
// Combined: app.js + styles.css (CSS auto-injected into <head>)
// Load this single file in both index.html and test-stage.html
// ============================================================

// ── CSS INJECTION ────────────────────────────────────────────
(function injectStyles() {
  const css = `:root {
  --bg: #0b1120;
  --bg2: #0f1a2e;
  --bg3: #152338;
  --card: #1a2d45;
  --border: #1e3a52;
  --accent: #00c4d4;
  --text: #e8f0f8;
  --text2: #7baabf;
  --green: #22c55e;
  --red: #ef4444;
  --yellow: #f59e0b;
  --sidebar-w: 250px;
}

[data-theme="light"] {
  --bg: #f5f7fa;
  --bg2: #eef1f5;
  --bg3: #e4e9f0;
  --card: #ffffff;
  --border: #c8d6e0;
  --text: #1e2d3d;
  --text2: #4a6275;
  --accent: #0d7a8a;
  --green: #0e7a5a;
  --red: #c0392b;
  --yellow: #b7770d;
}


* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


body {
  padding: 0;
  font-family: "Roboto", sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  transition:
  background 0.3s,
  color 0.3s;
  zoom: 0.98;
  
}

::placeholder {
  color: var(--text2);
  opacity: 0.7;
}

/* NAV */
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 32px;
  background: #0d111700;
  position: sticky;
  top: 0;
  z-index: 200;
}

.logo {
  display: flex;
  align-items: center;
}

[data-theme="light"] .logo-dark-mode {
  display: none !important;
}

[data-theme="light"] .logo-light-mode {
  display: inline !important;
}

[data-theme="dark"] .logo-light-mode {
  display: none !important;
}

[data-theme="dark"] .logo-dark-mode {
  display: inline !important;
}

.logo-ic {
  color: var(--accent);
}

.theme-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border: 1px solid #30363d00;
  background: #61595900;
  color: #000000;
  border-radius: 8px;
  cursor: pointer;
  font-family: "DM Sans", sans-serif;
  font-size: 0.82rem;
  transition: all 0.2s;
}

.theme-btn:hover {
  border-color: #0FD3EE;
  color: #000000;
}

[data-theme="light"] .theme-btn,
[data-theme="light"] .theme-btn:hover {
  color: #1c1c1c;
}

[data-theme="dark"] .theme-btn,
[data-theme="dark"] .theme-btn:hover {
  color: #f1f5f8;
}
/* LANDING */
#landing {
  padding: 8px clamp(24px, 5vw, 80px) 60px;
  margin-top: 1;
}
.l-title {
  text-align: center;
  font-family:  "Poppins", sans-serif;
  font-size: clamp(4.5rem, 10vw, 5.9rem);
  font-weight: 700;
  letter-spacing: 0px;
  color: #e1f6f4;
  text-transform: uppercase;
   margin-bottom: 20px;
   margin-top: 0;
}

.portal-outline {
  -webkit-text-stroke: 2px black;
}

.l-sub {
  text-align: center;
  color: var(--text2);
  font-size: 0.95rem;
  margin-bottom: 10px;
}

.cards {
  display: grid;
  margin: 0 auto;
  gap: 12px;
  padding: 0 12px 80px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  justify-content: center;
}

.p-card {
  border: 1px solid rgba(45, 215, 245, 0.2);
  border-radius: 20px;
  padding: 50px 25px;
  cursor: pointer;
  transition: all 0.25s;
  position: relative;
  width: 100%;
  text-align: center;
  margin-bottom: 40px;
  background: linear-gradient(135deg, #011c3a 0%, #000d1c 50%, #031632 100%);
 
}
.p-card:hover:not(.locked) {
  border-color: #2dd7f5;
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(13, 31, 60, 0.8), 0 0 24px rgba(45, 215, 245, 0.1);
}

.p-card.locked {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}

.p-title {
  font-family: "Roboto", sans-serif;
  font-weight: 10;
  font-size: 3rem;
  
  
}

.p-desc {
  color: #c4fcff;
  line-height: 1.65;
  margin-bottom: 16px;
}

.p-tags {
  display: flex;
  gap: 6px;
  margin-bottom: 18px;
  margin-top: 20px;
  justify-content: center;
}


.tag {
display: flex;
  padding: 3px;
  border-radius: 25px;
  border: 1px solid #44d7e9;
  color: #44d7e9;
  font-size: .90rem;
  width: 8rem;
  text-align: center;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.p-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.p-meta {
  color: var(--text2);
  font-size: 0.78rem;
}

.p-cta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge {
  background: #44d7e9;
  color: #000;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
}

.arr {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #44d7e9;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  font-size: 0.9rem;
}

/* PORTAL */
#portal {
  display: none;
}

.p-layout {
  display: flex;
  min-height: calc(100vh - 57px);
  
}

/* SIDEBAR */
.sb {
  background: linear-gradient(180deg, #060d1a 0%, #0a1628 40%, #0d1f3c 100%);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.sb-top {
  padding: 14px 18px 12px;
  border-bottom:1px solid #07828f;
}

.sb-portal {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #008eaf;
  font-size: 1rem;
  cursor: pointer;
  font-weight: 700;
  border-radius: 8px;
  transition: all 0.15s;
}

.sb-portal:hover {
  color: #06d4f8;
}

.sb-sec-lbl {
  padding: 14px 18px 5px;
  color: #3397a6ce;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.sb-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  color: #c9e3e7;
  border-left: 3px solid transparent;
  transition: background 0.15s;
}


.sb-group.open {
  border-left-color: var(--accent);
}

.sb-group .sa {
  font-size: 0.7rem;
  transition: transform 0.2s;
}

.sb-group.open .sa {
  transform: rotate(180deg);
}

.sb-kids {
  overflow: hidden;
  max-height: 0;
  transition: max-height 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.sb-kid {
  padding: 16px 18px 16px 32px;
  color: var(--text2);
  cursor: pointer;
  border-left: 3px solid transparent;
  border-bottom: 2px solid transparent;
  transition: all 0.15s;
  font-size: .85rem;
  text-transform: uppercase;
  white-space: normal;
  word-break: break-word;
  text-decoration: none;
}

@keyframes sidebarPop {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.04) translateX(6px); background: rgba(45,215,233,0.15); }
  100% { transform: scale(1) translateX(0); }
}

.sb-kid.pop {
  animation: Zoomin 0.25s ease forwards;
}
.sb-kid .sk-sub {
  display: block;
  
  color: var(--text2);
  margin-top: 3px;
}

.sb-kid.active {
  color: #09F3FF;
  border-left-color: #110101;
  background: rgba(134, 212, 231, 0.199);
  font-size: 1.05rem;
  padding: 20px 18px 20px 32px;
  white-space: normal;
  word-break: break-word;
  overflow: visible;
  text-decoration: none;
  border-bottom: 2px solid #44D7E9;
  transform: scaleX(1.03);
  transform-origin: left;
  transition: all 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

#nav-kt.active,
#nav-wt.active,
#nav-ta.active {
  border-bottom: 2px solid #00B9CF !important;
}

.sb-locked-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  font-size: 0.95rem;
  color: var(--text2);
  opacity: 0.4;
}

.lk-badge {
  font-size: 0.7rem;
  background: var(--bg3);
  border: 1px solid var(--border);
  padding: 2px 8px;
  border-radius: 5px;
}

.sb-foot {
  margin-top: auto;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
}

.back-btn {
  width: 100%;
  padding: 8px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text2);
  cursor: pointer;
  font-family: "DM Sans", sans-serif;
  font-size: 0.8rem;
  transition: all 0.15s;
}

.back-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* MAIN */
.main {
  flex: 1;
  overflow-y: auto;
}

.bc {
  padding: 13px 32px;
  color: #0ec9dc;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.bc span {
  color: #0ec9dc;
  font-weight: 500;

}

.mb {
  padding: 28px 36px;
}

#sec-ta.on,
#sec-wt.on,
#sec-kt.on {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 110px);
}

#sec-ta .sel-panel,
#sec-wt #wt-setup,
#sec-kt #kt-setup {
  width: 100%;
  max-width: 700px;
}

#sec-ta #ta-active {
  width: 100%;
  max-width: 900px;
}

#sec-ta #ta-results,
#sec-wt #wt-results,
#sec-kt #kt-results {
  width: 100%;
  max-width: 700px;
}

#sec-wt #wt-active {
  width: 100%;
  max-width: 1000px;
}

#sec-kt #kt-active {
  width: 100%;
  max-width: 800px;
}

/* SECTION */
.sec {
  display: none;
}

.sec.on {
  display: block;
}

/* SELECT PANEL */
.sel-panel {
  border: 1px solid #1a3a6b;
  border-radius: 30px;
  padding: clamp(30px, 4vw, 70px) clamp(36px, 5vw, 80px);
  max-width: clamp(600px, 55vw, 1100px);
  background: linear-gradient(160deg, #0a1628 0%, #0d1f3c 50%, #102347 100%);
  box-shadow: 0 8px 40px rgba(6, 13, 26, 0.6);
}

.sel-panel-out h3 {
  font-family: "Poppins", sans-serif;
  font-size: 2rem;
  color: #1db2d4;
  margin-bottom: 20px;
  text-align: center;
}

.dd {
  position: relative;
  margin-bottom: 22px;
}

.dd label {
  display: block;
  font-size: 0.85rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 8px;
  font-family: "Poppins", sans-serif;
}

.sel {
  width: 100%;
  padding: clamp(14px, 1.2vw, 14px) 40px clamp(14px, 1.2vw, 14px) 14px;
  background: #1a3a6b;
  border: 1px solid #1a3a6b;
  border-radius: 12px;
  color: #ffffff;
  font-family: "Roboto", sans-serif;
  font-size: clamp(0.95rem, 1.1vw, 1.2rem);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  size: 1;
  transition: border-color 0.2s;
  display: block;
}

.sel:focus {
  outline: none;
  border-color: var(--accent);
}

[data-theme="light"] .sel {
  background: linear-gradient(135deg, #96BEC3 0%, #A8CDD1 100%);
  border: 1px solid #7AADB3;
  color: #1A3A3F;
}

[data-theme="light"] .sel-panel {
  background: #FFFFFF;
  border: 1px solid #B2D8E3;
  box-shadow: 0 8px 32px rgba(42, 143, 163, 0.10);
}

[data-theme="light"] .p-card {
  background:linear-gradient(135deg, #D8FCFF 0%, #71ECF9 50%, #00CADA 100%);
  box-shadow: 0 4px 24px rgba(26, 92, 101, 0.12), 0 1px 4px rgba(26, 58, 63, 0.08);
  border: 1px solid #7AADB3;
}

[data-theme="light"] .wt-stats {
  background: linear-gradient(90deg, #B8D8DB 0%, #BCDFE2 50%, #C8E6E9 100%);
  border: 1px solid #7AADB3;
}

[data-theme="light"] .tbl-wrap {
  background: linear-gradient(160deg, #B8D8DB 0%, #BCDFE2 100%);
  border: 1px solid #7AADB3;
}

[data-theme="light"] .q-card {
  background: linear-gradient(135deg, #B8D8DB 0%, #BCDFE2 60%, #C8E6E9 100%);
  border: 1px solid #7AADB3;
}
[data-theme="light"] .res-box {
  background: linear-gradient(160deg, #BCDFE2 0%, #B8D8DB 50%, #A8CDD1 100%);
  border: 1px solid #7AADB3;
  box-shadow: 0 8px 32px rgba(26, 92, 101, 0.12);
}

[data-theme="light"] nav {
  background: linear-gradient(160deg, #DFF4FA 0%, #BFE8F6 60%, #9EDDF1 100%);
  border-bottom: 1px solid #ffffff00;
  box-shadow: 0 2px 16px #ffffff00;
}

[data-theme="light"] .sb {
  background: linear-gradient(160deg, #DFF4FA 0%, #BFE8F6 60%, #9EDDF1 100%);
  border-right: 1px solid rgba(255,255,255,0.3);
}
[data-theme="light"] .sb-top {
  border-bottom: 1px solid #7AADB3;
}
[data-theme="light"] .ts-q-card,
[data-theme="light"] .sel-panel,
[data-theme="light"] #verbal-mb p,
[data-theme="light"] #verbal-mb li,
[data-theme="light"] #verbal-mb span,
[data-theme="light"] #verbal-mb ol,
[data-theme="light"] #verbal-mb ul {
  color: #042c3f !important;
}

[data-theme="light"] #verbal-mb a {
  color: var(--accent) !important;
}

[data-theme="light"] .bc {
  color: #042c3f;
  background: linear-gradient(160deg, #DFF4FA 0%, #BFE8F6 60%, #9EDDF1 100%);
  border-bottom: 1px solid #ffffff00;
}

.title-accent {
  color: #0dddff;
}

[data-theme="light"] .title-accent {
  color: #000e0f;
}

[data-theme="light"] .l-title {
  color: #3acffe;
}

[data-theme="light"] .portal-outline {
  -webkit-text-stroke: 1px black;
}

[data-theme="light"] .sb-kid {
  color: #042c3f;
}

[data-theme="light"] .sb-kid.active {
  color: #009DB6;
}



[data-theme="light"] .tag {
  border-color: #0b7ca9;
  color: #002256;
}

[data-theme="light"] .badge {
  background: #1A5C65;
  color: #DDEEF0;
}

[data-theme="light"] .arr {
  background: #1A5C65;
  color: #DDEEF0;
}

[data-theme="light"] .sb-kid.active {
  color: #009DB6;
  border-left-color: #1A5C65;
  background: rgba(26, 92, 101, 0.12);
  font-weight: 700;
}

[data-theme="light"] .sb-group.open {
  color: #1A5C65;
  border-left-color: #1A5C65;
}

[data-theme="light"] .l-sub {
  color: #0d6e8a;
}

[data-theme="light"] .p-title {
  color: #232a2d;
}

[data-theme="light"] .p-desc {
  color: #0d6e8a;
}

[data-theme="light"] .p-meta {
  color: #0d6e8a;
}

[data-theme="light"] .sec-h2 {
  color: #042c3f;
}

[data-theme="light"] .sec-sub {
  color: #0d6e8a;
}

[data-theme="light"] .ws-val {
  color: #0a5a7a;
}

[data-theme="light"] .ws-lbl {
  color: #042c3f;
}

[data-theme="light"] .rv {
  color: #0a5a7a;
}

[data-theme="light"] .rl {
  color: #0d6e8a;
}

[data-theme="light"] .res-box h3 {
  color: #042c3f;
}

[data-theme="light"] .q-txt {
  color: #042c3f;
}

[data-theme="light"] .dd label {
  color: #042c3f;
}

[data-theme="light"] .sel-panel-out h3 {
  color: #042c3f;
}

[data-theme="light"] .ts-q-txt {
  color: #042c3f;
}

[data-theme="light"] .ts-stat-val {
  color: #0a5a7a;
}

[data-theme="light"] .ts-stat-lbl {
  color: #042c3f;
}

[data-theme="light"] .ts-res-val {
  color: #0a5a7a;
}

[data-theme="light"] .ts-res-lbl {
  color: #0d6e8a;
}

[data-theme="light"] .ts-res-title {
  color: #042c3f;
}

[data-theme="light"] .ts-timer-num {
  color: #0a5a7a;
}

[data-theme="light"] .ts-timer-lbl {
  color: #0d6e8a;
}

[data-theme="light"] .ts-test-label {
  color: #0a5a7a;
}

[data-theme="light"] .ts-test-title {
  color: #042c3f;
}

[data-theme="light"] .ts-kt-qnum {
  color: #1A3A3F;
  background: linear-gradient(135deg, #A8CDD1 0%, #B8D8DB 100%);
  border: 1px solid #7AADB3;
}

[data-theme="light"] .tbl th {
  color: #042c3f;
}

[data-theme="light"] .tbl td {
  color: #042c3f;
}

[data-theme="light"] .tbl td:first-child {
  color: #0d6e8a;
}

[data-theme="light"] .tw {
  color: #042c3f;
}

[data-theme="light"] .ti {
  color: #1A3A3F;
  border-bottom: 1px solid #7AADB3;
}

[data-theme="light"] .bc span {
  color: #042c3f;
}

[data-theme="light"] .ts-tbl th {
  color: #042c3f;
}

[data-theme="light"] .ts-tbl td {
  color: #042c3f;
}

[data-theme="light"] .ts-tbl td:first-child {
  color: #0d6e8a;
}

[data-theme="light"] .ts-input-hint {
  color: #0d6e8a;
}

[data-theme="light"] .ts-res-sub {
  color: #0d6e8a;
}

[data-theme="light"] .lk-badge {
  color: #1A3A3F;
  background: rgba(26, 92, 101, 0.12);
  border: 1px solid rgba(26, 58, 63, 0.25);
}

[data-theme="light"] .sb-locked-row {
  color: #042c3f;
}

[data-theme="light"] .back-btn {
  color: #042c3f;
  border-color: rgba(4, 44, 63, 0.3);
}

[data-theme="light"] .back-btn:hover {
  color: #042c3f;
  border-color: #042c3f;
}

[data-theme="light"] #ta-passage {
  color: #042c3f;
}

[data-theme="light"] .ts-bc {
  color: #1A5C65;
  background: linear-gradient(160deg, #DFF4FA 0%, #BFE8F6 60%, #9EDDF1 100%);
  border-bottom: 1px solid rgba(126, 209, 237, 0.5);
}

[data-theme="light"] .ts-bc-cur {
  color: #1A5C65;
  font-weight: 0;
}

[data-theme="light"] .ts-back-btn {
  color: #042c3f;
  border-color: rgba(16, 104, 147, 0);
}

[data-theme="light"] .ts-back-btn:hover {
  color: #0FD3EE;
  border-color: #0FD3EE;
}

.dda {
  position: absolute;
  right: 16px;
  top: 44px;
  pointer-events: none;
  color: var(--text2);
  font-size: 0.8rem;
}

.go-btn {
  
  display: block;
  margin: 0 auto;
  padding: clamp(12px, 1.2vw, 20px);
  color: #fff;
  border: none;
  border-radius: 30px;
  font-family: "Roboto", sans-serif;
  font-weight: 500;
  font-size: clamp(1rem, 1vw, 1rem);
  cursor: pointer;
  margin-top: 12px;
  transition: all 0.2s;
  background: #7da1a7;
}

.go-btn:hover {
  background: #08bad8;
}

.go-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* WORD TYPING TABLE */
.wt-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.wt-hdr-left h2 {
  font-family: "Syne", sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
}

.wt-hdr-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.skip-btn {
  padding: 8px 16px;
  background: var(--bg3);
  border: 1px solid var(--yellow);
  color: var(--yellow);
  border-radius: 8px;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  transition: all 0.2s;
}

.skip-btn:hover {
  background: var(--yellow);
  color: #000;
}

.timer-box {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.t-num {
  font-family: "Syne", sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}

.t-lbl {
  font-size: 0.68rem;
  color: var(--text2);
}

.t-bar {
  width: 90px;
  height: 3px;
  background: var(--border);
  border-radius: 2px;
  margin-top: 4px;
  overflow: hidden;
}

.t-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
  transition: width 1s linear;
}

.wt-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: linear-gradient(90deg, #060d1a 0%, #0d1f3c 50%, #102347 100%);
  border: 1px solid #1a3a6b;
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 20px;
}

.ws {
  padding: 18px;
  text-align: center;
  border-right: 1px solid var(--border);
}

.ws:last-child {
  border-right: none;
}

.ws-val {
  font-family: "Syne", sans-serif;
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--accent);
}

.ws-lbl {
  font-size: 0.7rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 2px;
}

.tbl-wrap {
  background: linear-gradient(160deg, #0a1628 0%, #102347 100%);
  border: 1px solid #1a3a6b;
  border-radius: 14px;
  overflow: hidden;
}

.tbl {
  width: 100%;
  border-collapse: collapse;
}

.tbl thead tr {
  background: var(--bg3);
}

.tbl th {
  padding: 11px 16px;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text2);
  text-align: left;
}

.tbl th:first-child {
  width: 50px;
  text-align: center;
}

.tbl th:last-child {
  width: 90px;
  text-align: center;
}

.tbl tbody tr {
  border-top: 1px solid var(--border);
}

.tbl td {
  padding: 9px 16px;
  font-size: 0.875rem;
  vertical-align: middle;
}

.tbl td:first-child {
  text-align: center;
  color: var(--text2);
  font-size: 0.8rem;
}

.tbl td:last-child {
  text-align: center;
}

.tw {
  font-family: "Syne", sans-serif;
  font-weight: 700;
  color: #ffffff;
  font-size: 0.95rem;
}

.ti {
  width: 100%;
  padding: 4px 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  border-radius: 0;
  color: var(--text);
  font-family: "Spectral", monospace;
  font-size: 1.1rem;
}

.ti:focus {
  outline: none;
  border-color: var(--accent);
}

.ti.ok {
  border-color: var(--green);
  background: rgba(34, 197, 94, 0.08);
}

.ti.err {
  border-color: var(--red);
  background: rgba(239, 68, 68, 0.08);
}

.ti:disabled {
  opacity: 0.65;
}

.st-dash {
  color: var(--text2);
}

.st-ok {
  color: var(--green);
}

.st-err {
  color: var(--red);
}

/* PASSAGE TYPING */
.passage {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px 24px;
  font-size: 1rem;
  line-height: 2;
  letter-spacing: 0.3px;
  margin-bottom: 16px;
  color: var(--text2);
}

.passage .pc {
  color: var(--green);
}

.passage .pw {
  color: var(--red);
  background: rgba(239, 68, 68, 0.12);
  border-radius: 2px;
}

.passage .pcu {
  border-bottom: 2px solid var(--accent);
  color: var(--text);
}

.txt-area {
  width: 100%;
  padding: 14px 16px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text);
  font-family: "DM Sans", sans-serif;
  font-size: 1rem;
  resize: none;
  height: 82px;
}

.txt-area:focus {
  outline: none;
  border-color: var(--accent);
}

.txt-area:disabled {
  opacity: 0.5;
}

/* KNOWLEDGE */
.k-pbar {
  height: 4px;
  background: var(--border);
  border-radius: 2px;
  margin-bottom: 20px;
  overflow: hidden;
}

.k-pfill {
  height: 100%;
  background: var(--accent);
  transition: width 0.3s;
}

.q-card {
  background: linear-gradient(135deg, #0a1628 0%, #0d1f3c 60%, #102347 100%);
  border: 1px solid #1a3a6b;
  border-radius: 12px;
  padding: 24px;
}

.q-txt {
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.65;
  margin-bottom: 18px;
}

.opts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.opt {
  padding: 10px 16px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  text-align: left;
  cursor: pointer;
  font-family: "DM Sans", sans-serif;
  font-size: 0.875rem;
  transition: all 0.15s;
}

.opt:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.opt.sel {
  border-color: var(--accent);
  background: rgba(45, 212, 191, 0.1);
  color: var(--accent);
}

.q-nav {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.qb {
  padding: 9px 22px;
  border-radius: 8px;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 600;
  font-size: 0.84rem;
  border: 1px solid var(--border);
  background: var(--bg3);
  color: var(--text);
  transition: all 0.2s;
}

.qb.pri {
  background: var(--accent);
  border-color: var(--accent);
  color: #000;
}

.qb:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* RESULTS */
.res-box {
  background: linear-gradient(160deg, #0a1628 0%, #0d1f3c 50%, #102347 100%);
  border: 1px solid #1a3a6b;
  border-radius: 16px;
  padding: 32px;
  max-width: 560px;
  box-shadow: 0 8px 32px rgba(6, 13, 26, 0.5);
}

.res-box h3 {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 1.4rem;
  margin-bottom: 24px;
  color: var(--accent);
}

.rg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 24px;
}

.rs {
  background: var(--bg3);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
}

.rv {
  font-family: "Syne", sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: var(--accent);
}

.rl {
  font-size: 0.75rem;
  color: var(--text2);
  margin-top: 3px;
}

.ract {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-g {
  padding: 9px 18px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-family: "DM Sans", sans-serif;
  transition: all 0.2s;
}

.btn-g:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-sv {
  padding: 9px 18px;
  border: none;
  border-radius: 8px;
  background: var(--green);
  color: #fff;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 700;
}

.btn-nx {
  padding: 9px 18px;
  border: none;
  border-radius: 8px;
  background: var(--accent);
  color: #000;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 700;
}

/* TOAST */
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--green);
  color: #fff;
  padding: 11px 20px;
  border-radius: 10px;
  font-family: "Syne", sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  z-index: 999;
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.toast.show {
  opacity: 1;
}

/* H2 util */
.sec-h2 {
  font-family: "Syne", sans-serif;
  font-weight: 700;
  font-size: 1.4rem;
  margin-bottom: 6px;
}

.sec-sub {
  color: var(--text2);
  font-size: 0.875rem;
  margin-bottom: 20px;
}

/* ----------------------Test-stage----------------------- */

/* PAGE */
.ts-page {
  font-family: "Archivo Black", sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

/* NAV */
.ts-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 40px;
  border-bottom: 1px solid #022029;
  position: sticky;
  top: 0;
  z-index: 200;
}

.ts-nav-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ts-back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 16px;
  background: transparent;
  border: 1px solid #fff0;
  border-radius: 8px;
  color: #fff;
  font-family: "DM Sans", sans-serif;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
}
#test-container {
  font-family: "Spectral", sans-serif;
}

.ts-back-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* BREADCRUMB */
.ts-bc {
  padding: 10px 40px;
  font-size: 0.7rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0px;
  border-bottom: 1px solid #04242914;
  background: #d9e3e700;
  display: flex;
  align-items: center;
  gap: 6px;
}

.ts-bc-sep {
  opacity: 0.4;
}

.ts-bc-cur {
  color: var(--accent);
}

/* BODY */
.ts-body {
  flex: 1;
  padding: clamp(24px, 3vw, 60px) clamp(24px, 4vw, 80px) clamp(40px, 5vw, 100px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* TEST HEADER */
.ts-hdr {
  width: 100%;
  max-width: 960px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
}

.ts-hdr-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ts-test-label {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: var(--accent);
  margin-bottom: 2px;
}

.ts-test-title {
  font-family: "Archivo Black", sans-serif;
  font-size: 1.4rem;

  color: #44d7e9;
  line-height: 1.1;
}

.ts-hdr-right {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

/* TIMER */
.ts-timer {
  display: flex;
  flex-direction: column;
  align-items: center;

  border-radius: 14px;
  padding: 10px 20px;
  min-width: 100px;
}

.ts-timer-num {
  font-family: "Syne", sans-serif;
  font-size: clamp(1.8rem, 2vw, 2.8rem);
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}

.ts-timer-lbl {
  font-size: 0.63rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-top: 2px;
}

.ts-timer-bar {
  width: 100%;
  height: 3px;
  background: var(--border);
  border-radius: 2px;
  margin-top: 6px;
  overflow: hidden;
}

.ts-timer-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
  transition: width 1s linear;
}

/* SKIP BUTTON */
.ts-skip-btn {
  padding: 9px 18px;
  background: transparent;
  border: 1px solid #1bc6ee;
  color: #1bc6ee;
  border-radius: 8px;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  transition: all 0.2s;
  white-space: nowrap;
}

.ts-skip-btn:hover {
  background: #1bc6ee;
  color: #000;
}

/* PASSAGE BOX */
.ts-passage-wrap {
  max-width: clamp(860px, 72vw, 1400px);
  border: 1px solid #1a3a6b;
  border-radius: 16px;
  padding: clamp(24px, 2.5vw, 48px) clamp(28px, 3vw, 56px);
  margin: 0 auto 16px;
  overflow: hidden;
  position: relative;
  height: auto;
  min-height: clamp(180px, 15vw, 320px);
  background: linear-gradient(135deg, #060d1a 0%, #0a1628 50%, #0d1f3c 100%);
}

.ts-passage-wrap::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), transparent);
  border-radius: 16px 16px 0 0;
}

#ta-passage {
  font-family: "Spectral", monospace;
  font-size: clamp(1.4rem, 1.6vw, 2.4rem);
  line-height: 2;
  letter-spacing: 0.4px;
  color: var(--text2);
  width: 100%;
  overflow: hidden;
}
#ta-sub-wrap {
  display: none;
}

#ta-sub-wrap.visible {
  display: block !important;
}

/* TYPING INPUT */
.ts-input-wrap {
  position: relative;
  width: 100%;
  max-width: 960px;
  margin-bottom: 8px;
}

.ts-input {
  position: fixed;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.ts-input-hint {
  font-size: 0.73rem;
  color: var(--text2);
  margin-top: 6px;
  opacity: 0.7;
  width: 100%;
  max-width: 960px;
}

.ts-input-wrap {
  display: none;
}

.ts-input-mirror {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 16px 20px;
  font-family: "Spectral", monospace;
  font-size: 2rem;
  line-height: 2;
  pointer-events: none;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: break-word;
  overflow: hidden;
  z-index: 3;
  border: 2px solid transparent;
  border-radius: 12px;
  box-sizing: border-box;
  max-height: 160px;
}

/* STATS BAR */
.ts-stats-bar {
  width: 100%;
  max-width: clamp(860px, 72vw, 1400px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid #1a3a6b;
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 20px;
  background: linear-gradient(90deg, #060d1a 0%, #0d1f3c 50%, #102347 100%);
}

.ts-stat {
  padding: 16px 20px;
  text-align: center;
  border-right: 1px solid var(--border);
}

.ts-stat:last-child {
  border-right: none;
}

.ts-stat-val {
  font-family: "Syne", sans-serif;
  font-size: clamp(1.4rem, 1.6vw, 2.2rem);
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}

.ts-stat-lbl {
  font-size: 0.65rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-top: 4px;
}

/* WORD TABLE */
.ts-tbl-wrap {
  width: 100%;
  max-width: 960px;
}


.ts-tbl {
  width: 100%;
  border-collapse: collapse;
}

.ts-tbl thead tr {
  background: var(--bg3);
}

.ts-tbl th {
  padding: 11px 18px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--text2);
  text-align: left;
}

.ts-tbl th:first-child {
  width: 48px;
  text-align: center;
}

.ts-tbl th:last-child {
  width: 90px;
  text-align: center;
}

.ts-tbl tbody tr {
  border-top: none;
}

.ts-tbl tbody tr:hover {
  background: transparent;
}

.ts-tbl td {
  padding: 9px 18px;
  font-size: 0.875rem;
  vertical-align: middle;
  border: none;
}

.ts-tbl td:first-child {
  text-align: center;
  color: var(--text2);
  font-size: 0.78rem;
}

.ts-tbl td:last-child {
  text-align: center;
}

/* KNOWLEDGE TEST */
.ts-kt-wrap {
  max-width: clamp(820px, 68vw, 1300px);
  width: 100%;
}

.ts-kt-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.ts-kt-qnum {
  font-size: 0.8rem;
  color: var(--text2);
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 4px 14px;
}

.ts-pbar {
  height: 5px;
  background: var(--border);
  border-radius: 3px;
  margin-bottom: 24px;
  overflow: hidden;
}

.ts-pfill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #38bdf8);
  border-radius: 3px;
  transition: width 0.35s ease;
}

.ts-q-card {
 
  border-radius: 16px;
  padding: 28px 32px;
  margin-bottom: 20px;
}

.ts-q-txt {
  font-size: clamp(1.9rem, 1.8vw, 2.8rem);
  font-weight: 100;
  line-height: 1.7;
  color: #00DCFF;
  margin-bottom: 30px;
}
.ts-opts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ts-opt {
  padding: clamp(10px, 1vw, 16px) clamp(14px, 1.5vw, 22px);
  background:#1c212800;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  color: var(--text);
  text-align: left;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: clamp(1rem, 1.1vw, 1.4rem);
  transition: all 0.15s;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}
.ts-opt:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: rgba(45, 212, 191, 0.05);
}

.ts-opt.sel {
  border-color: var(--accent);
  background: rgba(45, 212, 191, 0.1);
  color: var(--accent);
}

.ts-opt-letter {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: var(--bg2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Syne", sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
  border: 1px solid var(--border);
  transition: all 0.15s;
}

.ts-opt.sel .ts-opt-letter {
  background: var(--accent);
  color: #000;
  border-color: var(--accent);
}

.ts-q-nav {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.ts-qb {
  padding: 10px 24px;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 600;
  font-size: 0.84rem;
  border: 1px solid var(--border);
  background: var(--bg3);
  color: var(--text);
  transition: all 0.2s;
}

.ts-qb:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.ts-qb.pri {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.ts-qb.pri:hover {
  background: var(--accent);
}

.ts-qb:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* RESULTS */
.ts-results {
  max-width: clamp(680px, 55vw, 1000px);
  width: 100%;
  border: 1px solid #1a3a6b;
  border-radius: 20px;
  padding: clamp(36px, 4vw, 64px) clamp(32px, 4vw, 60px);
  display: none;
  animation: fadeUp 0.35s ease;
  margin-top: 80px;
  background: linear-gradient(160deg, #060d1a 0%, #0d1f3c 50%, #102347 100%);
  box-shadow: 0 8px 40px rgba(6, 13, 26, 0.6);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ts-res-icon {
  font-size: 2.4rem;
  margin-bottom: 8px;
}

.ts-res-title {
  
  font-size: 2rem;
  color: #ff2424;
  margin-bottom:30px;
}

.ts-res-sub {
  font-size: 0.85rem;
  color: var(--text2);
  margin-bottom: 28px;
}

.ts-res-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 28px;
}

.ts-res-stat {
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px 20px;
  text-align: center;
}

.ts-res-val {
  font-family: "poppins", sans-serif;
  font-size: clamp(1.8rem, 2vw, 2.8rem);
  font-weight: 700;
  color: #ce2c35;
  line-height: 1;
}
.ts-res-lbl {
  font-size: 0.72rem;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 5px;
}

.ts-res-divider {
  height: 1px;
  background: var(--border);
  margin-bottom: 20px;
}

.ts-res-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

.ts-btn-back {
  padding: 10px 20px;
  border: none;
  border-radius: 15px;
  background: #0091a6;
  color: #fff;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.ts-btn-back:hover {
  border-color: #2dd7f50f;
  color: #fff;
}

.ts-btn-save {
  padding: 10px 22px;
  border: none;
  border-radius: 9px;
  background: var(--green);
  color: #ffffff;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 700;
  font-size: 0.875rem;
  transition: Background 0.2s;
}

.ts-btn-save:hover {
  background: #16a34a;
}
.ts-btn-submit {
  padding: 10px 22px;
  border: none;
  border-radius: 9px;
  background: #44d7e9;
  color: #000;
  cursor: pointer;
  font-family: "Syne", sans-serif;
  font-weight: 700;
  font-size: 0.875rem;
  transition: background 0.2s;
}

.ts-btn-submit:hover {
  background: #2bc4d6;
}
/* LIGHT MODE OVERRIDES */
[data-theme="light"] .ts-passage-wrap,
[data-theme="light"] .ts-tbl-wrap,
[data-theme="light"] .ts-stats-bar,
[data-theme="light"] .ts-q-card,
[data-theme="light"] .ts-results,
[data-theme="light"] .ts-timer {
  background: linear-gradient(135deg, #B8D8DB 0%, #BCDFE2 60%, #C8E6E9 100%);
  border: 1px solid #7AADB3;
  box-shadow: 0 2px 12px rgba(26, 92, 101, 0.08);
}

[data-theme="light"] .ts-opt {
  background: linear-gradient(135deg, #A8CDD1 0%, #B8D8DB 100%);
  border: 1px solid #7AADB3;
  color: #1A3A3F;
}
[data-theme="light"] .ts-opt:hover {
  background: #96BEC3;
  border-color: #1A5C65;
  color: #1A3A3F;
}
[data-theme="light"] .ts-opt.sel {
  background: rgba(26, 92, 101, 0.15);
  border-color: #1A5C65;
  color: #1A3A3F;
}

[data-theme="light"] .ts-opt-letter {
  background: #96BEC3;
  color: #1A3A3F;
  border: 1px solid #7AADB3;
}
[data-theme="light"] .ts-opt.sel .ts-opt-letter {
  background: #1A5C65;
  color: #DDEEF0;
  border-color: #1A5C65;
}

[data-theme="light"] .ts-res-stat {
  background: linear-gradient(135deg, #A8CDD1 0%, #B8D8DB 100%);
  border: 1px solid #7AADB3;
}

[data-theme="light"] .sel-panel {
  background: linear-gradient(160deg, #B8D8DB 0%, #BCDFE2 60%, #C8E6E9 100%);
  border: 1px solid #7AADB3;
  box-shadow: 0 8px 32px rgba(26, 92, 101, 0.12);
}

[data-theme="light"] .sel {
  background: linear-gradient(135deg, #96BEC3 0%, #A8CDD1 100%);
  border: 1px solid #7AADB3;
  color: #1A3A3F;
}
#sec-wt.on,
#sec-kt.on,
#sec-ta.on {
  justify-content: flex-start;
  padding-top: 5px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}


`;
  const style = document.createElement("style");
  style.id = "upstaff-injected-styles";
  style.textContent = css;
  document.head.appendChild(style);
})();

// ── END CSS INJECTION ────────────────────────────────────────

// ============================================================
// app.js — UpStaff Assessment Portal
// Replaces: script.js + portal.js + test-stage.js
// Load this single file in both index.html and test-stage.html
// ============================================================

// ── PAGE DETECTION ──────────────────────────────────────────
const ON_PORTAL = !!document.getElementById("landing");
const ON_STAGE = !!document.getElementById("test-container");

// ── SHEETS ALIAS ─────────────────────────────────────────────
const sendToSheets = saveSubmission; // ← PASTE HERE
// ← line 864, paste here
// ── GOOGLE SHEETS INTEGRATION ────────────────────────────────
const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyHbAf1JW4a8PcmLCszCcevxS1d40Kjeml3p6EbUdQGiS2IA_GXyi8HYavFQ7ntQq3O/exec";

  async function saveSubmission(payload) {
  try {
    const name = sessionStorage.getItem("applicantName") || "Unknown";
    let sessionId = sessionStorage.getItem("sessionId");
    if (!sessionId) {
      sessionId = name + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      sessionStorage.setItem("sessionId", sessionId);
    }
    const body = JSON.stringify({ action: "saveAssessment", name, sessionId, ...payload });
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body,
    });
    console.log("✅ Sheet sent:", payload.assessmentType);
  } catch (err) {
    console.error("❌ Sheet error:", err);
  }
}
// ── END GOOGLE SHEETS ────────────────────────────────────────

//
// SHARED UTILITIES (script.js)

// ────────────────────────────────────────────────────────────
// SHARED UTILITIES (script.js)
// ────────────────────────────────────────────────────────────

let dark = sessionStorage.getItem("appTheme") !== "light";
document.addEventListener("DOMContentLoaded", function () {
  const ic = document.getElementById("themeIcon");
  if (dark) {
    document.body.setAttribute("data-theme", "dark");
    if (ic) {
      ic.setAttribute("stroke", "#FDB813");
      ic.innerHTML =
        '<circle cx="12" cy="12" r="5" fill="#FDB813"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
    }
  } else {
    document.body.setAttribute("data-theme", "light");
    if (ic) {
      ic.setAttribute("stroke", "#1a1a2e");
      ic.innerHTML =
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#1a1a2e" stroke="#1a1a2e"/>';
    }
  }
});

function toggleTheme() {
  dark = !dark;
  document.body.setAttribute("data-theme", dark ? "dark" : "light");
  document.getElementById("thLbl").textContent = dark ? "Light" : "Dark";
  const ic = document.getElementById("themeIcon");
  ic.setAttribute("stroke", dark ? "#FDB813" : "#1a1a2e");
  ic.innerHTML = dark
    ? '<circle cx="12" cy="12" r="5" fill="#FDB813"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#1a1a2e" stroke="#1a1a2e"/>';
}

function fmt(s) {
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function goBack() {
  history.back();
}

// ────────────────────────────────────────────────────────────
// PORTAL (portal.js — index.html only)
// ────────────────────────────────────────────────────────────

if (ON_PORTAL) {
  // Save original .mb HTML on first load
  document.addEventListener("DOMContentLoaded", function () {
    document._originalMb = document.querySelector(".mb").innerHTML;
  });
  // ── QUESTION BANKS ──

  const CR_QUESTIONS = [
    {
      q: "A colleague constantly interrupts you during meetings. What is the most professional response?",
      o: [
        "Ignore them and continue talking",
        "Politely address it privately after the meeting",
        "Interrupt them back to make a point",
        "Report them to HR immediately",
      ],
      a: 1,
    },
    {
      q: "Two team members are in a heated argument that is affecting productivity. As a team lead, what do you do first?",
      o: [
        "Let them resolve it themselves",
        "Separate them and listen to each side privately",
        "Take sides with whoever you think is right",
        "Ignore it and hope it resolves itself",
      ],
      a: 1,
    },
    {
      q: "A client is angry about a delayed project. How do you handle it?",
      o: [
        "Blame the delay on your team",
        "Apologize, explain the situation, and offer a solution",
        "Tell them delays are normal and unavoidable",
        "Avoid their calls until the project is done",
      ],
      a: 1,
    },
    {
      q: "You disagree with your manager's decision on a project. What is the best course of action?",
      o: [
        "Complain to your colleagues",
        "Request a private meeting to share your perspective respectfully",
        "Refuse to follow the decision",
        "Do it your own way without informing anyone",
      ],
      a: 1,
    },
    {
      q: "A coworker takes credit for your idea in a team meeting. You should:",
      o: [
        "Confront them aggressively in front of everyone",
        "Say nothing and let it go permanently",
        "Calmly clarify your contribution in the moment",
        "Complain to everyone except the person involved",
      ],
      a: 2,
    },
    {
      q: "What is the first step in resolving a workplace conflict?",
      o: [
        "Escalate to management immediately",
        "Identify and understand the root cause",
        "Avoid the person involved",
        "Send a complaint email",
      ],
      a: 1,
    },
    {
      q: "A new team member is struggling and causing delays. The best approach is to:",
      o: [
        "Report them to the manager right away",
        "Offer guidance and support to help them improve",
        "Do their work for them silently",
        "Exclude them from important tasks",
      ],
      a: 1,
    },
    {
      q: "During a negotiation, the other party becomes aggressive. You should:",
      o: [
        "Match their aggression to show strength",
        "Stay calm, acknowledge their concerns, and redirect the discussion",
        "Walk out of the negotiation immediately",
        "Give in to all their demands to end the conflict",
      ],
      a: 1,
    },
    {
      q: "Which of the following best describes active listening in conflict resolution?",
      o: [
        "Waiting for your turn to speak",
        "Fully concentrating, understanding, and responding thoughtfully",
        "Nodding without paying attention",
        "Repeating everything the other person says",
      ],
      a: 1,
    },
    {
      q: "A team member frequently misses deadlines affecting the whole group. You should:",
      o: [
        "Cover for them without saying anything",
        "Address it directly with them and discuss solutions",
        "Gossip about them to the rest of the team",
        "Immediately remove them from the project",
      ],
      a: 1,
    },
    {
      q: "What does 'win-win' mean in conflict resolution?",
      o: [
        "One party gets everything they want",
        "Both parties find a mutually satisfactory solution",
        "The conflict is avoided entirely",
        "Management decides the outcome",
      ],
      a: 1,
    },
    {
      q: "A customer complains loudly in a public area. The best response is to:",
      o: [
        "Argue with them publicly",
        "Calmly invite them to a private space and address their concern",
        "Ignore them until they calm down",
        "Call security immediately",
      ],
      a: 1,
    },
    {
      q: "You receive harsh criticism from a peer about your work. The most professional response is to:",
      o: [
        "Dismiss the feedback entirely",
        "Get defensive and explain every decision",
        "Listen carefully, ask clarifying questions, and thank them",
        "Criticize their work in return",
      ],
      a: 2,
    },
    {
      q: "Which communication style is most effective in resolving conflict?",
      o: [
        "Passive — avoid expressing opinions",
        "Aggressive — dominate the conversation",
        "Assertive — express needs clearly and respectfully",
        "Passive-aggressive — hint at issues without addressing them",
      ],
      a: 2,
    },
    {
      q: "When mediating a conflict between two people, a mediator should:",
      o: [
        "Take the side of the person they know better",
        "Remain neutral and help both parties communicate",
        "Make the final decision for both parties",
        "Share confidential information to speed up resolution",
      ],
      a: 1,
    },
    {
      q: "Which of the following is NOT a healthy conflict resolution strategy?",
      o: [
        "Compromise",
        "Collaboration",
        "Avoidance as a permanent solution",
        "Active listening",
      ],
      a: 2,
    },
    {
      q: "A teammate sends you an angry email. The best first response is to:",
      o: [
        "Reply with an equally emotional message",
        "Forward it to your manager without responding",
        "Take time to calm down before responding professionally",
        "Delete it and pretend you never received it",
      ],
      a: 2,
    },
    {
      q: "Empathy in conflict resolution means:",
      o: [
        "Agreeing with everything the other person says",
        "Understanding and acknowledging the other person's feelings and perspective",
        "Feeling sorry for the other person",
        "Avoiding difficult conversations",
      ],
      a: 1,
    },
    {
      q: "The goal of conflict resolution in a workplace is to:",
      o: [
        "Determine who is right and who is wrong",
        "Punish the person who started the conflict",
        "Restore working relationships and find a productive solution",
        "Ensure the conflict never happens again by removing one party",
      ],
      a: 2,
    },
    {
      q: "What should you do if a conflict cannot be resolved between two parties directly?",
      o: [
        "Escalate it to a neutral third party or mediator",
        "Force one party to apologize",
        "Ignore it and separate the two parties permanently",
        "Make it a team discussion in a group meeting",
      ],
      a: 0,
    },
  ];

  const GR_QUESTIONS = [
    {
      q: "The team of engineers __ finalising the design for the new bridge.",
      o: ["is", "are", "were", "have"],
      a: 0,
    },
    {
      q: "Neither the students nor the teacher __ aware of the schedule change.",
      o: ["is", "are", "was", "have"],
      a: 1,
    },
    {
      q: "She enjoys both reading novels __ watching documentaries.",
      o: ["and", "but", "so", "although"],
      a: 0,
    },
    {
      q: "The books on the shelf __ covered in dust after the long vacation.",
      o: ["is", "are", "was", "has"],
      a: 1,
    },
    {
      q: "He walked carefully __ the slippery floor to avoid falling.",
      o: ["in", "across", "onto", "at"],
      a: 1,
    },
    {
      q: "If she __ harder, she would have passed the exam with distinction.",
      o: ["studies", "had studied", "studied", "study"],
      a: 1,
    },
    {
      q: "The new policies, along with the manager, __ being discussed in today's meeting.",
      o: ["is", "are", "were", "have"],
      a: 0,
    },
    {
      q: "The sun and the moon __ symbols often used in literature to represent opposites.",
      o: ["is", "are", "was", "has"],
      a: 1,
    },
    {
      q: "He ran through the park, __ his dog closely behind him.",
      o: ["having", "with", "in", "on"],
      a: 1,
    },
    {
      q: "The teacher said that all the students __ submitted their assignments on time.",
      o: ["has", "have", "is", "was"],
      a: 1,
    },
    {
      q: "The river reflected the moonlight, making it appear __ than usual.",
      o: ["bright", "brighter", "brightly", "brightness"],
      a: 1,
    },
    {
      q: '"Break the ice" in this conversation means __.',
      o: [
        "to shatter something",
        "to start a friendly conversation",
        "to be rude",
        "to stop a meeting",
      ],
      a: 1,
    },
    {
      q: "Either the car keys or the wallet __ missing from the table.",
      o: ["is", "are", "was", "have"],
      a: 0,
    },
    {
      q: "The results of the study __ published last month in a renowned journal.",
      o: ["was", "is", "were", "has"],
      a: 2,
    },
    {
      q: "She looked at the painting, __ struck by its vivid colors.",
      o: ["being", "and", "was", "which"],
      a: 3,
    },
    {
      q: 'The phrase "spill the beans" means __.',
      o: [
        "to make a mess",
        "to reveal a secret",
        "to cook food",
        "to get confused",
      ],
      a: 1,
    },
    {
      q: "Many a child __ fascinated by the magician's tricks.",
      o: ["is", "was", "are", "were"],
      a: 1,
    },
    {
      q: "The manager requested that the report __ completed by tomorrow.",
      o: ["is", "be", "are", "was"],
      a: 1,
    },
    {
      q: "The cat jumped __ the roof and then disappeared from sight.",
      o: ["into", "in", "onto", "on"],
      a: 2,
    },
    {
      q: "His explanation was clear and concise, __ everyone understood the instructions immediately.",
      o: ["so", "but", "although", "for"],
      a: 0,
    },
  ];

  // ── LANDING / LOCK ──

  let activePortal = null;
  let crTimer = { timeLeft: 60, total: 60, interval: null };
  let grTimer = { timeLeft: 60, total: 60, interval: null };

  function enterPortal(t) {
    if (activePortal && activePortal !== t) return;
    activePortal = t;

    ["typing", "verbal", "excel"].forEach((x) => {
      if (x !== t) document.getElementById("card-" + x).classList.add("locked");
    });

    document.getElementById("landing").style.display = "none";
    document.getElementById("portal").style.display = "block";

    if (t === "typing") {
      document.querySelector(".mb").style.display = "";
      setTimeout(() => {
        openGroup("typing");
        showSec("ta");
      }, 50);
    } else if (t === "verbal") {
      showVerbalPortal();
    } else if (t === "excel") {
      showExcelPortal();
    }
  }

  function goLanding() {
    activePortal = null;
sessionStorage.removeItem("sessionId");
    window.crState = null;
    window.grState = null;
    clearInterval(crTimer.interval);
    clearInterval(grTimer.interval);
    if (window._excelAssessmentInterval) {
      clearInterval(window._excelAssessmentInterval);
    }
    ["typing", "verbal", "excel"].forEach((x) => {
      document.getElementById("card-" + x).classList.remove("locked");
    });

    document
      .querySelectorAll("#sbg-verbal, #sbk-verbal, #sbg-excel, #sbk-excel")
      .forEach((el) => el.remove());
    document.querySelectorAll(".sb-locked-row").forEach((el) => el.remove());
    const verbalMb = document.getElementById("verbal-mb");
    if (verbalMb) verbalMb.remove();

    const sbgTyping = document.getElementById("sbg-typing");
    const sbkTyping = document.getElementById("sbk-typing");
    if (sbgTyping) sbgTyping.style.display = "";
    if (sbkTyping) sbkTyping.style.display = "";
    if (sbgTyping) sbgTyping.classList.remove("open");
    if (sbkTyping) sbkTyping.style.maxHeight = "0";

    // Restore .mb to original typing sections HTML
    document.querySelector(".mb").style.display = "";
    document.querySelector(".mb").innerHTML = document._originalMb || "";

    document.querySelector(".bc").innerHTML =
      'TYPING ASSESSMENT / <span id="bc">SELECT TEST</span>';

    document.getElementById("landing").style.display = "block";
    document.getElementById("portal").style.display = "none";

    SECS.forEach((s) =>
      document.getElementById("sec-" + s).classList.remove("on"),
    );
    document.getElementById("sec-ta").classList.add("on");
  }

  // ── SIDEBAR GROUPS ──

  function openGroup(g) {
    const kids = document.getElementById("sbk-" + g);
    const hdr = document.getElementById("sbg-" + g);
    if (kids && hdr) {
      kids.style.maxHeight = kids.scrollHeight + "px";
      hdr.classList.add("open");
    }
  }

  function toggleGroup(g) {
    const kids = document.getElementById("sbk-" + g);
    const hdr = document.getElementById("sbg-" + g);
    const isOpen = hdr.classList.contains("open");
    hdr.classList.toggle("open", !isOpen);
    kids.style.maxHeight = isOpen ? "0" : kids.scrollHeight + "px";
  }

  // ── SECTIONS (Typing Portal) ──

  const SECS = ["ta", "wt", "kt"];
  const BC_MAP = {
    ta: "SELECT TEST",
    wt: "WORD TYPING TEST",
    kt: "KNOWLEDGE TEST",
  };

  function showSec(name) {
    SECS.forEach((s) =>
      document.getElementById("sec-" + s).classList.remove("on"),
    );
    document.getElementById("sec-" + name).classList.add("on");
    document.getElementById("bc").textContent = "";
    ["ta", "wt", "kt"].forEach((n) => {
      const el = document.getElementById("nav-" + n);
      if (el) {
        el.classList.toggle("active", n === name);
        if (n === name) {
          el.classList.remove("pop");
          void el.offsetWidth;
          el.classList.add("pop");
        }
      }
    });

    if (name === "ta") {
      document.getElementById("ta-level").value = "";
      document.getElementById("ta-sub-wrap").style.display = "none";
      document.getElementById("ta-start-btn").disabled = true;
    }
    if (name === "wt") {
      document.getElementById("wt-time").value = "60";
      document.getElementById("wt-level").value = "medium";
    }
    if (name === "kt") {
      document.getElementById("kt-set").value = "";
      document.getElementById("kt-start-btn").disabled = true;
    }
  }

  // ── TYPING ASSESSMENT ──

  function taLevelChange() {
    const v = document.getElementById("ta-level").value;
    const wrap = document.getElementById("ta-sub-wrap");
    const proSub = document.getElementById("ta-subtopic");
    const storySub = document.getElementById("ta-story-subtopic");
    const subLabel = document.getElementById("ta-sub-label");

    if (v === "professional") {
      wrap.style.display = "block";
      proSub.style.display = "block";
      storySub.style.display = "none";
      subLabel.textContent = "Professional Subtopic";
    } else if (v === "story") {
      wrap.style.display = "block";
      proSub.style.display = "none";
      storySub.style.display = "block";
      subLabel.textContent = "Story Subtopic";
    } else {
      wrap.style.display = "none";
    }
    document.getElementById("ta-start-btn").disabled = !v;
  }

  function startTA() {
    const level = document.getElementById("ta-level").value;
    const time = document.getElementById("ta-time").value;
    if (!level) return;
    const subtopicEl =
      level === "story"
        ? document.getElementById("ta-story-subtopic")
        : document.getElementById("ta-subtopic");
    const subtopic = subtopicEl ? subtopicEl.value : "";
    const config = { type: "ta", level, subtopic, time: parseInt(time) };
    console.log("SAVING CONFIG:", JSON.stringify(config));
    sessionStorage.setItem("testConfig", JSON.stringify(config));
    sessionStorage.setItem("appTheme", dark ? "dark" : "light");
    window.location.href = "test-stage.html";
  }

  // ── WORD TYPING ──

  function startWT() {
    const time = document.getElementById("wt-time").value;
    const level = document.getElementById("wt-level").value;
    sessionStorage.setItem(
      "testConfig",
      JSON.stringify({ type: "wt", level, time: parseInt(time) }),
    );
    sessionStorage.setItem("appTheme", dark ? "dark" : "light");
    window.location.href = "test-stage.html";
  }

  // ── KNOWLEDGE TEST ──

  function ktSetChange() {
    document.getElementById("kt-start-btn").disabled =
      !document.getElementById("kt-set").value;
  }

  function startKT() {
    const key = document.getElementById("kt-set").value;
    if (!key) return;
    sessionStorage.setItem(
      "testConfig",
      JSON.stringify({ type: "kt", set: key }),
    );
    sessionStorage.setItem("appTheme", dark ? "dark" : "light");
    window.location.href = "test-stage.html";
  }

  // ── VERBAL PORTAL ──

  function showVerbalPortal() {
    document.getElementById("sbg-typing").style.display = "none";
    document.getElementById("sbk-typing").style.display = "none";
    document.querySelectorAll(".sb-locked-row").forEach((el) => el.remove());

    document.querySelector(".mb").style.display = "none";

    const oldSbg = document.getElementById("sbg-verbal");
    const oldSbk = document.getElementById("sbk-verbal");
    if (oldSbg) oldSbg.remove();
    if (oldSbk) oldSbk.remove();

    if (!document.getElementById("verbal-mb")) {
      const vMb = document.createElement("div");
      vMb.id = "verbal-mb";
      document.querySelector(".mb").insertAdjacentElement("afterend", vMb);
    }
    document.getElementById("verbal-mb").style.display = "";

    const sidebar = document.querySelector(".sb");
    const secLbl = sidebar.querySelector(".sb-sec-lbl");

    secLbl.insertAdjacentHTML(
      "afterend",
      `
<div class="sb-group open" id="sbg-verbal" onclick="toggleGroup('verbal')">
<span>🎤 VERBAL / KNOWLEDGE</span><span class="sa">▾</span>
</div>
<div class="sb-kids" id="sbk-verbal" style="max-height:300px;">
<div class="sb-kid active" id="nav-vc" onclick="showVerbalSec('vc')">
Verbal Communication<span class="sk-sub"></span>
</div>
<div class="sb-kid" id="nav-cr" onclick="showVerbalSec('cr')">
Conflict Resolution<span class="sk-sub"></span>
</div>
<div class="sb-kid" id="nav-gr" onclick="showVerbalSec('gr')">
Grammar Test<span class="sk-sub"></span>
</div>
</div>
<div class="sb-locked-row">
<span>⌨️ TYPING ASSESSMENT</span><span class="lk-badge">🔒 Locked</span>
</div>
<div class="sb-locked-row">
<span>📊 EXCEL ASSESSMENT</span><span class="lk-badge">🔒 Locked</span>
</div>
`,
    );

    document.querySelector(".bc").innerHTML = "";
    showVerbalSec("vc");
  }

  function showVerbalSec(name) {
    clearInterval(crTimer.interval);
    clearInterval(grTimer.interval);

    const bcMap = {
      vc: "VERBAL COMMUNICATION",
      cr: "CONFLICT RESOLUTION",
      gr: "GRAMMAR TEST",
    };
    const bcEl = document.getElementById("bc");
    if (bcEl) bcEl.textContent = bcMap[name] || name.toUpperCase();

    ["vc", "cr", "gr"].forEach((n) => {
      const el = document.getElementById("nav-" + n);
      if (el) el.classList.toggle("active", n === name);
    });

    const mb = document.getElementById("verbal-mb");

    if (name === "vc") {
      mb.innerHTML = `
<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:calc(100vh - 110px);">
<div style="width:100%;max-width:700px;">
<div style="border-radius:20px;padding:40px 44px;">
<div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);margin-bottom:6px;"></div>
<div style="font-family:'Poppines',sans-serif;font-size:1.4rem;font-weight:800;color:#02D8E3;margin-bottom:20px;"></div>
<div style="border:1px solid rgb(7, 130, 158);border-radius:12px;padding:20px 24px;margin-bottom:16px;">
<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#179eda" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
<div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#179eda;">PROMPT</div>
</div>
<p style="line-height:1.75;color:var(--text);margin:0;">In <strong>5 minutes</strong>, record about <strong>yourself</strong> — your experience, your skills, and <strong>why you are applying to Upstaff</strong>.</p>
</div>
<div style="border:1px solid rgb(7, 130, 158);border-radius:12px;padding:20px 24px;margin-bottom:16px;">
<div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color: #179eda;margin-bottom:10px;">INSTRUCTIONS</div>
<ol style="line-height:2.2;color:var(--text);padding-left:18px;margin:0;">
<li>Click the <a href="https://vocaroo.com" target="_blank" style="color:#dcf52d;text-decoration:none;font-weight:700;">Vocaroo link</a> to start your recording.</li>
<li>Save the file as your <strong>FULL NAME</strong>.</li>
<li>Send it to <a href="mailto:recruitment@upstaff.com.au" style="color:var(--accent);text-decoration:none;font-weight:700;">recruitment@upstaff.com.au</a> <em>or</em> paste the link below.</li>
</ol>
</div>
<div style="border:1px solid rgb(7, 130, 158);border-radius:12px;padding:16px 20px;margin-bottom:24px;">
<div style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color: #179eda;margin-bottom:10px;">TIPS</div>
<ul style="line-height:2.2;color:var(--text);padding-left:18px;margin:0;">
<li>Be in a <strong>quiet environment</strong></li>
<li>Speak <strong>clearly and naturally</strong></li>
<li>Be <strong>confident</strong> — just be yourself!</li>
</ul>
</div>
<div style="margin-bottom:20px;">
<label style="display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:8px;">Paste Vocaroo Link or Recording URL</label>
<input type="text" id="vc-link" placeholder="https://vocaroo.com/..."
style="width:100%;padding:14px 18px;background:#1c212800;border:1px solid rgb(7, 130, 158);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:.95rem;outline:none;box-sizing:border-box;"
onfocus="this.style.borderColor='var(--accent)'" onblur="this.style.borderColor='var(--border)'">
</div>
<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
<a href="https://vocaroo.com" target="_blank"



</button>
<button onclick="submitVC()"
style="padding:15px 40px;background: #09b7c9;color:#fdf2f2;border:none;border-radius:20px;font-size:1rem;cursor:pointer;">
SUBMIT
</button>
</div>
</div>
</div>
</div>`;
    } else if (name === "cr") {
      if (!window.crState) {
        window.crState = {
          ans: new Array(CR_QUESTIONS.length).fill(null),
          cur: 0,
        };
      }
      mb.innerHTML = `
<div style="display:flex;flex-direction:column;align-items:center;padding:28px 36px 60px;width:100%;">
<div style="width:100%;max-width:820px;">
<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
<div style="display:flex;flex-direction:column;gap:2px;">
<div style="font-size:.9rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);"></div>
<span id="cr-qnum" style="font-size:.8rem;color:var(--text2);background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:4px 14px;display:inline-block;"></span>
</div>
<div class="ts-timer">
<div class="ts-timer-num" id="cr-tnum">60</div>
<div class="ts-timer-lbl">seconds left</div>
<div class="ts-timer-bar"><div class="ts-timer-fill" id="cr-tbar" style="width:100%;"></div></div>
</div>
</div>
<div style="height:5px;background:var(--border);border-radius:3px;margin-bottom:24px;overflow:hidden;">
<div id="cr-pfill" style="height:100%;background:linear-gradient(90deg,var(--accent),#38bdf8);border-radius:3px;transition:width .35s ease;width:0%;"></div>
</div>
<div id="cr-qarea"></div>
<div id="cr-nav" style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
<button class="ts-qb" id="cr-prev" onclick="crNav(-1)">← Previous</button>
<button class="ts-qb pri" id="cr-next" onclick="crNav(1)">Next →</button>
</div>
<div id="cr-results" style="display:none;border:1px solid var(--border);border-radius:20px;padding:40px 44px;margin-top:16px;">
<div style="font-size:2rem;margin-bottom:8px;"></div>
<div style="font-family:'Syne',sans-serif;font-size:1.4rem;color:#ff2020;margin-bottom:6px;">Conflict Resolution Results</div>
<div style="color:var(--text2);font-size:.85rem;margin-bottom:24px;"></div>
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:24px;">
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="cr-r-score" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Score</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="cr-r-acc" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Accuracy</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="cr-r-correct" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--green);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Correct</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="cr-r-wrong" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--red);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Wrong</div>
</div>
</div>
<div style="height:1px;background:var(--border);margin-bottom:20px;"></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
<button onclick="showVerbalSec('gr')" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">Next: Grammar Test →</button>

</div>
</div>
</div>
</div>`;
      renderCRQ();
      crTimer = { timeLeft: 60, total: 60, interval: null };
      crTimer.interval = setInterval(crTick, 1000);
    } else if (name === "gr") {
      if (!window.grState) {
        window.grState = {
          ans: new Array(GR_QUESTIONS.length).fill(null),
          cur: 0,
        };
      }
      mb.innerHTML = `
<div style="display:flex;flex-direction:column;align-items:center;padding:28px 36px 60px;width:100%;">
<div style="width:100%;max-width:820px;">
<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
<div style="display:flex;flex-direction:column;gap:2px;">
<div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--accent);"></div>
<span id="gr-qnum" style="font-size:.8rem;color:var(--text2);background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:4px 14px;display:inline-block;"></span>
</div>
<div class="ts-timer">
<div class="ts-timer-num" id="gr-tnum">60</div>
<div class="ts-timer-lbl">seconds left</div>
<div class="ts-timer-bar"><div class="ts-timer-fill" id="gr-tbar" style="width:100%;"></div></div>
</div>
</div>
<div style="height:5px;background:var(--border);border-radius:3px;margin-bottom:24px;overflow:hidden;">
<div id="gr-pfill" style="height:100%;background:linear-gradient(90deg,var(--accent),#38bdf8);border-radius:3px;transition:width .35s ease;width:0%;"></div>
</div>
<div id="gr-qarea"></div>
<div id="gr-nav" style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
<button class="ts-qb" id="gr-prev" onclick="grNav(-1)">← Previous</button>
<button class="ts-qb pri" id="gr-next" onclick="grNav(1)">Next →</button>
</div>
<div id="gr-results" style="display:none;border:1px solid var(--border);border-radius:20px;padding:40px 44px;margin-top:16px;">
<div style="font-size:2rem;margin-bottom:8px;"></div>
<div style="font-family:'Syne',sans-serif;font-size:1.4rem;color:#ff2020;margin-bottom:6px;">Grammar Test Results</div>
<div style="color:var(--text2);font-size:.85rem;margin-bottom:24px;"></div>
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:24px;">
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="gr-r-score" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Score</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="gr-r-acc" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--accent);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Accuracy</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="gr-r-correct" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--green);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Correct</div>
</div>
<div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
<div id="gr-r-wrong" style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--red);">-</div>
<div style="font-size:.72rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">Wrong</div>
</div>
</div>
<div style="height:1px;background:var(--border);margin-bottom:20px;"></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
<button onclick="goLanding()" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">← Back to Portal</button>

</div>
</div>
</div>
</div>`;
      renderGRQ();
      grTimer = { timeLeft: 60, total: 60, interval: null };
      grTimer.interval = setInterval(grTick, 1000);
    }
  }

  // ── TIMERS ──

  function crTick() {
    crTimer.timeLeft--;
    const el = document.getElementById("cr-tnum");
    const bar = document.getElementById("cr-tbar");
    if (!el) {
      clearInterval(crTimer.interval);
      return;
    }
    el.textContent = crTimer.timeLeft;
    el.style.color =
      crTimer.timeLeft <= 5
        ? "var(--red)"
        : crTimer.timeLeft <= 10
          ? "var(--yellow)"
          : "var(--accent)";
    if (bar) bar.style.width = (crTimer.timeLeft / crTimer.total) * 100 + "%";
    if (crTimer.timeLeft <= 0) finishCR();
  }

  function grTick() {
    grTimer.timeLeft--;
    const el = document.getElementById("gr-tnum");
    const bar = document.getElementById("gr-tbar");
    if (!el) {
      clearInterval(grTimer.interval);
      return;
    }
    el.textContent = grTimer.timeLeft;
    el.style.color =
      grTimer.timeLeft <= 5
        ? "var(--red)"
        : grTimer.timeLeft <= 10
          ? "var(--yellow)"
          : "var(--accent)";
    if (bar) bar.style.width = (grTimer.timeLeft / grTimer.total) * 100 + "%";
    if (grTimer.timeLeft <= 0) finishGR();
  }

  function submitVC() {
    const link = document.getElementById("vc-link").value.trim();
    if (!link) {
      const t = document.getElementById("toast");
      t.textContent = "Please paste your Vocaroo link first!";
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 2500);
      return;
    }
    if (!link.startsWith("http")) {
      const t = document.getElementById("toast");
      t.textContent = "Please paste a valid Vocaroo link!";
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 2500);
      return;
    }
    saveSubmission({ assessmentType: "verbal-comm", link });
    const t = document.getElementById("toast");
    t.textContent = "✅ Recording submitted successfully!";
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 3000);
  }

  // ── CONFLICT RESOLUTION ──

  function renderCRQ() {
    const s = window.crState;
    const q = CR_QUESTIONS[s.cur];
    const total = CR_QUESTIONS.length;
    document.getElementById("cr-qnum").textContent = `${s.cur + 1} / ${total}`;
    document.getElementById("cr-pfill").style.width =
      `${((s.cur + 1) / total) * 100}%`;
    document.getElementById("cr-qarea").innerHTML = `
<div style="border:1px solid var(--border);border-radius:16px;padding:28px 32px;margin-bottom:20px;">
<div style="font-size:1.8rem;font-weight:500;line-height:1.7;color: var(--text);margin-bottom:20px;;">${s.cur + 1}. ${q.q}</div>
<div style="display:flex;flex-direction:column;gap:10px;">
${q.o
  .map(
    (op, i) => `
<button onclick="selectCR(${i})"
style="padding:12px 18px;background:${s.ans[s.cur] === i ? "rgba(45,212,191,.1)" : "#1c212800"};border:1.5px solid ${s.ans[s.cur] === i ? "var(--accent)" : "var(--border)"};border-radius:10px;color:${s.ans[s.cur] === i ? "var(--accent)" : "var(--text)"};text-align:left;cursor:pointer;font-family:'Poppins',sans-serif;font-size: 1.1rem;display:flex;align-items:center;gap:10px;transition:all .15s;">
<span style="width:26px;height:26px;border-radius:6px;background:${s.ans[s.cur] === i ? "#9ae1ec" : "var(--bg2)"};color:${s.ans[s.cur] === i ? "#000" : "var(--text)"};display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-size: .80rem;font-weight:700;flex-shrink:0;border:1px solid var(--border);">
${String.fromCharCode(65 + i)}
</span>${op}
</button>`,
  )
  .join("")}
</div>
</div>`;
    document.getElementById("cr-prev").disabled = s.cur === 0;
    document.getElementById("cr-next").textContent =
      s.cur === total - 1 ? "Submit" : "Next →";
  }

  function selectCR(i) {
    window.crState.ans[window.crState.cur] = i;
    renderCRQ();
  }

  function crNav(d) {
    const s = window.crState;
    if (d === 1 && s.cur === CR_QUESTIONS.length - 1) {
      finishCR();
      return;
    }
    s.cur = Math.max(0, Math.min(CR_QUESTIONS.length - 1, s.cur + d));
    renderCRQ();
  }

  function finishCR() {
    clearInterval(crTimer.interval);
    const s = window.crState;
    let cor = 0;
    CR_QUESTIONS.forEach((q, i) => {
      if (s.ans[i] === q.a) cor++;
    });
    const total = CR_QUESTIONS.length;
    const acc = Math.round((cor / total) * 100);
    const passColor = cor >= 15 ? "#16a34a" : "#dc2626";
    document.getElementById("cr-r-score").textContent = `${cor}/${total}`;
    document.getElementById("cr-r-score").style.color = passColor;
    document.getElementById("cr-r-acc").textContent = acc + "%";
    document.getElementById("cr-r-acc").style.color = passColor;
    document.getElementById("cr-r-correct").textContent = cor;
    document.getElementById("cr-r-correct").style.color = "#16a34a";
    document.getElementById("cr-r-wrong").textContent = total - cor;
    document.getElementById("cr-r-wrong").style.color = "#dc2626";
    document.getElementById("cr-qarea").style.display = "none";
    document.getElementById("cr-nav").style.display = "none";
    document.getElementById("cr-results").style.display = "block";
    document.getElementById("cr-qnum").style.display = "none";
    document.getElementById("cr-pfill").parentElement.style.display = "none";
    const timerEl = document.querySelector(".ts-timer");
    if (timerEl) timerEl.style.display = "none";
    saveSubmission({
      assessmentType: "conflict-resolution",
      score: cor,
      totalItems: total,
      accuracy: acc,
      passed: cor >= 15,
      answers: [...s.ans],
    }).catch((err) => console.error("CR save error:", err));
  }

  // ── GRAMMAR TEST ──

  function renderGRQ() {
    const s = window.grState;
    const q = GR_QUESTIONS[s.cur];
    const total = GR_QUESTIONS.length;
    document.getElementById("gr-qnum").textContent = `${s.cur + 1} / ${total}`;
    document.getElementById("gr-pfill").style.width =
      `${((s.cur + 1) / total) * 100}%`;
    document.getElementById("gr-qarea").innerHTML = `
<div style="border:1px solid var(--border);border-radius:16px;padding:28px 32px;margin-bottom:20px;">
<div style="font-size:1.8rem;font-weight:500;line-height:1.7;color: var(--text);margin-bottom:20px;">${s.cur + 1}. ${q.q}</div>
<div style="display:flex;flex-direction:column;gap:10px;">
${q.o
  .map(
    (op, i) => `
<button onclick="selectGR(${i})"
style="padding:12px 18px;background:${s.ans[s.cur] === i ? "rgba(45,212,191,.1)" : "#1c212800"};border:1.5px solid ${s.ans[s.cur] === i ? "var(--accent)" : "var(--border)"};border-radius:10px;color:${s.ans[s.cur] === i ? "var(--accent)" : "var(--text)"};text-align:left;cursor:pointer;font-family:'Poppins',sans-serif;font-size:1.1rem;display:flex;align-items:center;gap:10px;transition:all .15s;">
<span style="width:26px;height:26px;border-radius:6px;background:${s.ans[s.cur] === i ? "#9ae1ec" : "var(--bg2)"};color:${s.ans[s.cur] === i ? "#000" : "var(--text)"};display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-size:.80rem;font-weight:700;flex-shrink:0;border:1px solid var(--border);">
${String.fromCharCode(65 + i)}
</span>${op}
</button>`,
  )
  .join("")}
</div>
</div>`;
    document.getElementById("gr-prev").disabled = s.cur === 0;
    document.getElementById("gr-next").textContent =
      s.cur === total - 1 ? "Submit" : "Next →";
  }

  function selectGR(i) {
    window.grState.ans[window.grState.cur] = i;
    renderGRQ();
  }

  function grNav(d) {
    const s = window.grState;
    if (d === 1 && s.cur === GR_QUESTIONS.length - 1) {
      finishGR();
      return;
    }
    s.cur = Math.max(0, Math.min(GR_QUESTIONS.length - 1, s.cur + d));
    renderGRQ();
  }

  function finishGR() {
    clearInterval(grTimer.interval);
    const s = window.grState;
    let cor = 0;
    GR_QUESTIONS.forEach((q, i) => {
      if (s.ans[i] === q.a) cor++;
    });
    const total = GR_QUESTIONS.length;
    const acc = Math.round((cor / total) * 100);
    const passColor = cor >= 15 ? "#16a34a" : "#dc2626";
    document.getElementById("gr-r-score").textContent = `${cor}/${total}`;
    document.getElementById("gr-r-score").style.color = passColor;
    document.getElementById("gr-r-acc").textContent = acc + "%";
    document.getElementById("gr-r-acc").style.color = passColor;
    document.getElementById("gr-r-correct").textContent = cor;
    document.getElementById("gr-r-correct").style.color = "#16a34a";
    document.getElementById("gr-r-wrong").textContent = total - cor;
    document.getElementById("gr-r-wrong").style.color = "#dc2626";
    document.getElementById("gr-qarea").style.display = "none";
    document.getElementById("gr-nav").style.display = "none";
    document.getElementById("gr-results").style.display = "block";
    document.getElementById("gr-qnum").style.display = "none";
    document.getElementById("gr-pfill").parentElement.style.display = "none";
    const timerEl = document.querySelector(".ts-timer");
    if (timerEl) timerEl.style.display = "none";
    saveSubmission({
      assessmentType: "grammar-test",
      score: cor,
      totalItems: total,
      accuracy: acc,
      passed: cor >= 15,
      answers: [...s.ans],
    }).catch((err) => console.error("GR save error:", err));
  }

  // ── EXCEL ASSESSMENT QUESTIONS (20 questions) ──────────────

  const EXCEL_QUESTIONS = [
    // ── SECTION 1: VLOOKUP / XLOOKUP (based on Employee_Data sheet) ──
    {
      section: "Lookup Formulas",
      q: "Using the Employee_Data table below, which formula finds the <strong>Name</strong> of the employee with Emp ID <strong>103</strong>?",
      table: true,
      o: [
        "=VLOOKUP(103, A2:D6, 2, FALSE)",
        "=VLOOKUP(103, A2:D6, 1, FALSE)",
        "=VLOOKUP(103, A2:D6, 2, TRUE)",
        '=VLOOKUP("103", A:D, 2, 0)',
      ],
      a: 0,
      explain:
        "VLOOKUP(lookup_value, table_array, col_index, FALSE) — col 2 = Name, exact match = FALSE.",
    },
    {
      section: "Lookup Formulas",
      q: "Which formula correctly uses <strong>XLOOKUP</strong> to find the <strong>Department</strong> of Emp ID <strong>102</strong>?",
      table: true,
      o: [
        "=XLOOKUP(102, A2:A6, D2:D6)",
        "=XLOOKUP(102, A2:A6, C2:C6)",
        "=XLOOKUP(102, C2:C6, A2:A6)",
        '=XLOOKUP("Emma", B2:B6, C2:C6)',
      ],
      a: 1,
      explain:
        "XLOOKUP(lookup_value, lookup_array, return_array) — search col A for 102, return col C (Department).",
    },
    {
      section: "Lookup Formulas",
      q: "You want to retrieve the <strong>Salary</strong> for Emp ID <strong>105</strong> using any method. Which formula is correct?",
      table: true,
      o: [
        "=INDEX(D2:D6, MATCH(105, A2:A6, 0))",
        "=VLOOKUP(105, A2:D6, 3, FALSE)",
        "=HLOOKUP(105, A1:D6, 2, FALSE)",
        "=INDEX(A2:A6, MATCH(105, D2:D6, 0))",
      ],
      a: 0,
      explain:
        "INDEX/MATCH is the most flexible lookup — MATCH finds row of 105 in col A, INDEX returns col D value.",
    },
    {
      section: "Lookup Formulas",
      q: "The VLOOKUP function's 4th argument <code>[range_lookup]</code> is set to <strong>FALSE</strong>. What does this mean?",
      table: false,
      o: [
        "Approximate match — sorted data required",
        "Exact match — returns error if not found",
        "It searches from right to left",
        "It ignores blank cells in the table",
      ],
      a: 1,
      explain:
        "FALSE (or 0) forces exact match. If the value isn't found, VLOOKUP returns #N/A.",
    },

    // ── SECTION 2: IF / Logical Formulas ──
    {
      section: "IF & Logic",
      q: "Based on the employee table, which formula labels salary as <strong>'HIGH'</strong> if > 60000, otherwise <strong>'LOW'</strong>?",
      table: true,
      o: [
        '=IF(D2>60000, "HIGH", "LOW")',
        '=IF(D2<60000, "HIGH", "LOW")',
        '=IFS(D2>60000, "HIGH", D2<60000, "LOW")',
        '=IF(D2>=60000, "HIGH", "LOW")',
      ],
      a: 0,
      explain:
        '=IF(D2>60000,"HIGH","LOW") — strictly greater than 60,000 returns HIGH, else LOW.',
    },
    {
      section: "IF & Logic",
      q: "Which formula returns <strong>'Pass'</strong> only if a student scored ≥ 75 <em>AND</em> attended > 80% of classes?",
      table: false,
      o: [
        '=IF(OR(B2>=75, C2>80), "Pass", "Fail")',
        '=IF(AND(B2>=75, C2>80), "Pass", "Fail")',
        '=IF(B2>=75, "Pass", IF(C2>80, "Pass", "Fail"))',
        '=IFS(B2>=75, "Pass", C2>80, "Fail")',
      ],
      a: 1,
      explain:
        "AND() requires BOTH conditions to be true. OR() would pass if either is true.",
    },
    {
      section: "IF & Logic",
      q: "What does the <code>IFERROR</code> function do?",
      table: false,
      o: [
        "It prevents formulas from calculating",
        "It returns a custom value when a formula produces an error",
        "It highlights cells containing errors in red",
        "It converts error values to zero automatically",
      ],
      a: 1,
      explain:
        "=IFERROR(formula, value_if_error) — if the formula errors, it returns your specified fallback value instead.",
    },

    // ── SECTION 3: SUM / COUNT / AVERAGE ──
    {
      section: "Aggregate Functions",
      q: "From the Employee_Data table, which formula calculates the <strong>total salary</strong> of Finance department employees only?",
      table: true,
      o: [
        "=SUM(D2:D6)",
        '=COUNTIF(C2:C6, "Finance")',
        '=SUMIF(C2:C6, "Finance", D2:D6)',
        '=AVERAGEIF(C2:C6, "Finance", D2:D6)',
      ],
      a: 2,
      explain:
        "SUMIF(criteria_range, criteria, sum_range) — sums salaries only where Department = 'Finance'.",
    },
    {
      section: "Aggregate Functions",
      q: "How many employees are in the <strong>HR</strong> department? Which formula gives this count?",
      table: true,
      o: [
        "=COUNT(C2:C6)",
        "=COUNTA(C2:C6)",
        '=COUNTIF(C2:C6, "HR")',
        '=COUNTIFS(C2:C6, "HR", D2:D6, ">0")',
      ],
      a: 2,
      explain:
        "COUNTIF(range, criteria) counts cells matching a specific value — here, counting 'HR' in column C.",
    },
    {
      section: "Aggregate Functions",
      q: "Which formula finds the <strong>average salary</strong> of employees earning more than 60,000?",
      table: false,
      o: [
        '=AVERAGE(D2:D6, ">60000")',
        '=AVERAGEIF(D2:D6, ">60000")',
        '=SUMIF(D2:D6, ">60000") / COUNTIF(D2:D6, ">60000")',
        "Both B and C are correct",
      ],
      a: 3,
      explain:
        "AVERAGEIF(range, criteria) and SUMIF/COUNTIF both produce the same result for conditional averages.",
    },

    // ── SECTION 4: Formatting & Tables ──
    {
      section: "Formatting & Tables",
      q: "You want to highlight all salary values <strong>below 60,000</strong> in red automatically. Which Excel feature should you use?",
      table: false,
      o: [
        "Data Validation",
        "Conditional Formatting",
        "Format Cells → Fill",
        "Filter → Sort by Color",
      ],
      a: 1,
      explain:
        "Conditional Formatting applies rules-based formatting automatically — perfect for highlighting values meeting a condition.",
    },
    {
      section: "Formatting & Tables",
      q: "When you convert a data range to an <strong>Excel Table</strong> (Ctrl+T), which is NOT a benefit?",
      table: false,
      o: [
        "Formulas auto-fill when new rows are added",
        "Table headers are used in formulas instead of cell references",
        "It automatically creates a pivot table",
        "Filtering and sorting controls are added automatically",
      ],
      a: 2,
      explain:
        "Excel Tables do NOT automatically create pivot tables. They do auto-expand formulas, support structured references, and add filter controls.",
    },
    {
      section: "Formatting & Tables",
      q: "What does <strong>freezing panes</strong> (View → Freeze Panes) do?",
      table: false,
      o: [
        "It locks cells so they cannot be edited",
        "It keeps selected rows/columns visible when scrolling",
        "It prevents the worksheet from being deleted",
        "It merges cells in the frozen area",
      ],
      a: 1,
      explain:
        "Freeze Panes keeps header rows/columns visible as you scroll through large datasets — it does NOT lock them from editing.",
    },

    // ── SECTION 5: Charts ──
    {
      section: "Charts & Visuals",
      q: "You want to visualize each department's <strong>share of total salary cost</strong> as a percentage. Which chart type is best?",
      table: false,
      o: [
        "Line Chart",
        "Scatter Plot",
        "Pie or Doughnut Chart",
        "Clustered Bar Chart",
      ],
      a: 2,
      explain:
        "Pie/Doughnut charts are ideal for showing parts of a whole as percentages.",
    },
    {
      section: "Charts & Visuals",
      q: "You need to show <strong>salary trends</strong> for 5 employees over 12 months. Which chart is most appropriate?",
      table: false,
      o: ["Pie Chart", "Line Chart", "Histogram", "Treemap"],
      a: 1,
      explain:
        "Line Charts show changes over time clearly — ideal for trend analysis across periods.",
    },

    // ── SECTION 6: Pivot Tables ──
    {
      section: "Pivot Tables",
      q: "What is the primary purpose of a <strong>Pivot Table</strong> in Excel?",
      table: false,
      o: [
        "To create visual charts automatically",
        "To summarise, group, and analyse large datasets interactively",
        "To merge data from multiple workbooks",
        "To sort and filter data in a table",
      ],
      a: 1,
      explain:
        "Pivot Tables let you dynamically summarise large datasets — grouping, counting, summing, and averaging without formulas.",
    },
    {
      section: "Pivot Tables",
      q: "In a Pivot Table, which field area should you drag <strong>'Department'</strong> to if you want a separate row for each department?",
      table: false,
      o: ["Values", "Columns", "Filters", "Rows"],
      a: 3,
      explain:
        "Dragging a field to ROWS creates a separate row entry for each unique value in that field.",
    },

    // ── SECTION 7: General Excel Knowledge ──
    {
      section: "General Excel",
      q: "What keyboard shortcut applies <strong>AutoSum</strong> (=SUM) to the selected cell in Excel?",
      table: false,
      o: ["Ctrl + S", "Alt + =", "Ctrl + Shift + S", "F4"],
      a: 1,
      explain:
        "Alt + = inserts =SUM() for the selected range automatically. Ctrl+S saves the file.",
    },
    {
      section: "General Excel",
      q: "The formula <code>=B$2</code> uses a <strong>mixed reference</strong>. What does the <strong>$</strong> before the row number mean?",
      table: false,
      o: [
        "The column B is locked — it won't change when copied",
        "The row 2 is locked — it won't change when copied down",
        "Both row and column are locked",
        "The cell contains a currency value",
      ],
      a: 1,
      explain:
        "$ before the row number locks the ROW. =B$2 will always refer to row 2 regardless of where it's copied.",
    },
    {
      section: "General Excel",
      q: "Which Excel function returns the <strong>current date and time</strong> and updates automatically?",
      table: false,
      o: ["=DATE()", "=TODAY()", "=NOW()", "=TIMESTAMP()"],
      a: 2,
      explain:
        "=NOW() returns current date AND time, updating each time the sheet recalculates. =TODAY() returns date only.",
    },
  ];

  // ── EMPLOYEE DATA TABLE (used in lookup questions) ──
  const EMPLOYEE_TABLE_HTML = `
<div style="margin:12px 0 18px;border:1px solid var(--border);border-radius:10px;overflow:hidden;">
  <div style="padding:7px 14px;background:var(--bg3);font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);">Employee_Data Reference Table</div>
  <table style="width:100%;border-collapse:collapse;font-family:'DM Sans',sans-serif;font-size:.85rem;">
    <thead>
      <tr style="background:rgba(45,215,233,.08);">
        <th style="padding:8px 14px;text-align:left;border-bottom:1px solid var(--border);color:var(--accent);font-size:.72rem;letter-spacing:.5px;">A — Emp ID</th>
        <th style="padding:8px 14px;text-align:left;border-bottom:1px solid var(--border);color:var(--accent);font-size:.72rem;letter-spacing:.5px;">B — Name</th>
        <th style="padding:8px 14px;text-align:left;border-bottom:1px solid var(--border);color:var(--accent);font-size:.72rem;letter-spacing:.5px;">C — Department</th>
        <th style="padding:8px 14px;text-align:left;border-bottom:1px solid var(--border);color:var(--accent);font-size:.72rem;letter-spacing:.5px;">D — Salary</th>
      </tr>
    </thead>
    <tbody>
      <tr><td style="padding:7px 14px;border-bottom:1px solid var(--border);color:var(--text2);">1</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);font-style:italic;color:var(--text2);">Emp ID</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);font-style:italic;color:var(--text2);">Name</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);font-style:italic;color:var(--text2);">Department · Salary</td></tr>
      <tr><td style="padding:7px 14px;border-bottom:1px solid var(--border);color:var(--text2);">2</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">101</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">John</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">Finance &nbsp;&nbsp; 60,000</td></tr>
      <tr style="background:rgba(45,215,233,.03);"><td style="padding:7px 14px;border-bottom:1px solid var(--border);color:var(--text2);">3</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">102</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">Emma</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">HR &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 55,000</td></tr>
      <tr><td style="padding:7px 14px;border-bottom:1px solid var(--border);color:var(--text2);">4</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">103</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">Liam</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">IT &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 70,000</td></tr>
      <tr style="background:rgba(45,215,233,.03);"><td style="padding:7px 14px;border-bottom:1px solid var(--border);color:var(--text2);">5</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">104</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">Olivia</td><td style="padding:7px 14px;border-bottom:1px solid var(--border);">Marketing 65,000</td></tr>
      <tr><td style="padding:7px 14px;color:var(--text2);">6</td><td style="padding:7px 14px;">105</td><td style="padding:7px 14px;">Noah</td><td style="padding:7px 14px;">Finance &nbsp;&nbsp; 62,000</td></tr>
    </tbody>
  </table>
</div>`;

  // ── EXCEL STATE ──
  let excelState = { ans: [], cur: 0, timeLeft: 30, interval: null };

  function showExcelPortal() {
    document.getElementById("sbg-typing").style.display = "none";
    document.getElementById("sbk-typing").style.display = "none";
    document.querySelectorAll(".sb-locked-row").forEach((el) => el.remove());

    const sidebar = document.querySelector(".sb");
    const secLbl = sidebar.querySelector(".sb-sec-lbl");

    secLbl.insertAdjacentHTML(
      "afterend",
      `
    <div class="sb-group open" id="sbg-excel" onclick="toggleGroup('excel')">
      <span>📊 EXCEL ASSESSMENT</span><span class="sa">▾</span>
    </div>
    <div class="sb-kids" id="sbk-excel" style="max-height:200px;">
      <div class="sb-kid active" id="nav-excel-test">
      Excel Skills Assessment
      </div>
    </div>
    <div class="sb-locked-row">
      <span>⌨️ Typing Assessment</span><span class="lk-badge">🔒 Locked</span>
    </div>
    <div class="sb-locked-row">
      <span>🎤 Verbal / Knowledge</span><span class="lk-badge">🔒 Locked</span>
    </div>
  `,
    );

    document.querySelector(".bc").innerHTML = "";

    showExcelInstructions();
  }

  function showExcelInstructions() {
    let fileOpened = false;
    let confirmed = false;
    let excelTimerInterval = null;
    const EXCEL_TOTAL_SECONDS = 20 * 60;

    document.querySelector(".mb").innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-start;min-height:calc(100vh - 110px);padding:32px 0 60px;">
      <div style="width:100%;max-width:720px;">

        

        <!-- TITLE -->
        <div style="font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;color:#44D7E9;margin-bottom:4px;"></div>
        <div style="color:var(--text2);font-size:.88rem;margin-bottom:24px;"></div>

        
        </div>

       
       

        <!-- RULES CARD -->
        <div style="border:1px solid #042d32;border-radius:14px;padding:20px 24px;margin-bottom:16px;background:#07364e0a;">
         <div style="font-weight:700;text-transform:uppercase;letter-spacing:.08em;color: #08b3cf;margin-bottom:14px;">Instructions</div>
          ${[
            [
              "1",
              "The file is set to <strong>view only</strong> — you can open and read it but cannot edit it inside Google Sheets.",
            ],
            [
              "2",
              "Carefully review and understand all data, tasks, and requirements in the file.",
            ],
            [
              "3",
              "Open the file, analyze it, then <strong>create your own Excel sheet or file</strong> on your device.",
            ],
            [
              "4",
              "Copy the necessary data or information from the provided file into your own Excel workspace.",
            ],
            [
              "5",
              "All answers and computations must be done <strong>in your own file</strong>.",
            ],
            [
              "6",
              "Follow all instructions provided in the assessment file strictly.",
            ],
            [
              "7",
              "Once completed, Send your file to recruitment@upstaff.com.au and click done to record your answer",
            ],
          ]
            .map(
              ([n, text]) => `
            <div style="display:flex;gap:12px;align-items:flex-start;padding:8px 0;color: var(--text);line-height:1.55;">
              <span style="width:22px;height:22px;border-radius:50%;background:var(--bg3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:700;color:var(--text2);flex-shrink:0;margin-top:1px;">${n}</span>
              <span>${text}</span>
            </div>`,
            )
            .join("")}
          <div style="display:flex;gap:12px;align-items:flex-start;padding:8px 0;font-size:.875rem;color:var(--text);line-height:1.55;">
          </div>
        </div>

        

        <!-- CONFIRM CHECKBOX -->
        <label style="display:flex;align-items:flex-start;gap:10px;margin-bottom:20px;font-size:.875rem;color:var(--text2);cursor:pointer;line-height:1.5;">
          <input type="checkbox" id="excel-confirm-check" onchange="
            document.getElementById('excel-start-btn').disabled = !this.checked;
          " style="margin-top:3px;accent-color: #00DCFF;">
          <span>I have read and understood all instructions above. I am ready to begin my assessment.</span>
        </label>

        <!-- ACTION BUTTONS -->
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button id="excel-start-btn" disabled onclick="beginExcelAssessment()"
            style="padding:15px 15px;background:rgb(0, 207, 255); color:rgb(251, 255, 255);border:none;border-radius:20px;font-weight:500;font-size:1rem;cursor:not-allowed;transition:all .2s;opacity:0.3; font-family:"Roboto", sans-serif">
            Start Assessment
          </button>
          <button onclick="goLanding()"
            style="padding:12px 20px;background:transparent;border:1px solid var(--border);border-radius:15px;color:var(--text2);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;transition:all .2s;"
            onmouseenter="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'"
            onmouseleave="this.style.borderColor='var(--border)';this.style.color='var(--text2)'">
            ← Back to Portal
          </button>
        </div>

      </div>
    </div>`;
    // Fix start button opacity reactivity
    document
      .getElementById("excel-confirm-check")
      .addEventListener("change", function () {
        const btn = document.getElementById("excel-start-btn");
        btn.disabled = !this.checked;
        btn.style.opacity = this.checked ? "1" : "0.3";
        btn.style.cursor = this.checked ? "pointer" : "not-allowed";
      });
  }

  function beginExcelAssessment() {
    const TOTAL = 20 * 60;
    let timeLeft = TOTAL;
    let excelInterval = null;
    let submittedFile = null;

    function fmtTime(s) {
      return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
    }

    document.querySelector(".bc").innerHTML = "";

    document.querySelector(".mb").innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;padding:32px 0 60px;width:100%;">
      <div style="width:100%;max-width:720px;">

       <!-- HEADER -->
        <div id="excel-assessment-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <div>
            <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--text2);margin-bottom:3px;">Excel Skills Assessment</div>
            <div style="font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800;color:#44D7E9;">Assessment in progress</div>
          </div>
          <div></div>
        </div>

        <div style="margin-bottom:20px;"></div>

        <!-- STATUS REMINDERS -->
        <div style=border-radius:12px;padding:16px 20px;margin-bottom:16px;">
          ${[]
            .map(
              ([c, t]) => `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:.84rem;color:var(--text2);">
              <div style="width:6px;height:6px;border-radius:50%;background:${c};flex-shrink:0;"></div>${t}
            </div>`,
            )
            .join("")}
        </div>

       <!-- FILE REFERENCE LINK -->
        <div id="excel-file-card" style="border:1px solid var(--border);border-radius:12px;padding:14px 18px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
          <div style="font-size:1.2rem;">📗</div>
          <div style="flex:1;">
            <div style="font-size:.9rem;font-weight:600;color:var(--text);">Assessment.xlsx</div>
            <div style="font-size:.73rem;color:var(--text2);"></div>
          </div>
          <a href="https://docs.google.com/spreadsheets/d/1kh-6M460WchzGcq_9jnEgHs9fArqpypX/edit?usp=sharing&ouid=114540962586269664240&rtpof=true&sd=true"
  target="_blank"
  rel="noopener noreferrer"
  style="display:inline-flex;align-items:center;gap:5px;font-size:.8rem;font-weight:600;color:#44D7E9;background:rgba(45,215,233,0.1);border:1px solid rgba(45,215,233,0.3);border-radius:8px;padding:7px 14px;text-decoration:none;">
  📂 Download
</a>
        </div>

       <!-- DIVIDER -->
        <div id="excel-divider" style="height:1px;background:var(--border);margin:20px 0;"></div>

        <!-- SUBMIT SECTION -->
        <div style="font-size:.95rem;font-weight:600;color:var(--text);margin-bottom:6px;"></div>
        <div style="font-size:.82rem;color:var(--text2);margin-bottom:14px;"></div>

       <div id="excel-upload-zone" style="border:1px solid rgba(45,215,233,0.25);border-radius:12px;padding:28px 20px;margin-bottom:20px;text-align:center;">
  <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:14px;">Send your completed file to</div>
  <div id="excel-email-box"
    onclick="navigator.clipboard.writeText('recruitment@upstaff.com.au');document.getElementById('copy-toast').style.opacity='1';setTimeout(()=>document.getElementById('copy-toast').style.opacity='0',1800);"
    style="display:inline-block;font-family:'DM Sans',sans-serif;font-size:1.05rem;font-weight:700;color:var(--accent);cursor:pointer;border:1px solid rgba(45,215,233,0.35);border-radius:10px;padding:14px 28px;background:rgba(45,215,233,0.05);transition:all .2s;user-select:all;"
    onmouseenter="this.style.background='rgba(45,215,233,0.12)'"
    onmouseleave="this.style.background='rgba(45,215,233,0.05)'">
    recruitment@upstaff.com.au
  </div>
  <div id="copy-toast" style="font-size:.72rem;color:var(--green);margin-top:8px;opacity:0;transition:opacity .3s;">✓ Copied to clipboard</div>
  <div style="font-size:.72rem;color:var(--text2);margin-top:6px;">Click to copy</div>
</div>

        <!-- DONE BUTTON -->
        <div style="text-align:center;">
  <button id="excel-submit-btn" onclick="submitExcelAssessment()"
    style="display:block;margin:0 auto;padding:13px 40px;background:rgba(34,197,94,0.2);color:#22c55e;border:1px solid rgba(34,197,94,0.4);border-radius:15px;font-weight:700;font-size:.95rem;cursor:pointer;font-family:'Spectral',sans-serif;transition:all .2s;"
    onmouseenter="this.style.background='rgba(34,197,94,0.35)'"
    onmouseleave="this.style.background='rgba(34,197,94,0.2)'">
    ✓ Done
  </button>
</div>

        <!-- RESULTS AREA (hidden until submit) -->
        <div id="excel-submit-result" style="display:none;border:1px solid var(--border);border-radius:14px;padding:28px;text-align:center; max-width:600px;max-width:600px;">
          <div style="font-size:2rem;margin-bottom:8px;">✅</div>
          <div style="font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800;color:var(--green);margin-bottom:6px;">Assessment Submitted!</div>
          <div style="font-size:.85rem;color:var(--text2);margin-bottom:20px;"></div>
          <div style="display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:20px;">
            <div style="border:1px solid var(--border);border-radius:10px;padding:14px;text-align:center;">
              <div id="res-filename" style="font-family:'Syne',sans-serif;font-size:.85rem;font-weight:700;color:var(--accent);word-break:break-all;"></div>
              <div style="font-size:.7rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:3px;">File Submitted</div>
            </div>
          </div>
          <button onclick="goLanding()" style="padding:10px 22px;border:1px solid var(--border);border-radius:9px;background:transparent;color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">
            ← Back to Portal
          </button>
        </div>

      </div>
    </div>`;

    window._excelAssessmentStart = Date.now();
  }

  function handleExcelLinkInput(input) {
    const val = input.value.trim();
    const btn = document.getElementById("excel-submit-btn");
    const zone = document.getElementById("excel-upload-zone");
    const isValid = val.startsWith("http");
    window._excelSubmitLink = isValid ? val : null;
    if (zone) {
      zone.style.borderColor = isValid ? "var(--green)" : "var(--border)";
      zone.style.background = isValid ? "rgba(34,197,94,0.04)" : "transparent";
    }
    if (btn) {
      btn.disabled = !isValid;
      btn.style.opacity = isValid ? "1" : "0.5";
      btn.style.cursor = isValid ? "pointer" : "not-allowed";
      btn.style.background = isValid ? "rgba(34,197,94,0.25)" : "rgba(34,197,94,0.2)";
    }
  }

 function handleExcelFileSelect(input) {
    const file = input.files[0];
    if (!file) return;
    const zone = document.getElementById("excel-upload-zone");
    const btn = document.getElementById("excel-submit-btn");
    window._excelSubmitLink = file.name;
    window._excelSubmitFile = file;

    if (zone) {
      zone.style.borderColor = "var(--green)";
      zone.style.background = "rgba(34,197,94,0.04)";
      const fileURL = URL.createObjectURL(file);
      zone.innerHTML = `
        <input type="file" id="excel-file-input" accept=".xlsx,.xls,.csv"
          onchange="handleExcelFileSelect(this)" style="display:none;">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:10px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/></svg>
        <div style="font-size:.78rem;color:var(--text2);margin-bottom:6px;">File ready to submit</div>
        <a href="${fileURL}" download="${file.name}"
          onclick="event.stopPropagation();"
          style="display:inline-flex;align-items:center;gap:6px;font-size:.92rem;font-weight:700;color:var(--accent);text-decoration:none;background:rgba(0,196,212,0.08);border:1px solid rgba(0,196,212,0.3);border-radius:8px;padding:7px 16px;margin-bottom:12px;">
          📎 ${file.name}
        </a>
        <div style="font-size:.72rem;color:var(--text2);margin-bottom:12px;">Click the link above to open or verify your file</div>
        <button onclick="event.stopPropagation();document.getElementById('excel-file-input').click()"
          style="padding:8px 22px;background:transparent;color:var(--text2);border:1px solid var(--border);border-radius:20px;font-size:.82rem;cursor:pointer;">
          Change file
        </button>
      `;
    }

    // ── Parse Excel file using SheetJS ──
    function parseAndStore() {
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheetsData = {};
          workbook.SheetNames.forEach(sheetName => {
            sheetsData[sheetName] = XLSX.utils.sheet_to_json(
              workbook.Sheets[sheetName],
              { header: 1, defval: "", blankrows: false }
            );
          });
          window._excelParsedSheets = sheetsData;
          window._excelSheetNames = workbook.SheetNames;
          console.log("✅ Excel parsed:", workbook.SheetNames);
        } catch (err) {
          console.error("❌ Excel parse error:", err);
          window._excelParsedSheets = null;
        }
      };
      reader.readAsArrayBuffer(file);
    }

    if (typeof XLSX !== "undefined") {
      parseAndStore();
    } else {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
      script.onload = parseAndStore;
      script.onerror = () => console.error("❌ Failed to load SheetJS");
      document.head.appendChild(script);
    }

    if (btn) {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "pointer";
      btn.style.background = "rgba(34,197,94,0.25)";
    }
  }

  function submitExcelAssessment() {
    clearInterval(window._excelAssessmentInterval);

    // Show submitting state
    const submitBtn = document.getElementById("excel-submit-btn");
    if (submitBtn) {
      submitBtn.textContent = "Submitting…";
      submitBtn.disabled = true;
    }
const payload = {
      assessmentType: "excel-practical",
      fileName: "Done",
    };
   
    document.getElementById("res-filename").textContent = "✅ Submitted";
    document.getElementById("excel-submit-result").style.display = "block";
    document.getElementById("excel-submit-btn").style.display = "none";
    document.getElementById("excel-upload-zone").style.display = "none";
    document.getElementById("excel-file-card").style.display = "none";
    document.getElementById("excel-divider").style.display = "none";
    document.getElementById("excel-assessment-header").style.display = "none";
    const progressBar = document.getElementById("excel-progress-bar");
    if (progressBar) progressBar.parentElement.style.display = "none";
    const prevDividers = document.querySelectorAll(".mb hr");
    prevDividers.forEach((d) => d.remove());

    saveSubmission(payload).catch((err) => console.error("Excel practical save error:", err));
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = "✅ Assessment submitted!";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }
  }

  function showExcelSetup() {
    showExcelInstructions();
  }

  function startExcelTest() {
    excelState = {
      ans: new Array(EXCEL_QUESTIONS.length).fill(null),
      cur: 0,
      timeLeft: 30,
      interval: null,
    };
    renderExcelTest();
    excelState.interval = setInterval(excelTick, 1000);
  }

  function renderExcelTest() {
    const s = excelState;
    const q = EXCEL_QUESTIONS[s.cur];
    const total = EXCEL_QUESTIONS.length;

    // Section badge color map
    const sectionColors = {
      "Lookup Formulas": "#2dd7f5",
      "IF & Logic": "#f59e0b",
      "Aggregate Functions": "#22c55e",
      "Formatting & Tables": "#a78bfa",
      "Charts & Visuals": "#f97316",
      "Pivot Tables": "#ec4899",
      "General Excel": "#38bdf8",
    };
    const sColor = sectionColors[q.section] || "var(--accent)";

    document.querySelector(".mb").innerHTML = `
    <div style="width:100%;max-width:860px;margin:0 auto;">
 
      <!-- Header row -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="padding:4px 14px;border-radius:20px;border:1px solid ${sColor};color:${sColor};font-size:.72rem;font-weight:700;">${q.section}</span>
          <span style="font-size:.8rem;color:var(--text2);background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:4px 14px;" id="ex-qnum">Q${s.cur + 1} / ${total}</span>
        </div>
        <div class="ts-timer">
          <div class="ts-timer-num" id="ex-tnum">30</div>
          <div class="ts-timer-lbl">sec left</div>
          <div class="ts-timer-bar"><div class="ts-timer-fill" id="ex-tbar" style="width:100%;"></div></div>
        </div>
      </div>
 
      <!-- Progress bar -->
      <div style="height:5px;background:var(--border);border-radius:3px;margin-bottom:24px;overflow:hidden;">
        <div style="height:100%;background:linear-gradient(90deg,var(--accent),#38bdf8);border-radius:3px;transition:width .35s ease;width:${((s.cur + 1) / total) * 100}%"></div>
      </div>
 
      <!-- Question card -->
      <div style="border:1px solid var(--border);border-radius:16px;padding:28px 32px;margin-bottom:20px;">
        <div style="font-size:1.1rem;font-weight:500;line-height:1.8;color:#2DFFAB;margin-bottom:${q.table ? "4px" : "20px"};">
          ${s.cur + 1}. ${q.q}
        </div>
        ${q.table ? EMPLOYEE_TABLE_HTML : ""}
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${q.o
            .map(
              (op, i) => `
            <button onclick="selectExcel(${i})"
              style="padding:12px 18px;background:${s.ans[s.cur] === i ? "rgba(45,212,191,.1)" : "#1c212800"};border:1.5px solid ${s.ans[s.cur] === i ? "var(--accent)" : "var(--border)"};border-radius:10px;color:${s.ans[s.cur] === i ? "var(--accent)" : "var(--text)"};text-align:left;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.95rem;display:flex;align-items:center;gap:10px;transition:all .15s;">
              <span style="width:26px;height:26px;border-radius:6px;background:${s.ans[s.cur] === i ? "#9ae1ec" : "var(--bg2)"};color:${s.ans[s.cur] === i ? "#000" : "var(--text)"};display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:.75rem;font-weight:700;flex-shrink:0;border:1px solid var(--border);">
                ${String.fromCharCode(65 + i)}
              </span>
              <code style="font-family:'Spectral',monospace;font-size:.9rem;">${op.startsWith("=") || op.includes("(") ? op : ""}</code>
              ${!op.startsWith("=") && !op.includes("(") ? op : ""}
            </button>`,
            )
            .join("")}
        </div>
      </div>
 
      <!-- Navigation -->
      <div style="display:flex;justify-content:space-between;gap:10px;">
        <button class="ts-qb" id="ex-prev" onclick="excelNav(-1)" ${s.cur === 0 ? "disabled" : ""}>← Previous</button>
        <button class="ts-qb pri" id="ex-next" onclick="excelNav(1)">${s.cur === total - 1 ? "Submit" : "Next →"}</button>
      </div>
    </div>`;

    // reset timer display
    const tn = document.getElementById("ex-tnum");
    const tb = document.getElementById("ex-tbar");
    if (tn) {
      tn.textContent = s.timeLeft;
      tn.style.color = "var(--accent)";
    }
    if (tb) tb.style.width = (s.timeLeft / 30) * 100 + "%";
  }

  function excelTick() {
    excelState.timeLeft--;
    const el = document.getElementById("ex-tnum");
    const bar = document.getElementById("ex-tbar");
    if (!el) {
      clearInterval(excelState.interval);
      return;
    }
    el.textContent = excelState.timeLeft;
    el.style.color =
      excelState.timeLeft <= 5
        ? "var(--red)"
        : excelState.timeLeft <= 10
          ? "var(--yellow)"
          : "var(--accent)";
    if (bar) bar.style.width = (excelState.timeLeft / 30) * 100 + "%";
    if (excelState.timeLeft <= 0) excelNav(1);
  }

  function selectExcel(i) {
    excelState.ans[excelState.cur] = i;
    renderExcelTest();
    // restart timer display without resetting the countdown
    const tn = document.getElementById("ex-tnum");
    const tb = document.getElementById("ex-tbar");
    if (tn) {
      tn.textContent = excelState.timeLeft;
      tn.style.color = "var(--accent)";
    }
    if (tb) tb.style.width = (excelState.timeLeft / 30) * 100 + "%";
  }

  function excelNav(d) {
    const s = excelState;
    if (d === 1 && s.cur === EXCEL_QUESTIONS.length - 1) {
      finishExcel();
      return;
    }
    // move to next Q and reset timer
    clearInterval(s.interval);
    s.cur = Math.max(0, Math.min(EXCEL_QUESTIONS.length - 1, s.cur + d));
    s.timeLeft = 30;
    renderExcelTest();
    s.interval = setInterval(excelTick, 1000);
  }

  function finishExcel() {
    clearInterval(excelState.interval);
    const s = excelState;
    let cor = 0;
    const wrongList = [];

    EXCEL_QUESTIONS.forEach((q, i) => {
      if (s.ans[i] === q.a) cor++;
      else
        wrongList.push({
          num: i + 1,
          q: q.q.replace(/<[^>]+>/g, ""),
          correct: q.o[q.a],
          explain: q.explain,
        });
    });

    const total = EXCEL_QUESTIONS.length;
    const acc = Math.round((cor / total) * 100);
    const passed = cor >= Math.ceil(total * 0.5);
    const passColor = passed ? "var(--green)" : "var(--red)";

    // Score breakdown by section
    const sectionScores = {};
    EXCEL_QUESTIONS.forEach((q, i) => {
      if (!sectionScores[q.section])
        sectionScores[q.section] = { cor: 0, total: 0 };
      sectionScores[q.section].total++;
      if (s.ans[i] === q.a) sectionScores[q.section].cor++;
    });

    const sectionHTML = Object.entries(sectionScores)
      .map(([sec, sc]) => {
        const pct = Math.round((sc.cor / sc.total) * 100);
        const c =
          pct >= 60
            ? "var(--green)"
            : pct >= 40
              ? "var(--yellow)"
              : "var(--red)";
        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);">
      <span style="font-size:.85rem;">${sec}</span>
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:90px;height:6px;background:var(--border);border-radius:3px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:${c};border-radius:3px;"></div>
        </div>
        <span style="font-size:.8rem;color:${c};font-weight:700;min-width:40px;text-align:right;">${sc.cor}/${sc.total}</span>
      </div>
    </div>`;
      })
      .join("");

    document.querySelector(".mb").innerHTML = `
    <div style="width:100%;max-width:780px;margin:0 auto;padding-bottom:60px;">
      <div style="border:1px solid var(--border);border-radius:20px;padding:40px 44px;animation:fadeUp .35s ease;">
        <div style="text-align:center;margin-bottom:28px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">${passed ? "🏆" : "📊"}</div>
          <div style="font-family:'Syne',sans-serif;font-size:1.6rem;font-weight:800;color:${passColor};margin-bottom:6px;">
            ${passed ? "Excel Assessment Passed!" : "Excel Assessment Complete"}
          </div>
          <div style="color:var(--text2);font-size:.85rem;">${passed ? "Great work! You demonstrated solid Excel knowledge." : "Keep practising — review the topics below to improve."}</div>
        </div>
 
        <!-- Score grid -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:28px;">
          ${[
            [cor + "/" + total, "Score", passColor],
            [acc + "%", "Accuracy", passColor],
            [cor, "Correct", "var(--green)"],
            [total - cor, "Wrong", "var(--red)"],
          ]
            .map(
              ([v, l, c]) => `
            <div style="border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center;">
              <div style="font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;color:${c};">${v}</div>
              <div style="font-size:.7rem;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;margin-top:5px;">${l}</div>
            </div>`,
            )
            .join("")}
        </div>
 
        <!-- Section breakdown -->
        <div style="border:1px solid var(--border);border-radius:12px;padding:20px 24px;margin-bottom:24px;">
          <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:14px;">📈 Score by Section</div>
          ${sectionHTML}
        </div>
 
        ${
          wrongList.length > 0
            ? `
        <!-- Review wrong answers -->
        <div style="border:1px solid var(--border);border-radius:12px;padding:20px 24px;margin-bottom:24px;">
          <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:14px;">❌ Questions to Review</div>
          ${wrongList
            .slice(0, 5)
            .map(
              (w) => `
            <div style="margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid var(--border);">
              <div style="font-size:.82rem;color:var(--text);margin-bottom:4px;"><strong>Q${w.num}.</strong> ${w.q.substring(0, 80)}${w.q.length > 80 ? "..." : ""}</div>
              <div style="font-size:.78rem;color:var(--green);">✓ Correct: <code style="font-family:'Spectral',monospace;">${w.correct}</code></div>
              <div style="font-size:.75rem;color:var(--text2);margin-top:3px;">💡 ${w.explain}</div>
            </div>`,
            )
            .join("")}
          ${wrongList.length > 5 ? `<div style="font-size:.78rem;color:var(--text2);">...and ${wrongList.length - 5} more. Consider reviewing all topics.</div>` : ""}
        </div>`
            : ""
        }
 
        <div style="height:1px;background:var(--border);margin-bottom:20px;"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          <button onclick="showExcelSetup()" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;background:transparent;color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">
            🔄 Retake Test
          </button>
          <button onclick="goLanding()" style="padding:10px 20px;border:1px solid var(--border);border-radius:9px;background:transparent;color:var(--text);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.875rem;">
            ← Back to Portal
          </button>
        </div>
      </div>
    </div>`;

    // Save to Google Sheets
    saveSubmission({
      assessmentType: "excel-assessment",
      score: cor,
      totalItems: total,
      accuracy: acc,
      passed,
      answers: [...s.ans],
    }).catch((err) => console.error("Excel save error:", err));
  }
}

// ────────────────────────────────────────────────────────────
// TEST STAGE (test-stage.js — test-stage.html only)
// ────────────────────────────────────────────────────────────

if (ON_STAGE) {
  // ── TYPING ASSESSMENT PASSAGES ──

  const PASS = {
    easy_passages: [
      "The cat sat on the mat. It was a sunny day outside. Birds were singing in the trees. A gentle breeze blew through the open window. The cat stretched and yawned slowly. Children played happily in the garden nearby.",
      "She opened the door and stepped outside. The morning air was cool and fresh. Leaves rustled gently in the breeze. A dog barked somewhere down the street. She smiled and began her walk to the park nearby.",
      "He picked up the book from the table. The cover was bright red with gold letters. He sat by the window and began to read. The story was about a boy and his dog. It made him laugh out loud several times.",
      "The store was busy on Saturday morning. People filled the aisles looking for deals. A child tugged on his mother's sleeve gently. She handed him a small bag of sweets. He smiled and thanked her with a hug.",
      "They arrived at the beach just after noon. The sand was warm beneath their bare feet. Waves crashed softly along the shoreline nearby. Children built castles at the water's edge. The sky was a perfect shade of blue.",
    ],
    medium_passages: [
      "Technology has transformed the way we live and work in modern society. Every day, new innovations emerge that challenge our understanding of what is possible. People must adapt quickly to these rapid changes to stay competitive in their chosen careers.",
      "Effective communication is one of the most valuable skills in any professional setting. It involves not just speaking clearly but also listening with intent and empathy. Teams that communicate well tend to solve problems faster and build stronger working relationships.",
      "Time management is a critical skill for anyone looking to improve their productivity and reduce stress. Prioritising tasks based on urgency and importance allows professionals to focus on what truly matters. A well-structured daily routine can significantly improve both output and work satisfaction.",
      "Customer service excellence requires patience, empathy, and a genuine desire to help. Professionals who listen carefully and respond with clarity tend to build stronger client relationships. Every interaction is an opportunity to leave a lasting and positive impression on the people you serve.",
      "Leadership is not about authority but about inspiring others to achieve their best. Great leaders listen actively, communicate clearly, and lead with both confidence and humility. They understand that their team's success is ultimately a reflection of their own guidance and support.",
    ],
    hard_passages: [
      "The proliferation of sophisticated artificial intelligence systems has precipitated unprecedented transformations across multifaceted industries, compelling organizations to reassess foundational operational paradigms and embrace technological innovation with deliberate strategic intentionality.",
      "Comprehensive organizational restructuring necessitates the meticulous evaluation of interdepartmental workflows, resource allocation methodologies, and hierarchical communication frameworks to ensure operational continuity throughout transformational periods of institutional development.",
      "The implementation of enterprise-wide digital transformation initiatives requires coordinated collaboration across multidisciplinary stakeholders, encompassing technological infrastructure specialists, organizational behaviorists, and executive leadership to systematically address operational inefficiencies.",
      "Geopolitical macroeconomic fluctuations continuously exert considerable influence upon multinational corporations, necessitating comprehensive risk mitigation frameworks and adaptive strategic recalibration to sustain competitive differentiation within increasingly volatile international marketplaces.",
      "Regulatory compliance frameworks governing cross-jurisdictional financial transactions demand rigorous adherence to internationally recognized standards, requiring organizations to maintain sophisticated monitoring infrastructure capable of identifying and remediating procedural discrepancies expeditiously.",
    ],

    story1:
      "High above the quiet town floated a small, silvery cloud. Unlike the other clouds, it refused to release rain. I don't want to disappear, it whispered, drifting aimlessly through the sky. Below, the trees grew thirsty, and the flowers drooped in the heat, but the cloud still hesitated. One morning, the river shrank almost to a trickle, and the villagers began to worry. The little cloud watched children try to fill buckets with the dwindling water. Seeing their struggle, it felt a tug in its heart. Slowly, it opened and let rain fall, softly at first, then in gentle showers. By the afternoon, the town had come alive again. Flowers lifted their heads, the river sparkled, and children danced in the puddles. The cloud grew smaller but felt proud and full inside. Sometimes helping others means letting go of your own fears, it thought as it drifted peacefully across the sky.",
    story2:
      "Liam loved sounds more than toys or games. He carried a small recorder everywhere he went, capturing birds singing in the morning, waves crashing on the shore, and even the hum of the city at night. Each sound felt like a treasure, and he carefully stored them in a little wooden box. One afternoon, Liam's grandmother became sick and couldn't leave her bed. The house was quiet, and the boy could hear her sighs echo through the halls. He decided to play back his collection of sounds for her. The chirping birds, the whispering winds, and the crackling fire made her smile and forget her discomfort for a while. Over time, Liam realised that sounds could heal and comfort, not just entertain. His collection became a small library of joy and calm for anyone who needed it. From that day forward, he didn't just collect sounds, he shared them, knowing each one could brighten someone's day.",
    story3:
      "On a cluttered desk filled with pens, markers, and crayons, a tiny pencil felt overlooked. It was short and worn, while the bigger pens and bright markers were always chosen first. The pencil often wondered if it would ever have a chance to show its value. One day, during an important exam, all the pens ran out of ink. The teacher sighed and reached for the little pencil at last. Despite its small size, the pencil wrote steadily and clearly, helping every student finish their answers. With every stroke, it realized that being chosen late didn't mean being unimportant. By the end of the day, the little pencil had done more than any other pen could. It learned that courage and persistence matter more than size or looks. From that moment on, it was proud of its place on the desk, knowing it could always rise to the occasion.",
    story4:
      "Mia planted seeds in her backyard but saw no change for weeks. Each morning, she watered the soil and whispered to the seeds, Grow strong and tall. Still, nothing seemed to happen, and Mia began to worry that she had done something wrong. One night, as the moon rose high, she imagined the seeds stretching and pushing through the earth. When she woke the next morning, the garden had transformed. Bright flowers and green vegetables had sprouted everywhere, as if magic had touched them while she slept. Her grandmother smiled when she saw the garden and said, Patience always brings rewards, even when you cannot see it. From that day on, Mia understood that growth is often quiet, and that caring, consistency, and hope can make the impossible bloom.",
    story5:
      "Mr. Tan had searched everywhere for his missing key. He checked his pockets, his desk, and even retraced his steps to the park. Frustrated, he sat down on a bench and sighed. He couldn't understand how such a tiny thing could cause such worry. As he relaxed and took a deep breath, he noticed the key shining in the sunlight on his palm. Somehow, it had been there all along. Mr. Tan chuckled at his own worry and realized how often he overlooked the simple solutions that were right in front of him. He returned home, key in hand, and decided to slow down more often. He learned that rushing and panicking rarely helped, and that sometimes, answers appear only when we pause and pay attention.",
    story6:
      "In the corner of a small antique shop stood a curious clock that ticked backwards. Customers avoided it, whispering that it was strange. But one day, a curious girl named Emma took it home, fascinated by the ticking. At first, she felt confused. Every hour seemed to reverse, and she worried it would make her late for school. Yet slowly, she realized that the clock reminded her not to rush. Each tick reminded her to slow down and notice the world, to savour moments instead of chasing them. By the end of the week, Emma felt calmer and happier. She learned that time was not something to fight against, it was something to live with wisely. The backwards clock became a small reminder that life is about moments, not minutes.",
    story7:
      "Long ago, a fisherman promised never to take more fish than he needed. While other fishermen filled their nets, he remained careful and measured. People thought he was foolish, but he stayed true to his word. Years passed, and while others struggled with empty seas, his waters remained full. His nets always had enough fish, and he shared freely with those who came by. The ocean seemed to reward his honesty and discipline. In time, the fisherman became known not just for his catch, but for his patience and respect for nature. He understood that taking too much today could leave nothing for tomorrow, and that true success comes from balance.",
    story8:
      "Every year, stars fell from the sky at the same time, lighting up the night for everyone to see. One small star always fell late. It worried it would never shine as brightly as the others. One evening, it finally descended, just as a lost traveller wandered through the forest. The star's soft light guided the traveller safely home. The star realized that being late did not mean failing, it meant arriving exactly when someone needed it most. From that day on, the star fell with confidence, knowing its timing could be perfect even if it wasn't early. Sometimes, the world needs patience more than speed.",
    education:
      "Education is the foundation of personal growth and societal development. Teachers, trainers, and educators play a vital role in shaping the minds of the next generation. They guide students not only in academics but also in critical thinking and social skills. The profession requires patience, dedication, and a passion for helping others succeed. With advancements in technology, education now extends beyond classrooms into online platforms and e-learning programs. Educators must continually adapt to new teaching methods and tools to engage learners effectively. Collaboration with parents and communities also strengthens the impact of education. Ultimately, education empowers individuals to reach their full potential and contribute meaningfully to society.",
    business:
      "Business professionals drive economic growth and organizational success. Entrepreneurs, managers, and analysts oversee operations, finances, and strategy to achieve objectives. The profession requires leadership, decision-making, problem-solving, and communication skills. Business spans industries from finance and marketing to operations and consulting. Professionals must adapt to changing markets, customer demands, and technological advancements. Collaboration with teams and stakeholders is crucial for sustainable success. Strategic planning, innovation, and resource management are daily responsibilities. Through their work, business professionals create value, employment, and opportunities for communities.",
    engineering:
      "Engineers must balance creativity with practicality in every project. They analyse data, conduct tests, and troubleshoot problems to meet design requirements. Safety, cost efficiency, and environmental impact are critical considerations. Engineers often lead teams, communicate ideas, and coordinate with stakeholders. Continuous learning ensures they remain competitive in evolving industries. Many engineers specialise in emerging technologies such as renewable energy and robotics. Their work bridges theory and real-world application. Engineering plays a key role in innovation and societal progress.",
    legal:
      "The legal profession upholds justice, fairness, and societal order. Lawyers, judges, and paralegals interpret laws, resolve disputes, and protect individual rights. Strong analytical skills, critical thinking, and ethical judgment are essential in legal work. Legal professionals navigate complex regulations, contracts, and litigation processes. They also advise clients, mediate conflicts, and contribute to policy development. Constant learning and research are part of maintaining expertise in a changing legal landscape. Collaboration with colleagues, clients, and government bodies is common. Ultimately, law ensures stability, accountability, and protection within society.",
    agriculture:
      "Agriculture forms the backbone of food production and global sustainability. Farmers, agronomists, and agricultural specialists work to cultivate crops, raise livestock, and manage natural resources. The profession combines traditional knowledge with modern technology to maximize yield and efficiency. Understanding soil, climate, and crop cycles is crucial for successful farming. Agriculture also involves problem-solving, resource management, and adaptation to changing environmental conditions. Innovations in machinery, irrigation, and biotechnology continue to improve productivity. Professionals in this field ensure food security and contribute to economic development. Their work connects nature, science, and human needs in a vital way.",
    sports:
      "Sports professionals inspire, motivate, and entertain through physical skill and teamwork. Athletes, coaches, and trainers dedicate themselves to achieving peak performance and developing others abilities. The profession demands discipline, resilience, and a strong understanding of physical health. Sports also foster leadership, collaboration, and strategic thinking. Beyond competition, sports promote fitness, mental well-being, and community engagement. Emerging roles in sports science, analytics, and coaching technology have expanded career opportunities. Professionals must adapt to evolving rules, training methods, and performance metrics. Ultimately, sports play a key role in culture, health, and personal development.",
    medical:
      "The medical profession is dedicated to preserving health and saving lives. Doctors, nurses, and allied health professionals provide care, diagnose illnesses, and guide patients toward recovery. Medical work requires strong knowledge, precision, empathy, and decision-making under pressure. Professionals continuously update their skills to keep pace with medical research and technological advancements. Collaboration among healthcare teams ensures comprehensive patient care. Beyond treatment, the profession emphasizes prevention, education, and wellness promotion. Healthcare workers also face emotional and physical challenges but contribute significantly to society. Their work forms the backbone of a healthy and thriving community.",
    law: "The legal profession upholds justice, fairness, and societal order. Lawyers, judges, and paralegals interpret laws, resolve disputes, and protect individual rights. Strong analytical skills, critical thinking, and ethical judgment are essential in legal work. Legal professionals navigate complex regulations, contracts, and litigation processes. They also advise clients, mediate conflicts, and contribute to policy development. Constant learning and research are part of maintaining expertise in a changing legal landscape. Collaboration with colleagues, clients, and government bodies is common. Ultimately, law ensures stability, accountability, and protection within society.",
    coding:
      "var result = 0; function addNumbers(a, b) { return a + b; } var total = addNumbers(5, 10); console.log(total); if (total > 10) { console.log('Greater'); } else { console.log('Smaller'); } var items = ['apple', 'banana', 'cherry']; items.forEach(function(item) { console.log(item); });",
  };

  let ta = {};

  function initTA(cfg) {
    document.getElementById("bc-label").textContent = "Typing Assessment";
    const key =
      cfg.level === "professional" || cfg.level === "story"
        ? cfg.subtopic
        : cfg.level;
    console.log("KEY:", key, "PASS keys:", Object.keys(PASS));
    const title =
      (cfg.level === "professional" ? cfg.subtopic : cfg.level).replace(
        /^\w/,
        (c) => c.toUpperCase(),
      ) + " Typing Test";
    const levelKey = key || cfg.level;
    const poolKey = levelKey + "_passages";
    let passageText;
    if (PASS[poolKey]) {
      const pool = PASS[poolKey];
      const lastKey = "lp_" + levelKey;
      const last = parseInt(sessionStorage.getItem(lastKey) ?? "-1");
      const available = pool.map((_, i) => i).filter((i) => i !== last);
      const pick = available[Math.floor(Math.random() * available.length)];
      sessionStorage.setItem(lastKey, String(pick));
      passageText = pool[pick];
    } else {
      passageText = PASS[key] || PASS[cfg.level] || PASS.medium;
    }
    const words = passageText.split(" ");
    ta = {
      words,
      idx: 0,
      typed: [],
      timeLeft: cfg.time,
      total: cfg.time,
      interval: null,
      started: false,
      typos: 0,
      inputLocked: false,
      _lastVal: "",
      mode: "normal",
    };
    document.getElementById("test-container").innerHTML = `
<div class="ts-hdr">
<div class="ts-hdr-left">

</div>
<div class="ts-hdr-right">
<div id="ta-mode-bar" style="display:flex;align-items:center;gap:4px;border:1px solid #1bc6ee;border-radius:20px;padding:3px 6px;">
  <span style="font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:#7baabf;margin-right:4px;">MODE</span>
  <button id="mode-btn-normal" onclick="setTAMode('normal')" style="padding:4px 14px;border-radius:16px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;transition:all .2s;background:#f59e0b;color:#000;">Normal</button>
  <button id="mode-btn-pro" onclick="setTAMode('pro')" style="padding:4px 14px;border-radius:16px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;transition:all .2s;background:transparent;color:#7baabf;">Pro</button>
  <button id="mode-btn-phone" onclick="setTAMode('phone')" style="padding:4px 14px;border-radius:16px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;transition:all .2s;background:transparent;color:#7baabf;">Phone</button>
</div>
<button class="ts-skip-btn" onclick="finishTA()">&#9197; Skip</button>
<div class="ts-timer">
<div class="ts-timer-num" id="ta-tnum">${cfg.time < 30 ? cfg.time : fmt(cfg.time)}</div>
<div class="ts-timer-lbl">seconds left</div>
<div class="ts-timer-bar"><div class="ts-timer-fill" id="ta-tbar"></div></div>
</div>
</div>
</div>
<div class="ts-passage-wrap" id="ta-passage-wrap">
<div id="ta-passage"></div>
</div>
<input id="ta-input"
  style="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;"
  onkeydown="taKey(event)" oninput="taLiveInput()"
  autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
<div class="ts-input-hint"></div>
<div class="ts-results" id="ta-results">
<div class="ts-res-title">Typing Results</div>
<div class="ts-res-grid">
<div class="ts-res-stat"><div class="ts-res-val" id="ta-r-wpm">-</div><div class="ts-res-lbl">WPM</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="ta-r-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="ta-r-typos">-</div><div class="ts-res-lbl">Typos</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="ta-r-correct">-</div><div class="ts-res-lbl">Correct Words</div></div>
</div>
<div class="ts-res-divider"></div>
<div class="ts-res-actions">
<button class="ts-btn-back" onclick="goBack()">&#8592; Back to Portal</button>

</div>
</div>`;

    const inp = document.getElementById("ta-input");
    inp.focus();
    document.addEventListener("click", () => inp.focus());
    document.addEventListener("keydown", () => inp.focus());
    renderTAPassage("");
  }

  function taForceEnd() {
    const inp = document.getElementById("ta-input");
    setTimeout(
      () => inp.setSelectionRange(inp.value.length, inp.value.length),
      0,
    );
  }

  function renderTAPassage(cur) {
    const el = document.getElementById("ta-passage");
    if (!el) return;
    const mode = ta.mode || "normal";
    if (mode === "phone") {
      renderTAPhone(el, cur);
      return;
    }
    if (mode === "pro") {
      renderTAPro(el, cur);
      return;
    }

    const wordsPerLine = 8;
    const visibleLines = 3;
    const currentLine = Math.floor(ta.idx / wordsPerLine);
    const prevLine = el.dataset.line ? parseInt(el.dataset.line) : 0;
    const lineChanged = currentLine > prevLine;

    // ── build HTML for the visible window ──────────────────────────────────────
    function buildHTML() {
      const windowStart = currentLine; // always start from current line
      let html = "";

      for (let ln = windowStart; ln < windowStart + visibleLines; ln++) {
        const lineStart = ln * wordsPerLine;
        const lineWords = ta.words.slice(lineStart, lineStart + wordsPerLine);
        if (lineWords.length === 0) break;
        const isActiveLine = ln === currentLine;

        // ── reference text row ────────────────────────────────────────────────
        html += `<div style="
        font-family:'Spectral',monospace;
        font-size:1.6rem;
        line-height:2;
        color: #ffffff;
        margin-bottom:4px;
       opacity:${isActiveLine ? "1" : "0.6"};
        filter:none;
        transition:opacity 0.3s,filter 0.3s;
        pointer-events:${isActiveLine ? "auto" : "none"};
      ">`;

        lineWords.forEach((word, wi) => {
          const gi = lineStart + wi;
          if (gi < ta.idx) {
            const ok = ta.typed[gi] === word;
            html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(word)}</span> `;
          } else if (gi === ta.idx) {
            html += "<span>";
            const ic = cur.split("");
            word.split("").forEach((ch, ci) => {
              let col = "var(--text2)",
                ul = "border-bottom:2px solid var(--accent);";
              if (ci < ic.length) {
                col = ic[ci] === ch ? "var(--green)" : "var(--red)";
                ul = "";
              }
              const isCursor = ci === ic.length;
              html += `<span style="color:${col};${ul}${isCursor ? "border-bottom:2px solid var(--accent);" : ""}">${escHtml(ch)}</span>`;
            });
            if (ic.length > word.length)
              html += `<span style="color:var(--red);">${escHtml(ic.slice(word.length).join(""))}</span>`;
            html += "</span> ";
          } else {
            html += `<span style="color: #2e8b8b">${escHtml(word)}</span> `;
          }
        });

        html += `</div>`;

        // ── typing input row ──────────────────────────────────────────────────
        html += `<div style="
        border-bottom:2px solid ${isActiveLine ? "var(--accent)" : "var(--border)"};
        min-height:2rem;
        font-family:'Spectral',monospace;
        font-size:1.6rem;
        line-height:2;
        padding-bottom:4px;
        margin-bottom:16px;
        opacity:${isActiveLine ? "1" : "0.6"};
        filter:none;
        transition:opacity 0.3s,filter 0.3s;
        pointer-events:${isActiveLine ? "auto" : "none"};
      ">`;

        if (ln === currentLine) {
          const typedOnLine = ta.typed.slice(lineStart, ta.idx);
          typedOnLine.forEach((w, wi) => {
            const ok = w === lineWords[wi];
            html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(w)}</span> `;
          });
          html += `<span style="color:var(--text);">${escHtml(cur)}</span>`;
          html += `<span style="border-left:2px solid var(--accent);">&nbsp;</span>`;
        } else if (ln < currentLine) {
          const typedForLine = ta.typed.slice(
            lineStart,
            lineStart + wordsPerLine,
          );
          typedForLine.forEach((w, wi) => {
            const ok = w === lineWords[wi];
            html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(w)}</span> `;
          });
        }

        html += `</div>`;
      }

      // ── progress dots ────────────────────────────────────────────────────────
      const totalLines = Math.ceil(ta.words.length / wordsPerLine);
      html += `<div style="display:flex;gap:6px;margin-top:8px;justify-content:center;">`;
      for (let i = 0; i < totalLines; i++) {
        html += `<div style="
        width:6px;height:6px;border-radius:50%;
        background:${i === currentLine ? "var(--accent)" : i < currentLine ? "var(--green)" : "var(--border)"};
        transition:background 0.3s;
      "></div>`;
      }
      html += `</div>`;

      return html;
    }

    if (lineChanged) {
      el.innerHTML = buildHTML();
      el.style.transition = "none";
      el.style.transform = "translateY(40px)";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transition = "transform 0.5s ease";
          el.style.transform = "translateY(0)";
        });
      });
    } else {
      el.style.transition = "none";
      el.style.transform = "translateY(0)";
      el.innerHTML = buildHTML();
    }
    el.dataset.line = currentLine;
  }
  function setTAMode(mode) {
    ta.mode = mode;
    ["normal","pro","phone"].forEach(m => {
      const btn = document.getElementById("mode-btn-" + m);
      if (!btn) return;
      btn.style.background = m === mode ? "#f59e0b" : "transparent";
      btn.style.color = m === mode ? "#000" : "#7baabf";
    });
    const inp = document.getElementById("ta-input");
    const val = inp ? inp.value : "";
    const cur = val.endsWith(" ") ? "" : val.split(" ").pop() || "";
    renderTAPassage(cur);
    if (inp) inp.focus();
  }

  function renderTAPhone(el, cur) {
    let html = `<div style="font-family:'Spectral',monospace;font-size:clamp(1.6rem,3.5vw,2.8rem);line-height:2;letter-spacing:0.3px;word-spacing:4px;">`;
    ta.words.forEach((word, gi) => {
      if (gi < ta.idx) {
        const ok = ta.typed[gi] === word;
        html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(word)}</span> `;
      } else if (gi === ta.idx) {
        html += "<span>";
        const ic = cur.split("");
        word.split("").forEach((ch, ci) => {
          let col = "var(--text2)", ul = "border-bottom:2px solid var(--accent);";
          if (ci < ic.length) { col = ic[ci] === ch ? "var(--green)" : "var(--red)"; ul = ""; }
          const isCursor = ci === ic.length;
          html += `<span style="color:${col};${ul}${isCursor ? "border-bottom:2px solid var(--accent);" : ""}">${escHtml(ch)}</span>`;
        });
        if (cur.length > word.length)
          html += `<span style="color:var(--red);">${escHtml(cur.slice(word.length))}</span>`;
        html += "</span> ";
      } else {
        html += `<span style="color:#2e8b8b;">${escHtml(word)}</span> `;
      }
    });
    html += `</div>`;
    el.innerHTML = html;
  }

  function renderTAPro(el, cur) {
    const WORDS_PER_ROW = 12;
    const currentRow = Math.floor(ta.idx / WORDS_PER_ROW);
    const VISIBLE_ROWS = 4;
    let html = "";
    for (let row = currentRow; row < currentRow + VISIBLE_ROWS; row++) {
      const rowStart = row * WORDS_PER_ROW;
      const rowWords = ta.words.slice(rowStart, rowStart + WORDS_PER_ROW);
      if (!rowWords.length) break;
      const isActive = row === currentRow;
      html += `<div style="font-family:'Spectral',monospace;font-size:clamp(1rem,1.4vw,1.5rem);line-height:2;opacity:${isActive ? "1" : "0.45"};transition:opacity 0.3s;margin-bottom:2px;">`;
      rowWords.forEach((word, wi) => {
        const gi = rowStart + wi;
        if (gi < ta.idx) {
          const ok = ta.typed[gi] === word;
          html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(word)}</span> `;
        } else if (gi === ta.idx) {
          html += "<span>";
          const ic = cur.split("");
          word.split("").forEach((ch, ci) => {
            let col = "var(--text2)", ul = "border-bottom:1.5px solid var(--accent);";
            if (ci < ic.length) { col = ic[ci] === ch ? "var(--green)" : "var(--red)"; ul = ""; }
            const isCursor = ci === ic.length;
            html += `<span style="color:${col};${ul}${isCursor ? "border-bottom:1.5px solid var(--accent);" : ""}">${escHtml(ch)}</span>`;
          });
          if (cur.length > word.length)
            html += `<span style="color:var(--red);">${escHtml(cur.slice(word.length))}</span>`;
          html += "</span> ";
        } else {
          html += `<span style="color:#2e8b8b;">${escHtml(word)}</span> `;
        }
      });
      html += "</div>";
      if (isActive) {
        html += `<div style="border-bottom:2px solid var(--accent);min-height:1.5rem;font-family:'Spectral',monospace;font-size:clamp(1rem,1.4vw,1.5rem);line-height:2;padding-bottom:2px;margin-bottom:14px;color:var(--text);">`;
        ta.typed.slice(rowStart, ta.idx).forEach((w, wi) => {
          const ok = w === rowWords[wi];
          html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(w)}</span> `;
        });
        html += `<span>${escHtml(cur)}</span><span style="border-left:2px solid var(--accent);">&nbsp;</span></div>`;
      }
    }
    el.innerHTML = html;
  }

  function taLiveInput() {
    if (ta.inputLocked) return;
    if (!ta.started) {
      ta.started = true;
      ta.interval = setInterval(taTick, 1000);
    }
    const inp = document.getElementById("ta-input");
    const val = inp.value;
    ta._lastVal = val;

    const parts = val.split(" ");
    const spaceCount = val.endsWith(" ") ? parts.length - 1 : parts.length - 1;

    if (spaceCount < ta.idx) {
      const diff = ta.idx - spaceCount;
      ta.idx -= diff;
      ta.typed.splice(ta.idx, diff);
    }

    const curWord = val.endsWith(" ") ? "" : parts[parts.length - 1] || "";
    renderTAPassage(curWord);
  }

  function renderInputMirror() {
    const inp = document.getElementById("ta-input");
    const mirror = document.getElementById("ta-mirror");
    if (!mirror || !inp) return;

    const parts = inp.value.split(" ");
    let html = "";

    parts.forEach((part, i) => {
      const isLastWord = i === parts.length - 1;
      const targetWord = ta.words[i] || "";

      if (isLastWord) {
        let charHtml = "";
        part.split("").forEach((ch, ci) => {
          const correct = ci < targetWord.length && ch === targetWord[ci];
          charHtml += `<span style="color:${correct ? "var(--green)" : "var(--red)"};">${escHtml(ch)}</span>`;
        });
        charHtml += `<span style="border-left:2px solid var(--text);animation:blink 1s step-end infinite;">&nbsp;</span>`;
        html += charHtml;
      } else {
        const ok = part === ta.words[i];
        html += `<span style="color:${ok ? "var(--green)" : "var(--red)"};">${escHtml(part)}</span>`;
        if (i < parts.length - 1) html += " ";
      }
    });

    mirror.innerHTML = html;

    // keep fixed height, scroll to bottom
    inp.style.height = "160px";
    mirror.style.height = "160px";
    inp.scrollTop = inp.scrollHeight;
    mirror.scrollTop = mirror.scrollHeight;
  }
  function taKey(e) {
    if (ta.inputLocked) return;
    const inp = document.getElementById("ta-input");

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      const parts = inp.value.split(" ");
      const val = parts[parts.length - 1].trim();
      if (!val) return;
      if (!ta.started) {
        ta.started = true;
        ta.interval = setInterval(taTick, 1000);
      }
      if (val !== ta.words[ta.idx]) ta.typos++;
      ta.typed.push(val);
      ta.idx++;
      inp.value = inp.value.trimEnd() + " ";
      ta._lastVal = inp.value;
      inp.style.borderColor = "var(--border)";
      renderInputMirror();
      renderTAPassage("");
      if (ta.idx >= ta.words.length) finishTA();
      return;
    }

    if (e.key === "Backspace") return;
    if (e.key === "Delete") {
      e.preventDefault();
      return;
    }
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
      ].includes(e.key)
    ) {
      e.preventDefault();
      return;
    }
    if (
      (e.ctrlKey || e.metaKey) &&
      ["a", "z", "x", "c", "A", "Z", "X", "C"].includes(e.key)
    ) {
      e.preventDefault();
      return;
    }
  }

  function taTick() {
    ta.timeLeft--;
    const el = document.getElementById("ta-tnum");
    el.textContent = ta.timeLeft < 60 ? ta.timeLeft : fmt(ta.timeLeft);
    el.style.color =
      ta.timeLeft <= 10
        ? "var(--red)"
        : ta.timeLeft <= 30
          ? "var(--yellow)"
          : "var(--accent)";
    document.getElementById("ta-tbar").style.width =
      (ta.timeLeft / ta.total) * 100 + "%";
    if (ta.timeLeft <= 0) finishTA();
  }

  function finishTA() {
    clearInterval(ta.interval);
    ta.inputLocked = true;
    const inp = document.getElementById("ta-input");
    if (inp) inp.disabled = true;
    const cor = ta.typed.filter((w, i) => w === ta.words[i]).length;
    const elapsed = ta.total - ta.timeLeft;
    const wpm = Math.round(cor / Math.max(elapsed / 60, 0.016));
    const total = ta.typed.length;
    const acc = total > 0 ? Math.round((cor / total) * 100) : 0;
    document.getElementById("ta-r-wpm").textContent = wpm;
    document.getElementById("ta-r-wpm").style.color = "var(--green)";
    document.getElementById("ta-r-acc").textContent = acc + "%";
    document.getElementById("ta-r-acc").style.color = "var(--green)";
    document.getElementById("ta-r-typos").textContent = ta.typos;
    document.getElementById("ta-r-typos").style.color = "var(--red)";
    document.getElementById("ta-r-correct").textContent = cor;
    document.getElementById("ta-r-correct").style.color = "var(--green)";
    const passWrap = document.getElementById("ta-passage-wrap");
    const inputHint = document.querySelector(".ts-input-hint");
    const hdr = document.querySelector(".ts-hdr");
    const results = document.getElementById("ta-results");
    if (passWrap) passWrap.style.display = "none";
    if (inputHint) inputHint.style.display = "none";
    if (hdr) hdr.style.display = "none";
    if (results) results.style.display = "block";
    sendToSheets({ assessmentType: "typing", wpm: wpm, accuracy: acc });
  }

  // ── WORD TYPING TABLE ──

  const WB = {
   easy: [
  "Surprise",
  "Jealousy",
  "Optimism",
  "Euphoria",
  "Fearless",
  "Faithful",
  "Sympathy",
  "Resented",
  "Yearning",
  "Sorrowed",
  "Desiring",
  "Longings",
  "Miseries",
  "Passions",
  "Feelings",
  "Mourning",
  "Despairs",
  "Hopefull",
  "Cheerful",
  "Laughter",
  "Meltdown",
  "Grieving",
  "Restless",
  "Uneasily",
  "Devotion",
  "Blissful",
  "Humility",
  "Trustful",
  "Gladness",
  "Forgiven"
],
 medium: [
  "Azerbaijan",
  "Bangladesh",
  "Kazakhstan",
  "Kyrgyzstan",
  "Luxembourg",
  "Mauritania",
  "Mozambique",
  "Netherlands",
  "Switzerland",
  "Uzbekistan",
  "Afghanistan",
  "Madagascar",
  "Costa Rica",
  "El Salvador",
  "Guatemala",
  "New Zealand",
  "Saudi Arabia",
  "South Korea",
  "North Korea",
  "Sierra Leone",
  "South Sudan",
  "Burkina Faso",
  "CzechiaRep",
  "Dominicaaa",
  "Ethiopiaaa",
  "Indonesiaa",
  "Nicaraguaa",
  "Philippines",
  "Turkmenist",
  "Venezuelaa"
],
  hard: [
  "Acquiescence",
  "Anesthesiology",
  "Autoimmunization",
  "Bioelectromagnetism",
  "Chronobiological",
  "Counterintuitive",
  "Cryptozoological",
  "Dermatoglyphics",
  "Electrodynamics",
  "Electrocardiograph",
  "Electroencephalography",
  "Encyclopaedically",
  "Excommunication",
  "Extraterrestrial",
  "Hyperventilation",
  "Immunohistochemistry",
  "Institutionalization",
  "Intercontinental",
  "Interdisciplinary",
  "Magnetohydrodynamics",
  "Microspectrophotometry",
  "Misinterpretation",
  "Neurophysiological",
  "Otorhinolaryngology",
  "Overintellectualization",
  "Paleoclimatology",
  "Pharmacokinetics",
  "Photoautotrophic",
  "Psychopharmacology",
  "Radioimmunoelectrophoresis",
  "Spectrophotometer",
  "Thermoelectricity",
  "Thermodynamically",
  "Transubstantiation",
  "Ultracentrifugation",
  "Unconstitutionality",
  "Xenotransplantation",
  "Astrobiological",
  "Biostatistically",
  "Cardiomyopathy",
  "Counterrevolutionaries",
  "Electrophotography",
  "Electrophysiology",
  "Electrotherapeutics",
  "Gastroenterology",
  "Heteroscedasticity",
  "Hypercholesterolemia",
  "Immunocytochemistry",
  "Microarchitecture",
  "Neurodegenerative",
  "Pseudoscientifically",
  "Thermoregulation",
  "Ultramicroscopic",
  "Ventrolaterally",
  "Electrochemotherapy"
]
  };
  let wt = {};

  function initWT(cfg) {
    document.getElementById("bc-label").textContent = "Word Typing Test";
    const words = shuffle([...WB[cfg.level]]).slice(0, 20);
    wt = {
      words,
      answered: {},
      correct: 0,
      wrong: 0,
      timeLeft: cfg.time,
      total: cfg.time,
      interval: null,
    };

    document.getElementById("test-container").innerHTML = `
<div class="ts-hdr">
<div class="ts-hdr-left">
<div class="ts-test-label"></div>
</div>
<div class="ts-hdr-right">
<button class="ts-skip-btn" onclick="finishWT()">&#9197; Skip</button>
<div class="ts-timer">
<div class="ts-timer-num" id="wt-tnum" style="color:var(--accent);">${cfg.time < 60 ? cfg.time : fmt(cfg.time)}</div>
<div class="ts-timer-lbl">seconds left</div>
<div class="ts-timer-bar"><div class="ts-timer-fill" id="wt-tbar"></div></div>
</div>
</div>
</div>
<div class="ts-stats-bar" style="display:none;">
<div class="ts-stat"><div class="ts-stat-val" id="wt-wpm">0</div><div class="ts-stat-lbl">WPM</div></div>
<div class="ts-stat"><div class="ts-stat-val" id="wt-acc">100%</div><div class="ts-stat-lbl">Accuracy</div></div>
<div class="ts-stat"><div class="ts-stat-val" id="wt-correct">0</div><div class="ts-stat-lbl">Correct</div></div>
<div class="ts-stat"><div class="ts-stat-val" id="wt-total">${words.length}</div><div class="ts-stat-lbl">Total Words</div></div>
</div>
<div class="ts-tbl-wrap" id="wt-table-wrap" style="max-width:700px;margin:0 auto;border:none;background:transparent;">
<table class="ts-tbl" style="width:100%;table-layout:fixed;border:none;background:transparent;">
<thead style="display:none;"></thead>
<tbody id="wt-tbody"></tbody>
</table>
</div>
<div class="ts-results" id="wt-results">
<div class="ts-res-title">Word Typing Results</div>
<div class="ts-res-grid">
<div class="ts-res-stat"><div class="ts-res-val" id="wtr-wpm">-</div><div class="ts-res-lbl">WPM</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="wtr-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="wtr-correct">-</div><div class="ts-res-lbl">Correct</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="wtr-wrong">-</div><div class="ts-res-lbl">Wrong / Skipped</div></div>
</div>
<div class="ts-res-divider"></div>
<div class="ts-res-actions">
<button class="ts-btn-back" onclick="goBack()">&#8592; Back to Portal</button>

</div>
</div>`;

    buildWTTable(words);
    wt.interval = setInterval(wtTick, 1000);
    setTimeout(() => {
      const f = document.querySelector("#wt-tbody .ti");
      if (f) f.focus();
    }, 80);
  }

  function buildWTTable(words) {
    const tb = document.getElementById("wt-tbody");
    tb.innerHTML = "";
    words.forEach((w, i) => {
      const isFirst = i === 0;
      const tr = document.createElement("tr");
      tr.id = "wtr-" + i;
      tr.innerHTML = `<td style="padding:16px 28px;border:none;">
<div id="wtcard-${i}" style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;border:1px solid ${isFirst ? "var(--accent)" : "var(--border)"};border-radius:16px;padding:24px 28px;transition:all 0.2s;box-sizing:border-box;overflow:hidden;opacity:${isFirst ? "1" : "0.3"};filter:${isFirst ? "none" : "blur(1px)"};pointer-events:${isFirst ? "auto" : "none"};">
  <div style="display:flex;align-items:center;gap:12px;">
    <span class="tw" style="white-space:normal;font-size:1.6rem;letter-spacing:0.5px;text-align:center;word-break:break-word;">${w}</span>
    <span id="wts-${i}" style="font-size:1.4rem;min-width:24px;text-align:center;"></span>
  </div>
  <input class="ti" id="wti-${i}" placeholder="type here..." onkeydown="wtKey(event,${i})" onpaste="event.preventDefault()" oncontextmenu="event.preventDefault()" ondrop="event.preventDefault()" style="width:auto;min-width:320px;max-width:500px;box-sizing:border-box;font-size:1.4rem;padding:8px 0;text-align:center;border-bottom:2px solid var(--border);">
</div>
</td>`;
      tb.appendChild(tr);
    });
  }
  function wtKey(e, i) {
    if (e.key === "Backspace") return;
    if (e.key === "Delete") {
      e.preventDefault();
      return;
    }
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
      ].includes(e.key)
    ) {
      e.preventDefault();
      return;
    }
    if (
      (e.ctrlKey || e.metaKey) &&
      ["a", "z", "x", "c", "v", "A", "Z", "X", "C", "V"].includes(e.key)
    ) {
      e.preventDefault();
      return;
    }
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      wtSubmit(i);
      const next = document.getElementById("wti-" + (i + 1));
      if (next) next.focus();
    }
  }

  function wtSubmit(i) {
    if (wt.answered[i] !== undefined) return;
    const inp = document.getElementById("wti-" + i);
    const v = inp.value.trim();
    if (!v) return;
    const ok = v === wt.words[i];
    wt.answered[i] = ok;
    inp.disabled = true;
    inp.classList.add(ok ? "ok" : "err");
    document.getElementById("wts-" + i).innerHTML = ok
      ? '<span class="st-ok">&#10003;</span>'
      : '<span class="st-err">&#10007;</span>';
    if (ok) wt.correct++;
    else wt.wrong++;
    updateWTLive();

    // animate the answered row out
    const row = inp.closest("tr");
    if (row) {
      row.style.transition = "all 0.4s ease";
      row.style.opacity = "0";
      row.style.transform = "translateY(-30px)";
      row.style.maxHeight = row.offsetHeight + "px";
      setTimeout(() => {
        row.style.maxHeight = "0";
        row.style.padding = "0";
        row.style.overflow = "hidden";
      }, 350);
      setTimeout(() => {
        row.style.display = "none";
        const nextCard = document.getElementById("wtcard-" + (i + 1));
        if (nextCard) {
          nextCard.style.opacity = "1";
          nextCard.style.filter = "none";
          nextCard.style.pointerEvents = "auto";
          nextCard.style.borderColor = "var(--accent)";
        }
        const next = document.getElementById("wti-" + (i + 1));
        if (next && !next.disabled) next.focus();
      }, 250);
    }

    if (Object.keys(wt.answered).length >= wt.words.length) {
      setTimeout(finishWT, 300);
    }
  }

  function updateWTLive() {
    const elapsed = wt.total - wt.timeLeft;
    const wpm =
      elapsed > 0 ? Math.round(wt.correct / Math.max(elapsed / 60, 0.001)) : 0;
    const tot = wt.correct + wt.wrong;
    const acc = tot > 0 ? Math.round((wt.correct / tot) * 100) : 100;
    document.getElementById("wt-wpm").textContent = wpm;
    document.getElementById("wt-acc").textContent = acc + "%";
    document.getElementById("wt-correct").textContent = wt.correct;
  }

  function wtTick() {
    wt.timeLeft--;
    const el = document.getElementById("wt-tnum");
    el.textContent = wt.timeLeft < 60 ? wt.timeLeft : fmt(wt.timeLeft);
    el.style.color =
      wt.timeLeft <= 10
        ? "var(--red)"
        : wt.timeLeft <= 20
          ? "var(--yellow)"
          : "var(--accent)";
    document.getElementById("wt-tbar").style.width =
      (wt.timeLeft / wt.total) * 100 + "%";
    if (wt.timeLeft <= 0) finishWT();
  }

  function finishWT() {
    clearInterval(wt.interval);
    const elapsed = wt.total - wt.timeLeft;
    const wpm = Math.round(wt.correct / Math.max(elapsed / 60, 0.016));
    const tot = wt.correct + wt.wrong;
    const acc = tot > 0 ? Math.round((wt.correct / tot) * 100) : 100;
    document.getElementById("wtr-wpm").textContent = wpm;
    document.getElementById("wtr-wpm").style.color = "var(--green)";
    document.getElementById("wtr-acc").textContent = acc + "%";
    document.getElementById("wtr-acc").style.color = "var(--green)";
    document.getElementById("wtr-correct").textContent = wt.correct;
    document.getElementById("wtr-correct").style.color = "var(--green)";
    document.getElementById("wtr-wrong").textContent = wt.wrong;
    document.getElementById("wtr-wrong").style.color = "var(--red)";
    document.getElementById("wt-table-wrap").style.display = "none";
    document.querySelector(".ts-stats-bar").style.display = "none";
    document.querySelector(".ts-hdr").style.display = "none";
    document.getElementById("wt-results").style.display = "block";
    sendToSheets({
      assessmentType: "word-typing",
      wpm,
      accuracy: acc,
      correct: wt.correct,
      wrong: wt.wrong,
    });
  }

  // ── KNOWLEDGE TEST ──

  const KS = {
    sva1: {
      questions: [
        {
          q: "The box of old letters __ under the bed.",
          o: ["remain", "remains", "were", "have"],
          a: 1,
        },
        {
          q: "Several of the students __ already left.",
          o: ["has", "is", "have", "was"],
          a: 2,
        },
        {
          q: "Neither the manager nor the employees __ willing to compromise.",
          o: ["is", "was", "are", "has"],
          a: 2,
        },
        {
          q: "The quality of the products __ improved over time.",
          o: ["have", "were", "has", "are"],
          a: 2,
        },
        {
          q: "A number of issues __ raised during the discussion.",
          o: ["was", "has", "were", "is"],
          a: 2,
        },
        {
          q: "The number of complaints __ decreasing steadily.",
          o: ["are", "have", "is", "were"],
          a: 2,
        },
        {
          q: "Each of the participants __ given a certificate.",
          o: ["were", "have", "was", "are"],
          a: 2,
        },
        {
          q: "The team, along with their coach, __ practicing daily.",
          o: ["are", "were", "is", "have"],
          a: 2,
        },
        {
          q: "Either the keys or the wallet __ on the table.",
          o: ["is", "are", "were", "have"],
          a: 0,
        },
        {
          q: "There __ many reasons to reconsider the decision.",
          o: ["is", "was", "are", "has"],
          a: 2,
        },
        {
          q: "A pair of glasses __ on the desk.",
          o: ["are", "were", "is", "have"],
          a: 2,
        },
        {
          q: "The results of the experiment __ published last week.",
          o: ["was", "has", "were", "is"],
          a: 2,
        },
        {
          q: "Everyone in the room __ their own opinion.",
          o: ["have", "has", "are", "were"],
          a: 1,
        },
        {
          q: "Many a worker __ faced this challenge before.",
          o: ["have", "are", "has", "were"],
          a: 2,
        },
        {
          q: "The books on the shelf __ covered in dust.",
          o: ["is", "was", "are", "has"],
          a: 2,
        },
      ],
    },
    comp1: {
      questions: [
        {
          q: "The bouquet of roses on the windowsill __ fresh this morning.",
          o: ["smell", "smells", "smelled", "smelling"],
          a: 1,
        },
        {
          q: "Despite his fear, he walked __ the dark alley with determination.",
          o: ["into", "onto", "in", "at"],
          a: 0,
        },
        {
          q: "Neither the manager nor the assistants __ willing to compromise on the proposal.",
          o: ["is", "are", "was", "have"],
          a: 1,
        },
        {
          q: "The thunder roared like a lion, and lightning __ across the sky.",
          o: ["dance", "danced", "dances", "dancing"],
          a: 1,
        },
        {
          q: "She enjoys reading novels, __ watching documentaries on history.",
          o: ["but", "and", "so", "although"],
          a: 1,
        },
        {
          q: "Each of the paintings in the gallery __ carefully examined by the visitors.",
          o: ["is", "are", "was", "have"],
          a: 0,
        },
        {
          q: "If he __ earlier, he would not have missed the train.",
          o: ["leaves", "left", "had left", "leave"],
          a: 2,
        },
        {
          q: "The river near the village __ peaceful in the mornings.",
          o: ["is", "are", "were", "have"],
          a: 0,
        },
        {
          q: "The little boy ran __ the park, laughing with delight.",
          o: ["at", "into", "onto", "through"],
          a: 3,
        },
        {
          q: "Her words were as sharp as a knife, cutting __ the tension in the room.",
          o: ["through", "over", "in", "on"],
          a: 0,
        },
        {
          q: "Either the notebooks or the pen __ missing from the desk.",
          o: ["is", "are", "were", "have"],
          a: 0,
        },
        {
          q: "The students completed the project quickly, __ they had underestimated its difficulty.",
          o: ["because", "although", "but", "so"],
          a: 1,
        },
        {
          q: "The choir, along with the conductor, __ singing beautifully during the recital.",
          o: ["are", "is", "were", "have"],
          a: 1,
        },
        {
          q: "She was over the moon when she received the letter, which __ unexpected but delightful.",
          o: ["is", "was", "were", "has"],
          a: 1,
        },
        {
          q: "The moonlight danced on the water, making the lake appear as __ as a silver mirror.",
          o: ["bright", "brighter", "brightness", "brightly"],
          a: 3,
        },
      ],
    },
    gram1: {
      questions: [
        {
          q: "The team of engineers __ finalising the design for the new bridge.",
          o: ["is", "are", "were", "have"],
          a: 0,
        },
        {
          q: "Neither the students nor the teacher __ aware of the schedule change.",
          o: ["is", "are", "was", "have"],
          a: 1,
        },
        {
          q: "She enjoys both reading novels __ watching documentaries.",
          o: ["and", "but", "so", "although"],
          a: 0,
        },
        {
          q: "The books on the shelf __ covered in dust after the long vacation.",
          o: ["is", "are", "was", "has"],
          a: 1,
        },
        {
          q: "He walked carefully __ the slippery floor to avoid falling.",
          o: ["in", "across", "onto", "at"],
          a: 1,
        },
        {
          q: "If she __ harder, she would have passed the exam with distinction.",
          o: ["studies", "had studied", "studied", "study"],
          a: 1,
        },
        {
          q: "The new policies, along with the manager, __ being discussed in today's meeting.",
          o: ["is", "are", "were", "have"],
          a: 0,
        },
        {
          q: "The sun and the moon __ symbols often used in literature to represent opposites.",
          o: ["is", "are", "was", "has"],
          a: 1,
        },
        {
          q: "He ran through the park, __ his dog closely behind him.",
          o: ["having", "with", "in", "on"],
          a: 1,
        },
        {
          q: "The teacher said that all the students __ submitted their assignments on time.",
          o: ["has", "have", "is", "was"],
          a: 1,
        },
        {
          q: "The river reflected the moonlight, making it appear __ than usual.",
          o: ["bright", "brighter", "brightly", "brightness"],
          a: 1,
        },
        {
          q: '"Break the ice" in this conversation means __.',
          o: [
            "to shatter something",
            "to start a friendly conversation",
            "to be rude",
            "to stop a meeting",
          ],
          a: 1,
        },
        {
          q: "Either the car keys or the wallet __ missing from the table.",
          o: ["is", "are", "was", "have"],
          a: 0,
        },
        {
          q: "The results of the study __ published last month in a renowned journal.",
          o: ["was", "is", "were", "has"],
          a: 2,
        },
        {
          q: "She looked at the painting, __ struck by its vivid colors.",
          o: ["being", "and", "was", "which"],
          a: 3,
        },
        // {
        //   q: 'The phrase "spill the beans" means __.',
        //   o: [
        //     "to make a mess",
        //     "to reveal a secret",
        //     "to cook food",
        //     "to get confused",
        //   ],
        //   a: 1,
        // },
        // {
        //   q: "Many a child __ fascinated by the magician's tricks.",
        //   o: ["is", "was", "are", "were"],
        //   a: 1,
        // },
        // {
        //   q: "The manager requested that the report __ completed by tomorrow.",
        //   o: ["is", "be", "are", "was"],
        //   a: 1,
        // },
        // {
        //   q: "The cat jumped __ the roof and then disappeared from sight.",
        //   o: ["into", "in", "onto", "on"],
        //   a: 2,
        // },
        // {
        //   q: "His explanation was clear and concise, __ everyone understood the instructions immediately.",
        //   o: ["so", "but", "although", "for"],
        //   a: 0,
        // },
      ],
    },
    sva2: {
      questions: [
        {
          q: "The stack of old newspapers in the corner of the attic __ damp from the morning humidity.",
          o: ["are", "is", "were", "have"],
          a: 1,
        },
        {
          q: "Several of the students in the science club __ already completed their experiments before the deadline.",
          o: ["has", "have", "is", "was"],
          a: 1,
        },
        {
          q: "Neither the chef nor the waiters __ aware of the sudden change in the menu.",
          o: ["is", "are", "was", "have"],
          a: 1,
        },
        {
          q: "The variety of exotic fruits at the market __ attracting more customers every week.",
          o: ["are", "is", "were", "have"],
          a: 1,
        },
        {
          q: "A number of birds __ nesting in the old tree behind the library.",
          o: ["is", "has", "were", "are"],
          a: 3,
        },
        {
          q: "The number of complaints from residents __ increased since the new construction began.",
          o: ["are", "is", "have", "were"],
          a: 1,
        },
        {
          q: "Each of the paintings in the gallery __ carefully inspected by the curator before the exhibition.",
          o: ["have", "was", "is", "are"],
          a: 2,
        },
        {
          q: "The committee members, along with their advisor, __ discussing the proposal for the upcoming event.",
          o: ["are", "is", "were", "have"],
          a: 1,
        },
        {
          q: "Either the notebook or the pen __ missing from the study desk this morning.",
          o: ["are", "were", "is", "have"],
          a: 2,
        },
        {
          q: "There __ several obstacles preventing the team from completing the project on time.",
          o: ["is", "are", "was", "has"],
          a: 1,
        },
        {
          q: "A pair of shoes __ left outside the entrance overnight.",
          o: ["were", "is", "are", "have"],
          a: 1,
        },
        {
          q: "The results of the survey __ surprising many of the researchers who expected different trends.",
          o: ["is", "was", "were", "has"],
          a: 2,
        },
        {
          q: "Everyone in the neighborhood __ invited to participate in the annual cleanup drive.",
          o: ["are", "has", "have", "is"],
          a: 3,
        },
        {
          q: "Many a traveler __ found themselves lost in the winding streets of the old city.",
          o: ["has", "are", "have", "was"],
          a: 0,
        },
        {
          q: "The books on the top shelf, along with a few notebooks, __ covered in a thick layer of dust.",
          o: ["is", "are", "was", "have"],
          a: 1,
        },
      ],
    },
  };
  let kt = {};

  function initKT(cfg) {
    document.getElementById("bc-label").textContent = "Knowledge Test";
    kt = {
      qs: KS[cfg.set].questions,
      ans: new Array(KS[cfg.set].questions.length).fill(null),
      cur: 0,
      timeLeft: 60,
      interval: null,
    };

    document.getElementById("test-container").innerHTML = `
<div class="ts-kt-wrap">
<div class="ts-kt-hdr">
<div class="ts-test-label"></div>
<div style="display:flex;align-items:center;gap:12px;">
<span class="ts-kt-qnum" id="kt-qnum"></span>
<div class="ts-timer" style="min-width:80px;">
<div class="ts-timer-num" id="kt-tnum" style="font-size:1.4rem;">60</div>
<div class="ts-timer-lbl">sec left</div>
<div class="ts-timer-bar"><div class="ts-timer-fill" id="kt-tbar" style="width:100%;"></div></div>
</div>
</div>
</div>
<div class="ts-pbar"><div class="ts-pfill" id="kt-pfill"></div></div>
<div id="kt-qarea"></div>
<div class="ts-q-nav" id="kt-qnav">
<button class="ts-qb" id="kt-prev" onclick="ktNav(-1)">← Previous</button>
<button class="ts-qb pri" id="kt-next" onclick="ktNav(1)">Next →</button>
</div>
<div class="ts-results" id="kt-results" style="display:none;margin:0 auto;">
<div class="ts-res-icon"></div>
<div class="ts-res-title">Knowledge Test Results</div>
<div class="ts-res-grid">
<div class="ts-res-stat"><div class="ts-res-val" id="kr-score">-</div><div class="ts-res-lbl">Score</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="kr-acc">-</div><div class="ts-res-lbl">Accuracy</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="kr-correct">-</div><div class="ts-res-lbl">Correct</div></div>
<div class="ts-res-stat"><div class="ts-res-val" id="kr-wrong">-</div><div class="ts-res-lbl">Wrong</div></div>
</div>
<div class="ts-res-divider"></div>
<div class="ts-res-actions">
<button class="ts-btn-back" onclick="goBack()">← Back to Portal</button>

</div>
</div>
</div>`;

    kt.interval = setInterval(ktTick, 1000);
    renderKQ();
  }

  function ktTick() {
    kt.timeLeft--;
    const el = document.getElementById("kt-tnum");
    if (!el) {
      clearInterval(kt.interval);
      return;
    }
    el.textContent = kt.timeLeft;
    el.style.color =
      kt.timeLeft <= 5
        ? "var(--red)"
        : kt.timeLeft <= 10
          ? "var(--yellow)"
          : "var(--accent)";
    document.getElementById("kt-tbar").style.width =
      (kt.timeLeft / 60) * 100 + "%";
    if (kt.timeLeft <= 0) finishKT();
  }

  function renderKQ() {
    const q = kt.qs[kt.cur],
      total = kt.qs.length,
      ua = kt.ans[kt.cur];
    document.getElementById("kt-qnum").textContent = `${kt.cur + 1} / ${total}`;
    document.getElementById("kt-pfill").style.width =
      `${((kt.cur + 1) / total) * 100}%`;
    document.getElementById("kt-qarea").innerHTML = `
<div class="ts-q-card">
<div class="ts-q-txt">${kt.cur + 1}. ${q.q}</div>
<div class="ts-opts">${q.o
      .map(
        (op, i) => `
<button class="ts-opt ${ua === i ? "sel" : ""}" onclick="selectK(${i})">
<span class="ts-opt-letter">${String.fromCharCode(65 + i)}</span>${op}
</button>`,
      )
      .join("")}
</div>
</div>`;
    document.getElementById("kt-prev").disabled = kt.cur === 0;
    document.getElementById("kt-next").textContent =
      kt.cur === total - 1 ? "Submit" : "Next \u2192";
  }

  function selectK(i) {
    kt.ans[kt.cur] = i;
    renderKQ();
  }

  function ktNav(d) {
    if (d === 1 && kt.cur === kt.qs.length - 1) {
      finishKT();
      return;
    }
    kt.cur = Math.max(0, Math.min(kt.qs.length - 1, kt.cur + d));
    renderKQ();
  }

  function finishKT() {
    clearInterval(kt.interval);
    let cor = 0;
    kt.qs.forEach((q, i) => {
      if (kt.ans[i] === q.a) cor++;
    });
    const total = kt.qs.length,
      acc = Math.round((cor / total) * 100);
    const passColor = cor >= 10 ? "var(--green)" : "var(--red)";
    document.getElementById("kr-score").textContent = `${cor}/${total}`;
    document.getElementById("kr-score").style.color = passColor;
    document.getElementById("kr-acc").textContent = acc + "%";
    document.getElementById("kr-acc").style.color = passColor;
    document.getElementById("kr-correct").textContent = cor;
    document.getElementById("kr-correct").style.color = "var(--green)";
    document.getElementById("kr-wrong").textContent = total - cor;
    document.getElementById("kr-wrong").style.color = "var(--red)";
    document.getElementById("kt-qarea").style.display = "none";
    document.getElementById("kt-qnav").style.display = "none";
    document.querySelector(".ts-kt-hdr").style.display = "none";
    document.querySelector(".ts-pbar").style.display = "none";
    document.getElementById("kt-results").style.display = "block";
    const cfg = JSON.parse(sessionStorage.getItem("testConfig") || "{}");
    saveSubmission({
      assessmentType: "knowledge-test",
      set: cfg.set || "unknown",
      score: cor,
      totalItems: total,
      accuracy: acc,
      passed: cor >= 10,
      answers: [...kt.ans],
    }).catch((err) => console.error("KT save error:", err));
  }

  // ── LOAD CONFIG — must run after all functions above ──

  const raw = sessionStorage.getItem("testConfig");

  if (!raw) {
    document.getElementById("test-container").innerHTML =
      '<p style="color: #ffffff;text-align:center;margin-top:80px;font-size:.95rem;">No test config found. <a href="/html/index.html" style="color:var(--accent);">Back to portal</a></p>';
  } else {
    const cfg = JSON.parse(raw);
    if (cfg.type === "ta") initTA(cfg);
    else if (cfg.type === "wt") initWT(cfg);
    else if (cfg.type === "kt") initKT(cfg);
  }
} // end ON_STAGE
