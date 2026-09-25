// ============================================
// 🔒 SOURCE CODE PROTECTION
// Blocks right-click, view-source shortcuts, etc.
// Code copying is controlled by admin setting:
//   platform_settings/general.allowCodeCopy
// ============================================

var Protect = {
  copyAllowed: false, // default OFF — admin must enable
  _loaded: false,
  isAdminUser: function() {
    try { return !!(window.Auth && Auth.isAdmin && Auth.isAdmin()); } catch (e) { return false; }
  },
  canCopy: function() { return !!(this.copyAllowed || this.isAdminUser()); },

  init: function() {
    this._bindGuards();
    this.loadSettings();
  },

  loadSettings: async function() {
    try {
      this._settingsTries = (this._settingsTries || 0) + 1;
      if (typeof db === 'undefined') {
        // retry shortly — firebase may not be ready (max ~8s)
        if (this._settingsTries < 12) {
          var self = this;
          setTimeout(function() { self.loadSettings(); }, 700);
        }
        return;
      }
      var doc = await db.collection('platform_settings').doc('general').get();
      if (doc.exists) {
        var d = doc.data() || {};
        this.copyAllowed = d.allowCodeCopy === true;
      } else {
        this.copyAllowed = false;
      }
      this._loaded = true;
      this.applyCopyButtons();
      this.applySelectionCss();
    } catch (e) {
      this.copyAllowed = false;
      this._loaded = true;
      this.applyCopyButtons();
      this.applySelectionCss();
    }
  },

  applyCopyButtons: function() {
    var btns = document.querySelectorAll('.ce-copy-btn, [data-copy-code], .copy-code-btn');
    for (var i = 0; i < btns.length; i++) {
      if (this.copyAllowed) {
        btns[i].disabled = false;
        btns[i].classList.remove('copy-disabled');
        btns[i].title = 'Copy code';
      } else {
        btns[i].disabled = true;
        btns[i].classList.add('copy-disabled');
        btns[i].title = 'Copying disabled by admin';
      }
    }
    // Lesson code blocks: show/hide copy buttons
    var lessonCopy = document.querySelectorAll('.code-copy-btn, .mini-project-copy-btn');
    for (var j = 0; j < lessonCopy.length; j++) {
      var btn = lessonCopy[j];
      if (btn.classList.contains('mini-project-copy-btn')) {
        btn.style.display = (this.isAdminUser && this.isAdminUser() || this.copyAllowed) ? '' : 'none';
      } else {
        btn.style.display = (this.canCopy ? this.canCopy() : this.copyAllowed) ? '' : 'none';
      }
    }
  },

  applySelectionCss: function() {
    var style = document.getElementById('protect-select-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'protect-select-style';
      document.head.appendChild(style);
    }
    if (this.copyAllowed) {
      // Allow selecting code blocks / editor when copy is on
      style.textContent =
        'body{-webkit-user-select:none;-moz-user-select:none;user-select:none;}' +
        'input,textarea,select,pre,code,.ce-code,.ce-root,.explanation-content pre,.explanation-content code{-webkit-user-select:text;-moz-user-select:text;user-select:text;}';
    } else {
      style.textContent =
        'body{-webkit-user-select:none;-moz-user-select:none;user-select:none;}' +
        'input,textarea,select,.ce-code{-webkit-user-select:text;-moz-user-select:text;user-select:text;}';
    }
  },

  _bindGuards: function() {
    var self = this;

    document.addEventListener('contextmenu', function(e) {
      // Allow right-click inside code editor textareas when copy allowed
      if (self.copyAllowed && e.target && (e.target.tagName === 'TEXTAREA' || e.target.closest && e.target.closest('.ce-root'))) {
        return true;
      }
      e.preventDefault();
      return false;
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'F12' || e.keyCode === 123) { e.preventDefault(); return false; }
      if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) { e.preventDefault(); return false; }
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
        e.preventDefault(); return false;
      }
      if (e.ctrlKey && (e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) {
        e.preventDefault(); return false;
      }
      // Block Ctrl+C unless copy allowed or inside input/textarea
      if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (self.copyAllowed) return true;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
        e.preventDefault();
        return false;
      }
    });

    document.addEventListener('selectstart', function(e) {
      var tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (self.copyAllowed) {
        if (e.target.closest && (e.target.closest('pre') || e.target.closest('code') || e.target.closest('.ce-root') || e.target.closest('.explanation-content') || e.target.closest('#mini-project-box') || e.target.closest('.mini-project-box'))) {
          return true;
        }
      }
      // Always allow selecting inside editor textareas
      if (e.target.closest && e.target.closest('.ce-root')) return true;
      e.preventDefault();
      return false;
    });

    document.addEventListener('dragstart', function(e) {
      e.preventDefault();
      return false;
    });

    document.addEventListener('copy', function(e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
      if (self.copyAllowed) {
        // allow copy from code regions
        return true;
      }
      e.preventDefault();
      return false;
    });

    document.addEventListener('cut', function(e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
      if (self.copyAllowed) return true;
      e.preventDefault();
      return false;
    });
  }
};

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() { Protect.init(); });
} else {
  Protect.init();
}
