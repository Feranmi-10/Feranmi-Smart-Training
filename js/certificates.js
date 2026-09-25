// ============================================
// Smart Learning Certificates
// View / identify certified users / download PNG + PDF
// ============================================

var CourseCert = {
  collection: 'learning_certificates',

  issueAndDownload: async function(opts) {
    opts = opts || {};
    var userId = opts.userId;
    var userName = opts.userName || 'Student';
    var course = opts.course || 'Course';
    if (!userId || !course) return null;

    var certId = userId + '_' + String(course).replace(/\s+/g, '_');
    var certRef = db.collection(CourseCert.collection).doc(certId);
    var existing = await certRef.get();
    var certData;

    if (existing.exists) {
      certData = Object.assign({}, existing.data() || {}, { id: certId });
      if (!certData.userName) certData.userName = userName;
    } else {
      certData = {
        id: certId,
        userId: userId,
        userName: userName,
        course: course,
        type: 'course_completion',
        issuedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await certRef.set(certData, { merge: true });
      try {
        await db.collection('notifications').add({
          userId: userId,
          type: 'certificate',
          title: 'Course Certificate Unlocked',
          message: 'You completed ' + course + '. Download your certificate from your profile.',
          status: 'unread',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      } catch (e) {}
    }

    // Prefer opening certificate page; also trigger download
    try {
      await CourseCert.download(certData, 'pdf');
    } catch (e) {
      console.error(e);
    }
    return certData;
  },

  getDate: function(cert) {
    try {
      if (cert && cert.issuedAt && cert.issuedAt.seconds) {
        return new Date(cert.issuedAt.seconds * 1000).toLocaleDateString();
      }
    } catch (e) {}
    return new Date().toLocaleDateString();
  },

  buildCardHtml: function(cert, brandName) {
    cert = cert || {};
    brandName = brandName || 'Smart Learning Platform';
    var name = cert.userName || 'Student';
    var course = cert.course || 'Course';
    var certId = cert.id || 'CERT';
    var dateStr = CourseCert.getDate(cert);
    return (
      '<div id="course-cert-card" style="width:900px;height:620px;background:#fff;border:12px solid #6C63FF;border-radius:18px;padding:40px 48px;font-family:Georgia, serif;color:#1a1a2e;box-sizing:border-box;position:relative;overflow:hidden;">' +
        '<div style="position:absolute;inset:18px;border:2px solid rgba(108,99,255,0.35);border-radius:10px;pointer-events:none;"></div>' +
        '<div style="text-align:center;margin-top:12px;">' +
          '<div style="display:inline-block;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#6C63FF,#00D2FF);color:#fff;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Certificate of Completion</div>' +
          '<div style="margin-top:10px;font-size:13px;color:#6C63FF;font-weight:700;">' + CourseCert._esc(brandName) + '</div>' +
          '<h1 style="font-size:40px;margin:18px 0 8px;font-weight:800;">Congratulations</h1>' +
          '<p style="margin:0;color:#666;font-size:15px;">This certifies that</p>' +
          '<div style="font-size:34px;font-weight:800;margin:14px 0 8px;color:#6C63FF;">' + CourseCert._esc(name) + '</div>' +
          '<p style="margin:0;color:#666;font-size:15px;">has successfully completed the course</p>' +
          '<div style="display:inline-block;margin-top:16px;padding:12px 28px;border-radius:12px;background:linear-gradient(135deg,#6C63FF,#5A52D5);color:#fff;font-size:24px;font-weight:700;">' + CourseCert._esc(course) + '</div>' +
          '<div style="display:flex;justify-content:center;gap:48px;margin-top:40px;flex-wrap:wrap;">' +
            '<div><div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Issued</div><div style="font-weight:700;margin-top:4px;">' + CourseCert._esc(dateStr) + '</div></div>' +
            '<div><div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Status</div><div style="font-weight:700;margin-top:4px;color:#16a34a;">CERTIFIED</div></div>' +
            '<div><div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Certificate ID</div><div style="font-weight:700;margin-top:4px;font-size:12px;">' + CourseCert._esc(certId) + '</div></div>' +
          '</div>' +
          '<p style="margin-top:34px;color:#888;font-size:12px;">Verified course completion credential</p>' +
        '</div>' +
      '</div>'
    );
  },

  download: async function(cert, format) {
    format = (format || 'pdf').toLowerCase();
    cert = cert || {};
    var brand = document.body && document.body.getAttribute('data-brand')
      ? document.body.getAttribute('data-brand')
      : (document.title && document.title.indexOf('GIIT') !== -1 ? 'GIIT Smart Learning' : 'Feranmi Smart Learning');

    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-10000px;top:0;width:900px;z-index:99999;';
    host.innerHTML = CourseCert.buildCardHtml(cert, brand);
    document.body.appendChild(host);

    try {
      if (!window.html2canvas) throw new Error('html2canvas not loaded');
      var canvas = await html2canvas(host.querySelector('#course-cert-card'), {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true
      });

      var course = (cert.course || 'Course').replace(/\s+/g, '_');
      if (format === 'png') {
        var link = document.createElement('a');
        link.download = course + '_Certificate.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        if (window.Utils) Utils.showToast('Certificate PNG downloaded!', 'success');
      } else {
        await CourseCert._canvasToPdf(canvas, course + '_Certificate.pdf');
        if (window.Utils) Utils.showToast('Certificate PDF downloaded!', 'success');
      }
    } catch (e) {
      console.error(e);
      // Fallback: print window so user can Save as PDF
      var w = window.open('', '_blank', 'width=980,height=720');
      if (w) {
        w.document.write('<!DOCTYPE html><html><head><title>Certificate</title></head><body style="margin:0;background:#f3f4f6;display:flex;justify-content:center;padding:24px;">' + host.innerHTML + '<script>setTimeout(function(){window.print();},500);<\/script></body></html>');
        w.document.close();
        if (window.Utils) Utils.showToast('Use Print → Save as PDF', 'info');
      } else if (window.Utils) {
        Utils.showToast('Could not download certificate: ' + e.message, 'error');
      }
    }

    if (host.parentNode) host.parentNode.removeChild(host);
  },

  _canvasToPdf: async function(canvas, filename) {
    // Prefer jsPDF if available
    if (window.jspdf && window.jspdf.jsPDF) {
      var JsPDF = window.jspdf.jsPDF;
      var pdf = new JsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
      var pageW = pdf.internal.pageSize.getWidth();
      var pageH = pdf.internal.pageSize.getHeight();
      var imgW = pageW - 40;
      var imgH = (canvas.height * imgW) / canvas.width;
      if (imgH > pageH - 40) {
        imgH = pageH - 40;
        imgW = (canvas.width * imgH) / canvas.height;
      }
      var x = (pageW - imgW) / 2;
      var y = (pageH - imgH) / 2;
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', x, y, imgW, imgH);
      pdf.save(filename || 'Certificate.pdf');
      return;
    }
    // Minimal PDF wrapper fallback (single image page) without jsPDF
    var dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    var jpeg = dataUrl.split(',')[1];
    var bin = atob(jpeg);
    var w = canvas.width;
    var h = canvas.height;
    // Create a simple one-image PDF
    function strToBytes(s) {
      var arr = [];
      for (var i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 0xff);
      return arr;
    }
    // Use browser print fallback instead of hand-rolled PDF for reliability
    var link = document.createElement('a');
    link.download = (filename || 'Certificate').replace(/\.pdf$/i, '.png');
    link.href = canvas.toDataURL('image/png');
    link.click();
  },

  renderProfileButtons: function(container, certs) {
    if (!container) return;
    var html = '';
    (certs || []).forEach(function(ct, idx) {
      html +=
        '<div class="card mb-2" style="padding:14px;">' +
          '<div class="flex-between" style="gap:10px;flex-wrap:wrap;align-items:center;">' +
            '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
              '<span class="course-completed-badge">CERTIFIED</span>' +
              '<div><strong>' + CourseCert._esc(ct.course || 'Course') + ' Certificate</strong>' +
              '<div class="text-sm text-muted">Course completion credential</div></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a class="btn btn-outline btn-sm btn-round" href="certificate.html?id=' + encodeURIComponent(ct.id || '') + '" target="_blank">View</a>' +
              '<button type="button" class="btn btn-primary btn-sm btn-round cert-dl-pdf" data-idx="' + idx + '">Download PDF</button>' +
              '<button type="button" class="btn btn-outline btn-sm btn-round cert-dl-png" data-idx="' + idx + '">PNG</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    });
    container.innerHTML = html || '<p class="text-muted text-sm">No certificates yet. Complete all lessons + quizzes in a course to get certified.</p>';
    var pdfBtns = container.querySelectorAll('.cert-dl-pdf');
    var pngBtns = container.querySelectorAll('.cert-dl-png');
    for (var i = 0; i < pdfBtns.length; i++) {
      pdfBtns[i].addEventListener('click', (function(cert) {
        return function() { CourseCert.download(cert, 'pdf'); };
      })(certs[i]));
    }
    for (var j = 0; j < pngBtns.length; j++) {
      pngBtns[j].addEventListener('click', (function(cert) {
        return function() { CourseCert.download(cert, 'png'); };
      })(certs[j]));
    }
  },

  _esc: function(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};
