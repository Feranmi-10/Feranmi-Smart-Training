// ============================================
// ADMIN DASHBOARD — Feranmi Smart Learning
// Features: verify users, manage courses, assignments,
// view submissions, create admins, send notifications
// ============================================

var Admin = {
  init: function() { this.setupNav(); this.showSection('dashboard'); },

  setupNav: function() {
    var items = document.querySelectorAll('.nav-item[data-section]');
    for (var i=0;i<items.length;i++) {
      (function(item) {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          var sec = item.getAttribute('data-section') || (item.dataset && item.dataset.section);
          if (!sec) return;
          var all = document.querySelectorAll('.nav-item');
          for (var j=0;j<all.length;j++) all[j].classList.remove('active');
          item.classList.add('active');
          Admin.showSection(sec);
        });
      })(items[i]);
    }
    // also support keyboard
    Admin._hydrateAdminIcons(document);
  },

  // Refresh the pending badge count (called on every section change)
  refreshPendingBadge: async function() {
    try {
      var snap = await db.collection('users').where('status','==','pending').get();
      var badge = document.getElementById('pending-count');
      if (badge) {
        if (snap.size > 0) {
          badge.textContent = snap.size;
          badge.style.display = '';
        } else {
          badge.style.display = 'none';
        }
      }
    } catch(e) {}
  },

  showSection: async function(sec) {
    var c = document.getElementById('admin-content');
    if (!c) return;
    if (window.innerWidth<=900) { var s=document.getElementById('admin-sidebar'); if(s) s.classList.remove('show'); }
    this.refreshPendingBadge();
    try {
    switch(sec) {
      case 'dashboard': await this.renderDashboard(c); break;
      case 'pending': await this.renderPending(c); break;
      case 'users': await this.renderUsers(c); break;
      case 'courses': await this.renderCourses(c); break;
      case 'submissions': await this.renderSubmissions(c); break;
      case 'assignments': await this.renderAssignments(c); break;
      case 'notifications': await this.renderNotifications(c); break;
      case 'settings': await this.renderSettings(c); break;
      case 'grading': await this.renderAssignmentGrading(c); break;
      case 'certification': if (window.AdminCert) { await AdminCert.render(c); } else { c.innerHTML = '<div class="card" style="padding:24px;">Certification module not loaded</div>'; } break;
      case 'storage': await this.renderStorage(c); break;
      default: c.innerHTML = '<div class="card" style="padding:24px;">Unknown section</div>';
    }
    } catch(err) {
      console.error('showSection error', err);
      c.innerHTML = '<div class="card" style="padding:24px;">Error: '+(err && err.message ? err.message : err)+'</div>';
    }
    Admin._hydrateAdminIcons(c);
    Admin._hydrateAdminIcons(document.getElementById('admin-sidebar'));
  },

  // ========== DASHBOARD ==========
  renderDashboard: async function(c) {
    try {
      var r = await Promise.all([db.collection('users').get(), db.collection('submissions').get(), db.collection('users').where('status','==','pending').get(), db.collection('assignment_submissions').get()]);
      var users=r[0].size, subs=r[1].size, pending=r[2].size, assignSubs=r[3]?r[3].size:0;
      var totalScore=0; r[1].forEach(function(d){totalScore+=(d.data().percentage||0);}); var avg=subs>0?Math.round(totalScore/subs):0;

      c.innerHTML =
        '<div class="admin-topbar"><h1><span data-icon="chart"></span> Dashboard</h1><button onclick="Utils.toggleDarkMode()" class="theme-toggle" id="theme-toggle">'+(document.body.classList.contains('dark-mode')?'☀️':'🌙')+'</button></div>' +
        '<div class="admin-stats stagger-children">' +
          '<div class="card admin-stat-card"><div class="stat-icon" style="background:rgba(108,99,255,0.12);"><span data-icon="users"></span></div><div class="stat-info"><div class="stat-number">'+users+'</div><div class="stat-label">Total Users</div></div></div>' +
          '<div class="card admin-stat-card"><div class="stat-icon" style="background:rgba(67,233,123,0.12);"><span data-icon="clipboard"></span></div><div class="stat-info"><div class="stat-number">'+subs+'</div><div class="stat-label">Quiz Submissions</div></div></div>' +
          '<div class="card admin-stat-card"><div class="stat-icon" style="background:rgba(255,101,132,0.12);"><span data-icon="chart"></span></div><div class="stat-info"><div class="stat-number">'+avg+'%</div><div class="stat-label">Average Score</div></div></div>' +
          '<div class="card admin-stat-card" style="cursor:pointer;" onclick="Admin.showSection(\'pending\')"><div class="stat-icon" style="background:rgba(255,154,68,0.12);"><span data-icon="clock"></span></div><div class="stat-info"><div class="stat-number">'+pending+'</div><div class="stat-label">Pending Approvals</div></div></div>' +
          '<div class="card admin-stat-card" style="cursor:pointer;" onclick="Admin.showSection(\'grading\')"><div class="stat-icon" style="background:rgba(168,85,247,0.12);"><span data-icon="assignment"></span></div><div class="stat-info"><div class="stat-number">'+assignSubs+'</div><div class="stat-label">Assignment Submissions</div></div></div>' +
        '</div>' +
        (pending > 0 ? '<div class="card mb-3" style="background:rgba(255,154,68,0.06);border-color:rgba(255,154,68,0.2);cursor:pointer;" onclick="Admin.showSection(\'pending\')"><div class="flex-between"><div><strong><span data-icon="clock"></span> '+pending+' student'+(pending>1?'s':'')+' waiting for approval</strong><p class="text-sm text-muted mt-1">Click to review and approve/reject</p></div><span class="btn btn-primary btn-sm btn-round">Review →</span></div></div>' : '') +
        '<div class="card"><h3 class="mb-2"><span data-icon="clipboard"></span> Recent Submissions</h3><div id="recent-subs"><div class="spinner" style="margin:0 auto;"></div></div></div>';

      // Load recent
      var subSnap = await db.collection('submissions').get();
      var sArr = []; subSnap.forEach(function(d){sArr.push(d.data());}); sArr.sort(function(a,b){return (b.submittedAt?b.submittedAt.seconds:0)-(a.submittedAt?a.submittedAt.seconds:0);});
      var html='';
      if (sArr.length===0) html='<p class="text-center text-muted" style="padding:24px;">No submissions yet</p>';
      else {
        html='<div class="table-wrapper"><table class="data-table"><thead><tr><th>Student</th><th>Course</th><th>Lesson</th><th>Score</th><th>Grade</th><th>Date</th></tr></thead><tbody>';
        for (var i=0;i<Math.min(sArr.length,10);i++) {
          var s=sArr[i]; var badge=s.percentage>=70?'badge-success':s.percentage>=40?'badge-warning':'badge-danger';
          html+='<tr><td><strong>'+Utils.escapeHtml(s.userName||'Unknown')+'</strong></td><td>'+Utils.escapeHtml(s.category||'')+'</td><td>'+Utils.escapeHtml(s.lessonDay||'')+'</td><td>'+s.score+'/'+s.total+'</td><td><span class="badge '+badge+'">'+s.grade+'</span></td><td>'+(s.submittedAt?new Date(s.submittedAt.seconds*1000).toLocaleDateString():'N/A')+'</td></tr>';
        }
        html+='</tbody></table></div>';
      }
      document.getElementById('recent-subs').innerHTML = html;
    } catch(e) { c.innerHTML='<div class="card text-center" style="padding:48px;">Error: '+e.message+'</div>'; }
  },

  // ========== PENDING APPROVALS ==========
  renderPending: async function(c) {
    try {
      Utils.showLoading('Loading...');
      var snap = await db.collection('users').where('status','==','pending').get();
      var users = []; snap.forEach(function(d){users.push({id:d.id,data:d.data()});});
      Utils.hideLoading();

      var html = '<div class="admin-topbar"><h1>⏳ Pending Approvals ('+users.length+')</h1></div>';
      if (users.length===0) { html+='<div class="card text-center" style="padding:48px;"><p style="font-size:48px;">✅</p><p class="text-muted mt-2">No pending approvals</p></div>'; }
      else {
        for (var i=0;i<users.length;i++) {
          var u=users[i]; var d=u.data;
          var avatar = d.avatar ? '<img src="'+d.avatar+'" style="width:100%;height:100%;object-fit:cover;">' : '<div class="avatar-placeholder">'+Utils.getInitials(d.displayName)+'</div>';
          html+=
            '<div class="card mb-2 fade-in">' +
              '<div class="flex items-center gap-md" style="flex-wrap:wrap;">' +
                '<div class="user-avatar" style="width:48px;height:48px;cursor:default;">'+avatar+'</div>' +
                '<div style="flex:1;min-width:0;">' +
                  '<div class="font-bold">'+Utils.escapeHtml(d.displayName||'Unknown')+'</div>' +
                  '<div class="text-sm text-muted">'+Utils.escapeHtml(d.email||'')+'</div>' +
                  '<div class="text-xs text-muted">Registered: '+(d.createdAt?new Date(d.createdAt.seconds*1000).toLocaleDateString():'N/A')+'</div>' +
                '</div>' +
                '<div class="btn-group">' +
                  '<button class="btn btn-success btn-sm btn-round" onclick="Admin.approveUser(\''+u.id+'\',\''+Utils.escapeHtml(d.displayName)+'\')">✅ Approve</button>' +
                  '<button class="btn btn-danger btn-sm btn-round" onclick="Admin.rejectUser(\''+u.id+'\')">❌ Reject</button>' +
                '</div>' +
              '</div>' +
            '</div>';
        }
      }
      c.innerHTML = html;
    } catch(e) { Utils.hideLoading(); c.innerHTML='<div class="card text-center" style="padding:48px;">Error: '+e.message+'</div>'; }
  },

  approveUser: async function(uid, name) {
    try {
      Utils.showLoading('Approving...');
      var adminName = (Auth.userProfile && Auth.userProfile.displayName) || (Auth.currentUser && Auth.currentUser.displayName) || 'Admin';
      var adminAvatar = (Auth.userProfile && Auth.userProfile.avatar) || '';
      await db.collection('users').doc(uid).update({status:'approved'});
      // Send notification
      await db.collection('notifications').add({userId:uid, type:'approval', title:'🎉 Account Approved!', message:'Your account has been approved. You can now access all courses. Welcome to the platform!', sentBy:adminName, sentByAvatar:adminAvatar, status:'unread', createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      // Remove admin notification
      var notifs = await db.collection('admin_notifications').where('userId','==',uid).get();
      notifs.forEach(function(d){d.ref.delete();});
      Utils.hideLoading();
      Utils.showToast('✅ '+name+' approved!', 'success');
      this.showSection('pending');
    } catch(e) { Utils.hideLoading(); Utils.showToast('Error: '+e.message,'error'); }
  },

  rejectUser: async function(uid) {
    if (!(await Utils.confirm('Reject this user?','Reject user'))) return;
    try {
      await db.collection('users').doc(uid).update({status:'rejected'});
      var notifs = await db.collection('admin_notifications').where('userId','==',uid).get();
      notifs.forEach(function(d){d.ref.delete();});
      Utils.showToast('❌ User rejected','info');
      this.showSection('pending');
    } catch(e) { Utils.showToast('Error: '+e.message,'error'); }
  },

  // ========== USERS ==========
  _allUsers: [],

  renderUsers: async function(c) {
    try {
      Utils.showLoading('Loading users...');
      var snap = await db.collection('users').get();
      var users=[]; snap.forEach(function(d){users.push({id:d.id,data:d.data()});});
      Admin._allUsers = users;
      Utils.hideLoading();

      var html='<div class="admin-topbar"><h1>👥 Users ('+users.length+')</h1></div>';
      html+='<div class="card mb-2" style="padding:12px 16px;"><div class="flex gap-md items-center" style="flex-wrap:wrap;"><div class="input-icon-wrapper" style="flex:1;min-width:200px;"><span class="input-icon">🔍</span><input type="text" class="form-control" id="user-search" placeholder="Search by name or email..." oninput="Admin.searchUsers()" style="padding-left:44px;"></div><select class="form-control" id="user-role-filter" onchange="Admin.searchUsers()" style="width:auto;min-width:140px;"><option value="">All Roles</option><option value="student">Students</option><option value="admin">Admins</option></select><select class="form-control" id="user-status-filter" onchange="Admin.searchUsers()" style="width:auto;min-width:140px;"><option value="">All Status</option><option value="approved">Approved</option><option value="pending">Pending</option><option value="rejected">Rejected</option></select></div></div>';
      html+='<div class="card"><div class="table-wrapper"><table class="data-table"><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Quizzes</th><th>Avg</th><th>Actions</th></tr></thead><tbody id="users-tbody">';
      for (var i=0;i<users.length;i++) {
        var u=users[i].data;
        var isFirst = u.email && u.email.toLowerCase().trim()===FIRST_ADMIN_EMAIL.toLowerCase().trim();
        var roleBadge = u.role==='admin'?'badge-danger':'badge-success';
        var statusBadge = u.status==='approved'?'badge-success':u.status==='pending'?'badge-warning':'badge-danger';
        var actions = '';
        if (!isFirst) {
          if (u.role!=='admin') actions+='<button class="btn btn-ghost btn-sm" onclick="Admin.makeAdmin(\''+users[i].id+'\')">🔑</button>';
          actions+='<button class="btn btn-danger btn-sm" onclick="Admin.deleteUser(\''+users[i].id+'\',\''+Utils.escapeHtml(u.displayName||'').replace(/'/g,'')+'\')">🗑️</button>';
        }
        html+='<tr><td>'+(i+1)+'</td><td><strong>'+Utils.escapeHtml(u.displayName||'Unknown')+'</strong></td><td>'+Utils.escapeHtml(u.email||'')+'</td><td><span class="badge '+roleBadge+'">'+(u.role||'student')+'</span></td><td><span class="badge '+statusBadge+'">'+(u.status||'pending')+'</span></td><td>'+(u.totalQuizzes||0)+'</td><td>'+(u.averageScore||0)+'%</td><td>'+actions+'</td></tr>';
      }
      html+='</tbody></table></div></div>';
      c.innerHTML = html;
      // Attach search listeners
      setTimeout(function() {
        var si = document.getElementById('user-search');
        if (si) { si.addEventListener('input', function(){Admin.searchUsers();}); si.addEventListener('keyup', function(){Admin.searchUsers();}); }
        var rf = document.getElementById('user-role-filter');
        if (rf) rf.addEventListener('change', function(){Admin.searchUsers();});
        var sf = document.getElementById('user-status-filter');
        if (sf) sf.addEventListener('change', function(){Admin.searchUsers();});
      }, 100);
    } catch(e) { Utils.hideLoading(); c.innerHTML='<div class="card text-center" style="padding:48px;">Error: '+e.message+'</div>'; }
  },

  makeAdmin: async function(uid) {
    if (!(await Utils.confirm('Make this user an admin?','Promote to admin'))) return;
    try {
      await db.collection('users').doc(uid).update({role:'admin', status:'approved'});
      Utils.showToast('🔑 Admin role assigned!','success');
      this.showSection('users');
    } catch(e) { Utils.showToast('Error: '+e.message,'error'); }
  },

  deleteUser: async function(uid, name) {
    if (!await Utils.confirm('Delete '+name+'? This removes their profile, submissions, and blocks their account.')) return;
    try {
      Utils.showLoading('Deleting user completely...');

      // 1. Delete all submissions
      var subs = await db.collection('submissions').where('userId','==',uid).get();
      if (!subs.empty) {
        var batch = db.batch();
        subs.forEach(function(d){ batch.delete(d.ref); });
        await batch.commit();
      }

      // 2. Delete all notifications
      var notifs = await db.collection('notifications').where('userId','==',uid).get();
      if (!notifs.empty) {
        var batch2 = db.batch();
        notifs.forEach(function(d){ batch2.delete(d.ref); });
        await batch2.commit();
      }

      // 3. Delete admin notifications about this user
      var adminNotifs = await db.collection('admin_notifications').where('userId','==',uid).get();
      if (!adminNotifs.empty) {
        var batch3 = db.batch();
        adminNotifs.forEach(function(d){ batch3.delete(d.ref); });
        await batch3.commit();
      }

      // 4. Delete the user profile from Firestore
      await db.collection('users').doc(uid).delete();

      // 5. Add to blocked list so even if auth account remains, they can't access
      await db.collection('blocked_users').doc(uid).set({
        uid: uid,
        name: name,
        blockedAt: firebase.firestore.FieldValue.serverTimestamp(),
        blockedBy: Auth.currentUser.uid
      });

      Utils.hideLoading();
      Utils.showToast('🗑️ ' + name + ' has been completely removed','success');
      this.showSection('users');
    } catch(e) { Utils.hideLoading(); Utils.showToast('Error: '+e.message,'error'); }
  },

  // ========== COURSE SETTINGS (Lock/Unlock) ==========
  renderCourses: async function(c) {
    var cats = ['HTML','CSS','JavaScript','React','Backend','Python','WordPress & Free Hosting','Git & GitHub'];
    var icons = {HTML:'🌐',CSS:'🎨',JavaScript:'⚡',React:'⚛️',Backend:'🖥️',Python:'🐍','WordPress & Free Hosting':'🧩','Git & GitHub':'🌿'};
    var settings = {};
    try { var snap = await db.collection('course_settings').get(); snap.forEach(function(d){settings[d.id]=d.data();}); } catch(e){}

    var html='<div class="admin-topbar"><h1>📚 Course Settings</h1></div>';
    html+='<p class="text-muted mb-3">Lock or unlock courses for students. Locked courses cannot be accessed.</p>';
    for (var i=0;i<cats.length;i++) {
      var cat=cats[i]; var s=settings[cat]||{};
      var isLocked = s.locked===true;
      html+=
        '<div class="card mb-2 flex-between" style="flex-wrap:wrap;gap:12px;">' +
          '<div class="flex items-center gap-md">' +
            '<span style="font-size:32px;">'+icons[cat]+'</span>' +
            '<div><div class="font-bold">'+cat+'</div><div class="text-sm text-muted">12 Lessons · 120 Quiz Questions</div></div>' +
          '</div>' +
          '<div class="btn-group">' +
            (isLocked ?
              '<button class="btn btn-success btn-sm btn-round" onclick="Admin.toggleCourse(\''+cat+'\',false)">🔓 Unlock</button>' :
              '<button class="btn btn-danger btn-sm btn-round" onclick="Admin.toggleCourse(\''+cat+'\',true)">🔒 Lock</button>') +
            '<span class="badge '+(isLocked?'badge-danger':'badge-success')+'">'+(isLocked?'🔒 Locked':'✅ Open')+'</span>' +
          '</div>' +
        '</div>';
    }
    c.innerHTML = html;
  },

  toggleCourse: async function(cat, locked) {
    try {
      await db.collection('course_settings').doc(cat).set({locked:locked},{merge:true});
      Utils.showToast(cat+' '+(locked?'locked 🔒':'unlocked 🔓'),'success');
      this.showSection('courses');
    } catch(e) { Utils.showToast('Error: '+e.message,'error'); }
  },

  // ========== SUBMISSIONS ==========
  renderSubmissions: async function(c) {
    try {
      Utils.showLoading('Loading...');
      var snap = await db.collection('submissions').get();
      var sArr=[]; snap.forEach(function(d){sArr.push(d.data());}); sArr.sort(function(a,b){return (b.submittedAt?b.submittedAt.seconds:0)-(a.submittedAt?a.submittedAt.seconds:0);});
      Utils.hideLoading();

      var html='<div class="admin-topbar"><h1>📥 Submissions ('+sArr.length+')</h1><select class="form-control" id="sub-filter" onchange="Admin.filterSubs()" style="width:auto;"><option value="">All Courses</option><option value="HTML">HTML</option><option value="CSS">CSS</option><option value="JavaScript">JavaScript</option><option value="React">React</option><option value="Backend">Backend</option></select></div>';
      html+='<div class="card"><div class="table-wrapper"><table class="data-table"><thead><tr><th>#</th><th>Student</th><th>Email</th><th>Course</th><th>Lesson</th><th>Score</th><th>%</th><th>Grade</th><th>Date</th></tr></thead><tbody id="subs-tbody">';
      html+=Admin.renderSubRows(sArr);
      html+='</tbody></table></div></div>';
      c.innerHTML = html;
      // Attach search listeners
      setTimeout(function() {
        var si = document.getElementById('user-search');
        if (si) { si.addEventListener('input', function(){Admin.searchUsers();}); si.addEventListener('keyup', function(){Admin.searchUsers();}); }
        var rf = document.getElementById('user-role-filter');
        if (rf) rf.addEventListener('change', function(){Admin.searchUsers();});
        var sf = document.getElementById('user-status-filter');
        if (sf) sf.addEventListener('change', function(){Admin.searchUsers();});
      }, 100);
      Admin._allSubs = sArr;
    } catch(e) { Utils.hideLoading(); c.innerHTML='<div class="card text-center" style="padding:48px;">Error: '+e.message+'</div>'; }
  },

  _allSubs: [],

  renderSubRows: function(sArr) {
    if (sArr.length===0) return '<tr><td colspan="9" class="text-center text-muted" style="padding:32px;">No submissions</td></tr>';
    var html='';
    for (var i=0;i<sArr.length;i++) {
      var s=sArr[i]; var badge=s.percentage>=70?'badge-success':s.percentage>=40?'badge-warning':'badge-danger';
      html+='<tr><td>'+(i+1)+'</td><td><strong>'+Utils.escapeHtml(s.userName||'Unknown')+'</strong></td><td>'+Utils.escapeHtml(s.userEmail||'')+'</td><td>'+Utils.escapeHtml(s.category||'')+'</td><td>'+Utils.escapeHtml(s.lessonDay||'')+'</td><td>'+s.score+'/'+s.total+'</td><td>'+s.percentage+'%</td><td><span class="badge '+badge+'">'+s.grade+'</span></td><td>'+(s.submittedAt?new Date(s.submittedAt.seconds*1000).toLocaleDateString():'N/A')+'</td></tr>';
    }
    return html;
  },

  filterSubs: function() {
    var cat = document.getElementById('sub-filter').value;
    var filtered = cat ? Admin._allSubs.filter(function(s){return s.category===cat;}) : Admin._allSubs;
    document.getElementById('subs-tbody').innerHTML = Admin.renderSubRows(filtered);
  },

  // ========== ASSIGNMENTS (Send to students) ==========
  renderAssignments: async function(c) {
    var html='<div class="admin-topbar"><h1>📋 Assignments</h1><button class="btn btn-primary btn-sm btn-round" onclick="Admin.showAssignmentModal()">➕ Create Assignment</button></div>';

    // Load existing assignments
    try {
      var snap = await db.collection('assignments').get();
      var aArr=[]; snap.forEach(function(d){aArr.push({id:d.id,data:d.data()});}); aArr.sort(function(a,b){return (b.data.createdAt?b.data.createdAt.seconds:0)-(a.data.createdAt?a.data.createdAt.seconds:0);});

      if (aArr.length===0) { html+='<div class="card text-center" style="padding:48px;"><p style="font-size:48px;">📋</p><p class="text-muted mt-2">No assignments created yet</p></div>'; }
      else {
        for (var i=0;i<aArr.length;i++) {
          var a=aArr[i].data;
          var courseIcons = {HTML:'🌐',CSS:'🎨',JavaScript:'⚡',React:'⚛️',Backend:'🖥️',All:'📚'};
          var cIcon = courseIcons[a.course] || '📋';
          var cBadge = a.course === 'All' ? 'badge-primary' : a.course === 'HTML' ? 'badge-warning' : a.course === 'CSS' ? 'badge-info' : a.course === 'JavaScript' ? 'badge-success' : a.course === 'React' ? 'badge-info' : 'badge-primary';
          html+='<div class="card mb-2"><div class="flex-between" style="flex-wrap:wrap;gap:8px;"><div><div class="flex items-center gap-sm"><span class="badge '+cBadge+'">'+cIcon+' '+Utils.escapeHtml(a.course||'All')+'</span><strong>'+Utils.escapeHtml(a.title||'Untitled')+'</strong></div><div class="text-sm text-muted mt-1">Created: '+(a.createdAt?new Date(a.createdAt.seconds*1000).toLocaleDateString():'N/A')+(a.deadline?' · Deadline: '+a.deadline:'')+'</div><div class="text-sm mt-1">'+Utils.escapeHtml(a.description||'')+'</div></div><button class="btn btn-danger btn-sm" onclick="Admin.deleteAssignment(\''+aArr[i].id+'\')">🗑️</button></div></div>';
        }
      }
    } catch(e) { html+='<div class="card text-center" style="padding:48px;">Error loading assignments</div>'; }
    c.innerHTML = html;
  },

  showAssignmentModal: function() {
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay active';
    overlay.id = 'assign-modal';
    overlay.innerHTML =
      '<div class="modal">'+
        '<div class="modal-header"><h3>📋 Create Assignment</h3><button class="modal-close" onclick="document.getElementById(\'assign-modal\').remove()">✕</button></div>'+
        '<form onsubmit="Admin.createAssignment(event)">'+
          '<div class="form-group"><label>Title *</label><input type="text" class="form-control" id="assign-title" placeholder="Assignment title" required></div>'+
          '<div class="form-group"><label>Course</label><select class="form-control" id="assign-course"><option value="All">All Courses</option><option value="HTML">HTML</option><option value="CSS">CSS</option><option value="JavaScript">JavaScript</option><option value="React">React</option><option value="Backend">Backend</option><option value="Python">Python</option></select></div>'+
          '<div class="form-group"><label>Description *</label><textarea class="form-control" id="assign-desc" placeholder="Assignment details..." required></textarea></div>'+
          '<div class="form-group"><label>Deadline</label><input type="date" class="form-control" id="assign-deadline"></div>'+
          '<div class="form-group"><label>Attachment (optional image/file)</label><input type="file" class="form-control" id="assign-attachment" accept="image/*,.pdf,.zip,.doc,.docx,.txt"></div>'+
          '<button type="submit" class="btn btn-primary btn-block btn-round">📋 Create & Notify Students</button>'+
        '</form>'+
      '</div>';
    document.body.appendChild(overlay);
  },

  createAssignment: async function(e) {
    e.preventDefault();
    var title = document.getElementById('assign-title').value.trim();
    var course = document.getElementById('assign-course').value;
    var desc = document.getElementById('assign-desc').value.trim();
    var deadline = document.getElementById('assign-deadline').value;
    var attachFile = document.getElementById('assign-attachment') && document.getElementById('assign-attachment').files[0];
    var attachmentUrl = null;
    var attachmentName = null;
    if (attachFile) {
      try {
        var fd = new FormData();
        fd.append('file', attachFile);
        fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
        fd.append('folder', 'smart-learning/assignments');
        var res = await fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/auto/upload', { method: 'POST', body: fd });
        var upData = await res.json();
        attachmentUrl = upData.secure_url || null;
        attachmentName = attachFile.name;
      } catch (ue) { console.error('upload', ue); }
    }

    try {
      Utils.showLoading('Creating assignment...');
      await db.collection('assignments').add({
        title:title, course:course, description:desc, deadline:deadline,
        attachmentUrl:attachmentUrl, attachmentName:attachmentName,
        createdBy:Auth.currentUser.uid, createdAt:firebase.firestore.FieldValue.serverTimestamp()
      });

      // Notify all approved students
      var adminName = (Auth.userProfile && Auth.userProfile.displayName) || (Auth.currentUser && Auth.currentUser.displayName) || 'Admin';
      var adminAvatar = (Auth.userProfile && Auth.userProfile.avatar) || '';
      var usersSnap = await db.collection('users').where('status','==','approved').get();
      var batch = db.batch();
      usersSnap.forEach(function(d) {
        if (d.data().role === 'admin') return;
        var ref = db.collection('notifications').doc();
        var courseLabel = course === 'All' ? '📚 All Courses' : course;
        var courseIcon = {HTML:'🌐',CSS:'🎨',JavaScript:'⚡',React:'⚛️',Backend:'🖥️',All:'📚'}[course] || '📋';
        batch.set(ref, {
          userId:d.id, type:'assignment',
          title: courseIcon + ' ' + courseLabel + ' Assignment: ' + title,
          message:'📌 Course: ' + courseLabel + '\n' + desc + (deadline ? '\n⏰ Deadline: ' + deadline : ''),
          course: course,
          sentBy:adminName, sentByAvatar:adminAvatar, status:'unread', createdAt:firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();

      Utils.hideLoading();
      Utils.showToast('📋 Assignment created & students notified!','success');
      document.getElementById('assign-modal').remove();
      this.showSection('assignments');
    } catch(e) { Utils.hideLoading(); Utils.showToast('Error: '+e.message,'error'); }
  },

  deleteAssignment: async function(id) {
    if (!(await Utils.confirm('Delete this assignment?','Delete assignment',{okText:'Delete'}))) return;
    try { await db.collection('assignments').doc(id).delete(); Utils.showToast('Deleted','info'); this.showSection('assignments'); }
    catch(e) { Utils.showToast('Error: '+e.message,'error'); }
  },

  // ========== SEND NOTIFICATIONS ==========
  renderNotifications: async function(c) {
    c.innerHTML =
      '<div class="admin-topbar"><h1>🔔 Send Notification</h1></div>'+
      '<div class="card" style="max-width:600px;">'+
        '<form onsubmit="Admin.sendNotification(event)">'+
          '<div class="form-group"><label>Title *</label><input type="text" class="form-control" id="notif-title" placeholder="Notification title" required></div>'+
          '<div class="form-group"><label>Message *</label><textarea class="form-control" id="notif-message" placeholder="Write your message..." required></textarea></div>'+
          '<div class="form-group"><label>Send To</label><select class="form-control" id="notif-target"><option value="all">All Students</option><option value="html">HTML Students</option><option value="css">CSS Students</option><option value="js">JavaScript Students</option><option value="react">React Students</option></select></div>'+
          '<button type="submit" class="btn btn-primary btn-block btn-round btn-lg">📤 Send Notification</button>'+
        '</form>'+
      '</div>';
  },

  sendNotification: async function(e) {
    e.preventDefault();
    var title = document.getElementById('notif-title').value.trim();
    var message = document.getElementById('notif-message').value.trim();
    try {
      Utils.showLoading('Sending...');
      var adminName = (Auth.userProfile && Auth.userProfile.displayName) || (Auth.currentUser && Auth.currentUser.displayName) || 'Admin';
      var adminAvatar = (Auth.userProfile && Auth.userProfile.avatar) || '';
      var usersSnap = await db.collection('users').where('status','==','approved').get();
      var batch = db.batch();
      var count = 0;
      usersSnap.forEach(function(d) {
        if (d.data().role === 'admin') return;
        var ref = db.collection('notifications').doc();
        batch.set(ref, {userId:d.id, type:'announcement', title:title, message:message, sentBy:adminName, sentByAvatar:adminAvatar, status:'unread', createdAt:firebase.firestore.FieldValue.serverTimestamp()});
        count++;
      });
      await batch.commit();
      Utils.hideLoading();
      Utils.showToast('📤 Sent to '+count+' students!','success');
      document.getElementById('notif-title').value = '';
      document.getElementById('notif-message').value = '';
    } catch(e) { Utils.hideLoading(); Utils.showToast('Error: '+e.message,'error'); }
  },

  searchUsers: function() {
    var query = (document.getElementById('user-search').value || '').toLowerCase().trim();
    var roleFilter = document.getElementById('user-role-filter').value;
    var statusFilter = document.getElementById('user-status-filter').value;

    var filtered = Admin._allUsers.filter(function(u) {
      var d = u.data;
      var matchesSearch = !query ||
        (d.displayName || '').toLowerCase().indexOf(query) !== -1 ||
        (d.email || '').toLowerCase().indexOf(query) !== -1;
      var matchesRole = !roleFilter || d.role === roleFilter;
      var matchesStatus = !statusFilter || d.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });

    var tbody = document.getElementById('users-tbody');
    if (tbody) {
      tbody.innerHTML = Admin.renderUserRows(filtered);
    }
  },

  renderUserRows: function(users) {
    if (users.length === 0) return '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:32px;">No users found</td></tr>';
    var html = '';
    for (var i = 0; i < users.length; i++) {
      var u = users[i].data;
      var isFirst = u.email && u.email.toLowerCase().trim() === FIRST_ADMIN_EMAIL.toLowerCase().trim();
      var roleBadge = u.role === 'admin' ? 'badge-danger' : 'badge-success';
      var statusBadge = u.status === 'approved' ? 'badge-success' : u.status === 'pending' ? 'badge-warning' : 'badge-danger';
      var actions = '';
      if (!isFirst) {
        if (u.role !== 'admin') actions += '<button class="btn btn-ghost btn-sm" onclick="Admin.makeAdmin(\'' + users[i].id + '\')">🔑</button>';
        actions += '<button class="btn btn-danger btn-sm" onclick="Admin.deleteUser(\'' + users[i].id + '\',\'' + Utils.escapeHtml(u.displayName || '').replace(/'/g, '') + '\')">🗑️</button>';
      }
      html += '<tr><td>' + (i+1) + '</td><td><strong>' + Utils.escapeHtml(u.displayName || 'Unknown') + '</strong></td><td>' + Utils.escapeHtml(u.email || '') + '</td><td><span class="badge ' + roleBadge + '">' + (u.role || 'student') + '</span></td><td><span class="badge ' + statusBadge + '">' + (u.status || 'pending') + '</span></td><td>' + (u.totalQuizzes || 0) + '</td><td>' + (u.averageScore || 0) + '%</td><td>' + actions + '</td></tr>';
    }
    return html;
  },


  // ========== PLATFORM SETTINGS ==========
  renderSettings: async function(c) {
    var allowCopy = false;
    try {
      var doc = await db.collection('platform_settings').doc('general').get();
      if (doc.exists) allowCopy = doc.data().allowCodeCopy === true;
    } catch(e) {}
    c.innerHTML =
      '<div class="admin-topbar"><h1>⚙️ Platform Settings</h1></div>' +
      '<div class="card" style="max-width:640px;">' +
        '<h3 style="margin-bottom:8px;">📋 Code Copying</h3>' +
        '<p class="text-muted text-sm mb-3">Students requested the ability to copy code from lessons and the code editor. You control this from here. When OFF, copy/paste of page content stays blocked.</p>' +
        '<div class="flex-between" style="flex-wrap:wrap;gap:12px;padding:16px;border:1px solid var(--border);border-radius:12px;background:rgba(108,99,255,0.04);">' +
          '<div><strong id="copy-status-label">' + (allowCopy ? '✅ Code copying is ENABLED' : '🔒 Code copying is DISABLED') + '</strong>' +
          '<div class="text-sm text-muted mt-1">Applies to lesson code blocks and the in-built code editor Copy button.</div></div>' +
          '<label style="display:flex;align-items:center;gap:10px;cursor:pointer;font-weight:700;">' +
            '<input type="checkbox" id="allow-code-copy" ' + (allowCopy ? 'checked' : '') + ' onchange="Admin.toggleCodeCopy(this.checked)" style="width:20px;height:20px;">' +
            'Allow Copy' +
          '</label>' +
        '</div>' +
        '<p class="text-sm text-muted mt-3">Tip: turn this ON when you want students to practice by pasting into their own editor. Turn OFF during exams or if you want to reduce content theft.</p>' +
      '</div>';
  },

  toggleCodeCopy: async function(enabled) {
    try {
      Utils.showLoading(enabled ? 'Enabling code copy...' : 'Disabling code copy...');
      await db.collection('platform_settings').doc('general').set({
        allowCodeCopy: !!enabled,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedBy: (Auth.currentUser && Auth.currentUser.uid) || null
      }, { merge: true });
      if (window.Protect) {
        Protect.copyAllowed = !!enabled;
        Protect.applyCopyButtons();
        Protect.applySelectionCss();
      }
      Utils.hideLoading();
      Utils.showToast(enabled ? '✅ Students can now copy code' : '🔒 Code copying disabled', 'success');
      var label = document.getElementById('copy-status-label');
      if (label) label.textContent = enabled ? '✅ Code copying is ENABLED' : '🔒 Code copying is DISABLED';
    } catch(e) {
      Utils.hideLoading();
      Utils.showToast('Error: ' + e.message, 'error');
    }
  },

  renderStorage: async function(container) {
    try {
      Utils.showLoading('Counting...');
      var r = await Promise.all([db.collection('discussions').get(),db.collection('assignments').get(),db.collection('notifications').get(),db.collection('submissions').get()]);
      Utils.hideLoading();
      var d=r[0].size, a=r[1].size, n=r[2].size, s=r[3].size;
      container.innerHTML =
        '<div class="admin-topbar"><h1>🗑️ Storage Management</h1></div>'+
        '<p style="color:var(--text-muted);margin-bottom:20px;">Clear old data to manage storage. Deleted data cannot be recovered.</p>'+
        '<div class="card" style="margin-bottom:12px;"><div class="flex-between" style="flex-wrap:wrap;gap:8px;"><div><strong>💬 Discussions</strong><br><span style="font-size:13px;color:var(--text-muted);">'+d+' messages</span></div><button class="btn btn-danger btn-sm" onclick="Admin.clearCollection(\'discussions\',\'discussion messages\')">🗑️ Clear All</button></div></div>'+
        '<div class="card" style="margin-bottom:12px;"><div class="flex-between" style="flex-wrap:wrap;gap:8px;"><div><strong>📋 Assignments</strong><br><span style="font-size:13px;color:var(--text-muted);">'+a+' assignments</span></div><button class="btn btn-danger btn-sm" onclick="Admin.clearCollection(\'assignments\',\'assignments\')">🗑️ Clear All</button></div></div>'+
        '<div class="card" style="margin-bottom:12px;"><div class="flex-between" style="flex-wrap:wrap;gap:8px;"><div><strong>🔔 Notifications</strong><br><span style="font-size:13px;color:var(--text-muted);">'+n+' notifications</span></div><button class="btn btn-danger btn-sm" onclick="Admin.clearCollection(\'notifications\',\'notifications\')">🗑️ Clear All</button></div></div>'+
        '<div class="card" style="margin-bottom:12px;"><div class="flex-between" style="flex-wrap:wrap;gap:8px;"><div><strong>📊 Submissions</strong><br><span style="font-size:13px;color:var(--text-muted);">'+s+' quiz submissions</span></div><button class="btn btn-danger btn-sm" onclick="Admin.clearCollection(\'submissions\',\'submissions\')">🗑️ Clear All</button></div></div>'+
        '<div style="background:rgba(229,62,62,0.06);border:1px solid rgba(229,62,62,0.2);border-radius:8px;padding:14px;text-align:center;"><p style="color:var(--danger);font-size:13px;font-weight:600;">⚠️ Deleted data cannot be recovered!</p></div>';
    } catch(e) { Utils.hideLoading(); container.innerHTML='<div class="card text-center" style="padding:48px;">Error: '+e.message+'</div>'; }
  },

  clearCollection: async function(name, label) {
    if (!(await Utils.confirm('Delete ALL '+label+'? This cannot be undone.','Clear data',{okText:'Delete all'}))) return;
    try {
      Utils.showLoading('Deleting '+label+'...');
      var snap = await db.collection(name).get();
      var batch = db.batch();
      var count = 0;
      snap.forEach(function(d) { batch.delete(d.ref); count++; });
      await batch.commit();
      Utils.hideLoading();
      Utils.showToast('🗑️ '+count+' '+label+' deleted','success');
      this.showSection('storage');
    } catch(e) { Utils.hideLoading(); Utils.showToast('Error: '+e.message,'error'); }
  },


  // ========== ASSIGNMENT GRADING ==========
  renderAssignmentGrading: async function(c) {
    try {
      c.innerHTML = '<div class="admin-topbar"><h1><span data-icon="edit"></span> Grade Work</h1></div><div class="card text-center" style="padding:40px;"><div class="spinner" style="margin:0 auto 12px;"></div><p class="text-muted">Loading submissions...</p></div>';
      if (window.Utils && Utils.icon) {
        var ic = c.querySelectorAll('[data-icon]');
        for (var ii=0;ii<ic.length;ii++) ic[ii].innerHTML = Utils.icon(ic[ii].getAttribute('data-icon'), 18);
      }

      var arr = [];
      try {
        var snap = await db.collection('assignment_submissions').get();
        snap.forEach(function(d){ arr.push({id:d.id, data:d.data(), _col:'assignment_submissions'}); });
      } catch(e1) { console.error(e1); }
      try {
        var snap2 = await db.collection('project_submissions').get();
        snap2.forEach(function(d){
          var x = d.data() || {};
          arr.push({
            id:d.id,
            data: Object.assign({}, x, {
              assignmentTitle: x.topic || x.lessonDay || x.assignmentTitle || 'Lesson Project',
              course: x.course || x.category || ''
            }),
            _col:'project_submissions'
          });
        });
      } catch(e2) { console.error(e2); }

      arr.sort(function(a,b){
        return ((b.data.createdAt&&b.data.createdAt.seconds)||0) - ((a.data.createdAt&&a.data.createdAt.seconds)||0);
      });
      Admin._gradingItems = arr;

      if (!arr.length) {
        c.innerHTML =
          '<div class="admin-topbar"><h1><span data-icon="edit"></span> Grade Work</h1></div>' +
          '<div class="card text-center" style="padding:48px;">' +
          '<div class="icon-badge lg" style="margin:0 auto 12px;background:rgba(168,85,247,0.12);color:var(--primary);" data-icon="assignment"></div>' +
          '<p class="text-muted">No assignment or project submissions yet.</p>' +
          '<p class="text-sm text-muted">When students submit from Assignments or Lesson projects, they appear here.</p></div>';
        Admin._hydrateAdminIcons(c);
        return;
      }

      var html = '<div class="admin-topbar"><h1><span data-icon="edit"></span> Grade Work ('+arr.length+')</h1>' +
        '<select class="form-control" id="grade-filter" style="width:auto;">' +
          '<option value="all">All</option><option value="submitted">Pending</option><option value="graded">Graded</option>' +
        '</select></div><div id="grade-list">';

      for (var i=0;i<arr.length;i++) {
        var s = arr[i].data || {};
        var graded = !!(s.grade || s.gradeStatus === 'graded' || s.status === 'graded');
        var codePreview = '';
        if (s.code) {
          if (typeof s.code === 'object') {
            if (s.code.mode === 'web' || s.code.html != null) {
              codePreview = (s.code.html||'') + '\n\n' + (s.code.css||'') + '\n\n' + (s.code.js||'');
            } else {
              codePreview = s.code.code || s.code.python || JSON.stringify(s.code);
            }
          } else codePreview = String(s.code);
        }
        if (codePreview.length > 1000) codePreview = codePreview.slice(0,1000) + '\n...';
        var sid = arr[i].id;
        var col = arr[i]._col;
        html +=
          '<div class="card mb-2 grade-item" data-status="'+(graded?'graded':'submitted')+'">' +
            '<div class="flex-between" style="flex-wrap:wrap;gap:8px;">' +
              '<div>' +
                '<div><strong>'+Utils.escapeHtml(s.userName||'Student')+'</strong> <span class="text-sm text-muted">'+Utils.escapeHtml(s.userEmail||'')+'</span></div>' +
                '<div class="text-sm mt-1"><span class="badge badge-primary">'+Utils.escapeHtml(s.course||'Course')+'</span> ' +
                Utils.escapeHtml(s.assignmentTitle || s.title || 'Submission') + '</div>' +
                '<div class="text-sm text-muted mt-1">'+(s.createdAt&&s.createdAt.seconds?new Date(s.createdAt.seconds*1000).toLocaleString():'')+'</div>' +
              '</div>' +
              '<div>'+(graded ? '<span class="badge badge-success">Grade: '+Utils.escapeHtml(String(s.grade))+'</span>' : '<span class="badge badge-warning">Pending</span>')+'</div>' +
            '</div>' +
            (s.notes ? '<div class="note-box mt-2">'+Utils.escapeHtml(s.notes)+'</div>' : '') +
            (s.code ? '<div class="mt-2"><button type="button" class="btn btn-outline btn-sm btn-round" onclick="Admin.previewSubmission(\''+sid+'\')"><span data-icon="external"></span> View Full Code &amp; Preview</button></div>' : '<div class="text-sm text-muted mt-1">No code attached</div>') +
            '<div class="mt-2">' +
              '<label class="text-sm" style="font-weight:700;">Teacher feedback</label>' +
              '<textarea class="form-control mt-1" id="fb-'+sid+'" rows="2" placeholder="Feedback to student...">'+Utils.escapeHtml(s.feedback||'')+'</textarea>' +
              '<div class="grade-actions mt-2" style="display:flex;flex-wrap:wrap;gap:8px;">' +
                ['A','B','C','D','F'].map(function(g){
                  return '<button type="button" class="btn '+(s.grade===g?'btn-primary':'btn-outline')+' btn-sm btn-round" data-grade="'+g+'" data-col="'+col+'" data-id="'+sid+'">'+g+'</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>';
      }
      html += '</div>';
      c.innerHTML = html;
      Admin._hydrateAdminIcons(c);

      var fil = document.getElementById('grade-filter');
      if (fil) fil.addEventListener('change', function(){
        var v = fil.value;
        var items = document.querySelectorAll('.grade-item');
        for (var i=0;i<items.length;i++) {
          var st = items[i].getAttribute('data-status');
          items[i].style.display = (v==='all' || v===st) ? '' : 'none';
        }
      });

      var gradeBtns = c.querySelectorAll('[data-grade]');
      for (var b=0;b<gradeBtns.length;b++) {
        gradeBtns[b].addEventListener('click', function(){
          Admin.gradeSubmission(this.getAttribute('data-col'), this.getAttribute('data-id'), this.getAttribute('data-grade'));
        });
      }
    } catch(e) {
      console.error(e);
      c.innerHTML = '<div class="card text-center" style="padding:40px;">Error loading grading: '+Utils.escapeHtml(e.message)+'</div>';
    }
  },


  _gradingItems: [],

  previewSubmission: function(id) {
    var item = null;
    for (var i=0;i<this._gradingItems.length;i++) {
      if (this._gradingItems[i].id === id) item = this._gradingItems[i].data;
    }
    if (!item) return;

    var root = Utils._ensureModalRoot();
    var overlay = document.createElement('div');
    overlay.className = 'ui-modal-overlay show';
    overlay.style.alignItems = 'stretch';
    overlay.style.padding = '20px';

    var html =
      '<div class="ui-modal" style="width:100%;max-width:1200px;display:flex;flex-direction:column;padding:20px;height:100%;text-align:left;">' +
        '<div class="flex-between mb-3" style="flex-wrap:wrap;gap:12px;">' +
          '<div>' +
            '<h2 style="margin:0;">' + Utils.escapeHtml(item.assignmentTitle || item.topic || 'Submission') + '</h2>' +
            '<div class="text-sm text-muted">Student: <strong>' + Utils.escapeHtml(item.userName || 'Student') + '</strong></div>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-round" id="close-preview-btn"><span data-icon="x"></span> Close Preview</button>' +
        '</div>' +
        '<div id="admin-preview-lab" style="flex:1;min-height:0;margin-bottom:12px;"></div>' +
      '</div>';
    overlay.innerHTML = html;
    root.appendChild(overlay);

    if (window.hydrateIcons) window.hydrateIcons(overlay);
    else if (Admin._hydrateAdminIcons) Admin._hydrateAdminIcons(overlay);

    document.getElementById('close-preview-btn').addEventListener('click', function() {
      overlay.classList.add('closing');
      setTimeout(function(){ if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 180);
    });

    var mode = CodeEditor.modeForCourse(item.course || 'HTML');
    var opts = {
      id: 'admin_preview_' + id,
      mode: mode,
      height: '100%',
      showRun: true,
      showCopy: true,
      readonly: true // ensure admin doesn't accidentally edit
    };

    if (item.code) {
      if (typeof item.code === 'object') {
        opts.html = item.code.html || '';
        opts.css = item.code.css || '';
        opts.js = item.code.js || '';
        opts.python = item.code.python || '';
        opts.terminal = item.code.terminal || '';
      } else {
        opts.code = String(item.code);
        if (mode === 'js') opts.js = opts.code;
        else if (mode === 'python') opts.python = opts.code;
        else opts.html = opts.code;
      }
    } else {
      opts.html = '<!-- No code submitted -->';
    }

    try {
      CodeEditor.mount(document.getElementById('admin-preview-lab'), opts);
    } catch(e) { console.error('preview mount', e); }
  },

  gradeSubmission: async function(col, id, grade) {
    try {
      var fbEl = document.getElementById('fb-'+id);
      var feedback = fbEl ? fbEl.value.trim() : '';
      Utils.showLoading('Saving grade...');
      var ref = db.collection(col).doc(id);
      var doc = await ref.get();
      var data = doc.exists ? (doc.data()||{}) : {};
      await ref.set({
        grade: grade,
        feedback: feedback,
        gradeStatus: 'graded',
        status: 'graded',
        gradedAt: firebase.firestore.FieldValue.serverTimestamp(),
        gradedBy: (Auth.currentUser && Auth.currentUser.uid) || null
      }, { merge: true });

      if (data.userId) {
        var adminName = (Auth.userProfile && Auth.userProfile.displayName) || 'Admin';
        await db.collection('notifications').add({
          userId: data.userId,
          type: 'grade',
          title: 'Assignment graded: ' + grade,
          message: 'Your submission for "' + (data.assignmentTitle || data.topic || 'Assignment') + '" was graded ' + grade + '.' + (feedback ? ('\nFeedback: ' + feedback) : ''),
          sentBy: adminName,
          status: 'unread',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      Utils.hideLoading();
      Utils.showToast('Graded ' + grade, 'success');
      this.showSection('grading');
    } catch(e) {
      Utils.hideLoading();
      Utils.showToast('Error: ' + e.message, 'error');
    }
  },

  _hydrateAdminIcons: function(root) {
    root = root || document;
    if (!window.Utils || !Utils.icon) return;
    var nodes = root.querySelectorAll('[data-icon]');
    for (var i=0;i<nodes.length;i++) {
      var n = nodes[i].getAttribute('data-icon');
      if (n) nodes[i].innerHTML = Utils.icon(n, nodes[i].classList.contains('nav-icon') || nodes[i].classList.contains('stat-icon') ? 18 : 16);
    }
  },

  toggleSidebar: function() {
    var s = document.querySelector('.admin-sidebar');
    if (s) s.classList.toggle('show');
  }
};
