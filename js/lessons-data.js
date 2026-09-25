// ============================================
// 📚 FERANMI SMART LEARNING — FULL COURSE DATA
// Scheme of Work: HTML, CSS, JavaScript, React
// Each category: 12 days of lessons
// Each lesson: topic, explanation, quiz (10 questions), mini project
// ============================================

var COURSES_DATA = {

// ╔══════════════════════════════════════════╗
// ║          🌐 HTML COURSE                  ║
// ╚══════════════════════════════════════════╝
"HTML": {
  name: "HTML",
  icon: "🌐",
  color: "orange",
  description: "Learn the foundation of web development with HTML5",
  days: [
    {
      day: 1,
      topic: "Introduction to HTML & Basic Tags",
      explanation: `<h3>What is HTML?</h3>
<p>HTML stands for <strong>HyperText Markup Language</strong>. It is the standard language used to create and structure content on the web. Every website you visit is built with HTML at its core.</p>

<h3>How HTML Works</h3>
<p>HTML uses a system of <strong>tags</strong> to define elements on a page. Tags are enclosed in angle brackets like <code>&lt;tagname&gt;</code>. Most tags come in pairs — an opening tag and a closing tag:</p>
<pre><code>&lt;p&gt;This is a paragraph&lt;/p&gt;</code></pre>

<h3>Basic HTML Document Structure</h3>
<p>Every HTML document follows this basic structure:</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;My First Page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Hello World!&lt;/h1&gt;
    &lt;p&gt;This is my first web page.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>

<div class="note-box">
<strong>📝 Key Points:</strong><br>
• <code>&lt;!DOCTYPE html&gt;</code> tells the browser this is an HTML5 document<br>
• <code>&lt;html&gt;</code> is the root element<br>
• <code>&lt;head&gt;</code> contains metadata (title, links, etc.)<br>
• <code>&lt;body&gt;</code> contains the visible content
</div>

<h3>Common HTML Tags</h3>
<p><code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> — Headings (h1 is largest, h6 is smallest)</p>
<p><code>&lt;p&gt;</code> — Paragraph</p>
<p><code>&lt;br&gt;</code> — Line break (self-closing)</p>
<p><code>&lt;hr&gt;</code> — Horizontal rule/line</p>
<p><code>&lt;strong&gt;</code> — Bold text</p>
<p><code>&lt;em&gt;</code> — Italic text</p>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"What does HTML stand for?", opts:["HyperText Markup Language","High Tech Modern Language","Hyper Transfer Markup Language","Home Tool Markup Language"], c:0},
        {q:"Which tag is used for the largest heading?", opts:["<h1>","<heading>","<h6>","<big>"], c:0},
        {q:"What does the <body> tag contain?", opts:["Visible page content","Page metadata","CSS styles","JavaScript code"], c:0},
        {q:"Which tag creates a paragraph?", opts:["<p>","<para>","<text>","<pg>"], c:0},
        {q:"What does <!DOCTYPE html> do?", opts:["Declares the document as HTML5","Creates a heading","Links a stylesheet","Adds a comment"], c:0},
        {q:"Which tag creates a line break?", opts:["<br>","<lb>","<break>","<newline>"], c:0},
        {q:"Which tag makes text bold?", opts:["<strong>","<bold>","<b>","Both <strong> and <b>"], c:3},
        {q:"What is the root element of an HTML document?", opts:["<html>","<body>","<head>","<root>"], c:0},
        {q:"Which section contains the page title?", opts:["<head>","<body>","<title>","<header>"], c:0},
        {q:"How do you create a horizontal line?", opts:["<hr>","<line>","<border>","<hl>"], c:0}
      ],
      project: "Build a simple personal introduction webpage using headings, paragraphs, bold and italic text. Include your name as an h1, a short bio as paragraphs, and use hr to separate sections."
    },
    {
      day: 2,
      topic: "Links, Images & Lists",
      explanation: `<h3>Creating Links with &lt;a&gt;</h3>
<p>The anchor tag <code>&lt;a&gt;</code> creates hyperlinks that connect pages together. The <code>href</code> attribute specifies the destination URL:</p>
<pre><code>&lt;a href="https://google.com"&gt;Visit Google&lt;/a&gt;
&lt;a href="about.html"&gt;About Page&lt;/a&gt;
&lt;a href="#section1"&gt;Jump to Section&lt;/a&gt;</code></pre>

<div class="note-box">
<strong>💡 Tip:</strong> Use <code>target="_blank"</code> to open links in a new tab:<br>
<code>&lt;a href="url" target="_blank"&gt;New Tab&lt;/a&gt;</code>
</div>

<h3>Adding Images with &lt;img&gt;</h3>
<p>The <code>&lt;img&gt;</code> tag embeds images. It's a self-closing tag with two essential attributes:</p>
<pre><code>&lt;img src="photo.jpg" alt="A beautiful sunset"&gt;</code></pre>
<p><strong>src</strong> — the image file path or URL</p>
<p><strong>alt</strong> — alternative text for accessibility and when image fails to load</p>

<h3>Creating Lists</h3>
<p><strong>Unordered List</strong> (bullet points):</p>
<pre><code>&lt;ul&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>

<p><strong>Ordered List</strong> (numbered):</p>
<pre><code>&lt;ol&gt;
  &lt;li&gt;First step&lt;/li&gt;
  &lt;li&gt;Second step&lt;/li&gt;
  &lt;li&gt;Third step&lt;/li&gt;
&lt;/ol&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"Which tag creates a hyperlink?", opts:["<a>","<link>","<href>","<url>"], c:0},
        {q:"What attribute specifies the link destination?", opts:["href","src","link","url"], c:0},
        {q:"Which attribute provides alternative text for images?", opts:["alt","title","desc","text"], c:0},
        {q:"What tag displays an image?", opts:["<img>","<image>","<pic>","<photo>"], c:0},
        {q:"Which tag creates a bullet point list?", opts:["<ul>","<ol>","<li>","<list>"], c:0},
        {q:"Which tag creates a numbered list?", opts:["<ol>","<ul>","<nl>","<number>"], c:0},
        {q:"What does target='_blank' do?", opts:["Opens link in new tab","Closes current tab","Downloads file","Goes back"], c:0},
        {q:"Which tag defines a list item?", opts:["<li>","<item>","<list>","<il>"], c:0},
        {q:"Is the <img> tag self-closing?", opts:["Yes","No","Sometimes","Only in HTML5"], c:0},
        {q:"What attribute specifies the image source?", opts:["src","href","url","source"], c:0}
      ],
      project: "Create a 'My Favorite Things' page with: a list of 5 hobbies (unordered), top 3 movies (ordered), at least 2 images with alt text, and 3 links to your favorite websites."
    },
    {
      day: 3,
      topic: "HTML Tables",
      explanation: `<h3>Creating Tables in HTML</h3>
<p>Tables organize data into rows and columns. They are built using several tags working together:</p>

<pre><code>&lt;table&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;th&gt;Name&lt;/th&gt;
      &lt;th&gt;Age&lt;/th&gt;
      &lt;th&gt;City&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;
      &lt;td&gt;Feranmi&lt;/td&gt;
      &lt;td&gt;25&lt;/td&gt;
      &lt;td&gt;Lagos&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre>

<h3>Table Tags Explained</h3>
<p><code>&lt;table&gt;</code> — Creates the table container</p>
<p><code>&lt;thead&gt;</code> — Table header section</p>
<p><code>&lt;tbody&gt;</code> — Table body section</p>
<p><code>&lt;tfoot&gt;</code> — Table footer section</p>
<p><code>&lt;tr&gt;</code> — Table row</p>
<p><code>&lt;th&gt;</code> — Header cell (bold & centered by default)</p>
<p><code>&lt;td&gt;</code> — Data cell</p>

<h3>Spanning Columns and Rows</h3>
<p>Use <code>colspan</code> to span across columns and <code>rowspan</code> to span across rows:</p>
<pre><code>&lt;td colspan="2"&gt;Spans 2 columns&lt;/td&gt;
&lt;td rowspan="3"&gt;Spans 3 rows&lt;/td&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"Which tag creates a table?", opts:["<table>","<tab>","<grid>","<tbl>"], c:0},
        {q:"Which tag defines a table row?", opts:["<tr>","<td>","<row>","<th>"], c:0},
        {q:"Which tag defines a header cell?", opts:["<th>","<thead>","<header>","<hd>"], c:0},
        {q:"Which tag defines a data cell?", opts:["<td>","<tc>","<data>","<cell>"], c:0},
        {q:"What does colspan do?", opts:["Spans cell across columns","Colors a column","Collapses columns","Counts columns"], c:0},
        {q:"Which section contains table headers?", opts:["<thead>","<th>","<header>","<top>"], c:0},
        {q:"Which section contains table data rows?", opts:["<tbody>","<body>","<data>","<content>"], c:0},
        {q:"What does rowspan do?", opts:["Spans cell across rows","Adds more rows","Removes rows","Colors rows"], c:0},
        {q:"Are th cells bold by default?", opts:["Yes","No","Only in Chrome","Only with CSS"], c:0},
        {q:"Which tag creates a table footer?", opts:["<tfoot>","<footer>","<bottom>","<tf>"], c:0}
      ],
      project: "Create a class timetable using an HTML table. Include at least 5 subjects across 5 days of the week. Use thead for days and tbody for time slots."
    },
    {
      day: 4,
      topic: "HTML Forms & Input Types",
      explanation: `<h3>Building Forms</h3>
<p>Forms collect user input and are one of the most important HTML elements. The <code>&lt;form&gt;</code> tag wraps all form elements:</p>
<pre><code>&lt;form action="/submit" method="POST"&gt;
  &lt;label for="name"&gt;Name:&lt;/label&gt;
  &lt;input type="text" id="name" name="name" required&gt;
  
  &lt;label for="email"&gt;Email:&lt;/label&gt;
  &lt;input type="email" id="email" name="email"&gt;
  
  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</code></pre>

<h3>Input Types</h3>
<p>HTML5 provides many input types for different data:</p>
<p><code>text</code> — Single line text</p>
<p><code>email</code> — Email address (with validation)</p>
<p><code>password</code> — Hidden text input</p>
<p><code>number</code> — Numeric input</p>
<p><code>tel</code> — Phone number</p>
<p><code>date</code> — Date picker</p>
<p><code>checkbox</code> — Multiple choice selection</p>
<p><code>radio</code> — Single choice selection</p>
<p><code>file</code> — File upload</p>
<p><code>range</code> — Slider</p>
<p><code>color</code> — Color picker</p>

<h3>Other Form Elements</h3>
<p><code>&lt;textarea&gt;</code> — Multi-line text input</p>
<p><code>&lt;select&gt;</code> + <code>&lt;option&gt;</code> — Dropdown list</p>
<p><code>&lt;label&gt;</code> — Describes an input field (improves accessibility)</p>

<h3>Form Attributes</h3>
<p><code>required</code> — Makes field mandatory</p>
<p><code>placeholder</code> — Shows hint text</p>
<p><code>maxlength</code> — Limits character count</p>
<p><code>disabled</code> — Disables the input</p>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"Which tag creates a form?", opts:["<form>","<input>","<field>","<submit>"], c:0},
        {q:"Which input type is for emails?", opts:["email","mail","text","address"], c:0},
        {q:"Which attribute makes a field required?", opts:["required","mandatory","must","validate"], c:0},
        {q:"What creates a dropdown list?", opts:["<select>","<dropdown>","<list>","<option>"], c:0},
        {q:"Which input type creates a checkbox?", opts:["checkbox","check","tick","box"], c:0},
        {q:"What does the placeholder attribute do?", opts:["Shows hint text in input","Sets default value","Makes field required","Disables input"], c:0},
        {q:"Which tag creates a multi-line text input?", opts:["<textarea>","<text>","<multiline>","<input type='long'>"], c:0},
        {q:"Which input type hides the characters?", opts:["password","hidden","secret","private"], c:0},
        {q:"What does the label tag do?", opts:["Describes a form field","Creates a label element","Adds a title","Makes text bold"], c:0},
        {q:"Which attribute specifies form submission URL?", opts:["action","submit","href","url"], c:0}
      ],
      project: "Build a registration form with: name, email, password, age (number), gender (radio), hobbies (checkboxes), bio (textarea), and a submit button. Style it with basic HTML structure."
    },
    {
      day: 5,
      topic: "Semantic HTML & Accessibility",
      explanation: `<h3>What is Semantic HTML?</h3>
<p>Semantic HTML uses tags that <strong>describe the meaning</strong> of the content, not just its appearance. This helps browsers, search engines, and screen readers understand your page better.</p>

<h3>Semantic vs Non-Semantic</h3>
<pre><code>&lt;!-- Non-semantic (bad) --&gt;
&lt;div class="header"&gt;...&lt;/div&gt;
&lt;div class="nav"&gt;...&lt;/div&gt;

&lt;!-- Semantic (good) --&gt;
&lt;header&gt;...&lt;/header&gt;
&lt;nav&gt;...&lt;/nav&gt;</code></pre>

<h3>Key Semantic Tags</h3>
<p><code>&lt;header&gt;</code> — Page or section header</p>
<p><code>&lt;nav&gt;</code> — Navigation links</p>
<p><code>&lt;main&gt;</code> — Main content area</p>
<p><code>&lt;section&gt;</code> — Thematic grouping of content</p>
<p><code>&lt;article&gt;</code> — Independent, self-contained content</p>
<p><code>&lt;aside&gt;</code> — Sidebar or tangential content</p>
<p><code>&lt;footer&gt;</code> — Page or section footer</p>
<p><code>&lt;figure&gt;</code> + <code>&lt;figcaption&gt;</code> — Image with caption</p>

<h3>Accessibility (a11y)</h3>
<p>Accessibility ensures your website works for everyone, including people with disabilities:</p>
<p>• Always use <code>alt</code> text on images</p>
<p>• Use proper heading hierarchy (h1 → h2 → h3)</p>
<p>• Use <code>&lt;label&gt;</code> for form inputs</p>
<p>• Ensure good color contrast</p>
<p>• Use ARIA attributes when needed: <code>role</code>, <code>aria-label</code></p>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"What is semantic HTML?", opts:["Tags that describe content meaning","Tags with colors","Tags for styling","Tags for JavaScript"], c:0},
        {q:"Which tag defines the main navigation?", opts:["<nav>","<menu>","<links>","<navigate>"], c:0},
        {q:"Which tag is for the main content area?", opts:["<main>","<body>","<content>","<center>"], c:0},
        {q:"Which tag represents a self-contained article?", opts:["<article>","<post>","<blog>","<content>"], c:0},
        {q:"Which tag is for sidebar content?", opts:["<aside>","<sidebar>","<side>","<extra>"], c:0},
        {q:"What does ARIA stand for?", opts:["Accessible Rich Internet Applications","Advanced Rendering Interface API","Auto Response Input Architecture","Application Resource Integration Access"], c:0},
        {q:"Why is alt text important on images?", opts:["For accessibility and when images don't load","For SEO only","For styling","For links"], c:0},
        {q:"Which tag adds a caption to a figure?", opts:["<figcaption>","<caption>","<label>","<title>"], c:0},
        {q:"What is the correct heading hierarchy?", opts:["h1 then h2 then h3","h3 then h1 then h2","Any order","Only h1 matters"], c:0},
        {q:"Which tag defines a page footer?", opts:["<footer>","<bottom>","<end>","<foot>"], c:0}
      ],
      project: "Rebuild your Day 1 personal page using semantic HTML: header, nav, main, sections, article, aside, and footer. Ensure all images have alt text and forms have labels."
    },
    {
      day: 6,
      topic: "HTML5 Media: Audio, Video & Canvas",
      explanation: `<h3>Embedding Video</h3>
<p>The <code>&lt;video&gt;</code> tag lets you embed video directly in your page:</p>
<pre><code>&lt;video width="640" height="360" controls&gt;
  &lt;source src="video.mp4" type="video/mp4"&gt;
  Your browser does not support video.
&lt;/video&gt;</code></pre>
<p>Key attributes: <code>controls</code>, <code>autoplay</code>, <code>muted</code>, <code>loop</code>, <code>poster</code></p>

<h3>Embedding Audio</h3>
<pre><code>&lt;audio controls&gt;
  &lt;source src="song.mp3" type="audio/mpeg"&gt;
  Your browser does not support audio.
&lt;/audio&gt;</code></pre>

<h3>The Canvas Element</h3>
<p>The <code>&lt;canvas&gt;</code> element provides a drawing surface for JavaScript:</p>
<pre><code>&lt;canvas id="myCanvas" width="400" height="300"&gt;&lt;/canvas&gt;
&lt;script&gt;
  var ctx = document.getElementById('myCanvas').getContext('2d');
  ctx.fillStyle = 'blue';
  ctx.fillRect(10, 10, 100, 50);
&lt;/script&gt;</code></pre>

<h3>Embedding External Content</h3>
<p><code>&lt;iframe&gt;</code> embeds another webpage:</p>
<pre><code>&lt;iframe src="https://example.com" width="600" height="400"&gt;&lt;/iframe&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz: [
        {q:"Which tag embeds a video?", opts:["<video>","<media>","<movie>","<film>"], c:0},
        {q:"Which attribute adds play/pause controls?", opts:["controls","buttons","player","ui"], c:0},
        {q:"Which tag embeds audio?", opts:["<audio>","<sound>","<music>","<mp3>"], c:0},
        {q:"What does the <canvas> element do?", opts:["Provides drawing surface for JS","Creates a text area","Plays video","Adds images"], c:0},
        {q:"Which tag embeds another webpage?", opts:["<iframe>","<embed>","<frame>","<external>"], c:0},
        {q:"What does the 'poster' attribute do on video?", opts:["Shows thumbnail before playing","Adds a border","Pauses video","Sets volume"], c:0},
        {q:"Which attribute auto-plays a video?", opts:["autoplay","auto","play","start"], c:0},
        {q:"What does the 'loop' attribute do?", opts:["Repeats the media indefinitely","Loops the page","Creates a circle","Adds a border"], c:0},
        {q:"Which tag specifies the media file source?", opts:["<source>","<src>","<file>","<media>"], c:0},
        {q:"Can canvas be used without JavaScript?", opts:["No, it needs JS to draw","Yes, always","Only in Chrome","Only for images"], c:0}
      ],
      project: "Create a multimedia page with: an embedded video (use any public URL or placeholder), an audio player, and a canvas element that draws a simple shape using JavaScript."
    },
    {day:7, topic:"HTML Meta Tags, SEO & Head Elements",
      explanation:`<h3>The &lt;head&gt; Section</h3><p>The head contains metadata — information about the page that isn't displayed directly:</p><pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="A learning platform"&gt;
  &lt;meta name="keywords" content="HTML, CSS, JavaScript"&gt;
  &lt;title&gt;My Website&lt;/title&gt;
  &lt;link rel="stylesheet" href="styles.css"&gt;
  &lt;link rel="icon" href="favicon.ico"&gt;
&lt;/head&gt;</code></pre><h3>Important Meta Tags</h3><p><code>charset</code> — Sets character encoding (always use UTF-8)</p><p><code>viewport</code> — Makes site responsive on mobile</p><p><code>description</code> — Page description for search engines</p><p><code>keywords</code> — SEO keywords</p><p><code>author</code> — Page author</p><h3>Open Graph Tags (Social Media)</h3><pre><code>&lt;meta property="og:title" content="My Site"&gt;
&lt;meta property="og:description" content="A great website"&gt;
&lt;meta property="og:image" content="preview.jpg"&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz:[{q:"What does the charset meta tag set?",opts:["Character encoding","Character style","Font size","Language"],c:0},{q:"Which meta tag makes a site mobile-friendly?",opts:["viewport","mobile","responsive","screen"],c:0},{q:"Where do meta tags go?",opts:["In the <head>","In the <body>","In the <footer>","Anywhere"],c:0},{q:"What does the description meta tag do?",opts:["Describes page for search engines","Adds a description to the page","Creates a tooltip","Shows a popup"],c:0},{q:"Which tag links a CSS file?",opts:["<link>","<css>","<style>","<stylesheet>"],c:0},{q:"What is a favicon?",opts:["Small icon in browser tab","A large image","A font style","A video"],c:0},{q:"What are Open Graph tags for?",opts:["Social media previews","Opening graphs/charts","SEO only","Accessibility"],c:0},{q:"Which meta tag specifies the page author?",opts:["<meta name='author'>","<meta name='writer'>","<author>","<meta type='author'>"],c:0},{q:"Should charset always be UTF-8?",opts:["Yes, for international character support","No, use ASCII","Only for English","Only for Chinese"],c:0},{q:"Where does the <title> tag appear?",opts:["In the browser tab","On the page","In the footer","In the URL"],c:0}],
      project:"Create a complete HTML page with proper head section including: charset, viewport, title, description, keywords, author, favicon link, and Open Graph tags."
    },
    {day:8, topic:"Block & Inline Elements: div, span & Grouping Content",
      explanation:`<div class="note-box"><strong>📖 Key definitions</strong>
<ul>
<li><strong>Block-level element</strong> — an element that starts on a new line and takes up the full width available (e.g. <code>&lt;p&gt;</code>, <code>&lt;div&gt;</code>, <code>&lt;h1&gt;</code>). Blocks stack on top of each other, like boxes in a warehouse.</li>
<li><strong>Inline element</strong> — an element that flows inside a line of text and only takes as much width as its content needs (e.g. <code>&lt;span&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;a&gt;</code>). Inline elements sit side by side, like words in a sentence.</li>
<li><strong><code>&lt;div&gt;</code></strong> — a block-level container with no meaning of its own. Use it only to group things for styling or layout.</li>
<li><strong><code>&lt;span&gt;</code></strong> — an inline container with no meaning of its own, used to style a piece of text inside a sentence.</li>
<li><strong>Normal flow</strong> — the default way a browser arranges elements: block elements go one under another, inline elements run along a line and wrap when the line is full.</li>
<li><strong>Nesting rule</strong> — a block element may not sit inside an inline element (e.g. never put a <code>&lt;div&gt;</code> inside a <code>&lt;span&gt;</code>).</li>
</ul>
<strong>⏱️ Time needed:</strong> about 35 minutes &nbsp;·&nbsp; <strong>Level:</strong> Beginner &nbsp;·&nbsp; <strong>No JavaScript in this lesson</strong></div>

<h3>Why this lesson matters</h3>
<p>Have you ever wondered why two paragraphs never sit side by side, but two words inside a sentence do? That is the block/inline difference, and it explains almost every layout surprise you will meet later. When you understand normal flow, fixing a "why is my div on a new line?" problem takes seconds instead of an hour of guessing.</p>

<h3>Block elements: the boxes</h3>
<p>A block element behaves like a box in a warehouse: it always starts on a fresh line and stretches to fill the width of its parent (unless something in CSS says otherwise). The next element begins below it.</p>
<pre><code>&lt;h1&gt;My Portfolio&lt;/h1&gt;
&lt;p&gt;I am learning web development.&lt;/p&gt;
&lt;div&gt;This is a grouping box.&lt;/div&gt;
&lt;section&gt;This is a themed section.&lt;/section&gt;
&lt;ul&gt;
  &lt;li&gt;First item&lt;/li&gt;
  &lt;li&gt;Second item&lt;/li&gt;
&lt;/ul&gt;</code></pre>
<p>Common block elements you already know: <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;div&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>, <code>&lt;li&gt;</code>, <code>&lt;form&gt;</code>, <code>&lt;table&gt;</code>, <code>&lt;hr&gt;</code>.</p>

<h3>Inline elements: the words in a sentence</h3>
<p>An inline element flows with the text around it. It only takes the width of its own content, and it does not force a new line. This is how you style part of a sentence without breaking it.</p>
<pre><code>&lt;p&gt;
  My name is &lt;strong&gt;Feranmi&lt;/strong&gt; and I build
  &lt;em&gt;fast&lt;/em&gt; websites. Visit my
  &lt;a href="portfolio.html"&gt;portfolio&lt;/a&gt;.
&lt;/p&gt;</code></pre>
<p>Common inline elements: <code>&lt;span&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, <code>&lt;small&gt;</code>, <code>&lt;code&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;label&gt;</code>.</p>

<h3>See the difference clearly</h3>
<pre><code>&lt;!-- BLOCK: each of these starts on its own line --&gt;
&lt;div&gt;Box one&lt;/div&gt;
&lt;div&gt;Box two&lt;/div&gt;

&lt;!-- INLINE: these stay together on one line --&gt;
&lt;span&gt;Red&lt;/span&gt;&lt;span&gt;Blue&lt;/span&gt;&lt;span&gt;Green&lt;/span&gt;

&lt;!-- Mixed: the span is styled without breaking the sentence --&gt;
&lt;p&gt;Price: &lt;span style="color: green;"&gt;₦5,000&lt;/span&gt; per month&lt;/p&gt;</code></pre>

<h3>What each one is really for</h3>
<ul>
<li><strong><code>&lt;div&gt;</code></strong> — a plain block box. Use it to group elements so you can style or position the group (a card, a column, a row of items).</li>
<li><strong><code>&lt;span&gt;</code></strong> — a plain inline box. Use it to style a few words inside a line (highlight a price, colour one word, wrap an icon).</li>
<li><strong>Neither carries meaning.</strong> If a clearer tag exists, use it: <code>&lt;nav&gt;</code> instead of <code>&lt;div class="nav"&gt;</code>, <code>&lt;strong&gt;</code> instead of <code>&lt;span style="font-weight:bold"&gt;</code>.</li>
</ul>

<h3>Nesting rules (the mistake that breaks layouts)</h3>
<p>A block element must never be placed inside an inline element. The browser will try to "fix" it for you, and the result is unpredictable markup.</p>
<pre><code>&lt;!-- ❌ WRONG: a div inside a span --&gt;
&lt;span&gt;
  &lt;div&gt;This will confuse the browser&lt;/div&gt;
&lt;/span&gt;

&lt;!-- ✅ RIGHT: a span inside a div --&gt;
&lt;div&gt;
  &lt;span&gt;Inline content safely inside a block&lt;/span&gt;
&lt;/div&gt;</code></pre>
<p>Remember the direction: <em>blocks can contain inline elements and other blocks; inline elements can only contain text and other inline elements</em> (with a few exceptions like <code>&lt;a&gt;</code> wrapping an image).</p>

<h3>Worked example: a profile card using only div and span</h3>
<pre><code>&lt;div class="profile-card"&gt;
  &lt;h2&gt;Amina Bello&lt;/h2&gt;
  &lt;p&gt;
    Role: &lt;span class="role"&gt;Frontend Developer&lt;/span&gt;&lt;br&gt;
    Location: &lt;span class="city"&gt;Lagos, Nigeria&lt;/span&gt;
  &lt;/p&gt;
  &lt;div class="skills"&gt;
    &lt;span&gt;HTML&lt;/span&gt;
    &lt;span&gt;CSS&lt;/span&gt;
    &lt;span&gt;JavaScript&lt;/span&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
<p>Notice: the outer <code>&lt;div&gt;</code> groups the card, the headings and paragraphs stack naturally, and the <code>&lt;span&gt;</code>s style small pieces of text without breaking the sentence or forcing new lines.</p>

<h3>Do it yourself (practice — 25 minutes)</h3>
<ol>
<li>Create a new file called <strong>grouping.html</strong> in your project folder.</li>
<li>Write a profile card exactly like the worked example, using your own name, role and three skills.</li>
<li>Add a second card below it — confirm the two cards stack on separate lines (that is block behaviour).</li>
<li>Inside one paragraph, use a <code>&lt;span&gt;</code> to highlight a price or a date in a different colour.</li>
<li>Fix this broken snippet by moving the tags in the right order: <code>&lt;span&gt;&lt;p&gt;Hello&lt;/p&gt;&lt;/span&gt;</code>.</li>
<li>Rewrite your card using better tags where possible: <code>&lt;h2&gt;</code> instead of a styled div, <code>&lt;strong&gt;</code> instead of a bold span.</li>
</ol>
<div class="note-box"><strong>✅ Expected result:</strong> an HTML page with two stacked profile cards, at least one inline highlight inside a sentence, and no block element inside an inline element.</div>

<h3>Common mistakes</h3>
<ul>
<li><strong>Mistake:</strong> Putting a <code>&lt;div&gt;</code> inside a <code>&lt;span&gt;</code> or inside a <code>&lt;p&gt;</code>. → <em>Fix:</em> Wrap blocks with blocks. If you need a box inside a paragraph, close the paragraph first.</li>
<li><strong>Mistake:</strong> Using <code>&lt;div&gt;</code> for everything. → <em>Fix:</em> Use <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code> when they fit — they explain your structure.</li>
<li><strong>Mistake:</strong> Adding <code>&lt;br&gt;&lt;br&gt;</code> to create space between blocks. → <em>Fix:</em> Spacing is CSS (<code>margin</code>), never repeated line breaks.</li>
<li><strong>Mistake:</strong> Expecting two <code>&lt;div&gt;</code>s to sit side by side without CSS. → <em>Fix:</em> That is normal flow; side-by-side layout comes later with Flexbox or Grid.</li>
</ul>

<h3>Pro tips</h3>
<ul>
<li>Ask "does this piece of content start a new line?" If yes it is block; if it flows inside text it is inline.</li>
<li>Use <code>&lt;span&gt;</code> sparingly — for one or two words that need styling, not for whole paragraphs.</li>
<li>When a layout misbehaves, check nesting first: invalid nesting is the number one cause of "weird" HTML.</li>
<li>Keep your indentation consistent so nesting is visible at a glance.</li>
</ul>

<h3>Key terms</h3>
<ul>
<li><strong>Normal flow</strong> — the browser's default layout behaviour for block and inline elements.</li>
<li><strong>Container</strong> — an element whose only job is to hold other elements for styling.</li>
<li><strong>Semantic tag</strong> — a tag that describes meaning (<code>&lt;nav&gt;</code>), unlike a generic container (<code>&lt;div&gt;</code>).</li>
</ul>

<h3>Recap</h3>
<ul>
<li>Block elements start on a new line and fill the available width; inline elements flow inside a line.</li>
<li><code>&lt;div&gt;</code> is a block container, <code>&lt;span&gt;</code> is an inline container, and neither has meaning.</li>
<li>Never put a block inside an inline element.</li>
<li>Prefer semantic tags when they exist; use div/span only for grouping and styling.</li>
</ul>`,
      quiz:[
        {q:"What does a block-level element do by default?", opts:["Flows inside a line of text","Starts on a new line and fills the available width","Only works inside forms","Nothing until CSS is added"], c:1},
        {q:"Which of these is an inline element?", opts:["<div>","<p>","<span>","<section>"], c:2},
        {q:"Which of these is a block-level element?", opts:["<span>","<a>","<strong>","<div>"], c:3},
        {q:"What is <div> best used for?", opts:["Grouping elements so they can be styled or positioned","Adding a paragraph of text","Making text bold","Creating a link"], c:0},
        {q:"What is <span> best used for?", opts:["Creating headings","Styling a small piece of text inside a line","Building a table","Embedding a video"], c:1},
        {q:"Which nesting is invalid?", opts:["A span inside a div","A div inside a span","A span inside a paragraph","An image inside an anchor"], c:1},
        {q:"What is \"normal flow\"?", opts:["The browser's default arrangement of block and inline elements","A CSS animation","A JavaScript loop","The loading order of images"], c:0},
        {q:"Why do two <div>s never sit side by side without CSS?", opts:["Because divs are inline","Because block elements stack in normal flow","Because the browser dislikes divs","Because they need a class name"], c:1},
        {q:"Which is the better choice for a navigation menu?", opts:["<div class=\"nav\">","<span class=\"nav\">","<nav>","<p>"], c:2},
        {q:"Using <br><br> to space out blocks is bad practice because:", opts:["Browsers ignore <br>","Spacing belongs in CSS, and repeated breaks break responsiveness","<br> requires JavaScript","<br> slows the CPU"], c:1}
      ],
      project:"Build a grouping.html page with two stacked profile cards (name, role, location, three skills each) using div and span, plus one inline highlight inside a sentence. Then rewrite it using the best semantic tags you know."
    },
    {day:9, topic:"Links Deep Dive: Email, Phone, Downloads & Page Anchors",
      explanation:`<div class="note-box"><strong>📖 Key definitions</strong>
<ul>
<li><strong>URL (Uniform Resource Locator)</strong> — the address of a resource on the web, e.g. <code>https://example.com/about.html</code>.</li>
<li><strong>Absolute URL</strong> — a complete address including the protocol and domain. It works from anywhere.</li>
<li><strong>Relative URL</strong> — an address that points to a file <em>relative to the current page</em>, e.g. <code>about.html</code> or <code>images/logo.png</code>. It only works from inside your own site.</li>
<li><strong>Fragment identifier (page anchor)</strong> — the <code>#section-name</code> part of a URL that jumps to an element with <code>id="section-name"</code> on the page.</li>
<li><strong><code>mailto:</code></strong> — a link that opens the visitor's email app with your address pre-filled.</li>
<li><strong><code>tel:</code></strong> — a link that starts a phone call on a mobile device.</li>
<li><strong><code>download</code> attribute</strong> — tells the browser to save the linked file instead of opening it.</li>
<li><strong><code>target="_blank"</code></strong> — opens the link in a new tab (always pair it with <code>rel="noopener"</code> for safety).</li>
</ul>
<strong>⏱️ Time needed:</strong> about 40 minutes &nbsp;·&nbsp; <strong>Level:</strong> Beginner &nbsp;·&nbsp; <strong>No JavaScript in this lesson</strong></div>

<h3>Why this lesson matters</h3>
<p>A website is basically a set of documents connected by links. If your links are wrong, nothing else matters — a visitor cannot reach your best page. This lesson covers every kind of link a real website needs: other pages, sections of the same page, email, phone, and downloadable files.</p>

<h3>1. Linking to another page (relative vs absolute)</h3>
<pre><code>&lt;!-- Relative: works because about.html sits next to this file --&gt;
&lt;a href="about.html"&gt;About us&lt;/a&gt;

&lt;!-- Relative into a folder --&gt;
&lt;a href="courses/html.html"&gt;HTML course&lt;/a&gt;

&lt;!-- Going up one folder --&gt;
&lt;a href="../index.html"&gt;Back to home&lt;/a&gt;

&lt;!-- Absolute: full address, works from any website --&gt;
&lt;a href="https://vercel.com"&gt;Vercel&lt;/a&gt;</code></pre>
<p><strong>Rule of thumb:</strong> use relative links for pages inside your own project (they keep working when you deploy), and absolute links only for other websites.</p>

<h3>2. Linking to a section of the same page (anchors)</h3>
<p>Long pages need a jump menu. Give the target an <code>id</code>, then link to it with <code>#</code>.</p>
<pre><code>&lt;!-- The menu at the top --&gt;
&lt;nav&gt;
  &lt;a href="#courses"&gt;Courses&lt;/a&gt;
  &lt;a href="#fees"&gt;Fees&lt;/a&gt;
  &lt;a href="#contact"&gt;Contact&lt;/a&gt;
&lt;/nav&gt;

&lt;!-- The sections further down the page --&gt;
&lt;section id="courses"&gt;
  &lt;h2&gt;Our courses&lt;/h2&gt;
  ...
&lt;/section&gt;

&lt;section id="fees"&gt;
  &lt;h2&gt;Fees&lt;/h2&gt;
  ...
&lt;/section&gt;

&lt;section id="contact"&gt;
  &lt;h2&gt;Contact&lt;/h2&gt;
  ...
&lt;/section&gt;</code></pre>
<p>You can also jump to a section of another page: <code>&lt;a href="courses.html#fees"&gt;See fees&lt;/a&gt;</code>. Two rules: every <code>id</code> must be unique on a page, and it cannot contain spaces.</p>

<h3>3. Email links (mailto:)</h3>
<pre><code>&lt;!-- Simple --&gt;
&lt;a href="mailto:hello@example.com"&gt;Email us&lt;/a&gt;

&lt;!-- Pre-filled subject and message (much more useful) --&gt;
&lt;a href="mailto:hello@example.com?subject=Course enquiry&amp;amp;body=Hello, I want to ask about the HTML course."&gt;
  Ask about a course
&lt;/a&gt;</code></pre>
<p>Note the <code>&amp;amp;</code> between parameters — inside HTML you must escape the ampersand as <code>&amp;amp;</code>.</p>

<h3>4. Phone links (tel:)</h3>
<pre><code>&lt;!-- Works on phones: tapping starts a call --&gt;
&lt;a href="tel:+2348144538352"&gt;Call +234 814 453 8352&lt;/a&gt;

&lt;!-- WhatsApp link (opens the chat) --&gt;
&lt;a href="https://wa.me/2348144538352"&gt;Chat on WhatsApp&lt;/a&gt;</code></pre>
<p>Use the international format (country code, no spaces) so it works everywhere.</p>

<h3>5. Download links</h3>
<pre><code>&lt;!-- Forces a download instead of opening the file --&gt;
&lt;a href="files/brochure.pdf" download&gt;Download brochure (PDF)&lt;/a&gt;

&lt;!-- You can suggest a filename --&gt;
&lt;a href="files/brochure.pdf" download="GIIT-Brochure.pdf"&gt;Download brochure&lt;/a&gt;</code></pre>

<h3>6. Opening links in a new tab (safely)</h3>
<pre><code>&lt;!-- ❌ Unsafe: the new page can control your page --&gt;
&lt;a href="https://example.com" target="_blank"&gt;Visit&lt;/a&gt;

&lt;!-- ✅ Safe --&gt;
&lt;a href="https://example.com" target="_blank" rel="noopener noreferrer"&gt;Visit&lt;/a&gt;</code></pre>
<p>Use new tabs for external sites only. Never force a new tab for your own pages — it annoys visitors and clutters their screen.</p>

<h3>Worked example: a complete contact page</h3>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Contact GIIT&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Contact us&lt;/h1&gt;

  &lt;nav&gt;
    &lt;a href="#address"&gt;Address&lt;/a&gt; |
    &lt;a href="#hours"&gt;Opening hours&lt;/a&gt; |
    &lt;a href="#reach"&gt;Reach us&lt;/a&gt;
  &lt;/nav&gt;

  &lt;section id="address"&gt;
    &lt;h2&gt;Address&lt;/h2&gt;
    &lt;p&gt;12 Allen Avenue, Ikeja, Lagos&lt;/p&gt;
  &lt;/section&gt;

  &lt;section id="hours"&gt;
    &lt;h2&gt;Opening hours&lt;/h2&gt;
    &lt;p&gt;Mon–Fri: 9am – 6pm&lt;/p&gt;
  &lt;/section&gt;

  &lt;section id="reach"&gt;
    &lt;h2&gt;Reach us&lt;/h2&gt;
    &lt;p&gt;&lt;a href="tel:+2348144538352"&gt;Call us&lt;/a&gt;&lt;/p&gt;
    &lt;p&gt;&lt;a href="mailto:hello@giit.africa?subject=Enquiry"&gt;Email us&lt;/a&gt;&lt;/p&gt;
    &lt;p&gt;&lt;a href="https://wa.me/2348144538352" target="_blank" rel="noopener noreferrer"&gt;WhatsApp&lt;/a&gt;&lt;/p&gt;
    &lt;p&gt;&lt;a href="files/brochure.pdf" download&gt;Download our brochure&lt;/a&gt;&lt;/p&gt;
  &lt;/section&gt;

  &lt;p&gt;&lt;a href="index.html"&gt;← Back to home&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

<h3>Do it yourself (practice — 30 minutes)</h3>
<ol>
<li>Create <strong>contact.html</strong> with a jump menu linking to three sections on the same page.</li>
<li>Add a <code>mailto:</code> link with a pre-filled subject line, and a <code>tel:</code> link using the international format.</li>
<li>Add a WhatsApp link that opens in a new tab with <code>rel="noopener noreferrer"</code>.</li>
<li>Add a download link to any PDF or image in your project folder.</li>
<li>Create a second page (<strong>about.html</strong>) and link both pages to each other.</li>
<li>Test every link on your phone as well as your laptop — call, email and WhatsApp links behave differently on each.</li>
</ol>
<div class="note-box"><strong>✅ Expected result:</strong> two pages linked together, a working jump menu, and clickable email, phone, WhatsApp and download links that all work on a phone.</div>

<h3>Common mistakes</h3>
<ul>
<li><strong>Mistake:</strong> Writing <code>href="about.html"</code> when the file is inside a folder. → <em>Fix:</em> Match the real path exactly, including capital letters — servers are case-sensitive.</li>
<li><strong>Mistake:</strong> Using spaces in filenames (<code>my page.html</code>). → <em>Fix:</em> Use lowercase-with-dashes: <code>my-page.html</code>.</li>
<li><strong>Mistake:</strong> <code>target="_blank"</code> without <code>rel="noopener"</code>. → <em>Fix:</em> Always add it; the new tab can otherwise manipulate your page.</li>
<li><strong>Mistake:</strong> Reusing the same <code>id</code> twice. → <em>Fix:</em> One unique id per page; anchors jump to the first match only.</li>
<li><strong>Mistake:</strong> Linking to a file that does not exist yet. → <em>Fix:</em> Click every link before you submit any project; a dead link costs marks.</li>
</ul>

<h3>Pro tips</h3>
<ul>
<li>Write link text that describes the destination ("Download the course brochure") instead of "click here" — it helps screen readers and search engines.</li>
<li>Keep a small <code>files/</code> folder for downloads so your project stays tidy.</li>
<li>Relative paths make your site portable: zip it, upload it to Vercel or Netlify, and every link still works.</li>
<li>Add <code>&lt;a id="top"&gt;&lt;/a&gt;</code> at the top of long pages so you can offer a "back to top" link.</li>
</ul>

<h3>Key terms</h3>
<ul>
<li><strong>href</strong> — the attribute that holds the destination of a link.</li>
<li><strong>Anchor</strong> — the <code>&lt;a&gt;</code> element, or a fragment that jumps within a page.</li>
<li><strong>Path</strong> — the location of a file, written as a relative or absolute URL.</li>
<li><strong>Deep link</strong> — a link that points to a specific page or section rather than a homepage.</li>
</ul>

<h3>Recap</h3>
<ul>
<li>Relative links for your own pages, absolute links for other websites.</li>
<li>Anchors (<code>#id</code>) jump to sections; ids must be unique and have no spaces.</li>
<li><code>mailto:</code> opens email, <code>tel:</code> starts a call, <code>download</code> saves a file.</li>
<li>External links open in a new tab <em>with</em> <code>rel="noopener noreferrer"</code>.</li>
</ul>`,
      quiz:[
        {q:"Which is an absolute URL?", opts:["about.html","images/logo.png","https://example.com/about.html","../index.html"], c:2},
        {q:"Which is a relative URL?", opts:["https://google.com","courses/html.html","mailto:me@site.com","tel:+2348000000000"], c:1},
        {q:"How do you link to a section with id=\"fees\" on the same page?", opts:["href=\"fees\"","href=\"#fees\"","href=\".fees\"","href=\"?fees\""], c:1},
        {q:"Two elements on the same page may not share:", opts:["The same class","The same id","The same tag","The same text"], c:1},
        {q:"What does href=\"mailto:hello@site.com?subject=Enquiry\" do?", opts:["Opens the email app with the subject pre-filled","Sends the email automatically","Calls the number","Downloads a file"], c:0},
        {q:"Why does tel: use the international format like +2348144538352?", opts:["So it works from any country without spaces or local prefixes","Because browsers reject spaces in URLs","Because it is shorter","To hide the number"], c:0},
        {q:"What does the download attribute do?", opts:["Opens the file in a new tab","Saves the linked file instead of opening it","Deletes the file","Compresses the file"], c:1},
        {q:"Which pairing is correct for external links in a new tab?", opts:["target=\"_blank\" alone","target=\"_blank\" rel=\"noopener noreferrer\"","target=\"new\" rel=\"safe\"","target=\"_self\" rel=\"opener\""], c:1},
        {q:"A file named My Page.html is a problem because:", opts:["Spaces in filenames break links on many hosts","HTML files cannot have spaces","It slows the browser","It is illegal"], c:0},
        {q:"Which link text is best for accessibility?", opts:["Click here","Read more","Download the course brochure (PDF)","Link"], c:2}
      ],
      project:"Build contact.html with a jump menu (3 sections), a mailto link with a pre-filled subject, a tel link, a WhatsApp link opening safely in a new tab, one download link, and a link back to a second page you create (about.html). Test every link on a phone."
    },
    {day:10, topic:"Embedding Content: iframes, YouTube & Google Maps",
      explanation:`<div class="note-box"><strong>📖 Key definitions</strong>
<ul>
<li><strong><code>&lt;iframe&gt;</code> (inline frame)</strong> — an element that opens a small "window" inside your page and displays another web page or document inside it.</li>
<li><strong>Embed</strong> — to place content that lives on another server (a video, a map, a form) inside your own page.</li>
<li><strong><code>title</code> attribute on an iframe</strong> — a short description of what the frame contains. Screen readers read it aloud, so it is required for accessibility.</li>
<li><strong><code>allowfullscreen</code></strong> — permission for the embedded content (e.g. a video) to be played in full screen.</li>
<li><strong><code>loading="lazy"</code></strong> — tells the browser to load the frame only when the visitor scrolls near it. It keeps your page fast.</li>
<li><strong><code>sandbox</code></strong> — a security attribute that limits what an embedded page is allowed to do inside your page.</li>
<li><strong>Third-party content</strong> — content served by another website (YouTube, Google Maps). You display it, but you do not control it.</li>
</ul>
<strong>⏱️ Time needed:</strong> about 40 minutes &nbsp;·&nbsp; <strong>Level:</strong> Beginner &nbsp;·&nbsp; <strong>No JavaScript in this lesson</strong></div>

<h3>Why this lesson matters</h3>
<p>A training-centre website usually needs a video, a map and sometimes a form from another service. You do not need to build those — the services give you an "embed code" and you place it on your page. This lesson shows you how to do that correctly: visibly, safely and without slowing your site down.</p>

<h3>What an iframe actually is</h3>
<p>An iframe is a framed window in the middle of your page. The content inside that window is a separate document, usually on somebody else's server, with its own styles and its own rules.</p>
<pre><code>&lt;!-- The simplest iframe: it shows your own page inside this page --&gt;
&lt;iframe src="about.html" title="About GIIT" width="100%" height="400"&gt;&lt;/iframe&gt;

&lt;!-- The content between the tags is fallback text for very old browsers --&gt;
&lt;iframe src="about.html" title="About GIIT"&gt;
  Your browser does not support iframes. &lt;a href="about.html"&gt;Open the page&lt;/a&gt;.
&lt;/iframe&gt;</code></pre>

<h3>Embedding a YouTube video</h3>
<p>On YouTube, click <strong>Share → Embed</strong> and copy the code. It always looks like this:</p>
<pre><code>&lt;iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Course introduction video"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy"&gt;
&lt;/iframe&gt;</code></pre>
<p>Points to notice: the URL is <code>/embed/VIDEO_ID</code> (not the normal watch link), the <code>title</code> describes the video, and <code>allowfullscreen</code> lets visitors watch it large.</p>

<h3>Embedding a Google Map</h3>
<pre><code>&lt;!-- In Google Maps: Share → Embed a map → Copy HTML --&gt;
&lt;iframe
  src="https://www.google.com/maps/embed?pb=YOUR_MAP_CODE"
  width="100%"
  height="350"
  style="border:0;"
  title="GIIT campus location on the map"
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"&gt;
&lt;/iframe&gt;</code></pre>
<p>A map with your exact location saves every visitor a phone call — it is one of the highest-value blocks you can add to a contact page.</p>

<h3>Making an embed fit any screen</h3>
<p>If you set a fixed width like <code>width="560"</code>, the frame will overflow on a phone. Two pure-HTML-friendly options:</p>
<pre><code>&lt;!-- Option 1: let it fill the container --&gt;
&lt;iframe src="..." width="100%" height="315" title="..."&gt;&lt;/iframe&gt;

&lt;!-- Option 2: the classic responsive wrapper (CSS handles the ratio) --&gt;
&lt;div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;"&gt;
  &lt;iframe src="..." title="..."
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    allowfullscreen&gt;&lt;/iframe&gt;
&lt;/div&gt;
&lt;!-- 56.25% = 9 ÷ 16, the ratio of a widescreen video --&gt;</code></pre>

<h3>Safety and quality rules</h3>
<ul>
<li><strong>Only embed sources you trust.</strong> An embedded page runs inside your site; a malicious one can mislead your visitors.</li>
<li><strong>Never embed a page that asks for passwords or card details</strong> (banks, payment portals). Send visitors there with a normal link instead.</li>
<li><strong>Always write a <code>title</code>.</strong> Assistive technology announces frames by their title; an untitled frame is a blank box to a blind user.</li>
<li><strong>Use <code>loading="lazy"</code></strong> on video and map frames — they are heavy and rarely visible at first scroll.</li>
<li><strong>Mind page speed:</strong> three heavy frames can make a page feel broken on mobile data. One video plus one map is usually plenty.</li>
</ul>

<h3>Worked example: a "Find us" section</h3>
<pre><code>&lt;section id="find-us"&gt;
  &lt;h2&gt;Find us&lt;/h2&gt;
  &lt;p&gt;12 Allen Avenue, Ikeja, Lagos&lt;/p&gt;

  &lt;div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;"&gt;
    &lt;iframe
      src="https://www.google.com/maps/embed?pb=YOUR_MAP_CODE"
      title="Map showing GIIT campus in Ikeja, Lagos"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"&gt;
    &lt;/iframe&gt;
  &lt;/div&gt;

  &lt;h3&gt;Campus tour&lt;/h3&gt;
  &lt;iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="A short tour of the GIIT campus"
    width="100%" height="315"
    allowfullscreen
    loading="lazy"&gt;
  &lt;/iframe&gt;
&lt;/section&gt;</code></pre>

<h3>Do it yourself (practice — 30 minutes)</h3>
<ol>
<li>Create <strong>media-embed.html</strong> with headings and a short introduction.</li>
<li>Embed one YouTube video using Share → Embed (any educational video). Make it responsive with the ratio wrapper.</li>
<li>Embed a Google Map of your school or area using the share code.</li>
<li>Embed one page of your own project with <code>&lt;iframe src="about.html" title="About page"&gt;&lt;/iframe&gt;</code> and a fallback link.</li>
<li>Add <code>title</code>, <code>loading="lazy"</code> and <code>allowfullscreen</code> where they apply.</li>
<li>Open the page on a phone and confirm nothing overflows the screen.</li>
</ol>
<div class="note-box"><strong>✅ Expected result:</strong> one page containing a responsive video, a map and a framed page of your own — all with titles, lazy loading and no horizontal scrolling on mobile.</div>

<h3>Common mistakes</h3>
<ul>
<li><strong>Mistake:</strong> Pasting the normal YouTube link in <code>src</code>. → <em>Fix:</em> Use the <code>/embed/</code> version from Share → Embed, otherwise the video will not play.</li>
<li><strong>Mistake:</strong> No <code>title</code> attribute. → <em>Fix:</em> Describe the content; it is required for accessibility.</li>
<li><strong>Mistake:</strong> Fixed pixel width on a video frame. → <em>Fix:</em> Use <code>width="100%"</code> plus the padding-ratio wrapper.</li>
<li><strong>Mistake:</strong> Embedding a site that blocks framing. → <em>Fix:</em> Some sites refuse to be embedded; that is their setting, not your bug — link to them instead.</li>
<li><strong>Mistake:</strong> Four or five heavy embeds on one page. → <em>Fix:</em> Keep the essentials and use <code>loading="lazy"</code>.</li>
</ul>

<h3>Pro tips</h3>
<ul>
<li>People trust a map that shows an exact pin: "near the bust stop, opposite the filling station" in the caption helps even more.</li>
<li>For a video that must autoplay muted, add <code>&amp;autoplay=1&amp;mute=1</code> to the embed URL — but never autoplay with sound.</li>
<li>If a client's site refuses to embed, build a "click to view" card with a normal link plus a screenshot.</li>
<li>Keep a comment above each embed explaining what it is for; you will thank yourself when a link stops working months later.</li>
</ul>

<h3>Key terms</h3>
<ul>
<li><strong>iframe</strong> — a frame that displays another document inside your page.</li>
<li><strong>Embed code</strong> — the snippet a service gives you to place its content on your site.</li>
<li><strong>Aspect ratio</strong> — the width-to-height relationship (16:9 for most videos).</li>
<li><strong>Referrer policy</strong> — a setting that controls how much information about your page is shared with the embedded site.</li>
</ul>

<h3>Recap</h3>
<ul>
<li>iframes display other documents inside your page — video, maps or your own pages.</li>
<li>Always add a <code>title</code>, and add <code>loading="lazy"</code> for heavy embeds.</li>
<li>Make frames responsive with <code>width="100%"</code> or the padding-ratio wrapper.</li>
<li>Embed only trusted content, and never embed pages that ask for passwords or payment details.</li>
</ul>`,
      quiz:[
        {q:"What does an iframe do?", opts:["Displays another document inside your page","Creates a login form","Compresses images","Links to another page in a new tab"], c:0},
        {q:"Which attribute describes an iframe's content for screen readers?", opts:["alt","title","label","caption"], c:1},
        {q:"When embedding a YouTube video, the src should use which path?", opts:["/watch?v=ID","/embed/ID","/video/ID","/play/ID"], c:1},
        {q:"What does loading=\"lazy\" do on an iframe?", opts:["Loads it only when the visitor scrolls near it","Blocks the frame completely","Makes the video autoplay","Hides the frame on mobile"], c:0},
        {q:"Why avoid embedding a bank or payment page?", opts:["It is heavier than a video","Visitors cannot see the real address and could be misled","Banks block all iframes","It breaks the layout"], c:1},
        {q:"What does allowfullscreen let a visitor do?", opts:["Watch the video in full screen","Download the video","Comment on the video","Skip adverts"], c:0},
        {q:"A video frame overflows on mobile. Best fix?", opts:["Reduce the height to 100px","Use width=\"100%\" or a padding-ratio wrapper","Remove the video","Add a scrollbar"], c:1},
        {q:"In the padding-ratio wrapper, 56.25% represents:", opts:["A 4:3 ratio","A 16:9 ratio (9 ÷ 16)","A square","A 1:2 ratio"], c:1},
        {q:"Which embed costs the most page speed?", opts:["A text link","An image icon","A map or video iframe","A list item"], c:2},
        {q:"If a website refuses to be embedded, what should you do?", opts:["Link to it normally instead","Force it with sandbox=\"allow-all\"","Embed it anyway","Use three nested iframes"], c:0}
      ],
      project:"Build media-embed.html with a responsive YouTube embed, a Google Map of your area, and one iframe showing a page from your own project. Every frame needs a title and lazy loading, and nothing may overflow on a phone screen."
    },
    {day:11, topic:"HTML Best Practices & Performance",
      explanation:`<h3>HTML Best Practices</h3><p>Writing clean, maintainable HTML is crucial for professional development:</p><h4>1. Use Semantic Tags</h4><p>Always prefer semantic tags over generic divs and spans.</p><h4>2. Proper Indentation</h4><p>Use consistent 2-space indentation for readability.</p><h4>3. Close All Tags</h4><p>Even though some tags are self-closing, always close paired tags.</p><h4>4. Use Lowercase Tags</h4><p>HTML is case-insensitive, but lowercase is the standard convention.</p><h4>5. Always Include alt on Images</h4><p>For accessibility and SEO.</p><h3>Performance Tips</h3><p><strong>Lazy Loading:</strong> Load images only when they enter the viewport:</p><pre><code>&lt;img src="photo.jpg" loading="lazy" alt="Photo"&gt;</code></pre><p><strong>Defer Scripts:</strong> Load JS without blocking HTML parsing:</p><pre><code>&lt;script src="app.js" defer&gt;&lt;/script&gt;</code></pre><p><strong>Async Scripts:</strong> Load JS in parallel:</p><pre><code>&lt;script src="analytics.js" async&gt;&lt;/script&gt;</code></pre><p><strong>Preload Critical Resources:</strong></p><pre><code>&lt;link rel="preload" href="font.woff2" as="font" crossorigin&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz:[{q:"What does loading='lazy' do?",opts:["Loads image only when visible","Slows down loading","Makes image smaller","Hides the image"],c:0},{q:"What does the defer attribute do?",opts:["Loads script without blocking HTML","Defers to next page","Deletes the script","Delays forever"],c:0},{q:"Should you always use alt on images?",opts:["Yes, for accessibility","No, it's optional","Only for large images","Only for logos"],c:0},{q:"What case should HTML tags use?",opts:["Lowercase","Uppercase","CamelCase","Any case"],c:0},{q:"What does async do on a script tag?",opts:["Loads script in parallel with HTML","Makes code synchronous","Delays execution","Adds error handling"],c:0},{q:"What does preload do?",opts:["Tells browser to fetch resource early","Pre-renders the page","Loads before HTML","Caches forever"],c:0},{q:"Should you close all HTML tags?",opts:["Yes, for clean code","No, it's optional","Only div tags","Only in HTML5"],c:0},{q:"What is the recommended indentation?",opts:["2 spaces","4 tabs","8 spaces","No indentation"],c:0},{q:"Why use semantic HTML over divs?",opts:["Better accessibility, SEO, readability","It's faster","Smaller file size","Required by browsers"],c:0},{q:"What does the 'as' attribute do in preload?",opts:["Specifies resource type","Sets alias","Assigns value","Creates a variable"],c:0}],
      project:"Take any previous project and refactor it following all best practices: semantic tags, proper indentation, alt text, lazy loading for images, and deferred scripts."
    },
    {day:12, topic:"HTML Final Project: Build a Complete Website",
      explanation:`<h3>Putting It All Together</h3><p>In this final lesson, you'll combine everything you've learned to build a complete multi-section website. Your site should demonstrate mastery of:</p><h4>Required Sections:</h4><p>1. <strong>Header & Navigation</strong> — Using semantic &lt;header&gt; and &lt;nav&gt;</p><p>2. <strong>Hero Section</strong> — Main introduction with heading and image</p><p>3. <strong>About Section</strong> — Using &lt;section&gt; and &lt;article&gt;</p><p>4. <strong>Services/Features</strong> — Using lists and cards</p><p>5. <strong>Contact Form</strong> — With validation, multiple input types</p><p>6. <strong>Table Section</strong> — Displaying data in a table</p><p>7. <strong>Media Section</strong> — Video or audio embed</p><p>8. <strong>Footer</strong> — With links, copyright, social media</p><h4>Requirements:</h4><p>• Use semantic HTML throughout</p><p>• Include proper meta tags in head</p><p>• All images must have alt text</p><p>• Form must have validation</p><p>• Use at least 3 different input types</p><p>• Include internal anchor links for navigation</p><p>• Use comments to organize your code</p>

<h3>🔍 Deeper Understanding</h3>
<p>HTML is not a programming language — it is a <strong>markup language</strong>. That means it describes structure and meaning, not logic. When a browser reads your HTML, it builds a tree called the <strong>DOM (Document Object Model)</strong>. Every tag becomes a node in that tree.</p>
<p>Good HTML is <em>semantic</em>: you choose tags because of what the content <strong>means</strong>, not only how it looks. Looks belong in CSS. Behavior belongs in JavaScript.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Always write a proper document shell: <code>DOCTYPE</code>, <code>html</code>, <code>head</code>, <code>body</code>.</li>
<li>Use one <code>h1</code> per page for the main title; nest headings in order (h2 → h3).</li>
<li>Give every image a meaningful <code>alt</code> attribute for accessibility and SEO.</li>
<li>Prefer semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code>) over endless <code>div</code>s.</li>
<li>Keep attributes quoted and nest tags correctly — broken nesting causes layout bugs that are hard to debug.</li>
</ul>
<h3>🧪 Try This Mentally</h3>
<p>Before coding, sketch the page structure on paper: header, main sections, footer. Then translate each box into a semantic tag. This habit makes you faster and reduces messy markup.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Forgetting to close tags (or mismatching open/close pairs).</li>
<li>Putting visible content in <code>head</code> instead of <code>body</code>.</li>
<li>Using <code>br</code> for spacing instead of CSS margin/padding.</li>
<li>Inline styles everywhere — hard to maintain later.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> By the end, you should explain the topic in your own words and rebuild the examples without looking.</div>
`,
      quiz:[{q:"Which is the correct order for building a webpage?",opts:["DOCTYPE, html, head, body","body, head, html, DOCTYPE","html, body, head, DOCTYPE","head, body, html, DOCTYPE"],c:0},{q:"How do you create an internal page link?",opts:["Use # with an id","Use href=internal","Use link=page","Use goto=section"],c:0},{q:"What should every image have?",opts:["alt attribute","title attribute","caption","border"],c:0},{q:"Which tag wraps the entire page content?",opts:["<html>","<body>","<div>","<main>"],c:0},{q:"Where do CSS files get linked?",opts:["In the <head>","In the <body>","In the <footer>","Anywhere"],c:0},{q:"What is the purpose of comments in HTML?",opts:["Document code for developers","Speed up the page","Add hidden content","Create tooltips"],c:0},{q:"Which element is best for a navigation menu?",opts:["<nav>","<div>","<menu>","<header>"],c:0},{q:"How do you add a copyright symbol?",opts:["&copy; or &#169;","(c)","[copy]","<copy>"],c:0},{q:"What makes a good HTML structure?",opts:["Clean, semantic, well-indented","Lots of divs","Inline styles","No comments"],c:0},{q:"Should forms always have a submit button?",opts:["Yes","No","Only for login","Only with JavaScript"],c:0}],
      project:"Build a complete portfolio website with: navigation with anchor links, hero section, about me, skills table, project showcase, contact form with validation, media section, and footer. Use ALL HTML concepts learned in this course."
    }
  ]
},

