/* Login page theme to match the selected GUI theme (unofficial modification).
   Reads only the theme name from localStorage; never touches the login form. */
(function () {
  'use strict';
  var THEMES = {
    light:    { dark:false, bg:'#edf2f7', panel:'#ffffff', head:'#dce8f5', text:'#17233b', sub:'#4d5f78', accent:'#007367', accent2:'#2563eb', onAccent:'#ffffff', border:'#c3d2e3', input:'#ffffff', radius:'12px' },
    dark:     { dark:true,  bg:'#0d1017', panel:'#171c28', head:'#232b3f', text:'#edf1fa', sub:'#aab6cd', accent:'#2dd4bf', accent2:'#8b9cf9', onAccent:'#07131a', border:'#303a52', input:'#0d111c', radius:'14px' },
    midnight: { dark:true,  bg:'#030b16', panel:'#0a1c33', head:'#12325c', text:'#eaf4ff', sub:'#aac9f0', accent:'#38bdf8', accent2:'#2dd4bf', onAccent:'#03131f', border:'#24466e', input:'#08172c', radius:'16px' },
    neon:     { dark:true,  bg:'#080313', panel:'#170a31', head:'#2a1052', text:'#f6ecff', sub:'#c4a6ef', accent:'#ff7ac3', accent2:'#00e5ff', onAccent:'#18001f', border:'#4a2385', input:'#0d0520', radius:'8px' },
    sakura:   { dark:false, bg:'#fdeef3', panel:'#ffffff', head:'#f9d3de', text:'#40222f', sub:'#7d4b5f', accent:'#c2184f', accent2:'#b84a00', onAccent:'#ffffff', border:'#eeb9ca', input:'#ffffff', radius:'18px' },
    retro:    { dark:true,  bg:'#171106', panel:'#261b0a', head:'#40300f', text:'#ffe2a1', sub:'#dfb45f', accent:'#ffb000', accent2:'#ff8a4c', onAccent:'#211300', border:'#664b13', input:'#1a1205', radius:'3px' },
    terminal: { dark:true,  bg:'#021006', panel:'#071d0e', head:'#0c3318', text:'#9dffb2', sub:'#67d982', accent:'#00e65c', accent2:'#00d5e5', onAccent:'#001a08', border:'#1b6332', input:'#031208', radius:'0px' },
    contrast: { dark:true,  bg:'#000000', panel:'#0a0a0a', head:'#1c1c1c', text:'#ffffff', sub:'#f0f0f0', accent:'#ffff00', accent2:'#00ffff', onAccent:'#000000', border:'#ffffff', input:'#000000', radius:'4px' }
  };
  var name = null;
  try { name = localStorage.getItem('x510-theme'); } catch (e) {}
  if (name === 'stock') return; /* explicit stock: leave the login page exactly as-is */
  var t = THEMES[name] || THEMES.midnight; /* no choice yet: signature Abyss */
  var grad = 'linear-gradient(135deg,' + t.accent + ',' + t.accent2 + ')';
  var css = [
    ':root{color-scheme:' + (t.dark ? 'dark' : 'light') + '}',
    'html,body{background:' + t.bg + '!important;background-image:radial-gradient(1000px 560px at 88% -12%,' + t.head + ' 0,transparent 62%),radial-gradient(700px 420px at -10% 110%,' + t.accent + '22 0,transparent 60%),repeating-linear-gradient(0deg,' + (t.dark ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.028)') + ' 0 1px,transparent 1px 44px),repeating-linear-gradient(90deg,' + (t.dark ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.028)') + ' 0 1px,transparent 1px 44px)!important;color:' + t.text + '!important}',
    '.form-signin{background:linear-gradient(180deg,' + t.head + '59,' + t.panel + ' 140px)!important;border:1px solid ' + t.border + '!important;border-top:3px solid ' + t.accent + '!important;border-radius:' + t.radius + '!important;box-shadow:0 16px 44px rgba(0,0,0,.35)!important;padding:26px 28px!important;margin-top:6vh!important}',
    '.form-signin-heading img{' + (t.dark ? 'filter:invert(1) hue-rotate(180deg)!important;' : '') + '}',
    '.form-signin .form-control{background:' + t.input + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important;margin-bottom:10px!important}',
    '.form-signin .form-control:focus{border-color:' + t.accent + '!important;box-shadow:0 0 0 3px ' + t.accent + '55!important;outline:none!important}',
    '.form-signin .form-control::placeholder{color:' + t.sub + '!important;opacity:1!important}',
    '#signin-button{background:' + grad + '!important;border:none!important;color:' + t.onAccent + '!important;font-weight:700!important;border-radius:' + t.radius + '!important}',
    '#signin-button:hover{filter:brightness(1.08)!important}',
    '.form-signin a:link,.form-signin a:visited{color:' + t.sub + '!important}',
    '.form-signin a:hover{color:' + t.accent + '!important}',
    '.form-signin #errorMessage{color:#ff9a4c!important}',
    '.modal-content{background:' + t.panel + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important}',
    '.modal-header,.modal-footer{border-color:' + t.border + '!important}',
    '.btn-default{background:' + t.head + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important}',
    '.btn-primary{background:' + grad + '!important;border:none!important;color:' + t.onAccent + '!important;font-weight:700!important}',
    ':focus-visible{outline:3px solid ' + t.accent + '!important;outline-offset:2px!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'login-theme-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
})();
