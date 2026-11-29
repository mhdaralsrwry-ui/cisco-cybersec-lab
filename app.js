function toggleMobileMenu() { document.getElementById('sidebarMenu').classList.toggle('open'); }

const allModules = Object.assign({}, modulesPart1, modulesPart2);

function switchTab(tabId) {
    document.querySelectorAll('.section').forEach(function(sec) { sec.classList.remove('active'); });
    document.querySelectorAll('.nav-btn').forEach(function(btn) { btn.classList.remove('active'); });
    document.getElementById(tabId).classList.add('active');
    var navBtn = document.getElementById('nav-' + tabId);
    if (navBtn) navBtn.classList.add('active');
    var sb = document.getElementById('sidebarMenu');
if (sb) sb.classList.remove('open');

}

function openModule(modId) {
    var mod = allModules[modId];
    if (!mod) return;
    var html = '<div class="tool-panel"><span class="mod-num">' + mod.subtitle + '</span><h2 style="margin-bottom:20px;">' + mod.title + '</h2>';
    mod.topics.forEach(function(topic) {
        html += '<div class="step-box"><h3 style="color:var(--primary); margin-bottom:10px;">' + topic.heading + '</h3><ul style="padding-right:20px;">';
        topic.points.forEach(function(pt) { html += '<li style="margin-bottom:8px;">' + pt + '</li>'; });
        html += '</ul></div>';
    });
    html += '<div style="margin:20px 0; padding:15px; background:rgba(0,245,160,0.08); border:1px dashed var(--primary); border-radius:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;"><span>🛠️ <strong>التطبيق العملي للوحدة:</strong></span><button class="btn btn-primary" onclick="switchTab(\'' + mod.labTab + '\')">' + mod.labName + ' ←</button></div>';
    html += '<h3 style="color:var(--sec); margin:20px 0 12px;">📝 اختبار الوحدة التقييمي:</h3>';
    mod.quiz.forEach(function(qObj, qIdx) {
        html += '<div class="quiz-box"><p style="font-weight:bold; margin-bottom:8px;">س' + (qIdx + 1) + ': ' + qObj.q + '</p>';
        qObj.opts.forEach(function(opt, oIdx) {
            html += '<button class="quiz-option" onclick="answerQuiz(' + modId + ',' + qIdx + ',' + (oIdx === qObj.ans) + ', this)">' + opt + '</button>';
        });
        html += '<div id="fb-' + modId + '-' + qIdx + '" style="margin-top:10px; font-weight:bold;"></div></div>';
    });
    html += '<button class="btn btn-secondary" onclick="switchTab(\'modules\')">العودة للوحدات الثمانية</button></div>';
    document.getElementById('module-viewer').innerHTML = html;
    switchTab('module-viewer');
    window.scrollTo(0, 0);
}

function answerQuiz(modId, qIdx, isCorrect, btn) {
    var fb = document.getElementById('fb-' + modId + '-' + qIdx);
    var exp = allModules[modId].quiz[qIdx].exp;
    if (isCorrect) {
        btn.style.borderColor = '#00f5a0'; btn.style.background = 'rgba(0,245,160,0.15)';
        fb.innerHTML = '<span style="color:#00f5a0;">✔ إجابة صحيحة! ' + exp + '</span>';
    } else {
        btn.style.borderColor = '#ff4d6d'; btn.style.background = 'rgba(255,77,109,0.15)';
        fb.innerHTML = '<span style="color:#ff4d6d;">✘ إجابة خاطئة، حاول مرة أخرى!</span>';
    }
}

async function runCrypto(type) {
    var input = document.getElementById('cryptoInput').value;
    var out = document.getElementById('cryptoOutput');
    if (!input) { out.value = "أدخل نصاً أولاً."; return; }
    try {
        if (type === 'b64_enc') out.value = btoa(unescape(encodeURIComponent(input)));
        else if (type === 'b64_dec') out.value = decodeURIComponent(escape(atob(input.trim())));
        else if (type === 'hex_enc') {
            var res = [];
            for (var i = 0; i < input.length; i++) res.push(input.charCodeAt(i).toString(16).padStart(2, '0'));
            out.value = res.join(' ');
        }
        else if (type === 'rot13') out.value = input.replace(/[a-zA-Z]/g, function(c) { return String.fromCharCode((c <= "Z" ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26); });
        else if (type === 'sha256') {
            var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
            out.value = Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
        }
    } catch (e) { out.value = "صيغة النص غير صالحة!"; }
}

function analyzeCube() {
    var key = document.getElementById('cubeGoal').value + "-" + document.getElementById('cubeState').value;
    var advice = {
        "c-rest": "حماية السرية للبيانات المخزنة: استخدم تشفير الأقراص (BitLocker) وتشفير قواعد البيانات.",
        "c-transit": "حماية السرية للبيانات المنقولة: استخدم بروتوكول HTTPS (TLS) وشبكات VPN.",
        "i-rest": "ضمان النزاهة للبيانات المخزنة: احسب بصمة SHA-256 للملفات لمراقبة أي تعديل.",
        "i-transit": "ضمان النزاهة أثناء النقل: استخدم التوقيعات الرقمية ورموز HMAC.",
        "a-rest": "ضمان التوافر للبيانات المخزنة: استخدم مصفوفات RAID والنسخ الاحتياطي الدوري.",
        "a-transit": "ضمان التوافر للشبكة: استخدم موازنات الأحمال (Load Balancers) والحماية من DDoS."
    };
    document.getElementById('cubeResult').innerHTML = "💡 <strong>التوصية الأمنية:</strong><br>" + advice[key];
}

function calcUptime() {
    var pct = parseFloat(document.getElementById('uptimePct').value);
    var out = document.getElementById('uptimeResult');
    if (isNaN(pct) || pct <= 0 || pct > 100) { out.innerHTML = "أدخل نسبة صحيحة (مثل 99.999)"; return; }
    var downMinutes = (365.25 * 24 * 60) * ((100 - pct) / 100);
    out.innerHTML = "⏱️ نسبة التوافر: <strong>" + pct + "%</strong><br>أقصى وقت توقف مسموح به سنوياً: <strong style='color:var(--primary);'>" + downMinutes.toFixed(2) + " دقيقة</strong>.";
}

async function lookupIP() {
    var ip = document.getElementById('ipInput').value.trim();
    var resBox = document.getElementById('ipResult');
    resBox.innerHTML = 'جاري الفحص...';
    try {
        var response = await fetch(ip ? 'https://ipwho.is' + ip : 'https://ipwho.is');
        var data = await response.json();
        if (!data.success) { resBox.innerHTML = 'عنوان IP غير صحيح'; return; }
        resBox.innerHTML = 'IP: ' + data.ip + '<br>الدولة: ' + data.country + ' - ' + data.city + '<br>المزود: ' + data.connection.isp;
    } catch (e) { resBox.innerHTML = 'تأكد من اتصال الإنترنت.'; }
}
// نهاية ملف app.js