// ╔══════════════════════════════════════════╗
// ║          🎨 CSS COURSE                   ║
// ╚══════════════════════════════════════════╝
"CSS": {
  name: "CSS",
  icon: "🎨",
  color: "blue",
  description: "Master styling, layouts, animations and responsive design",
  days: [
    {day:1, topic:"Introduction to CSS & Selectors",
      explanation:`<h3>What is CSS?</h3><p>CSS (Cascading Style Sheets) controls the <strong>visual presentation</strong> of HTML elements. While HTML defines structure, CSS defines how it looks.</p><h3>Three Ways to Add CSS</h3><p><strong>1. Inline:</strong> Directly on elements (avoid this)</p><pre><code>&lt;p style="color: red;"&gt;Red text&lt;/p&gt;</code></pre><p><strong>2. Internal:</strong> In the &lt;head&gt; with &lt;style&gt; tag</p><pre><code>&lt;style&gt;
  p { color: red; }
&lt;/style&gt;</code></pre><p><strong>3. External:</strong> Separate .css file (recommended)</p><pre><code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></pre><h3>CSS Selectors</h3><p>Selectors target HTML elements to style them:</p><pre><code>/* Element selector */
p { color: blue; }

/* Class selector */
.highlight { background: yellow; }

/* ID selector */
#header { font-size: 24px; }

/* Universal selector */
* { margin: 0; padding: 0; }

/* Descendant selector */
div p { color: green; }

/* Group selector */
h1, h2, h3 { font-family: Arial; }</code></pre><h3>CSS Specificity</h3><p>When multiple rules target the same element, specificity determines which wins:</p><p>Inline styles > ID > Class > Element > Universal</p>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What does CSS stand for?",opts:["Cascading Style Sheets","Creative Style System","Computer Style Sheets","Colorful Style Sheets"],c:0},{q:"Which is the recommended way to add CSS?",opts:["External stylesheet","Inline styles","Internal styles","JavaScript"],c:0},{q:"How do you select a class in CSS?",opts:[".classname","#classname","classname","*classname"],c:0},{q:"How do you select an ID?",opts:["#idname",".idname","idname","*idname"],c:0},{q:"What is CSS specificity?",opts:["Priority system for conflicting rules","Page speed measurement","File size limit","Color accuracy"],c:0},{q:"Which selector targets ALL elements?",opts:["*","all","everything","body"],c:0},{q:"Which has higher specificity: class or ID?",opts:["ID","Class","They're equal","Depends on order"],c:0},{q:"What does 'cascading' mean in CSS?",opts:["Rules flow down and can override each other","Creates waterfalls","Makes animations","Adds depth"],c:0},{q:"Which tag links an external CSS file?",opts:["<link>","<css>","<style>","<stylesheet>"],c:0},{q:"Can you group selectors?",opts:["Yes, with commas","No","Only IDs","Only classes"],c:0}],
      project:"Create a CSS file that styles a basic HTML page: set a font family on the body, color headings, add background colors to sections, style links with hover effects, and use at least 5 different selectors."
    },
    {day:2, topic:"Colors, Backgrounds & Typography",
      explanation:`<h3>CSS Colors</h3><p>CSS supports multiple color formats:</p><pre><code>color: red;                    /* Named */
color: #FF5733;                /* Hex */
color: rgb(255, 87, 51);       /* RGB */
color: rgba(255, 87, 51, 0.5); /* RGBA (with opacity) */
color: hsl(9, 100%, 60%);     /* HSL */</code></pre><h3>Backgrounds</h3><pre><code>background-color: #f0f0f0;
background-image: url('bg.jpg');
background-size: cover;
background-position: center;
background-repeat: no-repeat;
background-attachment: fixed;

/* Gradient backgrounds */
background: linear-gradient(135deg, #667eea, #764ba2);
background: radial-gradient(circle, #ff6b6b, #feca57);</code></pre><h3>Typography</h3><pre><code>font-family: 'Arial', sans-serif;
font-size: 16px;
font-weight: bold;     /* 100-900 or keywords */
font-style: italic;
line-height: 1.6;
letter-spacing: 1px;
text-align: center;
text-transform: uppercase;
text-decoration: underline;
text-shadow: 2px 2px 4px rgba(0,0,0,0.3);</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"Which property changes text color?",opts:["color","font-color","text-color","foreground"],c:0},{q:"What does rgba add over rgb?",opts:["Alpha/opacity channel","Red brightness","Animation","Rounding"],c:0},{q:"How do you create a gradient background?",opts:["linear-gradient()","gradient()","bg-gradient()","color-gradient()"],c:0},{q:"Which property controls space between lines?",opts:["line-height","text-spacing","row-height","spacing"],c:0},{q:"What does text-transform: uppercase do?",opts:["Makes all text uppercase","Moves text up","Increases font size","Adds bold"],c:0},{q:"Which property adds shadow to text?",opts:["text-shadow","shadow","font-shadow","text-effect"],c:0},{q:"What is the hex code for white?",opts:["#FFFFFF","#000000","#FF0000","#00FF00"],c:0},{q:"Which property sets the font?",opts:["font-family","font-style","text-font","font-type"],c:0},{q:"What does background-size: cover do?",opts:["Scales image to cover entire container","Makes background small","Repeats background","Removes background"],c:0},{q:"What does font-weight: 700 mean?",opts:["Bold","Normal","Light","Extra Light"],c:0}],
      project:"Design a styled landing section with: gradient background, custom fonts, proper line-height, text shadows on headings, and a color scheme using at least 3 color formats (hex, rgb, hsl)."
    },
    {day:3, topic:"The Box Model & Spacing", explanation:`<h3>The CSS Box Model</h3><p>Every HTML element is a box with 4 layers:</p><pre><code>/* From inside out: */
Content → Padding → Border → Margin</code></pre><p><strong>Content</strong> — The actual content (text, image)</p><p><strong>Padding</strong> — Space between content and border</p><p><strong>Border</strong> — The edge around padding</p><p><strong>Margin</strong> — Space outside the border</p><pre><code>.box {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px;
}</code></pre><h3>Box Sizing</h3><p>By default, width doesn't include padding and border. Fix this with:</p><pre><code>* { box-sizing: border-box; }</code></pre><p>Now width includes padding and border — much more intuitive!</p><h3>Margin Shortcuts</h3><pre><code>margin: 10px;              /* all sides */
margin: 10px 20px;         /* top/bottom left/right */
margin: 10px 20px 30px;    /* top left/right bottom */
margin: 10px 20px 30px 40px; /* top right bottom left */
margin: 0 auto;            /* center horizontally */</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What are the 4 layers of the box model?",opts:["Content, Padding, Border, Margin","Width, Height, Depth, Color","Top, Right, Bottom, Left","Header, Body, Footer, Sidebar"],c:0},{q:"What is padding?",opts:["Space between content and border","Space outside the element","The border thickness","The content itself"],c:0},{q:"What is margin?",opts:["Space outside the border","Space inside the element","The border style","The content width"],c:0},{q:"What does box-sizing: border-box do?",opts:["Includes padding and border in width","Removes borders","Adds extra padding","Makes element full width"],c:0},{q:"How do you center a block element horizontally?",opts:["margin: 0 auto","text-align: center","float: center","position: center"],c:0},{q:"What does margin: 10px 20px mean?",opts:["10px top/bottom, 20px left/right","10px all sides","20px all sides","10px top, 20px bottom"],c:0},{q:"Does width include padding by default?",opts:["No","Yes","Sometimes","Only in Firefox"],c:0},{q:"What is the border shorthand?",opts:["border: 1px solid black","border: black 1px solid","border-style: 1px black","border-width: solid black"],c:0},{q:"What does margin collapse mean?",opts:["Adjacent vertical margins merge to the larger one","Margins disappear","Margins double","Margins become padding"],c:0},{q:"Which property sets space inside an element?",opts:["padding","margin","spacing","indent"],c:0}],
      project:"Create a card component with visible box model properties: padding, border, margin. Create 3 cards side by side and demonstrate margin collapse. Use box-sizing: border-box globally."
    },
    {day:4, topic:"CSS Flexbox Layout", explanation:`<h3>Introduction to Flexbox</h3><p>Flexbox is a one-dimensional layout method for arranging items in rows or columns:</p><pre><code>.container {
  display: flex;
  justify-content: center;  /* horizontal alignment */
  align-items: center;      /* vertical alignment */
  gap: 16px;                /* space between items */
}

.item {
  flex: 1;  /* grow equally */
}</code></pre><h3>Flex Direction</h3><pre><code>flex-direction: row;          /* default: left to right */
flex-direction: row-reverse;   /* right to left */
flex-direction: column;        /* top to bottom */
flex-direction: column-reverse; /* bottom to top */</code></pre><h3>Justify Content (Main Axis)</h3><pre><code>justify-content: flex-start;    /* pack at start */
justify-content: flex-end;      /* pack at end */
justify-content: center;        /* center */
justify-content: space-between; /* even space, no edge space */
justify-content: space-around;  /* even space, half edge space */
justify-content: space-evenly;  /* perfectly even space */</code></pre><h3>Align Items (Cross Axis)</h3><pre><code>align-items: stretch;    /* fill height (default) */
align-items: flex-start; /* align to top */
align-items: flex-end;   /* align to bottom */
align-items: center;     /* center vertically */</code></pre><h3>Flex Wrap</h3><pre><code>flex-wrap: nowrap;  /* single line (default) */
flex-wrap: wrap;    /* wrap to next line */</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What display value creates a flex container?",opts:["flex","flexbox","block-flex","inline-flex-box"],c:0},{q:"Which property controls horizontal alignment?",opts:["justify-content","align-items","text-align","horizontal-align"],c:0},{q:"Which property controls vertical alignment?",opts:["align-items","justify-content","vertical-align","flex-align"],c:0},{q:"What does flex-direction: column do?",opts:["Stacks items vertically","Creates table columns","Reverses order","Adds columns"],c:0},{q:"What does flex-wrap: wrap do?",opts:["Items wrap to next line when full","Prevents wrapping","Wraps text only","Adds word wrap"],c:0},{q:"What does flex: 1 do on a child?",opts:["Makes it grow to fill available space","Sets width to 1px","Makes it invisible","Sets opacity to 1"],c:0},{q:"What does space-between do?",opts:["Even space between, none at edges","Space around items","Center items","Pack at start"],c:0},{q:"What does gap do in flexbox?",opts:["Adds space between items","Creates gaps in layout","Removes items","Adds margin"],c:0},{q:"Is flexbox one or two dimensional?",opts:["One dimensional","Two dimensional","Three dimensional","No dimensions"],c:0},{q:"What is the default flex-direction?",opts:["row","column","row-reverse","none"],c:0}],
      project:"Build a responsive navigation bar and a card layout using Flexbox only. The nav should have logo on left, links on right. Cards should be 3 per row and wrap on smaller screens."
    },
    {day:5, topic:"CSS Grid Layout", explanation:`<h3>CSS Grid</h3><p>Grid is a two-dimensional layout system — it handles both columns AND rows:</p><pre><code>.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */
  grid-template-rows: auto;
  gap: 20px;
}</code></pre><h3>Defining Columns</h3><pre><code>grid-template-columns: 200px 1fr 1fr;  /* fixed + flexible */
grid-template-columns: repeat(3, 1fr);  /* 3 equal */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); /* responsive */</code></pre><h3>Placing Items</h3><pre><code>.item {
  grid-column: 1 / 3;  /* span columns 1-2 */
  grid-row: 1 / 2;     /* row 1 */
}</code></pre><h3>Grid Template Areas</h3><pre><code>.container {
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"Is CSS Grid one or two dimensional?",opts:["Two dimensional","One dimensional","Three dimensional","None"],c:0},{q:"What does 1fr mean?",opts:["One fraction of available space","1 pixel","1 foot","1 frame"],c:0},{q:"What does repeat(3, 1fr) create?",opts:["3 equal columns","3 rows","3 grids","1 column repeated"],c:0},{q:"What does grid-template-areas do?",opts:["Defines named layout areas","Creates area measurements","Adds grid lines","Sets grid size"],c:0},{q:"How do you make a grid responsive?",opts:["auto-fit with minmax()","Using media queries only","Setting max-width","Using percentages"],c:0},{q:"What does gap do in grid?",opts:["Adds space between grid items","Creates empty cells","Removes items","Adds borders"],c:0},{q:"How do you span an item across 2 columns?",opts:["grid-column: span 2","column-span: 2","width: 2cols","grid-span: 2"],c:0},{q:"What is the difference between Grid and Flexbox?",opts:["Grid is 2D, Flexbox is 1D","They are the same","Grid is older","Flexbox is 2D"],c:0},{q:"What does place-items: center do?",opts:["Centers items both ways","Places at start","Creates center column","Aligns text"],c:0},{q:"Can you nest grids?",opts:["Yes","No","Only in Chrome","Only with flexbox"],c:0}],
      project:"Build a complete page layout using CSS Grid: header spanning full width, sidebar + main content area, and footer. Make it responsive using auto-fit and minmax()."
    },
    {day:6, topic:"CSS Transitions & Animations", explanation:`<h3>CSS Transitions</h3><p>Transitions create smooth changes between property values:</p><pre><code>.button {
  background: blue;
  transition: all 0.3s ease;
}
.button:hover {
  background: red;
  transform: scale(1.05);
}</code></pre><h3>Transition Properties</h3><pre><code>transition-property: background, transform;
transition-duration: 0.3s;
transition-timing-function: ease-in-out;
transition-delay: 0.1s;

/* Shorthand */
transition: background 0.3s ease 0.1s;</code></pre><h3>CSS Animations</h3><p>Animations allow complex multi-step changes:</p><pre><code>@keyframes slideIn {
  0% { transform: translateX(-100%); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
}

.element {
  animation: slideIn 0.5s ease-out forwards;
}</code></pre><h3>Animation Properties</h3><pre><code>animation-name: slideIn;
animation-duration: 0.5s;
animation-timing-function: ease;
animation-delay: 0s;
animation-iteration-count: infinite;
animation-direction: alternate;
animation-fill-mode: forwards;</code></pre><h3>CSS Transforms</h3><pre><code>transform: translateX(50px);
transform: rotate(45deg);
transform: scale(1.2);
transform: skew(10deg);
transform: perspective(500px) rotateY(30deg); /* 3D */</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What does a CSS transition do?",opts:["Creates smooth property changes","Redirects to another page","Transitions between pages","Transforms elements"],c:0},{q:"What does @keyframes define?",opts:["Animation stages","Key press events","Frame rate","Keyboard shortcuts"],c:0},{q:"What does animation-fill-mode: forwards do?",opts:["Keeps final state after animation ends","Plays forward only","Fills with color","Moves forward"],c:0},{q:"What does transform: scale(2) do?",opts:["Doubles the element size","Moves element 2px","Rotates 2 degrees","Sets opacity to 2"],c:0},{q:"What timing function creates a bounce effect?",opts:["cubic-bezier with negative values","linear","ease-in","ease-out"],c:0},{q:"What does transition: all 0.3s ease mean?",opts:["All properties animate over 0.3 seconds with ease timing","Transition to all pages","Move all elements","Wait 0.3 seconds"],c:0},{q:"Can you animate transform?",opts:["Yes","No","Only in Chrome","Only 2D"],c:0},{q:"What does animation-iteration-count: infinite do?",opts:["Loops animation forever","Runs once","Counts iterations","Stops animation"],c:0},{q:"What creates a 3D rotation effect?",opts:["perspective() with rotate3d()","rotate() alone","3d-transform","depth: 3d"],c:0},{q:"What does animation-direction: alternate do?",opts:["Reverses direction each cycle","Only plays forward","Skips every other frame","Alternates elements"],c:0}],
      project:"Create an animated landing page with: hover transitions on buttons and cards, a @keyframes entrance animation for the hero text, a pulsing element, and a 3D flip card effect."
    },
    {day:7, topic:"Responsive Design & Media Queries", explanation:`<h3>What is Responsive Design?</h3><p>Making websites look good on ALL screen sizes — phones, tablets, desktops.</p><h3>The Viewport Meta Tag</h3><pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre><h3>Media Queries</h3><pre><code>/* Mobile first approach */
.container { padding: 16px; }

@media (min-width: 768px) {
  .container { padding: 24px; max-width: 720px; }
}

@media (min-width: 1024px) {
  .container { max-width: 960px; }
}

@media (min-width: 1200px) {
  .container { max-width: 1140px; }
}</code></pre><h3>Responsive Units</h3><pre><code>/* Relative units */
em — relative to parent font-size
rem — relative to root font-size
% — relative to parent
vw — 1% of viewport width
vh — 1% of viewport height
clamp(min, preferred, max) — responsive value</code></pre><h3>Responsive Images</h3><pre><code>img {
  max-width: 100%;
  height: auto;
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What is responsive design?",opts:["Making sites work on all screen sizes","Making fast websites","Adding animations","Using CSS Grid"],c:0},{q:"What does the viewport meta tag do?",opts:["Ensures proper scaling on mobile","Creates a viewport","Adds a border","Sets page width"],c:0},{q:"What is a media query?",opts:["CSS rules based on screen conditions","A database query","A JavaScript function","An HTML tag"],c:0},{q:"What does min-width: 768px mean?",opts:["Applies when screen is 768px or wider","Max width is 768px","Width is exactly 768px","Minimum content is 768px"],c:0},{q:"What unit is relative to viewport width?",opts:["vw","px","em","rem"],c:0},{q:"What does clamp() do?",opts:["Sets value between min and max","Clamps element in place","Locks position","Limits clicks"],c:0},{q:"What is mobile-first approach?",opts:["Design for mobile first, then add larger styles","Desktop first","Tablet first","No mobile support"],c:0},{q:"How do you make images responsive?",opts:["max-width: 100%; height: auto","width: 100vw","resize: auto","flex: responsive"],c:0},{q:"What does rem unit refer to?",opts:["Root element font size","Relative element margin","Regular margin","Random measurement"],c:0},{q:"Which approach is recommended: mobile-first or desktop-first?",opts:["Mobile-first","Desktop-first","Both equally","Neither"],c:0}],
      project:"Take your Grid layout from Day 5 and make it fully responsive: single column on mobile, 2 columns on tablet, 3 columns on desktop. Use media queries and responsive units."
    },
    {day:8, topic:"CSS Variables & Custom Properties", explanation:`<h3>CSS Custom Properties (Variables)</h3><p>CSS variables let you store values and reuse them throughout your stylesheet:</p><pre><code>:root {
  --primary: #6C63FF;
  --secondary: #FF6584;
  --bg: #f5f5f5;
  --text: #333;
  --radius: 8px;
  --shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.button {
  background: var(--primary);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.card {
  background: var(--bg);
  color: var(--text);
}</code></pre><h3>Dark Mode with Variables</h3><pre><code>body.dark-mode {
  --bg: #1a1a2e;
  --text: #e0e0e0;
  --primary: #8B83FF;
}</code></pre><h3>Variable Fallbacks</h3><pre><code>color: var(--accent, blue); /* uses blue if --accent not defined */</code></pre><h3>Variables in calc()</h3><pre><code>:root { --spacing: 8px; }
.element { padding: calc(var(--spacing) * 2); } /* 16px */</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"How do you define a CSS variable?",opts:["--variable-name: value","$variable: value","@variable: value","var(name): value"],c:0},{q:"How do you use a CSS variable?",opts:["var(--variable-name)","$(variable-name)","use(variable)","@variable"],c:0},{q:"Where should global variables be defined?",opts:[":root selector","body selector","html selector","* selector"],c:0},{q:"Can CSS variables change with classes?",opts:["Yes, override in different selectors","No, they're constant","Only with JavaScript","Only in media queries"],c:0},{q:"What is a variable fallback?",opts:["Default value if variable is undefined","A backup file","An error handler","A second variable"],c:0},{q:"How do you implement dark mode with variables?",opts:["Override variables in a dark-mode class","Create new stylesheet","Use media queries only","Change HTML"],c:0},{q:"Can you use variables in calc()?",opts:["Yes","No","Only numbers","Only in Chrome"],c:0},{q:"What does :root refer to?",opts:["The html element","The body element","The first div","The viewport"],c:0},{q:"Are CSS variables inherited by children?",opts:["Yes","No","Only direct children","Only with !important"],c:0},{q:"Can JavaScript access CSS variables?",opts:["Yes, with getComputedStyle","No","Only in development","Only with jQuery"],c:0}],
      project:"Create a theme system using CSS variables: define colors, spacing, border-radius, and shadows as variables. Implement a dark mode toggle that switches all colors by toggling a class."
    },
    {day:9, topic:"CSS Pseudo-classes & Pseudo-elements", explanation:`<h3>Pseudo-classes</h3><p>Target elements based on their state or position:</p><pre><code>a:hover { color: red; }
a:active { color: darkred; }
a:visited { color: purple; }
input:focus { border-color: blue; }
button:disabled { opacity: 0.5; }

/* Structural */
li:first-child { font-weight: bold; }
li:last-child { border: none; }
li:nth-child(2n) { background: #f0f0f0; } /* even */
li:nth-child(odd) { background: white; }
p:not(.special) { color: gray; }</code></pre><h3>Pseudo-elements</h3><p>Style specific parts of an element:</p><pre><code>p::first-line { font-weight: bold; }
p::first-letter { font-size: 2em; float: left; }

/* Generated content */
.quote::before { content: '"'; font-size: 2em; }
.quote::after { content: '"'; font-size: 2em; }

/* Custom checkbox */
.checkbox::before {
  content: '';
  width: 20px; height: 20px;
  border: 2px solid #333;
  display: inline-block;
}

::placeholder { color: #999; }
::selection { background: blue; color: white; }</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What does :hover target?",opts:["Element when mouse is over it","Floating elements","Hidden elements","Dragged elements"],c:0},{q:"What does :nth-child(2n) select?",opts:["Every even child","Second child only","Two children","Every other starting from 2nd"],c:0},{q:"What does ::before do?",opts:["Inserts content before element","Moves element before sibling","Selects previous element","Adds space before"],c:0},{q:"What does ::after do?",opts:["Inserts content after element","Moves element after sibling","Selects next element","Adds space after"],c:0},{q:"What does :focus target?",opts:["Currently focused element","First element","Fixed element","Floating element"],c:0},{q:"What is the content property used for?",opts:["Setting text/image for ::before/::after","Adding HTML content","Creating content areas","Setting innerHTML"],c:0},{q:"What does :not() do?",opts:["Selects elements that DON'T match","Removes elements","Hides elements","Negates styles"],c:0},{q:"What does ::selection style?",opts:["Highlighted/selected text","Selected options","First selection","Mouse selection area"],c:0},{q:"What does :first-child select?",opts:["First child of its parent","First element on page","First class","Main element"],c:0},{q:"Can ::before have layout properties?",opts:["Yes, it creates a box","No, only text","Only inline","Only with flexbox"],c:0}],
      project:"Create a styled list with: alternating row colors using nth-child, hover effects, custom bullet points using ::before, a drop-cap effect with ::first-letter, and custom text selection colors."
    },
    {day:10, topic:"Advanced CSS: Filters, Blend Modes & Clip-path", explanation:`<h3>CSS Filters</h3><pre><code>img { filter: blur(5px); }
img { filter: brightness(1.2); }
img { filter: contrast(150%); }
img { filter: grayscale(100%); }
img { filter: sepia(80%); }
img { filter: saturate(200%); }
img { filter: hue-rotate(90deg); }
img { filter: drop-shadow(4px 4px 8px rgba(0,0,0,0.3)); }

/* Multiple filters */
img { filter: contrast(120%) brightness(1.1) saturate(130%); }</code></pre><h3>Backdrop Filter (Glass Effect)</h3><pre><code>.glass {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.2);
}</code></pre><h3>Blend Modes</h3><pre><code>mix-blend-mode: multiply;
mix-blend-mode: screen;
mix-blend-mode: overlay;
background-blend-mode: overlay;</code></pre><h3>Clip-path</h3><pre><code>clip-path: circle(50%);
clip-path: polygon(50% 0%, 100% 100%, 0% 100%); /* triangle */
clip-path: inset(10px 20px 30px 40px);</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What does filter: blur() do?",opts:["Blurs the element","Removes element","Hides element","Moves element"],c:0},{q:"What creates a glassmorphism effect?",opts:["backdrop-filter: blur() with transparent bg","filter: glass()","background: glass","opacity: glass"],c:0},{q:"What does grayscale(100%) do?",opts:["Makes image black and white","Makes gray background","Adds gray border","Removes colors partially"],c:0},{q:"What does mix-blend-mode control?",opts:["How element blends with what's behind it","Mixing animations","Blending colors","Creating transitions"],c:0},{q:"What does clip-path do?",opts:["Clips element to a shape","Creates a file path","Copies element","Adds a border"],c:0},{q:"Can you combine multiple filters?",opts:["Yes, space-separated","No","Only two","Only with JavaScript"],c:0},{q:"What shape does polygon(50% 0%, 100% 100%, 0% 100%) create?",opts:["Triangle","Circle","Square","Star"],c:0},{q:"What does backdrop-filter affect?",opts:["Area behind the element","The element itself","The parent","The children"],c:0},{q:"What does sepia() filter do?",opts:["Adds warm brownish tone","Makes black and white","Adds blue tone","Removes colors"],c:0},{q:"Can clip-path be animated?",opts:["Yes, with transition","No","Only in Chrome","Only with JavaScript"],c:0}],
      project:"Create an image gallery with: hover effects using filters (grayscale to color), a glassmorphism card overlay, and creative shapes using clip-path. Add smooth transitions."
    },
    {day:11, topic:"CSS Architecture & Best Practices", explanation:`<h3>CSS Organization</h3><p>Good CSS architecture makes code maintainable and scalable:</p><h4>1. Use a Reset or Normalize</h4><pre><code>*, *::before, *::after {
  margin: 0; padding: 0;
  box-sizing: border-box;
}</code></pre><h4>2. Follow a Naming Convention (BEM)</h4><pre><code>/* Block Element Modifier */
.card { }           /* Block */
.card__title { }     /* Element */
.card--featured { }  /* Modifier */</code></pre><h4>3. Organize Your Stylesheet</h4><pre><code>/* 1. Variables */
/* 2. Reset/Base */
/* 3. Typography */
/* 4. Layout */
/* 5. Components */
/* 6. Utilities */
/* 7. Media Queries */</code></pre><h4>4. Performance Tips</h4><p>• Avoid expensive selectors (deeply nested)</p><p>• Use transform and opacity for animations (GPU-accelerated)</p><p>• Minimize repaints and reflows</p><p>• Use <code>will-change</code> for known animations</p>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"What does BEM stand for?",opts:["Block Element Modifier","Best Element Method","Basic Extended Model","Browser Element Manager"],c:0},{q:"Why use box-sizing: border-box?",opts:["Width includes padding and border","Removes all borders","Makes elements smaller","Adds extra space"],c:0},{q:"Which properties are GPU-accelerated?",opts:["transform and opacity","color and background","width and height","margin and padding"],c:0},{q:"What is a CSS reset?",opts:["Removes default browser styles","Resets the page","Clears the cache","Restarts CSS"],c:0},{q:"What does will-change do?",opts:["Hints browser about upcoming animation","Changes the will","Predicts user action","Auto-updates"],c:0},{q:"What is the BEM naming for a card's title?",opts:[".card__title",".card-title",".card.title",".card_title"],c:0},{q:"Should you use deep nesting in CSS?",opts:["No, keep selectors shallow","Yes, always","Only for IDs","Only in dark mode"],c:0},{q:"What should come first in your stylesheet?",opts:["Variables and resets","Media queries","Components","Animations"],c:0},{q:"What causes a CSS repaint?",opts:["Changing visual properties like color","Changing transform","Changing opacity","Scrolling"],c:0},{q:"Is BEM a framework?",opts:["No, it's a naming convention","Yes","It's a library","It's a preprocessor"],c:0}],
      project:"Refactor a messy CSS file using BEM naming, organize it into sections (variables, base, layout, components, utilities), add a reset, and optimize animations to use transform/opacity."
    },
    {day:12, topic:"CSS Final Project: Complete Responsive Website", explanation:`<h3>Final Project</h3><p>Build a complete, polished, responsive website using all CSS concepts:</p><h4>Requirements:</h4><p>1. <strong>Design System</strong> — CSS variables for colors, spacing, typography</p><p>2. <strong>Layout</strong> — Flexbox AND Grid used appropriately</p><p>3. <strong>Responsive</strong> — Mobile, tablet, desktop breakpoints</p><p>4. <strong>Animations</strong> — Transitions, keyframes, transforms</p><p>5. <strong>Advanced CSS</strong> — Pseudo-elements, filters, gradients</p><p>6. <strong>Dark Mode</strong> — Toggle with CSS variables</p><p>7. <strong>BEM Naming</strong> — Organized, clean code</p><p>8. <strong>Accessibility</strong> — Focus styles, contrast, reduced-motion</p><h4>Sections to Include:</h4><p>• Hero with animated gradient background</p><p>• Feature cards with hover effects</p><p>• Pricing table using Grid</p><p>• Testimonials carousel-style layout</p><p>• Contact form with styled inputs</p><p>• Animated footer</p>

<h3>🔍 Deeper Understanding</h3>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. "Cascading" means styles can come from many places (browser defaults, your stylesheet, inline styles) and the browser decides the winner using <strong>specificity</strong> and source order.</p>
<p>Think of CSS as three big jobs: <strong>selectors</strong> (what to style), <strong>properties</strong> (what to change), and <strong>layout</strong> (how boxes sit on the page).</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use a simple naming system (BEM helps): <code>.card</code>, <code>.card__title</code>, <code>.card--featured</code>.</li>
<li>Prefer classes over IDs for styling; keep IDs for unique page anchors/JS hooks.</li>
<li>Mobile-first: write base styles for small screens, then enhance with <code>min-width</code> media queries.</li>
<li>Use CSS variables for colors, spacing, and fonts so themes stay consistent.</li>
<li>Animate <code>transform</code> and <code>opacity</code> when possible — they are cheaper for the browser.</li>
</ul>
<h3>🧪 Box Model Reminder</h3>
<p>Every element is a box: content → padding → border → margin. Set <code>box-sizing: border-box</code> globally so width includes padding and border. This alone prevents countless layout headaches.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Fighting specificity with too many <code>!important</code> flags.</li>
<li>Using fixed pixel widths that break on mobile.</li>
<li>Deep selector nesting that becomes unmaintainable.</li>
<li>Forgetting focus styles — keyboard users need them.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Recreate the examples, then change colors/spacing using variables only.</div>
`,
      quiz:[{q:"Which layout is best for a card grid?",opts:["CSS Grid","Float","Position absolute","Tables"],c:0},{q:"How do you handle dark mode?",opts:["CSS variables + class toggle","Separate stylesheet","Inline styles","JavaScript only"],c:0},{q:"What is the mobile-first breakpoint order?",opts:["min-width: small → large","max-width: large → small","No order matters","Only one breakpoint"],c:0},{q:"Should you use px or rem for font sizes?",opts:["rem for accessibility","px always","em only","vh only"],c:0},{q:"How do you respect reduced-motion preferences?",opts:["@media (prefers-reduced-motion)","Remove all animations","Use slower animations","Add a toggle"],c:0},{q:"What is the best way to center a div?",opts:["display: flex with justify/align center","margin: auto only","text-align: center","float: center"],c:0},{q:"Should you animate width/height?",opts:["No, use transform instead","Yes, always","Only width","Only height"],c:0},{q:"What makes a good hover effect?",opts:["Subtle transform + transition","Changing all colors","Hiding the element","Moving it far"],c:0},{q:"What should CSS variables be named?",opts:["Descriptive: --primary-color","Short: --p","Random: --x1","Numbered: --1"],c:0},{q:"Is CSS-only dark mode possible?",opts:["Yes, with variables and prefers-color-scheme","No, needs JavaScript","Only with a framework","Only in Chrome"],c:0}],
      project:"Build a complete portfolio website with ALL CSS skills: design system with variables, flexbox nav, grid layout, responsive breakpoints, animations, dark mode, glassmorphism cards, gradient backgrounds, and clean BEM-named code. Minimum 500 lines of CSS."
    }
  ]
},

// ╔══════════════════════════════════════════╗
// ║          ⚡ JAVASCRIPT COURSE            ║
// ╚══════════════════════════════════════════╝
"JavaScript": {
  name: "JavaScript",
  icon: "⚡",
  color: "yellow",
  description: "Learn programming logic, DOM manipulation, and build real projects",
  days: [
    {day:1, topic:"Introduction to JavaScript, Variables & Data Types",
      explanation:`<h3>What is JavaScript?</h3>
<p>JavaScript is the <strong>world's most popular programming language</strong>. It adds <strong>functionality</strong> to web pages — making them interactive and dynamic.</p>
<p>Remember:</p>
<p>• <strong>HTML</strong> = Structure of the web page</p>
<p>• <strong>CSS</strong> = Styling of the web page</p>
<p>• <strong>JavaScript</strong> = Functionality of the web page</p>

<h3>Adding JavaScript to HTML</h3>
<p>You can add JavaScript directly inside HTML using the <code>&lt;script&gt;</code> tag:</p>
<pre><code>&lt;button onclick="alert('HELLO WORLD')"&gt;SHOW ME NOTIFICATION&lt;/button&gt;
&lt;button onclick="prompt('What is your plan this year')"&gt;Click me&lt;/button&gt;</code></pre>

<h3>JavaScript Output Methods</h3>
<pre><code>// Writing into HTML element using innerHTML
document.getElementById("demo").innerHTML = "Welcome to Javascript";

// Writing into browser using document.write()
document.write("Hello World");

// Writing into alert box
window.alert('Welcome back');

// Writing into console
console.log("Amazing");</code></pre>

<h3>JavaScript Can Change HTML Styles (CSS)</h3>
<pre><code>document.getElementById("demo").style.color = "red";
document.getElementById("demo").style.textAlign = "center";
document.getElementById("demo").style.fontSize = "30px";
document.getElementById("demo").style.fontFamily = "sans-serif";
document.body.style.backgroundColor = "pink";</code></pre>

<h3>JavaScript Variables</h3>
<p>Variables are <strong>containers for storing data</strong>. There are three ways to declare them:</p>
<pre><code>var course = "Software";     // old way (avoid)
let giit = "Different course"; // modern, can change
const amazing = "Mr Ibrahim is the owner of amazing"; // constant, can't change</code></pre>

<div class="note-box"><strong>📝 Rule:</strong> Use <code>const</code> by default. Use <code>let</code> only when you need to change the value. Avoid <code>var</code>.</div>

<h3>Data Types</h3>
<p>JavaScript has 6 main data types:</p>
<pre><code>const str = "Arsenal don bottle agn";   // STRING - text
const num = 100;                         // NUMBER
const boolean = true;                    // BOOLEAN - true/false
const obj = {                            // OBJECT - container for data
  surname: "Mr Ibrahim",
  age: 35,
  favClub: "Arsenal",
  gender: "male"
};
const arrObj = ["Mr Ibrahim", "35", "Arsenal", "dark", "Male"]; // ARRAY
let nothing = null;                      // NULL - empty on purpose
let notDefined;                          // UNDEFINED - not yet assigned</code></pre>

<h3>Accessing Object Properties</h3>
<pre><code>console.log(obj.favClub);      // "Arsenal"
console.log(obj.gender);       // "male"
console.log(obj.surname);      // "Mr Ibrahim"</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What is JavaScript used for?",opts:["Adding functionality to web pages","Styling pages","Creating page structure","Making databases"],c:0},
        {q:"Which method writes into an HTML element?",opts:["innerHTML","document.write()","console.log()","alert()"],c:0},
        {q:"Which keyword declares a variable that cannot be reassigned?",opts:["const","let","var","fixed"],c:0},
        {q:"What is the output of: typeof 'Hello'?",opts:["string","text","char","word"],c:0},
        {q:"What does document.getElementById() do?",opts:["Selects an HTML element by its ID","Creates a new element","Deletes an element","Changes the URL"],c:0},
        {q:"Which data type represents true or false?",opts:["Boolean","String","Number","Null"],c:0},
        {q:"How do you change an element's color with JavaScript?",opts:["element.style.color = 'red'","element.color = 'red'","element.css.color = 'red'","setColor(element, 'red')"],c:0},
        {q:"What is null in JavaScript?",opts:["An intentionally empty value","Zero","An error","Undefined"],c:0},
        {q:"How do you access an object property?",opts:["object.propertyName","object[propertyName]","object->propertyName","Both dot and bracket notation"],c:3},
        {q:"Which is NOT a JavaScript output method?",opts:["console.print()","console.log()","document.write()","alert()"],c:0}
      ],
      project:"Create an HTML page with JavaScript that: 1) Changes the page background color to pink, 2) Displays your name using innerHTML, 3) Shows the current date using document.write(), 4) Creates an object with your personal details (name, age, school, course) and logs each property to the console."
    },
    {day:2, topic:"Operators, Conditions & Switch Statement",
      explanation:`<h3>JavaScript Operators</h3>

<h4>Assignment Operator</h4>
<p>The <code>=</code> operator assigns a value to a variable.</p>

<h4>Arithmetic Operators</h4>
<pre><code>// Addition
let a = 5;
let b = 4;
console.log(a + b);  // 9

// Subtraction
let c = 7;
let d = 5;
console.log(c - d);  // 2

// Division
let e = 10;
let f = 2;
console.log(e / f);  // 5

// Multiplication
let g = 5;
let h = 5;
let sum = g * h;
console.log(sum);    // 25</code></pre>

<h3>String Concatenation</h3>
<p>You can join strings together using the <code>+</code> operator:</p>
<pre><code>const student = "Joshua";
const department = "Web developer";
const courses = "HTML, CSS, JAVASCRIPT, REACT, BACKEND";
const fullStatement = student + " is a " + department + " learning " + courses;
console.log(fullStatement);
// "Joshua is a Web developer learning HTML, CSS, JAVASCRIPT, REACT, BACKEND"</code></pre>

<h3>Comparison Operators</h3>
<pre><code>==    // equals to (loose)
===   // equals to AND equals type (strict)
!=    // not equals to
!==   // not equals value or type
>     // greater than
<     // less than
>=    // greater than or equals to
<=    // less than or equals to
?     // ternary operator</code></pre>

<h3>Logical Operators</h3>
<pre><code>&&    // AND - both must be true
||    // OR - at least one must be true
!     // NOT - reverses the value</code></pre>

<h3>Conditional Statements (if / else / else if)</h3>
<pre><code>if (2 + 5 == 4) {
  console.log("Yes it is correct");
} else {
  console.log("No it is not");
}</code></pre>

<h3>Switch Statement</h3>
<p>Used to perform different actions based on different conditions:</p>
<pre><code>let day;
switch (new Date().getDay()) {
  case 0: day = "Sunday"; break;
  case 1: day = "Monday"; break;
  case 2: day = "Tuesday"; break;
  case 3: day = "Wednesday"; break;
  case 4: day = "Thursday"; break;
  case 5: day = "Friday"; break;
  case 6: day = "Saturday";
}
document.getElementById("day").innerHTML = "Today is " + day;</code></pre>
<div class="note-box"><strong>📝 How Switch works:</strong><br>1. The expression is evaluated once<br>2. Compared with each case value<br>3. If match found, that code runs<br>4. <code>break</code> stops execution from falling through<br>5. <code>default</code> runs if no case matches</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does the + operator do with strings?",opts:["Joins them together (concatenation)","Adds their lengths","Compares them","Nothing"],c:0},
        {q:"What is the result of 5 + 4?",opts:["9","54","45","1"],c:0},
        {q:"What is the difference between == and ===?",opts:["=== checks value AND type, == only checks value","They are the same","== is stricter","=== only checks type"],c:0},
        {q:"What does && mean?",opts:["AND - both conditions must be true","OR","NOT","EQUAL"],c:0},
        {q:"What does break do in a switch?",opts:["Stops execution from falling to next case","Breaks the page","Exits the loop","Deletes the variable"],c:0},
        {q:"What runs if no switch case matches?",opts:["default","nothing","error","first case"],c:0},
        {q:"What does the if statement do?",opts:["Executes code if condition is true","Always runs","Loops code","Declares variables"],c:0},
        {q:"What is the result of 10 / 2?",opts:["5","20","12","8"],c:0},
        {q:"What does || mean?",opts:["OR - at least one must be true","AND","NOT","XOR"],c:0},
        {q:"What does else do?",opts:["Runs when if condition is false","Always runs","Creates error","Exits program"],c:0}
      ],
      project:"Create a JavaScript program that: 1) Uses arithmetic operators to calculate the total price of 3 items, 2) Uses string concatenation to create a student profile sentence, 3) Uses a switch statement to display the current day of the week, 4) Uses if/else to check if a number is positive, negative, or zero."
    },
    {day:3, topic:"Functions, Events & DOM Basics",
      explanation:`<h3>JavaScript Functions</h3>
<p>A function is a <strong>block of code designed to perform a particular task</strong>. You define it once and call it whenever needed:</p>
<pre><code>function beClicked() {
  alert('This button is responsive');
}

function justBeInteractive() {
  prompt('Is this Kelechi\\'s Class');
}</code></pre>

<p>Using functions with HTML buttons:</p>
<pre><code>&lt;button onclick="beClicked()"&gt;Be Responsive&lt;/button&gt;
&lt;button onclick="justBeInteractive()"&gt;Functioning button&lt;/button&gt;</code></pre>

<h3>JavaScript Events</h3>
<p>Events are <strong>things that happen to HTML elements</strong>. They can be triggered by the browser or by user actions:</p>
<pre><code>onclick     // when element is clicked
onmouseover // when mouse hovers over element
onchange    // when input value changes
onload      // when page finishes loading
onsubmit    // when form is submitted</code></pre>

<h3>Date and Time</h3>
<pre><code>function dates() {
  document.getElementById("date").innerHTML = new Date();
}

// Usage in HTML:
&lt;button onclick="dates()"&gt;Click me to Display Date and time&lt;/button&gt;
&lt;p id="date"&gt;&lt;/p&gt;</code></pre>

<h3>DOM Methods</h3>
<p>The DOM (Document Object Model) lets JavaScript access and change HTML elements:</p>
<pre><code>// Select element
document.getElementById("demo");

// Change content
document.getElementById("demo").innerHTML = "New text";

// Change style
document.getElementById("demo").style.color = "blue";

// Create elements
document.createElement("div");
document.body.appendChild(newElement);</code></pre>

<h3>Arrow Functions (Modern)</h3>
<pre><code>// Traditional
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What is a JavaScript function?",opts:["A block of code designed to perform a task","A CSS property","An HTML tag","A variable type"],c:0},
        {q:"How do you call a function named 'test'?",opts:["test()","call test","run test","execute test"],c:0},
        {q:"What event fires when a button is clicked?",opts:["onclick","onpress","onbutton","onfire"],c:0},
        {q:"What does new Date() return?",opts:["Current date and time","A random date","Yesterday's date","Only the year"],c:0},
        {q:"What does alert() do?",opts:["Shows a popup message box","Writes to console","Changes HTML","Creates a sound"],c:0},
        {q:"What does prompt() do?",opts:["Shows an input dialog box","Shows an alert","Prints to console","Creates a form"],c:0},
        {q:"What does getElementById do?",opts:["Selects element by its ID","Creates a new element","Deletes an element","Changes the ID"],c:0},
        {q:"What is the DOM?",opts:["Document Object Model - tree of HTML elements","A JavaScript library","A CSS framework","A database"],c:0},
        {q:"What is an arrow function?",opts:["A shorter way to write functions: () => {}","A function with arrows","A loop","An event handler"],c:0},
        {q:"What does onclick attribute do?",opts:["Runs JavaScript when element is clicked","Styles the element","Creates a link","Adds an image"],c:0}
      ],
      project:"Create a page with 4 buttons: 1) A button that shows an alert with your name, 2) A button that prompts for the user's age and displays it on the page, 3) A button that displays the current date and time, 4) A button that changes the background color of the page to a random color using a function."
    },
    {day:4, topic:"Project: Counter App",
      explanation:`<h3>Building a Counter Application</h3>
<p>This project teaches you <strong>variables, functions, DOM manipulation, and events</strong> — all in one simple app.</p>

<h3>The HTML Structure</h3>
<pre><code>&lt;div class="counter-container"&gt;
  &lt;h2&gt;Simple Counter&lt;/h2&gt;
  &lt;div class="counter-display" id="counter"&gt;0&lt;/div&gt;
  &lt;button class="decrease" onclick="decrease()"&gt;Decrease&lt;/button&gt;
  &lt;button class="reset" onclick="reset()"&gt;Reset&lt;/button&gt;
  &lt;button class="increase" onclick="increase()"&gt;Increase&lt;/button&gt;
&lt;/div&gt;</code></pre>

<h3>The JavaScript Logic</h3>
<pre><code>let count = 0;

function increase() {
  count++;
  document.getElementById('counter').innerHTML = count;
}

function decrease() {
  count--;
  document.getElementById('counter').innerHTML = count;
}

function reset() {
  count = 0;
  document.getElementById('counter').innerHTML = count;
}</code></pre>

<h3>How It Works</h3>
<p><strong>1. Global Variable:</strong> <code>let count = 0</code> stores the current count. We use <code>let</code> because the value changes.</p>
<p><strong>2. Increment:</strong> <code>count++</code> is shorthand for <code>count = count + 1</code></p>
<p><strong>3. Decrement:</strong> <code>count--</code> is shorthand for <code>count = count - 1</code></p>
<p><strong>4. Reset:</strong> Sets count back to 0</p>
<p><strong>5. DOM Update:</strong> <code>innerHTML</code> updates what the user sees on screen</p>

<h3>The CSS</h3>
<pre><code>.counter-display {
  font-size: 25px;
  font-family: sans-serif;
}
h2 {
  font-size: 25px;
  font-family: sans-serif;
  font-weight: 300;
}
button {
  font-family: sans-serif;
  width: 120px;
  height: 60px;
  background-color: chocolate;
  border-radius: 4px;
  border: none;
}
body { text-align: center; }</code></pre>

<div class="note-box"><strong>📝 Key Concepts:</strong><br>• <code>let</code> for variables that change<br>• <code>++</code> and <code>--</code> increment/decrement operators<br>• <code>onclick</code> to connect buttons to functions<br>• <code>innerHTML</code> to update the display</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does count++ do?",opts:["Increases count by 1","Doubles count","Resets count","Decreases count"],c:0},
        {q:"Why use let instead of const for count?",opts:["Because count value changes","const is faster","let is newer","No reason"],c:0},
        {q:"What does innerHTML do?",opts:["Sets the content of an HTML element","Creates new HTML","Deletes HTML","Reads a file"],c:0},
        {q:"What does count-- do?",opts:["Decreases count by 1","Doubles count","Resets count","Increases count"],c:0},
        {q:"What happens when reset() is called?",opts:["count becomes 0 and display updates","Page reloads","Counter is deleted","Nothing"],c:0},
        {q:"Which event attribute connects button to function?",opts:["onclick","onpress","onrun","onfunction"],c:0},
        {q:"Where is the count variable declared?",opts:["Outside all functions (global scope)","Inside increase()","Inside the HTML","In the CSS"],c:0},
        {q:"What is count = 0 called?",opts:["Variable initialization","Function call","Loop","Event"],c:0},
        {q:"Can the counter go negative?",opts:["Yes, decrease() has no limit","No","Only to -1","Only to -10"],c:0},
        {q:"What CSS property centers text?",opts:["text-align: center","align: center","center: text","margin: auto"],c:0}
      ],
      project:"Build the Counter App: Create a counter with Increase, Decrease, and Reset buttons. Add these extra features: 1) The counter text turns red when negative and green when positive, 2) Add a 'Double' button that doubles the current count, 3) Style it with a nice card design."
    },
    {day:5, topic:"Project: Show More / Show Less Toggle",
      explanation:`<h3>Building a Show More / Show Less Feature</h3>
<p>This project teaches <strong>DOM manipulation, conditional logic, and toggling visibility</strong> — a very common UI pattern.</p>

<h3>The HTML</h3>
<pre><code>&lt;h2&gt;Learn More about Javascript&lt;/h2&gt;
&lt;p id="intro"&gt;Javascript is a versatile programming language
  used for creating interactive websites.&lt;/p&gt;

&lt;!-- Hidden content --&gt;
&lt;p id="moretext" style="display: none;"&gt;
  With Javascript, you can add dynamic features to your site,
  like animations, interactive forms, and much more!
&lt;/p&gt;

&lt;button id="toggleButton" onclick="toggleText()"&gt;Show more&lt;/button&gt;</code></pre>

<h3>The JavaScript</h3>
<pre><code>function toggleText() {
  const moreText = document.getElementById('moretext');
  const button = document.getElementById('toggleButton');

  if (moreText.style.display === "none") {
    moreText.style.display = 'flex';
    button.innerText = 'Show less';
  } else {
    moreText.style.display = 'none';
    button.innerText = 'Show More';
  }
}</code></pre>

<h3>How It Works</h3>
<p><strong>1.</strong> The extra text starts hidden with <code>style="display: none"</code></p>
<p><strong>2.</strong> When button is clicked, <code>toggleText()</code> runs</p>
<p><strong>3.</strong> It checks if the text is currently hidden (<code>display === "none"</code>)</p>
<p><strong>4.</strong> If hidden → shows it and changes button text to "Show less"</p>
<p><strong>5.</strong> If visible → hides it and changes button text to "Show More"</p>

<div class="note-box"><strong>📝 Key Concepts:</strong><br>• <code>style.display</code> controls element visibility<br>• <code>innerText</code> changes button label<br>• Conditional logic (<code>if/else</code>) to toggle between states<br>• This pattern is used in FAQ sections, read more buttons, etc.</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does style.display = 'none' do?",opts:["Hides the element","Deletes the element","Makes it transparent","Moves it off screen"],c:0},
        {q:"What does innerText do?",opts:["Changes the text content of an element","Changes the HTML","Changes the style","Deletes the element"],c:0},
        {q:"What is toggling?",opts:["Switching between two states","Creating a loop","Deleting elements","Adding animations"],c:0},
        {q:"How does the function know if text is hidden?",opts:["Checks if style.display === 'none'","Checks the button text","Uses a timer","Counts clicks"],c:0},
        {q:"What value shows a hidden element?",opts:["display: flex or display: block","display: none","display: hidden","display: invisible"],c:0},
        {q:"Where is the toggleText function called from?",opts:["The button's onclick attribute","Automatically on page load","From the CSS","From another function"],c:0},
        {q:"What does === do?",opts:["Checks value AND type equality","Assigns a value","Checks only value","Checks only type"],c:0},
        {q:"What real-world feature uses this pattern?",opts:["FAQ sections, Read More buttons","Login forms","Navigation menus","Image galleries"],c:0},
        {q:"What happens if you click the button twice?",opts:["Text shows then hides (toggles back)","Nothing","Page refreshes","Error occurs"],c:0},
        {q:"Why use const for moreText variable?",opts:["The DOM reference doesn't change","It's faster","It's required","No reason"],c:0}
      ],
      project:"Build the Show More/Less Toggle: Create an article preview with a short intro paragraph visible and the full article hidden. Add a 'Read More' button that toggles the full content. Extra: Add smooth CSS transition for the reveal, and add multiple articles that each have their own independent toggle."
    },
    {day:6, topic:"Project: Date, Time & Greeting App",
      explanation:`<h3>Building a Date, Time & Greeting Application</h3>
<p>This project teaches <strong>Date objects, conditional logic, setInterval, and dynamic content updates</strong>.</p>

<h3>The HTML</h3>
<pre><code>&lt;p class="grts" id="greetings"&gt;&lt;/p&gt;
&lt;div class="dates" id="dates"&gt;
  &lt;p id="date"&gt;&lt;/p&gt;
  &lt;p id="time"&gt;&lt;/p&gt;
&lt;/div&gt;</code></pre>

<h3>The JavaScript</h3>
<pre><code>// Dynamic Greeting based on time of day
const hour = new Date().getHours();

let greetings;
if (hour < 12) {
  greetings = "Good Morning";
} else if (hour < 18) {
  greetings = "Good Afternoon";
} else if (hour < 20) {
  greetings = "Good Evening";
} else {
  greetings = "Good Night";
}
document.getElementById("greetings").innerHTML = greetings;

// Display live updating time
let time = document.getElementById("time");
setInterval(() => {
  let newTime = new Date();
  time.textContent = newTime.toLocaleTimeString();
});

// Display current date
let date = document.getElementById("date");
let newDate = new Date();
date.textContent = newDate.toLocaleDateString();</code></pre>

<h3>Key Concepts</h3>
<p><strong>new Date()</strong> — Creates a Date object with current date and time</p>
<p><strong>getHours()</strong> — Returns hour (0-23)</p>
<p><strong>toLocaleTimeString()</strong> — Formats time in local format (e.g., "2:30:15 PM")</p>
<p><strong>toLocaleDateString()</strong> — Formats date in local format (e.g., "5/27/2025")</p>
<p><strong>setInterval()</strong> — Runs a function repeatedly at set intervals (creates a live clock!)</p>

<div class="note-box"><strong>📝 How the greeting works:</strong><br>• Before 12:00 → "Good Morning"<br>• 12:00 to 17:59 → "Good Afternoon"<br>• 18:00 to 19:59 → "Good Evening"<br>• 20:00 and after → "Good Night"</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does new Date() create?",opts:["A Date object with current date and time","A string","A number","A timer"],c:0},
        {q:"What does getHours() return?",opts:["The current hour (0-23)","The minutes","The date","The year"],c:0},
        {q:"What does setInterval do?",opts:["Runs a function repeatedly at intervals","Runs once after delay","Stops a function","Creates a variable"],c:0},
        {q:"What does toLocaleTimeString() return?",opts:["Formatted time string like '2:30 PM'","A number","The timezone","Unix timestamp"],c:0},
        {q:"If the hour is 14, what greeting shows?",opts:["Good Afternoon","Good Morning","Good Evening","Good Night"],c:0},
        {q:"What is the difference between innerHTML and textContent?",opts:["innerHTML can include HTML tags, textContent is plain text","They are the same","textContent is faster","innerHTML is newer"],c:0},
        {q:"What does toLocaleDateString() return?",opts:["Formatted date like '5/27/2025'","Time only","Year only","Day name"],c:0},
        {q:"Why does the time update automatically?",opts:["setInterval runs the update function repeatedly","It refreshes the page","It uses a loop","The browser handles it"],c:0},
        {q:"What hour range is 'Good Morning'?",opts:["0 to 11 (before noon)","12 to 17","18 to 20","After 20"],c:0},
        {q:"Can you change the interval speed?",opts:["Yes, pass milliseconds as second argument","No","Only in Chrome","Only with a library"],c:0}
      ],
      project:"Build the Date, Time & Greeting App: Display a dynamic greeting based on time of day, show the current date, and a live clock that updates every second. Extra: Add the user's name from a prompt, display day of the week, and style it with a dark background and white text."
    },
    {day:7, topic:"Project: Dark Mode Toggle",
      explanation:`<h3>Building a Dark Mode Toggle</h3>
<p>This project teaches <strong>classList manipulation, localStorage for persistence, and CSS transitions</strong>.</p>

<h3>The HTML</h3>
<pre><code>&lt;button id="mode-toggle" onclick="toggleMode()"&gt;Toggle Button&lt;/button&gt;
&lt;h1&gt;I tried using light mode and dark mode&lt;/h1&gt;</code></pre>

<h3>The CSS</h3>
<pre><code>body {
  background-color: #fff;
  color: #000;
  transition: background-color 0.3s, color 0.3s;
}

body.dark-mode {
  background-color: #333;
  color: #fff;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
button:hover { background-color: #ccc; }</code></pre>

<h3>The JavaScript</h3>
<pre><code>const modeToggle = document.getElementById("mode-toggle");

function toggleMode() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("mode",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
}

// Check stored preference on page load
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
}</code></pre>

<h3>Key Concepts</h3>
<p><strong>classList.toggle()</strong> — Adds class if missing, removes if present</p>
<p><strong>classList.contains()</strong> — Checks if element has a class</p>
<p><strong>classList.add()</strong> — Adds a class to an element</p>
<p><strong>localStorage.setItem()</strong> — Saves data to browser storage</p>
<p><strong>localStorage.getItem()</strong> — Reads data from browser storage</p>
<p><strong>CSS transition</strong> — Creates smooth color change animation</p>

<div class="note-box"><strong>📝 Why localStorage?</strong><br>Without localStorage, the theme resets every time you refresh the page. By saving the preference, the user's choice persists even after closing the browser!</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does classList.toggle() do?",opts:["Adds class if missing, removes if present","Always adds class","Always removes class","Toggles visibility"],c:0},
        {q:"What does localStorage do?",opts:["Saves data that persists in the browser","Saves to a server","Creates a database","Stores in cookies"],c:0},
        {q:"What does classList.contains() check?",opts:["If element has a specific class","If element exists","If class is valid","If CSS is loaded"],c:0},
        {q:"Why use CSS transition on body?",opts:["For smooth color change animation","For speed","It's required","For accessibility"],c:0},
        {q:"What does localStorage.setItem() do?",opts:["Saves a key-value pair to browser","Removes data","Reads data","Creates a cookie"],c:0},
        {q:"What does localStorage.getItem() do?",opts:["Reads saved data by key","Saves data","Deletes data","Creates data"],c:0},
        {q:"Why check localStorage on page load?",opts:["To restore user's theme preference","For security","To clear old data","To update the page"],c:0},
        {q:"What CSS property creates smooth transitions?",opts:["transition","animation","transform","opacity"],c:0},
        {q:"Does localStorage survive page refresh?",opts:["Yes","No","Only in Chrome","Only for 24 hours"],c:0},
        {q:"What does the ternary operator ? : do?",opts:["Short if/else — returns one of two values","Creates a question","Loops code","Declares a variable"],c:0}
      ],
      project:"Build the Dark Mode Toggle: Create a page with a toggle button that switches between light and dark themes. Save the preference using localStorage so it persists. Extra: Add a sun/moon emoji that changes with the theme, and apply dark mode styles to multiple sections (header, cards, footer)."
    },
    {day:8, topic:"Project: Form Validation",
      explanation:`<h3>Building Form Validation with JavaScript</h3>
<p>This project teaches <strong>form handling, string methods, validation logic, and user feedback</strong>.</p>

<h3>The HTML Form</h3>
<pre><code>&lt;form id="myForm" onsubmit="return validateForm()"&gt;
  &lt;label for="name"&gt;Name:&lt;/label&gt;
  &lt;input type="text" id="name" name="name"&gt;

  &lt;label for="email"&gt;Email:&lt;/label&gt;
  &lt;input type="text" id="email" name="email"&gt;

  &lt;label for="password"&gt;Password:&lt;/label&gt;
  &lt;input type="password" id="password"&gt;

  &lt;label for="confirmpassword"&gt;Confirm Password:&lt;/label&gt;
  &lt;input type="password" id="confirmPassword"&gt;

  &lt;button type="submit"&gt;Submit&lt;/button&gt;
  &lt;p id="error" style="color: red;"&gt;&lt;/p&gt;
&lt;/form&gt;</code></pre>

<h3>The JavaScript Validation</h3>
<pre><code>function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorElement = document.getElementById("error");

  if (name === "") {
    errorElement.textContent = 'Name is required';
    return false;
  } else if (email === '' || email.indexOf('@') === -1
             || email.indexOf('.com') === -1) {
    errorElement.textContent = "Please input a correct email";
    return false;
  } else if (password === '' || password.length < 6) {
    errorElement.textContent = 'Password must be at least 6 characters';
    return false;
  } else if (confirmPassword === '' || confirmPassword != password) {
    errorElement.textContent = 'Password does not match';
    return false;
  } else {
    alert('Form submitted successfully');
    return true;
  }
}</code></pre>

<h3>Key Concepts</h3>
<p><strong>.value</strong> — Gets the text typed into an input field</p>
<p><strong>indexOf()</strong> — Checks if a string contains a character (-1 means not found)</p>
<p><strong>.length</strong> — Gets the number of characters in a string</p>
<p><strong>return false</strong> — Prevents the form from submitting</p>
<p><strong>return true</strong> — Allows the form to submit</p>
<p><strong>onsubmit="return validateForm()"</strong> — Runs validation before submission</p>

<div class="warning-box"><strong>⚠️ Important:</strong> The function must return <code>false</code> to prevent form submission when validation fails. Always use <code>return</code> before the function call in <code>onsubmit</code>.</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does .value get from an input?",opts:["The text the user typed","The input type","The input name","The label text"],c:0},
        {q:"What does indexOf('@') === -1 mean?",opts:["The @ symbol was NOT found in the string","The @ is at position -1","The email is valid","The string is empty"],c:0},
        {q:"Why return false in validation?",opts:["To prevent the form from submitting","To delete the form","To reset fields","To show an error page"],c:0},
        {q:"What does .length check on a password?",opts:["Number of characters","The password strength","If it's encrypted","The font size"],c:0},
        {q:"How do you check if passwords match?",opts:["Compare password !== confirmPassword","Check lengths only","Use indexOf","Use typeof"],c:0},
        {q:"What does textContent do on the error element?",opts:["Shows the error message to the user","Deletes the element","Changes the color","Hides the form"],c:0},
        {q:"What happens when return true?",opts:["Form submits successfully","Form is deleted","Page refreshes","Error is shown"],c:0},
        {q:"What does onsubmit do on a form?",opts:["Runs a function before form submits","Styles the form","Creates a submit button","Disables the form"],c:0},
        {q:"Why check if name === ''?",opts:["To ensure the field is not empty","To check the name length","To validate the email","To compare passwords"],c:0},
        {q:"What email checks are performed?",opts:["Must contain @ and .com","Only @ check","Only .com check","No checks"],c:0}
      ],
      project:"Build the Form Validation: Create a registration form with name, email, password, and confirm password. Validate all fields with JavaScript. Extra: Add a phone number field that must be exactly 11 digits, add real-time validation (show errors as user types), and style the form with a blue background card."
    },
    {day:9, topic:"Project: Responsive Hamburger Menu",
      explanation:`<h3>Building a Responsive Hamburger Navigation</h3>
<p>This project teaches <strong>responsive design, media queries, classList toggling, and mobile-first navigation</strong>.</p>

<h3>The HTML</h3>
<pre><code>&lt;nav&gt;
  &lt;div class="logo-link-cont"&gt;
    &lt;div class="logo"&gt;&lt;h1&gt;SNEAKERS&lt;/h1&gt;&lt;/div&gt;
    &lt;div class="link" id="navLinks"&gt;
      &lt;a href=""&gt;About&lt;/a&gt;
      &lt;a href=""&gt;Home&lt;/a&gt;
      &lt;a href=""&gt;Contact&lt;/a&gt;
      &lt;a href=""&gt;Features&lt;/a&gt;
    &lt;/div&gt;
    &lt;button class="hamburger" id="hamburger"&gt;
      ☰
    &lt;/button&gt;
  &lt;/div&gt;
&lt;/nav&gt;</code></pre>

<h3>The JavaScript</h3>
<pre><code>const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});</code></pre>

