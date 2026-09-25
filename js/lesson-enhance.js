// ============================================
// LESSON ENHANCER — definitions + topic-specific deeper content
// Fixes two things across every course:
//   1. every lesson shows a "📖 Key definitions" box for the terms it uses
//   2. the old generic "🔍 Deeper Understanding" block (identical in every
//      lesson and unrelated to the topic) is replaced with content that
//      actually matches that day's topic
// Loaded after lessons-data.js and before lesson-app.js.
// ============================================

var LessonEnhance = {
  brand: 'smart-learning',

  // ---- content library (course → { glossary, days }) ----
  library: {},

  // matches the old copied-and-pasted block
  GENERIC_RE: /<h3>[^<]*(?:Deeper Understanding|Going Deeper)[^<]*<\/h3>[\s\S]*?(?=<h3>|<div class="note-box">|$)/i,

  register: function (course, data) {
    this.library[course] = data;
  },

  info: function (course, day) {
    var c = this.library[course];
    if (!c || !c.days) return null;
    return c.days[String(day)] || c.days[day] || null;
  },

  buildDefinitions: function (course, day) {
    var c = this.library[course];
    var d = this.info(course, day);
    if (!c || !c.glossary || !d || !d.terms || !d.terms.length) return '';
    var rows = '';
    for (var i = 0; i < d.terms.length; i++) {
      var term = d.terms[i];
      var def = c.glossary[term];
      if (!def) continue;
      rows += '<li><strong>' + term + '</strong> — ' + def + '</li>';
    }
    if (!rows) return '';
    return '<div class="note-box lesson-defs"><strong>📖 Key definitions</strong>' +
      '<p style="margin:4px 0 6px;font-size:13px;">These are the words this lesson uses. Read them first — the rest of the lesson will make sense faster.</p>' +
      '<ul>' + rows + '</ul></div>';
  },

  buildDeeper: function (course, day) {
    var d = this.info(course, day);
    if (!d || !d.deeper) return '';
    var title = d.deeperTitle ? d.deeperTitle : 'Going deeper';
    return '<h3>🔎 ' + title + '</h3><p>' + d.deeper + '</p>';
  },

  // main entry: returns a copy of the lesson with the enhancements applied
  apply: function (course, day, lesson) {
    if (!lesson || !lesson.explanation) return lesson;
    if (lesson._enhanced) return lesson;
    var html = String(lesson.explanation);

    var deeper = this.buildDeeper(course, day);
    if (this.GENERIC_RE.test(html)) {
      html = deeper ? html.replace(this.GENERIC_RE, deeper)
                    : html.replace(this.GENERIC_RE, '');
    } else if (deeper) {
      // no generic block to replace — append before the closing goal box if present
      html += deeper;
    }

    var defs = this.buildDefinitions(course, day);
    if (defs && html.indexOf('lesson-defs') === -1 && html.indexOf('📖 Key definitions') === -1) {
      html = defs + html;
    }

    var out = {};
    for (var k in lesson) { if (Object.prototype.hasOwnProperty.call(lesson, k)) out[k] = lesson[k]; }
    out.explanation = html;
    out._enhanced = true;
    return out;
  }
};

if (typeof window !== 'undefined') window.LessonEnhance = LessonEnhance;

// ---------------- content library ----------------

