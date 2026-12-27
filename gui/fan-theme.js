/* x510L-28GT fan + theme panel v5 (floating console layout) (unofficial modification) */
(function () {
  'use strict';
  if (window.__x510FanThemeLoaded) return;
  window.__x510FanThemeLoaded = true;

  var THEME_ORDER = ['stock', 'light', 'dark', 'midnight', 'neon', 'sakura', 'retro', 'terminal', 'contrast'];
  var THEMES = {
    stock: null,
    light:    { name:'ライト', dark:false, bg:'#edf2f7', panel:'#ffffff', head:'#dce8f5', side:'#16233b', side2:'#0d1626', text:'#17233b', sub:'#4d5f78', accent:'#007367', accent2:'#2563eb', onAccent:'#ffffff', border:'#c3d2e3', input:'#ffffff', radius:'12px', font:'"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif' },
    dark:     { name:'ダーク', dark:true,  bg:'#0d1017', panel:'#171c28', head:'#232b3f', side:'#080a10', side2:'#05070c', text:'#edf1fa', sub:'#aab6cd', accent:'#2dd4bf', accent2:'#8b9cf9', onAccent:'#07131a', border:'#303a52', input:'#0d111c', radius:'14px', font:'"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif' },
    midnight: { name:'アビス', dark:true, bg:'#030b16', panel:'#0a1c33', head:'#12325c', side:'#02070f', side2:'#01040a', text:'#eaf4ff', sub:'#aac9f0', accent:'#38bdf8', accent2:'#2dd4bf', onAccent:'#03131f', border:'#24466e', input:'#08172c', radius:'16px', font:'"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif' },
    neon:     { name:'ネオン', dark:true,  bg:'#080313', panel:'#170a31', head:'#2a1052', side:'#04010d', side2:'#020008', text:'#f6ecff', sub:'#c4a6ef', accent:'#ff7ac3', accent2:'#00e5ff', onAccent:'#18001f', border:'#4a2385', input:'#0d0520', radius:'8px',  font:'"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif' },
    sakura:   { name:'さくら', dark:false, bg:'#fdeef3', panel:'#ffffff', head:'#f9d3de', side:'#57263c', side2:'#3d1a2b', text:'#40222f', sub:'#7d4b5f', accent:'#c2184f', accent2:'#b84a00', onAccent:'#ffffff', border:'#eeb9ca', input:'#ffffff', radius:'18px', font:'"Hiragino Maru Gothic ProN","Segoe UI","Noto Sans JP",sans-serif' },
    retro:    { name:'レトロ', dark:true,  bg:'#171106', panel:'#261b0a', head:'#40300f', side:'#100b03', side2:'#0a0601', text:'#ffe2a1', sub:'#dfb45f', accent:'#ffb000', accent2:'#ff8a4c', onAccent:'#211300', border:'#664b13', input:'#1a1205', radius:'3px',  font:'"Courier New","Noto Sans Mono",monospace' },
    terminal: { name:'ターミナル', dark:true, bg:'#021006', panel:'#071d0e', head:'#0c3318', side:'#010a03', side2:'#010601', text:'#9dffb2', sub:'#67d982', accent:'#00e65c', accent2:'#00d5e5', onAccent:'#001a08', border:'#1b6332', input:'#031208', radius:'0px',  font:'"Courier New","Noto Sans Mono",monospace' },
    contrast: { name:'ハイコントラスト', dark:true, bg:'#000000', panel:'#0a0a0a', head:'#1c1c1c', side:'#000000', side2:'#000000', text:'#ffffff', sub:'#f0f0f0', accent:'#ffff00', accent2:'#00ffff', onAccent:'#000000', border:'#ffffff', input:'#000000', radius:'4px', font:'"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif' }
  };
  var NAMES = { stock:'純正' };
  THEME_ORDER.forEach(function (k) { if (THEMES[k]) NAMES[k] = THEMES[k].name; });


  /* Fundamental layout redesign (non-stock themes, desktop):
     floating header bar + floating nav card + separated table rows. */
  function layoutCss(t) {
    return [
      '@media (min-width:901px){',
      '.header-top{left:14px!important;right:14px!important;top:12px!important;width:auto!important;height:56px!important;border-radius:18px!important;display:flex!important;align-items:center!important;padding:0 18px!important}',
      '.navbar{min-width:0!important}',
      '.sidebar-nav{position:fixed!important;left:14px!important;top:80px!important;bottom:14px!important;width:224px!important;height:auto!important;border-radius:20px!important;overflow-y:auto!important;overflow-x:hidden!important;box-shadow:0 18px 44px rgba(0,0,0,.4)!important;padding:10px 0!important}',
      '.sidebar-nav{box-sizing:border-box!important;flex:none!important}',
      '.sidebar-nav ul,.sidebar-nav li{width:auto!important}',
      '.sidebar-nav a{margin:3px 10px!important;border-radius:12px!important}',
      '.sidebar-nav a:after{width:calc(100% - 30px)!important}',
      '.nav-stacked.sidebar-nav li span{width:148px!important}',
      '.nav-stacked.sidebar-nav li ul span{width:150px!important}',
      '.nav-stacked.sidebar-nav li li .menu-label{text-indent:42px!important}',
      '.nav-stacked.sidebar-nav .show-children{left:148px!important}',
      '.sidebar-nav li.current-page-item{margin:3px 10px!important;border-radius:12px!important}',
      '.sidebar-nav li.current-page-item a{margin:0!important}',
      '.main-container{margin-left:254px!important;margin-top:80px!important;height:auto!important;min-height:calc(100vh - 80px)!important;background:transparent!important}',
      '.main-container .content-wrap{padding:4px 24px 40px!important}',
      '.page-header{border-bottom:none!important;margin:0 0 16px!important;padding:12px 2px 0!important}',
      '.page-header h1,.dashboard-header h1{font-size:34px!important;font-weight:800!important;letter-spacing:.02em!important}',
      '.panel{border-radius:20px!important}',
      '.panel-heading{border-radius:20px 20px 0 0!important;padding:14px 18px!important}',
      '.panel-body{padding:18px!important}',
      '.table{border-collapse:separate!important;border-spacing:0 6px!important}',
      '.table>thead>tr>th{border:none!important;padding:10px 14px!important}',
      '.table>tbody>tr>td{border-top:none!important;padding:10px 12px!important;vertical-align:middle!important}',
      '.table>tbody>tr>td:first-child{border-radius:12px 0 0 12px!important}',
      '.table>tbody>tr>td:last-child{border-radius:0 12px 12px 0!important}',
      '.form-control{height:40px!important;border-radius:12px!important;padding:8px 12px!important}',
      'textarea.form-control{height:auto!important}',
      '.btn{border-radius:999px!important;padding:8px 18px!important}',
      '.table .btn{padding:6px 14px!important;white-space:nowrap!important}',
      '}'
    ].join('\n');
  }

  function themeCss(t) {
    if (!t) return '';
    var grad = 'linear-gradient(135deg,' + t.accent + ',' + t.accent2 + ')';
    var logoFilter = t.dark ? 'filter:invert(1) hue-rotate(180deg)!important;' : '';
    var headerGrad = t.dark ? 'linear-gradient(90deg,' + t.side + ',' + t.head + ')' : 'linear-gradient(90deg,' + t.head + ',' + t.panel + ')';
    return [
      ':root{color-scheme:' + (t.dark ? 'dark' : 'light') + '}',
      /* Font: never touch .material-icons/.glyphicon, or icon glyphs break. */
      'body,button,input,select,textarea,.btn,.form-control,h1,h2,h3,h4,h5,h6,label,th,td,.panel-title,.menu-label{font-family:' + t.font + '!important}',
      'html,body{background:' + t.bg + '!important;color:' + t.text + '!important}',
      'body{background-image:radial-gradient(1000px 560px at 88% -12%,' + t.head + ' 0,transparent 62%),radial-gradient(700px 420px at -10% 110%,' + t.accent + '22 0,transparent 60%),repeating-linear-gradient(0deg,' + (t.dark ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.028)') + ' 0 1px,transparent 1px 44px),repeating-linear-gradient(90deg,' + (t.dark ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.028)') + ' 0 1px,transparent 1px 44px)!important;background-attachment:fixed!important}',
      'h1,h2,h3,h4,h5,h6,label,.control-label{color:' + t.text + '!important}',
      '.text-muted,small,.help-block{color:' + t.sub + '!important}',
      'a{color:' + t.accent + '!important}',
      'a:hover,a:focus{color:' + t.accent2 + '!important;text-decoration:underline!important}',
      'hr{border-color:' + t.border + '!important}',
      'code,pre{background:' + t.head + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important}',
      /* Header */
      '.header-top,.navbar{background:' + headerGrad + '!important;color:' + t.text + '!important;border:none!important;border-bottom:3px solid ' + t.accent + '!important;box-shadow:0 6px 28px rgba(0,0,0,.4),0 1px 0 ' + t.accent + '66!important}',
      '.header-top a,.navbar a,.navbar-brand,.navbar-text,.navbar-user a,.navbar-save a{color:' + t.text + '!important}',
      '.navbar-nav{background:transparent!important}',
      '.navbar-nav>li{border-color:' + t.border + '!important}',
      '.navbar-up-time-amount{color:' + t.sub + '!important}',
      '.header-top img,.navbar-brand img,.navbar-header img{' + logoFilter + '}',
      '.navbar-save.savable a{background:#ff9220!important;color:#fff!important}',
      '.navbar-unsaved .material-icons,.navbar-unsaved .save-text{color:#ffb04c!important}',
      /* Sidebar: real stock classes are li.current-page-item / li.active */
      '.sidebar-nav{background:linear-gradient(180deg,' + t.side + ',' + t.side2 + ')!important;border-right:1px solid ' + t.border + '!important}',
      '.sidebar-nav a{color:' + (t.dark || t.side === '#57263c' || t.side === '#16233b' ? '#c7d2e4' : t.sub) + '!important}',
      '.sidebar-nav a:after{background-color:' + t.border + '!important}',
      '.sidebar-nav li:hover,.sidebar-nav li li:hover{background:' + t.head + '!important}',
      '.sidebar-nav li:hover>a{color:#ffffff!important}',
      '.sidebar-nav .collapse.in,.sidebar-nav li ul.open{background:rgba(0,0,0,.22)!important}',
      '.sidebar-nav li.active{background:transparent!important}',
      '.sidebar-nav li.active>a{background:' + t.head + '!important}',
      '.sidebar-nav li.current-page-item{background:' + grad + '!important;box-shadow:0 4px 18px ' + t.accent + '55!important}',
      '.sidebar-nav li.active>a{color:' + t.accent + '!important;font-weight:700!important}',
      '.sidebar-nav li.current-page-item>a{color:' + t.onAccent + '!important;font-weight:700!important}',
      '.sidebar-nav a i,.sidebar-nav .icon{color:#dbe6f5!important}',
      '.sidebar-nav li.current-page-item>a i{color:' + t.onAccent + '!important}',
      '.sidebar-nav li.unpurchased-license a{opacity:.45!important}',
      /* Panels / cards: no overflow:hidden, it clips dropdowns and search boxes. */
      '.panel,.well,.modal-content,.dropdown-menu,.fwpanel,.popover{background:linear-gradient(180deg,' + t.head + '59,' + t.panel + ' 130px)!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important;box-shadow:0 14px 36px rgba(0,0,0,.32),inset 0 1px 0 ' + (t.dark ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.7)') + '!important}',
      '.panel-body,.panel-footer,.modal-body,.modal-footer{background:transparent!important;color:' + t.text + '!important;border-color:' + t.border + '!important}',
      '.panel-default>.panel-heading,.panel-heading,.dashboard-header,.header-top .panel-heading,.modal-header{background:linear-gradient(90deg,' + t.head + ',' + t.panel + ')!important;color:' + t.text + '!important;border:none!important;border-bottom:2px solid ' + t.accent + '!important;letter-spacing:.02em!important}',
      '.panel-heading .edit-button,.panel-heading .btn-expand,.panel-heading .btn-back{background:' + t.panel + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important}',
      '.panel-heading-search{background:' + t.input + '!important;color:' + t.text + '!important}',
      '.modal-backdrop{background:#000!important}',
      '.dropdown-menu>li>a{color:' + t.text + '!important}',
      '.dropdown-menu>li>a:hover,.dropdown-menu>li>a:focus{background:' + t.head + '!important;color:' + t.text + '!important}',
      '.dropdown-menu .divider{background:' + t.border + '!important}',
      '.tooltip-inner{background:' + t.head + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important}',
      /* Tables */
      'table,.table,.mat-table{background:transparent!important;color:' + t.text + '!important}',
      '.table>thead>tr>th,.mat-header-cell{background:' + t.head + '!important;color:' + t.text + '!important;border-color:' + t.border + '!important;letter-spacing:.03em!important}',
      '.table>tbody>tr>td,.table>tbody>tr>th,.mat-cell{border-color:' + t.border + '!important;color:' + t.text + '!important;background:transparent!important}',
      '.table-striped>tbody>tr:nth-of-type(odd)>td{background:' + t.bg + '!important}',
      '.table>tbody>tr:hover>td{background:' + t.head + '!important;box-shadow:inset 3px 0 0 ' + t.accent + '!important}',
      '.environment-table th{border-color:' + t.border + '!important}',
      /* Forms */
      '.form-control,select.form-control,input.form-control,textarea.form-control{background:' + t.input + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + '!important}',
      '.form-control:focus{border-color:' + t.accent + '!important;box-shadow:0 0 0 3px ' + t.accent + '55!important;outline:none!important}',
      '.form-control[disabled],.form-control[readonly],fieldset[disabled] .form-control{opacity:.55!important}',
      '.form-control::placeholder{color:' + t.sub + '!important;opacity:1!important}',
      'select option{background:' + t.panel + '!important;color:' + t.text + '!important}',
      '.input-group-addon{background:' + t.head + '!important;color:' + t.text + '!important;border-color:' + t.border + '!important}',
      '.has-error .form-control{border-color:#e5484d!important}',
      '.has-warning .form-control{border-color:#e8a13a!important}',
      '.has-success .form-control{border-color:#3da35d!important}',
      'input[type=checkbox],input[type=radio]{accent-color:' + t.accent + '!important}',
      /* Buttons: keep semantic colours readable, no layout-shifting hover. */
      '.btn{border-radius:' + t.radius + '!important;border:1px solid ' + t.border + '!important;background:' + t.head + '!important;color:' + t.text + '!important}',
      '.btn:hover,.btn:focus{filter:brightness(1.14)!important;color:' + t.text + '!important}',
      '.btn-primary{background:' + grad + '!important;border:none!important;color:' + t.onAccent + '!important;font-weight:700!important;box-shadow:0 6px 18px ' + t.accent + '44!important}',
      '.btn-primary:hover,.btn-primary:focus{color:' + t.onAccent + '!important}',
      '.btn-success{background:linear-gradient(135deg,#2e9e5b,#57c785)!important;border:none!important;color:#04150a!important;font-weight:700!important}',
      '.btn-info{background:linear-gradient(135deg,#2f7fd0,#55b6e8)!important;border:none!important;color:#03121f!important;font-weight:700!important}',
      '.btn-warning{background:linear-gradient(135deg,#f0a832,#ffc85c)!important;border:none!important;color:#241300!important;font-weight:700!important}',
      '.btn-danger{background:linear-gradient(135deg,#d93a3a,#f06a4d)!important;border:none!important;color:#fff!important;font-weight:700!important}',
      '.btn.disabled,.btn[disabled]{opacity:.5!important;filter:grayscale(.4)!important}',
      ':focus-visible{outline:3px solid ' + t.accent + '!important;outline-offset:2px!important}',
      /* Badges / labels / alerts: preserve status meaning. */
      '.badge,.label{border-radius:999px!important;background:' + t.head + '!important;color:' + t.text + '!important;border:1px solid ' + t.border + '!important}',
      '.badge-success,.label-success{background:#2e9e5b!important;color:#fff!important;border-color:transparent!important}',
      '.badge-danger,.label-danger{background:#d93a3a!important;color:#fff!important;border-color:transparent!important}',
      '.badge-warning,.label-warning{background:#f0a832!important;color:#241300!important;border-color:transparent!important}',
      '.badge-info,.label-info{background:#2f7fd0!important;color:#fff!important;border-color:transparent!important}',
      '.alert{border-radius:' + t.radius + '!important;color:' + t.text + '!important;background:' + t.head + '!important;border:1px solid ' + t.accent + '!important}',
      '.alert-success{background:rgba(46,158,91,.18)!important;border-color:#2e9e5b!important}',
      '.alert-info{background:rgba(47,127,208,.18)!important;border-color:#2f7fd0!important}',
      '.alert-warning{background:rgba(240,168,50,.20)!important;border-color:#f0a832!important}',
      '.alert-danger{background:rgba(217,58,58,.18)!important;border-color:#d93a3a!important}',
      /* Navigation bits */
      '.breadcrumb{background:transparent!important;color:' + t.sub + '!important}',
      '.breadcrumb>.active{color:' + t.text + '!important}',
      '.nav-tabs{border-color:' + t.border + '!important}',
      '.nav-tabs>li>a,.app-tab{background:' + t.panel + '!important;color:' + t.sub + '!important;border:1px solid ' + t.border + '!important;border-radius:' + t.radius + ' ' + t.radius + ' 0 0!important}',
      '.nav-tabs>li>a:hover{background:' + t.head + '!important;color:' + t.text + '!important}',
      '.nav-tabs>li.active>a,.nav-tabs>li.active>a:hover,.nav-tabs>li.active>a:focus{background:' + grad + '!important;color:' + t.onAccent + '!important;font-weight:700!important;border-color:transparent!important}',
      '.list-group-item{background:' + t.panel + '!important;color:' + t.text + '!important;border-color:' + t.border + '!important}',
      '.list-group-item:hover{background:' + t.head + '!important}',
      '.list-group-item.active,.list-group-item.active:hover{background:' + grad + '!important;color:' + t.onAccent + '!important;border-color:transparent!important}',
      '.pagination>li>a,.pagination>li>span{background:' + t.panel + '!important;color:' + t.text + '!important;border-color:' + t.border + '!important}',
      '.pagination>.active>a,.pagination>.active>span{background:' + grad + '!important;color:' + t.onAccent + '!important;border-color:transparent!important}',
      '.progress{background:' + t.bg + '!important;border:1px solid ' + t.border + '!important;border-radius:999px!important}',
      '.progress-bar{background:' + grad + '!important;color:' + t.onAccent + '!important}',
      '.progress-bar-success{background:#2e9e5b!important;color:#fff!important}',
      '.progress-bar-warning{background:#f0a832!important;color:#241300!important}',
      '.progress-bar-danger{background:#d93a3a!important;color:#fff!important}',
      '::selection{background:' + t.accent + '!important;color:' + t.onAccent + '!important}',
      '::-webkit-scrollbar{width:10px;height:10px}',
      '::-webkit-scrollbar-thumb{background:linear-gradient(180deg,' + t.accent + ',' + t.accent2 + ')!important;border-radius:999px!important}',
      '::-webkit-scrollbar-track{background:' + t.bg + '!important}',
      '@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}'
    ].join('\n') + '\n' + layoutCss(t);
  }

  var PANEL_CSS = [
    '#fan-panel{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:99999;',
    'width:min(324px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;',
    'background:linear-gradient(165deg,var(--ft-head,#232b3f),var(--ft-panel,#141826) 58%);color:var(--ft-text,#eef1fa);border:1px solid var(--ft-accent,#2dd4bf);backdrop-filter:blur(14px) saturate(1.25);-webkit-backdrop-filter:blur(14px) saturate(1.25);',
    'border-radius:20px;padding:14px 16px 12px;font:13px/1.45 "Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif;',
    'box-shadow:0 20px 52px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.10),0 0 0 1px rgba(255,255,255,.04)}',
    '#fan-panel *{box-sizing:border-box}',
    '#fan-panel .ft-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}',
    '#fan-panel .ft-title{font-size:15px;font-weight:800;letter-spacing:.08em}',
    '#fan-panel .ft-sub{color:var(--ft-sub,#9aa6bf);font-size:11px;margin-top:1px}',
    '#fan-panel .ft-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--ft-accent,#2dd4bf);margin-right:6px;vertical-align:1px}',
    '#fan-toggle{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:1px solid var(--ft-border,#39415c);background:transparent;color:var(--ft-text,#eef1fa);cursor:pointer;font-size:16px;line-height:1}',
    '#fan-toggle:hover{background:var(--ft-head,#232b3f)}',
    '#fan-panel .ft-label{margin:13px 0 6px;color:var(--ft-sub,#9aa6bf);font-size:12px;font-weight:600}',
    '#fan-panel .ft-themes{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
    '#fan-panel .ft-theme{display:flex;align-items:center;gap:6px;min-height:34px;padding:6px 8px;border-radius:10px;',
    'border:1px solid var(--ft-border,#39415c);background:var(--ft-head,#232b3f);color:var(--ft-text,#eef1fa);cursor:pointer;font-size:12px;text-align:left}',
    '#fan-panel .ft-theme:hover{filter:brightness(1.15)}',
    '#fan-panel .ft-theme[aria-pressed="true"]{outline:2px solid var(--ft-accent,#2dd4bf);outline-offset:1px;font-weight:700}',
    '#fan-panel .ft-swatch{flex:0 0 auto;width:14px;height:14px;border-radius:50%;border:1px solid rgba(255,255,255,.45)}',
    '#fan-panel .ft-fanrow{display:flex;align-items:baseline;justify-content:space-between;gap:8px}',
    '#fan-panel .ft-big{font-size:22px;font-weight:800;line-height:1.1}',
    '#fan-panel .ft-rpm{color:var(--ft-sub,#9aa6bf);font-size:12px;white-space:nowrap}',
    '#fan-slider{width:100%;height:28px;margin:2px 0 0;accent-color:var(--ft-accent,#2dd4bf);cursor:pointer}',
    '#fan-panel .ft-scale{display:flex;justify-content:space-between;color:var(--ft-sub,#9aa6bf);font-size:11px;margin-top:-2px}',
    '#fan-panel .ft-fanicon{width:34px;height:34px;flex:0 0 auto;filter:drop-shadow(0 2px 8px rgba(0,0,0,.4))}',
    '#fan-panel .ft-blades{transform-origin:20px 20px;animation:ft-spin var(--ft-spin,1.4s) linear infinite}',
    '@keyframes ft-spin{to{transform:rotate(360deg)}}',
    '#fan-panel .ft-gauge{position:relative;height:8px;border-radius:999px;margin:7px 0 2px;background:linear-gradient(90deg,#2dd4bf,#38bdf8 38%,#f0a832 72%,#d93a3a)}',
    '#fan-gauge-marker{position:absolute;top:-4px;width:4px;height:16px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.4);transform:translateX(-50%)}',
    '#fan-panel .ft-gauge-stock{position:absolute;top:-3px;left:52.9%;width:2px;height:14px;background:rgba(255,255,255,.85);transform:translateX(-50%)}',
    '#fan-panel .ft-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:9px}',
    '#fan-panel .ft-preset{height:34px;padding:4px 2px;white-space:nowrap;font-size:11.5px;border-radius:999px;border:1px solid var(--ft-border,#39415c);background:transparent;color:var(--ft-text,#eef1fa);cursor:pointer;font-size:12px}',
    '#fan-panel .ft-preset:hover{background:var(--ft-head,#232b3f)}',
    '#fan-panel .ft-preset[aria-pressed="true"]{background:var(--ft-accent,#2dd4bf);color:var(--ft-on,#07131a);font-weight:700;border-color:transparent}',
    '#fan-panel .ft-numrow{display:flex;align-items:center;gap:8px;margin-top:10px;color:var(--ft-sub,#9aa6bf);font-size:12px}',
    '#fan-num{width:76px;padding:6px 8px;border-radius:8px;border:1px solid var(--ft-border,#39415c);background:var(--ft-input,#0d111c);color:var(--ft-text,#eef1fa);font-size:13px}',
    '#fan-warn{display:none;margin-top:9px;padding:8px 10px;border-radius:10px;background:rgba(240,168,50,.16);border:1px solid #f0a832;color:var(--ft-text,#eef1fa);font-size:12px}',
    '#fan-apply{margin-top:11px;width:100%;padding:10px;border:none;border-radius:999px;cursor:pointer;',
    'background:linear-gradient(135deg,var(--ft-accent,#2dd4bf),var(--ft-accent2,#8b9cf9));color:var(--ft-on,#07131a);font-weight:800;font-size:14px}',
    '#fan-apply:hover:not(:disabled){filter:brightness(1.08)}',
    '#fan-apply:disabled{opacity:.48;cursor:default}',
    '#fan-msg{margin-top:8px;min-height:19px;font-size:12.5px;word-break:break-word}',
    '#fan-detail{color:var(--ft-sub,#9aa6bf);font-size:11px;min-height:15px;word-break:break-word}',
    '#fan-panel .ft-note{margin-top:8px;padding-top:8px;border-top:1px solid var(--ft-border,#39415c);color:var(--ft-sub,#9aa6bf);font-size:11px}',
    '#fan-panel button:focus-visible,#fan-panel input:focus-visible{outline:3px solid var(--ft-accent,#2dd4bf);outline-offset:2px}',
    '#fan-panel.ft-collapsed{width:min(220px,calc(100vw - 24px))}',
    '@media (max-width:520px){#fan-panel{right:8px;bottom:8px;padding:12px 13px}#fan-panel .ft-themes{grid-template-columns:repeat(3,1fr)}}',
    '@media (prefers-reduced-motion:reduce){#fan-panel *{transition:none!important;animation:none!important}}',
    '@media print{#fan-panel{display:none!important}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id = 'fan-theme-style';
  (document.head || document.documentElement).appendChild(styleEl);
  var panelStyleEl = document.createElement('style');
  panelStyleEl.id = 'fan-panel-style';
  panelStyleEl.textContent = PANEL_CSS;
  (document.head || document.documentElement).appendChild(panelStyleEl);

  var currentTheme = 'midnight';
  function storageGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  function applyTheme(name, save) {
    if (!THEMES.hasOwnProperty(name)) name = 'midnight';
    currentTheme = name;
    styleEl.textContent = themeCss(THEMES[name]);
    document.documentElement.setAttribute('data-x510-theme', name);
    if (save !== false) storageSet('x510-theme', name);
    var panel = document.getElementById('fan-panel');
    var t = THEMES[name];
    if (panel) {
      var vars = t ? {
        '--ft-panel': t.panel, '--ft-head': t.head, '--ft-text': t.text, '--ft-sub': t.sub,
        '--ft-accent': t.accent, '--ft-accent2': t.accent2, '--ft-on': t.onAccent,
        '--ft-border': t.border, '--ft-input': t.input
      } : {
        '--ft-panel': '#141826', '--ft-head': '#232b3f', '--ft-text': '#eef1fa', '--ft-sub': '#9aa6bf',
        '--ft-accent': '#2dd4bf', '--ft-accent2': '#8b9cf9', '--ft-on': '#07131a',
        '--ft-border': '#39415c', '--ft-input': '#0d111c'
      };
      Object.keys(vars).forEach(function (k) { panel.style.setProperty(k, vars[k]); });
      var btns = panel.querySelectorAll('[data-theme]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-theme') === name ? 'true' : 'false');
      }
    }
  }

  /* Apply the saved theme immediately, before the panel is built. */
  applyTheme(storageGet('x510-theme') || 'midnight', false);

  function estRpm(pwm) { return Math.round(3239 + (pwm - 100) * 34.75); }
  function clampPwm(v) { return Math.max(92, Math.min(160, Math.round(v))); }

  function fetchText(path, options) {
    options = options || {};
    options.credentials = 'same-origin';
    options.cache = 'no-store';
    var timer = null;
    if (window.AbortController) {
      var ctl = new AbortController();
      options.signal = ctl.signal;
      timer = setTimeout(function () { ctl.abort(); }, 6000);
    }
    return fetch(path, options).then(function (r) {
      return r.text().then(function (text) {
        if (timer) clearTimeout(timer);
        return { ok: r.ok, status: r.status, text: text };
      });
    }).catch(function (e) {
      if (timer) clearTimeout(timer);
      throw e;
    });
  }

  function buildPanel() {
    if (!document.body || document.getElementById('fan-panel')) return;
    var panel = document.createElement('section');
    panel.id = 'fan-panel';
    panel.setAttribute('aria-label', 'ファンとテーマの設定');

    var themeButtons = THEME_ORDER.map(function (k) {
      var t = THEMES[k];
      var sw = t ? 'linear-gradient(135deg,' + t.accent + ',' + t.accent2 + ')'
                 : 'linear-gradient(135deg,#ffffff 0 45%,#15161f 45% 75%,#0cc2ab 75%)';
      return '<button type="button" class="ft-theme" data-theme="' + k + '" aria-pressed="false">' +
        '<span class="ft-swatch" style="background:' + sw + '"></span>' + NAMES[k] + '</button>';
    }).join('');

    panel.innerHTML =
      '<div class="ft-head"><div>' +
        '<div class="ft-title"><span class="ft-dot" aria-hidden="true"></span>ファン &amp; テーマ</div>' +
        '<div class="ft-sub">x510L-28GT フローティングコンソール</div></div>' +
        '<button type="button" id="fan-toggle" aria-expanded="true" aria-controls="fan-body" title="折りたたむ">−</button></div>' +
      '<div id="fan-body">' +
        '<div class="ft-label">テーマ（「純正」で見た目だけ元通り）</div>' +
        '<div class="ft-themes" role="group" aria-label="テーマ">' + themeButtons + '</div>' +
        '<div class="ft-label">ファンの速さ（55℃未満のとき）</div>' +
        '<div class="ft-fanrow"><div style="display:flex;align-items:center;gap:10px">' +
        '<svg class="ft-fanicon" viewBox="0 0 40 40" aria-hidden="true"><g class="ft-blades" fill="var(--ft-accent,#2dd4bf)">' +
        '<path d="M20 20C14 14 14 6 20 3c6 3 6 11 0 17z"/><path d="M20 20C14 14 14 6 20 3c6 3 6 11 0 17z" transform="rotate(120 20 20)"/>' +
        '<path d="M20 20C14 14 14 6 20 3c6 3 6 11 0 17z" transform="rotate(240 20 20)"/></g>' +
        '<circle cx="20" cy="20" r="3.6" fill="var(--ft-text,#eef1fa)"/></svg>' +
        '<div><span class="ft-big" id="fan-val">100</span> <span>PWM</span></div></div>' +
        '<div class="ft-rpm">約 <span id="fan-rpm"></span> rpm</div></div>' +
        '<input id="fan-slider" type="range" min="92" max="160" step="1" value="100" aria-label="ファン PWM">' +
        '<div class="ft-scale"><span>92 静か</span><span>128 純正</span><span>160 強め</span></div>' +
        '<div class="ft-gauge" aria-hidden="true"><div class="ft-gauge-stock"></div><div id="fan-gauge-marker"></div></div>' +
        '<div class="ft-presets" role="group" aria-label="ファンのプリセット">' +
          '<button type="button" class="ft-preset" data-pwm="96">静か 96</button>' +
          '<button type="button" class="ft-preset" data-pwm="100">おすすめ 100</button>' +
          '<button type="button" class="ft-preset" data-pwm="128">純正 128</button>' +
          '<button type="button" class="ft-preset" data-pwm="160">強め 160</button></div>' +
        '<div class="ft-numrow"><label for="fan-num">数値で指定</label>' +
          '<input id="fan-num" type="number" min="92" max="160" step="1" value="100"><span>PWM（92〜160）</span></div>' +
        '<div id="fan-warn" role="note">下限 3000 rpm 付近です。異常表示になる場合があります。</div>' +
        '<button type="button" id="fan-apply">適用する</button>' +
        '<div id="fan-msg" aria-live="polite">現在の設定を読み込んでいます…</div>' +
        '<div id="fan-detail"></div>' +
        '<div class="ft-note">温度が上がると自動で速くなり、70℃で最大になります。' +
        'rpm は実測 2 点（PWM 100＝3239 rpm、128＝4212 rpm）からの目安です。設定は再起動後も保持されます。</div>' +
      '</div>';
    document.body.appendChild(panel);
    applyTheme(currentTheme, false);

    var slider = document.getElementById('fan-slider');
    var num = document.getElementById('fan-num');
    var val = document.getElementById('fan-val');
    var rpm = document.getElementById('fan-rpm');
    var msg = document.getElementById('fan-msg');
    var detail = document.getElementById('fan-detail');
    var warn = document.getElementById('fan-warn');
    var applyBtn = document.getElementById('fan-apply');
    var currentPwm = null;   /* value stored in fan.txt, null = unknown/none */
    var dirty = false;       /* user moved the slider before load finished */
    var writing = false;

    function setMsg(text, detailText) {
      msg.textContent = text;
      detail.textContent = detailText || '';
    }

    function sync() {
      var v = clampPwm(+slider.value);
      slider.value = v;
      if (document.activeElement !== num) num.value = v;
      val.textContent = v;
      rpm.textContent = estRpm(v).toLocaleString('ja-JP');
      warn.style.display = v < 96 ? 'block' : 'none';
      var marker = document.getElementById('fan-gauge-marker');
      if (marker) marker.style.left = ((v - 92) / 68 * 100).toFixed(1) + '%';
      panel.style.setProperty('--ft-spin', (2.4 - (v - 92) / 68 * 1.7).toFixed(2) + 's');
      var presets = panel.querySelectorAll('.ft-preset');
      for (var i = 0; i < presets.length; i++) {
        presets[i].setAttribute('aria-pressed', +presets[i].getAttribute('data-pwm') === v ? 'true' : 'false');
      }
      if (writing) {
        applyBtn.disabled = true;
        applyBtn.textContent = '適用中…';
      } else if (currentPwm !== null && v === currentPwm) {
        applyBtn.disabled = true;
        applyBtn.textContent = '現在の設定です';
      } else {
        applyBtn.disabled = false;
        applyBtn.textContent = '適用する';
      }
    }

    function setPwm(v) {
      slider.value = clampPwm(v);
      dirty = true;
      sync();
    }

    slider.addEventListener('input', function () { dirty = true; sync(); });
    num.addEventListener('change', function () {
      var v = parseInt(num.value, 10);
      if (isNaN(v)) { num.value = slider.value; return; }
      setPwm(v);
      num.value = slider.value;
    });
    var presetBtns = panel.querySelectorAll('.ft-preset');
    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function () { setPwm(+this.getAttribute('data-pwm')); });
    }
    var themeBtns = panel.querySelectorAll('[data-theme]');
    for (var j = 0; j < themeBtns.length; j++) {
      themeBtns[j].addEventListener('click', function () { applyTheme(this.getAttribute('data-theme')); });
    }

    var toggle = document.getElementById('fan-toggle');
    var body = document.getElementById('fan-body');
    function setCollapsed(collapsed, save) {
      body.style.display = collapsed ? 'none' : '';
      panel.classList.toggle('ft-collapsed', collapsed);
      toggle.textContent = collapsed ? '＋' : '−';
      toggle.title = collapsed ? '開く' : '折りたたむ';
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      if (save) storageSet('x510-panel-collapsed', collapsed ? '1' : '0');
    }
    toggle.addEventListener('click', function () {
      setCollapsed(body.style.display !== 'none', true);
    });
    setCollapsed(storageGet('x510-panel-collapsed') === '1', false);

    function parsePwm(text) {
      var m = /^\s*(\d{1,3})\s*$/.exec(text || '');
      if (!m) return null;
      var v = +m[1];
      return (v >= 92 && v <= 160) ? v : null;
    }
    function parseStatus(text) {
      var m = /^\s*(\d{1,3})\s+(\d+)\s*$/.exec(text || '');
      return m ? { pwm: +m[1], paths: +m[2] } : null;
    }
    function httpHint(status) {
      if (status === 401 || status === 403) return 'ログインの有効期限が切れている可能性があります。ページを再読み込みしてください。';
      if (status === 404) return '設定ファイルがまだありません。';
      return 'HTTP ' + status;
    }

    function loadStatus() {
      return fetchText('fs/flash/fan-status.txt').then(function (res) {
        return res.ok ? parseStatus(res.text) : null;
      }).catch(function () { return null; });
    }

    function loadCurrent() {
      return fetchText('fs/flash/fan.txt').then(function (res) {
        if (!res.ok) {
          currentPwm = null;
          if (!dirty) { slider.value = 100; }
          sync();
          setMsg(res.status === 404 ? '未設定です（既定 PWM 100 で動作中）' : '設定を読み込めませんでした',
                 httpHint(res.status));
          return null;
        }
        var v = parsePwm(res.text);
        if (v === null) {
          currentPwm = null;
          sync();
          setMsg('設定ファイルの内容が不正です', '「適用する」で上書きできます（読込 HTTP ' + res.status + '）');
          return null;
        }
        currentPwm = v;
        if (!dirty) slider.value = v;
        sync();
        return loadStatus().then(function (st) {
          if (st && st.pwm === v && st.paths > 0) {
            setMsg('現在の設定 PWM ' + v + '（反映済み）', '読込 HTTP ' + res.status + '／書込先 ' + st.paths + ' 件');
          } else if (st && st.paths === 0) {
            setMsg('現在の設定 PWM ' + v, '注意: ファンへの書込先が見つかっていません');
          } else {
            setMsg('現在の設定 PWM ' + v, '読込 HTTP ' + res.status);
          }
          return v;
        });
      }).catch(function (e) {
        currentPwm = null;
        sync();
        setMsg('設定を読み込めませんでした', String(e && e.name === 'AbortError' ? '通信がタイムアウトしました' : e));
        return null;
      });
    }
    loadCurrent();

    function waitReflected(target, triesLeft) {
      return loadStatus().then(function (st) {
        if (st && st.pwm === target) return st;
        if (triesLeft <= 0) return st;
        return new Promise(function (resolve) { setTimeout(resolve, 900); })
          .then(function () { return waitReflected(target, triesLeft - 1); });
      });
    }

    applyBtn.addEventListener('click', function () {
      if (writing) return;
      var target = clampPwm(+slider.value);
      writing = true;
      sync();
      setMsg('PWM ' + target + ' を書き込んでいます…');
      fetchText('fs/flash/fan.txt', {
        method: 'PUT',
        headers: { 'Content-Type': 'text/plain' },
        body: String(target)
      }).then(function (res) {
        if (!res.ok) {
          writing = false;
          sync();
          setMsg('適用できませんでした', httpHint(res.status));
          return;
        }
        currentPwm = target;
        dirty = false;
        setMsg('保存しました。ファンへの反映を確認しています…', '書込 HTTP ' + res.status);
        return waitReflected(target, 8).then(function (st) {
          writing = false;
          sync();
          if (st && st.pwm === target && st.paths > 0) {
            setMsg('適用しました PWM ' + target + '（約 ' + estRpm(target).toLocaleString('ja-JP') + ' rpm）',
                   '反映確認済み／書込先 ' + st.paths + ' 件');
          } else if (st && st.pwm === target && st.paths === 0) {
            setMsg('保存はできましたが、ファンへ書き込めていません',
                   '書込先が見つかりません。ファームウェア v7 で起動しているか確認してください。');
          } else {
            setMsg('保存しました PWM ' + target, '反映確認は取れませんでした。数秒待って回転数を確認してください。');
          }
        });
      }).catch(function (e) {
        writing = false;
        sync();
        setMsg('適用できませんでした', String(e && e.name === 'AbortError' ? '通信がタイムアウトしました' : e));
      });
    });

    sync();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildPanel);
  } else {
    buildPanel();
  }
})();