<h3>The Responsive CSS</h3>
<pre><code>.logo-link-cont {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 150px;
}
.link {
  display: flex;
  gap: 30px;
}
.link a {
  text-decoration: none;
  color: rgb(105, 96, 96);
  font-size: 25px;
}
.hamburger {
  display: none; /* Hidden on desktop */
  font-size: 20px;
  border: none;
  background: white;
}

/* Mobile styles */
@media screen and (max-width: 600px) {
  .hamburger { display: block; }

  .link {
    position: fixed;
    top: 70px;
    left: -100%; /* Hidden off-screen */
    width: 100%;
    height: calc(100vh - 70px);
    background-color: black;
    flex-direction: column;
    align-items: center;
    padding-top: 2rem;
    transition: left 0.3s ease;
  }
  .link a { color: white; }
  .link.active { left: 0; } /* Slides in */

  .hamburger.active i {
    transform: rotate(90deg);
  }
}</code></pre>

<h3>Key Concepts</h3>
<p><strong>@media query</strong> — Applies CSS only at specific screen sizes</p>
<p><strong>classList.toggle('active')</strong> — Shows/hides the menu</p>
<p><strong>position: fixed</strong> — Menu stays in place while scrolling</p>
<p><strong>left: -100%</strong> — Hides menu off-screen to the left</p>
<p><strong>transition</strong> — Animates the slide-in effect</p>
<p><strong>addEventListener</strong> — Modern way to attach events (better than onclick)</p>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does @media screen and (max-width: 600px) do?",opts:["Applies styles only on screens 600px or smaller","Applies to all screens","Only works on desktop","Creates a new screen"],c:0},
        {q:"Why is the hamburger display: none by default?",opts:["It should only show on mobile/small screens","It's broken","It's a placeholder","For animation"],c:0},
        {q:"What does left: -100% do?",opts:["Moves the menu completely off-screen to the left","Moves it right","Centers it","Hides it with opacity"],c:0},
        {q:"What does classList.toggle('active') do?",opts:["Adds 'active' class if missing, removes if present","Always adds","Always removes","Changes the ID"],c:0},
        {q:"What does position: fixed do?",opts:["Keeps element in place even when scrolling","Removes the element","Makes it relative","Centers it"],c:0},
        {q:"What does transition: left 0.3s ease do?",opts:["Animates the left property change over 0.3 seconds","Moves left instantly","Waits 0.3 seconds","Creates a bounce effect"],c:0},
        {q:"Why use addEventListener instead of onclick?",opts:["It's the modern, recommended approach","onclick doesn't work","addEventListener is faster","No reason"],c:0},
        {q:"What does .link.active { left: 0; } do?",opts:["Slides the menu into view when active class is added","Hides the menu","Moves it right","Removes it"],c:0},
        {q:"What is calc(100vh - 70px)?",opts:["Full viewport height minus 70px for the navbar","A random calculation","100% width","A CSS variable"],c:0},
        {q:"What is responsive design?",opts:["Making websites work on all screen sizes","Making fast websites","Adding animations","Using JavaScript"],c:0}
      ],
      project:"Build the Responsive Hamburger Menu: Create a navigation bar that shows links horizontally on desktop and collapses into a hamburger menu on mobile. Use classList.toggle and CSS transitions for smooth sliding. Extra: Add a close animation (X icon), style the mobile menu with a gradient background, and add smooth link transitions."
    },
    {day:10, topic:"DOM Deep Dive: createElement, Events & Manipulation",
      explanation:`<h3>Advanced DOM Manipulation</h3>
<p>Now that you've built several projects, let's go deeper into DOM methods:</p>

<h3>Selecting Elements</h3>
<pre><code>document.getElementById('myId');         // by ID
document.querySelector('.myClass');       // first match
document.querySelectorAll('p');           // all matches
document.getElementsByClassName('name');  // by class
document.getElementsByTagName('div');     // by tag</code></pre>

<h3>Creating & Removing Elements</h3>
<pre><code>// Create
const div = document.createElement('div');
div.textContent = 'Hello';
div.className = 'card';
document.body.appendChild(div);

// Remove
element.remove();
parent.removeChild(child);</code></pre>

<h3>Event Listeners</h3>
<pre><code>element.addEventListener('click', function(event) {
  console.log('Clicked:', event.target);
});

// Remove listener
element.removeEventListener('click', handler);</code></pre>

<h3>Event Delegation</h3>
<pre><code>// Listen on parent, handle child clicks
document.getElementById('list').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('done');
  }
});</code></pre>

<h3>Modifying Attributes</h3>
<pre><code>element.setAttribute('data-id', '123');
element.getAttribute('data-id');
element.removeAttribute('data-id');
element.classList.add('active');
element.classList.remove('active');</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does querySelector return?",opts:["First matching element","All matching elements","An array","A collection"],c:0},
        {q:"How do you create a new element?",opts:["document.createElement('div')","document.newElement('div')","document.create('div')","new Element('div')"],c:0},
        {q:"How do you add an element to the page?",opts:["parent.appendChild(element)","element.add()","page.insert()","DOM.append()"],c:0},
        {q:"What is event delegation?",opts:["Listening on parent for child events","Delegating to another function","Removing events","Custom events"],c:0},
        {q:"What does event.target refer to?",opts:["The element that was clicked","The parent element","The document","The window"],c:0},
        {q:"How do you remove an element?",opts:["element.remove()","element.delete()","element.destroy()","element.hide()"],c:0},
        {q:"What does querySelectorAll return?",opts:["A NodeList of all matching elements","One element","An array","A string"],c:0},
        {q:"What does setAttribute do?",opts:["Adds or changes an attribute on an element","Removes an attribute","Checks an attribute","Lists attributes"],c:0},
        {q:"What event fires when a key is pressed?",opts:["keydown","keyclick","keypress","type"],c:0},
        {q:"Can you add multiple event listeners to one element?",opts:["Yes","No","Only two","Only the same type"],c:0}
      ],
      project:"Build a dynamic Todo List using ONLY DOM methods (no framework): createElement to add items, remove() to delete them, event delegation on the list, and classList.toggle for marking items complete. Add a counter showing remaining tasks."
    },
    {day:11, topic:"Asynchronous JavaScript: Fetch API & Promises",
      explanation:`<h3>What is Asynchronous JavaScript?</h3>
<p>Some operations take time (API calls, file loading). Async lets you handle these without freezing the page.</p>

<h3>Fetch API</h3>
<pre><code>// GET request
async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}
getUsers();</code></pre>

