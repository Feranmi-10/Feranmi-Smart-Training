// ============================================
// ADMIN — WEB DESIGN & DEVELOPMENT CERTIFICATION
// Review capstone submissions, grade with the A–F rubric,
// issue / revoke professional certificates
// ============================================

var AdminCert = {
  filter: 'pending',
  _cache: { subs: [], awards: [], exams: [] },
  _modalEl: null,

  esc: function (s) {
    if (window.Utils && Utils.escapeHtml) return Utils.escapeHtml(s);
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  },
  ico: function (n, s) { return (window.Utils && Utils.icon) ? Utils.icon(n, s || 18) : ''; },
  kindLabel: function (kind) {
    if (kind === 'file') return 'File submission';
    if (kind === 'either') return 'Live link or file';
    return 'Live website';
  },
  gradeOf: function (pct) {
    if (pct >= 90) return 'A';
    if (pct >= 80) return 'B';
    if (pct >= 70) return 'C';
    if (pct >= 60) return 'D';
    return 'F';
  },
  fmtDate: function (ts) {
    try {
      if (ts && ts.seconds) return new Date(ts.seconds * 1000).toLocaleString();
      if (ts instanceof Date) return ts.toLocaleString();
    } catch (e) {}
    return '—';
  },

  // --------------------------------------------
  // MAIN SECTION
  // --------------------------------------------
  render: async function (c) {
    c.innerHTML =
      '<div class="admin-topbar"><h1><span data-icon="award"></span> Certification</h1>' +
      '<div class="text-sm text-muted">Web Design &amp; Development Certification — capstone reviews and certificates</div></div>' +
      '<div id="admin-cert-body"><div class="card text-center" style="padding:40px;"><div class="spinner" style="margin:0 auto 12px;"></div><p class="text-muted">Loading certification data...</p></div></div>';
    if (window.Admin && Admin._hydrateAdminIcons) Admin._hydrateAdminIcons(c);
    await this.reload(c);
  },

  reload: async function (c) {
    c = c || document.getElementById('admin-cert-body');
    var body = document.getElementById('admin-cert-body');
    if (!body) return;
    try {
      var res = await Promise.all([
        db.collection(CertProgram.COL.SUBMISSIONS).get().catch(function () { return { forEach: function () {} }; }),
        db.collection(CertProgram.COL.AWARDS).get().catch(function () { return { forEach: function () {} }; }),
        db.collection(CertProgram.COL.EXAMS).get().catch(function () { return { forEach: function () {} }; })
      ]);
      var subs = [], awards = [], exams = [];
      res[0].forEach(function (d) { var v = d.data() || {}; v.id = d.id; subs.push(v); });
      res[1].forEach(function (d) { var v = d.data() || {}; v.id = d.id; awards.push(v); });
      res[2].forEach(function (d) { var v = d.data() || {}; v.id = d.id; exams.push(v); });
      subs.sort(function (a, b) { return ((b.submittedAt && b.submittedAt.seconds) || 0) - ((a.submittedAt && a.submittedAt.seconds) || 0); });
      awards.sort(function (a, b) { return ((b.issuedAt && b.issuedAt.seconds) || 0) - ((a.issuedAt && a.issuedAt.seconds) || 0); });
      exams.sort(function (a, b) { return ((b.createdAt && b.createdAt.seconds) || 0) - ((a.createdAt && a.createdAt.seconds) || 0); });
      this._cache = { subs: subs, awards: awards, exams: exams };
      var badge = document.getElementById('cert-pending-count');
      var pending = subs.filter(function (s) { return s.status === 'pending' || !s.status; }).length;
      if (badge) {
        if (pending > 0) { badge.textContent = pending; badge.style.display = ''; }
        else { badge.style.display = 'none'; }
      }
      this.renderBody();
    } catch (e) {
      body.innerHTML = '<div class="card" style="padding:20px;">Error: ' + this.esc(e.message || e) + '</div>';
    }
  },

  renderBody: function () {
    var body = document.getElementById('admin-cert-body');
    if (!body) return;
    var d = this._cache;
    var pending = d.subs.filter(function (s) { return s.status === 'pending' || !s.status; });
    var approved = d.subs.filter(function (s) { return s.status === 'approved'; });
    var rejected = d.subs.filter(function (s) { return s.status === 'rejected'; });
    var activeAwards = d.awards.filter(function (a) { return !a.revoked; });

    var tabs = [
      { id: 'pending', label: 'Pending review', count: pending.length },
      { id: 'all', label: 'All submissions', count: d.subs.length },
      { id: 'awards', label: 'Issued certificates', count: activeAwards.length },
      { id: 'exams', label: 'Skills checks', count: d.exams.length }
    ];
    var tabHtml = '<div class="admin-cert-tabs">';
    var self = this;
    tabs.forEach(function (t) {
      tabHtml += '<button type="button" class="admin-cert-tab' + (self.filter === t.id ? ' active' : '') + '" data-f="' + t.id + '">' +
        self.esc(t.label) + '<span class="admin-cert-tab-count">' + t.count + '</span></button>';
    });
    tabHtml += '</div>';

    var stats =
      '<div class="admin-cert-stats">' +
        '<div class="admin-cert-stat"><div class="v">' + pending.length + '</div><div class="l">Awaiting review</div></div>' +
        '<div class="admin-cert-stat"><div class="v">' + approved.length + '</div><div class="l">Approved projects</div></div>' +
        '<div class="admin-cert-stat"><div class="v">' + rejected.length + '</div><div class="l">Changes requested</div></div>' +
        '<div class="admin-cert-stat"><div class="v">' + activeAwards.length + '</div><div class="l">Certificates issued</div></div>' +
      '</div>';

    var content = '';
    if (this.filter === 'pending') content = this.subsTable(pending, 'No submissions waiting for review. 🎉');
    else if (this.filter === 'all') content = this.subsTable(d.subs, 'No capstone submissions yet.');
    else if (this.filter === 'awards') content = this.awardsTable(d.awards);
    else content = this.examsTable(d.exams);

    body.innerHTML =
      stats + tabHtml +
      '<div class="card" style="padding:18px;">' + content + '</div>' +
      '<div class="card" style="padding:16px;margin-top:14px;">' +
        '<div class="text-sm text-muted">' + this.ico('info', 14) + ' Grading rubric: A. Structure 15 · B. Styling &amp; responsiveness 25 · C. JavaScript 25 · D. Code quality 10 · E. Deployment 15 · F. Content &amp; polish 10 = <b>100</b>. Pass mark <b>70</b>. ' +
        'The certificate is issued automatically once the capstone is approved <b>and</b> every required course (lessons + quizzes, 70% average) is complete.</div>' +
      '</div>';

    var btns = body.querySelectorAll('.admin-cert-tab');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        AdminCert.filter = this.getAttribute('data-f');
        AdminCert.renderBody();
      });
    }
    var reviews = body.querySelectorAll('.cert-review-btn');
    for (var j = 0; j < reviews.length; j++) {
      reviews[j].addEventListener('click', function () { AdminCert.openReview(this.getAttribute('data-id')); });
    }
    var views = body.querySelectorAll('.cert-view-btn');
    for (var k = 0; k < views.length; k++) {
      views[k].addEventListener('click', function () { AdminCert.viewAward(this.getAttribute('data-id')); });
    }
    var revokes = body.querySelectorAll('.cert-revoke-btn');
    for (var m = 0; m < revokes.length; m++) {
      revokes[m].addEventListener('click', function () { AdminCert.revokeAward(this.getAttribute('data-id')); });
    }
    if (window.Admin && Admin._hydrateAdminIcons) Admin._hydrateAdminIcons(body);
  },

  subsTable: function (list, emptyMsg) {
    if (!list.length) return '<p class="text-center text-muted" style="padding:26px;">' + this.esc(emptyMsg) + '</p>';
    var self = this;
    var rows = list.map(function (s) {
      var statusPill = s.status === 'approved' ? '<span class="cert-pill cert-pill-ok">Approved ' + (s.score || 0) + '%</span>'
        : s.status === 'rejected' ? '<span class="cert-pill cert-pill-bad">Changes requested</span>'
        : '<span class="cert-pill cert-pill-wait">Pending</span>';
      return '<tr>' +
        '<td><div style="font-weight:700;">' + self.esc(s.userName || 'Student') + '</div>' +
          '<div class="text-sm text-muted">' + self.esc(s.userEmail || '') + '</div></td>' +
        '<td><div style="font-weight:700;">' + self.esc(s.projectTitle || '') + '</div>' +
          '<div class="text-sm text-muted">' + self.esc((CertProgram.getTrack(s.track || 'frontend') || {}).name || s.trackName || '') + '</div></td>' +
        '<td>' +
          (s.liveUrl ? '<a href="' + self.esc(s.liveUrl) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm btn-round">' + self.ico('external', 13) + ' Live site</a>' : '') +
          (s.fileUrl ? '<div style="margin-top:6px;"><a href="' + self.esc(s.fileUrl) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm btn-round">' + self.ico('file', 13) + ' Deliverable file</a></div>' : '') +
          (s.repoUrl ? '<div style="margin-top:6px;"><a href="' + self.esc(s.repoUrl) + '" target="_blank" rel="noopener" class="text-sm">Repo link</a></div>' : '') +
          '<div class="text-sm text-muted" style="margin-top:4px;">' + self.esc(self.kindLabel(s.deliverable)) + '</div>' +
        '</td>' +
        '<td class="text-sm text-muted">' + self.esc(self.fmtDate(s.submittedAt)) + '</td>' +
        '<td>' + statusPill + '</td>' +
        '<td><button type="button" class="btn btn-primary btn-sm btn-round cert-review-btn" data-id="' + self.esc(s.id) + '">' + self.ico('edit', 13) + ' Review &amp; grade</button></td>' +
      '</tr>';
    }).join('');
    return '<div class="table-wrapper"><table class="data-table"><thead><tr>' +
      '<th>Student</th><th>Project</th><th>Submission</th><th>Submitted</th><th>Status</th><th>Action</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  },

  awardsTable: function (list) {
    if (!list.length) return '<p class="text-center text-muted" style="padding:26px;">No certificates issued yet.</p>';
    var self = this;
    var rows = list.map(function (a) {
      return '<tr>' +
        '<td><div style="font-weight:700;">' + self.esc(a.userName || '') + '</div>' +
          '<div class="text-sm text-muted">' + self.esc(a.title || '') + '</div></td>' +
        '<td><div style="font-weight:700;">' + self.esc(a.trackName || a.track || '') + '</div>' +
          '<div class="text-sm text-muted">' + self.esc(a.projectTitle || '') + '</div></td>' +
        '<td><span class="cert-code">' + self.esc(a.certCode || '') + '</span></td>' +
        '<td>' + self.esc(a.grade || '-') + ' (' + self.esc(a.score || 0) + '%)</td>' +
        '<td class="text-sm text-muted">' + self.esc(self.fmtDate(a.issuedAt)) + '</td>' +
        '<td>' + (a.revoked ? '<span class="cert-pill cert-pill-bad">Revoked</span>' : '<span class="cert-pill cert-pill-ok">Active</span>') + '</td>' +
        '<td style="white-space:nowrap;">' +
          '<button type="button" class="btn btn-outline btn-sm btn-round cert-view-btn" data-id="' + self.esc(a.id) + '">' + self.ico('eye', 13) + ' View</button> ' +
          (a.revoked ? '' : '<button type="button" class="btn btn-danger btn-sm btn-round cert-revoke-btn" data-id="' + self.esc(a.id) + '">Revoke</button>') +
        '</td>' +
      '</tr>';
    }).join('');
    return '<div class="table-wrapper"><table class="data-table"><thead><tr>' +
      '<th>Student</th><th>Track</th><th>Code</th><th>Grade</th><th>Issued</th><th>Status</th><th>Action</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  },

  examsTable: function (list) {
    if (!list.length) return '<p class="text-center text-muted" style="padding:26px;">No skills checks taken yet. (Optional feature — the certificate does not depend on it.)</p>';
    var self = this;
    var rows = list.map(function (x) {
      return '<tr>' +
        '<td>' + self.esc(x.userName || '') + '</td>' +
        '<td>' + self.esc(x.course || '') + '</td>' +
        '<td>' + self.esc(x.score || 0) + ' / ' + self.esc(x.total || 0) + ' (' + self.esc(x.percentage || 0) + '%)</td>' +
        '<td>' + self.esc(x.grade || '-') + '</td>' +
        '<td class="text-sm text-muted">' + self.esc(self.fmtDate(x.createdAt)) + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="table-wrapper"><table class="data-table"><thead><tr>' +
      '<th>Student</th><th>Course</th><th>Score</th><th>Grade</th><th>Taken</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  },

  viewAward: function (id) {
    var a = null;
    this._cache.awards.forEach(function (x) { if (x.id === id) a = x; });
    if (!a) return;
    window.open('certificate.html?pro=' + encodeURIComponent(a.id), '_blank');
  },

  revokeAward: async function (id) {
    var a = null;
    this._cache.awards.forEach(function (x) { if (x.id === id) a = x; });
    if (!a) return;
    var ok = await Utils.confirm('Revoke the certificate of <b>' + this.esc(a.userName) + '</b> (' + this.esc(a.certCode) + ')?<br><br>The public verify page will show it as revoked. You can re-issue later by approving the work again.', 'Revoke certificate', { okText: 'Yes, revoke' });
    if (!ok) return;
    try {
      await CertProgram.revoke(a);
      Utils.showToast('Certificate revoked', 'success');
      this.reload();
    } catch (e) {
      Utils.alert('Could not revoke: ' + this.esc(e.message || e), 'Error', 'danger');
    }
  },

  // --------------------------------------------
  // REVIEW MODAL
  // --------------------------------------------
  openReview: async function (id) {
    var sub = null;
    this._cache.subs.forEach(function (x) { if (x.id === id) sub = x; });
    if (!sub) return;
    var self = this;
    var track = CertProgram.getTrack(sub.track || 'frontend') || {};
    var rubric = (CertProgram.cfg() && CertProgram.cfg().rubric) || [];

    var existing = sub.marks || {};
    var rowsHtml = rubric.map(function (r) {
      var val = existing[r.key] != null ? existing[r.key] : '';
      return '<div class="cert-rubric-row">' +
        '<div><b>' + self.esc(r.key) + '.</b> ' + self.esc(r.label) + '<div class="text-sm text-muted">max ' + r.marks + '</div></div>' +
        '<input type="number" class="form-control cert-mark-input" data-key="' + r.key + '" data-max="' + r.marks + '" min="0" max="' + r.marks + '" value="' + val + '">' +
      '</div>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.className = 'ui-modal-overlay admin-cert-modal';
    overlay.innerHTML =
      '<div class="ui-modal admin-cert-modal-card" role="dialog" aria-modal="true" style="max-width:1020px;width:96%;text-align:left;">' +
        '<div class="cert-sub-head">' +
          '<div><div class="cert-eyebrow">Capstone review</div>' +
            '<h3 style="margin:4px 0 2px;">' + this.esc(sub.projectTitle || '') + '</h3>' +
            '<div class="text-sm text-muted">' + this.esc(sub.userName || '') + ' · ' + this.esc(sub.userEmail || '') + ' · ' + this.esc(track.name || sub.trackName || '') + '</div></div>' +
          '<button type="button" class="btn btn-ghost btn-sm btn-round admin-cert-close">✕</button>' +
        '</div>' +
        '<div class="admin-cert-grid">' +
          '<div>' +
            '<div class="cert-links">' +
              (sub.liveUrl ? '<a class="btn btn-outline btn-sm btn-round" href="' + this.esc(sub.liveUrl) + '" target="_blank" rel="noopener">' + this.ico('external', 14) + ' Open live site</a>' : '') +
              (sub.fileUrl ? '<a class="btn btn-primary btn-sm btn-round" href="' + this.esc(sub.fileUrl) + '" target="_blank" rel="noopener">' + this.ico('file', 14) + ' Open deliverable file</a>' : '') +
              (sub.repoUrl ? '<a class="btn btn-outline btn-sm btn-round" href="' + this.esc(sub.repoUrl) + '" target="_blank" rel="noopener">' + this.ico('code', 14) + ' Repo link</a>' : '') +
            '</div>' +
            '<div class="text-sm text-muted" style="margin-top:6px;">Submission type: <b>' + this.esc(this.kindLabel(sub.deliverable)) + '</b>' +
              (sub.fileName ? ' · file: ' + this.esc(String(sub.fileName).slice(0, 60)) : '') + '</div>' +
            (sub.notes ? '<div class="note-box" style="margin-top:10px;"><b>Student notes:</b><br>' + this.esc(sub.notes) + '</div>' : '') +
            (sub.liveUrl
              ? '<div class="cert-preview-frame" style="margin-top:10px;"><iframe id="admin-cert-frame" src="' + this.esc(sub.liveUrl) + '" loading="lazy" referrerpolicy="no-referrer"></iframe></div>' +
                '<div class="text-sm text-muted" style="margin-top:6px;">If the preview is blocked by the site, open the live link above in a new tab.</div>'
              : '<div class="note-box" style="margin-top:10px;">' + this.ico('info', 15) + ' This project is handed in as a <b>file</b> — open the deliverable above, review it against the brief, then mark the rubric below.</div>') +
            '<div id="admin-cert-progress" class="note-box" style="margin-top:12px;">Checking course progress...</div>' +
          '</div>' +
          '<div>' +
            '<div class="cert-rubric-title">Mark the 6 areas (total /100)</div>' +
            rowsHtml +
            '<div class="cert-total"><span>Total</span><b id="admin-cert-total">0 / 100</b></div>' +
            '<div class="cert-total" style="margin-top:6px;"><span>Grade</span><b id="admin-cert-grade">—</b></div>' +
            '<div class="form-group" style="margin-top:12px;"><label>Feedback to the student</label>' +
              '<textarea class="form-control" id="admin-cert-feedback" rows="5" placeholder="What was done well, what must be fixed before re-submission...">' + this.esc(sub.feedback || '') + '</textarea></div>' +
            '<div class="admin-cert-actions">' +
              '<button type="button" class="btn btn-success btn-round" id="admin-cert-approve">' + this.ico('checkCircle', 16) + ' Approve &amp; issue certificate</button>' +
              '<button type="button" class="btn btn-outline btn-round" id="admin-cert-reject">' + this.ico('edit', 16) + ' Request changes</button>' +
              '<button type="button" class="btn btn-ghost btn-round admin-cert-close">Close</button>' +
            '</div>' +
            '<div class="text-sm text-muted" style="margin-top:10px;">Approving sends the student a notification. The certificate is issued automatically only when their courses are also complete (lessons + 70% quiz average).</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    this._modalEl = overlay;
    requestAnimationFrame(function () { overlay.classList.add('show'); });

    var closes = overlay.querySelectorAll('.admin-cert-close');
    for (var i = 0; i < closes.length; i++) closes[i].addEventListener('click', function () { AdminCert.closeModal(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) AdminCert.closeModal(); });

    function recalc() {
      var total = 0;
      var inputs = overlay.querySelectorAll('.cert-mark-input');
      for (var i = 0; i < inputs.length; i++) {
        var v = Number(inputs[i].value || 0);
        var max = Number(inputs[i].getAttribute('data-max') || 0);
        if (v < 0) v = 0;
        if (v > max) { v = max; inputs[i].value = max; }
        total += v;
      }
      var t = document.getElementById('admin-cert-total');
      var g = document.getElementById('admin-cert-grade');
      if (t) t.textContent = total + ' / 100';
      if (g) {
        var gr = self.gradeOf(total);
        g.textContent = gr + (total >= 70 ? ' — passes (certificate can be issued)' : ' — below 70, request changes');
        g.style.color = total >= 70 ? '#22c55e' : '#ef4444';
      }
      return total;
    }
    var inputs = overlay.querySelectorAll('.cert-mark-input');
    for (var m = 0; m < inputs.length; m++) inputs[m].addEventListener('input', recalc);
    recalc();

    // show this student's course progress for the relevant track
    try {
      var ev = await CertProgram.evaluate(sub.userId, sub.track || 'frontend');
      var box = document.getElementById('admin-cert-progress');
      if (ev && box) {
        var lines = ev.courses.map(function (c) {
          return '<li>' + (c.ready ? '✅' : '⏳') + ' <b>' + self.esc(c.course) + '</b> — ' + c.lessonCount + '/' + c.total + ' lessons, ' + c.quizCount + '/' + c.total + ' quizzes, average ' + c.avg + '%</li>';
        }).join('');
        box.innerHTML = '<b>Course readiness (' + (ev.readyCount + '/' + ev.courses.length) + ')</b><ul style="margin:6px 0 0;padding-left:18px;">' + lines + '</ul>' +
          '<div style="margin-top:6px;">' + (ev.coursesReady
            ? '<span class="cert-pill cert-pill-ok">All courses complete — approving will issue the certificate</span>'
            : '<span class="cert-pill cert-pill-wait">Courses incomplete — approve now, certificate issues automatically when they finish</span>') + '</div>';
      }
    } catch (e) {
      var pb = document.getElementById('admin-cert-progress');
      if (pb) pb.innerHTML = '<span class="text-muted">Could not load course progress: ' + this.esc(e.message || e) + '</span>';
    }

    var approve = document.getElementById('admin-cert-approve');
    var reject = document.getElementById('admin-cert-reject');
    if (approve) approve.addEventListener('click', function () {
      var total = recalc();
      if (total <= 0) { Utils.alert('Enter marks for the six rubric areas before approving.', 'Marks missing', 'warning'); return; }
      if (total < 70) { Utils.alert('A total below <b>70</b> cannot be approved — use <b>Request changes</b> instead.', 'Below pass mark', 'warning'); return; }
      AdminCert.finishReview(sub, total, 'approved');
    });
    if (reject) reject.addEventListener('click', function () { AdminCert.finishReview(sub, recalc(), 'rejected'); });
  },

  closeModal: function () {
    var el = this._modalEl;
    if (!el) return;
    el.classList.remove('show');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 200);
    this._modalEl = null;
  },

  finishReview: async function (sub, total, decision) {
    var overlay = this._modalEl;
    if (!overlay) return;
    var self = this;
    var marks = {};
    var inputs = overlay.querySelectorAll('.cert-mark-input');
    for (var i = 0; i < inputs.length; i++) {
      marks[inputs[i].getAttribute('data-key')] = Number(inputs[i].value || 0);
    }
    var feedback = (document.getElementById('admin-cert-feedback') || {}).value || '';
    var grade = this.gradeOf(total);
    var adminName = 'Admin';
    try {
      adminName = (window.Auth && Auth.userProfile && Auth.userProfile.displayName) || (Auth.currentUser && Auth.currentUser.displayName) || 'Admin';
    } catch (e) {}

    if (decision === 'rejected') {
      var ok = await Utils.confirm('Send this project back for changes?<br><br>The student keeps their submission and can resubmit. Feedback will be sent to them.', 'Request changes', { okText: 'Send feedback' });
      if (!ok) return;
    }

    try {
      Utils.showLoading(decision === 'approved' ? 'Approving and issuing...' : 'Sending feedback...');
      await db.collection(CertProgram.COL.SUBMISSIONS).doc(sub.id).set({
        status: decision,
        score: total,
        grade: grade,
        marks: marks,
        feedback: feedback,
        reviewedAt: firebase.firestore.FieldValue.serverTimestamp(),
        reviewedBy: adminName
      }, { merge: true });

      if (decision === 'approved') {
        await CertProgram.notify(sub.userId, 'certification_review', 'Capstone approved 🎉',
          'Your ' + (sub.projectTitle || 'capstone') + ' project scored ' + total + '% (grade ' + grade + '). ' + (feedback ? 'Reviewer feedback: ' + feedback : ''));

        var ev = await CertProgram.evaluate(sub.userId, sub.track || 'frontend');
        if (ev && ev.eligible) {
          await CertProgram.issueAward(sub.userId, sub.track || 'frontend', ev);
          Utils.hideLoading();
          Utils.alert('Project approved with <b>' + total + '%</b> (grade ' + grade + ').<br><br>The student\'s courses are complete, so the <b>' + this.esc((CertProgram.getTrack(sub.track) || {}).certTitle || '') + '</b> certificate has been issued.', 'Certificate issued', 'success');
        } else {
          var left = ev ? ev.courses.filter(function (c) { return !c.ready; }).map(function (c) { return c.course; }) : [];
          await CertProgram.notify(sub.userId, 'certification', 'Project approved — courses remaining',
            'Your capstone was approved (' + total + '%, grade ' + grade + '). Finish these courses to unlock your certificate: ' + (left.join(', ') || 'all required courses') + '.');
          Utils.hideLoading();
          Utils.alert('Project approved with <b>' + total + '%</b> (grade ' + grade + ').<br><br>Courses still incomplete: <b>' + this.esc(left.join(', ') || '—') + '</b>. The certificate will be issued automatically when they are finished.', 'Project approved', 'success');
        }
      } else {
        await CertProgram.notify(sub.userId, 'certification_review', 'Capstone needs changes',
          'Your ' + (sub.projectTitle || 'capstone') + ' project scored ' + total + '% (grade ' + grade + '). ' + (feedback ? 'Reviewer feedback: ' + feedback : 'Please review the brief and resubmit.'));
        Utils.hideLoading();
        Utils.alert('Feedback sent to the student. They can fix the project and resubmit from their certification page.', 'Changes requested', 'info');
      }
      this.closeModal();
      this.reload();
    } catch (e) {
      Utils.hideLoading();
      Utils.alert('Could not save the review: ' + this.esc(e.message || e), 'Error', 'danger');
    }
  }
};

if (typeof window !== 'undefined') window.AdminCert = AdminCert;
