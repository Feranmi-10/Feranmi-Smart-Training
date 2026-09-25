// ============================================
// AUTH MODULE — Feranmi Smart Learning Platform
// Supports: register (pending approval), login, admin verification
// ============================================

var Auth = {
  currentUser: null,
  userProfile: null,

  init: function() {
    auth.onAuthStateChanged(async function(user) {
      Auth.currentUser = user;
      if (user) {
        await Auth.loadUserProfile(user.uid);
        Auth.updateNavbar();
      } else {
        Auth.userProfile = null;
        Auth.updateNavbar();
      }
    });
  },

  register: async function(email, password, displayName, avatarFile) {
    try {
      Utils.showLoading('Creating your account...');
      var cred = await auth.createUserWithEmailAndPassword(email, password);
      var user = cred.user;
      await user.updateProfile({ displayName: displayName });

      // Send email verification (prevents fake emails)
      var isFirstAdmin = email.toLowerCase().trim() === FIRST_ADMIN_EMAIL.toLowerCase().trim();
      if (!isFirstAdmin) {
        try { await user.sendEmailVerification(); } catch(ev) { console.log('Verification email error:', ev); }
      }
      var role = isFirstAdmin ? 'admin' : 'student';
      var status = isFirstAdmin ? 'approved' : 'pending'; // Students need admin approval

      var avatarURL = '';
      if (avatarFile) {
        avatarURL = await Auth.processAvatar(user.uid, avatarFile);
      }

      await db.collection('users').doc(user.uid).set({
        uid: user.uid,
        displayName: displayName,
        email: email,
        avatar: avatarURL,
        role: role,
        status: status, // 'pending', 'approved', 'rejected'
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        totalQuizzes: 0,
        averageScore: 0,
        bestScore: 0,
        notifications: []
      });

      // If student, create a pending notification for admin
      if (!isFirstAdmin) {
        await db.collection('admin_notifications').add({
          type: 'new_user',
          userId: user.uid,
          userName: displayName,
          userEmail: email,
          status: 'unread',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }

      Utils.hideLoading();
      Utils.showToast('Account created! ' + (isFirstAdmin ? '🔑 Admin access granted!' : '⏳ Waiting for admin approval...'), 'success');
      return user;
    } catch (error) {
      Utils.hideLoading();
      throw error;
    }
  },

  // Upload avatar to Cloudinary (free, no Firebase Storage needed)
  processAvatar: async function(uid, file) {
    try {
      var formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
      formData.append('folder', 'smart-learning/avatars');

      var response = await fetch(
        'https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/image/upload',
        { method: 'POST', body: formData }
      );
      var data = await response.json();
      if (data.secure_url) {
        return data.secure_url;
      }
      console.error('Cloudinary error:', data);
      return '';
    } catch(e) {
      console.error('Avatar upload error:', e);
      // Fallback: compress to small data URL
      return new Promise(function(resolve) {
        var reader = new FileReader();
        reader.onload = function(ev) {
          var img = new Image();
          img.onload = function() {
            var canvas = document.createElement('canvas');
            canvas.width = 80; canvas.height = 80;
            var ctx = canvas.getContext('2d');
            var min = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width-min)/2, (img.height-min)/2, min, min, 0, 0, 80, 80);
            resolve(canvas.toDataURL('image/jpeg', 0.6));
          };
          img.onerror = function() { resolve(''); };
          img.src = ev.target.result;
        };
        reader.onerror = function() { resolve(''); };
        reader.readAsDataURL(file);
      });
    }
  },

  login: async function(email, password) {
    try {
      Utils.showLoading('Signing you in...');
      var cred = await auth.signInWithEmailAndPassword(email, password);
      Utils.hideLoading();
      Utils.showToast('Welcome back! 👋', 'success');
      return cred.user;
    } catch (error) {
      Utils.hideLoading();
      throw error;
    }
  },

  logout: async function() {
    try {
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e) {}
      await auth.signOut();
      Auth.currentUser = null;
      Auth.userProfile = null;
      Utils.showToast('Logged out', 'info');
      window.location.href = 'index.html';
    } catch (e) {
      Utils.showToast('Logout failed', 'error');
    }
  },

  loadUserProfile: async function(uid) {
    try {
      // Check if user is blocked
      var blockedDoc = await db.collection('blocked_users').doc(uid).get();
      if (blockedDoc.exists) {
        Utils.showToast('Your account has been removed by the administrator.', 'error', 5000);
        await auth.signOut();
        Auth.currentUser = null;
        Auth.userProfile = null;
        window.location.href = 'login.html';
        return;
      }

      var doc = await db.collection('users').doc(uid).get();
      if (doc.exists) {
        Auth.userProfile = doc.data();
        // Auto-fix first admin
        if (Auth.currentUser.email &&
            Auth.currentUser.email.toLowerCase().trim() === FIRST_ADMIN_EMAIL.toLowerCase().trim() &&
            Auth.userProfile.role !== 'admin') {
          await db.collection('users').doc(uid).update({ role:'admin', status:'approved' });
          Auth.userProfile.role = 'admin';
          Auth.userProfile.status = 'approved';
        }
      } else {
        var isFirstAdmin = Auth.currentUser.email &&
          Auth.currentUser.email.toLowerCase().trim() === FIRST_ADMIN_EMAIL.toLowerCase().trim();
        Auth.userProfile = {
          uid:uid, displayName:Auth.currentUser.displayName||'User',
          email:Auth.currentUser.email, avatar:'',
          role:isFirstAdmin?'admin':'student',
          status:isFirstAdmin?'approved':'pending',
          totalQuizzes:0, averageScore:0, bestScore:0
        };
        await db.collection('users').doc(uid).set(Auth.userProfile);
      }
    } catch(e) { console.error('Profile load error:', e); }
  },

  isAdmin: function() {
    if (!Auth.currentUser || !Auth.userProfile) return false;
    return Auth.userProfile.role === 'admin';
  },

  isApproved: function() {
    if (!Auth.userProfile) return false;
    if (Auth.userProfile.role === 'admin') return true;
    return Auth.userProfile.status === 'approved';
  },

  isPending: function() {
    return Auth.userProfile && Auth.userProfile.status === 'pending';
  },

  updateProfile: async function(data) {
    if (!Auth.currentUser) return;
    try {
      await db.collection('users').doc(Auth.currentUser.uid).update(data);
      Auth.userProfile = Object.assign({}, Auth.userProfile, data);
    } catch(e) { console.error('Update error:', e); }
  },

  // Save quiz submission
  saveQuizResult: async function(resultData) {
    var user = Auth.currentUser || auth.currentUser;
    if (!user) return;
    try {
      var userRef = db.collection('users').doc(user.uid);
      var doc = await userRef.get();
      var ud = doc.data();
      if (!ud) {
        // User doc doesn't exist yet — create it first
        await userRef.set({
          uid: user.uid, displayName: user.displayName || 'Student',
          email: user.email || '', avatar: '', role: 'student', status: 'approved',
          totalQuizzes: 0, averageScore: 0, bestScore: 0
        });
        ud = { totalQuizzes: 0, averageScore: 0, bestScore: 0 };
      }
      var newTotal = (ud.totalQuizzes||0) + 1;
      var newAvg = (((ud.averageScore||0)*(newTotal-1)) + resultData.percentage) / newTotal;
      var newBest = Math.max(ud.bestScore||0, resultData.percentage);

      await userRef.update({
        totalQuizzes:newTotal,
        averageScore:Math.round(newAvg*100)/100,
        bestScore:newBest,
        lastQuizDate:firebase.firestore.FieldValue.serverTimestamp()
      });

      await db.collection('submissions').add({
        userId:user.uid,
        userName:(Auth.userProfile&&Auth.userProfile.displayName)||user.displayName||'Unknown',
        userEmail:user.email||'',
        category:resultData.category||'',
        lessonDay:resultData.lessonDay||'',
        score:resultData.score||0,
        total:resultData.total||0,
        percentage:resultData.percentage||0,
        grade:resultData.grade||'N/A',
        timeUsed:resultData.timeUsed||'00:00',
        type:resultData.type||'quiz', // 'quiz' or 'assignment'
        submittedAt:firebase.firestore.FieldValue.serverTimestamp()
      });
      console.log('✅ Submission saved');
    } catch(e) {
      console.error('Save error:', e);
      // Fallback: try simpler save
      try {
        await db.collection('submissions').add({
          userId: user.uid,
          userName: user.displayName || 'Unknown',
          userEmail: user.email || '',
          category: resultData.category || '',
          lessonDay: resultData.lessonDay || '',
          score: resultData.score || 0,
          total: resultData.total || 0,
          percentage: resultData.percentage || 0,
          grade: resultData.grade || 'N/A',
          timeUsed: resultData.timeUsed || '00:00',
          type: resultData.type || 'quiz',
          submittedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('✅ Submission saved (fallback)');
      } catch(e2) { console.error('Fallback save also failed:', e2); }
    }
  },

  updateNavbar: function() {
    var navLinks = document.getElementById('nav-links');
    if (!navLinks) return;
    var user = Auth.currentUser;
    var profile = Auth.userProfile;

    if (user && profile) {
      var name = profile.displayName || user.displayName || 'User';
      var avatarHTML = profile.avatar
        ? '<img src="'+profile.avatar+'" alt="avatar">'
        : '<div class="avatar-placeholder">'+Utils.getInitials(name)+'</div>';
      var adminLink = Auth.isAdmin()
        ? '<a href="admin.html"><span data-icon="admin"></span> Admin</a>'
        : '';
      var icon = (window.Utils && Utils.icon) ? Utils.icon : function(){ return ''; };
      var moon = document.body.classList.contains('dark-mode') ? 'sun' : 'moon';

      navLinks.innerHTML =
        '<a href="courses.html"><span data-icon="book"></span> Courses</a>' +
        '<a href="certification.html"><span data-icon="award"></span> Certification</a>' +
        '<a href="assignments.html" class="nav-link-with-badge"><span data-icon="assignment"></span> Assignments<span id="assign-badge" class="nav-count-badge" style="display:none;">0</span></a>' +
        '<a href="discussion.html" class="nav-link-with-badge"><span data-icon="message"></span> Discussion<span id="discuss-badge" class="nav-count-badge" style="display:none;">0</span></a>' +
        '<a href="leaderboard.html"><span data-icon="trophy"></span> Leaderboard</a>' +
        adminLink +
        '<div class="nav-divider"></div>' +
        '<button onclick="Utils.toggleDarkMode(); Auth.updateNavbar();" class="theme-toggle" id="theme-toggle" aria-label="Theme"><span data-icon="'+moon+'"></span></button>' +
        '<a href="profile.html" class="btn-icon" style="position:relative;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--bg);border:2px solid var(--border);flex-shrink:0;" title="Notifications">' +
          '<span data-icon="bell"></span>' +
          '<span id="notif-badge" class="notification-dot" style="display:none;width:16px;height:16px;font-size:9px;color:white;align-items:center;justify-content:center;top:-4px;right:-4px;"></span>' +
        '</a>' +
        '<div class="profile-dropdown">' +
          '<div class="user-avatar" onclick="Auth.toggleMenu()">'+avatarHTML+'</div>' +
          '<div class="profile-dropdown-menu" id="profile-menu">' +
            '<div class="dropdown-header">' +
              '<div style="font-weight:600;">'+Utils.escapeHtml(name)+'</div>' +
              '<div style="font-size:12px;color:var(--text-muted);">'+Utils.escapeHtml(user.email)+'</div>' +
            '</div>' +
            '<a href="profile.html"><span data-icon="user"></span> My Profile</a>' +
            '<a href="courses.html"><span data-icon="book"></span> My Courses</a>' +
            '<a href="assignments.html"><span data-icon="assignment"></span> Assignments</a>' +
            (Auth.isAdmin() ? '<a href="admin.html"><span data-icon="admin"></span> Admin Dashboard</a>' : '') +
            '<button onclick="Auth.logout()"><span data-icon="logout"></span> Logout</button>' +
          '</div>' +
        '</div>';
      if (window.hydrateIcons) hydrateIcons(navLinks);
      else if (window.Utils && Utils.icon) {
        var nodes = navLinks.querySelectorAll('[data-icon]');
        for (var i=0;i<nodes.length;i++) {
          var n = nodes[i].getAttribute('data-icon');
          if (n) nodes[i].innerHTML = Utils.icon(n, 18);
        }
      }
      // Load notification count after navbar renders
      Auth.loadNotifCount();
      Auth.loadNavBadges();
      Auth.checkAndPushNotify();
    } else {
      var moon = document.body.classList.contains('dark-mode') ? 'sun' : 'moon';
      navLinks.innerHTML =
        '<a href="courses.html"><span data-icon="book"></span> Courses</a>' +
        '<a href="certification.html"><span data-icon="award"></span> Certification</a>' +
        '<a href="assignments.html" class="nav-link-with-badge"><span data-icon="assignment"></span> Assignments<span id="assign-badge" class="nav-count-badge" style="display:none;">0</span></a>' +
        '<a href="discussion.html" class="nav-link-with-badge"><span data-icon="message"></span> Discussion<span id="discuss-badge" class="nav-count-badge" style="display:none;">0</span></a>' +
        '<a href="leaderboard.html"><span data-icon="trophy"></span> Leaderboard</a>' +
        '<div class="nav-divider"></div>' +
        '<button onclick="Utils.toggleDarkMode(); Auth.updateNavbar();" class="theme-toggle" id="theme-toggle" aria-label="Theme"><span data-icon="'+moon+'"></span></button>' +
        '<a href="login.html" class="btn btn-outline btn-sm btn-round"><span data-icon="login"></span> Login</a>' +
        '<a href="register.html" class="btn btn-primary btn-sm btn-round"><span data-icon="user"></span> Sign Up</a>' +
        '<a href="admin-login.html" class="btn btn-ghost btn-sm btn-round"><span data-icon="admin"></span> Admin</a>';
      if (window.hydrateIcons) hydrateIcons(navLinks);
      else if (window.Utils && Utils.icon) {
        var nodes = navLinks.querySelectorAll('[data-icon]');
        for (var i=0;i<nodes.length;i++) {
          var n = nodes[i].getAttribute('data-icon');
          if (n) nodes[i].innerHTML = Utils.icon(n, 18);
        }
      }
    }
  },

  // Load and show notification count badge

  // Nav badges: assignments count + unread discussion messages
  loadNavBadges: async function() {
    try {
      var user = auth.currentUser;
      // Assignments badge = open assignments count
      var aCount = 0;
      try {
        var aSnap = await db.collection('assignments').get();
        aCount = aSnap.size || 0;
      } catch (e) {}
      Auth._setNavBadge('assign-badge', aCount);

      // Discussion unread = messages newer than last seen
      var dCount = 0;
      try {
        var lastSeen = 0;
        try {
          var key = 'discussion_last_seen_' + (user ? user.uid : 'guest');
          lastSeen = parseInt(localStorage.getItem(key) || '0', 10) || 0;
        } catch (e2) {}
        var dSnap = await db.collection('discussions').get();
        dSnap.forEach(function(doc) {
          var d = doc.data() || {};
          var ts = d.createdAt && d.createdAt.seconds ? d.createdAt.seconds * 1000 : 0;
          // also ignore own messages for unread feel
          if (ts > lastSeen) {
            if (user && d.userId && d.userId === user.uid) return;
            dCount++;
          }
        });
      } catch (e3) {}
      Auth._setNavBadge('discuss-badge', dCount);
    } catch (e) {
      console.error('loadNavBadges', e);
    }
  },

  _setNavBadge: function(id, count) {
    var el = document.getElementById(id);
    if (!el) return;
    count = count || 0;
    if (count > 0) {
      el.style.display = 'inline-flex';
      el.textContent = count > 99 ? '99+' : String(count);
    } else {
      el.style.display = 'none';
      el.textContent = '';
    }
  },

  markDiscussionsSeen: function() {
    try {
      var user = auth.currentUser;
      var key = 'discussion_last_seen_' + (user ? user.uid : 'guest');
      localStorage.setItem(key, String(Date.now()));
      Auth._setNavBadge('discuss-badge', 0);
    } catch (e) {}
  },

  loadNotifCount: async function() {
    var user = auth.currentUser;
    if (!user) return;
    try {
      var snap = await db.collection('notifications').where('userId','==',user.uid).where('status','==','unread').get();
      var badge = document.getElementById('notif-badge');
      if (badge) {
        if (snap.size > 0) {
          badge.style.display = 'flex';
          badge.textContent = snap.size > 9 ? '9+' : snap.size;
        } else {
          badge.style.display = 'none';
        }
      }
    } catch(e) {}
  },

  checkAndPushNotify: async function() {
    var user = auth.currentUser;
    if (!user) return;
    try {
      var snap = await db.collection('notifications').where('userId','==',user.uid).where('status','==','unread').get();
      if (snap.size > 0) {
        var latest = null;
        var gradeMsgs = [];
        snap.forEach(function(d) {
          var data = d.data();
          if (data.type === 'grade') gradeMsgs.push({ id: d.id, data: data });
          if (!latest || (data.createdAt && (!latest.createdAt || data.createdAt.seconds > latest.createdAt.seconds))) {
            latest = data;
          }
        });
        
        // Interactive popup for grades
        if (gradeMsgs.length > 0) {
          var msg = gradeMsgs[0].data;
          var msgId = gradeMsgs[0].id;
          if (window.Utils && Utils.alert) {
            // mark read
            db.collection('notifications').doc(msgId).update({status: 'read'}).catch(function(){});
            Utils.alert(msg.message, '📝 Assignment Graded!', 'success');
          }
        } else if (latest) {
          if (Utils.sendPushNotification) Utils.sendPushNotification(latest.title, latest.message);
        }
      }
    } catch(e) {}
  },

  toggleMenu: function() {
    var menu = document.getElementById('profile-menu');
    if (menu) menu.classList.toggle('show');
    document.addEventListener('click', function handler(e) {
      if (!e.target.closest('.profile-dropdown')) {
        if (menu) menu.classList.remove('show');
        document.removeEventListener('click', handler);
      }
    });
  },

  resetPassword: async function(email) {
    try {
      Utils.showLoading('Sending reset email...');
      await auth.sendPasswordResetEmail(email);
      Utils.hideLoading();
      Utils.showToast('Password reset email sent! 📧', 'success');
    } catch(e) { Utils.hideLoading(); throw e; }
  },

  // Google Sign-In
  loginWithGoogle: async function() {
    try {
      Utils.showLoading('Signing in with Google...');
      var provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      var result;
      try {
        result = await auth.signInWithPopup(provider);
      } catch (popupErr) {
        if (popupErr && (popupErr.code === 'auth/popup-blocked' || popupErr.code === 'auth/cancelled-popup-request' || popupErr.code === 'auth/operation-not-supported-in-this-environment')) {
          Utils.hideLoading();
          Utils.showToast('Popup blocked — redirecting to Google…', 'info');
          await auth.signInWithRedirect(provider);
          return null;
        }
        throw popupErr;
      }
      var user = result.user;
      var doc = await db.collection('users').doc(user.uid).get();
      if (!doc.exists) {
        var isFirstAdmin = user.email && user.email.toLowerCase().trim() === FIRST_ADMIN_EMAIL.toLowerCase().trim();
        await db.collection('users').doc(user.uid).set({
          uid: user.uid,
          displayName: user.displayName || 'Google User',
          email: user.email,
          avatar: user.photoURL || '',
          role: isFirstAdmin ? 'admin' : 'student',
          status: isFirstAdmin ? 'approved' : 'pending',
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          totalQuizzes: 0, averageScore: 0, bestScore: 0
        });
        if (!isFirstAdmin) {
          try {
            await db.collection('admin_notifications').add({
              type: 'new_user', userId: user.uid, userName: user.displayName || 'Google User',
              userEmail: user.email, status: 'unread',
              createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
          } catch(e) {}
        }
      }
      await Auth.loadUserProfile(user.uid);
      Utils.hideLoading();
      Utils.showToast('Welcome, ' + (user.displayName || 'User') + '! 👋', 'success');
      return user;
    } catch (error) {
      Utils.hideLoading();
      console.error('Google sign-in error:', error);
      if (error && error.code === 'auth/popup-closed-by-user') return null;
      var msg = 'Google sign-in failed';
      if (error && error.code === 'auth/unauthorized-domain') msg = 'Domain not authorized. Add this site domain in Firebase Auth → Authorized domains';
      else if (error && error.code === 'auth/popup-blocked') msg = 'Popup blocked by browser. Allow popups and try again';
      else if (error && error.message) msg = 'Google sign-in failed: ' + error.message;
      Utils.showToast(msg, 'error');
      throw error;
    }
  },

  getErrorMessage: function(code) {
    var m = {
      'auth/email-already-in-use':'This email is already registered.',
      'auth/weak-password':'Password must be at least 6 characters.',
      'auth/invalid-email':'Please enter a valid email.',
      'auth/user-not-found':'No account found with this email.',
      'auth/wrong-password':'Incorrect password.',
      'auth/too-many-requests':'Too many attempts. Please wait.',
      'auth/network-request-failed':'Network error. Check your connection.',
      'auth/invalid-credential':'Invalid email or password.'
    };
    return m[code] || 'An error occurred. Please try again.';
  }
};

document.addEventListener('DOMContentLoaded', function() { Auth.init(); });