<h3>Promises</h3>
<pre><code>fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error))
  .finally(() => console.log('Done'));</code></pre>

<h3>setTimeout & setInterval</h3>
<pre><code>// Run once after delay
setTimeout(() => console.log('After 2 seconds'), 2000);

// Run repeatedly
setInterval(() => console.log('Every second'), 1000);</code></pre>

<h3>Try/Catch Error Handling</h3>
<pre><code>try {
  const data = JSON.parse('invalid json');
} catch (error) {
  console.error('Parse error:', error.message);
} finally {
  console.log('This always runs');
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"What does fetch() return?",opts:["A Promise","An array","A string","An object"],c:0},
        {q:"What does await do?",opts:["Waits for a Promise to resolve","Speeds up code","Creates a timer","Pauses forever"],c:0},
        {q:"What does response.json() do?",opts:["Parses response body as JSON","Creates JSON","Sends JSON","Validates JSON"],c:0},
        {q:"What does .then() handle?",opts:["The resolved value of a Promise","Errors","Both","Neither"],c:0},
        {q:"What does .catch() handle?",opts:["Errors and rejections","Success","Both","Neither"],c:0},
        {q:"What does try/catch do?",opts:["Handles errors without crashing","Tries to catch elements","Creates tests","Filters results"],c:0},
        {q:"What does setTimeout do?",opts:["Runs a function after a delay","Sets the timezone","Stops execution","Creates a clock"],c:0},
        {q:"Is fetch built into browsers?",opts:["Yes","No, needs a library","Only Chrome","Only with Node.js"],c:0},
        {q:"What does finally do?",opts:["Runs regardless of success or error","Only runs on error","Only runs on success","Never runs"],c:0},
        {q:"What are the 3 states of a Promise?",opts:["Pending, Fulfilled, Rejected","Start, Run, End","Open, Close, Error","Wait, Execute, Return"],c:0}
      ],
      project:"Build a User Directory: Fetch users from https://jsonplaceholder.typicode.com/users, display them as cards with name, email, and city. Add a loading spinner while fetching, error message if fetch fails, and a search filter. Use async/await with try/catch."
    },
    {day:12, topic:"Final Project: Pop-out Contact Form",
      explanation:`<h3>Final Project: Pop-out Contact Form</h3>
<p>This project combines <strong>everything you've learned</strong>: DOM manipulation, events, classList, CSS transitions, form validation, and localStorage.</p>

<h3>What to Build</h3>
<p>A floating button in the corner of the page. When clicked, a contact form slides out or pops up as a modal. The form includes:</p>
<p>• Name, Email, Phone, Message fields</p>
<p>• Full JavaScript validation (like Day 8)</p>
<p>• Smooth CSS animation (slide-in or scale-up)</p>
<p>• Close button to dismiss the form</p>
<p>• Success message after valid submission</p>
<p>• Form data saved to localStorage</p>

<h3>Concepts Used</h3>
<pre><code>// 1. Toggle form visibility
function toggleForm() {
  document.getElementById('popForm').classList.toggle('active');
}

// 2. Validate before submit
function validateAndSubmit() {
  // ... validation logic from Day 8
  if (valid) {
    localStorage.setItem('contact', JSON.stringify(formData));
    showSuccess();
  }
}

// 3. CSS for slide-in animation
.pop-form {
  position: fixed;
  bottom: 80px;
  right: 20px;
  transform: scale(0);
  opacity: 0;
  transition: all 0.3s ease;
}
.pop-form.active {
  transform: scale(1);
  opacity: 1;
}</code></pre>

<div class="note-box"><strong>📝 This project tests ALL your JavaScript skills:</strong><br>• Variables & Data Types (Day 1)<br>• Conditions & Logic (Day 2)<br>• Functions & Events (Day 3)<br>• DOM Manipulation (Day 4-9)<br>• classList & Transitions (Day 7)<br>• Form Validation (Day 8)<br>• localStorage (Day 7)<br>• CSS Animations (Day 6-9)</div>

<h3>🔍 Deeper Understanding</h3>
<p>JavaScript is the language that makes pages <strong>interactive</strong>. It can read and change the DOM, respond to events (clicks, typing, submit), talk to servers, and store data in the browser.</p>
<p>Core mental model: <strong>values</strong> live in variables; <strong>functions</strong> package reusable steps; <strong>events</strong> trigger those functions at the right time.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use <code>const</code> by default, <code>let</code> when reassignment is needed, avoid <code>var</code> in modern code.</li>
<li>Keep functions small and named clearly: <code>calculateTotal()</code> beats <code>doStuff()</code>.</li>
<li>Listen for events with <code>addEventListener</code>; avoid inline <code>onclick</code> in large apps.</li>
<li>Validate user input before using it.</li>
<li>Handle errors with <code>try/catch</code> around risky operations (JSON parse, network, etc.).</li>
</ul>
<h3>🧪 Debug Like a Pro</h3>
<p>Use <code>console.log()</code> while learning, but also learn breakpoints in DevTools. Read error messages from the top — the first line usually points to the real problem.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Using <code>==</code> instead of <code>===</code> (type coercion bugs).</li>
<li>Mutating arrays/objects accidentally and wondering why UI is wrong.</li>
<li>Forgetting that DOM methods return <code>null</code> when an element is missing.</li>
<li>Callback hell — prefer clean functions and, later, async/await.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Write the feature from scratch, then break it on purpose and fix it using console errors.</div>
`,
      quiz:[
        {q:"How do you create a pop-out effect?",opts:["Toggle a class with CSS transform/opacity animation","Use alert()","Refresh the page","Create a new page"],c:0},
        {q:"Where should a floating button be positioned?",opts:["position: fixed in corner of viewport","position: relative","position: static","position: absolute to body"],c:0},
        {q:"What CSS creates a scale-up animation?",opts:["transform: scale(0) to scale(1) with transition","display: none to block","opacity only","width change"],c:0},
        {q:"How do you save form data to localStorage?",opts:["JSON.stringify the data and use setItem","Just save the form","Use cookies","Use sessionStorage only"],c:0},
        {q:"What should happen when form validation fails?",opts:["Show error message and prevent submission","Submit anyway","Refresh the page","Delete the form"],c:0},
        {q:"How do you close the pop-out form?",opts:["Remove the 'active' class","Delete the element","Refresh the page","Hide with display:none only"],c:0},
        {q:"What is position: fixed?",opts:["Element stays in viewport even when scrolling","Element is relative to parent","Element is removed from flow","Element is centered"],c:0},
        {q:"Which JavaScript concepts does this project combine?",opts:["DOM, events, validation, classList, localStorage, CSS","Only CSS","Only HTML","Only alerts"],c:0},
        {q:"What does transform: scale(0) do?",opts:["Shrinks element to invisible (zero size)","Rotates it","Moves it","Changes opacity"],c:0},
        {q:"Should you validate on client-side only?",opts:["No, also validate on server for security","Yes, client is enough","Only server-side","No validation needed"],c:0}
      ],
      project:"Build the Pop-out Contact Form: Create a floating circular button (bottom-right corner) that when clicked, pops out a styled contact form with smooth CSS animation. Include: name, email, phone, and message fields with full JavaScript validation, a close button, success animation after submission, and save submissions to localStorage. Style it as a modern card with shadow, rounded corners, and a gradient header. This is your final JavaScript project — make it beautiful!"
    }
  ]
},

