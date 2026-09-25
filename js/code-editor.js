// ============================================
// Professional In-built Code Editor
// Public API preserved: mount, getValue, setValue, run,
// modeForCourse, extractStarterFromHtml, splitStarter,
// switchTab, toggleConsole, instances
// ============================================

var CodeEditor = {
  instances: {},
  _cmReady: null,
  _jszipReady: null,

  // ---------- CDN loaders (self-contained) ----------
  _loadCss: function(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  },
  _loadScript: function(src) {
    return new Promise(function(resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.getAttribute('data-loaded') === '1') { resolve(); return; }
        existing.addEventListener('load', function() { resolve(); });
        existing.addEventListener('error', function() { reject(new Error('Failed: ' + src)); });
        // if already complete
        if (existing.readyState === 'complete' || existing.readyState === 'loaded') resolve();
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function() { s.setAttribute('data-loaded', '1'); resolve(); };
      s.onerror = function() { reject(new Error('Failed: ' + src)); };
      document.head.appendChild(s);
    });
  },
  ensureLibs: function() {
    if (this._cmReady) return this._cmReady;
    var base = 'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/';
    var self = this;
    this._loadCss(base + 'codemirror.min.css');
    this._loadCss(base + 'theme/material-darker.min.css');
    this._loadCss(base + 'addon/dialog/dialog.min.css');
    this._loadCss(base + 'addon/hint/show-hint.min.css');
    this._loadCss(base + 'addon/fold/foldgutter.min.css');
    this._loadCss(base + 'addon/search/matchesonscrollbar.min.css');
    this._cmReady = this._loadScript(base + 'codemirror.min.js').then(function() {
      return Promise.all([
        self._loadScript(base + 'mode/xml/xml.min.js'),
        self._loadScript(base + 'mode/javascript/javascript.min.js'),
        self._loadScript(base + 'mode/css/css.min.js'),
        self._loadScript(base + 'mode/htmlmixed/htmlmixed.min.js'),
        self._loadScript(base + 'mode/python/python.min.js'),
        self._loadScript(base + 'addon/edit/matchbrackets.min.js'),
        self._loadScript(base + 'addon/edit/closebrackets.min.js'),
        self._loadScript(base + 'addon/edit/closetag.min.js'),
        self._loadScript(base + 'addon/edit/trailingspace.min.js'),
        self._loadScript(base + 'addon/selection/active-line.min.js'),
        self._loadScript(base + 'addon/search/search.min.js'),
        self._loadScript(base + 'addon/search/searchcursor.min.js'),
        self._loadScript(base + 'addon/search/jump-to-line.min.js'),
        self._loadScript(base + 'addon/search/matchesonscrollbar.min.js'),
        self._loadScript(base + 'addon/scroll/annotatescrollbar.min.js'),
        self._loadScript(base + 'addon/dialog/dialog.min.js'),
        self._loadScript(base + 'addon/hint/show-hint.min.js'),
        self._loadScript(base + 'addon/hint/xml-hint.min.js'),
        self._loadScript(base + 'addon/hint/html-hint.min.js'),
        self._loadScript(base + 'addon/hint/css-hint.min.js'),
        self._loadScript(base + 'addon/hint/javascript-hint.min.js'),
        self._loadScript(base + 'addon/hint/anyword-hint.min.js'),
        self._loadScript(base + 'addon/fold/foldcode.min.js'),
        self._loadScript(base + 'addon/fold/foldgutter.min.js'),
        self._loadScript(base + 'addon/fold/brace-fold.min.js'),
        self._loadScript(base + 'addon/fold/xml-fold.min.js'),
        self._loadScript(base + 'addon/fold/comment-fold.min.js'),
        self._loadScript(base + 'addon/comment/comment.min.js'),
        self._loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')
      ]);
    });
    return this._cmReady;
  },

  SUGGEST: {
    emmet: true
  },

  // ---------- Public: mount ----------
  mount: function(container, options) {
    options = options || {};
    if (!container) return null;

    var id = options.id || ('ce_' + Math.random().toString(36).slice(2, 9));
    var mode = options.mode || 'web';
    if (options.forceWeb !== false && mode !== 'python-only') mode = 'web';
    var height = options.height || 360;
    var showRun = options.showRun !== false;
    var showCopy = options.showCopy !== false;
    var includePython = !!options.includePython || mode === 'python' || mode === 'web+python';
    var readonly = !!options.readonly;

    var htmlVal = options.html != null ? String(options.html) : (
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Practice</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>Edit HTML, CSS and JavaScript, then click Run.</p>\n  <button id="btn">Click me</button>\n</body>\n</html>'
    );
    var cssVal = options.css != null ? String(options.css) : (
      'body {\n  font-family: system-ui, Arial, sans-serif;\n  padding: 24px;\n  background: #f8fafc;\n  color: #0f172a;\n}\n\nh1 {\n  color: #6C63FF;\n  margin-bottom: 8px;\n}\n\nbutton {\n  background: #6C63FF;\n  color: #fff;\n  border: 0;\n  padding: 10px 16px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n\nbutton:hover { opacity: 0.92; }\n'
    );
    var jsVal = options.js != null ? String(options.js) : (
      "document.getElementById('btn').addEventListener('click', function () {\n  console.log('Button clicked');\n  alert('JavaScript is working!');\n});\n"
    );
    var pyVal = options.python != null ? String(options.python) : (
      options.code != null && options.mode === 'python' ? String(options.code) :
      '# Python practice (print preview)\nprint("Hello from Python")\n'
    );
    var termVal = options.terminal != null ? String(options.terminal) : (
      '# Terminal (learning simulator)\nnode -v\nnpm -v\nnpm create vite@latest my-app\ncd my-app\nnpm install\nnpm run dev\n'
    );

    container.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'ce-root ce-pro';
    root.id = id;

    // Toolbar
    var toolbar = document.createElement('div');
    toolbar.className = 'ce-toolbar';

    var leftTools = document.createElement('div');
    leftTools.className = 'ce-tools ce-tools-left';

    var tabs = document.createElement('div');
    tabs.className = 'ce-tabs';
    tabs.innerHTML =
      '<button type="button" class="ce-tab active" data-tab="html" title="index.html">index.html</button>' +
      '<button type="button" class="ce-tab" data-tab="css" title="style.css">style.css</button>' +
      '<button type="button" class="ce-tab" data-tab="js" title="app.js">app.js</button>' +
      (includePython ? '<button type="button" class="ce-tab" data-tab="python" title="main.py">main.py</button>' : '') +
      '<button type="button" class="ce-tab" data-tab="terminal" title="Terminal">terminal</button>';

    leftTools.appendChild(tabs);

    var rightTools = document.createElement('div');
    rightTools.className = 'ce-tools ce-tools-right';

    function mkBtn(label, cls, title) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ce-btn ' + (cls || '');
      b.textContent = label;
      if (title) b.title = title;
      return b;
    }

    var btnRun = mkBtn('Run', 'ce-btn-primary', 'Run (Ctrl+Enter)');
    var btnConsole = mkBtn('Console', '', 'Show/Hide console');
    var btnPreview = mkBtn('Preview', 'active', 'Show preview pane');
    var btnDevice = document.createElement('select');
    btnDevice.className = 'ce-select';
    btnDevice.title = 'Preview device width';
    btnDevice.innerHTML = '<option value="100%">Desktop</option><option value="768px">Tablet</option><option value="390px">Mobile</option>';
    var btnHints = mkBtn('Hints', '', 'Suggestions (Ctrl+Space)');
    var btnFind = mkBtn('Find', '', 'Find (Ctrl+F)');
    var btnReplace = mkBtn('Replace', '', 'Replace (Ctrl+H)');
    var btnFormat = mkBtn('Format', '', 'Format document');
    var btnSave = mkBtn('Save', '', 'Save draft locally');
    var btnRestore = mkBtn('Restore', '', 'Restore saved draft');
    var btnDownload = mkBtn('ZIP', '', 'Download project ZIP');
    var btnCopy = mkBtn('Copy', '', 'Copy current file');
    var btnReset = mkBtn('Reset', '', 'Reset to starter');
    var btnWrap = mkBtn('Wrap', '', 'Toggle word wrap');
    var btnFontMinus = mkBtn('A-', '', 'Smaller font');
    var btnFontPlus = mkBtn('A+', '', 'Larger font');
    var btnLayout = mkBtn('Layout', '', 'Cycle layout');
    var btnFull = mkBtn('Fullscreen', 'ce-btn-full', 'Fullscreen editor');
    var btnKeys = mkBtn('?', '', 'Keyboard shortcuts');

    if (showRun) rightTools.appendChild(btnRun);
    if (readonly) {
      btnFormat.style.display = 'none';
      btnSave.style.display = 'none';
      btnRestore.style.display = 'none';
      btnReset.style.display = 'none';
    }
    rightTools.appendChild(btnConsole);
    rightTools.appendChild(btnPreview);
    rightTools.appendChild(btnDevice);
    rightTools.appendChild(btnHints);
    rightTools.appendChild(btnFind);
    rightTools.appendChild(btnReplace);
    rightTools.appendChild(btnFormat);
    rightTools.appendChild(btnSave);
    rightTools.appendChild(btnRestore);
    rightTools.appendChild(btnDownload);
    if (showCopy) rightTools.appendChild(btnCopy);
    rightTools.appendChild(btnReset);
    rightTools.appendChild(btnWrap);
    rightTools.appendChild(btnFontMinus);
    rightTools.appendChild(btnFontPlus);
    rightTools.appendChild(btnLayout);
    rightTools.appendChild(btnFull);
    rightTools.appendChild(btnKeys);

    toolbar.appendChild(leftTools);
    toolbar.appendChild(rightTools);

    // Body
    var body = document.createElement('div');
    body.className = 'ce-body';
    body.style.minHeight = height + 'px';

    var editorPane = document.createElement('div');
    editorPane.className = 'ce-editor-pane';
    editorPane.style.height = height + 'px';

    var cmHost = document.createElement('div');
    cmHost.className = 'ce-cm-host';
    cmHost.id = id + '_cmhost';
    editorPane.appendChild(cmHost);

    // fallback textarea until CM loads
    var fallback = document.createElement('textarea');
    fallback.className = 'ce-code ce-fallback';
    fallback.value = htmlVal;
    fallback.id = id + '_fallback';
    cmHost.appendChild(fallback);

    var divider = document.createElement('div');
    divider.className = 'ce-divider';
    divider.title = 'Drag to resize';

    var previewWrap = document.createElement('div');
    previewWrap.className = 'ce-preview-wrap';
    previewWrap.id = id + '_right';

    var previewTop = document.createElement('div');
    previewTop.className = 'ce-preview-top';
    var previewLabel = document.createElement('div');
    previewLabel.className = 'ce-preview-label';
    previewLabel.id = id + '_preview_label';
    previewLabel.textContent = 'Preview';
    previewTop.appendChild(previewLabel);

    var previewFrameWrap = document.createElement('div');
    previewFrameWrap.className = 'ce-preview-frame-wrap';
    previewFrameWrap.id = id + '_framewrap';

    var iframe = document.createElement('iframe');
    iframe.className = 'ce-preview';
    iframe.id = id + '_preview';
    iframe.title = 'Live Preview';
    iframe.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-same-origin');
    previewFrameWrap.appendChild(iframe);

    var consolePanel = document.createElement('div');
    consolePanel.className = 'ce-console-panel';
    consolePanel.style.display = 'none';
    consolePanel.innerHTML = '<div class="ce-console-head"><span>Console</span><button type="button" class="ce-btn" data-clear-console="1">Clear</button></div>';
    var consoleOut = document.createElement('pre');
    consoleOut.className = 'ce-console-out';
    consoleOut.id = id + '_console';
    consoleOut.textContent = '// console.log, alert, prompt, errors appear here';
    consolePanel.appendChild(consoleOut);
    consolePanel.querySelector('[data-clear-console]').addEventListener('click', function() {
      consoleOut.textContent = '';
    });

    var output = document.createElement('pre');
    output.className = 'ce-output';
    output.id = id + '_output';
    output.style.display = 'none';
    output.textContent = 'Output';

    previewWrap.appendChild(previewTop);
    previewWrap.appendChild(previewFrameWrap);
    previewWrap.appendChild(consolePanel);
    previewWrap.appendChild(output);

    body.appendChild(editorPane);
    body.appendChild(divider);
    body.appendChild(previewWrap);

    // Status bar
    var status = document.createElement('div');
    status.className = 'ce-statusbar';
    status.innerHTML =
      '<span id="' + id + '_status_file">index.html</span>' +
      '<span id="' + id + '_status_cursor">Ln 1, Col 1</span>' +
      '<span id="' + id + '_status_mode">HTML</span>' +
      '<span id="' + id + '_status_spaces">Spaces: 2</span>' +
      '<span id="' + id + '_status_wrap">Wrap: Off</span>' +
      '<span id="' + id + '_status_msg">Ready</span>';

    var hint = document.createElement('div');
    hint.className = 'ce-hint text-sm text-muted';
    hint.innerHTML = 'Professional editor · <kbd>Ctrl</kbd>+<kbd>Enter</kbd> Run · <kbd>Ctrl</kbd>+<kbd>S</kbd> Save · <kbd>Ctrl</kbd>+<kbd>F</kbd> Find · <kbd>Ctrl</kbd>+<kbd>Space</kbd> Hints · <kbd>F11</kbd> Fullscreen';

    root.appendChild(toolbar);
    root.appendChild(body);
    root.appendChild(status);
    root.appendChild(hint);
    container.appendChild(root);

    var inst = {
      id: id,
      mode: 'web',
      includePython: includePython,
      activeTab: 'html',
      layout: 'split', // split | editor | preview
      readonly: readonly,
      fullscreen: false,
      consoleOpen: false,
      previewOpen: true,
      wordWrap: false,
      fontSize: 14,
      device: '100%',
      defaults: { html: htmlVal, css: cssVal, js: jsVal, python: pyVal, terminal: termVal },
      values: { html: htmlVal, css: cssVal, js: jsVal, python: pyVal, terminal: termVal },
      onChange: options.onChange || null,
      cm: null,
      root: root,
      draftKey: 'ce_draft_' + id
    };
    this.instances[id] = inst;

    // Resize drag
    this._bindDivider(id, divider, editorPane, previewWrap);

    // Tab clicks
    tabs.querySelectorAll('.ce-tab').forEach(function(tabBtn) {
      tabBtn.addEventListener('click', function() {
        CodeEditor.switchTab(id, tabBtn.getAttribute('data-tab'));
      });
    });

    // Toolbar actions
    btnRun.addEventListener('click', function() { CodeEditor.run(id); });
    btnConsole.addEventListener('click', function() { CodeEditor.toggleConsole(id); });
    btnPreview.addEventListener('click', function() { CodeEditor._togglePreview(id); });
    btnDevice.addEventListener('change', function() {
      inst.device = btnDevice.value;
      CodeEditor._applyDevice(id);
    });
    btnHints.addEventListener('click', function() { CodeEditor.showHints(id); });
    btnFind.addEventListener('click', function() { CodeEditor._cmd(id, 'find'); });
    btnReplace.addEventListener('click', function() { CodeEditor._cmd(id, 'replace'); });
    btnFormat.addEventListener('click', function() { CodeEditor.format(id); });
    btnSave.addEventListener('click', function() { CodeEditor.saveDraft(id); });
    btnRestore.addEventListener('click', function() { CodeEditor.restoreDraft(id); });
    btnDownload.addEventListener('click', function() { CodeEditor.downloadZip(id); });
    btnCopy.addEventListener('click', function() { CodeEditor.copyCode(id); });
    btnReset.addEventListener('click', function() { CodeEditor.reset(id); });
    btnWrap.addEventListener('click', function() { CodeEditor.toggleWrap(id); });
    btnFontMinus.addEventListener('click', function() { CodeEditor.changeFont(id, -1); });
    btnFontPlus.addEventListener('click', function() { CodeEditor.changeFont(id, 1); });
    btnLayout.addEventListener('click', function() { CodeEditor.cycleLayout(id); });
    btnFull.addEventListener('click', function() { CodeEditor.toggleFullscreen(id); });
    btnKeys.addEventListener('click', function() { CodeEditor.showShortcuts(id); });

    // Esc exits fullscreen
    root.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && inst.fullscreen) {
        CodeEditor.toggleFullscreen(id);
      }
    });

    // Load CodeMirror then upgrade
    this.ensureLibs().then(function() {
      CodeEditor._initCm(id);
      CodeEditor._setStatus(id, 'Editor ready');
      // auto restore draft if exists
      try {
        if (localStorage.getItem(inst.draftKey)) {
          CodeEditor._setStatus(id, 'Draft available — click Restore');
        }
      } catch (e) {}
      setTimeout(function() { CodeEditor.run(id); }, 80);
    }).catch(function(err) {
      console.error(err);
      CodeEditor._setStatus(id, 'Editor loaded in basic mode');
      fallback.addEventListener('input', function() {
        inst.values[inst.activeTab === 'js' ? 'js' : inst.activeTab] = fallback.value;
      });
    });

    if (window.Protect && typeof Protect.applyCopyButtons === 'function') {
      try { Protect.applyCopyButtons(); } catch (e) {}
    }

    return id;
  },



  _hintsReady: false,
  _setupHints: function() {
    if (this._hintsReady || !window.CodeMirror) return;
    this._hintsReady = true;
    var CM = CodeMirror;

    var HTML_TAGS = [
      'a','abbr','address','area','article','aside','audio','b','base','bdi','bdo','blockquote','body','br','button',
      'canvas','caption','cite','code','col','colgroup','data','datalist','dd','del','details','dfn','dialog','div',
      'dl','dt','em','embed','fieldset','figcaption','figure','footer','form','h1','h2','h3','h4','h5','h6','head',
      'header','hr','html','i','iframe','img','input','ins','kbd','label','legend','li','link','main','map','mark',
      'meta','meter','nav','noscript','object','ol','optgroup','option','output','p','param','picture','pre','progress',
      'q','rp','rt','ruby','s','samp','script','section','select','small','source','span','strong','style','sub','summary',
      'sup','table','tbody','td','template','textarea','tfoot','th','thead','time','title','tr','track','u','ul','var',
      'video','wbr'
    ];
    var VOID_TAGS = { area:1, base:1, br:1, col:1, embed:1, hr:1, img:1, input:1, link:1, meta:1, param:1, source:1, track:1, wbr:1 };
    var HTML_ATTRS = [
      'id','class','style','src','href','alt','title','width','height','type','name','value','placeholder','required',
      'disabled','readonly','checked','maxlength','min','max','step','action','method','target','rel','charset','content',
      'defer','async','controls','autoplay','loop','muted','poster','for','colspan','rowspan','role','aria-label','tabindex'
    ];
    var CSS_PROPS = [
      'align-content','align-items','align-self','animation','aspect-ratio','backdrop-filter','background',
      'background-color','background-image','background-position','background-repeat','background-size','border',
      'border-bottom','border-color','border-radius','border-style','border-top','border-width','bottom','box-sizing',
      'box-shadow','color','column-gap','cursor','display','filter','flex','flex-basis','flex-direction','flex-grow',
      'flex-shrink','flex-wrap','font-family','font-size','font-style','font-weight','gap','grid','grid-area',
      'grid-column','grid-row','grid-template-areas','grid-template-columns','grid-template-rows','height',
      'justify-content','justify-items','justify-self','left','letter-spacing','line-height','list-style','margin',
      'margin-bottom','margin-left','margin-right','margin-top','max-height','max-width','min-height','min-width',
      'object-fit','object-position','opacity','order','outline','overflow','overflow-x','overflow-y','padding',
      'padding-bottom','padding-left','padding-right','padding-top','place-items','place-content','pointer-events',
      'position','right','row-gap','text-align','text-decoration','text-overflow','text-shadow','text-transform','top',
      'transform','transform-origin','transition','user-select','vertical-align','visibility','white-space','width',
      'word-break','z-index'
    ];
    var CSS_VALUES = {
      'display': ['block','inline','inline-block','flex','grid','none'],
      'position': ['static','relative','absolute','fixed','sticky'],
      'justify-content': ['flex-start','flex-end','center','space-between','space-around','space-evenly'],
      'align-items': ['stretch','flex-start','flex-end','center','baseline'],
      'flex-direction': ['row','row-reverse','column','column-reverse'],
      'text-align': ['left','right','center','justify'],
      'overflow': ['visible','hidden','scroll','auto'],
      'cursor': ['pointer','default','text','move','not-allowed','grab'],
      'font-weight': ['normal','bold','100','200','300','400','500','600','700','800','900'],
      'font-style': ['normal','italic','oblique'],
      'text-transform': ['none','uppercase','lowercase','capitalize'],
      'text-decoration': ['none','underline','line-through','overline'],
      'box-sizing': ['border-box','content-box'],
      'white-space': ['normal','nowrap','pre','pre-wrap','pre-line'],
      'visibility': ['visible','hidden','collapse'],
      'pointer-events': ['auto','none'],
      'user-select': ['none','auto','text','all'],
      'background-repeat': ['no-repeat','repeat','repeat-x','repeat-y'],
      'background-position': ['center','top','bottom','left','right','center center'],
      'object-fit': ['cover','contain','fill','none','scale-down'],
      'flex-wrap': ['nowrap','wrap','wrap-reverse'],
      'flex': ['1','0 0 auto','1 1 auto','none'],
      'border-style': ['solid','dashed','dotted','none','double'],
      'place-items': ['center','start','end','stretch'],
      'align-content': ['flex-start','flex-end','center','space-between','space-around','stretch'],
      'align-self': ['auto','flex-start','flex-end','center','stretch','baseline'],
      'grid-template-columns': ['repeat(auto-fit, minmax(250px, 1fr))','1fr 1fr','1fr 1fr 1fr','repeat(3, 1fr)'],
      'grid-template-rows': ['auto','1fr','repeat(3, auto)'],
      'position': ['static','relative','absolute','fixed','sticky'],
      'transition': ['all 0.3s ease','transform 0.2s ease','opacity 0.3s ease']
    };
    var JS_WORDS = [
      // keywords
      'async','await','break','case','catch','class','const','continue','debugger','default','delete','do','else',
      'export','extends','finally','for','from','function','get','if','import','in','instanceof','let','new','of',
      'return','set','static','super','switch','this','throw','try','typeof','var','void','while','with','yield',
      // literals + globals
      'true','false','null','undefined','NaN','Infinity','console','document','window','JSON','Math','Object','Array',
      'String','Number','Boolean','Date','RegExp','Error','Promise','Map','Set','parseInt','parseFloat','isNaN',
      'encodeURIComponent','decodeURIComponent','fetch','alert','confirm','prompt','localStorage','sessionStorage',
      'setTimeout','setInterval','clearTimeout','clearInterval','requestAnimationFrame','navigator','location',
      'history','FormData','FileReader','URL','URLSearchParams','Blob','Intl','innerWidth','scrollY','dataset',
      // console
      'log','warn','error','table','dir','time','timeEnd','stringify','parse','random','floor','ceil','round','abs',
      'max','min','pow','sqrt','getItem','setItem','removeItem','clear',
      // DOM
      'getElementById','getElementsByClassName','getElementsByTagName','querySelector','querySelectorAll',
      'createElement','createTextNode','appendChild','append','prepend','removeChild','remove','insertBefore',
      'replaceChild','cloneNode','addEventListener','removeEventListener','setAttribute','getAttribute',
      'removeAttribute','hasAttribute','classList','add','toggle','contains','innerHTML','innerText','textContent',
      'value','checked','style','getBoundingClientRect','scrollIntoView','closest','matches','parentElement',
      'children','firstElementChild','lastElementChild','nextElementSibling','previousElementSibling',
      'insertAdjacentHTML','focus','blur','preventDefault','stopPropagation','clientWidth','offsetWidth',
      // arrays + strings
      'push','pop','shift','unshift','splice','slice','concat','join','split','reverse','sort','map','filter',
      'reduce','forEach','find','findIndex','some','every','includes','indexOf','lastIndexOf','flat','flatMap','fill',
      'keys','values','entries','toLowerCase','toUpperCase','trim','trimStart','trimEnd','charAt','replace',
      'replaceAll','repeat','padStart','padEnd','startsWith','endsWith','substring','toFixed','toLocaleString',
      'toString','isArray','assign','freeze',
      // events
      'click','submit','change','input','keydown','keyup','keypress','mouseover','mouseout','mouseenter',
      'mouseleave','mousemove','scroll','resize','load','DOMContentLoaded','dblclick','contextmenu','touchstart',
      'touchend','dragstart','drop','dragover'
    ];

    // ---- snippets (VS Code style): "|" marks where the cursor lands ----
    var JS_SNIPPETS = [
      { k:'for',    d:'for (let i…)',        t:'for (let i = 0; i < array.length; i++) {\n  console.log(array[i]);|\n}' },
      { k:'for',    d:'for…of',              t:'for (const item of array) {\n  console.log(item);|\n}' },
      { k:'forEach',d:'forEach loop',        t:'array.forEach(function (item, index) {\n  console.log(item, index);|\n});' },
      { k:'if',     d:'if / else',           t:'if (condition) {\n  |\n} else {\n  \n}' },
      { k:'fun',    d:'function',            t:'function myFunction(parameter) {\n  |\n}' },
      { k:'arrow',  d:'arrow function',      t:'const myFunction = (parameter) => {\n  |\n};' },
      { k:'add',    d:'addEventListener',    t:"element.addEventListener('click', function () {\n  |\n});" },
      { k:'fetch',  d:'fetch + then',        t:"fetch('https://api.example.com/data')\n  .then(function (response) { return response.json(); })\n  .then(function (data) {\n    console.log(data);|\n  })\n  .catch(function (error) {\n    console.error(error);\n  });" },
      { k:'try',    d:'try / catch',         t:'try {\n  |\n} catch (error) {\n  console.error(error);\n}' },
      { k:'query',  d:'querySelector',       t:"document.querySelector('.my-class|');" },
      { k:'query',  d:'querySelectorAll',    t:"document.querySelectorAll('.my-class').forEach(function (el) {\n  el.classList.add('active');|\n});" },
      { k:'getel',  d:'getElementById',      t:"document.getElementById('my-id|');" },
      { k:'dom',    d:'DOMContentLoaded',    t:"document.addEventListener('DOMContentLoaded', function () {\n  |\n});" },
      { k:'classl', d:'classList.toggle',    t:"element.classList.toggle('active');|" },
      { k:'local',  d:'localStorage save',   t:"localStorage.setItem('myKey', JSON.stringify(data));|" },
      { k:'local',  d:'localStorage read',   t:"var data = JSON.parse(localStorage.getItem('myKey')) || [];|" },
      { k:'set',    d:'setTimeout',          t:'setTimeout(function () {\n  |\n}, 1000);' },
      { k:'set',    d:'setInterval',         t:'setInterval(function () {\n  |\n}, 1000);' },
      { k:'map',    d:'map()',               t:'var result = array.map(function (item) {\n  return item;|\n});' },
      { k:'fil',    d:'filter()',            t:'var result = array.filter(function (item) {\n  return item.active;|\n});' },
      { k:'reduce', d:'reduce()',            t:'var total = array.reduce(function (sum, item) {\n  return sum + item.price;|\n}, 0);' },
      { k:'tern',   d:'ternary',             t:'condition ? valueIfTrue : valueIfFalse|' },
      { k:'alert',  d:'alert',               t:"alert('|');" }
    ];

    var CSS_SNIPPETS = [
      { k:'flex',   d:'flex centre',   t:'display: flex;\njustify-content: center;\nalign-items: center;|' },
      { k:'grid',   d:'responsive grid', t:'display: grid;\ngrid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\ngap: 20px;|' },
      { k:'cent',   d:'grid centre',   t:'display: grid;\nplace-items: center;|' },
      { k:'trans',  d:'transition',    t:'transition: all 0.3s ease;|' },
      { k:'shad',   d:'box-shadow',    t:'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);|' },
      { k:'media',  d:'media query',   t:'@media (max-width: 768px) {\n  |\n}' },
      { k:'hover',  d:'hover state',   t:':hover {\n  |\n}' },
      { k:'radius', d:'border-radius', t:'border-radius: 10px;|' },
      { k:'anim',   d:'keyframes',     t:'@keyframes fadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }|\n}' }
    ];

    // tag + attribute starter snippets for HTML
    var TAG_SNIPPETS = {
      img:      { t: 'img src="" alt="|"',                                        selfClosed: true },
      a:        { t: 'a href=""|' },
      input:    { t: 'input type="text" id="|" name=""',                          selfClosed: true },
      link:     { t: 'link rel="stylesheet" href=""|',                            selfClosed: true },
      script:   { t: 'script src=""|' + '>' + '</' + 'script' + '>' },
      style:    { t: 'style>\n  |\n</' + 'style' + '>' },
      form:     { t: 'form action="" method="post">\n  |\n</form>' },
      button:   { t: 'button type="button">|</button>' },
      label:    { t: 'label for="">|</label>' },
      select:   { t: 'select name="" id="">\n  <option value="">Choose</option>|\n</select>' },
      textarea: { t: 'textarea name="" id="" rows="4">|</textarea>' },
      ul:       { t: 'ul>\n  <li>|</li>\n  <li></li>\n</ul>' },
      ol:       { t: 'ol>\n  <li>|</li>\n</ol>' },
      table:    { t: 'table>\n  <thead><tr><th>Head</th></tr></thead>\n  <tbody>\n    <tr><td>|</td></tr>\n  </tbody>\n</table>' },
      video:    { t: 'video src="" controls>|</video>' },
      meta:     { t: 'meta name="" content=""|',                                  selfClosed: true },
      source:   { t: 'source src="" type="|"',                                    selfClosed: true },
      iframe:   { t: 'iframe src="" title=""|></iframe>' }
    };

    // insert text and place the cursor where the "|" marker is
    function insertCaret(cm, text, from, to) {
      var marker = text.indexOf('|');
      var clean = text.replace('|', '');
      cm.replaceRange(clean, from, to, 'complete');
      if (marker === -1) return;
      var before = clean.slice(0, marker);
      var lines = before.split('\n');
      if (lines.length === 1) {
        cm.setCursor(CM.Pos(from.line, from.ch + before.length));
      } else {
        cm.setCursor(CM.Pos(from.line + lines.length - 1, lines[lines.length - 1].length));
      }
    }

    function snippetFilter(list, prefix, maxN) {
      prefix = (prefix || '').toLowerCase();
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var d = (list[i].d || '').toLowerCase();
        var k = (list[i].k || '').toLowerCase();
        if (!prefix) continue;
        if (k.indexOf(prefix) === 0 || (prefix.length >= 3 && d.indexOf(prefix) === 0)) out.push(list[i]);
      }
      return out.slice(0, maxN || 8);
    }

    var PY_WORDS = [
      'False','None','True','and','as','assert','break','class','continue','def','del','elif','else','except',
      'finally','for','from','global','if','import','in','input','int','is','lambda','len','list','dict','float',
      'not','or','pass','print','raise','range','return','str','try','while','with','yield','open'
    ];

    function getWord(cm) {
      var cur = cm.getCursor();
      var line = cm.getLine(cur.line) || '';
      var i = cur.ch;
      while (i > 0 && /[A-Za-z0-9_$-]/.test(line.charAt(i - 1))) i--;
      var j = cur.ch;
      while (j < line.length && /[A-Za-z0-9_$-]/.test(line.charAt(j))) j++;
      return {
        word: line.slice(i, cur.ch),
        full: line.slice(i, j),
        from: CM.Pos(cur.line, i),
        to: CM.Pos(cur.line, cur.ch),
        line: line,
        left: line.slice(0, cur.ch),
        ch: cur.ch,
        lineNo: cur.line
      };
    }

    function prefixFilter(list, prefix, maxN) {
      prefix = (prefix || '').toLowerCase();
      var starts = [], contains = [];
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var text = typeof item === 'string' ? item : (item.text || item.displayText || '');
        var low = text.toLowerCase();
        if (!prefix) { starts.push(item); }
        else if (low.indexOf(prefix) === 0) starts.push(item);
        else if (prefix.length >= 2 && low.indexOf(prefix) !== -1) contains.push(item);
      }
      // Prefer strict prefix. Only use contains if no prefix hits and prefix is longer.
      var out = starts.length ? starts : (prefix.length >= 3 ? contains : []);
      // sort: exact first, then shorter, then alpha
      out.sort(function(a, b) {
        var at = (typeof a === 'string' ? a : a.text).toLowerCase();
        var bt = (typeof b === 'string' ? b : b.text).toLowerCase();
        if (at === prefix) return -1;
        if (bt === prefix) return 1;
        if (at.length !== bt.length) return at.length - bt.length;
        return at < bt ? -1 : 1;
      });
      return out.slice(0, maxN || 20);
    }

    function htmlTagHint(cm, w) {
      var left = w.left;
      // after < or </  OR bare tag token
      var m = left.match(/<\/?([A-Za-z][\w-]*)$/);
      var typed = m ? m[1] : w.word;
      var hasBracket = !!m;
      var fromCh = m ? (w.ch - m[1].length) : w.from.ch;
      var from = CM.Pos(w.lineNo, fromCh);

      // VS Code style "!" → HTML5 boilerplate (only right after "!" at the start of a line)
      var bang = /(^|\s)!$/.test(left);
      if (bang) {
        var boiler = {
          text: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Document|</title>\n</head>\n<body>\n  \n</body>\n</html>',
          displayText: '! HTML5 boilerplate',
          hint: function (cm, data, completion) {
            var pos = cm.getCursor();
            insertCaret(cm, completion.text, CM.Pos(pos.line, pos.ch - 1), pos);
          }
        };
        return { list: [boiler], from: w.from, to: w.to };
      }
      var list = [];
      var matches = prefixFilter(HTML_TAGS, typed, 15);
      for (var i = 0; i < matches.length; i++) {
        var tag = matches[i];
        var display = tag;
        var insert;
        var snip = TAG_SNIPPETS[tag];
        if (snip) {
          // starter snippet with attributes (VS Code style); "|" = where the cursor lands
          insert = hasBracket ? snip.t : ('<' + snip.t);
        } else if (VOID_TAGS[tag]) {
          insert = hasBracket ? (tag + ' />') : ('<' + tag + ' />');
        } else {
          // complete the whole element and drop the cursor inside it
          insert = hasBracket ? (tag + '>|</' + tag + '>') : ('<' + tag + '>|</' + tag + '>');
        }
        list.push({
          text: insert,
          displayText: display,
          hint: function(cm, data, completion) {
            insertCaret(cm, completion.text, completion.from || data.from, completion.to || data.to);
          },
          from: from,
          to: w.to
        });
      }
      return { list: list, from: from, to: w.to };
    }

    function htmlAttrHint(cm, w) {
      var left = w.left;
      // inside a tag: <div cl|
      if (!/<[^>]*$/.test(left)) return null;
      if (/<\/[\w-]*$/.test(left)) return null; // closing tag
      var matches = prefixFilter(HTML_ATTRS, w.word, 15);
      var list = matches.map(function(a) {
        return {
          text: a + '=""',
          displayText: a,
          hint: function(cm, data, completion) {
            cm.replaceRange(completion.text, data.from, data.to, 'complete');
            var cur = cm.getCursor();
            cm.setCursor(CM.Pos(cur.line, cur.ch - 1)); // inside quotes
          }
        };
      });
      return { list: list, from: w.from, to: w.to };
    }

    function cssHint(cm, w) {
      var left = w.left;
      var inValue = /:\s*[^;{]*$/.test(left) && left.indexOf(';') === -1;
      if (inValue) {
        var prop = (left.match(/([a-zA-Z-]+)\s*:\s*[^;{]*$/) || [])[1] || '';
        var vals = CSS_VALUES[prop] || ['inherit','initial','unset','auto','none'];
        var matches = prefixFilter(vals, w.word, 15);
        return {
          list: matches.map(function(v){ return { text: v, displayText: v }; }),
          from: w.from, to: w.to
        };
      }
      var matches2 = prefixFilter(CSS_PROPS, w.word, 15);
      var list = matches2.map(function(p) {
        return {
          text: p + ': ;',
          displayText: p,
          hint: function(cm, data, completion) {
            cm.replaceRange(completion.text, data.from, data.to, 'complete');
            var cur = cm.getCursor();
            cm.setCursor(CM.Pos(cur.line, cur.ch - 1));
          }
        };
      });
      var csnips = snippetFilter(CSS_SNIPPETS, w.word, 5);
      for (var s = 0; s < csnips.length; s++) {
        list.push({
          text: csnips[s].t,
          displayText: '⭐ ' + csnips[s].d,
          hint: function (cm, data, completion) { insertCaret(cm, completion.text, data.from, data.to); }
        });
      }
      return { list: list, from: w.from, to: w.to };
    }

    // object/property suggestions after a dot: document. | localStorage. | console. | Math.
    var JS_PROPS = {
      document: ['getElementById','querySelector','querySelectorAll','createElement','addEventListener','body','head','title','cookie','getElementsByClassName','getElementsByTagName','readyState','write'],
      window: ['addEventListener','innerWidth','innerHeight','scrollY','scrollTo','location','localStorage','setTimeout','setInterval','alert','prompt','confirm','history','navigator','open','print'],
      localStorage: ['getItem','setItem','removeItem','clear','key','length'],
      sessionStorage: ['getItem','setItem','removeItem','clear','key','length'],
      console: ['log','error','warn','info','table','dir','clear','time','timeEnd','count'],
      JSON: ['stringify','parse'],
      Math: ['random','floor','ceil','round','abs','max','min','pow','sqrt','PI','trunc','sign'],
      Array: ['isArray','from','of'],
      Object: ['keys','values','entries','assign','freeze','create','defineProperty'],
      Number: ['parseInt','parseFloat','isNaN','isInteger','toFixed'],
      String: ['fromCharCode','fromCodePoint'],
      Date: ['now','parse','UTC'],
      Promise: ['all','race','resolve','reject','then','catch','finally'],
      classList: ['add','remove','toggle','contains','replace','item'],
      dataset: ['getAttribute','setAttribute','removeAttribute'],
      style: ['setProperty','getPropertyValue','removeProperty','display','color','background'],
      form: ['reset','submit','elements','checkValidity'],
      event: ['preventDefault','stopPropagation','target','currentTarget','key','keyCode','value','checked','type']
    };
    // generic instance methods (arrays, strings, elements)
    var JS_METHODS = [
      'push','pop','shift','unshift','splice','slice','concat','join','split','reverse','sort','map','filter',
      'reduce','forEach','find','findIndex','some','every','includes','indexOf','lastIndexOf','flat','flatMap','fill',
      'length','toLowerCase','toUpperCase','trim','replace','replaceAll','repeat','padStart','padEnd','startsWith',
      'endsWith','substring','charAt','toFixed','toLocaleString','toString','addEventListener','removeEventListener',
      'setAttribute','getAttribute','classList','appendChild','append','removeChild','remove','insertBefore','closest',
      'querySelector','querySelectorAll','focus','blur','innerHTML','innerText','textContent','value','checked',
      'children','parentElement','nextElementSibling','previousElementSibling','getBoundingClientRect','scrollIntoView'
    ];

    function propsHint(w, objName) {
      var list = JS_PROPS[objName] || JS_METHODS;
      var out = list.slice(0, 25).map(function (p) {
        return { text: p, displayText: p };
      });
      return { list: out, from: w.from, to: w.to };
    }

    function jsHint(cm, w) {
      // after a dot → suggest that object's properties (document., localStorage., console., …)
      var afterDot = w.left.match(/([A-Za-z_$][\w$]*)\.$/);
      if (afterDot) return propsHint(w, afterDot[1]);
      if (!w.word) return { list: [], from: w.from, to: w.to };
      var matches = prefixFilter(JS_WORDS, w.word, 15);
      // snippet suggestions (for…of, fetch, addEventListener, …)
      var snips = snippetFilter(JS_SNIPPETS, w.word, 6);
      // also include anyword from document with prefix only
      var any = [];
      try {
        if (CM.hint && CM.hint.anyword) {
          var aw = CM.hint.anyword(cm) || { list: [] };
          any = prefixFilter((aw.list || []).map(function(x){ return typeof x === 'string' ? x : (x.text || ''); }), w.word, 10);
        }
      } catch (e) {}
      var seen = {}, list = [];
      function add(arr) {
        for (var i = 0; i < arr.length; i++) {
          var t = typeof arr[i] === 'string' ? arr[i] : arr[i].text;
          if (!t || seen[t]) continue;
          seen[t] = 1;
          list.push({ text: t, displayText: t });
        }
      }
      add(matches); add(any);
      var out = list.slice(0, 18).map(function (x) { return { text: x.text, displayText: x.displayText || x.text }; });
      for (var s = 0; s < snips.length; s++) {
        out.push({
          text: snips[s].t,
          displayText: '⭐ ' + snips[s].d,
          hint: function (cm, data, completion) { insertCaret(cm, completion.text, data.from, data.to); }
        });
      }
      return { list: out, from: w.from, to: w.to };
    }

    function pyHint(cm, w) {
      var matches = prefixFilter(PY_WORDS, w.word, 15);
      return {
        list: matches.map(function(t){ return { text: t, displayText: t }; }),
        from: w.from, to: w.to
      };
    }

    CM.registerHelper('hint', 'ceSmart', function(cm) {
      var w = getWord(cm);
      // need at least 1 char for auto suggestions; allow empty only for manual Ctrl+Space
      var cur = cm.getCursor();
      var inner = cm.getModeAt(cur) || {};
      var innerName = (inner.name || inner.helperType || '').toLowerCase();
      var modeOpt = cm.getOption('mode');
      var top = (typeof modeOpt === 'string' ? modeOpt : (modeOpt && modeOpt.name) || '').toLowerCase();

      // HTML
      if (top.indexOf('html') !== -1 || top === 'htmlmixed' || innerName === 'xml' || innerName === 'html') {
        if (innerName === 'javascript' || innerName === 'json') return jsHint(cm, w);
        if (innerName === 'css') return cssHint(cm, w);
        // attribute context?
        var attr = htmlAttrHint(cm, w);
        if (attr && attr.list && attr.list.length && /<[^>]*$/.test(w.left) && /(?:\s|<\/?)[\w-]*$/.test(w.left) && !/<\/?[\w-]*$/.test(w.left.replace(/\s+[\w-]*$/, ''))) {
          // if whitespace before word inside tag, attrs
        }
        if (/<[\w-]*\s+[^>]*[\w-]*$/.test(w.left) && !/<\/?[\w-]*$/.test(w.left)) {
          return htmlAttrHint(cm, w) || { list: [], from: w.from, to: w.to };
        }
        // tag name after < or bare tag-like word
        if (/<\/?[\w-]*$/.test(w.left) || (/^[a-zA-Z][\w-]*$/.test(w.word) && w.word.length)) {
          return htmlTagHint(cm, w);
        }
        return htmlTagHint(cm, w);
      }
      if (top === 'css' || innerName === 'css') return cssHint(cm, w);
      if (top === 'javascript' || innerName === 'javascript') return jsHint(cm, w);
      if (top === 'python' || innerName === 'python') return pyHint(cm, w);
      // default: prefix filtered anyword-ish
      return jsHint(cm, w);
    });
  },

  showHints: function(id) {
    var inst = this.instances[id];
    if (!inst || !inst.cm || !window.CodeMirror) return;
    this._setupHints();
    try {
      inst.cm.showHint({
        hint: CodeMirror.hint.ceSmart,
        completeSingle: false,
        alignWithWord: true,
        closeCharacters: /[\s()\[\]{};:>,]/,
        closeOnUnfocus: true
      });
      this._setStatus(id, 'Suggestions open');
    } catch (e) {
      console.error(e);
      this._setStatus(id, 'Suggestions unavailable');
    }
  },

  _initCm: function(id) {
    var inst = this.instances[id];
    if (!inst || !window.CodeMirror) return;
    var host = document.getElementById(id + '_cmhost');
    if (!host) return;
    host.innerHTML = '';
    var cm = CodeMirror(host, {
      value: inst.values.html,
      mode: 'htmlmixed',
      theme: 'material-darker',
      lineNumbers: true,
      lineWrapping: inst.wordWrap,
      indentUnit: 2,
      tabSize: 2,
      indentWithTabs: false,
      readOnly: inst.readonly ? 'nocursor' : false,
      matchBrackets: true,
      autoCloseBrackets: true,
      autoCloseTags: true,
      styleActiveLine: true,
      foldGutter: true,
      gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
      hintOptions: { completeSingle: false, hint: function(cm){ CodeEditor._setupHints(); return CodeMirror.hint.ceSmart(cm); } },
      extraKeys: {
        'Ctrl-Space': function(cm) { CodeEditor._setupHints(); cm.showHint({ hint: CodeMirror.hint.ceSmart, completeSingle: false }); },
        'Cmd-Space': function(cm) { CodeEditor._setupHints(); cm.showHint({ hint: CodeMirror.hint.ceSmart, completeSingle: false }); },
        'Ctrl-Enter': function() { CodeEditor.run(id); },
        'Cmd-Enter': function() { CodeEditor.run(id); },
        'Ctrl-S': function(cm) { CodeEditor.saveDraft(id); return false; },
        'Cmd-S': function(cm) { CodeEditor.saveDraft(id); return false; },
        'Ctrl-F': 'findPersistent',
        'Cmd-F': 'findPersistent',
        'Ctrl-H': 'replace',
        'Cmd-Alt-F': 'replace',
        'Shift-Ctrl-F': 'replace',
        'Ctrl-/': 'toggleComment',
        'Cmd-/': 'toggleComment',
        'F11': function() { CodeEditor.toggleFullscreen(id); },
        'Tab': function(cm) {
          if (cm.somethingSelected()) { cm.indentSelection('add'); return; }
          // If hint menu open, let default handle
          if (cm.state.completionActive) return CodeMirror.Pass;
          // Simple Emmet-like expand for HTML: div.class#id
          try {
            if ((cm.getOption('mode') === 'htmlmixed' || cm.getOption('mode') === 'html')) {
              var cur = cm.getCursor();
              var line = cm.getLine(cur.line);
              var left = line.slice(0, cur.ch);
              var m = left.match(/([a-zA-Z][\w-]*)([.#][\w-]+)*$/);
              if (m && m[0] && m[0].length < 40 && !/\s$/.test(left)) {
                var exp = CodeEditor._expandEmmet(m[0]);
                if (exp) {
                  cm.replaceRange(exp.text, CodeMirror.Pos(cur.line, cur.ch - m[0].length), cur);
                  if (exp.cursor != null) {
                    var pos = cm.getCursor();
                    cm.setCursor(CodeMirror.Pos(pos.line, pos.ch - exp.cursor));
                  }
                  return;
                }
              }
            }
          } catch (e) {}
          cm.replaceSelection(cm.getOption('indentWithTabs') ? '\t' : Array(cm.getOption('indentUnit') + 1).join(' '), 'end', '+input');
        },
        'Ctrl-Alt-L': function() { CodeEditor.format(id); },
        'Shift-Alt-F': function() { CodeEditor.format(id); }
      }
    });
    cm.setSize('100%', '100%');
    cm.on('cursorActivity', function() {
      var c = cm.getCursor();
      var el = document.getElementById(id + '_status_cursor');
      if (el) el.textContent = 'Ln ' + (c.line + 1) + ', Col ' + (c.ch + 1);
    });
    cm.on('change', function() {
      inst.values[CodeEditor._mapTab(inst.activeTab)] = cm.getValue();
      if (inst.onChange) {
        try { inst.onChange(CodeEditor.getValue(id)); } catch (e) {}
      }
    });
    // Autocomplete on typing
    CodeEditor._setupHints();
    var hintTimer = null;
    cm.on('inputRead', function(cm, change) {
      if (!change || !change.text || !change.text[0]) return;
      var ch = change.text[0];
      var modeOpt2 = cm.getOption('mode');
      var topMode = (typeof modeOpt2 === 'string' ? modeOpt2 : (modeOpt2 && modeOpt2.name) || '').toLowerCase();
      var htmlLike = topMode.indexOf('html') !== -1 || topMode === 'xml';
      if (!/[a-zA-Z0-9_$]/.test(ch) && !(ch === '!' && htmlLike)) return;
      if (cm.state.completionActive) return;
      // require at least 1 character word
      var cur = cm.getCursor();
      var line = cm.getLine(cur.line) || '';
      var i = cur.ch;
      while (i > 0 && /[A-Za-z0-9_$-]/.test(line.charAt(i - 1))) i--;
      var typed = line.slice(i, cur.ch);
      if (!typed) return;
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function() {
        try {
          if (!CodeMirror.hint || !CodeMirror.hint.ceSmart) CodeEditor._setupHints();
          cm.showHint({
            hint: CodeMirror.hint.ceSmart,
            completeSingle: false,
            closeOnUnfocus: true,
            alignWithWord: true
          });
        } catch (e) {}
      }, 80);
    });
    // simple emmet-like expand on Tab for html when line looks like abbreviation - handled via hint
    inst.cm = cm;
    CodeEditor._setupHints();
    this._applyFont(id);
    cm.refresh();
  },

  _mapTab: function(tab) {
    if (tab === 'html') return 'html';
    if (tab === 'css') return 'css';
    if (tab === 'js') return 'js';
    if (tab === 'python') return 'python';
    if (tab === 'terminal') return 'terminal';
    return 'html';
  },
  _modeForTab: function(tab) {
    if (tab === 'html') return 'htmlmixed';
    if (tab === 'css') return 'css';
    if (tab === 'js') return 'javascript';
    if (tab === 'python') return 'python';
    if (tab === 'terminal') return null; // plain
    return 'htmlmixed';
  },
  _labelForTab: function(tab) {
    return ({ html: 'index.html', css: 'style.css', js: 'app.js', python: 'main.py', terminal: 'terminal' })[tab] || tab;
  },
  _langLabel: function(tab) {
    return ({ html: 'HTML', css: 'CSS', js: 'JavaScript', python: 'Python', terminal: 'Terminal' })[tab] || tab;
  },

  switchTab: function(id, tab) {
    var inst = this.instances[id];
    if (!inst) return;
    // save current
    if (inst.cm) {
      inst.values[this._mapTab(inst.activeTab)] = inst.cm.getValue();
    }
    inst.activeTab = tab;

    var root = document.getElementById(id);
    if (root) {
      root.querySelectorAll('.ce-tab').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('data-tab') === tab);
      });
    }

    var fileEl = document.getElementById(id + '_status_file');
    var modeEl = document.getElementById(id + '_status_mode');
    if (fileEl) fileEl.textContent = this._labelForTab(tab);
    if (modeEl) modeEl.textContent = this._langLabel(tab);

    if (inst.cm) {
      var val = inst.values[this._mapTab(tab)] || '';
      var mode = this._modeForTab(tab);
      inst.cm.setValue(val);
      inst.cm.setOption('mode', mode || 'text/plain');
      inst.cm.focus();
      inst.cm.refresh();
    } else {
      var fb = document.getElementById(id + '_fallback');
      if (fb) fb.value = inst.values[this._mapTab(tab)] || '';
    }

    // right pane behavior
    var preview = document.getElementById(id + '_preview');
    var frameWrap = document.getElementById(id + '_framewrap');
    var output = document.getElementById(id + '_output');
    var consolePanel = root ? root.querySelector('.ce-console-panel') : null;
    var label = document.getElementById(id + '_preview_label');

    if (tab === 'python' || tab === 'terminal') {
      if (frameWrap) frameWrap.style.display = 'none';
      if (consolePanel) consolePanel.style.display = 'none';
      if (output) output.style.display = 'block';
      if (label) label.textContent = tab === 'terminal' ? 'Terminal Output' : 'Python Output';
    } else {
      if (frameWrap) frameWrap.style.display = inst.previewOpen ? 'flex' : 'none';
      if (output) output.style.display = 'none';
      if (consolePanel) consolePanel.style.display = inst.consoleOpen ? 'flex' : 'none';
      if (label) label.textContent = 'Browser Preview';
    }
  },

  getValue: function(id) {
    var inst = this.instances[id] || { values: {} };
    if (inst.cm) {
      inst.values[this._mapTab(inst.activeTab)] = inst.cm.getValue();
    }
    return {
      mode: 'web',
      html: inst.values.html || '',
      css: inst.values.css || '',
      js: inst.values.js || '',
      python: inst.values.python || '',
      terminal: inst.values.terminal || '',
      code: inst.values.js || ''
    };
  },

  setValue: function(id, val) {
    var inst = this.instances[id];
    if (!inst) return;
    val = val || {};
    if (val.html != null) inst.values.html = String(val.html);
    if (val.css != null) inst.values.css = String(val.css);
    if (val.js != null) inst.values.js = String(val.js);
    if (val.code != null && val.js == null) inst.values.js = String(val.code);
    if (val.python != null) inst.values.python = String(val.python);
    if (val.terminal != null) inst.values.terminal = String(val.terminal);
    if (inst.cm) {
      inst.cm.setValue(inst.values[this._mapTab(inst.activeTab)] || '');
    }
  },

  run: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var val = this.getValue(id);

    if (inst.activeTab === 'terminal') {
      var out = document.getElementById(id + '_output');
      if (out) out.textContent = this._runTerminal(val.terminal || '');
      this._setStatus(id, 'Terminal finished');
      return;
    }
    if (inst.activeTab === 'python') {
      var outp = document.getElementById(id + '_output');
      if (!outp) return;
      var code = val.python || '';
      var prints = [];
      var re = /print\s*\(([\s\S]*?)\)/g, m;
      while ((m = re.exec(code))) {
        var arg = m[1].trim();
        if ((arg[0] === '"' && arg.slice(-1) === '"') || (arg[0] === "'" && arg.slice(-1) === "'")) prints.push(arg.slice(1, -1));
        else prints.push(arg);
      }
      outp.textContent = prints.length ? prints.join('\n') :
        'Code received.\nAdd print("...") to preview output.\n(Learning preview, not full Python runtime.)';
      this._setStatus(id, 'Python preview updated');
      return;
    }

    var iframe = document.getElementById(id + '_preview');
    var consoleEl = document.getElementById(id + '_console');
    if (consoleEl) consoleEl.textContent = '';
    if (!iframe) return;

    var html = val.html || '<!DOCTYPE html><html><body></body></html>';
    var css = val.css || '';
    var js = val.js || '';

    var bridge =
      '<script>(function(){\n' +
      'function send(type, args){ try{ parent.postMessage({source:"ce-preview",id:"' + id + '",type:type,args:args},"*"); }catch(e){} }\n' +
      '["log","info","warn","error"].forEach(function(m){\n' +
      '  var o=console[m]&&console[m].bind(console);\n' +
      '  console[m]=function(){\n' +
      '    var a=Array.prototype.slice.call(arguments).map(function(v){try{return typeof v==="object"?JSON.stringify(v):String(v);}catch(e){return String(v);}});\n' +
      '    send("console-"+m,a); if(o) o.apply(console,arguments);\n' +
      '  };\n' +
      '});\n' +
      'var _alert=window.alert.bind(window), _prompt=window.prompt.bind(window), _confirm=window.confirm.bind(window);\n' +
      'window.alert=function(msg){ send("alert",[String(msg)]); try{return _alert(msg);}catch(e){} };\n' +
      'window.prompt=function(msg,def){ var v; try{v=_prompt(msg,def);}catch(e){v=def||"";} if(v==null)v=""; send("prompt",[String(msg||""),String(v)]); return v; };\n' +
      'window.confirm=function(msg){ var ok=true; try{ok=_confirm(msg);}catch(e){ok=true;} send("confirm",[String(msg||""),ok?"OK":"Cancel"]); return ok; };\n' +
      'window.addEventListener("error",function(ev){ send("error",[ev.message||"Script error"]); });\n' +
      '})();<\/script>';

    var doc = html;
    if (!/<head/i.test(doc)) doc = '<!DOCTYPE html><html><head></head><body>' + doc + '</body></html>';
    if (css) {
      var safeCss = String(css).replace(/<\/style/gi, '<\\/style');
      if (/<\/head>/i.test(doc)) doc = doc.replace(/<\/head>/i, '<style>' + safeCss + '</style></head>');
      else doc = '<style>' + safeCss + '</style>' + doc;
    }
    if (/<\/head>/i.test(doc)) doc = doc.replace(/<\/head>/i, bridge + '</head>');
    else doc = bridge + doc;
    if (js) {
      var safeJs = String(js).replace(/<\/script/gi, '<\\/script');
      var jsBlock = '<script>try{\n' + safeJs + '\n}catch(err){console.error(err && err.message ? err.message : err);}<\/script>';
      if (/<\/body>/i.test(doc)) doc = doc.replace(/<\/body>/i, jsBlock + '</body>');
      else doc = doc + jsBlock;
    }
    try { iframe.srcdoc = doc; } catch (e) { console.error(e); }
    this._applyDevice(id);
    this._setStatus(id, 'Preview updated');
  },

  _runTerminal: function(scriptText) {
    var lines = String(scriptText || '').split(/\r?\n/);
    var out = [];
    out.push('$ terminal ready (learning simulator)');
    out.push('Tip: real project commands should also be run on your computer terminal.');
    out.push('');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line || line.charAt(0) === '#') continue;
      out.push('$ ' + line);
      var low = line.toLowerCase();
      if (low.indexOf('node -v') === 0) out.push('v20.11.0');
      else if (low.indexOf('npm -v') === 0) out.push('10.2.4');
      else if (low.indexOf('npm create vite') !== -1) out.push('✔ Project scaffolded\nNext: cd project && npm install && npm run dev');
      else if (low.indexOf('npx create-react-app') !== -1) out.push('✔ React app created');
      else if (low.indexOf('cd ') === 0) out.push('moved to ' + line.slice(3));
      else if (low === 'npm install' || low.indexOf('npm i') === 0) out.push('✔ install complete');
      else if (low === 'npm run dev' || low === 'npm start') out.push('Local: http://localhost:5173/');
      else if (low === 'npm run build') out.push('✔ build complete → dist/');
      else if (low === 'ls' || low === 'dir') out.push('index.html  style.css  app.js  package.json');
      else if (low === 'pwd') out.push('/home/student/project');
      else if (low === 'clear') { out = ['$ terminal cleared', '']; }
      else if (low.indexOf('echo ') === 0) out.push(line.slice(5));
      else if (low.indexOf('git ') === 0) out.push('git: command simulated (use real terminal for Git operations)');
      else out.push('command simulated: ' + line);
      out.push('');
    }
    return out.join('\n');
  },

  _appendConsole: function(id, type, args) {
    var el = document.getElementById(id + '_console');
    if (!el) return;
    var prefix = type === 'alert' ? 'alert> ' :
      type === 'prompt' ? 'prompt> ' :
      type === 'confirm' ? 'confirm> ' :
      (type === 'error' || type === 'console-error') ? 'error> ' :
      type === 'console-warn' ? 'warn> ' : 'log> ';
    el.textContent = (el.textContent ? el.textContent + '\n' : '') + prefix + (args || []).join(' ');
    el.scrollTop = el.scrollHeight;
    var inst = this.instances[id];
    var root = document.getElementById(id);
    var panel = root ? root.querySelector('.ce-console-panel') : null;
    if (panel && panel.style.display === 'none') {
      var btn = root.querySelector('.ce-tools-right .ce-btn:nth-child(2)');
      // soft nudge via status
      this._setStatus(id, 'Console has output — click Console');
    }
  },

  toggleConsole: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var root = document.getElementById(id);
    var panel = root ? root.querySelector('.ce-console-panel') : null;
    if (!panel) return;
    inst.consoleOpen = !inst.consoleOpen;
    // only show if not on terminal/python exclusive output mode, still allow
    panel.style.display = inst.consoleOpen ? 'flex' : 'none';
    this._setStatus(id, inst.consoleOpen ? 'Console open' : 'Console hidden');
  },

  _togglePreview: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    inst.previewOpen = !inst.previewOpen;
    var fw = document.getElementById(id + '_framewrap');
    if (fw) fw.style.display = inst.previewOpen ? 'flex' : 'none';
  },

  _applyDevice: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var fw = document.getElementById(id + '_framewrap');
    var iframe = document.getElementById(id + '_preview');
    if (!fw || !iframe) return;
    var w = inst.device || '100%';
    fw.style.justifyContent = w === '100%' ? 'stretch' : 'center';
    iframe.style.width = w;
    iframe.style.maxWidth = '100%';
    iframe.style.margin = '0 auto';
  },

  // Fullscreen: only when button clicked / F11
  toggleFullscreen: function(id) {
    var inst = this.instances[id];
    if (!inst || !inst.root) return;
    inst.fullscreen = !inst.fullscreen;
    inst.root.classList.toggle('ce-fullscreen', inst.fullscreen);
    document.body.classList.toggle('ce-fs-open', inst.fullscreen);
    var btn = inst.root.querySelector('.ce-btn-full');
    if (btn) btn.textContent = inst.fullscreen ? 'Exit Fullscreen' : 'Fullscreen';
    var self = this;
    var apply = function() {
      try {
        var root = inst.root;
        var body = root.querySelector('.ce-body');
        var editorPane = root.querySelector('.ce-editor-pane');
        var previewWrap = root.querySelector('.ce-preview-wrap');
        var cmHost = root.querySelector('.ce-cm-host');
        if (inst.fullscreen) {
          // Fill all leftover viewport under toolbar/status/hint
          var tb = root.querySelector('.ce-toolbar');
          var st = root.querySelector('.ce-statusbar');
          var hint = root.querySelector('.ce-hint');
          var used = (tb ? tb.offsetHeight : 0) + (st ? st.offsetHeight : 0) + (hint ? hint.offsetHeight : 0);
          var h = Math.max(200, window.innerHeight - used);
          if (body) {
            body.style.height = h + 'px';
            body.style.minHeight = h + 'px';
            body.style.flex = '1 1 auto';
          }
          if (editorPane) {
            editorPane.style.height = '100%';
            editorPane.style.minHeight = '0';
          }
          if (previewWrap) {
            previewWrap.style.height = '100%';
            previewWrap.style.minHeight = '0';
          }
          if (cmHost) {
            cmHost.style.height = '100%';
          }
          if (inst.cm) {
            inst.cm.setSize('100%', '100%');
            inst.cm.refresh();
          }
        } else {
          // restore normal mounted height
          if (body) {
            body.style.height = '';
            body.style.minHeight = '';
            body.style.flex = '';
          }
          if (editorPane) { editorPane.style.height = ''; editorPane.style.minHeight = ''; }
          if (previewWrap) { previewWrap.style.height = ''; previewWrap.style.minHeight = ''; }
          if (cmHost) cmHost.style.height = '';
          if (inst.cm) {
            inst.cm.setSize('100%', '100%');
            inst.cm.refresh();
          }
        }
      } catch (e) { console.error(e); }
      self._setStatus(id, inst.fullscreen ? 'Fullscreen on' : 'Fullscreen off');
    };
    // double rAF to wait for layout class apply
    requestAnimationFrame(function(){ requestAnimationFrame(apply); });
    // also on window resize while fullscreen
    if (inst.fullscreen) {
      inst._fsResize = function() {
        if (inst.fullscreen) apply();
      };
      window.addEventListener('resize', inst._fsResize);
    } else if (inst._fsResize) {
      window.removeEventListener('resize', inst._fsResize);
      inst._fsResize = null;
    }
  },

  cycleLayout: function(id) {
    var inst = this.instances[id];
    if (!inst || !inst.root) return;
    var order = ['split', 'editor', 'preview'];
    var i = order.indexOf(inst.layout);
    inst.layout = order[(i + 1) % order.length];
    inst.root.classList.remove('ce-layout-split', 'ce-layout-editor', 'ce-layout-preview');
    inst.root.classList.add('ce-layout-' + inst.layout);
    if (inst.cm) setTimeout(function() { inst.cm.refresh(); }, 40);
    if (inst.fullscreen) {
      var was = inst.fullscreen;
      // force size recompute
      inst.fullscreen = false;
      CodeEditor.toggleFullscreen(id);
    } else {
      this._setStatus(id, 'Layout: ' + inst.layout);
    }
    if (!inst.fullscreen) this._setStatus(id, 'Layout: ' + inst.layout);
  },

  toggleWrap: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    inst.wordWrap = !inst.wordWrap;
    if (inst.cm) inst.cm.setOption('lineWrapping', inst.wordWrap);
    var el = document.getElementById(id + '_status_wrap');
    if (el) el.textContent = 'Wrap: ' + (inst.wordWrap ? 'On' : 'Off');
  },

  changeFont: function(id, delta) {
    var inst = this.instances[id];
    if (!inst) return;
    inst.fontSize = Math.max(11, Math.min(22, (inst.fontSize || 14) + delta));
    this._applyFont(id);
  },
  _applyFont: function(id) {
    var inst = this.instances[id];
    if (!inst || !inst.root) return;
    inst.root.style.setProperty('--ce-font-size', (inst.fontSize || 14) + 'px');
    if (inst.cm) inst.cm.refresh();
  },

  _cmd: function(id, type) {
    var inst = this.instances[id];
    if (!inst || !inst.cm || !window.CodeMirror) return;
    if (type === 'find') CodeMirror.commands.findPersistent(inst.cm);
    if (type === 'replace') CodeMirror.commands.replace(inst.cm);
  },

  format: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var tab = inst.activeTab;
    var val = inst.cm ? inst.cm.getValue() : (inst.values[this._mapTab(tab)] || '');
    var formatted = val;
    try {
      if (tab === 'json') formatted = JSON.stringify(JSON.parse(val), null, 2);
      else formatted = this._softFormat(val, tab);
    } catch (e) {
      this._setStatus(id, 'Format failed: check syntax');
      return;
    }
    if (inst.cm) inst.cm.setValue(formatted);
    else inst.values[this._mapTab(tab)] = formatted;
    this._setStatus(id, 'Formatted');
  },
  _softFormat: function(code, tab) {
    // conservative indent formatter
    var lines = String(code).replace(/\t/g, '  ').split('\n');
    var out = [];
    var indent = 0;
    var openers = /[\{\[\(]\s*$/;
    var closers = /^\s*[\}\]\)]/;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].replace(/\s+$/g, '');
      var trim = line.trim();
      if (!trim) { out.push(''); continue; }
      if (closers.test(trim)) indent = Math.max(0, indent - 1);
      out.push(Array(indent * 2 + 1).join(' ') + trim);
      if (openers.test(trim) && !/^\s*\{\s*\}\s*$/.test(trim)) indent++;
      // html tags rough
      if (tab === 'html') {
        if (/^<\/\w+/.test(trim)) {
          // already decreased-ish
        } else if (/^<\w+[^>]*>$/.test(trim) && !/\/>$/.test(trim) && !/^<(br|hr|img|input|meta|link)\b/i.test(trim)) {
          // opener already handled if { style not applicable
        }
      }
    }
    return out.join('\n');
  },

  saveDraft: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var val = this.getValue(id);
    try {
      localStorage.setItem(inst.draftKey, JSON.stringify({ savedAt: Date.now(), value: val }));
      this._setStatus(id, 'Draft saved');
      if (window.Utils && Utils.showToast) Utils.showToast('Draft saved', 'success');
    } catch (e) {
      this._setStatus(id, 'Save failed');
    }
  },
  restoreDraft: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    try {
      var raw = localStorage.getItem(inst.draftKey);
      if (!raw) {
        this._setStatus(id, 'No draft found');
        if (window.Utils && Utils.showToast) Utils.showToast('No saved draft', 'info');
        return;
      }
      var data = JSON.parse(raw);
      this.setValue(id, data.value || {});
      this.switchTab(id, inst.activeTab);
      this._setStatus(id, 'Draft restored');
      if (window.Utils && Utils.showToast) Utils.showToast('Draft restored', 'success');
    } catch (e) {
      this._setStatus(id, 'Restore failed');
    }
  },

  downloadZip: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    var val = this.getValue(id);
    var doZip = function() {
      if (!window.JSZip) {
        // fallback: download current file only
        CodeEditor._downloadText(CodeEditor._labelForTab(inst.activeTab), inst.cm ? inst.cm.getValue() : '');
        return;
      }
      var zip = new JSZip();
      zip.file('index.html', val.html || '');
      zip.file('style.css', val.css || '');
      zip.file('app.js', val.js || '');
      if (inst.includePython) zip.file('main.py', val.python || '');
      zip.file('README.txt', 'Generated from Smart Learning Code Lab\nOpen index.html in a browser after linking style.css and app.js if needed.\n');
      zip.generateAsync({ type: 'blob' }).then(function(blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = (id || 'project') + '.zip';
        a.click();
        setTimeout(function() { URL.revokeObjectURL(a.href); }, 1500);
        CodeEditor._setStatus(id, 'ZIP downloaded');
      });
    };
    if (window.JSZip) doZip();
    else this.ensureLibs().then(doZip).catch(doZip);
  },
  _downloadText: function(filename, text) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text || ''], { type: 'text/plain' }));
    a.download = filename || 'file.txt';
    a.click();
  },

  copyCode: function(id) {
    if (window.Protect) {
      var allow = (Protect.canCopy && Protect.canCopy()) || (!Protect.canCopy && Protect.copyAllowed) || (window.Auth && Auth.isAdmin && Auth.isAdmin());
      if (!allow && Protect.copyAllowed === false) {
        if (window.Utils) Utils.showToast('Code copying is disabled by admin', 'warning');
        return;
      }
    }
    var inst = this.instances[id];
    var text = '';
    if (inst && inst.cm) text = inst.cm.getValue();
    else {
      var v = this.getValue(id);
      text = v.html + '\n\n' + v.css + '\n\n' + v.js;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function() {
        if (window.Utils) Utils.showToast('Copied', 'success');
        CodeEditor._setStatus(id, 'Copied');
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); if (window.Utils) Utils.showToast('Copied', 'success'); } catch (e) {}
      document.body.removeChild(ta);
    }
  },

  reset: function(id) {
    var inst = this.instances[id];
    if (!inst) return;
    if (!window.confirm('Reset editor to starter code? Unsaved changes will be lost.')) return;
    this.setValue(id, inst.defaults);
    this.switchTab(id, 'html');
    this.run(id);
    this._setStatus(id, 'Reset to starter');
  },

  showShortcuts: function(id) {
    var msg =
      'Ctrl+Enter  Run\n' +
      'Ctrl+S      Save draft\n' +
      'Ctrl+F      Find\n' +
      'Ctrl+H      Replace\n' +
      'Ctrl+/      Toggle comment\n' +
      'Ctrl+Space  Autocomplete\n' +
      'Shift+Alt+F Format\n' +
      'F11         Fullscreen\n' +
      'Esc         Exit fullscreen';
    if (window.Utils && Utils.alert) Utils.alert(msg.replace(/\n/g, '<br>'), 'Editor Shortcuts', 'info');
    else window.alert(msg);
  },

  _setStatus: function(id, msg) {
    var el = document.getElementById(id + '_status_msg');
    if (el) el.textContent = msg || '';
  },

  _bindDivider: function(id, divider, left, right) {
    var dragging = false;
    divider.addEventListener('mousedown', function(e) {
      e.preventDefault();
      dragging = true;
      document.body.classList.add('ce-resizing');
    });
    window.addEventListener('mousemove', function(e) {
      if (!dragging) return;
      var root = document.getElementById(id);
      if (!root) return;
      var body = root.querySelector('.ce-body');
      if (!body) return;
      var rect = body.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var min = 220;
      var max = rect.width - 220;
      x = Math.max(min, Math.min(max, x));
      var pct = (x / rect.width) * 100;
      left.style.flex = '0 0 ' + pct + '%';
      right.style.flex = '1 1 ' + (100 - pct) + '%';
      var inst = CodeEditor.instances[id];
      if (inst && inst.cm) inst.cm.refresh();
    });
    window.addEventListener('mouseup', function() {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove('ce-resizing');
    });
  },

  // Compatibility helpers used by lesson-app

  _expandEmmet: function(abbr) {
    if (!abbr || !/^[a-zA-Z]/.test(abbr)) return null;
    var tag = 'div', id = '', cls = [];
    var parts = abbr.split(/(?=[.#])/);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (p.charAt(0) === '.') cls.push(p.slice(1));
      else if (p.charAt(0) === '#') id = p.slice(1);
      else tag = p;
    }
    var voidTags = { img:1, br:1, hr:1, input:1, meta:1, link:1, source:1 };
    var attrs = '';
    if (id) attrs += ' id="' + id + '"';
    if (cls.length) attrs += ' class="' + cls.join(' ') + '"';
    if (voidTags[tag]) {
      return { text: '<' + tag + attrs + ' />', cursor: 0 };
    }
    var open = '<' + tag + attrs + '>';
    var text = open + '</' + tag + '>';
    return { text: text, cursor: ('</' + tag + '>').length };
  },

  modeForCourse: function(course) {
    course = (course || '').toLowerCase();
    if (course.indexOf('python') !== -1 || course.indexOf('data') !== -1) return 'web+python';
    return 'web';
  },
  extractStarterFromHtml: function(html) {
    if (!html) return '';
    try {
      var div = document.createElement('div');
      div.innerHTML = html;
      var code = div.querySelector('pre code') || div.querySelector('pre') || div.querySelector('code');
      var text = code ? (code.textContent || '') : '';
      if (text.length > 4000) text = text.slice(0, 4000) + '\n// ...';
      return text;
    } catch (e) { return ''; }
  },
  splitStarter: function(starter) {
    starter = starter || '';
    var out = { html: '', css: '', js: '', python: '' };
    if (!starter.trim()) return out;
    var s = starter.trim();
    if (/^\s*#|print\s*\(|def\s+\w+|import\s+\w+/.test(s) && s.indexOf('<') === -1) { out.python = s; return out; }
    if (/[{;}]/.test(s) && s.indexOf('<') === -1 && !/function|const |let |var |=>/.test(s)) { out.css = s; return out; }
    if ((/function|const |let |var |=>|console\.|document\./.test(s)) && s.indexOf('<') === -1) { out.js = s; return out; }
    if (/</.test(s)) {
      if (s.indexOf('<!DOCTYPE') === 0 || /<html/i.test(s)) out.html = s;
      else out.html = '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>Practice</title>\n</head>\n<body>\n' + s + '\n</body>\n</html>';
      return out;
    }
    out.html = s;
    return out;
  }
};

// Preview console bridge
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('message', function(ev) {
    var data = ev.data;
    if (!data || data.source !== 'ce-preview' || !data.id) return;
    if (window.CodeEditor && CodeEditor._appendConsole) {
      CodeEditor._appendConsole(data.id, data.type || 'log', data.args || []);
    }
  });
}
