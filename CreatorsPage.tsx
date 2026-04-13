@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&family=Cairo:wght@300;400;600;700;900&display=swap');
@import "tailwindcss";

@theme {
  --color-background: #0a0a0a;
  --color-surface: #111111;
  --color-surface2: #1a1a1a;
  --color-border: #2a2a2a;
  --color-orange: #f97316;
  --color-orange-light: #fb923c;
  --color-orange-dark: #ea6c0a;
  --color-foreground: #f5f5f5;
  --color-muted: #888888;
  --font-arabic: 'Tajawal', 'Cairo', sans-serif;
}

* {
  font-family: 'Tajawal', 'Cairo', sans-serif;
}

body {
  background-color: #0a0a0a;
  color: #f5f5f5;
  direction: rtl;
  overflow-x: hidden;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #111111;
}
::-webkit-scrollbar-thumb {
  background: #f97316;
  border-radius: 3px;
}

.sidebar-glow {
  box-shadow: inset -1px 0 0 #f97316, 0 0 30px rgba(249, 115, 22, 0.05);
}

.orange-glow {
  box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
}

.card-hover {
  transition: all 0.3s ease;
}
.card-hover:hover {
  border-color: #f97316;
  box-shadow: 0 0 20px rgba(249, 115, 22, 0.15);
  transform: translateY(-2px);
}

.nav-item-active {
  background: linear-gradient(90deg, rgba(249,115,22,0.15) 0%, transparent 100%);
  border-right: 3px solid #f97316;
  color: #f97316;
}

.nav-item {
  transition: all 0.25s ease;
  border-right: 3px solid transparent;
}
.nav-item:hover {
  background: rgba(249,115,22,0.08);
  border-right-color: rgba(249,115,22,0.5);
  color: #f97316;
}

.orange-badge {
  background: linear-gradient(135deg, #f97316, #ea6c0a);
}

.section-divider {
  border-color: #2a2a2a;
}

.input-field {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  color: #f5f5f5;
  transition: border-color 0.2s;
}
.input-field:focus {
  outline: none;
  border-color: #f97316;
  box-shadow: 0 0 0 2px rgba(249,115,22,0.15);
}

.btn-orange {
  background: linear-gradient(135deg, #f97316, #ea6c0a);
  color: white;
  transition: all 0.2s;
}
.btn-orange:hover {
  background: linear-gradient(135deg, #fb923c, #f97316);
  box-shadow: 0 0 15px rgba(249,115,22,0.4);
}

.text-gradient {
  background: linear-gradient(135deg, #f97316, #fb923c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeInUp {
  animation: fadeInUp 0.4s ease forwards;
}

@keyframes pulse-orange {
  0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.4); }
  50% { box-shadow: 0 0 0 8px rgba(249,115,22,0); }
}
.animate-pulse-orange {
  animation: pulse-orange 2s infinite;
}