"React": {
  name: "React",
  icon: "⚛️",
  color: "cyan",
  description: "Build modern user interfaces with React.js",
  days: [
    {day:1, topic:"Introduction to React & JSX", explanation:`
<div class="note-box warning-box"><strong>Important recommendation:</strong><br>
For real React development, install and use <strong>VS Code</strong> + its built-in <strong>Terminal</strong>. Our in-built editor is great for learning HTML/CSS/JS and small demos, but it cannot fully replace a local React environment (npm install, local server, file system, node_modules, hot reload, debugging extensions).<br><br>
Use this platform to learn concepts, then build real React projects in VS Code on your computer.
</div>
<h3>What is React?</h3><p>React is a JavaScript <strong>library</strong> for building user interfaces, created by Facebook. It lets you build complex UIs from small, reusable pieces called <strong>components</strong>.</p><h3>Why React?</h3><p>• <strong>Component-based</strong> — Build reusable UI pieces</p><p>• <strong>Virtual DOM</strong> — Fast updates by comparing changes</p><p>• <strong>Declarative</strong> — Describe what you want, React handles how</p><p>• <strong>Large ecosystem</strong> — Tools, libraries, community</p><h3>JSX — JavaScript XML</h3><p>JSX lets you write HTML-like syntax in JavaScript:</p><pre><code>function Welcome() {
  const name = 'Feranmi';
  return (
    &lt;div&gt;
      &lt;h1&gt;Hello, {name}!&lt;/h1&gt;
      &lt;p&gt;Welcome to React.&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre><div class="note-box"><strong>📝 JSX Rules:</strong><br>• Must return ONE parent element (use &lt;&gt;...&lt;/&gt; for fragments)<br>• Use className instead of class<br>• Use camelCase for attributes (onClick, onChange)<br>• Close all tags including self-closing ones</div><h3>Creating a React App</h3><pre><code>npx create-react-app my-app
# or
npm create vite@latest my-app -- --template react</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>

<div class="note-box warning-box"><strong>Important recommendation:</strong><br>
For real React development, install and use <strong>VS Code</strong> + its built-in <strong>Terminal</strong>. Our in-built editor is great for learning HTML/CSS/JS and small demos, but it cannot fully replace a local React environment (npm install, local server, file system, node_modules, hot reload, debugging extensions).<br><br>
Use this platform to learn concepts, then build real React projects in VS Code on your computer.
</div>
`,
      quiz:[{q:"What is React?",opts:["A JavaScript library for building UI","A programming language","A database","A CSS framework"],c:0},{q:"What is JSX?",opts:["JavaScript syntax extension for React","Java extension","JSON schema","JS XML database"],c:0},{q:"What is the Virtual DOM?",opts:["Lightweight copy of the real DOM","A hidden page","A browser feature","A CSS engine"],c:0},{q:"How do you insert JavaScript in JSX?",opts:["Using curly braces {}","Using {{}}","Using $variable","Using <script>"],c:0},{q:"What replaces class in JSX?",opts:["className","cssClass","htmlClass","cls"],c:0},{q:"Can JSX return multiple root elements?",opts:["No, must wrap in parent or fragment","Yes always","Only two","Only with div"],c:0},{q:"What is a React Fragment?",opts:["<></> wrapper without extra DOM node","A broken component","A code snippet","A partial render"],c:0},{q:"What tool creates a new React project?",opts:["create-react-app or Vite","React Studio","React Builder","npm init react"],c:0},{q:"Is JSX mandatory in React?",opts:["No but highly recommended","Yes required","Only for components","Only for classes"],c:0},{q:"What does React.createElement do?",opts:["Creates a React element (what JSX compiles to)","Creates HTML element","Creates component","Creates class"],c:0}],
      project:"Set up a new React project with Vite, create a Welcome component that displays your name, a greeting message, and the current date using JSX expressions."
    },
    {day:2, topic:"Components, Props & Rendering Lists", explanation:`<h3>Functional Components & Props</h3><pre><code>function Greeting({ name, age }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Hello, {name}!&lt;/h2&gt;
      &lt;p&gt;You are {age} years old.&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre><h3>Rendering Lists with .map()</h3><p>Use .map() to render arrays in JSX. Always add a unique key prop:</p><pre><code>const items = ["Tokyo", "Nigeria", "England", "France", "Portugal"];

function List() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Lists&lt;/h1&gt;
      {items.length === 0 && &lt;p&gt;No item found&lt;/p&gt;}
      &lt;ul&gt;
        {items.map((item, index) =&gt; (
          &lt;li key={item} onClick={() =&gt; console.log(item, index)}&gt;
            {item}
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/div&gt;
  );
}</code></pre><div class="note-box"><strong>📝 Key Points:</strong><br>• .map() transforms each array item into JSX<br>• key helps React track which items changed<br>• Conditional rendering with && shows content only when true</div>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What are props?",opts:["Data passed from parent to child","CSS properties","State variables","Event handlers"],c:0},{q:"Are props read-only?",opts:["Yes","No","Sometimes","Only strings"],c:0},{q:"What method renders a list from an array?",opts:[".map()","for loop in JSX","list.render()","<list>"],c:0},{q:"Why do list items need a key prop?",opts:["To help React track which items changed","For styling","To sort","For accessibility"],c:0},{q:"What does items.length === 0 && <p>No items</p> do?",opts:["Shows message only when array is empty","Always shows","Hides message","Throws error"],c:0},{q:"What is the children prop?",opts:["Content between component tags","Child components only","Nested state","A hook"],c:0},{q:"How do you pass props?",opts:["<Component name='value'/>","Component.name='value'","setProps()","Component(name)"],c:0},{q:"Can you pass functions as props?",opts:["Yes","No","Only callbacks","Only in classes"],c:0},{q:"Should you use array index as key?",opts:["No, use unique IDs if list changes","Yes always","Only numbers","Only in dev"],c:0},{q:"What does onClick on a list item do?",opts:["Runs function when item is clicked","Styles the item","Deletes it","Sorts it"],c:0}],
      project:"Build the Countries List component: create an array of at least 8 countries, render them using .map() with proper keys, add onClick that logs the country name and index, and show 'No item found' when array is empty."
    },
    {day:3, topic:"State & useState Hook", explanation:`<h3>What is State?</h3><p>State is data that changes over time and triggers re-renders:</p><h3>Real Example: Student Course Selector</h3><pre><code>import { useState } from 'react';

function Card(props) {
  const [subject, setSubject] = useState('🤷');

  function updateSection(e) {
    setSubject(e.target.value);
  }

  return (
    &lt;&gt;
      &lt;div className="container"&gt;
        &lt;section&gt;
          &lt;h3&gt;{props.student} is learning {subject}&lt;/h3&gt;
        &lt;/section&gt;
        &lt;form id="course"&gt;
          &lt;h2&gt;{props.title}&lt;/h2&gt;
          &lt;div&gt;
            &lt;input onClick={updateSection} type="radio" name="subject" value="HTML5" /&gt;
            &lt;label&gt;HTML&lt;/label&gt;
          &lt;/div&gt;
          &lt;div&gt;
            &lt;input onClick={updateSection} type="radio" name="subject" value="CSS3" /&gt;
            &lt;label&gt;CSS&lt;/label&gt;
          &lt;/div&gt;
          &lt;div&gt;
            &lt;input onClick={updateSection} type="radio" name="subject" value="JAVASCRIPT" /&gt;
            &lt;label&gt;JAVASCRIPT&lt;/label&gt;
          &lt;/div&gt;
          &lt;div&gt;
            &lt;input onClick={updateSection} type="radio" name="subject" value="REACT" /&gt;
            &lt;label&gt;REACT&lt;/label&gt;
          &lt;/div&gt;
        &lt;/form&gt;
      &lt;/div&gt;
      &lt;ul&gt;
        &lt;li&gt;Name: {props.student}&lt;/li&gt;
        &lt;li&gt;School: {props.school}&lt;/li&gt;
        &lt;li&gt;Year: {props.year}&lt;/li&gt;
      &lt;/ul&gt;
    &lt;/&gt;
  );
}</code></pre><div class="note-box"><strong>📝 Key Concepts:</strong><br>• useState returns [value, setter]<br>• Radio buttons call setSubject on click<br>• State change triggers re-render instantly<br>• Props = static data, State = dynamic changes</div>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What does useState return?",opts:["Array of [value, setter]","Just the value","An object","A function"],c:0},{q:"How do you update state?",opts:["Call the setter function","Modify directly","this.setState","Reassign"],c:0},{q:"What happens when state changes?",opts:["Component re-renders","Nothing","Page reloads","DOM destroyed"],c:0},{q:"In the Card example what does setSubject do?",opts:["Updates displayed subject when radio clicked","Submits form","Creates subject","Reloads page"],c:0},{q:"Can you use both props AND state?",opts:["Yes","No","Only in class components","Only with useEffect"],c:0},{q:"Why use prev => prev + 1 pattern?",opts:["When new state depends on previous","Always","Never","Only arrays"],c:0},{q:"What does the emoji in useState represent?",opts:["The initial state value","An error","A placeholder image","A function"],c:0},{q:"How do radio buttons update state?",opts:["onClick calls setSubject with e.target.value","onChange submits","They dont use state","Through props"],c:0},{q:"Is state shared between instances?",opts:["No each has its own","Yes","Only same name","Only in context"],c:0},{q:"Can you have multiple useState?",opts:["Yes","No","Maximum 3","Only 1"],c:0}],
      project:"Build the Student Course Selector Card component with props (student, school, year) and radio buttons for HTML, CSS, JavaScript, React using useState. Style with split layout."
    },
    {day:4, topic:"useEffect, Side Effects & API Fetching", explanation:`<h3>What is useEffect?</h3><p>useEffect handles side effects — API calls, timers, subscriptions:</p><h3>Cat Fact API Example</h3><pre><code>import { useState } from "react";

function CatFact() {
  const [fact, setFact] = useState('');
  const getFact = async () =&gt; {
    const response = await fetch('https://catfact.ninja/fact');
    const data = await response.json();
    setFact(data.fact);
  };
  return (
    &lt;div className="overContainer"&gt;
      &lt;button onClick={getFact} className="buttondd"&gt;Get Random Cat Fact&lt;/button&gt;
      &lt;p className="facts"&gt;{fact}&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre><h3>useEffect with Cleanup — Redirect Timer</h3><pre><code>import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Redirect() {
  const [count, setCount] = useState(10);
  let navigate = useNavigate();
  useEffect(function () {
    const sid = setInterval(() =&gt; {
      setCount(c =&gt; { if(c==0) return navigate("/"); else return c-1; });
    }, 1000);
    return () =&gt; clearInterval(sid);
  }, []);
  return &lt;h3&gt;Page redirect in {count}&lt;/h3&gt;;
}</code></pre><div class="note-box"><strong>📝 Dependency Array:</strong><br>• No array = runs every render<br>• Empty [] = runs once on mount<br>• [dep] = runs when dep changes</div>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What does useEffect handle?",opts:["Side effects like API calls and timers","State updates","Rendering","Styling"],c:0},{q:"What does empty [] mean?",opts:["Run only once on mount","Every render","Never","On unmount"],c:0},{q:"What does cleanup function do?",opts:["Runs on unmount or before re-run","Cleans state","Deletes component","Resets props"],c:0},{q:"In Cat Fact what triggers the API call?",opts:["Clicking the button","Page load","useEffect","A timer"],c:0},{q:"What does async/await do in getFact?",opts:["Waits for fetch response","Speeds up code","Creates threads","Pauses forever"],c:0},{q:"In Redirect what does clearInterval do?",opts:["Stops the timer on unmount","Clears screen","Removes component","Resets count"],c:0},{q:"Why use setCount(prev => ...)?",opts:["Safely update based on previous value","Required","For styling","For routing"],c:0},{q:"What does response.json() do?",opts:["Parses response as JSON","Creates JSON","Sends JSON","Validates JSON"],c:0},{q:"Can you have multiple useEffects?",opts:["Yes","No","Maximum 2","Only 1"],c:0},{q:"Without dependency array it runs?",opts:["After every render","Once","Never","Throws error"],c:0}],
      project:"Build the Cat Fact Fetcher: button that fetches from https://catfact.ninja/fact, displays the fact. Style with wheat background, rounded container. BONUS: Build Redirect component with 10-second countdown using useEffect + setInterval + cleanup."
    },
    {day:5, topic:"React Router & 404 Pages", explanation:`<h3>Client-Side Routing</h3><pre><code>import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    &lt;BrowserRouter&gt;
      &lt;nav&gt;
        &lt;Link to="/"&gt;Home&lt;/Link&gt;
        &lt;Link to="/about"&gt;About&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;Routes&gt;
        &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
        &lt;Route path="/about" element={&lt;About /&gt;} /&gt;
        &lt;Route path="*" element={&lt;NotFound /&gt;} /&gt;
      &lt;/Routes&gt;
    &lt;/BrowserRouter&gt;
  );
}</code></pre><h3>404 Not Found Page</h3><pre><code>import { Link } from 'react-router-dom';

function NotFound() {
  return (
    &lt;div style={{ textAlign: 'center' }}&gt;
      &lt;h1&gt;404&lt;/h1&gt;
      &lt;h3&gt;Page not found&lt;/h3&gt;
      &lt;Link to="/redirect"&gt;Redirect&lt;/Link&gt;
    &lt;/div&gt;
  );
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What does React Router do?",opts:["Client-side navigation","Server routing","API routing","File routing"],c:0},{q:"What creates a clickable link?",opts:["<Link>","<a>","<NavLink>","<Route>"],c:0},{q:"What does path='*' match?",opts:["Any unmatched route (404)","All routes","Home only","Nothing"],c:0},{q:"What does useParams do?",opts:["Gets URL parameters","Sets params","Creates URL","Navigates"],c:0},{q:"What does useNavigate do?",opts:["Programmatic navigation","Creates nav menu","Gets URL","Goes back"],c:0},{q:"Does Link cause page reload?",opts:["No","Yes","Sometimes","Only mobile"],c:0},{q:"Where should BrowserRouter go?",opts:["Wrapping entire app","Inside components","In HTML","In CSS"],c:0},{q:"What does Link to='/redirect' do?",opts:["Takes user to redirect page without reload","Refreshes page","Opens external site","Downloads file"],c:0},{q:"What is a dynamic route?",opts:["Route with :parameter in path","Animated route","Random route","Fast route"],c:0},{q:"Can you protect routes?",opts:["Yes with wrapper components","No","Only server","Only production"],c:0}],
      project:"Build multi-page React app with Router: Home, About, Users list, dynamic User detail (:id), and custom 404 page showing '404 Page not found' with Link to Redirect page that counts down from 10."
    },
    {day:6, topic:"Context API & Global State", explanation:`<h3>Context solves prop drilling:</h3><pre><code>import { createContext, useContext, useState } from 'react';
const ThemeContext = createContext();
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    &lt;ThemeContext.Provider value={{ theme, setTheme }}&gt;
      {children}
    &lt;/ThemeContext.Provider&gt;
  );
}
function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  return &lt;button onClick={() =&gt; setTheme(t =&gt; t==='light'?'dark':'light')}&gt;Toggle&lt;/button&gt;;
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What does Context solve?",opts:["Prop drilling","Styling","API errors","Routing"],c:0},{q:"How create context?",opts:["createContext()","new Context()","useContext()","makeContext()"],c:0},{q:"How consume context?",opts:["useContext()","getContext()","this.context","readContext()"],c:0},{q:"Where does Provider go?",opts:["Wrapping components that need data","Inside children","In CSS","In package.json"],c:0},{q:"What does Provider value contain?",opts:["Data and functions to share","Only strings","Only state","Only functions"],c:0},{q:"Multiple Contexts allowed?",opts:["Yes","No","Maximum 3","Only 1"],c:0},{q:"Does Context replace Redux?",opts:["For simple cases yes","Never","Always","Only small apps"],c:0},{q:"What is prop drilling?",opts:["Passing props through many levels","Drilling DOM","Testing technique","Performance tool"],c:0},{q:"Can Context hold functions?",opts:["Yes","No","Only callbacks","Only state"],c:0},{q:"When use Context?",opts:["For global data (theme, auth)","Every prop","Local state","API calls"],c:0}],
      project:"Build app with Context for theme (light/dark) and user auth state. Settings page to change both. All components react to changes."
    },
    {day:7, topic:"Custom Hooks & useReducer", explanation:`<h3>Custom Hooks</h3><pre><code>function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() =&gt; {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  });
  useEffect(() =&gt; { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue];
}</code></pre><h3>useReducer</h3><pre><code>function reducer(state, action) {
  switch (action.type) {
    case 'ADD': return { count: state.count + 1 };
    case 'RESET': return { count: 0 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"Custom hooks must start with?",opts:["use","custom","hook","my"],c:0},{q:"useReducer returns?",opts:["[state, dispatch]","[value, setter]","state only","dispatch only"],c:0},{q:"When use useReducer?",opts:["Complex state with multiple actions","Always","Simple counters","Styling"],c:0},{q:"What does dispatch do?",opts:["Sends action to reducer","Dispatches events","Removes state","Creates state"],c:0},{q:"What is a reducer?",opts:["Pure function (state,action)=>newState","Math function","API call","Component"],c:0},{q:"Can custom hooks use other hooks?",opts:["Yes","No","Only useState","Only useEffect"],c:0},{q:"Can custom hooks return anything?",opts:["Yes","Only arrays","Only objects","Only booleans"],c:0},{q:"Benefit of custom hooks?",opts:["Reusable logic","Faster rendering","Better styling","Smaller bundle"],c:0},{q:"Hooks inside conditions?",opts:["No, must be top level","Yes","Sometimes","Only useEffect"],c:0},{q:"What is action in useReducer?",opts:["Object with type and payload","A function","A string","A number"],c:0}],
      project:"Build useLocalStorage, useFetch, useDebounce hooks. Build search component using all three."
    },
    {day:8, topic:"React Forms & Controlled Components", explanation:`<h3>Controlled Components</h3><pre><code>function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const handleChange = (e) =&gt; {
    setForm(prev =&gt; ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    &lt;form onSubmit={e =&gt; { e.preventDefault(); console.log(form); }}&gt;
      &lt;input name="email" value={form.email} onChange={handleChange} /&gt;
      &lt;input name="password" type="password" value={form.password} onChange={handleChange} /&gt;
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What is controlled component?",opts:["Input controlled by state","Restricted component","Read-only","Secured"],c:0},{q:"How prevent form default?",opts:["e.preventDefault()","return false","e.stop()","cancel()"],c:0},{q:"Multiple inputs one handler?",opts:["Use e.target.name","Separate each","Cant do it","Use ref"],c:0},{q:"What is form validation?",opts:["Checking data before submit","Formatting","Styling","Encrypting"],c:0},{q:"When validate?",opts:["On submit and optionally onChange","Only mount","Only unmount","Never"],c:0},{q:"What does [e.target.name] do?",opts:["Dynamic key from input name","Creates array","Sets name","Reads name"],c:0},{q:"Show errors how?",opts:["{errors.field && <span>...</span>}","alert()","console.log","document.write"],c:0},{q:"onChange fires when?",opts:["Every keystroke","On blur only","On submit only","Never"],c:0},{q:"Uncontrolled component is?",opts:["Input managed by DOM via ref","Broken","Unvalidated","No onChange"],c:0},{q:"Use controlled or uncontrolled?",opts:["Controlled mostly","Always uncontrolled","Depends","Neither"],c:0}],
      project:"Build multi-step registration: Step 1 (name, email), Step 2 (password), Step 3 (bio). Validation per step, progress bar, back button."
    },
    {day:9, topic:"Performance Optimization", explanation:`<h3>React.memo</h3><pre><code>const List = React.memo(function({ items }) {
  return items.map(item =&gt; &lt;div key={item.id}&gt;{item.name}&lt;/div&gt;);
});</code></pre><h3>useMemo & useCallback</h3><pre><code>const sorted = useMemo(() =&gt; items.sort((a,b) =&gt; a.price - b.price), [items]);
const handleClick = useCallback((id) =&gt; { setItems(prev =&gt; prev.filter(i =&gt; i.id !== id)); }, []);</code></pre><div class="warning-box"><strong>⚠️ Don't optimize prematurely!</strong></div>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"React.memo does?",opts:["Skips re-render if props unchanged","Memorizes state","Creates memos","Caches"],c:0},{q:"useMemo does?",opts:["Memoizes calculations","Creates memos","Memorizes state","Stores notes"],c:0},{q:"useCallback does?",opts:["Returns memoized function","Creates callbacks","Calls function","Returns value"],c:0},{q:"When use React.memo?",opts:["Unnecessary re-renders with same props","Always","Never","Only classes"],c:0},{q:"Premature optimization danger?",opts:["Adds complexity without benefit","Crashes app","Slows down","Breaks tests"],c:0},{q:"useMemo dependency array controls?",opts:["When to recalculate","Cache size","Memory limit","Render count"],c:0},{q:"useCallback prevents function running?",opts:["No just keeps same reference","Yes","Sometimes","Only mount"],c:0},{q:"What triggers re-render?",opts:["State or parent re-render","Only state","Only props","CSS"],c:0},{q:"Wrap every component in memo?",opts:["No only when needed","Yes always","Only functional","Only class"],c:0},{q:"What is referential equality?",opts:["Same object reference","CSS equality","Visual comparison","String matching"],c:0}],
      project:"Build filterable product catalog with React.memo for cards, useMemo for filtered results, useCallback for handlers. Add render counter."
    },
    {day:10, topic:"Error Boundaries & Suspense", explanation:`<h3>Error Boundaries</h3><pre><code>class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return &lt;div&gt;Something went wrong.&lt;/div&gt;;
    return this.props.children;
  }
}</code></pre><h3>React.lazy & Suspense</h3><pre><code>const Heavy = React.lazy(() =&gt; import('./Heavy'));
&lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;&lt;Heavy /&gt;&lt;/Suspense&gt;</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"Error Boundaries are?",opts:["Components catching child errors","Try-catch","Error messages","Validation"],c:0},{q:"Functional Error Boundaries?",opts:["No must be class","Yes","With hooks","With HOC"],c:0},{q:"React.lazy does?",opts:["Loads component when needed","Makes lazy","Delays","Caches"],c:0},{q:"Suspense does?",opts:["Shows fallback while loading","Pauses","Creates suspense","Handles errors"],c:0},{q:"componentDidCatch does?",opts:["Catches errors in children","Catches network errors","Logs only","Nothing"],c:0},{q:"Code splitting is?",opts:["Breaking bundle into chunks","Splitting files","Dividing components","Separating CSS"],c:0},{q:"Suspense handles errors?",opts:["No only loading","Yes","Sometimes","Only fetch"],c:0},{q:"getDerivedStateFromError does?",opts:["Updates state on error","Gets server errors","Derives errors","Removes errors"],c:0},{q:"Fallback prop is?",opts:["UI while loading","Error message","Default component","Background"],c:0},{q:"Error Boundaries catch event errors?",opts:["No","Yes","Sometimes","Only async"],c:0}],
      project:"Dashboard with Error Boundaries per widget, React.lazy for heavy components, Suspense with loading skeletons."
    },
    {day:11, topic:"Building a Todo App with React", explanation:`<h3>Complete Todo Application</h3><pre><code>import { useState } from "react";

function Todo() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () =&gt; {
    if (input.trim()) {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  return (
    &lt;div className="todoLists"&gt;
      &lt;h1&gt;✨ My To-Do List&lt;/h1&gt;
      &lt;input type="text" value={input}
        onChange={(e) =&gt; setInput(e.target.value)}
        placeholder="Add a new Task..." /&gt;
      &lt;button onClick={addTodo}&gt;Add&lt;/button&gt;
      &lt;ul&gt;
        {todos.map((todo, index) =&gt; (
          &lt;li key={index} className="todoItem"&gt;
            &lt;span&gt;{todo}&lt;/span&gt;
            &lt;button onClick={() =&gt;
              setTodos(todos.filter((_, i) =&gt; i !== index))
            }&gt;Delete&lt;/button&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/div&gt;
  );
}</code></pre><h3>Key Concepts Used</h3><p><strong>Adding:</strong> [...todos, input] creates new array with spread + new item</p><p><strong>Deleting:</strong> filter((_, i) => i !== index) removes by index</p><p><strong>Controlled input:</strong> value={input} + onChange keeps React in control</p><h3>CSS with Animation</h3><pre><code>.todoItem {
  display: flex;
  justify-content: space-between;
  animation: fadeIn 0.9s;
}
@keyframes fadeIn {
  from { opacity:0; transform:translateY(-10px); }
  to { opacity:1; transform:translateY(0); }
}</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"What does [...todos, input] do?",opts:["Creates new array with old + new item","Replaces all","Deletes array","Copies input only"],c:0},{q:"Why filter not splice to delete?",opts:["filter is immutable, splice mutates","Same thing","splice newer","filter faster"],c:0},{q:"What does setInput('') do?",opts:["Clears input field","Deletes input","Submits form","Resets component"],c:0},{q:"Why check input.trim()?",opts:["Prevents empty todos","Security","Styling","Required"],c:0},{q:"What does _ in filter mean?",opts:["Unused parameter placeholder","Underscore var","Private var","Error var"],c:0},{q:"fadeIn animation does?",opts:["Fades in new items from above","Fades out","Rotates","Scales"],c:0},{q:"Why is key={index} not ideal?",opts:["Index changes on add/remove","Perfectly fine","Not a number","Keys dont matter"],c:0},{q:"What makes input controlled?",opts:["value={input} and onChange","name attribute","className","type attribute"],c:0},{q:"Can you add mark complete?",opts:["Yes with completed property","No","Only with library","Only Redux"],c:0},{q:"Concepts used in Todo?",opts:["useState, map, filter, events, controlled inputs","Only JSX","Only props","Only useEffect"],c:0}],
      project:"Build an Add to Cart application: product list with name and price, add to cart button, cart sidebar with items, remove button, real-time total price. Use fadeIn animation for cart items. Include product cards, item count badge, and total calculation."
    },
    {day:12, topic:"React Final Project: Full-Stack Application", explanation:`<h3>Final Project</h3><p>Build a complete React application with ALL concepts:</p><h4>Requirements:</h4><p>1. Components — At least 10 reusable</p><p>2. State — useState AND useReducer</p><p>3. Effects — API fetching with useEffect</p><p>4. Routing — Multiple pages with React Router</p><p>5. Context — Global theme and auth</p><p>6. Custom Hooks — At least 2</p><p>7. Forms — Controlled with validation</p><p>8. Performance — React.memo where needed</p><p>9. Error Handling — Error boundaries</p><p>10. Deployment — Live on Vercel</p>

<h3>🔍 Deeper Understanding</h3>
<p>React is a library for building user interfaces with <strong>components</strong>. A component is a reusable piece of UI that can receive <strong>props</strong> (input) and manage <strong>state</strong> (values that change over time).</p>
<p>When state changes, React re-renders the component and efficiently updates the real DOM using its Virtual DOM diffing.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>One component = one clear responsibility.</li>
<li>Keep state as close as possible to where it is used; lift it up only when siblings must share it.</li>
<li>Never mutate state directly — always create a new value (especially arrays/objects).</li>
<li>Use keys correctly in lists (stable IDs, not random numbers each render).</li>
<li>Name handlers clearly: <code>handleSubmit</code>, <code>handleChange</code>.</li>
</ul>
<h3>🧪 Thinking in React</h3>
<ol>
<li>Break UI into a component tree.</li>
<li>Decide what is props vs state.</li>
<li>Create state update paths (what event changes what state).</li>
<li>Render UI from state — do not "manually" patch the DOM.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Updating state and expecting the old variable to change immediately on the next line.</li>
<li>Creating components inside components unnecessarily (remount bugs).</li>
<li>Overusing effects when derived values could be calculated during render.</li>
<li>Huge components that should be split.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Explain props vs state out loud, then build a tiny component that uses both.</div>
`,
      quiz:[{q:"Most important React concept?",opts:["Thinking in components","Writing CSS","Using classes","Memorization"],c:0},{q:"When lift state up?",opts:["When siblings share state","Always","Never","Only Context"],c:0},{q:"What makes good React app?",opts:["Clean components, proper state, good UX","Lots of code","No testing","Inline styles"],c:0},{q:"Handle loading states how?",opts:["Spinner while data loads","Ignore","Blank page","Show error"],c:0},{q:"Every data in state?",opts:["No only changing data affecting UI","Yes","Only strings","Only objects"],c:0},{q:"useState vs useReducer?",opts:["useReducer for complex multi-action state","Always useState","Always useReducer","Random"],c:0},{q:"Single responsibility means?",opts:["Each component does one thing","One file per app","Single state","One hook"],c:0},{q:"React DevTools for?",opts:["Debugging components and state","Writing code","Deploying","Testing"],c:0},{q:"Future of React?",opts:["Server Components, Concurrent Mode","No updates","Replaced by jQuery","Only mobile"],c:0},{q:"Best way to learn React?",opts:["Build real projects","Tutorials only","Copy paste","Nothing"],c:0}],
      project:"Build complete E-commerce app: product listing from API, shopping cart (Day 11 pattern), routing (home, products, cart, checkout), theme context, search with debounce hook, form validation at checkout, error boundaries, deploy to Vercel."
    }
  ]
}
,

"Backend": {
  name: "Backend",
  icon: "🖥️",
  color: "purple",
  description: "Learn server-side programming with Node.js, Express & MongoDB",
  days: [
    {day:1, topic:"What is Backend Development?",
      explanation:`<h3>Frontend vs Backend</h3>
<p>Think of a restaurant:</p>
<p>• <strong>Frontend</strong> = The dining area (what customers see — menus, tables, decorations)</p>
<p>• <strong>Backend</strong> = The kitchen (where food is prepared — cooking, storage, plating)</p>

<p>In web development:</p>
<p>• <strong>Frontend</strong> = HTML, CSS, JavaScript (what users see in the browser)</p>
<p>• <strong>Backend</strong> = Server, Database, APIs (what runs behind the scenes)</p>

<h3>What Does a Backend Do?</h3>
<p>1. <strong>Receives requests</strong> — When you click "Login", the frontend sends a request to the backend</p>
<p>2. <strong>Processes data</strong> — The backend checks your username and password</p>
<p>3. <strong>Talks to the database</strong> — Reads or saves data (users, posts, orders)</p>
<p>4. <strong>Sends a response</strong> — Sends back "Login successful" or "Wrong password"</p>

<h3>How Frontend and Backend Communicate</h3>
<pre><code>Frontend (Browser)
    |
    |  sends HTTP Request (GET, POST, PUT, DELETE)
    |
    v
Backend (Server - Node.js)
    |
    |  reads/writes data
    |
    v
Database (MongoDB)</code></pre>

<h3>HTTP Methods</h3>
<pre><code>GET    — Read data      (e.g. get all users)
POST   — Create data    (e.g. register a new user)
PUT    — Update data    (e.g. change your password)
DELETE — Remove data    (e.g. delete your account)</code></pre>

<h3>What is an API?</h3>
<p>API = <strong>Application Programming Interface</strong>. It's like a waiter in a restaurant — it takes your order (request) to the kitchen (backend) and brings back your food (response).</p>

<pre><code>// Example API endpoint
GET  /api/users        → Returns all users
GET  /api/users/5      → Returns user with ID 5
POST /api/users        → Creates a new user
PUT  /api/users/5      → Updates user with ID 5
DELETE /api/users/5    → Deletes user with ID 5</code></pre>

<div class="note-box"><strong>📝 Key Takeaway:</strong> Backend is the brain of a website. Frontend is the face. They work together through APIs to create complete web applications.</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What does the backend do?",opts:["Processes data, handles requests, talks to database","Styles the page","Creates HTML","Shows images"],c:0},
        {q:"What is an API?",opts:["Interface that connects frontend to backend","A programming language","A CSS framework","A database"],c:0},
        {q:"Which HTTP method reads data?",opts:["GET","POST","DELETE","PUT"],c:0},
        {q:"Which HTTP method creates new data?",opts:["POST","GET","DELETE","PUT"],c:0},
        {q:"What is a database used for?",opts:["Storing and retrieving data permanently","Styling pages","Running JavaScript","Creating HTML"],c:0},
        {q:"Frontend is like which part of a restaurant?",opts:["The dining area (what customers see)","The kitchen","The storage room","The parking lot"],c:0},
        {q:"Which HTTP method updates existing data?",opts:["PUT","GET","POST","DELETE"],c:0},
        {q:"What does the server do when you click Login?",opts:["Checks your credentials against the database","Changes the page color","Creates a new page","Deletes your account"],c:0},
        {q:"Which HTTP method removes data?",opts:["DELETE","GET","POST","PUT"],c:0},
        {q:"What sends requests to the backend?",opts:["The frontend (browser)","The database","The CSS file","The HTML file"],c:0}
      ],
      project:"Draw a diagram (on paper or digitally) showing how a Login system works: 1) User types email and password in the frontend, 2) Frontend sends POST request to /api/login, 3) Backend receives it, checks the database, 4) Sends back success or error response. Write a short explanation for each step."
    },
    {day:2, topic:"Introduction to Node.js",
      explanation:`<h3>What is Node.js?</h3>
<p>Node.js lets you run <strong>JavaScript outside the browser</strong> — on your computer or a server. Before Node.js, JavaScript could only run in browsers.</p>

<h3>Installing Node.js</h3>
<p>Download from <a href="https://nodejs.org">nodejs.org</a> — choose the LTS (Long Term Support) version.</p>
<p>Verify installation:</p>
<pre><code>node --version     // shows Node version (e.g. v20.10.0)
npm --version      // shows npm version (e.g. 10.2.3)</code></pre>

<h3>Your First Node.js Program</h3>
<p>Create a file called <code>app.js</code>:</p>
<pre><code>// app.js
console.log("Hello from Node.js!");

// Variables work the same as browser JavaScript
const name = "Feranmi";
const age = 25;
console.log(name + " is " + age + " years old");

// Math works too
const sum = 10 + 5;
console.log("10 + 5 = " + sum);</code></pre>

<p>Run it in your terminal:</p>
<pre><code>node app.js</code></pre>
<p>Output:</p>
<pre><code>Hello from Node.js!
Feranmi is 25 years old
10 + 5 = 15</code></pre>

<h3>What is npm?</h3>
<p><strong>npm</strong> = Node Package Manager. It lets you install packages (code others have written) to use in your projects.</p>
<pre><code>// Initialize a new project (creates package.json)
npm init -y

// Install a package
npm install express

// Your package.json tracks all installed packages</code></pre>

<h3>What is package.json?</h3>
<p>It's your project's ID card — stores the project name, version, and all packages it depends on.</p>
<pre><code>{
  "name": "my-backend",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.18.2"
  }
}</code></pre>

<div class="note-box"><strong>📝 Remember:</strong><br>• <code>node filename.js</code> — runs a JavaScript file<br>• <code>npm init -y</code> — creates a new project<br>• <code>npm install package-name</code> — installs a package<br>• <code>package.json</code> — tracks your project info and packages</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is Node.js?",opts:["JavaScript runtime that runs outside the browser","A CSS framework","A database","A browser"],c:0},
        {q:"How do you run a Node.js file?",opts:["node filename.js","run filename.js","start filename.js","open filename.js"],c:0},
        {q:"What is npm?",opts:["Node Package Manager — installs packages","A database","A browser","A programming language"],c:0},
        {q:"What does npm init -y create?",opts:["package.json file","A new folder","An HTML file","A database"],c:0},
        {q:"How do you install a package?",opts:["npm install package-name","npm add package-name","npm get package-name","npm download package-name"],c:0},
        {q:"What does package.json store?",opts:["Project info and dependencies","CSS styles","HTML pages","Images"],c:0},
        {q:"Can Node.js run in a browser?",opts:["No, it runs on servers/computers","Yes","Only in Chrome","Only with npm"],c:0},
        {q:"What command checks Node.js version?",opts:["node --version","node -v","Both node --version and node -v","npm version"],c:3},
        {q:"What is a package?",opts:["Code written by others that you can use","A ZIP file","An HTML template","A database table"],c:0},
        {q:"Where do you type node commands?",opts:["In the terminal/command line","In the browser","In an HTML file","In CSS"],c:0}
      ],
      project:"Install Node.js, create a new folder called 'my-first-backend', run npm init -y, then create an app.js file that: 1) Prints your name and age, 2) Calculates and prints the sum of 5 numbers, 3) Creates an array of 5 countries and loops through them with forEach. Run it with 'node app.js'."
    },
    {day:3, topic:"Node.js Modules (require & export)",
      explanation:`<h3>What are Modules?</h3>
<p>Modules let you <strong>split your code into separate files</strong> and use them together. Think of it like LEGO blocks — each block does one thing, and you connect them to build something bigger.</p>

<h3>Creating Your Own Module</h3>
<p>Create a file called <code>math.js</code>:</p>
<pre><code>// math.js — This is a module

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

// Export the functions so other files can use them
module.exports = { add, subtract, multiply };</code></pre>

<h3>Using Your Module</h3>
<p>Create <code>app.js</code> in the same folder:</p>
<pre><code>// app.js — Import the math module
const math = require('./math');

console.log(math.add(5, 3));        // 8
console.log(math.subtract(10, 4));   // 6
console.log(math.multiply(3, 7));    // 21</code></pre>

<h3>Built-in Node.js Modules</h3>
<p>Node.js comes with useful built-in modules you don't need to install:</p>
<pre><code>// os module — information about your computer
const os = require('os');
console.log('Computer name:', os.hostname());
console.log('Platform:', os.platform());    // 'win32', 'linux', 'darwin'
console.log('Total Memory:', os.totalmem());

// path module — work with file paths
const path = require('path');
console.log(path.join('folder', 'subfolder', 'file.txt'));
// Output: folder/subfolder/file.txt

console.log(path.extname('photo.jpg'));  // '.jpg'</code></pre>

<div class="note-box"><strong>📝 Key Points:</strong><br>• <code>module.exports</code> — makes functions/data available to other files<br>• <code>require('./filename')</code> — imports a local module (use ./ for your own files)<br>• <code>require('os')</code> — imports a built-in module (no ./ needed)<br>• Each file in Node.js is its own module</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What are modules?",opts:["Separate files of code that work together","CSS styles","HTML templates","Database tables"],c:0},
        {q:"How do you export functions from a module?",opts:["module.exports = { function }","export function","send function","return function"],c:0},
        {q:"How do you import a local module?",opts:["require('./filename')","import('./filename')","include('./filename')","get('./filename')"],c:0},
        {q:"Do you need ./ for built-in modules?",opts:["No, just require('modulename')","Yes, always","Sometimes","Only for os"],c:0},
        {q:"What does the os module do?",opts:["Gives information about the computer","Opens files","Creates servers","Sends emails"],c:0},
        {q:"What does path.join() do?",opts:["Combines folder and file names into a path","Joins arrays","Merges databases","Connects servers"],c:0},
        {q:"What does path.extname('photo.jpg') return?",opts:["'.jpg'","'photo'","'photo.jpg'","'jpg'"],c:0},
        {q:"Can one module use another module?",opts:["Yes, with require()","No","Only built-in modules","Only with npm"],c:0},
        {q:"What is module.exports?",opts:["Makes code available to other files","Deletes a module","Runs a module","Installs a module"],c:0},
        {q:"Why split code into modules?",opts:["Organization, reusability, easier to maintain","It's required","For speed","For styling"],c:0}
      ],
      project:"Create 3 module files: 1) greetings.js — exports functions: sayHello(name), sayGoodbye(name), 2) calculator.js — exports functions: add, subtract, multiply, divide, 3) app.js — requires both modules, uses all functions, and prints results. Run with 'node app.js'."
    },
    {day:4, topic:"File System Module (Reading & Writing Files)",
      explanation:`<h3>The fs Module</h3>
<p>Node.js can <strong>read, write, update, and delete files</strong> on your computer using the built-in <code>fs</code> (file system) module.</p>

<h3>Reading a File</h3>
<pre><code>const fs = require('fs');

// Read a file (asynchronous — non-blocking)
fs.readFile('message.txt', 'utf8', function(err, data) {
  if (err) {
    console.log('Error reading file:', err);
    return;
  }
  console.log('File content:', data);
});</code></pre>

<h3>Writing to a File</h3>
<pre><code>// Write to a file (creates file if it doesn't exist)
fs.writeFile('output.txt', 'Hello, this is my file!', function(err) {
  if (err) {
    console.log('Error writing file:', err);
    return;
  }
  console.log('File written successfully!');
});</code></pre>

<h3>Appending to a File</h3>
<pre><code>// Add content to end of file (doesn't erase existing content)
fs.appendFile('log.txt', 'New log entry\\n', function(err) {
  if (err) throw err;
  console.log('Content added!');
});</code></pre>

<h3>Deleting a File</h3>
<pre><code>fs.unlink('old-file.txt', function(err) {
  if (err) throw err;
  console.log('File deleted!');
});</code></pre>

<h3>Checking if File Exists</h3>
<pre><code>if (fs.existsSync('myfile.txt')) {
  console.log('File exists!');
} else {
  console.log('File not found');
}</code></pre>

<h3>Reading a Folder</h3>
<pre><code>fs.readdir('./', function(err, files) {
  if (err) throw err;
  console.log('Files in this folder:', files);
});</code></pre>

<div class="note-box"><strong>📝 Async vs Sync:</strong><br>• <code>fs.readFile()</code> — Asynchronous (doesn't block other code)<br>• <code>fs.readFileSync()</code> — Synchronous (blocks until done)<br>• Always prefer async in real projects!</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"Which module handles files in Node.js?",opts:["fs (file system)","file","io","storage"],c:0},
        {q:"How do you read a file?",opts:["fs.readFile()","fs.open()","fs.get()","fs.load()"],c:0},
        {q:"How do you write to a file?",opts:["fs.writeFile()","fs.write()","fs.save()","fs.create()"],c:0},
        {q:"What does fs.appendFile() do?",opts:["Adds content to end of file without erasing","Replaces all content","Deletes the file","Renames the file"],c:0},
        {q:"How do you delete a file?",opts:["fs.unlink()","fs.delete()","fs.remove()","fs.destroy()"],c:0},
        {q:"What does 'utf8' mean in readFile?",opts:["Read as text (not binary)","Read as image","Read as JSON","Read as binary"],c:0},
        {q:"What is the difference between async and sync?",opts:["Async doesn't block other code, sync does","They are the same","Sync is faster","Async is older"],c:0},
        {q:"What does fs.existsSync() check?",opts:["If a file exists","If Node.js is installed","If npm is working","If the server is running"],c:0},
        {q:"What does fs.readdir() do?",opts:["Lists all files in a folder","Reads a file","Creates a folder","Deletes a folder"],c:0},
        {q:"What happens if you writeFile to an existing file?",opts:["It overwrites the content","It appends","It throws error","Nothing happens"],c:0}
      ],
      project:"Build a simple Note-Taking app using fs module: 1) Create a function that saves a note to a file (title + body), 2) Create a function that reads and displays all notes, 3) Create a function that deletes a note file, 4) Use command line arguments to choose action: node app.js add 'My Note' 'Note content' or node app.js read or node app.js delete 'My Note'."
    },
    {day:5, topic:"Building a Server with HTTP Module",
      explanation:`<h3>What is a Server?</h3>
<p>A server is a program that <strong>listens for requests and sends back responses</strong>. When you visit a website, your browser sends a request to a server, and the server sends back the HTML page.</p>

<h3>Creating a Simple Server</h3>
<pre><code>const http = require('http');

// Create the server
const server = http.createServer(function(req, res) {
  // req = request (what the client sent)
  // res = response (what we send back)

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('&lt;h1&gt;Hello World! My server is running!&lt;/h1&gt;');
});

// Start listening on port 3000
server.listen(3000, function() {
  console.log('Server running at http://localhost:3000');
});</code></pre>

<p>Run it: <code>node server.js</code> then open <code>http://localhost:3000</code> in your browser!</p>

<h3>Handling Different Routes</h3>
<pre><code>const http = require('http');

const server = http.createServer(function(req, res) {
  res.writeHead(200, { 'Content-Type': 'text/html' });

  if (req.url === '/') {
    res.end('&lt;h1&gt;Home Page&lt;/h1&gt;');
  } else if (req.url === '/about') {
    res.end('&lt;h1&gt;About Page&lt;/h1&gt;');
  } else if (req.url === '/contact') {
    res.end('&lt;h1&gt;Contact Page&lt;/h1&gt;');
  } else {
    res.writeHead(404);
    res.end('&lt;h1&gt;404 - Page Not Found&lt;/h1&gt;');
  }
});

server.listen(3000, function() {
  console.log('Server running at http://localhost:3000');
});</code></pre>

<h3>Understanding the Code</h3>
<p><strong>req.url</strong> — The path the user visited (/, /about, /contact)</p>
<p><strong>res.writeHead(200)</strong> — Status 200 means "OK, everything is fine"</p>
<p><strong>res.writeHead(404)</strong> — Status 404 means "Page not found"</p>
<p><strong>res.end()</strong> — Sends the response and closes the connection</p>
<p><strong>server.listen(3000)</strong> — Start the server on port 3000</p>

<div class="note-box"><strong>📝 Common Status Codes:</strong><br>• 200 — OK (success)<br>• 201 — Created (new resource made)<br>• 400 — Bad Request (client error)<br>• 404 — Not Found<br>• 500 — Server Error</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is a server?",opts:["A program that listens for requests and sends responses","A database","A browser","An HTML file"],c:0},
        {q:"Which module creates a basic server?",opts:["http","server","web","net"],c:0},
        {q:"What does res.end() do?",opts:["Sends response and closes connection","Starts the server","Deletes the response","Creates a new page"],c:0},
        {q:"What port does our example server use?",opts:["3000","80","8080","443"],c:0},
        {q:"What does status code 200 mean?",opts:["OK — request was successful","Not found","Server error","Redirect"],c:0},
        {q:"What does status code 404 mean?",opts:["Page not found","OK","Server error","Created"],c:0},
        {q:"What does req.url contain?",opts:["The path the user visited","The user's name","The response body","The server name"],c:0},
        {q:"How do you start the server?",opts:["node server.js","start server","run server","open server"],c:0},
        {q:"What is localhost?",opts:["Your own computer acting as a server","A website","A database","A cloud server"],c:0},
        {q:"What is a port?",opts:["A number that identifies a specific service on a server","A type of cable","A database table","An HTML element"],c:0}
      ],
      project:"Build a server with at least 5 routes: Home (/), About (/about), Services (/services), Contact (/contact), and a custom 404 page for unknown URLs. Each route should return styled HTML (not just plain text). Add your name and a navigation menu in each response."
    },
    {day:6, topic:"Express.js — The Easy Way to Build Servers",
      explanation:`<h3>What is Express.js?</h3>
<p>Express is a <strong>framework</strong> that makes building servers much easier than using the raw http module. It's the most popular Node.js framework.</p>

<h3>Installing Express</h3>
<pre><code>npm install express</code></pre>

<h3>Your First Express Server</h3>
<pre><code>const express = require('express');
const app = express();

// Home route
app.get('/', function(req, res) {
  res.send('&lt;h1&gt;Welcome to Express!&lt;/h1&gt;');
});

// About route
app.get('/about', function(req, res) {
  res.send('&lt;h1&gt;About Page&lt;/h1&gt;');
});

// Start server
app.listen(3000, function() {
  console.log('Express server running on port 3000');
});</code></pre>

<h3>Express vs Raw HTTP</h3>
<p>Express is simpler because:</p>
<p>• <code>app.get('/route')</code> instead of if/else chains</p>
<p>• <code>res.send()</code> instead of writeHead + end</p>
<p>• Built-in routing, middleware, and JSON handling</p>

<h3>Sending JSON (for APIs)</h3>
<pre><code>app.get('/api/users', function(req, res) {
  const users = [
    { id: 1, name: 'Feranmi', age: 25 },
    { id: 2, name: 'Kelechi', age: 23 }
  ];
  res.json(users);  // automatically sets Content-Type to JSON
});</code></pre>

<h3>Route Parameters</h3>
<pre><code>// :id is a parameter — it can be any value
app.get('/api/users/:id', function(req, res) {
  const userId = req.params.id;
  res.json({ message: 'You requested user ' + userId });
});
// Visit: /api/users/5 → { message: "You requested user 5" }</code></pre>

<h3>Handling POST Requests (receiving data)</h3>
<pre><code>// This line lets Express understand JSON data sent to it
app.use(express.json());

app.post('/api/users', function(req, res) {
  const newUser = req.body;  // data sent from frontend
  console.log('New user:', newUser);
  res.status(201).json({ message: 'User created!', user: newUser });
});</code></pre>

<div class="note-box"><strong>📝 Express Cheat Sheet:</strong><br>• <code>app.get()</code> — handle GET requests<br>• <code>app.post()</code> — handle POST requests<br>• <code>app.put()</code> — handle PUT requests<br>• <code>app.delete()</code> — handle DELETE requests<br>• <code>res.send()</code> — send text/HTML<br>• <code>res.json()</code> — send JSON<br>• <code>req.params</code> — URL parameters<br>• <code>req.body</code> — data sent in request body</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is Express.js?",opts:["A Node.js framework for building servers easily","A database","A browser","A CSS framework"],c:0},
        {q:"How do you install Express?",opts:["npm install express","node install express","download express","import express"],c:0},
        {q:"What does app.get() do?",opts:["Handles GET requests for a specific route","Gets data from database","Downloads a file","Installs a package"],c:0},
        {q:"What does res.json() do?",opts:["Sends JSON response","Creates a JSON file","Reads JSON","Validates JSON"],c:0},
        {q:"What does req.params.id give you?",opts:["The id value from the URL","The user's name","The response body","The server port"],c:0},
        {q:"What does app.use(express.json()) do?",opts:["Lets Express understand JSON data in requests","Creates a JSON file","Sends JSON response","Validates JSON"],c:0},
        {q:"What does res.status(201) mean?",opts:["Sets response status to 201 (Created)","Creates 201 responses","Waits 201 seconds","Sends 201 items"],c:0},
        {q:"What does req.body contain?",opts:["Data sent by the client in POST/PUT requests","The URL path","The status code","The server name"],c:0},
        {q:"How do you start an Express server?",opts:["app.listen(port)","app.start(port)","app.run(port)","app.open(port)"],c:0},
        {q:"Which is easier: raw http module or Express?",opts:["Express — simpler syntax, more features","Raw http","They are the same","Neither"],c:0}
      ],
      project:"Build a REST API with Express for a 'Books' collection: 1) GET /api/books — returns all books, 2) GET /api/books/:id — returns one book, 3) POST /api/books — adds a new book, 4) DELETE /api/books/:id — deletes a book. Store books in an array (no database yet). Each book has: id, title, author, year."
    },
    {day:7, topic:"Middleware & Static Files in Express",
      explanation:`<h3>What is Middleware?</h3>
<p>Middleware is a function that runs <strong>between the request and the response</strong>. Think of it as a security guard at a building entrance — it checks things before letting you in.</p>

<pre><code>// Simple middleware — logs every request
app.use(function(req, res, next) {
  console.log(req.method + ' ' + req.url + ' at ' + new Date().toLocaleTimeString());
  next(); // pass to next middleware or route
});

// Now every request will be logged:
// GET / at 2:30:15 PM
// GET /about at 2:30:20 PM</code></pre>

<h3>Common Built-in Middleware</h3>
<pre><code>// Parse JSON request bodies
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, images, JS)
app.use(express.static('public'));</code></pre>

<h3>Serving Static Files</h3>
<p>Create a <code>public</code> folder and put your HTML, CSS, and images there:</p>
<pre><code>my-project/
  ├── server.js
  ├── public/
  │   ├── index.html
  │   ├── styles.css
  │   └── script.js</code></pre>

<pre><code>const express = require('express');
const app = express();

// Serve all files in the 'public' folder
app.use(express.static('public'));

app.listen(3000, function() {
  console.log('Server running on port 3000');
});
// Now visiting localhost:3000 shows your index.html!</code></pre>

<h3>Custom Error Handling Middleware</h3>
<pre><code>// This goes AFTER all your routes
app.use(function(err, req, res, next) {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Something went wrong!' });
});</code></pre>

<div class="note-box"><strong>📝 Middleware Order Matters!</strong><br>Middleware runs in the order you write it. Put logging middleware at the top, error handling at the bottom.</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is middleware?",opts:["Function that runs between request and response","A database","A frontend framework","An HTML element"],c:0},
        {q:"What does next() do in middleware?",opts:["Passes control to the next middleware or route","Stops the server","Creates a new request","Sends a response"],c:0},
        {q:"What does express.static('public') do?",opts:["Serves files from the 'public' folder","Creates a static page","Stops the server","Deletes files"],c:0},
        {q:"What does express.json() do?",opts:["Parses JSON data in request body","Creates JSON files","Sends JSON response","Validates JSON"],c:0},
        {q:"Where should error handling middleware go?",opts:["After all routes (at the bottom)","At the very top","Before any route","In a separate file"],c:0},
        {q:"What does express.urlencoded() parse?",opts:["HTML form data","JSON data","XML data","Image data"],c:0},
        {q:"Can you have multiple middleware functions?",opts:["Yes, they run in order","No, only one","Maximum 3","Only built-in ones"],c:0},
        {q:"What does a logging middleware typically do?",opts:["Records every request method, URL, and time","Blocks requests","Sends responses","Creates logs folder"],c:0},
        {q:"What folder name is commonly used for static files?",opts:["public","static","files","assets"],c:0},
        {q:"Does middleware order matter?",opts:["Yes, they run top to bottom","No","Only for errors","Only for JSON"],c:0}
      ],
      project:"Enhance your Day 6 Books API: 1) Add a logging middleware that prints each request, 2) Create a public folder with an index.html that has a form to add books, 3) Serve static files, 4) Add error handling middleware. Your API should now have a frontend (HTML form) and backend (Express routes) working together."
    },
    {day:8, topic:"Introduction to MongoDB",
      explanation:`<h3>What is MongoDB?</h3>
<p>MongoDB is a <strong>NoSQL database</strong> that stores data as <strong>JSON-like documents</strong> instead of tables. It's like storing data in JavaScript objects!</p>

<h3>SQL vs MongoDB</h3>
<pre><code>SQL (MySQL, PostgreSQL):
┌────┬─────────┬─────┐
│ id │  name   │ age │
├────┼─────────┼─────┤
│ 1  │ Feranmi │ 25  │
│ 2  │ Kelechi │ 23  │
└────┴─────────┴─────┘

MongoDB:
{
  "_id": "abc123",
  "name": "Feranmi",
  "age": 25,
  "courses": ["HTML", "CSS", "JS"]  // can store arrays!
}</code></pre>

<h3>MongoDB Terminology</h3>
<pre><code>SQL          →  MongoDB
Database     →  Database
Table        →  Collection
Row          →  Document
Column       →  Field</code></pre>

<h3>Setting Up MongoDB</h3>
<p><strong>Option 1: MongoDB Atlas (Cloud — Recommended for beginners)</strong></p>
<p>1. Go to <a href="https://mongodb.com/atlas">mongodb.com/atlas</a></p>
<p>2. Create free account</p>
<p>3. Create a free cluster</p>
<p>4. Get your connection string</p>

<h3>MongoDB CRUD Operations</h3>
<pre><code>// These are the basic operations:

// CREATE — insert a new document
db.users.insertOne({ name: "Feranmi", age: 25 })

// READ — find documents
db.users.find()                    // all users
db.users.findOne({ name: "Feranmi" })  // one user

// UPDATE — change a document
db.users.updateOne(
  { name: "Feranmi" },           // find this
  { $set: { age: 26 } }          // change this
)

// DELETE — remove a document
db.users.deleteOne({ name: "Feranmi" })</code></pre>

<div class="note-box"><strong>📝 Why MongoDB?</strong><br>• Flexible — no fixed structure (schema-less)<br>• Fast — great for read-heavy applications<br>• Scalable — handles millions of documents<br>• JSON-like — feels natural for JavaScript developers<br>• Free tier — MongoDB Atlas gives you a free cloud database</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What type of database is MongoDB?",opts:["NoSQL document database","SQL table database","Graph database","File database"],c:0},
        {q:"What is a 'document' in MongoDB?",opts:["A JSON-like object (similar to a row in SQL)","A Word file","An HTML page","A CSS file"],c:0},
        {q:"What is a 'collection' in MongoDB?",opts:["A group of documents (similar to a table)","A folder","An array","A function"],c:0},
        {q:"What does insertOne() do?",opts:["Adds one new document","Reads one document","Deletes one document","Updates one document"],c:0},
        {q:"What does find() return?",opts:["All documents in a collection","One document","Nothing","An error"],c:0},
        {q:"What does $set do in updateOne?",opts:["Changes specific fields without replacing the whole document","Sets a variable","Creates a set","Deletes fields"],c:0},
        {q:"What is MongoDB Atlas?",opts:["Cloud-hosted MongoDB service (free tier available)","A local database","A frontend framework","A CSS library"],c:0},
        {q:"Can MongoDB store arrays inside documents?",opts:["Yes","No","Only strings","Only numbers"],c:0},
        {q:"What does deleteOne() do?",opts:["Removes one matching document","Deletes the database","Removes all documents","Drops the collection"],c:0},
        {q:"Why is MongoDB good for JavaScript developers?",opts:["Data is stored as JSON-like objects","It uses SQL","It's faster than everything","It's the only option"],c:0}
      ],
      project:"Create a free MongoDB Atlas account, set up a cluster, and practice CRUD operations using MongoDB Compass or the Atlas web interface: 1) Create a 'students' collection, 2) Insert 5 student documents with name, age, course, and grade, 3) Find all students, 4) Update one student's grade, 5) Delete one student. Take screenshots of each step."
    },
    {day:9, topic:"Mongoose — Connecting Node.js to MongoDB",
      explanation:`<h3>What is Mongoose?</h3>
<p>Mongoose is a library that makes it <strong>easy to connect Node.js to MongoDB</strong> and work with data using JavaScript.</p>

<h3>Installing Mongoose</h3>
<pre><code>npm install mongoose</code></pre>

<h3>Connecting to MongoDB</h3>
<pre><code>const mongoose = require('mongoose');

// Replace with your MongoDB Atlas connection string
mongoose.connect('mongodb+srv://username:password@cluster.mongodb.net/myDatabase')
  .then(function() {
    console.log('Connected to MongoDB!');
  })
  .catch(function(err) {
    console.log('Connection error:', err);
  });</code></pre>

<h3>Creating a Schema & Model</h3>
<p>A <strong>Schema</strong> defines the structure of your documents (like a blueprint):</p>
<pre><code>// Define the structure
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  course: { type: String, default: 'HTML' },
  grade: { type: Number, default: 0 },
  enrolled: { type: Date, default: Date.now }
});

// Create a model (this connects to a 'students' collection)
const Student = mongoose.model('Student', studentSchema);</code></pre>

<h3>CRUD with Mongoose</h3>
<pre><code>// CREATE — save a new student
const newStudent = new Student({
  name: 'Feranmi',
  age: 25,
  email: 'feranmi@email.com',
  course: 'JavaScript'
});
await newStudent.save();

// READ — find students
const allStudents = await Student.find();
const oneStudent = await Student.findById('some-id-here');
const jsStudents = await Student.find({ course: 'JavaScript' });

// UPDATE
await Student.findByIdAndUpdate('some-id', { grade: 95 });

// DELETE
await Student.findByIdAndDelete('some-id');</code></pre>

<div class="note-box"><strong>📝 Schema Types:</strong><br>• <code>String</code> — text<br>• <code>Number</code> — numbers<br>• <code>Boolean</code> — true/false<br>• <code>Date</code> — dates<br>• <code>Array</code> — lists<br>• <code>required: true</code> — field must be provided<br>• <code>default: value</code> — auto-fills if not provided</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is Mongoose?",opts:["Library to connect Node.js to MongoDB","A database","A frontend framework","A CSS tool"],c:0},
        {q:"What does a Schema define?",opts:["The structure/shape of documents","The server port","The CSS styles","The HTML layout"],c:0},
        {q:"What does mongoose.model() create?",opts:["A model that connects to a MongoDB collection","A new database","A schema","A route"],c:0},
        {q:"How do you save a new document?",opts:["await newDoc.save()","newDoc.insert()","newDoc.create()","newDoc.add()"],c:0},
        {q:"How do you find all documents?",opts:["await Model.find()","Model.getAll()","Model.readAll()","Model.list()"],c:0},
        {q:"What does 'required: true' do?",opts:["Makes the field mandatory","Deletes the field","Hides the field","Sets a default"],c:0},
        {q:"What does findByIdAndUpdate do?",opts:["Finds a document by ID and updates it","Finds and deletes","Creates a new document","Reads a document"],c:0},
        {q:"What does findByIdAndDelete do?",opts:["Finds and removes a document by ID","Updates a document","Creates a document","Finds all documents"],c:0},
        {q:"What is a default value in a Schema?",opts:["Auto-fills the field if not provided","Deletes the field","Makes it required","Hides the field"],c:0},
        {q:"Which command installs Mongoose?",opts:["npm install mongoose","node install mongoose","pip install mongoose","yarn add mongoose"],c:0}
      ],
      project:"Build a Student Management System with Express + Mongoose: 1) Connect to MongoDB Atlas, 2) Create a Student schema (name, email, age, course, grade), 3) Build API routes: GET /students, POST /students, PUT /students/:id, DELETE /students/:id, 4) Test all routes using your browser or a tool like Postman."
    },
    {day:10, topic:"Building a Complete REST API",
      explanation:`<h3>Putting It All Together</h3>
<p>Let's build a <strong>complete REST API</strong> with Express + Mongoose, organized properly with error handling.</p>

<h3>Project Structure</h3>
<pre><code>my-api/
  ├── server.js        (main file)
  ├── package.json
  ├── models/
  │   └── User.js      (Mongoose model)
  └── routes/
      └── users.js     (API routes)</code></pre>

<h3>The Model (models/User.js)</h3>
<pre><code>const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number },
  role: { type: String, default: 'student' }
}, { timestamps: true });  // adds createdAt and updatedAt

