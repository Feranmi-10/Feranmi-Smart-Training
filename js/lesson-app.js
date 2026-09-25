// ============================================
// Lesson page app — external file (no HTML escape issues)
// ============================================
(function () {
  "use strict";

  var currentCourse = "";
  var currentDay = 1;
  var courseData = null;
  var courseProgress = { days: {}, completed: false };
  var quizAnswers = [];
  var quizTimer = null;
  var quizTimeLeft = 300;
  var speechText = "";

  function el(id) {
    return document.getElementById(id);
  }

  function hydrateIcons(root) {
    try {
      root = root || document;
      if (!window.Utils || typeof Utils.icon !== "function") return;
      var nodes = root.querySelectorAll("[data-icon]");
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var name = node.getAttribute("data-icon");
        if (!name) continue;
        var big =
          node.classList.contains("course-icon") ||
          node.classList.contains("feature-icon") ||
          node.classList.contains("section-icon");
        node.innerHTML = Utils.icon(name, big ? 22 : 18);
      }
      var brand = el("brand-icon");
      if (brand) brand.innerHTML = Utils.icon("book", 22);
      var theme = el("theme-toggle");
      if (theme) {
        theme.innerHTML = Utils.icon(
          document.body.classList.contains("dark-mode") ? "sun" : "moon",
          18
        );
      }
    } catch (e) {
      console.error("hydrateIcons", e);
    }
  }
  window.hydrateIcons = hydrateIcons;

  function sanitizeLessonHtml(html) {
    try {
      var wrap = document.createElement("div");
      wrap.innerHTML = html || "";
      var bad = wrap.querySelectorAll(
        "script, style, iframe, object, embed, link[rel='stylesheet']"
      );
      for (var i = 0; i < bad.length; i++) {
        if (bad[i].parentNode) bad[i].parentNode.removeChild(bad[i]);
      }
      var all = wrap.querySelectorAll("*");
      for (var j = 0; j < all.length; j++) {
        var attrs = all[j].attributes;
        if (!attrs) continue;
        var toRemove = [];
        for (var a = 0; a < attrs.length; a++) {
          var n = attrs[a].name || "";
          if (n.toLowerCase().indexOf("on") === 0) toRemove.push(n);
        }
        for (var k = 0; k < toRemove.length; k++) {
          all[j].removeAttribute(toRemove[k]);
        }
      }
      return wrap.innerHTML;
    } catch (e) {
      console.error("sanitize", e);
      return "<p>Could not display this lesson content.</p>";
    }
  }

  function enhanceCodeBlocks(root) {
    try {
      if (!root) return;
      var pres = root.querySelectorAll("pre");
      for (var i = 0; i < pres.length; i++) {
        var pre = pres[i];
        if (!pre.parentNode) continue;
        if (
          pre.parentElement &&
          pre.parentElement.classList.contains("code-block-wrap")
        ) {
          continue;
        }
        var wrap = document.createElement("div");
        wrap.className = "code-block-wrap";
        pre.parentNode.insertBefore(wrap, pre);
        wrap.appendChild(pre);
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "code-copy-btn";
        btn.textContent = "Copy";
        btn.style.display =
          window.Protect && Protect.copyAllowed ? "" : "none";
        (function (preEl) {
          btn.addEventListener("click", function () {
            if (window.Protect && Protect.copyAllowed === false) {
              Utils.showToast("Code copying is disabled by admin", "warning");
              return;
            }
            var text = preEl.textContent || "";
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(function () {
                Utils.showToast("Copied!", "success");
              });
            }
          });
        })(pre);
        wrap.appendChild(btn);
      }
    } catch (e) {
      console.error("enhanceCodeBlocks", e);
    }
  }

  function esc(s) {
    if (window.Utils && Utils.escapeHtml) return Utils.escapeHtml(s);
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function showFatal(msg) {
    var box = el("lesson-content");
    if (!box) return;
    box.innerHTML =
      '<div class="card" style="padding:28px;max-width:640px;margin:0 auto;">' +
      "<h3>Could not open lesson</h3>" +
      '<p class="text-muted" style="white-space:pre-wrap;">' +
      esc(msg || "Unknown error") +
      "</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
      '<a class="btn btn-primary btn-round" href="courses.html">Back to Courses</a>' +
      '<button type="button" class="btn btn-outline btn-round" id="btn-reload-lesson">Reload Page</button>' +
      "</div></div>";
    var b = el("btn-reload-lesson");
    if (b)
      b.addEventListener("click", function () {
        location.reload();
      });
  }

  function buildDayList() {
    try {
      var list = el("day-list");
      if (!list || !courseData) return;
      var pct =
        window.Utils && Utils.progressPercent
          ? Utils.progressPercent(courseProgress)
          : 0;
      var html = "";
      html += '<div class="card mb-2" style="padding:12px;">';
      html +=
        '<div class="flex-between" style="gap:8px;flex-wrap:wrap;"><strong style="font-size:13px;">Course Progress</strong>';
      if (courseProgress.completed)
        html += '<span class="course-completed-badge">Completed</span>';
      else html += '<span class="text-sm text-muted">' + pct + "%</span>";
      html +=
        '</div><div class="progress-track"><span style="width:' +
        pct +
        '%;"></span></div></div>';

      for (var i = 0; i < courseData.days.length; i++) {
        var d = courseData.days[i];
        var dayProg =
          (courseProgress.days && courseProgress.days[String(d.day)]) || {};
        var statusClass = "";
        if (dayProg.lesson && dayProg.quiz) statusClass = "done";
        else if (dayProg.lesson || dayProg.quiz) statusClass = "partial";
        else if (d.day === currentDay) statusClass = "current";

        var pills = '<div class="day-badges">';
        if (dayProg.lesson) pills += '<span class="mini-pill ok">Lesson</span>';
        if (dayProg.quiz)
          pills +=
            '<span class="mini-pill ok">Quiz' +
            (dayProg.quizScore != null ? " " + dayProg.quizScore + "%" : "") +
            "</span>";
        if (!dayProg.lesson && !dayProg.quiz)
          pills += '<span class="mini-pill">Not started</span>';
        pills += "</div>";

        html +=
          '<div class="day-item' +
          (d.day === currentDay ? " active" : "") +
          '" data-day="' +
          d.day +
          '">';
        html += '<div class="day-status ' + statusClass + '"></div>';
        html += '<div style="flex:1;min-width:0;">';
        html +=
          '<div style="font-weight:600;font-size:12px;">Day ' +
          d.day +
          "</div>";
        html +=
          '<div class="truncate" style="font-size:11px;">' +
          esc(d.topic) +
          "</div>";
        html += pills + "</div></div>";
      }
      list.innerHTML = html;

      var items = list.querySelectorAll(".day-item");
      for (var x = 0; x < items.length; x++) {
        items[x].addEventListener("click", function () {
          var day = parseInt(this.getAttribute("data-day"), 10);
          loadDay(day);
        });
      }
    } catch (e) {
      console.error("buildDayList", e);
    }
  }


  function mountCodeLab(lesson) {
    try {
      var lab = el("lesson-code-lab");
      if (!lab) return;
      if (!window.CodeEditor || typeof CodeEditor.mount !== "function") {
        lab.innerHTML =
          '<div class="note-box">Code lab unavailable right now. You can still study the lesson and take the quiz.</div>';
        return;
      }

      var courseMode = CodeEditor.modeForCourse
        ? CodeEditor.modeForCourse(currentCourse)
        : "web";
      var includePython = courseMode === "web+python" || courseMode === "python";

      var starter = "";
      try {
        starter = CodeEditor.extractStarterFromHtml(lesson.explanation) || "";
      } catch (e) {}
      var parts = CodeEditor.splitStarter
        ? CodeEditor.splitStarter(starter)
        : { html: "", css: "", js: "", python: "" };

      // Defaults remain if starter empty; otherwise seed relevant tabs
      var opts = {
        id: "lesson_lab_" + currentDay,
        mode: "web",
        forceWeb: true,
        includePython: includePython,
        height: 340,
        showCopy: true,
        showRun: true,
      };
      if (parts.html) opts.html = parts.html;
      if (parts.css) opts.css = parts.css;
      if (parts.js) opts.js = parts.js;
      if (parts.python) opts.python = parts.python;

      // If starter looks like pure JS and html empty, put it in JS tab
      if (!parts.html && !parts.css && !parts.js && starter) {
        if (/function|const |let |var |console\.|document\./.test(starter)) opts.js = starter;
        else if (/[{;}]/.test(starter) && starter.indexOf("<") === -1) opts.css = starter;
        else if (starter.indexOf("<") !== -1) opts.html = starter;
      }

      CodeEditor.mount(lab, opts);
    } catch (e) {
      console.error("mountCodeLab", e);
      var lab2 = el("lesson-code-lab");
      if (lab2)
        lab2.innerHTML =
          '<div class="note-box">Code lab could not load. Continue with the lesson/quiz.</div>';
    }
  }


  async function loadDay(day) {
    var content = el("lesson-content");
    if (!content) {
      console.error("lesson-content missing");
      return;
    }
    if (!courseData || !courseData.days) {
      showFatal("Course data is missing. Go back to Courses and try again.");
      return;
    }

    try {
      currentDay = day;
      var lesson = courseData.days[day - 1];
      if (!lesson) {
        showFatal("Day " + day + " was not found in this course.");
        return;
      }
      // add key definitions + topic-specific "going deeper" content
      if (window.LessonEnhance && typeof LessonEnhance.apply === "function") {
        try { lesson = LessonEnhance.apply(currentCourse, day, lesson); } catch (eEnh) { console.error("LessonEnhance", eEnh); }
      }

      try {
        if (Utils.stopSpeech) Utils.stopSpeech();
      } catch (e) {}

      // Build with DOM — never dump JS onto the page
      content.innerHTML = "";

      var header = document.createElement("div");
      header.className = "lesson-header fade-in";
      header.innerHTML =
        '<a href="courses.html" style="color:var(--primary);font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;"><span data-icon="arrowLeft"></span> Back to Courses</a>' +
        "<h1>Day " +
        lesson.day +
        ": " +
        esc(lesson.topic) +
        "</h1>" +
        '<div class="lesson-meta"><span><span data-icon="book"></span> ' +
        esc(courseData.name) +
        "</span><span>Lesson " +
        lesson.day +
        " of " +
        courseData.days.length +
        "</span></div>";
      content.appendChild(header);

      var audioSec = document.createElement("div");
      audioSec.className = "lesson-section fade-in";
      audioSec.innerHTML =
        '<div class="section-title"><div class="section-icon" style="background:rgba(108,99,255,0.1);" data-icon="volume"></div> Audio Lesson</div>' +
        '<div class="audio-player">' +
        '<div class="play-btn" id="audio-play-btn" title="Play/Pause"><span data-icon="play"></span></div>' +
        '<div class="audio-info" style="flex:1;"><div class="audio-title">Listen to this lesson</div><div class="audio-duration" id="audio-status">Click play to start</div></div>' +
        '<div class="play-btn" id="audio-stop-btn" style="background:linear-gradient(135deg,var(--danger),#C53030);width:36px;height:36px;" title="Stop"><span data-icon="stop"></span></div>' +
        "</div>";
      content.appendChild(audioSec);

      var expSec = document.createElement("div");
      expSec.className = "lesson-section fade-in";
      expSec.innerHTML =
        '<div class="section-title"><div class="section-icon" style="background:rgba(67,233,123,0.1);" data-icon="book"></div> Explanation</div>' +
        '<div class="explanation-content" id="explanation-content"></div>';
      content.appendChild(expSec);

      var quizSec = document.createElement("div");
      quizSec.className = "lesson-section fade-in";
      quizSec.innerHTML =
        '<div class="section-title"><div class="section-icon" style="background:rgba(255,101,132,0.1);" data-icon="brain"></div> Quiz (10 Questions)</div>' +
        '<div id="quiz-area"><p class="text-muted mb-2">Test your knowledge on today\'s topic. You have 5 minutes.</p>' +
        '<button type="button" class="btn btn-primary btn-round" id="btn-start-quiz"><span data-icon="rocket"></span> Start Quiz</button></div>';
      content.appendChild(quizSec);

      var projSec = document.createElement("div");
      projSec.className = "lesson-section fade-in";
      projSec.innerHTML =
        '<div class="section-title"><div class="section-icon" style="background:rgba(255,154,68,0.1);" data-icon="code"></div> Mini Project</div>' +
        '<div class="explanation-content">' +
          '<div class="note-box mini-project-box" id="mini-project-box">' +
            '<div class="flex-between" style="gap:8px;flex-wrap:wrap;align-items:flex-start;">' +
              '<strong>Project Assignment:</strong>' +
              '<button type="button" class="btn btn-outline btn-sm btn-round mini-project-copy-btn" id="btn-copy-mini-project" style="display:none;">Copy Project</button>' +
            '</div>' +
            '<div id="mini-project-text" style="margin-top:8px;white-space:pre-wrap;">' + esc(lesson.project || "") + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="section-title" style="margin-top:20px;"><div class="section-icon" style="background:rgba(108,99,255,0.1);" data-icon="terminal"></div> Code Lab (Try it yourself)</div>' +
        '<p class="text-muted text-sm mb-2">Edit, run, and preview code here.</p>' +
        '<div id="lesson-code-lab"></div>' +
        '<div style="margin-top:16px;"><label class="text-sm" style="font-weight:600;">Submit project notes (optional)</label>' +
        '<textarea class="form-control mt-1" id="project-notes" rows="3" placeholder="Solution summary or link..."></textarea>' +
        '<button type="button" class="btn btn-primary btn-round mt-2" id="btn-submit-project">Submit Project Work</button></div>';
      content.appendChild(projSec);

      var nav = document.createElement("div");
      nav.className = "flex-between";
      nav.style.cssText = "margin-top:24px;flex-wrap:wrap;gap:12px;";
      if (day > 1) {
        nav.innerHTML +=
          '<button type="button" class="btn btn-outline btn-round" id="btn-prev-day">Previous Day</button>';
      } else {
        nav.innerHTML += "<div></div>";
      }
      if (day < courseData.days.length) {
        nav.innerHTML +=
          '<button type="button" class="btn btn-primary btn-round" id="btn-next-day">Next Day</button>';
      } else {
        nav.innerHTML +=
          '<a href="courses.html" class="btn btn-success btn-round">Course Complete</a>';
      }
      content.appendChild(nav);

      // Explanation body (safe)
      var expHost = el("explanation-content");
      if (expHost) {
        expHost.innerHTML = sanitizeLessonHtml(lesson.explanation || "");
        enhanceCodeBlocks(expHost);
        var tmp = document.createElement("div");
        tmp.innerHTML = expHost.innerHTML;
        speechText = tmp.textContent || tmp.innerText || "";
      }

      hydrateIcons(content);

      // Wire controls
      var playBtn = el("audio-play-btn");
      var stopBtn = el("audio-stop-btn");
      if (playBtn) playBtn.addEventListener("click", toggleSpeech);
      if (stopBtn) stopBtn.addEventListener("click", stopSpeechNow);
      var startQuizBtn = el("btn-start-quiz");
      if (startQuizBtn) startQuizBtn.addEventListener("click", startQuiz);
      var prev = el("btn-prev-day");
      if (prev)
        prev.addEventListener("click", function () {
          loadDay(day - 1);
        });
      var next = el("btn-next-day");
      if (next)
        next.addEventListener("click", function () {
          loadDay(day + 1);
        });
      var submitProj = el("btn-submit-project");
      // Mini project copy: admins can always copy; students follow platform copy setting
      try {
        var copyBtn = el("btn-copy-mini-project");
        var allowStudentCopy = !!(window.Protect && Protect.copyAllowed);
        var isAdmin = !!(window.Auth && Auth.isAdmin && Auth.isAdmin());
        if (copyBtn) {
          if (isAdmin || allowStudentCopy) {
            copyBtn.style.display = '';
            copyBtn.onclick = function() {
              var txtEl = el("mini-project-text");
              var text = txtEl ? (txtEl.textContent || "") : (lesson.project || "");
              if (!text) { Utils.showToast("No project text", "warning"); return; }
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function() {
                  Utils.showToast(isAdmin ? "Mini project copied (admin)" : "Mini project copied", "success");
                }).catch(function() {
                  Utils.showToast("Could not copy", "error");
                });
              } else {
                var ta = document.createElement("textarea");
                ta.value = text; document.body.appendChild(ta); ta.select();
                try { document.execCommand("copy"); Utils.showToast("Mini project copied", "success"); }
                catch (e) { Utils.showToast("Could not copy", "error"); }
                document.body.removeChild(ta);
              }
            };
          } else {
            copyBtn.style.display = "none";
          }
        }
      } catch (eCopy) { console.error(eCopy); }

      if (submitProj) submitProj.addEventListener("click", submitProjectWork);

      try {
        window.scrollTo(0, 0);
      } catch (e) {}

      // Progress (non-fatal)
      try {
        if (auth.currentUser && Utils.markLessonComplete) {
          courseProgress = await Utils.markLessonComplete(
            auth.currentUser.uid,
            currentCourse,
            currentDay
          );
          buildDayList();
        }
      } catch (eTrack) {
        console.error("progress", eTrack);
      }

      // Code lab (non-fatal)
      mountCodeLab(lesson);
    } catch (err) {
      console.error("loadDay error", err);
      showFatal(
        (err && (err.message || String(err))) ||
          "Render failed. Please reload."
      );
    }
  }

  function toggleSpeech() {
    try {
      var btn = el("audio-play-btn");
      var status = el("audio-status");
      if (!btn || !status || !Utils.speak) return;
      if (Utils.isSpeaking && Utils.isSpeaking()) {
        Utils.pauseSpeech();
        btn.innerHTML = Utils.icon ? Utils.icon("play", 16) : "Play";
        status.textContent = "Paused — click to resume";
      } else if (Utils.isPaused && Utils.isPaused()) {
        Utils.resumeSpeech();
        btn.innerHTML = Utils.icon ? Utils.icon("pause", 16) : "Pause";
        status.textContent = "Playing...";
      } else {
        btn.innerHTML = Utils.icon ? Utils.icon("pause", 16) : "Pause";
        status.textContent = "Starting...";
        Utils.speak(speechText, function () {
          btn.innerHTML = Utils.icon ? Utils.icon("play", 16) : "Play";
          status.textContent = "Finished — click to play again";
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  function stopSpeechNow() {
    try {
      if (Utils.stopSpeech) Utils.stopSpeech();
      var btn = el("audio-play-btn");
      var status = el("audio-status");
      if (btn) btn.innerHTML = Utils.icon ? Utils.icon("play", 16) : "Play";
      if (status) status.textContent = "Stopped — click to play again";
    } catch (e) {}
  }

  function startQuiz() {
    try {
      var lesson = courseData.days[currentDay - 1];
      var questions = Utils.shuffleArray(lesson.quiz || []);
      if (!questions.length) {
        Utils.showToast("No quiz questions for this day", "warning");
        return;
      }
      quizAnswers = new Array(questions.length).fill(-1);
      quizTimeLeft = 300;
      var letters = ["A", "B", "C", "D"];
      var area = el("quiz-area");
      var html = '<div class="quiz-container">';
      html +=
        '<div class="flex-between mb-2"><div class="quiz-timer" id="quiz-timer">05:00</div><div class="text-sm text-muted">' +
        questions.length +
        " Questions</div></div>";
      html +=
        '<div class="progress-bar mb-3"><div class="progress-fill" id="quiz-progress" style="width:0%;"></div></div>';

      for (var i = 0; i < questions.length; i++) {
        var q = questions[i];
        var shuffledOpts = [];
        for (var j = 0; j < (q.opts || []).length; j++) {
          shuffledOpts.push({ text: q.opts[j], origIndex: j });
        }
        shuffledOpts = Utils.shuffleArray(shuffledOpts);
        var correctAfterShuffle = -1;
        for (var k = 0; k < shuffledOpts.length; k++) {
          if (shuffledOpts[k].origIndex === q.c) correctAfterShuffle = k;
        }
        html +=
          '<div class="card mb-2 quiz-question-card" data-qindex="' +
          i +
          '" data-correct="' +
          correctAfterShuffle +
          '">';
        html +=
          '<div class="quiz-question"><span class="text-primary font-bold">Q' +
          (i + 1) +
          ".</span> " +
          esc(q.q) +
          "</div><div class='quiz-options'>";
        for (var m = 0; m < shuffledOpts.length; m++) {
          html +=
            '<div class="quiz-option" data-qindex="' +
            i +
            '" data-oindex="' +
            m +
            '"><div class="option-letter">' +
            letters[m] +
            "</div><div>" +
            esc(shuffledOpts[m].text) +
            "</div></div>";
        }
        html += "</div></div>";
      }
      html +=
        '<button type="button" class="btn btn-success btn-lg btn-round btn-block mt-3" id="btn-submit-quiz">Submit Quiz</button></div>';
      area.innerHTML = html;

      var opts = area.querySelectorAll(".quiz-option");
      for (var o = 0; o < opts.length; o++) {
        opts[o].addEventListener("click", function () {
          var qi = parseInt(this.getAttribute("data-qindex"), 10);
          var oi = parseInt(this.getAttribute("data-oindex"), 10);
          selectQuizOption(this, qi, oi);
        });
      }
      var submitBtn = el("btn-submit-quiz");
      if (submitBtn) submitBtn.addEventListener("click", submitQuiz);

      if (quizTimer) clearInterval(quizTimer);
      quizTimer = setInterval(function () {
        quizTimeLeft--;
        var timerEl = el("quiz-timer");
        if (timerEl) timerEl.textContent = Utils.formatTime(quizTimeLeft);
        if (quizTimeLeft <= 60 && timerEl) timerEl.classList.add("warning");
        if (quizTimeLeft <= 0) {
          clearInterval(quizTimer);
          submitQuiz();
        }
      }, 1000);
    } catch (e) {
      console.error(e);
      Utils.showToast("Could not start quiz: " + e.message, "error");
    }
  }

  function selectQuizOption(node, qIndex, oIndex) {
    quizAnswers[qIndex] = oIndex;
    var options = node.parentElement.querySelectorAll(".quiz-option");
    for (var i = 0; i < options.length; i++) {
      options[i].classList.toggle(
        "selected",
        parseInt(options[i].getAttribute("data-oindex"), 10) === oIndex
      );
    }
    if (Utils.playSound) Utils.playSound("tick");
    var answered = quizAnswers.filter(function (a) {
      return a >= 0;
    }).length;
    var progEl = el("quiz-progress");
    if (progEl)
      progEl.style.width = (answered / quizAnswers.length) * 100 + "%";
  }

  async function submitQuiz() {
    if (quizTimer) clearInterval(quizTimer);
    var timeUsed = Utils.formatTime(300 - quizTimeLeft);
    var score = 0;
    var cards = document.querySelectorAll(".quiz-question-card");
    for (var i = 0; i < cards.length; i++) {
      var correct = parseInt(cards[i].getAttribute("data-correct"), 10);
      var selected = quizAnswers[i];
      var options = cards[i].querySelectorAll(".quiz-option");
      if (selected === correct) {
        score++;
        if (options[selected]) options[selected].classList.add("correct");
      } else {
        if (selected >= 0 && options[selected])
          options[selected].classList.add("wrong");
        if (options[correct]) options[correct].classList.add("correct");
      }
      for (var j = 0; j < options.length; j++)
        options[j].style.pointerEvents = "none";
    }
    var total = cards.length || 1;
    var percentage = Math.round((score / total) * 100);
    var gradeInfo = Utils.getGrade(percentage);
    var quizArea = el("quiz-area");
    var result = document.createElement("div");
    result.className = "card text-center";
    result.style.cssText = "margin-top:24px;padding:32px;";
    result.innerHTML =
      "<h3>" +
      esc(gradeInfo.message) +
      "</h3>" +
      '<div class="result-grade ' +
      gradeInfo.class +
      '">' +
      esc(gradeInfo.grade) +
      "</div>" +
      "<p class='text-muted'>" +
      score +
      " / " +
      total +
      " (" +
      percentage +
      "%)</p>" +
      "<p class='text-sm text-muted'>Time: " +
      timeUsed +
      "</p>";
    quizArea.appendChild(result);
    var submitBtn = el("btn-submit-quiz");
    if (submitBtn) submitBtn.remove();

    Utils.showLoading("Saving quiz result...");
    try {
      await Auth.saveQuizResult({
        category: currentCourse,
        lessonDay: "Day " + currentDay,
        score: score,
        total: total,
        percentage: percentage,
        grade: gradeInfo.grade,
        timeUsed: timeUsed,
        type: "quiz",
      });
      if (auth.currentUser && Utils.markQuizComplete) {
        courseProgress = await Utils.markQuizComplete(
          auth.currentUser.uid,
          currentCourse,
          currentDay,
          { percentage: percentage, grade: gradeInfo.grade }
        );
        buildDayList();
        if (courseProgress.completed && window.CourseCert) {
          Utils.showToast(
            "Course completed! Preparing your certificate...",
            "success"
          );
          try {
            await CourseCert.issueAndDownload({
              userId: auth.currentUser.uid,
              userName:
                (Auth.userProfile && Auth.userProfile.displayName) ||
                (Auth.currentUser && Auth.currentUser.displayName) ||
                "Student",
              course: currentCourse,
            });
          } catch (ce) {
            console.error(ce);
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
    Utils.hideLoading();
    if (percentage >= 70) {
      if (Utils.launchConfetti) Utils.launchConfetti();
      if (Utils.playSound) Utils.playSound("correct");
    } else if (Utils.playSound) Utils.playSound("wrong");
  }

  async function submitProjectWork() {
    var notesEl = el("project-notes");
    var notes = notesEl ? notesEl.value : "";
    var codePayload = null;
    try {
      if (window.CodeEditor)
        codePayload = CodeEditor.getValue("lesson_lab_" + currentDay);
    } catch (e) {}
    if (!String(notes || "").trim() && !codePayload) {
      Utils.showToast("Add notes or write some code first", "warning");
      return;
    }
    try {
      Utils.showLoading("Submitting project...");
      var name =
        (Auth.userProfile && Auth.userProfile.displayName) ||
        (Auth.currentUser && Auth.currentUser.displayName) ||
        "Student";
      await db.collection("project_submissions").add({
        userId: Auth.currentUser.uid,
        userName: name,
        userEmail: (Auth.currentUser && Auth.currentUser.email) || "",
        course: currentCourse,
        lessonDay: "Day " + currentDay,
        topic: (courseData.days[currentDay - 1] || {}).topic || "",
        notes: notes,
        code: codePayload,
        status: "submitted",
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      Utils.hideLoading();
      Utils.showToast("Project submitted!", "success");
    } catch (e) {
      Utils.hideLoading();
      Utils.showToast("Error: " + e.message, "error");
    }
  }

  document.addEventListener("DOMContentLoaded", async function () {
    try {
      hydrateIcons(document);

      if (typeof Utils === "undefined") {
        showFatal(
          "Utils failed to load. Hard-refresh (Ctrl+Shift+R) or redeploy the latest ZIP."
        );
        return;
      }
      if (typeof COURSES_DATA === "undefined") {
        showFatal(
          "Course data (lessons-data.js) failed to load. Hard-refresh or redeploy latest ZIP."
        );
        return;
      }

      var user = await Utils.waitForAuth();
      if (!user) {
        window.location.href = "login.html";
        return;
      }
      var maxW = 25;
      while (!Auth.userProfile && maxW > 0) {
        await new Promise(function (r) {
          setTimeout(r, 200);
        });
        maxW--;
      }
      if (Auth.isPending && Auth.isPending()) {
        window.location.href = "pending.html";
        return;
      }

      currentCourse = sessionStorage.getItem("currentCourse") || "HTML";
      courseData = COURSES_DATA[currentCourse];
      if (!courseData) {
        // try case-insensitive match
        var keys = Object.keys(COURSES_DATA);
        for (var i = 0; i < keys.length; i++) {
          if (keys[i].toLowerCase() === String(currentCourse).toLowerCase()) {
            currentCourse = keys[i];
            courseData = COURSES_DATA[keys[i]];
            break;
          }
        }
      }
      if (!courseData) {
        showFatal(
          'Course "' +
            currentCourse +
            '" not found. Go to Courses and select a course again.'
        );
        return;
      }

      var side = el("sidebar-title");
      if (side) {
        var iconName = Utils.courseIconName
          ? Utils.courseIconName(currentCourse)
          : "book";
        side.innerHTML =
          (Utils.icon ? Utils.icon(iconName, 18) : "") +
          " " +
          courseData.name +
          " Course";
      }

      try {
        if (auth.currentUser && Utils.loadCourseProgress) {
          courseProgress = await Utils.loadCourseProgress(
            auth.currentUser.uid,
            currentCourse
          );
        }
      } catch (e) {
        courseProgress = { days: {}, completed: false };
      }

      buildDayList();
      await loadDay(1);
    } catch (err) {
      console.error(err);
      showFatal(err && err.message ? err.message : String(err));
    }
  });
})();
