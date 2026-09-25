// ============================================
// WEB DESIGN & DEVELOPMENT CERTIFICATION ENGINE
// Requires: firebase, utils.js, auth.js, certification-config.js, certificates.js
//   * tracks (frontend / fullstack)
//   * lesson-quiz + completion readiness per course
//   * capstone selection + hosted-link submission
//   * admin review (rubric A-F), auto certificate issue + public verify registry
// ============================================

var CertProgram = {
  COL: {
    SUBMISSIONS: 'certification_submissions',
    AWARDS: 'certification_awards',
    REGISTRY: 'certification_registry',
    EXAMS: 'certification_exams'
  },
  PASS: 70,
  LOCAL_TRACK: 'cert_track',
  LOCAL_PROJECT_PREFIX: 'cert_project_',

  // ------------------------------------------
  // small helpers
  // ------------------------------------------
  esc: function (s) {
    if (window.Utils && Utils.escapeHtml) return Utils.escapeHtml(s);
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  },
  ico: function (name, size) {
    if (window.Utils && Utils.icon) return Utils.icon(name, size || 18);
    return '';
  },
  iconInline: function (name, size) {
    var html = this.ico(name, size || 18);
    return html;
  },
  toast: function (msg, type) { if (window.Utils && Utils.showToast) Utils.showToast(msg, type || 'info'); },
  cfg: function () { return window.CERT_CATALOG || null; },
  tracks: function () { var c = this.cfg(); return (c && c.tracks) ? c.tracks : {}; },
  trackList: function () {
    var t = this.tracks(), out = [];
    for (var k in t) { if (Object.prototype.hasOwnProperty.call(t, k)) out.push(t[k]); }
    return out;
  },
  getTrack: function (id) { var t = this.tracks(); return t[id] || null; },
  getProjects: function () { var c = this.cfg(); return (c && c.projects) ? c.projects : []; },
  getProject: function (id) {
    var a = this.getProjects();
    for (var i = 0; i < a.length; i++) { if (a[i].id === id) return a[i]; }
    return null;
  },
  // projects the student may choose for a track (web tracks share the same 5)
  projectsForTrack: function (trackId) {
    var t = this.getTrack(trackId);
    var all = this.getProjects();
    if (!t) return all;
    var pool = t.projectPool;
    if (pool && pool.length) {
      return all.filter(function (p) { return pool.indexOf(p.id) !== -1; });
    }
    return all.filter(function (p) { return p.track === trackId; });
  },
  deliverableOf: function (project) { return (project && project.deliverable) || 'live'; },
  deliverableText: function (kind) {
    var c = this.cfg();
    var map = (c && c.deliverableTypes) || {};
    if (map[kind]) return map[kind];
    if (kind === 'file') return 'An uploaded file (PDF, ZIP, notebook or document).';
    if (kind === 'either') return 'Either a hosted live link or an uploaded file.';
    return 'A hosted website — live URL required.';
  },
  deliverableShort: function (kind) {
    if (kind === 'file') return 'File upload';
    if (kind === 'either') return 'Live link or file';
    return 'Live website';
  },
  // courses that must be finished BEFORE a project can be chosen
  coreCoursesOf: function (track) {
    if (!track) return [];
    if (track.coreCourses && track.coreCourses.length) return track.coreCourses;
    return track.courses || [];
  },
  gateState: function (ev) {
    if (!ev) return { ok: true, have: 0, need: 0, missing: [], pct: 100 };
    var core = this.coreCoursesOf(ev.track);
    var have = 0, missing = [];
    core.forEach(function (name) {
      var row = null;
      (ev.courses || []).forEach(function (c) { if (c.course === name) row = c; });
      if (row && row.ready) have++;
      else missing.push(name);
    });
    return {
      ok: missing.length === 0,
      have: have,
      need: core.length,
      missing: missing,
      pct: core.length ? Math.round((have / core.length) * 100) : 100,
      list: core.join(', ')
    };
  },
  briefUrl: function () { var c = this.cfg(); return (c && c.briefFile) || 'docs/Web-Design-Development-Capstone-Briefs.pdf'; },
  passMark: function (kind) {
    var c = this.cfg();
    var v = c && c.pass ? c.pass[kind || 'course'] : null;
    return v == null ? this.PASS : v;
  },
  dayCount: function (course) {
    try {
      if (window.COURSES_DATA && COURSES_DATA[course] && COURSES_DATA[course].days) return COURSES_DATA[course].days.length;
    } catch (e) {}
    return 12;
  },
  userName: function () {
    try {
      if (window.Auth && Auth.userProfile && Auth.userProfile.displayName) return Auth.userProfile.displayName;
      if (window.Auth && Auth.currentUser && Auth.currentUser.displayName) return Auth.currentUser.displayName;
    } catch (e) {}
    return 'Student';
  },
  uid: function () {
    try { if (window.Auth && Auth.currentUser) return Auth.currentUser.uid; } catch (e) {}
    return null;
  },
  awardId: function (uid, trackId) { return String(uid) + '_' + String(trackId); },
  selectedTrackId: function () {
    try {
      var t = localStorage.getItem(this.LOCAL_TRACK);
      if (t && this.getTrack(t)) return t;
    } catch (e) {}
    var url = null;
    try { url = new URLSearchParams(window.location.search).get('track'); } catch (e) {}
    if (url && this.getTrack(url)) return url;
    return 'frontend';
  },
  setSelectedTrack: function (id) {
    try { localStorage.setItem(this.LOCAL_TRACK, id); } catch (e) {}
  },
  selectedProjectId: function (trackId) {
    try { return localStorage.getItem(this.LOCAL_PROJECT_PREFIX + trackId) || null; } catch (e) { return null; }
  },
  setSelectedProject: function (trackId, projectId) {
    try { localStorage.setItem(this.LOCAL_PROJECT_PREFIX + trackId, projectId); } catch (e) {}
  },

  // ------------------------------------------
  // COURSE READINESS (lessons + lesson quizzes)
  // ------------------------------------------
  courseSummary: function (course, prog) {
    prog = prog || {};
    var days = prog.days || {};
    var total = prog.totalDays || this.dayCount(course);
    if (!total) total = 12;
    if (this.dayCount(course) > total) total = this.dayCount(course);
    var lessonCount = 0, quizCount = 0, sum = 0, n = 0, lowest = null;
    for (var i = 1; i <= total; i++) {
      var d = days[String(i)] || {};
      if (d.lesson) lessonCount++;
      if (d.quiz) {
        quizCount++;
        var s = Number(d.quizScore);
        if (!isNaN(s)) { sum += s; n++; if (lowest === null || s < lowest) lowest = s; }
      }
    }
    var avg = n ? Math.round(sum / n) : 0;
    var pass = this.passMark('course');
    var complete = prog.completed === true || (lessonCount >= total && quizCount >= total);
    var quizOk = n > 0 && avg >= pass;
    var ready = !!(complete && quizOk);
    var pct = total ? Math.round(((Math.min(lessonCount, total) + Math.min(quizCount, total)) / (total * 2)) * 100) : 0;
    return {
      course: course,
      total: total,
      lessonCount: lessonCount,
      quizCount: quizCount,
      avg: avg,
      lowest: lowest,
      complete: complete,
      quizOk: quizOk,
      ready: ready,
      pct: pct,
      isQuizOnly: (function (c, courseName) {
        var list = (c && c.quizOnlyCourses) || [];
        return list.indexOf(courseName) !== -1;
      })(this.cfg(), course)
    };
  },

  // ------------------------------------------
  // LOADERS
  // ------------------------------------------
  loadProgressMap: async function (uid) {
    try { return await Utils.loadAllProgress(uid); } catch (e) { return {}; }
  },

  loadSubmissions: async function (uid) {
    var out = [];
    try {
      var snap = await db.collection(CertProgram.COL.SUBMISSIONS).where('userId', '==', uid).get();
      snap.forEach(function (d) { var v = d.data() || {}; v.id = d.id; out.push(v); });
      out.sort(function (a, b) {
        var at = (a.submittedAt && a.submittedAt.seconds) || 0;
        var bt = (b.submittedAt && b.submittedAt.seconds) || 0;
        return bt - at;
      });
    } catch (e) { console.error('loadSubmissions', e); }
    return out;
  },

  loadExams: async function (uid) {
    var out = [];
    try {
      var snap = await db.collection(CertProgram.COL.EXAMS).where('userId', '==', uid).get();
      snap.forEach(function (d) { var v = d.data() || {}; v.id = d.id; out.push(v); });
      out.sort(function (a, b) {
        var at = (a.createdAt && a.createdAt.seconds) || 0;
        var bt = (b.createdAt && b.createdAt.seconds) || 0;
        return bt - at;
      });
    } catch (e) { console.error('loadExams', e); }
    return out;
  },

  loadAward: async function (uid, trackId) {
    try {
      var doc = await db.collection(this.COL.AWARDS).doc(this.awardId(uid, trackId)).get();
      if (doc.exists) return Object.assign({}, doc.data() || {}, { id: doc.id });
    } catch (e) { console.error('loadAward', e); }
    return null;
  },

  loadAwards: async function (uid) {
    var out = [];
    try {
      var snap = await db.collection(this.COL.AWARDS).where('userId', '==', uid).get();
      snap.forEach(function (d) { var v = d.data() || {}; v.id = d.id; out.push(v); });
    } catch (e) { console.error('loadAwards', e); }
    return out;
  },

  // pick the submission that represents the capstone for a track.
  // NOTE: a capstone is the same piece of work for both tracks, so an approved
  // project submitted under one track counts for the other track too.
  pickSubmission: function (subs, trackId) {
    subs = subs || [];
    if (!subs.length) return null;
    var track = this.getTrack(trackId) || {};
    var pool = track.projectPool || null;
    // submissions made under this track, or using one of this track's projects
    // (the frontend and full-stack tracks share the same five web projects)
    var mine = subs.filter(function (s) {
      if ((s.track || '') === trackId) return true;
      if (pool && pool.length) return pool.indexOf(s.projectId) !== -1;
      return s.track === trackId;
    });
    if (!mine.length) return null;
    var approved = mine.filter(function (s) { return s.status === 'approved'; });
    if (approved.length) {
      approved.sort(function (a, b) { return (b.score || 0) - (a.score || 0); });
      return approved[0];
    }
    var pending = mine.filter(function (s) { return s.status === 'pending' || !s.status; });
    if (pending.length) return pending[0];
    return mine[0];
  },

  // ------------------------------------------
  // EVALUATE one track for one user
  // ------------------------------------------
  evaluate: async function (uid, trackId, pre) {
    var track = this.getTrack(trackId);
    if (!track) return null;
    var map = pre && pre.progress ? pre.progress : await this.loadProgressMap(uid);
    var subs = pre && pre.submissions ? pre.submissions : await this.loadSubmissions(uid);
    var exams = pre && pre.exams ? pre.exams : await this.loadExams(uid);

    var self = this;
    var courses = (track.courses || []).map(function (c) { return self.courseSummary(c, map[c] || {}); });
    var readyCount = courses.filter(function (c) { return c.ready; }).length;
    var avgSum = 0;
    courses.forEach(function (c) { avgSum += (c.avg || 0); });
    var courseAvg = courses.length ? Math.round(avgSum / courses.length) : 0;
    var coursesReady = courses.length > 0 && readyCount === courses.length;

    var sub = this.pickSubmission(subs, trackId);
    var projectScore = sub && sub.status === 'approved' ? Number(sub.score || 0) : 0;
    var projectReady = !!(sub && sub.status === 'approved' && projectScore >= this.passMark('project'));

    var bestExam = null;
    exams.forEach(function (ex) {
      if ((ex.track || '') !== trackId) return;
      if (!bestExam || (ex.percentage || 0) > (bestExam.percentage || 0)) bestExam = ex;
    });
    var examOk = !!(bestExam && (bestExam.percentage || 0) >= this.passMark('exam'));

    var eligible = !!(coursesReady && projectReady);
    var totalSteps = courses.length + 1;
    var doneSteps = readyCount + (projectReady ? 1 : 0);
    var overallPct = Math.round((doneSteps / totalSteps) * 100);

    var result = {
      track: track,
      trackId: trackId,
      courses: courses,
      courseAvg: courseAvg,
      readyCount: readyCount,
      coursesReady: coursesReady,
      submission: sub,
      projectScore: projectScore,
      projectReady: projectReady,
      bestExam: bestExam,
      examOk: examOk,
      eligible: eligible,
      overallPct: overallPct
    };
    result.gate = this.gateState(result);
    result.projects = this.projectsForTrack(trackId);
    return result;
  },

  evaluateAll: async function (uid) {
    var map = await this.loadProgressMap(uid);
    var subs = await this.loadSubmissions(uid);
    var exams = await this.loadExams(uid);
    var self = this;
    var list = this.trackList();
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var r = await self.evaluate(uid, list[i].id, { progress: map, submissions: subs, exams: exams });
      if (r) out.push(r);
    }
    return out;
  },

  // ------------------------------------------
  // ISSUE / REVOKE
  // ------------------------------------------
  makeCode: function (track) {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var s = '';
    for (var i = 0; i < 6; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    var year = new Date().getFullYear();
    return (track && track.code ? track.code : 'WD') + '-' + year + '-' + s;
  },

  finalGrade: function (courseAvg, projectScore) {
    var score = Math.round((Number(courseAvg || 0) * 0.5) + (Number(projectScore || 0) * 0.5));
    var g = (window.Utils && Utils.getGrade) ? Utils.getGrade(score) : { grade: score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F' };
    return { score: score, grade: g.grade, label: g.label || '' };
  },

  issueAward: async function (uid, trackId, ev) {
    ev = ev || await this.evaluate(uid, trackId);
    if (!ev || !ev.eligible) return null;
    var existing = await this.loadAward(uid, trackId);
    if (existing && !existing.revoked) return existing;

    var track = ev.track;
    var final = this.finalGrade(ev.courseAvg, ev.projectScore);
    var certCode = null;
    for (var attempt = 0; attempt < 6; attempt++) {
      var candidate = this.makeCode(track);
      try {
        var reg = await db.collection(this.COL.REGISTRY).doc(candidate).get();
        if (!reg.exists) { certCode = candidate; break; }
      } catch (e) { certCode = candidate; break; }
    }
    if (!certCode) certCode = this.makeCode(track);

    var name = this.userName();
    var examScores = {};
    ev.courses.forEach(function (c) { examScores[c.course] = c.avg; });
    var payload = {
      userId: uid,
      userName: name,
      track: trackId,
      trackName: track.name,
      title: track.certTitle,
      programme: (this.cfg() && this.cfg().programme) || 'Web Design & Development Certification',
      certCode: certCode,
      score: final.score,
      grade: final.grade,
      courseAvg: ev.courseAvg,
      projectScore: ev.projectScore,
      projectId: ev.submission ? ev.submission.projectId : '',
      projectTitle: ev.submission ? (ev.submission.projectTitle || '') : '',
      projectUrl: ev.submission ? (ev.submission.liveUrl || '') : '',
      fileUrl: ev.submission ? (ev.submission.fileUrl || '') : '',
      deliverable: ev.submission ? (ev.submission.deliverable || 'live') : 'live',
      repoUrl: ev.submission ? (ev.submission.repoUrl || '') : '',
      courses: track.courses || [],
      courseScores: examScores,
      examScore: ev.bestExam ? (ev.bestExam.percentage || 0) : null,
      revoked: false,
      issuedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
      await db.collection(this.COL.AWARDS).doc(this.awardId(uid, trackId)).set(payload, { merge: true });
    } catch (e) {
      console.error('award write failed', e);
      this.toast('Could not save your certificate: ' + (e.message || e), 'error');
      return null;
    }
    try {
      await db.collection(this.COL.REGISTRY).doc(certCode).set({
        certCode: certCode,
        userId: uid,
        userName: name,
        track: trackId,
        trackName: track.name,
        title: track.certTitle,
        programme: payload.programme,
        grade: final.grade,
        score: final.score,
        projectTitle: payload.projectTitle,
        projectUrl: payload.projectUrl,
        courses: track.courses || [],
        revoked: false,
        issuedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (e) { console.error('registry write failed', e); }

    this.notify(uid, 'certification', 'Professional certificate issued',
      'Congratulations! Your ' + track.certTitle + ' certificate is ready. Verification code: ' + certCode + '.');

    try {
      var admins = await db.collection('users').where('role', '==', 'admin').get();
      var batch = db.batch();
      admins.forEach(function (d) {
        var nref = db.collection('notifications').doc();
        batch.set(nref, {
          userId: d.id, type: 'certification_award',
          title: 'Certification issued',
          message: name + ' earned the ' + track.certTitle + ' certificate (' + certCode + ').',
          status: 'unread',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();
    } catch (e) {}

    return Object.assign({}, payload, { id: this.awardId(uid, trackId) });
  },

  // called after course completion / page load / capstone approval
  checkAndIssue: async function (uid) {
    var issued = [];
    try {
      var results = await this.evaluateAll(uid);
      for (var i = 0; i < results.length; i++) {
        var r = results[i];
        if (r.eligible) {
          var before = await this.loadAward(uid, r.trackId);
          var award = await this.issueAward(uid, r.trackId, r);
          if (award && (!before || before.revoked)) issued.push(award);
        }
      }
    } catch (e) { console.error('checkAndIssue', e); }
    return issued;
  },

  notify: async function (uid, type, title, message) {
    try {
      await db.collection('notifications').add({
        userId: uid, type: type || 'certification', title: title, message: message,
        status: 'unread', createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (e) {}
  },

  revoke: async function (award) {
    if (!award) return;
    await db.collection(this.COL.AWARDS).doc(award.id).set({ revoked: true, revokedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
    if (award.certCode) {
      try {
        await db.collection(this.COL.REGISTRY).doc(award.certCode).set({ revoked: true, revokedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      } catch (e) {}
    }
  },

  // ------------------------------------------
  // VERIFY (public)
  // ------------------------------------------
  verify: async function (code) {
    code = String(code || '').trim().toUpperCase();
    if (!code) return null;
    try {
      var doc = await db.collection(this.COL.REGISTRY).doc(code).get();
      if (doc.exists) return Object.assign({}, doc.data() || {}, { certCode: code });
    } catch (e) { console.error('verify', e); }
    return null;
  },

  verifyUrl: function (code) {
    var base = 'certificate.html';
    try {
      var here = window.location.href.split('#')[0].split('?')[0];
      base = here.replace(/[^\/]*$/, 'certificate.html');
    } catch (e) {}
    return base + '?verify=' + encodeURIComponent(code);
  },

  // ------------------------------------------
  // PROFESSIONAL CERTIFICATE CARD (html2canvas friendly)
  // ------------------------------------------
  fmtDate: function (ts) {
    try {
      if (ts && ts.seconds) return new Date(ts.seconds * 1000).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
      if (ts instanceof Date) return ts.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
      if (typeof ts === 'string' && ts) return new Date(ts).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch (e) {}
    return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  },

  buildProCardHtml: function (award, brandName) {
    award = award || {};
    brandName = brandName || (document.body && document.body.getAttribute('data-brand')) || 'Smart Learning Platform';
    var esc = this.esc.bind(this);
    var name = award.userName || 'Student';
    var title = award.title || 'Certified Web Developer';
    var track = this.getTrack(award.track) || {};
    var courses = (award.courses && award.courses.length ? award.courses : (track.courses || []));
    var chips = '';
    courses.forEach(function (c) {
      chips += '<span style="display:inline-block;border:1px solid #C9A227;border-radius:999px;padding:5px 14px;margin:0 5px 8px;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1px;color:#14213D;text-transform:uppercase;">' + esc(c) + '</span>';
    });
    var dateStr = this.fmtDate(award.issuedAt);
    var code = award.certCode || 'PENDING';
    var verify = this.verifyUrl(code);
    var perCourse = '';
    try {
      var cs = award.courseScores || {};
      var parts = [];
      for (var k in cs) { if (Object.prototype.hasOwnProperty.call(cs, k)) parts.push(k + ' ' + cs[k] + '%'); }
      perCourse = parts.join(' &nbsp;·&nbsp; ');
    } catch (e) {}

    return '' +
      '<div id="pro-cert-card" style="width:1000px;height:700px;background:#ffffff;box-sizing:border-box;padding:16px;font-family:Georgia,\'Times New Roman\',serif;color:#14213D;">' +
        '<div style="height:100%;box-sizing:border-box;border:8px solid #14213D;padding:34px 48px;position:relative;text-align:center;">' +
          '<div style="position:absolute;top:26px;left:48px;right:48px;height:3px;background:#C9A227;"></div>' +
          '<div style="position:absolute;top:34px;left:48px;right:48px;height:1px;background:#C9A227;"></div>' +
          '<div style="margin-top:16px;font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:5px;color:#9A7B18;text-transform:uppercase;">' + esc(brandName) + '</div>' +
          '<div style="font-family:Helvetica,Arial,sans-serif;font-size:10px;letter-spacing:3px;color:#6B7280;margin-top:6px;text-transform:uppercase;">Web Design &amp; Development Certification</div>' +
          '<div style="font-size:13px;letter-spacing:3px;color:#14213D;margin-top:22px;text-transform:uppercase;">Certificate of Professional Achievement</div>' +
          '<div style="font-size:36px;font-weight:bold;color:#14213D;margin-top:12px;line-height:1.15;">' + esc(title) + '</div>' +
          '<div style="font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#6B7280;margin-top:14px;">This is to certify that</div>' +
          '<div style="font-size:40px;font-weight:bold;color:#1D3557;margin-top:8px;border-bottom:2px solid #C9A227;display:inline-block;padding:0 28px 6px;">' + esc(name) + '</div>' +
          '<div style="font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#374151;margin:16px auto 0;max-width:760px;line-height:1.6;">has completed all required courses, passed every course quiz with an average of <b>' + esc(award.courseAvg != null ? award.courseAvg + '%' : '-') + '</b>, and successfully built and deployed the capstone project below.</div>' +
          '<div style="margin-top:14px;">' + chips + '</div>' +
          '<div style="font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#374151;margin-top:6px;">Capstone project: <b>' + esc(award.projectTitle || '-') + '</b>' +
            (award.projectUrl ? ' &nbsp;·&nbsp; <span style="color:#1D3557;">' + esc(String(award.projectUrl).replace(/^https?:\/\//, '')) + '</span>' : (award.fileUrl ? ' &nbsp;·&nbsp; submitted work' : '')) + '</div>' +
          (perCourse ? '<div style="font-family:Helvetica,Arial,sans-serif;font-size:10px;color:#6B7280;margin-top:6px;">' + perCourse + '</div>' : '') +
          '<table style="width:100%;margin-top:26px;border-top:1px solid #E5E7EB;padding-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:11px;color:#374151;"><tr>' +
            '<td style="width:33%;text-align:left;padding-top:10px;"><div style="color:#9CA3AF;letter-spacing:1px;text-transform:uppercase;font-size:9px;">Issued</div><div style="font-weight:bold;margin-top:4px;font-size:12px;">' + esc(dateStr) + '</div></td>' +
            '<td style="width:34%;text-align:center;padding-top:10px;"><div style="color:#9CA3AF;letter-spacing:1px;text-transform:uppercase;font-size:9px;">Final grade</div><div style="font-weight:bold;margin-top:4px;font-size:12px;">' + esc(award.grade || '-') + ' &nbsp;(' + esc(award.score != null ? award.score + '%' : '-') + ')</div></td>' +
            '<td style="width:33%;text-align:right;padding-top:10px;"><div style="color:#9CA3AF;letter-spacing:1px;text-transform:uppercase;font-size:9px;">Certificate code</div><div style="font-weight:bold;margin-top:4px;font-size:12px;letter-spacing:1px;">' + esc(code) + '</div></td>' +
          '</tr></table>' +
          '<div style="font-family:Helvetica,Arial,sans-serif;font-size:10px;color:#6B7280;margin-top:14px;">Verify this certificate at <span style="color:#1D3557;">' + esc(verify.replace(/^https?:\/\//, '')) + '</span></div>' +
          '<div style="position:absolute;right:44px;bottom:36px;width:104px;height:104px;border-radius:50%;border:3px solid #C9A227;background:#FFFDF5;text-align:center;font-family:Helvetica,Arial,sans-serif;">' +
            '<div style="font-size:9px;letter-spacing:1px;color:#9A7B18;margin-top:24px;">VERIFIED</div>' +
            '<div style="font-size:15px;font-weight:bold;color:#14213D;margin-top:4px;">' + esc(award.grade || 'C') + '</div>' +
            '<div style="font-size:8px;color:#6B7280;margin-top:3px;">' + esc((this.getTrack(award.track) || {}).code || 'WD') + ' ' + esc(String(award.issuedAt && award.issuedAt.seconds ? new Date(award.issuedAt.seconds * 1000).getFullYear() : new Date().getFullYear())) + '</div>' +
          '</div>' +
          '<div style="position:absolute;left:48px;bottom:46px;text-align:left;font-family:Helvetica,Arial,sans-serif;">' +
            '<div style="border-top:1px solid #14213D;width:220px;padding-top:6px;font-size:10px;color:#374151;">Programme Administrator</div>' +
            '<div style="font-size:9px;color:#9CA3AF;margin-top:2px;">' + esc(brandName) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  },

  showProCard: function (award, hostId) {
    var host = document.getElementById(hostId || 'cert-viewer');
    if (!host) return;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;left:-10000px;top:0;width:1000px;';
    wrap.innerHTML = this.buildProCardHtml(award, (document.body.getAttribute('data-brand') || ''));
    document.body.appendChild(wrap);
    host.innerHTML = '';
    host.appendChild(wrap.querySelector('#pro-cert-card'));
    if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
  },

  downloadPro: async function (award, format, scope) {
    format = (format || 'pdf').toLowerCase();
    var self = this;
    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-10000px;top:0;width:1000px;z-index:99999;';
    host.innerHTML = this.buildProCardHtml(award, (document.body.getAttribute('data-brand') || ''));
    document.body.appendChild(host);
    var node = host.querySelector('#pro-cert-card');
    try {
      if (scope && scope.classList) scope.classList.add('downloading');
      if (!window.html2canvas) throw new Error('html2canvas not loaded');
      var canvas = await html2canvas(node, { backgroundColor: '#ffffff', scale: 2, useCORS: true, width: 1000, height: 700 });
      var safe = String(award.title || 'Web-Development-Certificate').replace(/[^A-Za-z0-9]+/g, '_');
      if (format === 'png') {
        var link = document.createElement('a');
        link.download = safe + '_Certificate.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        this.toast('Certificate PNG downloaded!', 'success');
      } else if (window.CourseCert && CourseCert._canvasToPdf) {
        await CourseCert._canvasToPdf(canvas, safe + '_Certificate.pdf');
        this.toast('Certificate PDF downloaded!', 'success');
      } else if (window.jspdf && window.jspdf.jsPDF) {
        var pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
        var pageW = pdf.internal.pageSize.getWidth(), pageH = pdf.internal.pageSize.getHeight();
        var imgW = pageW - 40, imgH = (canvas.height * imgW) / canvas.width;
        if (imgH > pageH - 40) { imgH = pageH - 40; imgW = (canvas.width * imgH) / canvas.height; }
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW - imgW) / 2, (pageH - imgH) / 2, imgW, imgH);
        pdf.save(safe + '_Certificate.pdf');
        this.toast('Certificate PDF downloaded!', 'success');
      } else {
        var l2 = document.createElement('a');
        l2.download = safe + '_Certificate.png';
        l2.href = canvas.toDataURL('image/png');
        l2.click();
      }
    } catch (e) {
      console.error(e);
      var w = window.open('', '_blank', 'width=1100,height=800');
      if (w) {
        w.document.write('<!DOCTYPE html><html><head><title>Certificate</title></head><body style="margin:0;background:#f3f4f6;display:flex;justify-content:center;padding:20px;">' + host.innerHTML + '<scr' + 'ipt>setTimeout(function(){window.print();},600);</scr' + 'ipt></body></html>');
        w.document.close();
        this.toast('Use Print → Save as PDF', 'info');
      } else {
        this.toast('Could not generate certificate: ' + (e.message || e), 'error');
      }
    }
    if (host.parentNode) host.parentNode.removeChild(host);
    if (scope && scope.classList) scope.classList.remove('downloading');
  },

  // ==================================================================
  // UI — CERTIFICATION HUB PAGE (certification.html)
  // ==================================================================
  mountHub: async function () {
    var root = document.getElementById('cert-root');
    if (!root) return;
    var uid = this.uid();
    if (!uid) {
      root.innerHTML = '<div class="card text-center" style="padding:40px;">' +
        '<h3>Sign in to start your certification</h3>' +
        '<p class="text-muted">The Web Design &amp; Development Certification is tracked on your account.</p>' +
        '<a class="btn btn-primary btn-round" href="login.html">Login</a> ' +
        '<a class="btn btn-outline btn-round" href="register.html">Create account</a></div>';
      return;
    }
    // build the page skeleton (kept in JS so the page and the engine never drift apart)
    root.innerHTML =
      '<div id="cert-tabs" class="cert-tabs"></div>' +
      '<div id="cert-overview"></div>' +
      '<div class="card" style="padding:18px;margin-top:16px;">' +
        '<div class="section-title"><div class="section-icon" data-icon="clipboard"></div> Requirements to earn the certificate</div>' +
        '<div class="note-box" id="cert-require-note" style="margin:10px 0 4px;"></div>' +
        '<div id="cert-steps"></div>' +
      '</div>' +
      '<div style="margin-top:16px;" id="cert-project-status"></div>' +
      '<div class="card" style="padding:18px;margin-top:16px;" id="cert-projects"></div>' +
      '<div style="margin-top:16px;" id="cert-award"></div>';

    var results = await this.evaluateAll(uid);
    var awards = await this.loadAwards(uid);
    var awardMap = {};
    awards.forEach(function (a) { awardMap[a.track] = a; });
    this._hubCache = { results: results, awardMap: awardMap, uid: uid };
    this.renderHub(this.selectedTrackId());
    this.mountVerifyBox();

    // auto-issue any certificate that is now fully earned
    var self = this;
    var issued = await this.checkAndIssue(uid);
    if (issued && issued.length) {
      for (var i = 0; i < issued.length; i++) {
        self.toast('Certificate unlocked: ' + (issued[i].title || ''), 'success');
      }
      var fresh = await this.loadAwards(uid);
      var map2 = {};
      fresh.forEach(function (a) { map2[a.track] = a; });
      self._hubCache.awardMap = map2;
      self.renderHub(self.selectedTrackId());
    }
  },

  renderHub: function (trackId) {
    var c = this._hubCache;
    if (!c) return;
    var track = this.getTrack(trackId);
    var ev = null;
    c.results.forEach(function (r) { if (r.trackId === trackId) ev = r; });
    if (!ev) return;
    var award = c.awardMap[trackId] || null;

    // tabs
    var tabs = document.getElementById('cert-tabs');
    if (tabs) {
      var th = '';
      var self = this;
      this.trackList().forEach(function (t) {
        var r = null;
        c.results.forEach(function (x) { if (x.trackId === t.id) r = x; });
        var prog = r ? r.overallPct : 0;
        th += '<button type="button" class="cert-tab' + (t.id === trackId ? ' active' : '') + '" data-track="' + t.id + '">' +
          (t.group ? '<span class="cert-tab-group">' + self.esc(t.group) + '</span>' : '') +
          '<span class="cert-tab-name">' + self.esc(t.name) + '</span>' +
          '<span class="cert-tab-meta">' + prog + '% complete' + (c.awardMap[t.id] ? ' · Certificate earned' : '') + '</span>' +
          '</button>';
      });
      tabs.innerHTML = th;
      var btns = tabs.querySelectorAll('.cert-tab');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var id = this.getAttribute('data-track');
          CertProgram.setSelectedTrack(id);
          CertProgram.renderHub(id);
        });
      }
    }

    this.renderOverview(ev, award);
    this.renderSteps(ev);
    this.renderSubmission(ev, award);
    this.renderProjects(ev);
    this.renderAward(track, ev, award);
    this._hydrateIcons(document.getElementById('cert-root'));
  },

  _hydrateIcons: function (root) {
    if (!root) return;
    if (window.hydrateIcons) { try { window.hydrateIcons(root); return; } catch (e) {} }
    if (!window.Utils || !Utils.icon) return;
    var nodes = root.querySelectorAll('[data-icon]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i].getAttribute('data-icon');
      if (n) nodes[i].innerHTML = Utils.icon(n, 18);
    }
  },

  renderOverview: function (ev, award) {
    var box = document.getElementById('cert-overview');
    if (!box) return;
    var track = ev.track;
    var statusText, statusClass;
    if (award && !award.revoked) { statusText = 'Certificate earned'; statusClass = 'cert-status-ok'; }
    else if (ev.eligible) { statusText = 'Ready to issue'; statusClass = 'cert-status-ok'; }
    else if (ev.readyCount > 0 || ev.submission) { statusText = 'In progress'; statusClass = 'cert-status-progress'; }
    else { statusText = 'Not started'; statusClass = 'cert-status-idle'; }

    box.innerHTML =
      '<div class="card cert-hero-card">' +
        '<div class="cert-hero-top">' +
          '<div>' +
            '<div class="cert-eyebrow">' + this.esc(track.certTitle || 'Professional Certification') + '</div>' +
            '<h2 style="margin:6px 0 6px;">' + this.esc(track.name) + '</h2>' +
            '<p class="text-muted" style="margin:0;max-width:640px;">' + this.esc(track.summary) + '</p>' +
          '</div>' +
          '<div class="cert-status ' + statusClass + '">' + this.esc(statusText) + '</div>' +
        '</div>' +
        '<div class="cert-progress-row">' +
          '<div class="cert-progress-bar"><span style="width:' + ev.overallPct + '%;"></span></div>' +
          '<div class="cert-progress-label">' + ev.overallPct + '% requirements complete</div>' +
        '</div>' +
        '<div class="cert-stat-grid">' +
          '<div class="cert-stat"><div class="cert-stat-value">' + ev.readyCount + '/' + ev.courses.length + '</div><div class="cert-stat-label">Courses ready</div></div>' +
          '<div class="cert-stat"><div class="cert-stat-value">' + (ev.courseAvg || 0) + '%</div><div class="cert-stat-label">Average quiz score</div></div>' +
          '<div class="cert-stat"><div class="cert-stat-value">' + (ev.submission ? (ev.submission.status === 'approved' ? (ev.projectScore + '%') : 'In review') : '—') + '</div><div class="cert-stat-label">Capstone project</div></div>' +
          '<div class="cert-stat"><div class="cert-stat-value">' + (award && !award.revoked ? this.esc(award.grade || '-') : (ev.eligible ? 'Ready' : 'Locked')) + '</div><div class="cert-stat-label">Certificate ' + (award && !award.revoked ? '· ' + this.esc(award.certCode || '') : '') + '</div></div>' +
        '</div>' +
        '<div class="cert-outcomes">' +
          '<div class="cert-outcomes-title">What this certificate proves</div>' +
          '<ul>' + (track.outcomes || []).map(function (o) { return '<li>' + this.esc(o) + '</li>'; }, this).join('') + '</ul>' +
        '</div>' +
      '</div>';
  },

  renderSteps: function (ev) {
    var box = document.getElementById('cert-steps');
    if (!box) return;
    var self = this;
    var rows = '';

    ev.courses.forEach(function (c) {
      var done = c.ready;
      var detail = done
        ? 'Lessons complete · quiz average ' + c.avg + '% ' + (c.isQuizOnly ? '(quiz-assessed course)' : '')
        : (c.lessonCount + '/' + c.total + ' lessons · ' + c.quizCount + '/' + c.total + ' quizzes · average ' + c.avg + '%');
      rows +=
        '<div class="cert-step' + (done ? ' done' : '') + '">' +
          '<div class="cert-step-icon">' + (done ? self.ico('checkCircle', 20) : self.ico(self._courseIcon(c.course), 20)) + '</div>' +
          '<div class="cert-step-body">' +
            '<div class="cert-step-title">' + self.esc(c.course) + (c.isQuizOnly ? ' <span class="cert-chip-quiz">quiz-assessed</span>' : '') + '</div>' +
            '<div class="cert-step-detail">' + self.esc(detail) + '</div>' +
            '<div class="cert-step-bar"><span style="width:' + c.pct + '%;"></span></div>' +
          '</div>' +
          '<div class="cert-step-action">' + (done
            ? '<span class="cert-done-pill">' + self.ico('check', 14) + ' Ready</span>'
            : '<a class="btn btn-outline btn-sm btn-round" href="lesson.html?course=' + encodeURIComponent(c.course) + '">Continue</a>') + '</div>' +
        '</div>';
    });

    var sub = ev.submission;
    var gate = ev.gate || this.gateState(ev);
    var lockTxt = 'Locked — finish ' + self.esc(gate.list) + ' first (' + gate.have + '/' + gate.need + ' done)';
    rows +=
      '<div class="cert-step' + (ev.projectReady ? ' done' : '') + '">' +
        '<div class="cert-step-icon">' + (ev.projectReady ? self.ico('checkCircle', 20) : (gate.ok ? self.ico('briefcase', 20) : self.ico('lock', 20))) + '</div>' +
        '<div class="cert-step-body">' +
          '<div class="cert-step-title">Capstone project <span class="cert-chip-quiz">required</span>' +
            (gate.ok ? '' : ' <span class="cert-chip-locked">locked</span>') + '</div>' +
          '<div class="cert-step-detail">' + (sub
            ? 'Project: <b>' + self.esc(sub.projectTitle || '') + '</b> · status: ' + self.esc(sub.status === 'approved' ? ('approved — ' + (sub.score || 0) + '% (grade ' + (sub.grade || '-') + ')') : sub.status === 'rejected' ? 'changes requested' : 'waiting for review') +
              ((sub.track || 'frontend') !== ev.trackId ? ' · your approved capstone counts for both tracks' : '')
            : (gate.ok
                ? 'Choose one of the ' + (ev.projects ? ev.projects.length : 5) + ' projects, build it, then submit your ' + (ev.projects && ev.projects.length && self.deliverableOf(ev.projects[0]) === 'live' ? 'live link' : 'deliverable') + '.'
                : lockTxt)) + '</div>' +
        '</div>' +
        '<div class="cert-step-action">' +
          (ev.projectReady ? '<span class="cert-done-pill">' + self.ico('check', 14) + ' Approved</span>'
            : gate.ok
              ? '<a class="btn btn-primary btn-sm btn-round" href="#cert-projects">' + self.ico('briefcase', 14) + ' Choose project</a>'
              : '<span class="cert-locked-pill">' + self.ico('lock', 14) + ' Locked</span>') +
        '</div>' +
      '</div>';

    rows +=
      '<div class="cert-step' + (ev.examOk ? ' done' : '') + '">' +
        '<div class="cert-step-icon">' + self.ico('target', 20) + '</div>' +
        '<div class="cert-step-body">' +
          '<div class="cert-step-title">Skills check <span class="cert-chip-optional">optional</span></div>' +
          '<div class="cert-step-detail">' + (ev.bestExam
            ? 'Best score: ' + (ev.bestExam.percentage || 0) + '% (' + (ev.bestExam.grade || '-') + ') on ' + self.esc(ev.bestExam.course || 'mixed') + ' — ' + (ev.examOk ? 'passed' : 'below 70%')
            : 'A timed mixed quiz built from your course questions. It is printed on your certificate as an extra credibility line.') + '</div>' +
        '</div>' +
        '<div class="cert-step-action"><a class="btn btn-outline btn-sm btn-round" href="cert-exam.html?track=' + ev.trackId + '">' + self.ico('play', 14) + ' Take skills check</a></div>' +
      '</div>';

    box.innerHTML = rows;

    // requirement summary strip
    var note = document.getElementById('cert-require-note');
    if (note) {
      note.innerHTML = ev.coursesReady
        ? (ev.projectReady
          ? '<b>All requirements met.</b> Your ' + this.esc(ev.track.certTitle) + ' certificate ' + (this._hubCache.awardMap[ev.trackId] ? 'has been issued — see it below.' : 'is being issued now.') 
          : '<b>Courses complete.</b> Only the capstone project is left — choose a project, build it, host it and submit your link.')
        : '<b>Next step:</b> finish the lessons and lesson quizzes for the courses marked in progress. Average quiz score must stay at <b>70% or higher</b>.';
    }
  },

  _courseIcon: function (course) {
    if (window.Utils && Utils.courseIconName) return Utils.courseIconName(course);
    return 'book';
  },

  renderSubmission: function (ev, award) {
    var box = document.getElementById('cert-project-status');
    if (!box) return;
    var sub = ev.submission;
    if (!sub) {
      box.innerHTML = '<div class="card"><div class="section-title"><div class="section-icon" data-icon="clipboard"></div> Your capstone submission</div>' +
        '<p class="text-muted" style="margin:0;">You have not submitted a capstone project yet. Pick a project below, read the brief PDF, complete it and submit from the submission desk.</p></div>';
      this._hydrateIcons(box);
      return;
    }
    var kind = sub.deliverable || 'live';
    var statusMap = {
      approved: { cls: 'cert-pill-ok', text: 'Approved — grade ' + (sub.grade || '-') + ' (' + (sub.score || 0) + '%)' },
      rejected: { cls: 'cert-pill-bad', text: 'Changes requested' },
      pending: { cls: 'cert-pill-wait', text: 'Waiting for review' }
    };
    var st = statusMap[sub.status] || statusMap.pending;
    var html =
      '<div class="card"><div class="section-title"><div class="section-icon" data-icon="clipboard"></div> Your capstone submission</div>' +
      '<div class="cert-sub-head">' +
        '<div><div style="font-weight:800;font-size:16px;">' + this.esc(sub.projectTitle || '') + '</div>' +
        '<div class="text-sm text-muted">' + this.esc(sub.trackName || (sub.track === 'fullstack' ? 'Full-Stack track' : sub.track || '')) + ' · ' + this.esc(this.deliverableShort(kind)) + ' · submitted ' + this.esc(this.fmtDate(sub.submittedAt)) + '</div></div>' +
        '<span class="cert-pill ' + st.cls + '">' + this.esc(st.text) + '</span>' +
      '</div>' +
      '<div class="cert-link-row">' +
        (sub.liveUrl ? '<a class="btn btn-outline btn-sm btn-round" href="' + this.esc(sub.liveUrl) + '" target="_blank" rel="noopener">' + this.ico('external', 14) + ' Open live site</a>' : '') +
        (sub.fileUrl ? '<a class="btn btn-outline btn-sm btn-round" href="' + this.esc(sub.fileUrl) + '" target="_blank" rel="noopener">' + this.ico('file', 14) + ' Open deliverable' + (sub.fileName ? ': ' + this.esc(String(sub.fileName).slice(0, 28)) : '') + '</a>' : '') +
        (sub.repoUrl ? '<a class="btn btn-outline btn-sm btn-round" href="' + this.esc(sub.repoUrl) + '" target="_blank" rel="noopener">' + this.ico('code', 14) + ' Repo link</a>' : '') +
        '<a class="btn btn-ghost btn-sm btn-round" href="cert-submit.html?project=' + encodeURIComponent(sub.projectId || '') + '&track=' + encodeURIComponent(sub.track || 'frontend') + '">' + this.ico('upload', 14) + ' Submit again / update</a>' +
      '</div>';
    if (sub.notes) html += '<div class="text-sm text-muted" style="margin-top:10px;"><b>Your notes:</b> ' + this.esc(sub.notes) + '</div>';
    if (sub.feedback) {
      html += '<div class="note-box" style="margin-top:12px;"><b>Reviewer feedback:</b><br>' + this.esc(sub.feedback).replace(/\n/g, '<br>') + '</div>';
    }
    if (sub.marks && typeof sub.marks === 'object') {
      var rk = (this.cfg() && this.cfg().rubric) || [];
      html += '<div class="cert-marks">';
      rk.forEach(function (r) {
        var got = sub.marks[r.key];
        if (got == null) return;
        html += '<div class="cert-mark"><span>' + this.esc(r.key + '. ' + r.label) + '</span><b>' + got + ' / ' + r.marks + '</b></div>';
      }, this);
      html += '</div>';
    }
    html += '</div>';
    box.innerHTML = html;
    this._hydrateIcons(box);
  },

  renderProjects: function (ev) {
    var box = document.getElementById('cert-projects');
    if (!box) return;
    var self = this;
    var gate = ev.gate || this.gateState(ev);
    var list = this.projectsForTrack(ev.trackId);
    var kinds = {};
    list.forEach(function (p) { kinds[self.deliverableOf(p)] = true; });
    var kindText = Object.keys(kinds).map(function (k) { return self.deliverableShort(k); }).join(' / ');
    var intro = list.length + ' projects for this track. Pick <b>one</b>, complete it, then submit (' + kindText + '). Full details are in the brief PDF.';

    var lockNote = gate.ok
      ? '<div class="note-box" style="border-left:4px solid #22c55e;margin:0 0 14px;">' + self.ico('unlock', 16) +
        ' <b>Project selection is open.</b> Your core courses (' + self.esc(gate.list) + ') are complete.</div>'
      : '<div class="note-box" style="border-left:4px solid #f59e0b;margin:0 0 14px;">' + self.ico('lock', 16) +
        ' <b>Project selection is locked.</b> Finish the core courses of this track first: <b>' + self.esc(gate.list) + '</b>' +
        ' — ' + gate.have + ' of ' + gate.need + ' done (' + gate.pct + '%). Still remaining: <b>' + self.esc(gate.missing.join(', ')) + '</b>.' +
        '<div class="cert-lock-links">' + gate.missing.map(function (c) {
          return '<a class="btn btn-outline btn-sm btn-round" href="lesson.html?course=' + encodeURIComponent(c) + '">' + self.ico('book', 13) + ' Continue ' + self.esc(c) + '</a>';
        }).join('') + '</div></div>';

    if (!box.querySelector('.cert-projects-grid')) {
      box.innerHTML = '<div class="section-title" style="margin-bottom:4px;"><div class="section-icon" data-icon="briefcase"></div> Choose your capstone project</div>' +
        '<div id="cert-projects-lock"></div>' +
        '<p class="text-muted text-sm" id="cert-projects-intro" style="margin:0 0 14px;"></p>' +
        '<div class="cert-projects-grid"></div>';
    }
    var lockEl = document.getElementById('cert-projects-lock');
    if (lockEl) lockEl.innerHTML = lockNote;
    var introEl = document.getElementById('cert-projects-intro');
    if (introEl) introEl.innerHTML = intro;

    var grid = box.querySelector('.cert-projects-grid');
    var selectedId = this.selectedProjectId(ev.trackId);
    var submittedId = ev.submission ? ev.submission.projectId : null;
    var html = '';
    list.forEach(function (p) {
      var isSel = selectedId === p.id || submittedId === p.id;
      var kind = self.deliverableOf(p);
      html +=
        '<div class="card cert-project-card' + (isSel ? ' selected' : '') + (gate.ok ? '' : ' locked') + '">' +
          '<div class="cert-project-head">' +
            '<div class="cert-project-icon">' + self.ico(gate.ok ? p.icon : 'lock', 22) + '</div>' +
            '<div><div class="cert-project-title">' + self.esc(p.n + '. ' + p.title) + '</div>' +
            '<div class="text-sm text-muted">' + self.esc(p.codename) + ' · ' + self.esc(p.level) + ' · ' + self.esc(p.time) + '</div></div>' +
          '</div>' +
          '<div class="cert-project-kind">' + self.ico(kind === 'live' ? 'globe' : 'upload', 13) + ' ' + self.esc(self.deliverableShort(kind)) + '</div>' +
          '<p class="cert-project-blurb">' + self.esc(p.blurb) + '</p>' +
          '<ul class="cert-project-must">' + p.must.slice(0, 6).map(function (m) { return '<li>' + self.esc(m) + '</li>'; }).join('') + '</ul>' +
          '<div class="cert-project-tags">' + (p.skills || []).map(function (s) { return '<span>' + self.esc(s) + '</span>'; }).join('') + '</div>' +
          '<div class="cert-project-actions">' +
            '<button type="button" class="btn ' + (gate.ok ? 'btn-primary' : 'btn-ghost') + ' btn-sm btn-round cert-pick" data-project="' + p.id + '"' +
              (gate.ok ? '' : ' disabled aria-disabled="true" title="' + self.esc(lockTxtAttr(gate)) + '"') + '>' +
              (isSel ? self.ico('check', 14) + ' Selected' : (gate.ok ? 'Select this project' : self.ico('lock', 14) + ' Locked')) + '</button>' +
            '<a class="btn btn-outline btn-sm btn-round" href="' + self.briefUrl() + '" target="_blank" rel="noopener">' + self.ico('download', 14) + ' Brief (PDF)</a>' +
          '</div>' +
        '</div>';
    });
    grid.innerHTML = html;
    var btns = grid.querySelectorAll('.cert-pick');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        if (this.disabled) {
          CertProgram._showGateAlert(ev);
          return;
        }
        self.pickProject(this.getAttribute('data-project'), ev.trackId);
      });
    }
    this._hydrateIcons(box);

    function lockTxtAttr(g) {
      return 'Finish ' + g.list + ' first (' + g.have + '/' + g.need + ' done) before choosing a project.';
    }
  },

  _showGateAlert: function (ev) {
    var gate = ev.gate || this.gateState(ev);
    Utils.alert(
      'You can choose a capstone project only after the core courses of this track are complete.<br><br>' +
      '<b>' + this.esc(gate.missing.join(', ')) + '</b> still to finish (' + gate.have + '/' + gate.need + ' done).<br><br>' +
      'Each course needs <b>all lessons + all lesson quizzes with a 70% average</b>.',
      'Project selection locked', 'warning'
    );
  },

  pickProject: async function (projectId, trackId) {
    var p = this.getProject(projectId);
    if (!p) return;
    // hard gate: no project choice before the core courses are done
    var uid = this.uid();
    if (!uid) { window.location.href = 'login.html'; return; }
    var ev = await this.evaluate(uid, trackId);
    var gate = ev ? (ev.gate || this.gateState(ev)) : { ok: false, missing: [], have: 0, need: 0 };
    if (!gate.ok) {
      Utils.alert(
        'Finish the core courses first before choosing a capstone project.<br><br>' +
        '<b>' + this.esc(gate.missing.join(', ')) + '</b> still to finish (' + gate.have + '/' + gate.need + ' done).<br><br>' +
        'Each course needs all lessons + all lesson quizzes with a 70% average.',
        'Project selection locked', 'warning'
      );
      return;
    }
    var kind = this.deliverableOf(p);
    var ok = await Utils.confirm(
      'Start <b>' + this.esc(p.title) + '</b> as your capstone?<br><br>' +
      this.esc(this.deliverableText(kind)) + '<br><br>' +
      'Read the brief PDF first — it lists everything the reviewer checks.',
      'Select capstone project', { okText: 'Yes, select it' }
    );
    if (!ok) return;
    this.setSelectedProject(trackId, projectId);
    this.toast('Project selected. Read the brief, complete it, then submit your ' + (kind === 'file' ? 'deliverable' : 'project link') + '.', 'success');
    this.renderHub(trackId);
    var sub = document.getElementById('cert-project-status');
    if (sub && sub.scrollIntoView) { try { sub.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }
    // offer to open the submission page
    setTimeout(async function () {
      var go = await Utils.confirm('Open the project submission page now? (You can come back anytime from the Certification page.)',
        'Submission page', { okText: 'Open submission page' });
      if (go) window.location.href = 'cert-submit.html?project=' + encodeURIComponent(projectId) + '&track=' + encodeURIComponent(trackId);
    }, 420);
  },

  renderAward: function (track, ev, award) {
    var box = document.getElementById('cert-award');
    if (!box) return;
    if (!award || award.revoked) {
      box.innerHTML = award && award.revoked
        ? '<div class="card"><div class="section-title"><div class="section-icon" data-icon="award"></div> Professional certificate</div><div class="note-box">This certification was revoked by the administrator. Contact your instructor for details.</div></div>'
        : '<div class="card cert-locked"><div class="section-title"><div class="section-icon" data-icon="lock"></div> Professional certificate — locked</div>' +
          '<p class="text-muted" style="margin:0 0 10px;">Finish the requirements above and your <b>' + this.esc(track.certTitle) + '</b> certificate is issued automatically with a unique verification code.</p>' +
          '<ul class="cert-lock-list">' +
            '<li>' + this.ico('check', 14) + ' Complete all lessons and lesson quizzes (70%+ average) in: ' + this.esc((track.courses || []).join(', ')) + '</li>' +
            '<li>' + this.ico('check', 14) + ' Choose one of the 5 capstone projects, host it live and submit the link</li>' +
            '<li>' + this.ico('check', 14) + ' Pass the admin review with grade C (70%) or above</li>' +
          '</ul></div>';
      this._hydrateIcons(box);
      return;
    }
    box.innerHTML =
      '<div class="card"><div class="section-title"><div class="section-icon" data-icon="award"></div> Your professional certificate</div>' +
      '<div class="cert-award-head">' +
        '<div><div class="cert-award-title">' + this.esc(award.title || track.certTitle) + '</div>' +
        '<div class="text-sm text-muted">Issued ' + this.esc(this.fmtDate(award.issuedAt)) + ' · Code <b>' + this.esc(award.certCode || '') + '</b> · Grade ' + this.esc(award.grade || '') + ' (' + this.esc(award.score || 0) + '%)</div></div>' +
        '<span class="cert-pill cert-pill-ok">' + this.ico('checkCircle', 14) + ' Certified</span>' +
      '</div>' +
      '<div id="cert-viewer" class="cert-viewer"></div>' +
      '<div class="cert-actions-row">' +
        '<button type="button" class="btn btn-primary btn-round" id="cert-dl-pdf">' + this.ico('download', 16) + ' Download PDF</button>' +
        '<button type="button" class="btn btn-outline btn-round" id="cert-dl-png">' + this.ico('download', 16) + ' PNG</button>' +
        '<a class="btn btn-outline btn-round" href="' + this.esc(this.verifyUrl(award.certCode)) + '">' + this.ico('shield', 16) + ' Public verify link</a>' +
        '<button type="button" class="btn btn-ghost btn-round" id="cert-copy-code">' + this.ico('clipboard', 16) + ' Copy code</button>' +
      '</div>' +
      '</div>';
    var self = this;
    this.showProCard(award, 'cert-viewer');
    var pdf = document.getElementById('cert-dl-pdf');
    var png = document.getElementById('cert-dl-png');
    var cp = document.getElementById('cert-copy-code');
    if (pdf) pdf.addEventListener('click', function () { self.downloadPro(award, 'pdf', box); });
    if (png) png.addEventListener('click', function () { self.downloadPro(award, 'png', box); });
    if (cp) cp.addEventListener('click', function () {
      try {
        navigator.clipboard.writeText(award.certCode || '');
        self.toast('Verification code copied', 'success');
      } catch (e) { self.toast('Code: ' + (award.certCode || ''), 'info'); }
    });
    this._hydrateIcons(box);
  },

  // public verify box (works on certificate.html too)
  mountVerifyBox: function () {
    var input = document.getElementById('verify-code-input');
    var btn = document.getElementById('verify-code-btn');
    var out = document.getElementById('verify-code-result');
    if (!input || !btn) return;
    var self = this;
    btn.addEventListener('click', async function () {
      var code = (input.value || '').trim();
      if (!code) { self.toast('Enter a certificate code', 'warning'); return; }
      out.innerHTML = '<div class="text-muted text-sm" style="margin-top:12px;">Checking ' + self.esc(code.toUpperCase()) + '...</div>';
      var res = await self.verify(code);
      if (!res) {
        out.innerHTML = '<div class="note-box" style="margin-top:12px;border-left:4px solid #ef4444;"><b>No certificate found</b> for code ' + self.esc(code.toUpperCase()) + '. Check the spelling or contact the instructor.</div>';
        return;
      }
      var badge = res.revoked
        ? '<span class="cert-pill cert-pill-bad">Revoked</span>'
        : '<span class="cert-pill cert-pill-ok">' + self.ico('checkCircle', 14) + ' Valid</span>';
      out.innerHTML = '<div class="card" style="margin-top:14px;padding:16px;">' +
        '<div class="cert-sub-head"><div><div style="font-weight:800;">' + self.esc(res.userName || 'Student') + '</div>' +
        '<div class="text-sm text-muted">' + self.esc(res.title || '') + ' · ' + self.esc(res.programme || '') + '</div></div>' + badge + '</div>' +
        '<div class="text-sm" style="margin-top:10px;">Issued ' + self.esc(self.fmtDate(res.issuedAt)) + ' · Grade ' + self.esc(res.grade || '-') + ' (' + self.esc(res.score || 0) + '%)' +
        (res.projectTitle ? '<br>Capstone project: <b>' + self.esc(res.projectTitle) + '</b>' : '') +
        (res.projectUrl ? '<br>Live site: <a href="' + self.esc(res.projectUrl) + '" target="_blank" rel="noopener">' + self.esc(res.projectUrl) + '</a>' : '') +
        '</div>' +
        '<div class="text-sm text-muted" style="margin-top:8px;">Courses: ' + self.esc((res.courses || []).join(' · ')) + '</div>' +
        '<div style="margin-top:12px;"><a class="btn btn-outline btn-sm btn-round" href="certificate.html?verify=' + encodeURIComponent(res.certCode) + '">View certificate</a></div>' +
        '</div>';
    });
  },

  // ==================================================================
  // UI — CAPSTONE SUBMISSION PAGE (cert-submit.html)
  // ==================================================================
  mountSubmit: async function () {
    var host = document.getElementById('submit-root');
    if (!host) return;
    var uid = this.uid();
    if (!uid) { window.location.href = 'login.html'; return; }
    var params = new URLSearchParams(window.location.search);
    var trackId = params.get('track') || this.selectedTrackId();
    var projectId = params.get('project') || this.selectedProjectId(trackId);
    var track = this.getTrack(trackId);
    if (!track) { trackId = 'frontend'; track = this.getTrack(trackId); }
    var ev = await this.evaluate(uid, trackId);
    var gate = ev.gate || this.gateState(ev);
    var pool = this.projectsForTrack(trackId);
    var inPool = function (id) {
      for (var i = 0; i < pool.length; i++) { if (pool[i].id === id) return true; }
      return false;
    };
    if (!projectId || !inPool(projectId)) {
      if (ev && ev.submission && inPool(ev.submission.projectId)) projectId = ev.submission.projectId;
      else projectId = null;
    }

    // ---- gate: no submission desk before the core courses are done ----
    if (!gate.ok) {
      this._submitCtx = null;
      host.innerHTML =
        '<div class="card cert-locked" style="padding:22px;">' +
          '<div class="section-title"><div class="section-icon" data-icon="lock"></div> Project submission is locked</div>' +
          '<p class="text-muted" style="margin:0 0 10px;">For the <b>' + this.esc(track.name) + '</b> certificate you must finish the core courses <b>before</b> you can choose a project and submit it.</p>' +
          '<ul class="cert-lock-list">' +
            gate.missing.map(function (c) {
              return '<li>' + CertProgram.ico('lock', 14) + ' <b>' + CertProgram.esc(c) + '</b> — not complete yet (all lessons + quizzes, 70% average)</li>';
            }).join('') +
          '</ul>' +
          '<div class="cert-lock-links">' + gate.missing.map(function (c) {
            return '<a class="btn btn-primary btn-sm btn-round" href="lesson.html?course=' + encodeURIComponent(c) + '">' + CertProgram.ico('book', 14) + ' Continue ' + CertProgram.esc(c) + '</a>';
          }).join('') + '<a class="btn btn-ghost btn-sm btn-round" href="certification.html">Back to certification</a></div>' +
        '</div>';
      this._hydrateIcons(host);
      return;
    }

    var project = this.getProject(projectId);
    if (!project) {
      host.innerHTML = '<div class="card text-center" style="padding:40px;"><h3>Select a project first</h3>' +
        '<p class="text-muted">This page is the submission desk for your capstone project. Choose one of the ' + pool.length + ' projects for this track to continue.</p>' +
        '<a class="btn btn-primary btn-round" href="certification.html">Go to Certification → Choose project</a></div>';
      return;
    }
    this._submitCtx = { uid: uid, trackId: trackId, project: project, track: track, ev: ev };
    this._submitFile = null;
    await this._renderSubmitForm();
  },

  _renderSubmitForm: async function () {
    var ctx = this._submitCtx;
    var host = document.getElementById('submit-root');
    var self = this;
    var ev = ctx.ev || await this.evaluate(ctx.uid, ctx.trackId);
    var sub = (ev && ev.submission && ev.submission.projectId === ctx.project.id) ? ev.submission : null;
    var name = this.userName();
    var email = '';
    try { email = (window.Auth && Auth.currentUser && Auth.currentUser.email) || ''; } catch (e) {}
    var kind = this.deliverableOf(ctx.project);
    var needLive = (kind === 'live' || kind === 'either');
    var needFile = (kind === 'file' || kind === 'either');

    var mustHtml = ctx.project.must.map(function (m) { return '<li>' + self.esc(m) + '</li>'; }).join('');
    var delivHtml = (ctx.project.deliverables || ctx.project.pages || []).map(function (p) { return '<li>' + self.esc(p) + '</li>'; }).join('');
    var toolHtml = (ctx.project.tools || []).map(function (t) { return '<span>' + self.esc(t) + '</span>'; }).join('');

    host.innerHTML =
      '<div class="cert-submit-grid">' +
        '<div class="card cert-submit-brief">' +
          '<div class="cert-eyebrow">' + this.esc(ctx.track.name) + ' · Project ' + ctx.project.n + '</div>' +
          '<h2 style="margin:6px 0;">' + this.esc(ctx.project.title) + '</h2>' +
          '<div class="cert-project-tags">' + (ctx.project.skills || []).map(function (s) { return '<span>' + self.esc(s) + '</span>'; }).join('') + '</div>' +
          '<p class="text-muted text-sm">' + this.esc(ctx.project.blurb) + '</p>' +
          '<div class="cert-must-title">' + this.ico('check', 14) + ' What the reviewer checks</div>' +
          '<ul class="cert-project-must">' + mustHtml + '</ul>' +
          '<div class="cert-must-title">' + this.ico('upload', 14) + ' What you hand in</div>' +
          '<ul class="cert-project-must">' + delivHtml + '</ul>' +
          (toolHtml ? '<div class="cert-must-title">' + this.ico('grid', 14) + ' Tools allowed</div><div class="cert-project-tags">' + toolHtml + '</div>' : '') +
          '<a class="btn btn-outline btn-sm btn-round" style="margin-top:10px;" href="' + this.briefUrl() + '" target="_blank" rel="noopener">' + this.ico('download', 14) + ' Full brief PDF</a>' +
        '</div>' +

        '<div class="card cert-submit-formcard">' +
          '<div class="section-title"><div class="section-icon" data-icon="upload"></div> Submit your capstone</div>' +
          '<div class="cert-kind-banner">' + this.ico(kind === 'live' ? 'globe' : 'upload', 15) + ' <b>' + this.esc(this.deliverableShort(kind)) + '</b> — ' + this.esc(this.deliverableText(kind)) + '</div>' +
          '<p class="text-muted text-sm">This is the <b>certification submission desk</b> — separate from your course assignments.</p>' +
          (sub ? '<div class="note-box" style="border-left:4px solid ' + (sub.status === 'approved' ? '#22c55e' : sub.status === 'rejected' ? '#ef4444' : '#f59e0b') + ';">' +
            '<b>Current submission:</b> ' + this.esc(sub.status === 'approved' ? ('approved — ' + (sub.score || 0) + '% grade ' + (sub.grade || '')) : sub.status === 'rejected' ? 'changes requested' : 'waiting for review') +
            '. Submitting again updates your submission.' +
            (sub.feedback ? '<br><b>Feedback:</b> ' + this.esc(sub.feedback) : '') + '</div>' : '') +

          '<div class="form-group" style="margin-top:10px;"><label>Full name (as it will appear on the certificate)</label>' +
            '<input class="form-control" id="cs-name" value="' + this.esc(name) + '" required></div>' +
          '<div class="form-group"><label>Email</label><input class="form-control" id="cs-email" value="' + this.esc(email) + '"></div>' +

          (needLive ?
          '<div class="form-group"><label>Live project URL ' + (kind === 'live' ? '<span style="color:#ef4444;">*</span>' : '<span class="text-muted">(optional if you upload a file)</span>') + '</label>' +
            '<input class="form-control" id="cs-live" placeholder="https://my-project.vercel.app" value="' + this.esc(sub ? (sub.liveUrl || '') : '') + '">' +
            '<div class="text-sm text-muted" style="margin-top:4px;">Must start with https:// and open for anyone without a login.</div></div>'
          : '') +

          (needFile ?
          '<div class="form-group"><label>Deliverable file ' + (kind === 'file' ? '<span style="color:#ef4444;">*</span>' : '<span class="text-muted">(optional if you give a live link)</span>') + '</label>' +
            '<div class="file-upload-area" id="cs-file-area">' +
              '<span data-icon="upload"></span> Click or drag your file here (PDF, ZIP, IPYNB, DOCX, XLSX, PPTX, PNG — max 10MB)' +
              '<input type="file" id="cs-file-input" hidden accept=".pdf,.zip,.ipynb,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.png,.jpg,.jpeg,.mp4">' +
            '</div>' +
            '<div id="cs-file-preview" class="text-sm" style="margin-top:8px;">' + (sub && sub.fileUrl ? 'Current file: <a href="' + this.esc(sub.fileUrl) + '" target="_blank" rel="noopener">' + this.esc(sub.fileName || 'uploaded deliverable') + '</a>' : '') + '</div>' +
          '</div>'
          : '') +

          '<div class="form-group"><label>GitHub / portfolio link (optional, recommended)</label>' +
            '<input class="form-control" id="cs-repo" placeholder="https://github.com/username/project" value="' + this.esc(sub ? (sub.repoUrl || '') : '') + '"></div>' +
          '<div class="form-group"><label>Notes for the reviewer (optional)</label>' +
            '<textarea class="form-control" id="cs-notes" rows="3" placeholder="Anything the reviewer should know — highlight the strongest part, or explain a limitation.">' + this.esc(sub ? (sub.notes || '') : '') + '</textarea></div>' +

          '<div class="cert-check-title">Confirm before submitting</div>' +
          (needLive ? '<label class="cert-check"><input type="checkbox" id="cs-c1"> <span>Any live link works publicly on a phone, with no login and no broken pages.</span></label>' : '') +
          (needLive ? '<label class="cert-check"><input type="checkbox" id="cs-c2"> <span>I tested it after the final deploy (every page, image, button and form).</span></label>' : '') +
          '<label class="cert-check"><input type="checkbox" id="cs-c3"> <span>This is <b>my own work</b> and I can explain every part of it.</span></label>' +
          '<label class="cert-check"><input type="checkbox" id="cs-c4"> <span>My deliverable is complete against the brief — I checked every requirement.</span></label>' +

          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">' +
            (needLive ? '<button type="button" class="btn btn-outline btn-round" id="cs-preview">' + this.ico('eye', 16) + ' Preview my link</button>' : '') +
            '<button type="button" class="btn btn-primary btn-round" id="cs-submit">' + this.ico('upload', 16) + ' Submit for review</button>' +
          '</div>' +
          '<div id="cs-preview-box" style="margin-top:14px;"></div>' +
          '<div class="text-sm text-muted" style="margin-top:10px;">The reviewer grades 6 areas (100 marks). You need <b>70%</b>. If you score lower you get written feedback and can resubmit — unlimited attempts.</div>' +
        '</div>' +
      '</div>' +
      '<div class="card" style="margin-top:18px;">' +
        '<div class="section-title"><div class="section-icon" data-icon="book"></div> ' + (needLive ? 'How to host your project (quick version)' : 'How to package your deliverable') + '</div>' +
        (needLive
          ? '<div class="cert-deploy-grid">' +
              '<div><b>Vercel</b><div class="text-sm text-muted">vercel.com → Add New → Project → drag your folder / upload the ZIP → copy the .vercel.app link.</div></div>' +
              '<div><b>Netlify Drop</b><div class="text-sm text-muted">app.netlify.com/drop → drag the folder in → instant .netlify.app link.</div></div>' +
              '<div><b>GitHub Pages</b><div class="text-sm text-muted">Push your repo → Settings → Pages → Deploy from branch: main / root → yourusername.github.io/repo.</div></div>' +
            '</div>' +
            '<div class="text-sm text-muted" style="margin-top:8px;">Keep <b>index.html</b> at the top level of the folder before hosting.</div>'
          : '<div class="cert-deploy-grid">' +
              '<div><b>One file, one submission</b><div class="text-sm text-muted">Zip everything into a single folder if you have several files: report + data + code + screenshots.</div></div>' +
              '<div><b>Name it clearly</b><div class="text-sm text-muted">e.g. <i>YourName_Capstone_Report.pdf</i> — the reviewer should know instantly whose work it is.</div></div>' +
              '<div><b>PDF first</b><div class="text-sm text-muted">If your tool produces a folder of outputs, put the report first and everything else inside the ZIP.</div></div>' +
            '</div>' +
            '<div class="text-sm text-muted" style="margin-top:8px;">Uploading a ZIP or PDF is fine — a Google Drive link is not (it usually needs a login).</div>') +
      '</div>';

    this._hydrateIcons(host);

    var prev = document.getElementById('cs-preview');
    if (prev) prev.addEventListener('click', function () { self._previewLive(); });
    var send = document.getElementById('cs-submit');
    if (send) send.addEventListener('click', function () { self.submitCapstone(); });
    var live = document.getElementById('cs-live');
    if (live) live.addEventListener('blur', function () {
      var v = (live.value || '').trim();
      if (v && !/^https?:\/\//i.test(v)) live.value = 'https://' + v;
    });
    this._bindFileUpload();
  },

  _bindFileUpload: function () {
    var self = this;
    var area = document.getElementById('cs-file-area');
    var input = document.getElementById('cs-file-input');
    if (!area || !input) return;
    area.addEventListener('click', function () { input.click(); });
    area.addEventListener('dragover', function (e) { e.preventDefault(); area.classList.add('dragging'); });
    area.addEventListener('dragleave', function () { area.classList.remove('dragging'); });
    area.addEventListener('drop', function (e) {
      e.preventDefault(); area.classList.remove('dragging');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) self._setSubmitFile(e.dataTransfer.files[0]);
    });
    input.addEventListener('change', function () { if (input.files.length) self._setSubmitFile(input.files[0]); });
  },

  _setSubmitFile: function (file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      this.toast('File must be under 10MB. Zip or compress it first.', 'error');
      return;
    }
    this._submitFile = file;
    var prev = document.getElementById('cs-file-preview');
    if (prev) {
      prev.innerHTML = '<span class="cert-file-chip">' + this.ico('file', 14) + ' ' + this.esc(file.name) + ' · ' + Math.round(file.size / 1024) + ' KB</span>';
      this._hydrateIcons(prev);
    }
  },

  uploadDeliverable: async function (file) {
    if (!file) return null;
    try {
      var cloudName = (typeof CLOUDINARY_CLOUD_NAME !== 'undefined') ? CLOUDINARY_CLOUD_NAME : '';
      var preset = (typeof CLOUDINARY_UPLOAD_PRESET !== 'undefined') ? CLOUDINARY_UPLOAD_PRESET : '';
      if (!cloudName || !preset) throw new Error('Upload is not configured');
      var fd = new FormData();
      fd.append('file', file);
      fd.append('upload_preset', preset);
      fd.append('folder', 'smart-learning/certification');
      var res = await fetch('https://api.cloudinary.com/v1_1/' + cloudName + '/auto/upload', { method: 'POST', body: fd });
      var data = await res.json();
      if (!data || !data.secure_url) throw new Error((data && data.error && data.error.message) || 'Upload failed');
      return data.secure_url;
    } catch (e) {
      console.error('deliverable upload', e);
      return null;
    }
  },

  _previewLive: function () {
    var live = document.getElementById('cs-live');
    var box = document.getElementById('cs-preview-box');
    var url = (live && live.value || '').trim();
    if (!url) { this.toast('Enter your live URL first', 'warning'); return; }
    if (!/^https?:\/\//i.test(url)) { url = 'https://' + url; if (live) live.value = url; }
    box.innerHTML = '<div class="cert-preview-frame"><iframe src="' + this.esc(url) + '" loading="lazy" referrerpolicy="no-referrer"></iframe></div>' +
      '<div class="text-sm text-muted" style="margin-top:6px;">If the frame is blank, the site may block embedding — open it directly: ' +
      '<a href="' + this.esc(url) + '" target="_blank" rel="noopener">' + this.esc(url) + '</a></div>';
  },

  submitCapstone: async function () {
    var ctx = this._submitCtx;
    if (!ctx) return;
    var kind = this.deliverableOf(ctx.project);
    var needLive = (kind === 'live' || kind === 'either');
    var needFile = (kind === 'file' || kind === 'either');
    var liveEl = document.getElementById('cs-live');
    var live = (liveEl && liveEl.value || '').trim();
    var repo = ((document.getElementById('cs-repo') || {}).value || '').trim();
    var notes = ((document.getElementById('cs-notes') || {}).value || '').trim();
    var name = ((document.getElementById('cs-name') || {}).value || this.userName()).trim();
    var email = ((document.getElementById('cs-email') || {}).value || '').trim();
    var file = this._submitFile;
    if (live && !/^https?:\/\//i.test(live)) live = 'https://' + live;
    if (repo && !/^https?:\/\//i.test(repo)) repo = 'https://' + repo;

    // ---- validation per deliverable type ----
    if (needLive && live && /localhost|127\.0\.0\.1|file:\/\//i.test(live)) {
      Utils.alert('That is a local link. Your project must be <b>hosted online</b> (Vercel, Netlify or GitHub Pages) before you submit.', 'Not yet hosted', 'warning');
      return;
    }
    if (kind === 'live') {
      if (!live || !/^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(live)) {
        Utils.alert('This project must be a <b>hosted website</b>. Enter the live URL (e.g. <b>https://my-project.vercel.app</b>).', 'Live link required', 'warning');
        return;
      }
    } else if (kind === 'either') {
      var hasLive = live && /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(live);
      var hasFile = !!file || !!(ctx.ev && ctx.ev.submission && ctx.ev.submission.fileUrl);
      if (!hasLive && !hasFile) {
        Utils.alert('Submit <b>either</b> a live link <b>or</b> a deliverable file — at least one is required.', 'Nothing to submit', 'warning');
        return;
      }
    } else if (kind === 'file') {
      var hasFile2 = !!file || !!(ctx.ev && ctx.ev.submission && ctx.ev.submission.fileUrl);
      if (!hasFile2) {
        Utils.alert('This project is handed in as a <b>file</b> (report, notebook, ZIP or document). Upload your deliverable to submit.', 'File required', 'warning');
        return;
      }
    }
    if (live && !/^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(live)) {
      Utils.alert('That live link does not look like a full URL. It should look like <b>https://my-project.vercel.app</b>.', 'Check your link', 'warning');
      return;
    }

    var checkIds = ['cs-c1', 'cs-c2', 'cs-c3', 'cs-c4'];
    for (var i = 0; i < checkIds.length; i++) {
      var el = document.getElementById(checkIds[i]);
      if (!el) continue; // hidden for this deliverable type
      if (!el.checked) {
        Utils.alert('Please tick every confirmation before submitting — this keeps the certificate credible.', 'Confirm the checklist', 'warning');
        return;
      }
    }

    try {
      Utils.showLoading(file ? 'Uploading your deliverable...' : 'Submitting your project...');
      var fileUrl = null, fileName = null;
      if (file) {
        fileUrl = await this.uploadDeliverable(file);
        if (!fileUrl) {
          Utils.hideLoading();
          Utils.alert('Your file could not be uploaded. Check your internet connection and try again (max 10MB). If it keeps failing, paste a live link instead.', 'Upload failed', 'danger');
          return;
        }
        fileName = file.name;
      }
      Utils.showLoading('Submitting your project...');
      var payload = {
        kind: 'capstone',
        deliverable: kind,
        userId: ctx.uid,
        userName: name,
        userEmail: email,
        track: ctx.trackId,
        trackName: ctx.track.name,
        projectId: ctx.project.id,
        projectTitle: ctx.project.title,
        projectCodename: ctx.project.codename || '',
        liveUrl: live || null,
        repoUrl: repo || null,
        fileUrl: fileUrl || (ctx.ev && ctx.ev.submission ? (ctx.ev.submission.fileUrl || null) : null),
        fileName: fileName || (ctx.ev && ctx.ev.submission ? (ctx.ev.submission.fileName || null) : null),
        notes: notes,
        status: 'pending',
        score: null,
        grade: null,
        feedback: '',
        marks: null,
        submittedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      var docId = ctx.uid + '_' + ctx.trackId + '_' + ctx.project.id;
      await db.collection(this.COL.SUBMISSIONS).doc(docId).set(payload, { merge: true });

      try {
        var admins = await db.collection('users').where('role', '==', 'admin').get();
        var batch = db.batch();
        admins.forEach(function (d) {
          var nref = db.collection('notifications').doc();
          batch.set(nref, {
            userId: d.id, type: 'certification_submission',
            title: 'New capstone submission',
            message: name + ' submitted the ' + ctx.project.title + ' (' + ctx.track.short + ' track, ' + (kind === 'live' ? 'live link' : kind === 'file' ? 'file' : 'link/file') + ') for certification review.',
            status: 'unread',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        });
        var aref = db.collection('admin_notifications').doc();
        batch.set(aref, {
          type: 'certification_submission', userId: ctx.uid, userName: name,
          projectTitle: ctx.project.title, track: ctx.trackId, liveUrl: live || '', fileUrl: payload.fileUrl || '',
          submissionId: docId, status: 'unread',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        await batch.commit();
      } catch (ne) { console.error('notify admins', ne); }

      Utils.hideLoading();
      this._submitFile = null;
      Utils.alert('Capstone submitted! Your reviewer will grade it and you will get a notification. ' +
        'You need 70% or above on the project. Keep your course quizzes at 70%+ meanwhile.',
        'Submission received', 'success');
      this._hubCache = null;
      this._submitCtx.ev = await this.evaluate(ctx.uid, ctx.trackId);
      await this._renderSubmitForm();
    } catch (e) {
      Utils.hideLoading();
      Utils.alert('Could not submit: ' + this.esc(e.message || e), 'Error', 'danger');
    }
  },

  // ==================================================================
  // SKILLS CHECK (cert-exam.html) — optional timed test from lesson questions
  // ==================================================================
  mountExam: async function () {
    var host = document.getElementById('exam-root');
    if (!host) return;
    var uid = this.uid();
    if (!uid) { window.location.href = 'login.html'; return; }
    this._examCtx = { uid: uid };
    this.renderExamHome();
  },

  renderExamHome: async function () {
    var host = document.getElementById('exam-root');
    var self = this;
    var uid = this._examCtx.uid;
    var trackId = this.selectedTrackId();
    var track = this.getTrack(trackId);
    var exams = await this.loadExams(uid);
    var best = {};
    exams.forEach(function (ex) {
      var c = ex.course || 'Mixed';
      if (!best[c] || (ex.percentage || 0) > (best[c].percentage || 0)) best[c] = ex;
    });

    var rows = (track.courses || []).map(function (c) {
      var b = best[c];
      return '<div class="cert-step' + (b && (b.percentage || 0) >= 70 ? ' done' : '') + '">' +
        '<div class="cert-step-icon">' + self.ico(Utils.courseIconName ? Utils.courseIconName(c) : 'book', 20) + '</div>' +
        '<div class="cert-step-body"><div class="cert-step-title">' + self.esc(c) + '</div>' +
        '<div class="cert-step-detail">' + (b ? 'Best score: ' + (b.percentage || 0) + '% (' + self.esc(b.grade || '-') + ')' : 'Not attempted yet') + '</div></div>' +
        '<div class="cert-step-action"><button type="button" class="btn btn-primary btn-sm btn-round exam-start" data-course="' + self.esc(c) + '">' + (b ? 'Retake' : 'Start') + '</button></div>' +
        '</div>';
    }).join('');

    host.innerHTML =
      '<div class="card">' +
        '<div class="cert-eyebrow">' + this.esc(track.name) + '</div>' +
        '<h2 style="margin:6px 0 4px;">Certification skills check <span class="cert-chip-optional">optional</span></h2>' +
        '<p class="text-muted" style="margin:0 0 14px;">15 questions · 20 minutes · pass mark 70%. Questions are drawn from your course lessons, so this is real revision. Your best score is printed on the certificate as extra credibility — it is <b>not</b> required to earn the certificate (your lesson quizzes already count).</p>' +
        rows +
      '</div>';

    this._hydrateIcons(host);
    var btns = host.querySelectorAll('.exam-start');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { self.startExam(this.getAttribute('data-course')); });
    }
  },

  buildExamQuestions: function (course, count) {
    count = count || 15;
    var days = [];
    try {
      if (window.COURSES_DATA && COURSES_DATA[course] && COURSES_DATA[course].days) days = COURSES_DATA[course].days.slice();
    } catch (e) {}
    var pool = [];
    days.forEach(function (d, idx) {
      var qs = d.quiz;
      if (!qs || !qs.length) return;
      if (!Array.isArray(qs)) return;
      qs.forEach(function (q) {
        if (!q || !q.q || !q.opts || !q.opts.length) return;
        pool.push({
          q: q.q,
          opts: q.opts.slice(),
          c: q.c,
          day: d.day || (idx + 1),
          topic: d.topic || ''
        });
      });
    });
    if (!pool.length) return [];
    pool = Utils.shuffleArray(pool);
    var picked = [], usedDays = {}, i;
    // spread the questions across lesson days first, then top up
    for (i = 0; i < pool.length && picked.length < count; i++) {
      if (usedDays[pool[i].day] && picked.length < Math.floor(count / 2)) continue;
      usedDays[pool[i].day] = true;
      picked.push(pool[i]);
    }
    for (i = 0; i < pool.length && picked.length < count; i++) {
      if (picked.indexOf(pool[i]) === -1) picked.push(pool[i]);
    }
    return picked.slice(0, count);
  },

  startExam: async function (course) {
    var self = this;
    var ok = await Utils.confirm('Start the <b>' + this.esc(course) + '</b> skills check?<br><br>15 questions · 20 minutes · 70% to pass. Do not refresh the page during the test.', 'Ready?', { okText: 'Start test' });
    if (!ok) return;
    var qs = this.buildExamQuestions(course, 15);
    if (!qs.length) {
      Utils.alert('No questions available for this course yet. Complete some lessons first — the skills check is built from your lesson questions.', 'Not available', 'warning');
      return;
    }
    this._exam = { course: course, questions: qs, answers: {}, index: 0, endsAt: Date.now() + 20 * 60 * 1000, timer: null };
    this.renderExamQuestion();
  },

  renderExamQuestion: function () {
    var host = document.getElementById('exam-root');
    var ex = this._exam;
    if (!ex || !host) return;
    var q = ex.questions[ex.index];
    var self = this;
    var opts = (q.opts || []).map(function (o, i) {
      var chosen = ex.answers[ex.index] === i;
      return '<button type="button" class="exam-opt' + (chosen ? ' chosen' : '') + '" data-i="' + i + '">' +
        '<span class="exam-opt-key">' + String.fromCharCode(65 + i) + '</span><span>' + self.esc(o) + '</span></button>';
    }).join('');
    host.innerHTML =
      '<div class="card">' +
        '<div class="cert-sub-head">' +
          '<div><div class="cert-eyebrow">' + this.esc(ex.course) + ' skills check</div>' +
          '<div class="text-sm text-muted">Question ' + (ex.index + 1) + ' of ' + ex.questions.length + ' · Day ' + this.esc(q.day) + '</div></div>' +
          '<div class="exam-timer" id="exam-timer">20:00</div>' +
        '</div>' +
        '<div class="exam-q">' + this.esc(q.q) + '</div>' +
        '<div class="exam-opts">' + opts + '</div>' +
        '<div class="exam-nav">' +
          '<button type="button" class="btn btn-outline btn-round" id="exam-prev"' + (ex.index === 0 ? ' disabled' : '') + '>Previous</button>' +
          (ex.index < ex.questions.length - 1
            ? '<button type="button" class="btn btn-primary btn-round" id="exam-next">Next</button>'
            : '<button type="button" class="btn btn-success btn-round" id="exam-finish">Submit test</button>') +
          '<button type="button" class="btn btn-ghost btn-round" id="exam-quit">Quit</button>' +
        '</div>' +
      '</div>';
    var ob = host.querySelectorAll('.exam-opt');
    for (var i = 0; i < ob.length; i++) {
      ob[i].addEventListener('click', function () {
        self._exam.answers[self._exam.index] = Number(this.getAttribute('data-i'));
        self.renderExamQuestion();
      });
    }
    var prev = document.getElementById('exam-prev');
    var next = document.getElementById('exam-next');
    var fin = document.getElementById('exam-finish');
    var quit = document.getElementById('exam-quit');
    if (prev) prev.addEventListener('click', function () { if (self._exam.index > 0) { self._exam.index--; self.renderExamQuestion(); } });
    if (next) next.addEventListener('click', function () {
      if (self._exam.index < self._exam.questions.length - 1) { self._exam.index++; self.renderExamQuestion(); }
    });
    if (fin) fin.addEventListener('click', function () { self.finishExam(); });
    if (quit) quit.addEventListener('click', async function () {
      var q2 = await Utils.confirm('Quit the skills check? Your answers will not be saved.', 'Quit test', { okText: 'Quit' });
      if (q2) { if (self._exam && self._exam.timer) clearInterval(self._exam.timer); self._exam = null; self.renderExamHome(); }
    });
    if (!ex.timer) {
      ex.timer = setInterval(function () {
        var left = Math.max(0, Math.round((self._exam.endsAt - Date.now()) / 1000));
        var el = document.getElementById('exam-timer');
        if (el) el.textContent = Utils.formatTime(left);
        if (left <= 0) { clearInterval(self._exam.timer); self.finishExam(true); }
      }, 1000);
    }
  },

  finishExam: async function (auto) {
    var ex = this._exam;
    if (!ex) return;
    if (ex.timer) clearInterval(ex.timer);
    var answered = Object.keys(ex.answers).length;
    if (!auto && answered < ex.questions.length) {
      var ok = await Utils.confirm(answered + ' of ' + ex.questions.length + ' answered. Submit anyway?', 'Finish test', { okText: 'Submit' });
      if (!ok) return;
    }
    var score = 0;
    ex.questions.forEach(function (q, i) {
      var given = ex.answers[i];
      if (given == null) return;
      if (String(given) === String(q.c)) score++;
    });
    var total = ex.questions.length;
    var pct = Math.round((score / total) * 100);
    var g = Utils.getGrade(pct);
    try {
      await db.collection(this.COL.EXAMS).add({
        kind: 'skills_check',
        userId: this._examCtx.uid,
        userName: this.userName(),
        track: this.selectedTrackId(),
        course: ex.course,
        score: score,
        total: total,
        percentage: pct,
        grade: g.grade,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (e) { console.error('exam save', e); }
    var self = this;
    var host = document.getElementById('exam-root');
    host.innerHTML =
      '<div class="card text-center" style="padding:34px;">' +
        '<div class="cert-eyebrow">' + this.esc(ex.course) + ' skills check</div>' +
        '<div class="exam-score">' + pct + '%</div>' +
        '<div class="text-muted">' + score + ' of ' + total + ' correct · grade ' + this.esc(g.grade) + ' — ' + this.esc(g.label || '') + '</div>' +
        '<p style="max-width:600px;margin:14px auto 0;color:var(--text-muted);">' + (pct >= 70
          ? 'Passed. This result is added to your certification record and printed on your certificate.'
          : 'Below the 70% pass mark — revise the lesson days behind these questions and retake it. Your certificate does not depend on this test.') + '</p>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px;">' +
          '<button type="button" class="btn btn-primary btn-round" id="exam-again">Take it again</button>' +
          '<a class="btn btn-outline btn-round" href="certification.html">Back to certification</a>' +
        '</div>' +
      '</div>';
    var again = document.getElementById('exam-again');
    if (again) again.addEventListener('click', function () { self._exam = null; self.renderExamHome(); });
    this._exam = null;
  }
};

if (typeof window !== 'undefined') window.CertProgram = CertProgram;