module.exports = mongoose.model('User', userSchema);</code></pre>

<h3>The Routes (routes/users.js)</h3>
<pre><code>const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET all users
router.get('/', async function(req, res) {
  try {
    const users = await User.find();
    res.json(users);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create user
router.post('/', async function(req, res) {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch(err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;</code></pre>

<h3>The Server (server.js)</h3>
<pre><code>const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/users');

const app = express();
app.use(express.json());

mongoose.connect('your-mongodb-url')
  .then(() => console.log('MongoDB connected'));

// Use the user routes
app.use('/api/users', userRoutes);

app.listen(3000, () => console.log('Server on port 3000'));</code></pre>

<div class="note-box"><strong>📝 REST API Best Practices:</strong><br>• Separate models, routes, and server<br>• Always use try/catch for error handling<br>• Send proper status codes (200, 201, 400, 404, 500)<br>• Use plural nouns for routes (/users, /products)<br>• Use async/await instead of callbacks</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What does REST stand for?",opts:["Representational State Transfer","Real Easy Server Technology","Remote Express System Transfer","Run Execute Send Transfer"],c:0},
        {q:"Why separate models and routes into different files?",opts:["Organization and maintainability","It's required","For speed","For security"],c:0},
        {q:"What does { timestamps: true } add?",opts:["createdAt and updatedAt fields automatically","A clock","A timer","A counter"],c:0},
        {q:"What does router.get('/', ...) handle?",opts:["GET requests to the base path of this router","All requests","POST requests only","DELETE requests only"],c:0},
        {q:"What does unique: true do in Schema?",opts:["Prevents duplicate values for that field","Makes it required","Hides the field","Sets a default"],c:0},
        {q:"Why use try/catch in routes?",opts:["To handle errors gracefully without crashing","It's optional","For speed","For styling"],c:0},
        {q:"What does module.exports = router do?",opts:["Makes the routes available to other files","Deletes the router","Starts the server","Creates a module"],c:0},
        {q:"What does app.use('/api/users', userRoutes) do?",opts:["Mounts userRoutes at /api/users path","Creates users","Deletes users","Reads users"],c:0},
        {q:"What status code means 'Created'?",opts:["201","200","400","404"],c:0},
        {q:"What status code means 'Bad Request'?",opts:["400","200","201","500"],c:0}
      ],
      project:"Build a complete Blog API with proper structure: models/Post.js (title, content, author, tags array, createdAt), routes/posts.js (full CRUD), server.js. Include: search by title, filter by author, proper error handling, and status codes."
    },
    {day:11, topic:"Environment Variables & Security Basics",
      explanation:`<h3>Why Environment Variables?</h3>
<p>You should <strong>NEVER</strong> put passwords, API keys, or database URLs directly in your code. Environment variables keep secrets safe.</p>

<h3>Using dotenv</h3>
<pre><code>npm install dotenv</code></pre>

<p>Create a <code>.env</code> file (never commit this to GitHub!):</p>
<pre><code>PORT=3000
MONGODB_URL=mongodb+srv://user:pass@cluster.mongodb.net/mydb
SECRET_KEY=my-super-secret-key-123</code></pre>

<p>Use in your code:</p>
<pre><code>require('dotenv').config();  // load .env file

const port = process.env.PORT || 3000;
const dbUrl = process.env.MONGODB_URL;

mongoose.connect(dbUrl);
app.listen(port);</code></pre>

<h3>CORS (Cross-Origin Resource Sharing)</h3>
<pre><code>npm install cors</code></pre>
<pre><code>const cors = require('cors');
app.use(cors());  // allows frontend from different domain to access API</code></pre>

<h3>Password Hashing with bcrypt</h3>
<pre><code>npm install bcrypt</code></pre>
<pre><code>const bcrypt = require('bcrypt');

// Hash a password (when user registers)
const hashedPassword = await bcrypt.hash('myPassword123', 10);
// Result: '$2b$10$xK3f...' (random-looking string)

// Compare password (when user logs in)
const isMatch = await bcrypt.compare('myPassword123', hashedPassword);
// true if password matches, false if not</code></pre>

<h3>.gitignore File</h3>
<pre><code># .gitignore — files NOT to upload to GitHub
node_modules/
.env</code></pre>

<div class="warning-box"><strong>⚠️ Security Rules:</strong><br>• NEVER commit .env to GitHub<br>• NEVER store passwords as plain text — always hash them<br>• ALWAYS use CORS if frontend and backend are on different domains<br>• ALWAYS validate user input before saving to database</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"Why use environment variables?",opts:["To keep secrets (passwords, keys) out of code","For styling","To make code faster","For logging"],c:0},
        {q:"What package loads .env files?",opts:["dotenv","env-loader","config","secrets"],c:0},
        {q:"What does process.env.PORT access?",opts:["The PORT value from .env file","The computer's port","A random port","The default port"],c:0},
        {q:"Should you commit .env to GitHub?",opts:["NEVER","Yes always","Sometimes","Only for testing"],c:0},
        {q:"What does bcrypt do?",opts:["Hashes passwords for secure storage","Encrypts files","Compresses data","Creates backups"],c:0},
        {q:"What does CORS allow?",opts:["Frontend from different domain to access your API","Cross-site attacks","Database access","File uploads"],c:0},
        {q:"What does bcrypt.hash() return?",opts:["A hashed version of the password","The original password","true/false","An error"],c:0},
        {q:"What does bcrypt.compare() do?",opts:["Checks if password matches the hash","Hashes two passwords","Deletes a password","Creates a password"],c:0},
        {q:"What should .gitignore include?",opts:["node_modules/ and .env","All JavaScript files","HTML files","CSS files"],c:0},
        {q:"Should you store passwords as plain text?",opts:["NEVER — always hash them","Yes, it's fine","Only in development","Only for admins"],c:0}
      ],
      project:"Secure your Day 10 Blog API: 1) Move MongoDB URL to .env file, 2) Add dotenv to load it, 3) Add CORS middleware, 4) Create a User model with hashed passwords using bcrypt, 5) Build POST /api/register (hash password before saving) and POST /api/login (compare password) routes, 6) Create .gitignore file."
    },
    {day:12, topic:"Final Project: Build a Full-Stack Application",
      explanation:`<h3>Final Project</h3>
<p>Combine <strong>everything you've learned</strong> to build a complete full-stack application with both frontend and backend.</p>

<h3>Requirements</h3>
<p>1. <strong>Backend (Express + MongoDB)</strong></p>
<p>• Express server with proper routes</p>
<p>• MongoDB database with Mongoose models</p>
<p>• Full CRUD operations</p>
<p>• Environment variables for secrets</p>
<p>• Error handling with try/catch</p>
<p>• Password hashing for user registration</p>

<p>2. <strong>Frontend (HTML + CSS + JavaScript)</strong></p>
<p>• Served from Express static folder</p>
<p>• Forms for creating/editing data</p>
<p>• Fetch API to communicate with backend</p>
<p>• Display data dynamically from API</p>

<h3>Suggested Projects</h3>
<p>• <strong>Student Management System</strong> — Register students, view list, update grades, delete</p>
<p>• <strong>Task Manager</strong> — Create tasks, mark complete, filter by status, delete</p>
<p>• <strong>Contact Book</strong> — Add contacts, search by name, edit, delete</p>
<p>• <strong>Simple Blog</strong> — Write posts, read all posts, edit, delete, with author system</p>

<h3>Project Structure</h3>
<pre><code>final-project/
  ├── server.js
  ├── .env
  ├── .gitignore
  ├── package.json
  ├── models/
  │   ├── User.js
  │   └── Item.js
  ├── routes/
  │   ├── auth.js
  │   └── items.js
  └── public/
      ├── index.html
      ├── styles.css
      └── app.js</code></pre>

<div class="note-box"><strong>📝 This project tests everything:</strong><br>• Node.js & npm (Day 2)<br>• Modules (Day 3)<br>• File System (Day 4)<br>• HTTP Server (Day 5)<br>• Express.js (Day 6)<br>• Middleware (Day 7)<br>• MongoDB (Day 8)<br>• Mongoose (Day 9)<br>• REST API (Day 10)<br>• Security (Day 11)</div>

<h3>🔍 Deeper Understanding</h3>
<p>Backend development is about the <strong>server side</strong>: receiving requests, applying business rules, reading/writing databases, authenticating users, and returning responses (HTML, JSON, files).</p>
<p>Most modern APIs follow <strong>HTTP + REST</strong> ideas: methods like GET/POST/PUT/DELETE on resources like <code>/users</code>, <code>/posts</code>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Validate every input on the server — never trust the client alone.</li>
<li>Keep secrets (API keys, DB passwords) in environment variables, not in code.</li>
<li>Return clear status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.</li>
<li>Structure routes, controllers, and models separately as the app grows.</li>
<li>Log errors and handle them with middleware so one crash does not kill clarity.</li>
</ul>
<h3>🧪 Request Lifecycle</h3>
<ol>
<li>Client sends HTTP request.</li>
<li>Server middleware runs (logger, auth, JSON parser).</li>
<li>Route handler executes business logic.</li>
<li>Database query runs if needed.</li>
<li>Response goes back as JSON/HTML.</li>
</ol>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Hardcoding credentials in source files.</li>
<li>Not handling async errors (forgotten <code>try/catch</code> or <code>next(err)</code>).</li>
<li>Mixing frontend and backend concerns in one messy file.</li>
<li>No validation → broken data in the database.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Draw the request/response flow for the feature you built today.</div>
`,
      quiz:[
        {q:"What is a full-stack application?",opts:["App with both frontend and backend","Only frontend","Only backend","Only database"],c:0},
        {q:"Where should frontend files go in Express?",opts:["In a 'public' folder served with express.static","In node_modules","In .env","In package.json"],c:0},
        {q:"How does frontend talk to backend?",opts:["Using fetch() API or XMLHttpRequest","Through CSS","Through HTML attributes","Through .env file"],c:0},
        {q:"What is the proper project structure?",opts:["Separate models, routes, public, and server.js","One big file","Only HTML files","Random structure"],c:0},
        {q:"Should the frontend and backend be in the same project?",opts:["They can be, or separate — both are valid","Always together","Always separate","Neither"],c:0},
        {q:"What connects the frontend form to the backend?",opts:["JavaScript fetch() sending data to API routes","CSS styling","HTML structure","Database queries"],c:0},
        {q:"What makes a good final project?",opts:["Clean code, CRUD operations, error handling, security","Lots of files","Complex algorithms","No comments"],c:0},
        {q:"Should you test your API before building frontend?",opts:["Yes, test routes first, then build UI","No","Only in production","Only with Jest"],c:0},
        {q:"What tool can test API routes?",opts:["Postman, Thunder Client, or browser","Photoshop","Word","Excel"],c:0},
        {q:"What is the most important backend concept?",opts:["Understanding request-response cycle","CSS styling","HTML structure","Font selection"],c:0}
      ],
      project:"Build a complete Student Management System: Backend with Express + Mongoose (User model with hashed passwords, Student model with name/email/course/grade), full CRUD API routes, authentication with login/register. Frontend with HTML forms to register students, view all students in a table, edit grades, delete students, and search by name. Serve frontend from Express static folder. Use environment variables, CORS, and proper error handling."
    }
  ]
},

"Python": {
  name: "Python",
  icon: "🐍",
  color: "green",
  description: "Learn Python programming from scratch — variables, functions, OOP, and real projects",
  classHours: "2 hours per class",
  days: [
    {day:1, topic:"Introduction to Python & Variables", explanation:`<h3>What is Python?</h3><p>Python is one of the most popular programming languages in the world. It's known for being <strong>easy to read and write</strong> — almost like writing in English!</p><h3>Why Learn Python?</h3><p>• <strong>Beginner friendly</strong> — clean, simple syntax</p><p>• <strong>Versatile</strong> — web, data science, AI, automation</p><p>• <strong>High demand</strong> — top jobs require Python</p><p>• <strong>Huge community</strong> — lots of help and libraries</p><h3>Your First Python Program</h3><pre><code>print("Hello, World!")
print("My name is Feranmi")
print(5 + 3)  # prints 8</code></pre><h3>Variables</h3><p>Variables store data. In Python, you don't need to declare the type — Python figures it out!</p><pre><code>name = "Feranmi"      # String (text)
age = 25               # Integer (whole number)
height = 5.9           # Float (decimal)
is_student = True      # Boolean (True/False)

print(name)
print(age)
print(type(name))  # &lt;class 'str'&gt;</code></pre><h3>Getting User Input</h3><pre><code>name = input("What is your name? ")
print("Hello, " + name + "!")</code></pre><h3>String Formatting (f-strings)</h3><pre><code>name = "Feranmi"
age = 25
print(f"{name} is {age} years old")</code></pre><div class="note-box"><strong>📝 Key Points:</strong><br>• Python uses indentation (spaces) instead of curly braces<br>• No semicolons needed at end of lines<br>• Comments start with #<br>• print() displays output<br>• input() gets user input<br>• type() checks data type</div>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What is Python known for?",opts:["Easy to read and write","Being very complex","Only for games","Only for websites"],c:0},{q:"How do you print in Python?",opts:["print()","console.log()","echo()","System.out"],c:0},{q:"What type is 'Hello'?",opts:["str (string)","int","float","bool"],c:0},{q:"What type is 25?",opts:["int (integer)","str","float","bool"],c:0},{q:"How do you get user input?",opts:["input()","prompt()","read()","scan()"],c:0},{q:"What does type() return?",opts:["The data type of a value","The value itself","The length","The name"],c:0},{q:"How do you write a comment?",opts:["# comment","// comment","/* comment */","-- comment"],c:0},{q:"What is an f-string?",opts:["f'text {variable}' for formatting","A file string","A function","A float"],c:0},{q:"Does Python need semicolons?",opts:["No","Yes always","Sometimes","Only in loops"],c:0},{q:"What is True/False called?",opts:["Boolean","String","Integer","Float"],c:0}], project:"Create a program that asks the user for their name, age, and favorite color using input(), then prints a formatted introduction using f-strings. Example output: 'Hi! I am Feranmi, I am 25 years old, and my favorite color is blue.'"
    },
    {day:2, topic:"Operators, Conditions & Control Flow", explanation:`<h3>Arithmetic Operators</h3><pre><code>a = 10
b = 3
print(a + b)   # 13 (addition)
print(a - b)   # 7  (subtraction)
print(a * b)   # 30 (multiplication)
print(a / b)   # 3.33 (division)
print(a // b)  # 3  (floor division)
print(a % b)   # 1  (modulus/remainder)
print(a ** b)  # 1000 (exponent)</code></pre><h3>Comparison Operators</h3><pre><code>==   # equal to
!=   # not equal to
>    # greater than
<    # less than
>=   # greater than or equal
<=   # less than or equal</code></pre><h3>If / Elif / Else</h3><pre><code>age = int(input("Enter your age: "))

if age >= 18:
    print("You are an adult")
elif age >= 13:
    print("You are a teenager")
else:
    print("You are a child")</code></pre><h3>Logical Operators</h3><pre><code>and  # both must be True
or   # at least one must be True
not  # reverses True/False

if age >= 18 and has_license:
    print("You can drive")</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What does // do?",opts:["Floor division (no decimals)","Regular division","Multiplication","Modulus"],c:0},{q:"What does % return?",opts:["Remainder after division","Percentage","Quotient","Product"],c:0},{q:"What does ** do?",opts:["Exponent/power","Multiplication","Division","Modulus"],c:0},{q:"What keyword adds more conditions?",opts:["elif","else if","elseif","elsif"],c:0},{q:"What does 'and' require?",opts:["Both conditions must be True","Only one","Neither","All false"],c:0},{q:"What does 'or' require?",opts:["At least one must be True","Both must be True","Neither","All false"],c:0},{q:"What does 'not' do?",opts:["Reverses True to False","Adds values","Multiplies","Divides"],c:0},{q:"What does int(input()) do?",opts:["Gets input and converts to integer","Prints a number","Creates a variable","Imports a module"],c:0},{q:"Does Python use { } for code blocks?",opts:["No, it uses indentation","Yes","Sometimes","Only in functions"],c:0},{q:"What is == vs =?",opts:["== compares, = assigns","They are the same","= compares","== assigns"],c:0}], project:"Build a grade calculator: ask the user for a score (0-100), then print the grade using if/elif/else: 90-100=A, 80-89=B, 70-79=C, 60-69=D, below 60=F. Also tell them if they passed or failed (60+ is pass)."
    },
    {day:3, topic:"Loops: for & while", explanation:`<h3>For Loop</h3><pre><code># Loop through a range
for i in range(5):
    print(i)  # prints 0,1,2,3,4

# Loop through a list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(f"I love {fruit}")

# Loop with index
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")</code></pre><h3>While Loop</h3><pre><code>count = 0
while count < 5:
    print(count)
    count += 1  # don't forget this or infinite loop!</code></pre><h3>Break and Continue</h3><pre><code># break — exits the loop
for i in range(10):
    if i == 5:
        break
    print(i)  # prints 0,1,2,3,4

# continue — skips to next iteration
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)  # prints 1,3,5,7,9 (odd numbers only)</code></pre><h3>Nested Loops</h3><pre><code>for i in range(3):
    for j in range(3):
        print(f"({i},{j})", end=" ")
    print()  # new line</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What does range(5) generate?",opts:["0, 1, 2, 3, 4","1, 2, 3, 4, 5","0 to 5","5 numbers from 5"],c:0},{q:"What does break do?",opts:["Exits the loop immediately","Pauses loop","Skips iteration","Restarts loop"],c:0},{q:"What does continue do?",opts:["Skips to next iteration","Exits loop","Pauses loop","Restarts loop"],c:0},{q:"What does enumerate() give you?",opts:["Index and value pairs","Only values","Only indices","A new list"],c:0},{q:"What happens without count += 1 in while?",opts:["Infinite loop","Error","Nothing","Loop runs once"],c:0},{q:"How do you loop through a list?",opts:["for item in list:","for (i=0; i<len; i++)","while list:","loop list:"],c:0},{q:"What does range(1,6) give?",opts:["1, 2, 3, 4, 5","0, 1, 2, 3, 4, 5","1, 6","0 to 6"],c:0},{q:"What is a nested loop?",opts:["A loop inside another loop","Two separate loops","A broken loop","A fast loop"],c:0},{q:"How do you print without newline?",opts:["print(x, end=' ')","print(x, no_newline)","println(x)","print(x,)"],c:0},{q:"When should you use while vs for?",opts:["While when you don't know iterations, for when you do","Always for","Always while","No difference"],c:0}], project:"Build a number guessing game: generate a random number 1-100, let user guess until they get it. Tell them 'too high' or 'too low' after each guess. Count and display total guesses at the end."
    },
    {day:4, topic:"Lists & Tuples", explanation:`<h3>Lists</h3><p>Lists are ordered, changeable collections:</p><pre><code>fruits = ["apple", "banana", "orange", "mango"]

# Access items
print(fruits[0])    # apple
print(fruits[-1])   # mango (last item)

# Modify
fruits.append("grape")     # add to end
fruits.insert(1, "kiwi")   # insert at position
fruits.remove("banana")    # remove by value
fruits.pop()               # remove last
fruits.pop(0)              # remove by index

# Useful methods
print(len(fruits))         # count items
print(sorted(fruits))      # sorted copy
fruits.sort()              # sort in place
fruits.reverse()           # reverse in place
print("apple" in fruits)   # True/False check</code></pre><h3>List Slicing</h3><pre><code>nums = [0, 1, 2, 3, 4, 5]
print(nums[1:4])    # [1, 2, 3]
print(nums[:3])     # [0, 1, 2]
print(nums[3:])     # [3, 4, 5]
print(nums[::2])    # [0, 2, 4] (every 2nd)</code></pre><h3>List Comprehension</h3><pre><code>squares = [x**2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

evens = [x for x in range(20) if x % 2 == 0]
# [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]</code></pre><h3>Tuples</h3><p>Tuples are like lists but <strong>cannot be changed</strong> (immutable):</p><pre><code>colors = ("red", "green", "blue")
print(colors[0])  # red
# colors[0] = "yellow"  # ERROR! Can't modify</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"How do you add to end of a list?",opts:["list.append(item)","list.add(item)","list.push(item)","list.insert(item)"],c:0},{q:"How do you access the last item?",opts:["list[-1]","list[last]","list[len]","list.end()"],c:0},{q:"What is list slicing?",opts:["Extracting part of a list with [start:end]","Deleting items","Adding items","Sorting"],c:0},{q:"What is a list comprehension?",opts:["Shorthand to create lists: [x for x in range(5)]","A list method","A loop type","A function"],c:0},{q:"What is the difference between list and tuple?",opts:["List is changeable, tuple is not","They are the same","Tuple is faster","List is immutable"],c:0},{q:"What does list.pop() do?",opts:["Removes and returns last item","Adds item","Sorts list","Clears list"],c:0},{q:"What does 'in' check?",opts:["If an item exists in the list","The index","The length","The type"],c:0},{q:"What does sorted() return?",opts:["A new sorted list (doesn't change original)","Nothing","Modifies original","An error"],c:0},{q:"What does list.sort() do?",opts:["Sorts the list in place (modifies original)","Returns new list","Reverses list","Clears list"],c:0},{q:"Can tuples be modified after creation?",opts:["No, they are immutable","Yes","Sometimes","Only with methods"],c:0}], project:"Build a to-do list manager: let user add tasks, remove tasks by number, view all tasks, and mark tasks as done. Use a list to store tasks. Keep running until user types 'quit'."
    },
    {day:5, topic:"Dictionaries & Sets", explanation:`<h3>Dictionaries</h3><p>Key-value pairs — like a real dictionary (word → definition):</p><pre><code>student = {
    "name": "Feranmi",
    "age": 25,
    "courses": ["HTML", "CSS", "Python"],
    "is_active": True
}

# Access values
print(student["name"])       # Feranmi
print(student.get("age"))    # 25

# Add/Update
student["grade"] = "A"       # add new
student["age"] = 26          # update existing

# Remove
del student["is_active"]
student.pop("grade")

# Loop through
for key, value in student.items():
    print(f"{key}: {value}")</code></pre><h3>Dictionary Methods</h3><pre><code>student.keys()     # all keys
student.values()   # all values
student.items()    # all key-value pairs
len(student)       # count of pairs</code></pre><h3>Sets</h3><p>Unordered collection of <strong>unique</strong> items:</p><pre><code>colors = {"red", "blue", "green", "red"}
print(colors)  # {"red", "blue", "green"} — no duplicates!

colors.add("yellow")
colors.remove("red")
print("blue" in colors)  # True</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What is a dictionary?",opts:["Key-value pair collection","An ordered list","A text file","A function"],c:0},{q:"How do you access a dictionary value?",opts:["dict['key'] or dict.get('key')","dict.key","dict(key)","dict->key"],c:0},{q:"What does .items() return?",opts:["All key-value pairs","Only keys","Only values","The length"],c:0},{q:"What makes sets special?",opts:["They only store unique values","They are ordered","They have keys","They are immutable"],c:0},{q:"How do you add to a dictionary?",opts:["dict['new_key'] = value","dict.add(key, value)","dict.append(key)","dict.push(key)"],c:0},{q:"How do you remove from a dictionary?",opts:["del dict['key'] or dict.pop('key')","dict.remove('key')","dict.delete('key')","dict.erase('key')"],c:0},{q:"Can dictionary keys be duplicated?",opts:["No, keys must be unique","Yes","Sometimes","Only strings"],c:0},{q:"How do you loop through a dictionary?",opts:["for key, value in dict.items():","for item in dict:","while dict:","loop dict:"],c:0},{q:"What does .get() do differently than []?",opts:["Returns None instead of error if key missing","Same thing","Faster","Slower"],c:0},{q:"Can sets be indexed like lists?",opts:["No, sets are unordered","Yes","Only with .get()","Only first item"],c:0}], project:"Build a contact book using dictionaries: add contacts (name, phone, email), search by name, update contact info, delete contacts, and display all contacts. Store each contact as a dictionary inside a list."
    },
    {day:6, topic:"Functions", explanation:`<h3>Defining Functions</h3><pre><code>def greet(name):
    return f"Hello, {name}!"

print(greet("Feranmi"))  # Hello, Feranmi!</code></pre><h3>Default Parameters</h3><pre><code>def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Feranmi"))           # Hello, Feranmi!
print(greet("Feranmi", "Hi"))     # Hi, Feranmi!</code></pre><h3>Multiple Return Values</h3><pre><code>def get_stats(numbers):
    return min(numbers), max(numbers), sum(numbers)/len(numbers)

low, high, avg = get_stats([10, 20, 30, 40])
print(f"Min: {low}, Max: {high}, Avg: {avg}")</code></pre><h3>*args and **kwargs</h3><pre><code># *args — any number of positional arguments
def add_all(*numbers):
    return sum(numbers)

print(add_all(1, 2, 3, 4, 5))  # 15

# **kwargs — any number of keyword arguments
def print_info(**info):
    for key, value in info.items():
        print(f"{key}: {value}")

print_info(name="Feranmi", age=25, city="Lagos")</code></pre><h3>Lambda Functions</h3><pre><code>square = lambda x: x ** 2
print(square(5))  # 25

# Common with sort
students = [("Feranmi", 85), ("Kelechi", 92)]
students.sort(key=lambda s: s[1], reverse=True)</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"How do you define a function?",opts:["def function_name():","function name():","func name():","define name():"],c:0},{q:"What does return do?",opts:["Sends a value back from the function","Prints output","Exits program","Creates variable"],c:0},{q:"What is a default parameter?",opts:["A value used when no argument is provided","A required parameter","A global variable","A constant"],c:0},{q:"What does *args accept?",opts:["Any number of positional arguments","One argument","No arguments","Keyword arguments"],c:0},{q:"What does **kwargs accept?",opts:["Any number of keyword arguments","Positional arguments","One argument","No arguments"],c:0},{q:"What is a lambda function?",opts:["Anonymous one-line function","A named function","A class method","A loop"],c:0},{q:"Can functions return multiple values?",opts:["Yes, as a tuple","No","Only two","Only with return[]"],c:0},{q:"What happens if no return statement?",opts:["Function returns None","Error","Returns 0","Returns empty string"],c:0},{q:"What is the scope of a variable inside a function?",opts:["Local — only accessible inside that function","Global","Universal","Module-wide"],c:0},{q:"Can you call a function inside another function?",opts:["Yes","No","Only built-in functions","Only with import"],c:0}], project:"Build a calculator with functions: create separate functions for add, subtract, multiply, divide, power, and square root. Create a main menu that lets user choose an operation, enter numbers, and see the result. Loop until user quits."
    },
    {day:7, topic:"File Handling", explanation:`<h3>Reading Files</h3><pre><code># Best practice — using 'with' (auto-closes file)
with open("data.txt", "r") as file:
    content = file.read()
    print(content)

# Read line by line
with open("data.txt", "r") as file:
    for line in file:
        print(line.strip())</code></pre><h3>Writing Files</h3><pre><code># Write (creates/overwrites)
with open("output.txt", "w") as file:
    file.write("Hello World\\n")
    file.write("Second line\\n")

# Append (adds to end)
with open("output.txt", "a") as file:
    file.write("New line added\\n")</code></pre><h3>Working with CSV</h3><pre><code>import csv

# Read CSV
with open("data.csv", "r") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)

# Write CSV
with open("output.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["Name", "Age", "City"])
    writer.writerow(["Feranmi", 25, "Lagos"])</code></pre><h3>JSON Files</h3><pre><code>import json

# Read JSON
with open("data.json", "r") as file:
    data = json.load(file)

# Write JSON
with open("output.json", "w") as file:
    json.dump(data, file, indent=2)</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What does 'with open()' do?",opts:["Opens file and auto-closes when done","Opens permanently","Deletes file","Renames file"],c:0},{q:"What mode is 'r'?",opts:["Read only","Write","Append","Execute"],c:0},{q:"What mode is 'w'?",opts:["Write (creates/overwrites)","Read","Append","Delete"],c:0},{q:"What mode is 'a'?",opts:["Append (adds to end)","All access","Auto mode","Archive"],c:0},{q:"What does .strip() do on a line?",opts:["Removes whitespace/newline from ends","Splits the line","Joins lines","Counts characters"],c:0},{q:"What does json.load() do?",opts:["Reads JSON file into Python object","Creates JSON","Writes JSON","Validates JSON"],c:0},{q:"What does json.dump() do?",opts:["Writes Python object to JSON file","Reads JSON","Deletes JSON","Prints JSON"],c:0},{q:"What module handles CSV files?",opts:["csv","file","data","table"],c:0},{q:"Why use 'with' instead of open/close?",opts:["Auto-closes file even if error occurs","Faster","Required","No difference"],c:0},{q:"What does file.readlines() return?",opts:["List of all lines","One line","The file object","A string"],c:0}], project:"Build a student record system that saves to a JSON file: add students (name, age, grade), view all students, search by name, update grades, and delete students. Data persists between program runs."
    },
    {day:8, topic:"Object-Oriented Programming (OOP)", explanation:`<h3>Classes and Objects</h3><pre><code>class Student:
    def __init__(self, name, age, course):
        self.name = name
        self.age = age
        self.course = course
        self.grades = []

    def add_grade(self, grade):
        self.grades.append(grade)

    def get_average(self):
        if not self.grades:
            return 0
        return sum(self.grades) / len(self.grades)

    def __str__(self):
        return f"{self.name} (Age: {self.age}, Course: {self.course})"

# Create objects
student1 = Student("Feranmi", 25, "Python")
student1.add_grade(85)
student1.add_grade(92)
print(student1)
print(f"Average: {student1.get_average()}")</code></pre><h3>Inheritance</h3><pre><code>class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

class Student(Person):
    def __init__(self, name, age, course):
        super().__init__(name, age)
        self.course = course

class Teacher(Person):
    def __init__(self, name, age, subject):
        super().__init__(name, age)
        self.subject = subject</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What is a class?",opts:["A blueprint for creating objects","A CSS class","A function","A variable"],c:0},{q:"What does __init__ do?",opts:["Initializes object when created (constructor)","Imports module","Deletes object","Prints object"],c:0},{q:"What does self refer to?",opts:["The current instance of the class","The class itself","The file","The module"],c:0},{q:"What is inheritance?",opts:["A class getting properties from another class","Copying code","Importing modules","Creating variables"],c:0},{q:"What does super() do?",opts:["Calls the parent class constructor","Creates super variable","Makes method superior","Deletes parent"],c:0},{q:"What does __str__ do?",opts:["Defines string representation of object","Creates a string","Converts type","Prints object"],c:0},{q:"Can you have multiple objects from one class?",opts:["Yes, each is independent","No, only one","Maximum 10","Only with inheritance"],c:0},{q:"What is an object?",opts:["An instance of a class","A variable","A function","A module"],c:0},{q:"What is encapsulation?",opts:["Bundling data and methods together in a class","Encrypting data","Compressing files","Hiding code"],c:0},{q:"Can a child class override parent methods?",opts:["Yes","No","Only __init__","Only with super()"],c:0}], project:"Build a Library Management System with OOP: Book class (title, author, ISBN, available), Library class (add_book, remove_book, search, borrow, return_book), and Member class (name, borrowed_books). Create a menu-driven program."
    },
    {day:9, topic:"Error Handling & Modules", explanation:`<h3>Try / Except</h3><pre><code>try:
    num = int(input("Enter a number: "))
    result = 10 / num
    print(f"Result: {result}")
except ValueError:
    print("That's not a valid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")
except Exception as e:
    print(f"An error occurred: {e}")
finally:
    print("This always runs")</code></pre><h3>Raising Errors</h3><pre><code>def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age</code></pre><h3>Importing Modules</h3><pre><code>import math
print(math.sqrt(16))  # 4.0
print(math.pi)        # 3.14159...

from random import randint, choice
print(randint(1, 100))
print(choice(["apple", "banana", "orange"]))

from datetime import datetime
now = datetime.now()
print(now.strftime("%Y-%m-%d %H:%M:%S"))</code></pre><h3>Creating Your Own Module</h3><pre><code># my_utils.py
def greet(name):
    return f"Hello, {name}!"

# main.py
from my_utils import greet
print(greet("Feranmi"))</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What does try/except do?",opts:["Handles errors without crashing","Creates loops","Defines functions","Imports modules"],c:0},{q:"What does finally do?",opts:["Runs regardless of error or success","Only on error","Only on success","Never runs"],c:0},{q:"What does raise do?",opts:["Throws a custom error","Raises a variable","Lifts a value","Prints error"],c:0},{q:"How do you import a module?",opts:["import module_name","include module","require module","load module"],c:0},{q:"What does math.sqrt() do?",opts:["Calculates square root","Squares a number","Multiplies","Divides"],c:0},{q:"What does random.randint(1,10) return?",opts:["Random integer between 1 and 10","Always 1","Always 10","A float"],c:0},{q:"What does ValueError mean?",opts:["Wrong type of value provided","Value is too large","Value is missing","Value is negative"],c:0},{q:"What does ZeroDivisionError mean?",opts:["Tried to divide by zero","Zero value error","Missing zero","Zero variable"],c:0},{q:"What does from X import Y do?",opts:["Imports specific item Y from module X","Imports everything","Creates a copy","Deletes module"],c:0},{q:"Can you create your own modules?",opts:["Yes, any .py file can be a module","No","Only with pip","Only built-in"],c:0}], project:"Build a robust calculator that handles ALL errors: division by zero, invalid input, overflow. Use try/except for each operation. Import math module for advanced operations (sqrt, pow, log). Save calculation history to a file."
    },
    {day:10, topic:"Working with APIs", explanation:`<h3>What is an API?</h3><p>An API lets your program talk to other services on the internet to get or send data.</p><h3>Using the requests Library</h3><pre><code>import requests

# GET request — fetch data
response = requests.get("https://api.github.com/users/octocat")
data = response.json()
print(data["name"])
print(data["bio"])
print(f"Status: {response.status_code}")</code></pre><h3>Working with JSON Responses</h3><pre><code>response = requests.get("https://jsonplaceholder.typicode.com/users")
users = response.json()
for user in users:
    print(f"{user['name']} - {user['email']}")</code></pre><h3>POST Request</h3><pre><code>data = {"title": "My Post", "body": "Content here", "userId": 1}
response = requests.post(
    "https://jsonplaceholder.typicode.com/posts",
    json=data
)
print(response.json())</code></pre><h3>Error Handling with APIs</h3><pre><code>try:
    response = requests.get(url, timeout=5)
    response.raise_for_status()
    data = response.json()
except requests.exceptions.RequestException as e:
    print(f"API Error: {e}")</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What library makes HTTP requests in Python?",opts:["requests","http","api","fetch"],c:0},{q:"What does .json() do on a response?",opts:["Parses response body as JSON","Creates JSON","Sends JSON","Validates JSON"],c:0},{q:"What does status code 200 mean?",opts:["Success","Not found","Server error","Redirect"],c:0},{q:"What is a GET request?",opts:["Fetches/reads data","Creates data","Updates data","Deletes data"],c:0},{q:"What is a POST request?",opts:["Sends/creates data","Reads data","Deletes data","Updates data"],c:0},{q:"How do you install requests?",opts:["pip install requests","npm install requests","import requests","download requests"],c:0},{q:"What does response.status_code return?",opts:["HTTP status code (200, 404, etc.)","The response body","The URL","The headers"],c:0},{q:"What does raise_for_status() do?",opts:["Raises error if request failed","Raises the status","Prints status","Ignores errors"],c:0},{q:"What format do most APIs return?",opts:["JSON","HTML","CSV","XML"],c:0},{q:"What does timeout=5 do?",opts:["Gives up after 5 seconds if no response","Waits 5 minutes","Retries 5 times","Sends 5 requests"],c:0}], project:"Build a Weather App: use a free weather API to get current weather for any city. Display temperature, description, humidity, and wind speed. Handle errors for invalid cities. Allow user to check multiple cities."
    },
    {day:11, topic:"Decorators, Generators & Advanced Topics", explanation:`<h3>Decorators</h3><p>A decorator modifies a function without changing its code:</p><pre><code>import time

def timer(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end-start:.4f} seconds")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "Done!"

slow_function()  # prints: slow_function took 1.00xx seconds</code></pre><h3>Generators</h3><pre><code>def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(5):
    print(num)  # 5, 4, 3, 2, 1

# Generator expression
squares = (x**2 for x in range(1000000))  # memory efficient!</code></pre><h3>Context Managers</h3><pre><code>class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode

    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file

    def __exit__(self, *args):
        self.file.close()

with FileManager("test.txt", "w") as f:
    f.write("Hello!")</code></pre>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What is a decorator?",opts:["Function that modifies another function","A CSS property","A design element","An HTML tag"],c:0},{q:"What does @decorator do?",opts:["Applies decorator to the function below it","Creates a variable","Imports a module","Deletes a function"],c:0},{q:"What does yield do?",opts:["Pauses function and returns a value","Stops the program","Returns permanently","Creates a loop"],c:0},{q:"What is a generator?",opts:["Function that yields values one at a time","A random number creator","A class","A file creator"],c:0},{q:"Why use generators?",opts:["Memory efficient for large data","Faster execution","Better syntax","Required for loops"],c:0},{q:"What is a context manager?",opts:["Manages resources with 'with' statement","A project manager","A file manager only","A memory tool"],c:0},{q:"What does __enter__ do?",opts:["Sets up the resource when entering 'with'","Enters a loop","Opens a door","Starts a function"],c:0},{q:"What does __exit__ do?",opts:["Cleans up when leaving 'with' block","Exits program","Closes Python","Deletes object"],c:0},{q:"What is *args in a decorator wrapper?",opts:["Accepts any positional arguments","Creates arguments","Deletes arguments","One argument"],c:0},{q:"Can decorators be stacked?",opts:["Yes, multiple decorators on one function","No","Only two","Only built-in"],c:0}], project:"Create a performance testing toolkit: build a @timer decorator, a @retry decorator (retries failed functions), and a @cache decorator (stores results). Test them with functions that call APIs and process large lists."
    },
    {day:12, topic:"Final Project: Complete Python Application", explanation:`<h3>Final Project</h3><p>Build a complete Python application combining everything you have learned:</p><h4>Requirements:</h4><p>1. <strong>Variables & Data Types</strong> — Proper use of all types</p><p>2. <strong>Control Flow</strong> — if/elif/else, loops</p><p>3. <strong>Data Structures</strong> — Lists, dictionaries, tuples, sets</p><p>4. <strong>Functions</strong> — With parameters, returns, *args/**kwargs</p><p>5. <strong>File Handling</strong> — Read/write JSON or CSV</p><p>6. <strong>OOP</strong> — Classes with inheritance</p><p>7. <strong>Error Handling</strong> — try/except throughout</p><p>8. <strong>Modules</strong> — Using built-in and custom modules</p><p>9. <strong>API Integration</strong> — Fetching data from an API</p><p>10. <strong>Clean Code</strong> — Comments, docstrings, PEP 8</p><h4>Suggested Projects:</h4><p>• Student Management System (CRUD + files + OOP)</p><p>• Expense Tracker (categories, charts, reports)</p><p>• Quiz Application (questions from file, scoring, leaderboard)</p><p>• Contact Book with API integration</p>

<h3>🔍 Deeper Understanding</h3>
<p>Python is a high-level language known for readable syntax. Indentation is not decoration — it defines code blocks. Python is popular for automation, backend APIs, data analysis, AI, and scripting.</p>
<p>Core building blocks: <strong>types</strong> (int, float, str, bool, list, dict), <strong>control flow</strong> (if/for/while), <strong>functions</strong>, and later <strong>modules/classes</strong>.</p>
<h3>✅ Best Practices</h3>
<ul>
<li>Use clear names: <code>student_score</code> not <code>x</code>.</li>
<li>Keep functions focused; return values instead of printing everything when building real apps.</li>
<li>Use virtual environments for projects.</li>
<li>Handle files with <code>with open(...)</code> so they close automatically.</li>
<li>Write small tests for logic-heavy functions as you grow.</li>
</ul>
<h3>🧪 Mental Model</h3>
<p>Python runs top to bottom. Definitions (functions/classes) are stored first; they execute when called. If you see an error, read the traceback from the bottom upward for the exact line.</p>
<h3>⚠️ Common Mistakes</h3>
<ul>
<li>Mixing tabs and spaces (IndentationError).</li>
<li>Using mutable default arguments in functions.</li>
<li>Confusing <code>=</code> (assign) with <code>==</code> (compare).</li>
<li>Modifying a list while looping over it carelessly.</li>
</ul>
<div class="note-box"><strong>🎯 Goal for this lesson:</strong> Re-type every example by hand, then change inputs and predict outputs before running.</div>
`, quiz:[{q:"What is PEP 8?",opts:["Python style guide for clean code","A Python version","A module","A framework"],c:0},{q:"What is a docstring?",opts:["String describing function/class purpose","A variable","A comment","An import"],c:0},{q:"What makes code maintainable?",opts:["Clear naming, comments, structure","Minification","No comments","Short names"],c:0},{q:"What is the DRY principle?",opts:["Don't Repeat Yourself","Do Repeat Yes","Delete Repeated Yields","Double Run Yesterday"],c:0},{q:"What is __name__ == '__main__' for?",opts:["Checks if file is run directly","Checks file name","Sets the name","Creates main function"],c:0},{q:"What is a virtual environment for?",opts:["Isolated dependencies per project","A virtual machine","A cloud server","A browser"],c:0},{q:"How do you create requirements.txt?",opts:["pip freeze > requirements.txt","pip list","pip save","pip export"],c:0},{q:"What is recursion?",opts:["A function calling itself","A loop","An import","A class"],c:0},{q:"What is the best way to handle errors?",opts:["try/except with specific exception types","Ignore them","Print and continue","Exit program"],c:0},{q:"What is the most important Python concept?",opts:["Writing clean, readable, well-structured code","Speed","Complexity","Using all features"],c:0}], project:"Build a complete Expense Tracker: add expenses (amount, category, date, description), view by category, monthly summary with totals, export to CSV, import from CSV, statistics (highest category, average daily spend), all stored in JSON file, using OOP with Expense and ExpenseTracker classes, with full error handling."
    }
  ]
},

"WordPress & Free Hosting": {
  name: "WordPress & Free Hosting",
  icon: "🧩",
  color: "blue",
  description: "Learn WordPress from scratch and with templates, plus free hosting/domain with ProFreeHost",
  days: [
    {
      day: 1,
      topic: "Introduction to WordPress",
      explanation: `<h3>What is WordPress?</h3>
<p>WordPress is the world's most popular website builder/CMS (Content Management System). You can build blogs, business sites, portfolios, school sites, and online stores.</p>
<h3>Two types of WordPress</h3>
<ul>
<li><strong>WordPress.com</strong> — hosted for you (easier, less control)</li>
<li><strong>WordPress.org</strong> — self-hosted (more power; install on hosting like ProFreeHost)</li>
</ul>
<p>In this course we focus on <strong>self-hosted WordPress.org</strong> so you can use free hosting + free subdomain.</p>
<h3>Key parts of WordPress</h3>
<ul>
<li><strong>Dashboard</strong> — control center</li>
<li><strong>Posts</strong> — blog articles</li>
<li><strong>Pages</strong> — About, Contact, Home</li>
<li><strong>Themes</strong> — design/look</li>
<li><strong>Plugins</strong> — extra features (forms, SEO, security)</li>
<li><strong>Media</strong> — images/files</li>
<li><strong>Menus & Widgets</strong> — navigation and side content</li>
</ul>
<div class="note-box"><strong>Goal today:</strong> Understand what WordPress is and the main building blocks before installing.</div>`,
      quiz: [
        {q:"What is WordPress mainly used for?", opts:["Building websites/blogs","Editing videos only","Sending emails only","Drawing offline"], c:0},
        {q:"WordPress.org is usually:", opts:["Self-hosted on your hosting account","Only a mobile game","A payment bank","A CSS framework"], c:0},
        {q:"Themes control:", opts:["Website design/look","Database passwords only","Email spam","Server electricity"], c:0},
        {q:"Plugins are used to:", opts:["Add features","Delete the internet","Replace HTML forever","Stop CSS"], c:0},
        {q:"Pages are best for:", opts:["Static content like About/Contact","Random daily chats only","Python scripts","Terminal logs"], c:0},
        {q:"Posts are best for:", opts:["Blog articles/news updates","Hosting DNS only","Admin passkeys","Firebase rules"], c:0},
        {q:"The WordPress admin area is called:", opts:["Dashboard","Console.log","Docker","Kernel"], c:0},
        {q:"Media library stores:", opts:["Images and files","Only CSS variables","Only quiz scores","Only Git commits"], c:0},
        {q:"A CMS means:", opts:["Content Management System","Central Memory Socket","Code Mini Syntax","Cloud Music Stream"], c:0},
        {q:"Why is WordPress popular?", opts:["Easy + flexible + huge ecosystem","It bans websites","It removes hosting","It only works offline"], c:0}
      ],
      project: "Write 1 page notes: list 5 websites you could build with WordPress and which theme style each would need (business, blog, portfolio, school, store)."
    },
    {
      day: 2,
      topic: "Free Domain & Hosting with ProFreeHost",
      explanation: `<h3>What is ProFreeHost?</h3>
<p><strong>ProFreeHost</strong> is a free web hosting provider. Students can get free hosting and a free subdomain to practice live websites (including WordPress).</p>
<h3>Step-by-step (create account + domain)</h3>
<ol>
<li>Go to the ProFreeHost website and sign up</li>
<li>Verify email if required</li>
<li>Create a hosting account / site</li>
<li>Choose a free subdomain (example: <code>yoursite.profreehost.com</code> style subdomain depending on current plans)</li>
<li>Open the control panel (often DirectAdmin/cPanel-like panel)</li>
<li>Find <strong>File Manager</strong>, <strong>MySQL Databases</strong>, and <strong>Softaculous/WordPress Installer</strong> (names can vary)</li>
</ol>
<h3>Important things you get</h3>
<ul>
<li>Free subdomain (or free domain options depending on offer)</li>
<li>Website file storage</li>
<li>Database for WordPress</li>
<li>Control panel to install apps</li>
</ul>
<div class="note-box"><strong>Tip:</strong> Free hosting is perfect for learning. For serious business sites later, paid hosting is more stable. Always save your control panel username, password, domain name, and nameservers.</div>
<h3>Checklist before installing WordPress</h3>
<pre><code>1. Hosting account created
2. Domain/subdomain ready
3. You can login to control panel
4. You can create a MySQL database
5. You know your site URL
</code></pre>`,
      quiz: [
        {q:"ProFreeHost is mainly used for:", opts:["Free web hosting practice","Editing React state","Running Android apps","Compiling C++ only"], c:0},
        {q:"A subdomain example style is like:", opts:["mysite.something.com","just plain text","a Python list","a CSS grid only"], c:0},
        {q:"WordPress needs a database because:", opts:["It stores posts/pages/settings","Browsers hate HTML","CSS cannot load","Git requires it"], c:0},
        {q:"File Manager is used to:", opts:["Manage website files","Cook food","Mine crypto","Design chips"], c:0},
        {q:"Before installing WordPress you should have:", opts:["Hosting + domain/subdomain access","Only a pencil","Only Figma","Only VS Code"], c:0},
        {q:"Control panel helps you:", opts:["Manage hosting tools","Replace your phone battery","Write Kotlin","Train dogs"], c:0},
        {q:"Free hosting is best for:", opts:["Learning and practice sites","Bank production systems only","NASA satellites","Hospital surgery software"], c:0},
        {q:"You should save:", opts:["Panel login + domain details","Only your favorite emoji","Only quiz grade F","Only console logs"], c:0},
        {q:"MySQL in hosting is:", opts:["A database system","A photo filter","A font family","A Git branch"], c:0},
        {q:"Nameservers are related to:", opts:["Domain DNS pointing","JavaScript loops","Flexbox gaps","Audio lessons"], c:0}
      ],
      project: "Create (or simulate with screenshots/notes) a ProFreeHost account checklist: username saved, domain/subdomain name, panel URL, and where File Manager/Database are located."
    },
    {
      day: 3,
      topic: "Install WordPress on Hosting",
      explanation: `<h3>Install WordPress (two ways)</h3>
<h4>Method A: One-click installer (easiest)</h4>
<ol>
<li>Login to hosting control panel</li>
<li>Open Softaculous / App Installer / WordPress installer</li>
<li>Click Install WordPress</li>
<li>Choose domain/subdomain</li>
<li>Set site name, admin username, strong password, admin email</li>
<li>Install and open your site URL + /wp-admin</li>
</ol>
<h4>Method B: Manual install</h4>
<ol>
<li>Download WordPress from wordpress.org</li>
<li>Upload zip via File Manager and extract in public_html (or domain folder)</li>
<li>Create MySQL database + DB user + password</li>
<li>Visit your domain to run install wizard</li>
<li>Enter database details and finish setup</li>
</ol>
<div class="note-box"><strong>Security tip:</strong> Never use admin/admin as username/password. Use a strong unique password.</div>
<h3>First login</h3>
<pre><code>Site frontend: https://your-domain
Admin login:   https://your-domain/wp-admin
</code></pre>`,
      quiz: [
        {q:"wp-admin is:", opts:["WordPress login/dashboard URL path","A CSS property","A React hook","A Python package"], c:0},
        {q:"One-click installers are found in:", opts:["Hosting control panel","Browser bookmarks only","Firebase Auth only","GitHub Issues only"], c:0},
        {q:"Manual install needs:", opts:["Files + database details","Only a color picker","Only a quiz timer","Only dark mode"], c:0},
        {q:"public_html is usually:", opts:["Web root folder for site files","A JS array method","A grade badge","An admin passkey"], c:0},
        {q:"A strong password should be:", opts:["Long and unique","your birthday only","123456","password"], c:0},
        {q:"After install you manage content in:", opts:["Dashboard","node_modules","Dockerfile","Terminal only"], c:0},
        {q:"Database stores:", opts:["Posts, pages, users, settings","Only PNG certificates","Only SVG icons","Only navbar badges"], c:0},
        {q:"Softaculous is used to:", opts:["Install apps like WordPress quickly","Compile Java","Train AI models","Create Android ROMs"], c:0},
        {q:"Frontend means:", opts:["Public website visitors see","Only server logs","Only SQL tables","Only DNSSEC"], c:0},
        {q:"Admin email is important for:", opts:["Recovery and notifications","Changing flex-direction","Sorting arrays","Creating confetti"], c:0}
      ],
      project: "Install WordPress on free hosting (or write full install steps with screenshots). Login to /wp-admin and change site title."
    },
    {
      day: 4,
      topic: "Build with WordPress from Scratch",
      explanation: `<h3>Build a simple site from scratch</h3>
<ol>
<li><strong>Settings → General</strong>: set site title and tagline</li>
<li><strong>Settings → Permalinks</strong>: choose Post name (SEO friendly)</li>
<li>Create pages: Home, About, Services/Courses, Contact</li>
<li>Create a primary menu (Appearance → Menus)</li>
<li>Add a logo and site identity</li>
<li>Write 2–3 posts if it is a blog</li>
<li>Add Contact details and social links</li>
<li>Preview on mobile</li>
</ol>
<h3>Content structure example (school/learning site)</h3>
<pre><code>Home
About
Courses
Register/Contact
Blog (optional)
</code></pre>
<h3>From-scratch mindset</h3>
<ul>
<li>Start with content first (pages/text/images)</li>
<li>Then design (theme options)</li>
<li>Then extras (plugins)</li>
</ul>
<div class="note-box"><strong>Practice:</strong> Build a 4-page mini website for your name or school club using only default tools first.</div>`,
      quiz: [
        {q:"Permalinks 'Post name' is good for:", opts:["SEO-friendly URLs","Hiding CSS","Stopping JS","Deleting themes"], c:0},
        {q:"Menus are created under:", opts:["Appearance","Plugins → Editor only","Users → Profile only","Tools → Site Health only"], c:0},
        {q:"A good first step is:", opts:["Create main pages","Install 50 plugins immediately","Change PHP version randomly","Delete database"], c:0},
        {q:"Site title is set in:", opts:["Settings → General","Posts → Tags only","Comments","Media"], c:0},
        {q:"From-scratch means:", opts:["Build structure/content yourself","Copy a full paid site illegally","Avoid learning","Use only AI images"], c:0},
        {q:"Mobile preview matters because:", opts:["Most users browse on phones","Phones cannot open HTML","WordPress blocks mobile","DNS fails on mobile only"], c:0},
        {q:"Primary menu usually contains:", opts:["Main pages links","Database passwords","Firebase API keys","Terminal history"], c:0},
        {q:"Blog content is usually:", opts:["Posts","Themes zip only","htaccess only","node_modules"], c:0},
        {q:"Before heavy design, prioritize:", opts:["Clear content structure","Random animations","50 sliders","Auto music"], c:0},
        {q:"Contact page should include:", opts:["How to reach you","Your hosting root password","Private keys","Admin passkey 2025"], c:0}
      ],
      project: "Create Home, About, Services, Contact pages + a menu. Publish and send your free site URL to admin/notes."
    },
    {
      day: 5,
      topic: "Build Faster with Templates/Themes",
      explanation: `<h3>Using templates & themes</h3>
<p>Templates/themes give you a ready design so you build faster.</p>
<h4>Steps</h4>
<ol>
<li>Go to <strong>Appearance → Themes</strong></li>
<li>Add a free theme (or upload a theme zip if provided)</li>
<li>Activate theme</li>
<li>Open theme customizer / theme options</li>
<li>Replace demo text and images with your content</li>
<li>Set homepage and menus</li>
<li>Install only needed plugins (e.g. form, SEO, security)</li>
</ol>
<h3>Scratch vs Template</h3>
<ul>
<li><strong>Scratch</strong>: more control, slower start</li>
<li><strong>Template/Theme</strong>: faster launch, customize carefully</li>
</ul>
<h3>Good beginner plugin categories</h3>
<ul>
<li>Contact form</li>
<li>SEO basics</li>
<li>Security basics</li>
<li>Backup</li>
<li>Page builder (optional)</li>
</ul>
<div class="note-box"><strong>Warning:</strong> Don't install too many plugins. More plugins can slow the site or cause conflicts.</div>`,
      quiz: [
        {q:"Themes are managed in:", opts:["Appearance → Themes","Posts → Categories only","Comments → Spam only","Tools → Export only"], c:0},
        {q:"Activating a theme:", opts:["Applies a new design","Deletes hosting","Removes domain DNS forever","Uninstalls Node.js"], c:0},
        {q:"Templates help you:", opts:["Build faster with ready layouts","Avoid learning completely","Bypass login forever","Replace JavaScript engines"], c:0},
        {q:"Too many plugins can:", opts:["Slow site or cause conflicts","Increase gravity","Change Earth orbit","Compile Python"], c:0},
        {q:"After activating a theme you should:", opts:["Replace demo content with yours","Keep fake demo text forever","Share admin password publicly","Disable updates forever"], c:0},
        {q:"A contact form plugin is used for:", opts:["Receiving messages","Styling only","Creating Git branches","Running bash"], c:0},
        {q:"Customizer usually changes:", opts:["Identity, colors, homepage settings","Firestore config only","JWT secrets only","Vercel env only"], c:0},
        {q:"Page builders help:", opts:["Design pages visually","Delete MySQL","Create SSL certificates only","Hide File Manager"], c:0},
        {q:"Backup plugin is useful to:", opts:["Restore site if something breaks","Replace HTML semantics","Style SVGs","Shuffle quizzes"], c:0},
        {q:"Best practice is:", opts:["Install only needed plugins","Install every plugin you see","Never update","Use one password everywhere"], c:0}
      ],
      project: "Install/activate one free theme, customize logo/title/colors, and rebuild your 4 pages using the theme layout."
    },
    {
      day: 6,
      topic: "Publish, Secure & Maintain WordPress",
      explanation: `<h3>Go-live checklist</h3>
<ol>
<li>Set correct site URL in Settings → General</li>
<li>Create proper menu + homepage</li>
<li>Add favicon/site icon</li>
<li>Install SSL if available (https)</li>
<li>Remove default dummy content</li>
<li>Create strong admin password</li>
<li>Limit login attempts / basic security plugin</li>
<li>Backup your site</li>
<li>Test all links on phone</li>
</ol>
<h3>Maintenance habits</h3>
<ul>
<li>Update WordPress core, themes, plugins carefully</li>
<li>Keep backups before major changes</li>
<li>Remove unused themes/plugins</li>
<li>Monitor broken links and forms</li>
</ul>
<div class="note-box"><strong>Final goal:</strong> A clean, mobile-friendly WordPress site on free hosting that you can present as a student project.</div>`,
      quiz: [
        {q:"HTTPS means:", opts:["Secure connection (SSL)", "Huge Text Preview System", "Host To PHP Script", "Hyper Terminal Push Service"], c:0},
        {q:"Before big updates you should:", opts:["Backup", "Delete database", "Uninstall WordPress", "Reset domain"], c:0},
        {q:"Dummy default content should be:", opts:["Removed/replaced", "Left forever", "Copied as password", "Used as DNS"], c:0},
        {q:"Site icon is also called:", opts:["Favicon", "Firestorekey", "Firestore", "Webhook"], c:0},
        {q:"Testing on phone checks:", opts:["Mobile usability", "Only server RAM brand", "Only Git commits", "Only quiz A1 grades"], c:0},
        {q:"Unused plugins should be:", opts:["Removed", "Multiplied", "Hidden in posts", "Stored in menus"], c:0},
        {q:"Strong admin security includes:", opts:["Strong password + limited login attempts", "Public password post", "No updates ever", "Shared root access"], c:0},
        {q:"Maintenance means:", opts:["Ongoing updates/backups/checks", "Only day 1 setup", "Deleting users weekly randomly", "Closing domain permanently"], c:0},
        {q:"Homepage can be set as:", opts:["A static page", "A Python file only", "A terminal script only", "A certificate PNG only"], c:0},
        {q:"A student project site should be:", opts:["Clear, mobile-friendly, complete", "Empty with broken links", "Admin-password public", "Filled with spam"], c:0}
      ],
      project: "Finalize your WordPress site: mobile check, menu check, backup note, and submit live URL + admin screenshots (not passwords)."
    }
  ]
},

"Git & GitHub": {
  name: "Git & GitHub",
  icon: "🌿",
  color: "green",
  description: "One-day crash class: Git basics and GitHub workflow for beginners",
  days: [
    {
      day: 1,
      topic: "Git & GitHub in One Day",
      explanation: `<h3>What is Git?</h3>
<p>Git is a <strong>version control system</strong>. It tracks changes in your code so you can save snapshots (commits), go back in time, and collaborate.</p>
<h3>What is GitHub?</h3>
<p>GitHub is a website/hosting platform for Git repositories. You push your local Git project online to share, backup, and collaborate.</p>
<h3>Core ideas</h3>
<ul>
<li><strong>Repository (repo)</strong> — project folder tracked by Git</li>
<li><strong>Commit</strong> — a saved checkpoint with message</li>
<li><strong>Branch</strong> — parallel line of work</li>
<li><strong>Remote</strong> — online copy (origin on GitHub)</li>
<li><strong>Push/Pull</strong> — upload/download commits</li>
</ul>
<h3>Install & setup</h3>
<pre><code>git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
</code></pre>
<h3>Everyday workflow (memorize this)</h3>
<pre><code># 1) enter project
cd my-project

# 2) initialize once
git init

# 3) see changes
git status

# 4) stage files
git add .
# or git add index.html

# 5) commit
git commit -m "Describe your change"

# 6) connect GitHub remote (once)
git remote add origin https://github.com/username/repo.git

# 7) push
git branch -M main
git push -u origin main
</code></pre>
<h3>Clone an existing GitHub repo</h3>
<pre><code>git clone https://github.com/username/repo.git
cd repo
</code></pre>
<h3>Pull latest changes</h3>
<pre><code>git pull origin main
</code></pre>
<h3>Simple branch flow</h3>
<pre><code>git checkout -b feature-login
# make changes, add, commit
git push -u origin feature-login
# then open Pull Request on GitHub
</code></pre>
<div class="note-box"><strong>VS Code tip:</strong> Use VS Code Source Control panel + integrated terminal for Git. It is easier than memorizing everything at first.</div>
<div class="note-box"><strong>One-day goal:</strong> Create a GitHub account, create a repo, push a simple HTML/CSS/JS project, and make at least 2 commits.</div>`,
      quiz: [
        {q:"Git is primarily a:", opts:["Version control system","Photo editor","Hosting DNS provider","CSS framework"], c:0},
        {q:"GitHub is:", opts:["Online host for Git repositories","A replacement for HTML","A WordPress theme only","A Python compiler"], c:0},
        {q:"git init does what?", opts:["Starts a new Git repo in folder","Deletes node_modules","Creates a domain","Installs WordPress"], c:0},
        {q:"git status shows:", opts:["Changed/untracked files","Only browser cookies","Only SSL status","Only quiz grades"], c:0},
        {q:"git add . means:", opts:["Stage all changes","Push to GitHub instantly","Delete all commits","Create a free domain"], c:0},
        {q:"A commit message should:", opts:["Describe the change clearly","Be empty always","Contain your password","Be a random emoji only"], c:0},
        {q:"git push uploads commits to:", opts:["Remote (e.g. GitHub)", "Local recycle bin", "CSS variables", "Firebase only"], c:0},
        {q:"git clone is used to:", opts:["Copy a remote repo locally","Create MySQL DB","Start Vite only","Hide console logs"], c:0},
        {q:"main (or master) usually means:", opts:["Default primary branch","A CSS unit","A hosting plan","An admin role"], c:0},
        {q:"A Pull Request (PR) is for:", opts:["Proposing/merging branch changes on GitHub","Resetting DNS", "Encrypting images", "Creating passkeys"], c:0}
      ],
      project: "Create a GitHub repo, push a small project (HTML/CSS/JS), make 2 commits, and submit your repo link."
    }
  ]
}
};