(function () {
  LessonEnhance.register('HTML', {
    glossary: {
      'HTML': 'HyperText Markup Language — the language that gives a web page its structure and meaning.',
      'Markup language': 'A language that describes what content <em>is</em> (a heading, a paragraph, a list), unlike a programming language which describes actions.',
      'Tag': 'The written instruction in angle brackets, e.g. <code>&lt;p&gt;</code>. Most tags come in pairs: an opening tag and a closing tag.',
      'Element': 'A complete piece of HTML: the opening tag, the content, and the closing tag — e.g. <code>&lt;p&gt;Hello&lt;/p&gt;</code>.',
      'Attribute': 'Extra information written inside an opening tag, e.g. <code>href</code> in <code>&lt;a href="page.html"&gt;</code>.',
      'DOCTYPE': 'The line <code>&lt;!DOCTYPE html&gt;</code> which tells the browser to use modern HTML5 rules.',
      'Nesting': 'Placing elements inside other elements. Elements must close in the reverse order they were opened.',
      'DOM (Document Object Model)': 'The tree the browser builds from your HTML; each element becomes a node that CSS and JavaScript can work with.',
      'Anchor element (<a>)': 'The element that creates a clickable link to another page, section, file or address.',
      'href': 'The attribute that holds a link\'s destination (short for "hypertext reference").',
      'Relative path': 'A file address written relative to the current page, e.g. <code>about.html</code> or <code>images/logo.png</code>.',
      'Absolute path': 'A complete address including protocol and domain, e.g. <code>https://example.com/about.html</code>.',
      'alt text': 'A written description of an image. Screen readers read it aloud and search engines index it.',
      'Unordered list': 'A bulleted list created with <code>&lt;ul&gt;</code> and <code>&lt;li&gt;</code>.',
      'Ordered list': 'A numbered list created with <code>&lt;ol&gt;</code> and <code>&lt;li&gt;</code>.',
      'Table': 'A grid of data made of rows (<code>&lt;tr&gt;</code>) and cells (<code>&lt;td&gt;</code> / <code>&lt;th&gt;</code>).',
      'colspan / rowspan': 'Attributes that make one cell stretch across several columns or rows.',
      'Form': 'The element that collects information from a visitor and sends it somewhere for processing.',
      'Input': 'The element that accepts typed data — text, email, number, date, password, checkbox and more.',
      'label': 'The text tied to an input so users know what to type; connected with the input\'s <code>id</code>.',
      'name attribute': 'The name a form field is submitted under, e.g. <code>name="email"</code>.',
      'Semantic HTML': 'Choosing tags that describe meaning (<code>&lt;nav&gt;</code>, <code>&lt;article&gt;</code>) instead of generic <code>&lt;div&gt;</code>s.',
      'Accessibility': 'Building pages that everyone can use, including people using screen readers, keyboards or large text.',
      'Screen reader': 'Software that reads a page aloud for blind or low-vision users.',
      'ARIA': 'Extra attributes (like <code>aria-label</code>) that describe elements when plain HTML cannot.',
      'video element': 'The <code>&lt;video&gt;</code> tag that plays video directly in the browser without plugins.',
      'source element': 'A child tag of <code>&lt;video&gt;</code> or <code>&lt;audio&gt;</code> that offers one file format among several.',
      'canvas': 'A blank drawing surface in the page that you draw on with code.',
      'meta tag': 'An invisible tag in the <code>&lt;head&gt;</code> that describes the page to browsers, search engines and social platforms.',
      'viewport meta': 'The tag that makes a page scale correctly on phones: <code>width=device-width, initial-scale=1.0</code>.',
      'SEO': 'Search Engine Optimization — helping your page appear in search results for relevant searches.',
      'Open Graph': 'Meta tags that decide how your link looks when shared on WhatsApp, Facebook or LinkedIn.',
      'favicon': 'The small icon shown in the browser tab.',
      'Best practice': 'An accepted way of working that keeps code clean, fast and maintainable.',
      'lazy loading': 'Loading an image or frame only when it is about to enter the screen (<code>loading="lazy"</code>).',
      'defer / async': 'Attributes that stop a script from blocking the page while it loads.',
      'preload': 'Telling the browser to fetch an important file early (fonts, hero image).',
      'Wireframe': 'A simple box drawing of a page layout, made before writing any code.'
    },
    days: {
      1: {
        terms: ['HTML', 'Markup language', 'Tag', 'Element', 'Attribute', 'DOCTYPE', 'Nesting'],
        deeper: 'Everything else in web development stands on this lesson. The browser reads your tags, builds the <strong>DOM</strong> tree, and from then on CSS styles that tree while JavaScript changes it. If your structure is wrong, every later problem becomes harder to find — so the habit you are forming now (close your tags, keep your nesting tidy, give things meaning) is the habit that makes the rest of the course easy.'
      },
      2: {
        terms: ['Anchor element (<a>)', 'href', 'Relative path', 'Absolute path', 'alt text', 'Unordered list', 'Ordered list'],
        deeper: 'Links, images and lists are the three ingredients of almost every real page: navigation is a list of links, cards are lists of images with captions, menus are nested lists. Get the habit of writing <strong>relative paths</strong> now — it is the single mistake that breaks most students\' sites the moment they deploy to Vercel, because a path that works on your laptop must also work on the server.'
      },
      3: {
        terms: ['Table', 'colspan / rowspan'],
        deeper: 'Tables are for <em>data that belongs in rows and columns</em> — timetables, price comparisons, results. They are not for page layout, which is what CSS grid and flexbox are for. A screen reader announces a table as data ("row 2, column 3"), so using one purely for alignment makes your page confusing for blind users and hard for search engines to understand.'
      },
      4: {
        terms: ['Form', 'Input', 'label', 'name attribute'],
        deeper: 'Forms are the only place where your visitor gives you something: a registration, an order, an enquiry. Two details make or break them. First, <code>label</code> connected with <code>for</code> and <code>id</code>, so tapping the text focuses the field and screen readers announce it. Second, the <code>name</code> attribute — whatever you type there is the key your backend receives, so <code>name="email"</code> is why you can read <code>req.body.email</code> in the Backend course.'
      },
      5: {
        terms: ['Semantic HTML', 'Accessibility', 'Screen reader', 'ARIA'],
        deeper: 'Semantic tags are the same boxes with labels written on them. A blind student using a screen reader can jump straight to <code>&lt;nav&gt;</code> or <code>&lt;main&gt;</code>, but a page built from forty unnamed <code>&lt;div&gt;</code>s gives them nothing to navigate. The same structure helps Google understand which part of the page is the article and which is the sidebar — so accessibility and SEO are the same work done once.'
      },
      6: {
        terms: ['video element', 'source element', 'canvas'],
        deeper: 'Native media tags mean YouTube is no longer your only option: you can publish your own class recordings or client videos directly. The <code>&lt;source&gt;</code> children exist because browsers support different formats — offering MP4 and WebM covers almost everyone. Remember the practical part: video files are heavy, so compress them before uploading or your page will crawl on mobile data.'
      },
      7: {
        terms: ['meta tag', 'viewport meta', 'SEO', 'Open Graph', 'favicon'],
        deeper: 'The <code>&lt;head&gt;</code> is invisible to visitors but decides three very visible things: how your page ranks, how it looks when someone shares the link on WhatsApp, and whether it is usable on a phone. Test it today — paste your link into a WhatsApp chat to yourself and see which title, description and image appear. If the preview looks wrong, your Open Graph tags are missing.'
      },
      11: {
        terms: ['Best practice', 'lazy loading', 'defer / async', 'preload'],
        deeper: 'Performance is a feature your users feel but never see. On a phone on mobile data, an uncompressed 4MB photo does not look "high quality" — it looks broken while it loads. The three cheap wins you learned here (compress images, lazy-load below-the-fold media, keep scripts out of the critical path) often cut a page\'s load time by more than half with no design change at all.'
      },
      12: {
        terms: ['Wireframe'],
        deeper: 'Real projects are judged on structure, content and finish — not on how many tags you know. Professional habit: sketch the page on paper first (a wireframe), decide the sections and their order, then write the HTML top-to-bottom. You will write less code, and the parts that change later (a testimonial, a price) will be easy to find because they sit in their own labelled section.'
      }
    }
  });

  LessonEnhance.register('CSS', {
    glossary: {
      'CSS': 'Cascading Style Sheets — the language that controls how HTML looks: colour, spacing, size, layout and motion.',
      'Selector': 'The part of a CSS rule that decides which elements to style, e.g. <code>.card</code> or <code>#header h1</code>.',
      'Declaration': 'One property-and-value pair inside a rule, e.g. <code>color: red;</code>.',
      'Rule (ruleset)': 'A selector plus its declarations in braces: <code>p { color: red; }</code>.',
      'Specificity': 'The scoring system that decides which rule wins when two rules target the same element.',
      'Cascade': 'The order CSS applies rules in: importance, specificity, then source order.',
      'Inheritance': 'When a child element automatically takes properties (like font and colour) from its parent.',
      'Box model': 'The four layers of every element: content, padding, border and margin.',
      'padding': 'Space inside an element, between the content and its border.',
      'margin': 'Space outside an element, pushing other elements away.',
      'border': 'The line drawn around an element\'s padding box.',
      'box-sizing: border-box': 'A setting that makes width include padding and border, so sizes behave predictably.',
      'Typography': 'The design of text: font family, size, weight, line height and letter spacing.',
      'Contrast ratio': 'The measured difference between text and background colour; 4.5:1 is the accessibility minimum for body text.',
      'Flexbox': 'A layout system for arranging items along one line (a row or a column), with easy spacing and centring.',
      'Main axis / cross axis': 'In flexbox, the direction items flow (main) and the perpendicular direction (cross).',
      'justify-content': 'The flexbox property that distributes items along the main axis.',
      'align-items': 'The flexbox property that aligns items along the cross axis.',
      'Grid': 'A two-dimensional layout system with rows and columns.',
      'grid-template-columns': 'The grid property that defines how many columns a grid has and how wide each one is.',
      'fr unit': 'A fraction of the available space in a grid track.',
      'gap': 'The space between grid or flex items.',
      'Transition': 'A smooth change between two states of a property over a set duration.',
      'Animation / keyframes': 'A named sequence of style changes (<code>@keyframes</code>) that an element follows over time.',
      'transform': 'A property that moves, scales, rotates or skews an element without affecting the layout around it.',
      'Responsive design': 'Building one page that adapts to phones, tablets and desktops.',
      'Media query': 'A CSS block that applies styles only when conditions are met, e.g. <code>@media (max-width: 768px)</code>.',
      'Mobile first': 'Writing the phone layout first, then adding wider-screen rules on top.',
      'Breakpoint': 'The screen width at which your layout changes.',
      'Viewport units': 'Sizes based on the browser window: <code>vw</code>, <code>vh</code>, and the <code>dvh</code> variant for mobile toolbars.',
      'Custom property (CSS variable)': 'A reusable value stored on an element, e.g. <code>--primary: #FF6B00;</code>, used with <code>var(--primary)</code>.',
      'Pseudo-class': 'A selector for a state or position, e.g. <code>:hover</code>, <code>:focus</code>, <code>:nth-child(2)</code>.',
      'Pseudo-element': 'A selector for a part of an element you create with CSS, e.g. <code>::before</code>, <code>::placeholder</code>.',
      'Specificity war': 'The mess caused by fighting CSS with <code>!important</code> instead of writing clearer selectors.',
      'filter': 'A CSS effect that changes pixels: blur, brightness, grayscale, contrast, drop-shadow.',
      'blend mode': 'A rule for how two layers mix, e.g. <code>mix-blend-mode: multiply</code>.',
      'clip-path': 'A shape that cuts an element into a non-rectangular form.',
      'BEM': 'A naming convention (Block__Element--Modifier) that keeps class names readable and collision-free.',
      'Critical CSS': 'The small set of styles needed to render the top of the page immediately.'
    },
    days: {
      1: {
        terms: ['CSS', 'Selector', 'Rule (ruleset)', 'Declaration', 'Specificity', 'Cascade', 'Inheritance'],
        deeper: 'Selectors are how CSS finds elements, and specificity is how it decides which rule wins when two selectors target the same thing. When a style "does not work", the cause is almost never magic — open DevTools, click the element and read the Styles panel: crossed-out declarations show exactly which selector is beating yours. That one habit turns CSS from guesswork into detective work.'
      },
      2: {
        terms: ['Typography', 'Contrast ratio'],
        deeper: 'Colours, backgrounds and typography carry your brand more than any logo. Two practical rules: pick one font family (or two: headings + body) and set a type scale instead of random sizes; and check the contrast between text and its background — grey text on a white card looks elegant on your laptop and becomes unreadable in sunlight on a phone. Aim for at least 4.5:1 for body text, and use background colour to separate sections instead of adding more borders.'
      },
      3: {
        terms: ['Box model', 'padding', 'margin', 'border', 'box-sizing: border-box'],
        deeper: 'Nearly every "why is this element bigger than I set?" question is answered by the box model. Padding is inside the clickable area, margin is outside it, and <code>box-sizing: border-box</code> makes a 300px card actually measure 300px. Also watch <strong>margin collapsing</strong>: vertical margins of stacked elements merge, so use padding or gap when you want exact spacing.'
      },
      4: {
        terms: ['Flexbox', 'Main axis / cross axis', 'justify-content', 'align-items', 'gap'],
        deeper: 'Flexbox exists for one-dimensional problems: a nav bar, a row of cards, a footer, centring something dead-centre. Remember the axis rule — <code>justify-content</code> works along the row, <code>align-items</code> works across it, and switching <code>flex-direction: column</code> swaps them. Once that clicks, "centre this perfectly" stops being a struggle.'
      },
      5: {
        terms: ['Grid', 'grid-template-columns', 'fr unit', 'gap'],
        deeper: 'Grid is for two dimensions — a whole page skeleton with a header, sidebar, content and footer. The most useful modern line you will write is <code>grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))</code>: it gives you a responsive card grid with no media queries at all. Use Grid for the page and Flexbox inside the components.'
      },
      6: {
        terms: ['Transition', 'Animation / keyframes', 'transform'],
        deeper: 'Motion should guide attention, not perform. Keep interface feedback (hover, click) under 300ms so it feels instant, and animate <code>transform</code> and <code>opacity</code> rather than width/height — those two can be handled by the graphics chip, which keeps animation smooth on mid-range Android phones. Always respect users who ask for less motion with <code>@media (prefers-reduced-motion)</code>.'
      },
      7: {
        terms: ['Responsive design', 'Media query', 'Mobile first', 'Breakpoint', 'Viewport units'],
        deeper: 'Responsive design starts with the phone: write the mobile layout first, then use media queries to add larger-screen rules afterwards. Test at 360px, 768px and 1440px — and use real text, not "Lorem ipsum", because long course names break layouts that short placeholder text never reveals. If you only learn one breakpoint, make it 768px.'
      },
      8: {
        terms: ['Custom property (CSS variable)'],
        deeper: 'Custom properties are how a professional stylesheet stays consistent: define <code>--primary</code>, <code>--radius</code> and <code>--space</code> once, then use them everywhere. Change one line and the whole site updates. They also make dark mode cheap — swap the values inside a <code>[data-theme="dark"]</code> block instead of rewriting dozens of rules.'
      },
      9: {
        terms: ['Pseudo-class', 'Pseudo-element'],
        deeper: 'Pseudo-classes describe <em>state</em> and <em>position</em>; pseudo-elements create <em>parts</em>. The one you must never skip is <code>:focus-visible</code> — keyboard users need to see where they are, and removing focus outlines is the most common accessibility mistake in student projects. Use <code>::before</code>/<code>::after</code> for decoration (icons, underlines) so you do not pollute your HTML with empty spans.'
      },
      10: {
        terms: ['filter', 'blend mode', 'clip-path'],
        deeper: 'These tools are polish, and they belong at the end of a project, not the start. A blurred backdrop or a clipped shape can make a hero section feel modern — but if it hides text contrast or breaks on an older Android browser, the page loses more than it gained. Always check text remains readable with the effect applied.'
      },
      11: {
        terms: ['BEM', 'Specificity war', 'Critical CSS'],
        deeper: 'CSS architecture and best practices are what keep a 3,000-line stylesheet maintainable: one naming convention, one place for values (your variables), and rules ordered by page structure. If you find yourself writing <code>!important</code>, stop and fix the selector instead — every <code>!important</code> makes the next change harder. Keep the styles needed for the top of the page small so the first paint is quick.'
      },
      12: {
        terms: ['Breakpoint'],
        deeper: 'The final project is where design and code meet: wireframe, build the mobile layout, add breakpoints, then polish states (hover, focus, empty). Test on a real phone before you submit, compress every image, and deploy. A tidy, honest, responsive site scores far higher than an ambitious broken one.'
      }
    }
  });


})();

