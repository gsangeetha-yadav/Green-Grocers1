/* ==========================================
   GREEN GROCERS - MAIN STYLESHEET
   Every shop deserves intelligence.
========================================== */

:root {
  --green: #176b45;
  --green-dark: #105438;
  --green-light: #e8f5ed;
  --green-soft: #f3faf5;
  --text: #20352a;
  --muted: #829087;
  --border: #e8eee9;
  --background: #f7f9f7;
  --white: #ffffff;
  --red: #dc5656;
  --orange: #e49a38;
  --blue: #5488d8;
  --purple: #9572ce;
  --shadow: 0 5px 24px rgba(26, 65, 42, .045);
  --radius: 16px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  background: var(--background);
  color: var(--text);
  font-size: 14px;
  line-height: 1.6;
}

button, input, select {
  font: inherit;
}

button {
  cursor: pointer;
}

button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid rgba(23, 107, 69, .2);
  outline-offset: 2px;
}

button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

a {
  text-decoration: none;
  color: inherit;
}

.hidden {
  display: none !important;
}

/* APP LAYOUT */

.app-shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 255px;
  min-width: 255px;
  background: #fff;
  border-right: 1px solid var(--border);
  padding: 25px 17px;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  overflow-y: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 3px 5px 25px;
}

.brand-mark {
  width: 43px;
  height: 43px;
  border-radius: 13px;
  background: var(--green-light);
  display: grid;
  place-items: center;
  font-size: 24px;
}

.brand strong {
  display: block;
  font-size: 17px;
  color: var(--green-dark);
  letter-spacing: -.5px;
}

.brand small {
  display: block;
  color: var(--muted);
  font-size: 10px;
  margin-top: 2px;
}

.shop-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--green-soft);
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 22px;
}

.shop-avatar,
.profile-avatar {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: var(--green);
  color: white;
  font-weight: 700;
  flex-shrink: 0;
}

.shop-chip b,
.profile-button b {
  display: block;
  font-size: 12px;
}

.shop-chip small,
.profile-button small {
  display: block;
  color: var(--muted);
  font-size: 10px;
}

.nav-label {
  color: #a4afa7;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.3px;
  padding: 13px 10px 7px;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-link {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  border-radius: 9px;
  padding: 10px 12px;
  color: #68776d;
  font-size: 12px;
  font-weight: 550;
  transition: .2s;
}

.nav-link:hover {
  background: var(--green-soft);
  color: var(--green);
}

.nav-link.active {
  background: var(--green-light);
  color: var(--green-dark);
  font-weight: 750;
}

.sidebar-bottom {
  margin-top: auto;
  padding-top: 22px;
}

.help-card {
  background: linear-gradient(145deg, #176b45, #104a32);
  color: white;
  padding: 17px;
  border-radius: 13px;
}

.help-card b {
  font-size: 12px;
}

.help-card p {
  color: #d5eadc;
  font-size: 11px;
  margin: 6px 0 13px;
}

.help-card button {
  border: none;
  background: white;
  color: var(--green);
  border-radius: 7px;
  padding: 8px 11px;
  font-weight: 700;
  font-size: 11px;
}

.sidebar-foot {
  display: block;
  text-align: center;
  font-size: 9px;
  color: #aab4ad;
  margin-top: 17px;
}

/* MAIN CONTENT */

.main-area {
  width: calc(100% - 255px);
  margin-left: 255px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 72px;
  background: rgba(255,255,255,.95);
  border-bottom: 1px solid var(--border);
  padding: 0 35px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 10;
}

.breadcrumb {
  color: var(--muted);