(function () {
  LessonEnhance.register('JavaScript', {
    glossary: {
      'JavaScript': 'The programming language of the web — it makes pages respond, calculate, store and change.',
      'Statement': 'A single instruction in JavaScript, e.g. <code>let x = 5;</code>.',
      'Variable': 'A named container that stores a value so you can use it again later, e.g. <code>let age = 20;</code>.',
      'let': 'Declares a variable whose value can be changed later.',
      'const': 'Declares a variable whose value cannot be reassigned (use it by default).',
      'var': 'The old way to declare a variable; it ignores block scope, so avoid it in new code.',
      'Data type': 'The kind of value a variable holds: string, number, boolean, null, undefined, object, array.',
      'string': 'Text inside quotes, e.g. <code>"Hello"</code>.',
      'number': 'A numeric value, e.g. <code>42</code> or <code>3.5</code> — no quotes.',
      'boolean': 'A value that is only ever <code>true</code> or <code>false</code>.',
      'null / undefined': '<code>null</code> is an intentional "no value"; <code>undefined</code> means a value was never set.',
      'Template literal': 'A string written with backticks that can insert variables: <code>`Hello ${name}`</code>.',
      'Operator': 'A symbol that performs an action on values, e.g. <code>+</code>, <code>===</code>, <code>&amp;&amp;</code>.',
      'Condition (conditional statement)': 'A question in code with a true or false answer that decides which block of code runs.',
      'if statement': 'Runs a block of code <em>only if</em> its condition is true: <code>if (age &gt; 18) { ... }</code>.',
      'else': 'The block that runs when the <code>if</code> condition is false — the "otherwise" branch.',
      'else if': 'Adds another condition to test when the first is false; JavaScript checks them in order, top to bottom.',
      'switch statement': 'A cleaner way to compare one value against many exact cases, with an optional <code>default</code> for "none matched".',
      'Ternary operator': 'A one-line if/else that <em>produces a value</em>: <code>condition ? valueIfTrue : valueIfFalse</code>.',
      'Comparison operators': 'Symbols that compare two values and return true or false: <code>===</code>, <code>!==</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.',
      '=== (strict equality)': 'True only when the values <em>and</em> the data types are the same. Prefer it over <code>==</code>.',
      '== (loose equality)': 'Compares values after converting types, so <code>"5" == 5</code> is true. This causes bugs — use <code>===</code>.',
      'Logical operators': '<code>&amp;&amp;</code> (AND, both must be true), <code>||</code> (OR, at least one true), <code>!</code> (NOT, reverses a boolean).',
      'truthy / falsy': 'Values that behave like true (most values) or false (<code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>, <code>false</code>) inside a condition.',
      'Function': 'A reusable block of code that runs when you call it; it can accept inputs and return an output.',
      'Parameter / argument': 'A parameter is the placeholder in the function definition; an argument is the real value you pass in when calling it.',
      'return': 'The keyword that sends a value back out of a function and stops it running.',
      'Arrow function': 'A shorter way to write a function: <code>const add = (a, b) =&gt; a + b;</code>',
      'DOM': 'The live, editable model of the page that JavaScript can read and change.',
      'Event': 'Something that happens in the page — a click, a key press, a form submit, a scroll.',
      'Event listener': 'Code attached to an element that waits for an event and runs a function when it happens.',
      'querySelector': 'Finds the first element matching a CSS selector, e.g. <code>document.querySelector(".card")</code>.',
      'classList': 'The object used to add, remove or toggle classes on an element: <code>el.classList.toggle("active")</code>.',
      'textContent / innerHTML': '<code>textContent</code> sets plain text safely; <code>innerHTML</code> inserts HTML (never use it with user input).',
      'localStorage': 'Browser storage that keeps data after the page is closed; values are stored as strings.',
      'Array': 'An ordered list of values, e.g. <code>["HTML", "CSS"]</code>, accessed by index starting at 0.',
      'Object': 'A collection of labelled values, e.g. <code>{ name: "Amina", age: 20 }</code>.',
      'Callback function': 'A function passed to another function to be run later, e.g. inside <code>addEventListener</code>.',
      'Array method': 'A built-in function on arrays: <code>map</code>, <code>filter</code>, <code>forEach</code>, <code>find</code>, <code>reduce</code>…',
      'Template for validation': 'Checking that user input is complete and in the right format before accepting it.',
      'Promise': 'An object that represents a future value — either resolved (success) or rejected (failure).',
      'async / await': 'A way to write asynchronous code that reads like normal top-to-bottom code.',
      'fetch()': 'The built-in function that requests data from a URL or API.',
      'JSON': 'A text data format that JavaScript can parse into objects and stringify back to text.',
      'Error handling (try/catch)': 'Running risky code inside <code>try</code> and dealing with failures in <code>catch</code> instead of crashing.'
    },
    days: {
      1: {
        terms: ['JavaScript', 'Variable', 'let', 'const', 'Data type', 'string', 'number', 'boolean', 'null / undefined', 'Template literal'],
        deeper: 'Variables are labelled boxes in memory, and the type of value in the box decides what you are allowed to do with it. Use <code>const</code> by default and <code>let</code> only when the value genuinely changes — that single habit prevents a whole family of bugs where a value silently becomes something else halfway down your code.'
      },
      2: {
        terms: ['Condition (conditional statement)', 'if statement', 'else', 'else if', 'switch statement', 'Ternary operator', 'Comparison operators', '=== (strict equality)', '== (loose equality)', 'Logical operators', 'truthy / falsy'],
        deeper: 'A condition is simply a question whose answer is <code>true</code> or <code>false</code>: <code>if</code> runs code when the answer is true, <code>else</code> is the otherwise branch, and <code>else if</code> lets you test further questions in order. Use <code>switch</code> when one value must be compared against several exact cases (grades, menu options, days of the week), and the ternary <code>? :</code> when you only need to choose between two values inside a line. Always compare with <code>===</code>: <code>==</code> converts types first, which is why <code>"5" == 5</code> is true and your validation silently passes bad input.'
      },
      3: {
        terms: ['Function', 'Parameter / argument', 'return', 'Arrow function', 'DOM', 'Event', 'Event listener', 'querySelector', 'Callback function'],
        deeper: 'This is the day the page becomes interactive: a function is the work, an event is the trigger, and a listener is the connection between them. The mental model that unlocks everything else is: <em>find the element → listen for something → run a function that changes something</em>. Almost every feature in the rest of this course is that same three-step pattern repeated.'
      },
      4: {
        terms: ['DOM', 'Event listener', 'localStorage'],
        deeper: 'The counter app looks small but it contains the whole loop of interactive development: state (the number), an event (the click), a function (increase/decrease), and a render step (write the new value to the page). Name those four things out loud while you build it — you will reuse this exact structure in counters, carts, quizzes and dashboards.'
      },
      5: {
        terms: ['classList', 'Event listener'],
        deeper: 'Show-more toggles teach you that interfaces are mostly <em>states</em>, not new pages. You are not rebuilding the DOM — you are toggling a class and letting CSS decide how that state looks. Once you think in states (open/closed, active/inactive, dark/light), building UI becomes much faster.'
      },
      6: {
        terms: ['Object', 'Function', 'Template literal'],
        deeper: 'The Date object is your first encounter with a built-in JavaScript object with methods of its own (<code>getHours()</code>, <code>toLocaleDateString()</code>). Reading its documentation instead of memorising it is the real skill here: professionals look up the same methods every week.'
      },
      7: {
        terms: ['localStorage', 'classList'],
        deeper: 'Dark mode combines two ideas you have now met: toggling a class, and remembering a choice with <code>localStorage</code>. This "remember what the user chose" pattern is how carts, language settings and unfinished forms survive a page refresh — a small feature that makes a site feel professional.'
      },
      8: {
        terms: ['Template for validation', 'Event listener', 'textContent / innerHTML', 'truthy / falsy'],
        deeper: 'Validation is the first place your code protects real people from mistakes: empty fields, missing "@" in an email, passwords that do not match. The pattern is always the same — read the value, test the rule, show a message next to the field, and only allow submission when everything passes. Never trust the browser alone once you reach the Backend course: the server must check again.'
      },
      9: {
        terms: ['classList', 'Event listener'],
        deeper: 'The hamburger menu is a lesson in thinking about the user\'s device: on a phone the links must hide behind a button, on a laptop they should be visible. You achieve it with one class, one toggle and CSS media queries — no separate mobile site. Also handle the friendly details: close the menu when a link is clicked, and keep the button big enough to tap.'
      },
      10: {
        terms: ['DOM', 'Array method', 'Callback function', 'Object'],
        deeper: 'This is the technique behind everything you see on real websites: data in an array, then a loop that builds the HTML. <code>createElement</code> plus <code>appendChild</code> is safer than string concatenation because it cannot break your markup, and <code>map()</code> is the standard way to turn a list of data into a list of elements. Practise it until you can build a card list from an array without looking anything up.'
      },
      11: {
        terms: ['Promise', 'async / await', 'fetch()', 'JSON', 'Error handling (try/catch)'],
        deeper: 'Asynchronous code exists because the network is slow and unpredictable. <code>fetch</code> returns a promise, <code>await</code> pauses your function until the answer arrives, and <code>try/catch</code> keeps a failed request from breaking the whole page. Always show the user three states — loading, success, error — because a spinner that never ends is the most common student bug in API projects.'
      },
      12: {
        terms: ['Function', 'Event listener', 'DOM'],
        deeper: 'The final project brings the pieces together as one small application: open a form in a new window, validate it, save what the user typed, and confirm success. Build it in the order a professional would — structure first, then behaviour, then polish — and test it on a phone, because that is where your pop-out form will mostly be used.'
      }
    }
  });

  LessonEnhance.register('React', {
    glossary: {
      'React': 'A JavaScript library for building user interfaces out of reusable components.',
      'Component': 'A reusable piece of UI written as a function that returns JSX.',
      'JSX': 'HTML-like syntax inside JavaScript that React converts into elements.',
      'Props': 'The values passed into a component from its parent; props are read-only.',
      'State': 'Data a component owns and can change, which triggers a re-render when it changes.',
      'useState': 'The React hook that creates a piece of state and a function to update it.',
      'Hook': 'A special React function (starting with "use") that gives a component extra abilities.',
      'Re-render': 'React running your component again to update the screen after state or props change.',
      'Key prop': 'A unique identifier React needs on each item in a rendered list.',
      'useEffect': 'A hook for side effects: fetching data, timers, subscriptions, updating the title.',
      'Dependency array': 'The second argument of <code>useEffect</code> that decides when the effect re-runs.',
      'Side effect': 'Anything a component does outside rendering: network requests, timers, DOM access.',
      'React Router': 'The library that gives a single-page app multiple URLs and pages.',
      'Route / Link': 'A route maps a URL to a component; <code>&lt;Link&gt;</code> navigates without reloading.',
      'Context API': 'React\'s built-in way to share data with many components without prop drilling.',
      'Prop drilling': 'Passing props down through several components that do not need them themselves.',
      'Custom hook': 'Your own reusable hook that wraps logic, e.g. <code>useFetch()</code>.',
      'useReducer': 'A hook for complex state logic, using actions and a reducer function.',
      'Controlled component': 'A form input whose value is controlled by React state.',
      'Uncontrolled component': 'A form input that keeps its own value, read through a ref.',
      'Memoisation': 'Caching a computed result so expensive work is not repeated (<code>useMemo</code>, <code>memo</code>).',
      'Lazy loading (React)': 'Loading a component only when it is needed (route-based code splitting).',
      'Error boundary': 'A component that catches errors in its children and shows a fallback UI.',
      'Suspense': 'A React component that shows a fallback while something loads.',
      'Strict mode': 'A development wrapper that highlights risky patterns by double-running effects.',
      'Build tool (Vite)': 'The tool that runs a development server and bundles your app for production.'
    },
    days: {
      1: { terms: ['React', 'Component', 'JSX', 'Build tool (Vite)'], deeper: 'The shift in React is this: you stop writing pages and start writing components — small functions that describe a piece of interface. JSX is the bridge: it looks like HTML but it is JavaScript, which is why you write <code>className</code> instead of <code>class</code> and wrap expressions in braces.' },
      2: { terms: ['Props', 'Component', 'Key prop'], deeper: 'Props make a component reusable: one <code>Card</code> component, many cards with different data. When you render a list, give every item a stable <code>key</code> — without it React cannot tell which item moved or changed, and you meet strange update bugs that are very hard to debug.' },
      3: { terms: ['State', 'useState', 'Re-render'], deeper: 'State is memory that belongs to a component. When you change it, React re-runs your function and updates the screen for you — you never edit the DOM by hand. The golden rule: never mutate state directly (<code>items.push()</code>), always create a new value (<code>setItems([...items, item])</code>), otherwise React will not notice the change.' },
      4: { terms: ['useEffect', 'Dependency array', 'Side effect', 'Promise', 'fetch()'], deeper: 'A component should be a pure description of the UI, so anything with a side effect (fetching, timers, subscriptions) belongs in <code>useEffect</code>. The dependency array is the whole craft: <code>[]</code> runs once on mount, <code>[id]</code> re-runs when the id changes, and forgetting to clean up timers or listeners causes the leaks and double requests that confuse beginners most.' },
      5: { terms: ['React Router', 'Route / Link'], deeper: 'A single-page app still needs real URLs so people can bookmark and share a page, and so the back button behaves. That is all React Router does: watch the address bar and render the matching component. Always add a catch-all "*" route so a wrong URL shows a friendly 404 instead of a blank screen.' },
      6: { terms: ['Context API', 'Prop drilling'], deeper: 'Reach for context when several distant components need the same thing — the logged-in user, a theme, a cart. It is not a replacement for props: if only one level needs the value, pass it as a prop. Context becomes valuable exactly when prop drilling starts to hurt.' },
      7: { terms: ['Custom hook', 'useReducer', 'Hook'], deeper: 'Custom hooks are how React developers avoid repeating themselves: if two components need the same logic (fetching, form handling, local storage), extract it into a <code>use…</code> function. <code>useReducer</code> is the better tool when state has many moving parts and transitions you want to name explicitly, like a checkout or a quiz engine.' },
      8: { terms: ['Controlled component', 'Uncontrolled component', 'State'], deeper: 'In a controlled form, React state is the single source of truth — the input shows exactly what the state says, which makes validation and conditional buttons easy. Choose one approach per form and stay consistent; mixing controlled inputs with refs is where "my input will not type" bugs come from.' },
      9: { terms: ['Memoisation', 'Lazy loading (React)', 'Re-render'], deeper: 'Performance work should start with measurement, not guesswork. Most slow React screens are caused by rendering too much too often — a list re-rendering on every keystroke — not by needing more memoisation. Profile first, then apply <code>memo</code>, <code>useMemo</code> or code splitting to the actual bottleneck.' },
      10: { terms: ['Error boundary', 'Suspense', 'Lazy loading (React)'], deeper: 'Real users have bad connections and old devices, so an app that shows a blank white screen when something fails feels broken forever. Error boundaries turn a crash into a friendly message and a retry button, and Suspense keeps the interface responsive while heavy code loads in the background.' },
      11: { terms: ['State', 'useState', 'Key prop', 'Controlled component'], deeper: 'The todo app is the smallest complete CRUD application: create, read, update (toggle), delete — all against an array in state. Build it once with plain state, then again with the logic in a custom hook, and you will understand why professionals separate "how the data changes" from "how it looks".' },
      12: { terms: ['Component', 'Props', 'State', 'Build tool (Vite)'], deeper: 'The final project is where the whole stack meets: React talks to your backend API, shows loading and error states, and handles a form submission properly. Ship it: run the production build, deploy it, and test the real URL on a phone — an app that only works on your laptop is not finished.' }
    }
  });

  LessonEnhance.register('Backend', {
    glossary: {
      'Backend': 'The server-side part of an application: it stores data, applies rules and answers requests.',
      'Client / server': 'The client is the browser asking for something; the server is the program that answers.',
      'Request / response': 'A request is the message sent to a server; the response is the message sent back.',
      'HTTP method': 'The type of request: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).',
      'Status code': 'A number describing the result: 200 OK, 201 created, 400 bad input, 401 unauthorized, 404 not found, 500 server error.',
      'Node.js': 'A program that runs JavaScript outside the browser, so you can write your backend in the same language as your frontend.',
      'npm': 'The package manager for Node.js — it installs libraries and records them in <code>package.json</code>.',
      'package.json': 'The file that describes your project: its name, scripts and dependencies.',
      'Module': 'A separate JavaScript file whose contents you import with <code>require()</code> or <code>import</code>.',
      'require / export': 'The older CommonJS way of importing a module and sharing values from one.',
      'File System (fs) module': 'Node\'s built-in tool for reading, writing and deleting files on the server.',
      'Synchronous / asynchronous': 'Synchronous code blocks until it finishes; asynchronous code continues and handles the result later.',
      'Server': 'A program that listens on a port and answers requests, e.g. with Node\'s <code>http.createServer</code>.',
      'Port': 'The numbered door a server listens on, e.g. 3000 in <code>localhost:3000</code>.',
      'Endpoint': 'A specific URL a server answers, e.g. <code>GET /api/courses</code>.',
      'API': 'Application Programming Interface — a defined way for programs to talk to each other.',
      'REST API': 'An API built around resources and HTTP methods (GET /courses, POST /courses…).',
      'Express.js': 'A popular Node framework that makes routing, middleware and JSON handling much shorter to write.',
      'Route (Express)': 'A rule that matches a method and path to a function: <code>app.get("/courses", handler)</code>.',
      'Middleware': 'A function that runs between request and response — logging, parsing, authentication, error handling.',
      'Static files': 'Files served as-is (CSS, JS, images), usually from a <code>public</code> folder.',
      'CORS': 'The browser rule that decides whether your frontend on one domain may call an API on another.',
      'MongoDB': 'A document database that stores records as JSON-like objects instead of tables.',
      'Collection / document': 'In MongoDB, a collection holds documents — the equivalent of a table holding rows.',
      'Mongoose': 'A library that describes MongoDB data with schemas and gives you helpful methods to read and write it.',
      'Schema': 'A definition of what a document may contain: fields, types, required rules.',
      'Model': 'A Mongoose object built from a schema, used to query and save documents.',
      'CRUD': 'Create, Read, Update, Delete — the four basic things an app does with data.',
      'JSON': 'The text format used to send data between client and server.',
      'route parameter': 'A variable part of a URL, e.g. <code>/courses/:id</code>, read as <code>req.params.id</code>.',
      'Environment variable': 'A value kept outside your code (in a <code>.env</code> file) such as database passwords and API keys.',
      'Deployment': 'Putting your backend on a server so the world can reach it (Render, Railway, Vercel…).'
    },
    days: {
      1: { terms: ['Backend', 'Client / server', 'Request / response', 'API'], deeper: 'Think of the backend as the kitchen of a restaurant: customers (browsers) never go in, they order through a waiter (the API) and receive a plate (the response). Everything you build later in this course is one of three jobs — store data safely, apply the rules, or answer a request quickly.' },
      2: { terms: ['Node.js', 'npm', 'package.json', 'Module'], deeper: 'Node.js took JavaScript out of the browser and gave it tools to touch files, networks and databases. Because your frontend is already JavaScript, you now use one language, one editor and one mental model for the whole application — that is the real reason Node became the default choice for web backends.' },
      3: { terms: ['Module', 'require / export'], deeper: 'Modules are how you stop writing one giant file. One file, one responsibility: a database file, a routes file, a helpers file. When something breaks in six months, you will be grateful that the email logic lives in exactly one place.' },
      4: { terms: ['File System (fs) module', 'Synchronous / asynchronous'], deeper: 'Reading and writing files is your first taste of Node\'s superpower — persistent data on the server rather than in the user\'s browser. Use the async versions in real projects so a slow disk does not freeze every other request your server is handling.' },
      5: { terms: ['Server', 'Port', 'Status code', 'HTTP method'], deeper: 'Building a server with the bare <code>http</code> module shows you what frameworks hide: parsing URLs, setting status codes and content types by hand. Understanding this once makes Express feel like a gift rather than magic, and it makes debugging broken API responses much easier.' },
      6: { terms: ['Express.js', 'Route (Express)', 'Endpoint', 'Middleware'], deeper: 'Express is just the http module with the repetitive parts removed: routes read like sentences (<code>app.get("/api/courses", …)</code>) and middleware lets you add behaviour to every request. From here on, almost every backend feature you build is a route plus a database call.' },
      7: { terms: ['Middleware', 'Static files', 'CORS'], deeper: 'Middleware is the assembly line of a web request: parsing JSON, allowing other domains to call you, logging what happened, and catching errors at the end. Order matters — middleware runs top to bottom, so authentication must sit before the route that needs it.' },
      8: { terms: ['MongoDB', 'Collection / document', 'CRUD'], deeper: 'MongoDB is a document database: it stores objects that look like the JavaScript you already write, which is why it pairs so well with Node. The mental shift from spreadsheets is that each document can hold nested data (an order with its items inside), so you fetch the whole thing in one read.' },
      9: { terms: ['Mongoose', 'Schema', 'Model', 'CRUD'], deeper: 'Mongoose turns "anything can be stored" into "only sensible data can be stored". Your schema is the rules of your application written once — required fields, types, defaults — so bad data is rejected before it reaches the database instead of breaking your frontend weeks later.' },
      10: { terms: ['REST API', 'Endpoint', 'CRUD', 'Status code'], deeper: 'A REST API is a contract: for each resource there are a few standard verbs, and the shape of the JSON is predictable. Follow the conventions (GET /courses, POST /courses, DELETE /courses/:id, correct status codes) and your API can be used by a React app, a mobile app or another backend without changing anything.' },
      11: { terms: ['Environment variable', 'Deployment'], deeper: 'Secrets belong in environment variables, never in your code or on GitHub — a leaked database password or API key is a real, expensive incident. This lesson is also where you prepare for deployment: a backend that only runs on localhost has not shipped yet.' },
      12: { terms: ['Deployment', 'REST API', 'Environment variable', 'CORS'], deeper: 'The final project is the whole stack in one place: a React frontend talking to your API, reading and writing real data, with secrets in environment variables and proper error handling. Deploy both parts, put the live links in your README, and this project becomes the strongest line on your CV.' }
    }
  });

  LessonEnhance.register('Python', {
    glossary: {
      'Python': 'A readable, general-purpose programming language used for automation, data, web backends and AI.',
      'Variable': 'A name that stores a value, e.g. <code>name = "Amina"</code>.',
      'Data type': 'The kind of value stored: <code>str</code> (text), <code>int</code>, <code>float</code>, <code>bool</code>, <code>list</code>, <code>tuple</code>, <code>dict</code>, <code>set</code>.',
      'Indentation': 'The spaces at the start of a line; in Python they define which block a line belongs to — they are part of the syntax.',
      'Operator': 'A symbol that works on values: <code>+</code>, <code>-</code>, <code>=</code>, <code>==</code>, <code>&gt;</code>, <code>and</code>, <code>or</code>, <code>not</code>.',
      'Condition': 'An expression that is either True or False and controls which code runs.',
      'if / elif / else': '<code>if</code> runs a block when the condition is True; <code>elif</code> tests another condition when it is not; <code>else</code> is the fallback.',
      'Loop': 'Code that repeats: <code>for</code> runs once per item, <code>while</code> runs until a condition becomes false.',
      'list': 'An ordered, changeable collection written with square brackets: <code>[1, 2, 3]</code>.',
      'tuple': 'An ordered, unchangeable collection written with round brackets: <code>(1, 2, 3)</code>.',
      'dict (dictionary)': 'A collection of key–value pairs: <code>{"name": "Amina", "age": 20}</code>.',
      'set': 'An unordered collection of unique values: <code>{1, 2, 3}</code>.',
      'Index': 'The position of an item in a sequence, starting at 0.',
      'Slicing': 'Taking part of a sequence: <code>items[1:4]</code>.',
      'Function': 'A reusable block of code defined with <code>def</code> and run when you call it.',
      'return': 'The keyword that sends a value back from a function.',
      'Argument / parameter': 'The value you pass into a function (argument) and the name that receives it (parameter).',
      'Scope': 'The part of a program where a variable exists and can be used.',
      'File handling': 'Opening, reading, writing and closing files with <code>open()</code> and <code>with</code>.',
      'Exception': 'An error that interrupts the program, e.g. <code>FileNotFoundError</code>.',
      'try / except': 'Running risky code in <code>try</code> and handling the error in <code>except</code> instead of crashing.',
      'Module': 'A Python file you import to reuse its code, e.g. <code>import math</code>.',
      'pip': 'The tool that installs third-party Python packages.',
      'Class': 'A blueprint for creating objects that hold data and behaviour together.',
      'Object (instance)': 'A specific thing created from a class.',
      '__init__': 'The special method that runs when an object is created, used to set its initial values.',
      'self': 'The reference a method uses to reach the object it belongs to.',
      'Inheritance': 'Building a new class on top of an existing one to reuse and extend it.',
      'API': 'A service you can request data from, usually over the web.',
      'requests library': 'A popular package for making HTTP requests from Python.',
      'JSON': 'A text data format Python converts to dictionaries with <code>json.loads()</code>.',
      'virtual environment (venv)': 'An isolated folder of packages so one project\'s libraries do not clash with another\'s.',
      'Decorator': 'A function that wraps another function to add behaviour, written with <code>@</code>.',
      'Generator': 'A function that yields values one at a time with <code>yield</code>, saving memory on big data.',
      'Comprehension': 'A short way to build a list: <code>[n * 2 for n in numbers]</code>.'
    },
    days: {
      1: { terms: ['Python', 'Variable', 'Data type', 'Indentation'], deeper: 'Python\'s readability comes from two decisions you meet today: indentation is part of the syntax (so your code\'s shape shows its logic), and you rarely declare types — Python infers them. That means the discipline is on you: name variables clearly, because the name is often the only documentation your future self gets.' },
      2: { terms: ['Operator', 'Condition', 'if / elif / else'], deeper: 'A condition is a True/False question and Python reads your branches strictly from top to bottom: the first matching <code>if</code> or <code>elif</code> wins and the rest are skipped. Write conditions with clear names (<code>is_student</code>, <code>has_paid</code>) and your logic reads like a sentence instead of a puzzle.' },
      3: { terms: ['Loop', 'list'], deeper: 'Choose your loop by the question you are asking: <code>for</code> when you know what you are walking through (a list, a file, a range), and <code>while</code> when you repeat until a condition changes. Watch for the classic trap — a <code>while</code> loop whose condition never becomes false runs forever, and you will learn to fear it just enough to add an escape.' },
      4: { terms: ['list', 'tuple', 'Index', 'Slicing'], deeper: 'The rule of thumb: use a list when the data will change and a tuple when it must not (fixed coordinates, a date, settings that should never be edited). Remember that indexing starts at 0, and that negative indexes count from the end — <code>items[-1]</code> is the last item, a trick you will use constantly.' },
      5: { terms: ['dict (dictionary)', 'set'], deeper: 'Dictionaries are the most useful data structure in real Python work because they mirror how we describe things: a student has a name, an email, scores. Sets solve the other common problem — "have I seen this before?" — in one line, and remove duplicates instantly, which is invaluable when cleaning data.' },
      6: { terms: ['Function', 'return', 'Argument / parameter', 'Scope'], deeper: 'The professional habit to build now: a function should do one job, take what it needs as parameters, and <code>return</code> a result instead of printing it. Printing hides data from the rest of your program; returning makes the function reusable in a script, a report and a web app without changing a line.' },
      7: { terms: ['File handling', 'Exception', 'try / except'], deeper: 'Files are where your program stops being a demo and starts being useful — reports, logs, imports, exports. Always use the <code>with open(...)</code> form so the file closes itself even if an error happens, and always handle the case where the file is missing, because on the user\'s computer it often is.' },
      8: { terms: ['Class', 'Object (instance)', '__init__', 'self', 'Inheritance'], deeper: 'Classes exist so data and the behaviour that belongs to it travel together: a <code>Student</code> has a name and can enrol, pay or print a receipt. If you have ever passed five related variables into every function, classes are the cure — and <code>self</code> is simply how a method refers to the object it was called on.' },
      9: { terms: ['try / except', 'Module', 'pip'], deeper: 'Errors are information, not failure: a good program catches what it can, explains what it cannot, and keeps going. Combine that with modules (your own and installed ones via <code>pip</code>) and you stop solving problems alone — most professional Python is glue between libraries that already exist.' },
      10: { terms: ['API', 'requests library', 'JSON', 'virtual environment (venv)'], deeper: 'Working with APIs means your programs can fetch live data — exchange rates, weather, job listings, payments. The habit that separates students from professionals is here: always handle the failure case (no internet, rate limit, unexpected fields), because the API you depend on will change or go quiet at some point.' },
      11: { terms: ['Decorator', 'Generator', 'Comprehension'], deeper: 'These are the tools that make code shorter and faster once the basics are solid. A generator is the memory-saver when you process a 100,000-row file, a comprehension replaces a five-line loop, and a decorator is how frameworks quietly add behaviour (logging, timing, authentication) to your functions.' },
      12: { terms: ['Module', 'Function', 'Class', 'File handling'], deeper: 'The final project is a complete program the way a real client would want it: it reads input, processes it, saves a result, handles errors, and is organised into functions and files that another developer can follow. Run it end to end on a fresh machine — if it only works on yours, one dependency or path is still missing.' }
    }
  });

  LessonEnhance.register('WordPress & Free Hosting', {
    glossary: {
      'WordPress': 'A content management system that lets you build and edit a website without writing code.',
      'Dashboard': 'The admin area of WordPress where you manage pages, posts, themes and plugins.',
      'Theme': 'A ready-made design for your WordPress site — colours, layout and fonts.',
      'Plugin': 'An add-on that adds a feature (contact forms, SEO tools, security, backups).',
      'cPanel': 'The control panel your host gives you to manage files, databases and email.',
      'Domain': 'The human-readable address of your site, e.g. <code>mysite.rf.gd</code>.',
      'Subdomain': 'A free address under someone else\'s domain, e.g. <code>myschool.rf.gd</code>.',
      'Free hosting': 'A hosting account paid for by advertising or limits, suitable for practice and small projects.',
      'MySQL database': 'The database WordPress uses to store your posts, pages and settings.',
      'Permalink': 'The permanent URL of a page or post.',
      'SEO plugin': 'A tool that helps you write titles, descriptions and sitemaps search engines understand.',
      'SSL / HTTPS': 'The padlock that encrypts traffic between your visitor and your site; now expected by browsers.',
      'Backup': 'A copy of your site files and database kept somewhere safe so you can restore it.',
      'CDN': 'A network that serves your files from a location near the visitor, speeding up your site.'
    },
    days: {
      1: { terms: ['WordPress', 'Dashboard', 'Theme', 'Plugin'], deeper: 'WordPress powers a huge share of the web because it separates content from design: you write in the dashboard, the theme decides how it looks. That means you can change the entire look of a site without retyping a single article — which is exactly why small businesses prefer it.' },
      2: { terms: ['cPanel', 'Domain', 'Subdomain', 'Free hosting'], deeper: 'Free hosting is the perfect practice ground: you learn DNS, file managers and database creation without spending money. Just remember the trade-offs — slow speeds, adverts and sometimes deleted sites — so never put a paying client\'s business on a free host.' },
      3: { terms: ['MySQL database', 'cPanel'], deeper: 'The installation teaches you what a website really needs: files (the theme and WordPress itself) plus a database (everything you write). When a site breaks, this knowledge is what lets you check whether the problem is in the files or in the database connection.' },
      4: { terms: ['Permalink', 'Dashboard'], deeper: 'Building from scratch in WordPress means using pages, menus and the block editor to create exactly the layout you want. Set friendly permalinks (post name, not a question mark and numbers) before you publish — changing them later breaks links people may have already shared.' },
      5: { terms: ['Theme', 'Plugin'], deeper: 'Templates are not cheating — professionals use them to deliver a good site in days instead of weeks. The skill is customising deeply: your own logo, colours, fonts, images and wording, so the result looks like a brand and not a template. Keep the number of plugins small; each one is a speed and security risk.' },
      6: { terms: ['SSL / HTTPS', 'Backup', 'SEO plugin', 'CDN'], deeper: 'Publishing is the beginning, not the end: enable HTTPS, set up automatic backups, add an SEO plugin, and check the site on a phone. Then write down your login details and update schedule — a site that is never updated is the most common way small business websites get hacked.' }
    }
  });

  LessonEnhance.register('Git & GitHub', {
    glossary: {
      'Git': 'A version control system that records every change to your project so you can go back in time.',
      'Repository (repo)': 'A project folder that Git is tracking.',
      'Commit': 'A saved snapshot of your changes with a message explaining them.',
      'Staging area': 'The holding area for changes you are about to commit.',
      'Branch': 'A separate line of work so you can try something without breaking the main version.',
      'main (master)': 'The default branch — usually the working, deployable version of the project.',
      'Merge': 'Combining the changes from one branch into another.',
      'Conflict': 'What happens when two branches change the same lines and Git asks you to choose.',
      'Remote': 'A copy of the repository hosted somewhere else, usually GitHub.',
      'Push / pull': 'Push sends your commits to the remote; pull brings other people\'s commits down.',
      'Clone': 'Copying a remote repository to your computer.',
      'Pull request': 'A request to merge your branch, where teammates can review the changes.',
      'Fork': 'Your own copy of someone else\'s repository.',
      '.gitignore': 'A file listing what Git should never track (secrets, node_modules, build output).',
      'README': 'The front page of a repository: what the project is, how to run it, screenshots.',
      'GitHub Pages': 'Free static hosting straight from a GitHub repository.',
      'Latest commit': 'The most recent saved snapshot on a branch.'
    },
    days: {
      1: { terms: ['Git', 'Repository (repo)', 'Commit', 'Branch', 'Push / pull', '.gitignore', 'README', 'GitHub Pages'], deeper: 'Git is not just for teams — it is your safety net. Commit small and often with messages that explain <em>why</em> ("Fix broken image path on the mobile menu"), never commit secrets, and push to GitHub so your work exists somewhere other than one laptop. Interviewers look at your commit history; a steady, well-named trail of commits is proof you can work like a professional.' }
    }
  });
})();
