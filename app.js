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
// 1. محاكي الامتحان النهائي الشامل (Final Exam Simulator)
var examQuestions = [];
var userAnswers = {};

function startFinalExam() {
    examQuestions = [];
    userAnswers = {};
    // جمع جميع الأسئلة من الوحدات الثمانية
    for (var m = 1; m <= 8; m++) {
        if (allModules[m] && allModules[m].quiz) {
            allModules[m].quiz.forEach(function(q) {
                examQuestions.push({ mod: m, q: q.q, opts: q.opts, ans: q.ans });
            });
        }
    }
    // خلط الأسئلة عشوائياً واختيار 10 أسئلة
    examQuestions.sort(function() { return 0.5 - Math.random(); });
    examQuestions = examQuestions.slice(0, 10);

    var html = '';
    examQuestions.forEach(function(item, idx) {
        html += '<div class="quiz-box">';
        html += '<span class="mod-num">من الوحدة ' + item.mod + '</span>';
        html += '<p style="font-weight:bold; margin-bottom:10px;">س' + (idx + 1) + ': ' + item.q + '</p>';
        item.opts.forEach(function(opt, oIdx) {
            html += '<button id="ex-btn-' + idx + '-' + oIdx + '" class="quiz-option" onclick="selectExamOpt(' + idx + ',' + oIdx + ')">' + opt + '</button>';
        });
        html += '</div>';
    });

    html += '<button class="btn btn-primary" style="width:100%; padding:14px; font-size:1rem;" onclick="submitFinalExam()">إنهاء الامتحان وعرض النتيجة النهائية 🏆</button>';
    html += '<div id="examResultBox" style="margin-top:20px;"></div>';
    document.getElementById('examContainer').innerHTML = html;
}

function selectExamOpt(qIdx, oIdx) {
    userAnswers[qIdx] = oIdx;
    for (var i = 0; i < 4; i++) {
        var b = document.getElementById('ex-btn-' + qIdx + '-' + i);
        if (b) {
            b.style.borderColor = (i === oIdx) ? '#00d9f5' : '#1e2d52';
            b.style.backgroundColor = (i === oIdx) ? 'rgba(0, 217, 245, 0.15)' : '#111c3a';
        }
    }
}

function submitFinalExam() {
    var score = 0;
    examQuestions.forEach(function(item, idx) {
        if (userAnswers[idx] === item.ans) score++;
    });
    var pct = Math.round((score / examQuestions.length) * 100);
    var status = pct >= 70 ? '🎉 ناجح! مستواك ممتاز وجاهز لاختبار سيسكو.' : '⚠️ تحتاج لمراجعة بعض الوحدات ثم المحاولة مرة أخرى.';
    var color = pct >= 70 ? '#00f5a0' : '#ffb703';

    document.getElementById('examResultBox').innerHTML = 
        '<div class="step-box" style="border-color:' + color + '; text-align:center;">' +
        '<h3 style="color:' + color + '; font-size:1.4rem;">النتيجة النهائية: ' + score + ' من ' + examQuestions.length + ' (' + pct + '%)</h3>' +
        '<p style="margin-top:10px; font-weight:bold;">' + status + '</p>' +
        '<button class="btn btn-secondary" style="margin-top:15px;" onclick="startFinalExam()">إعادة الامتحان بأسئلة جديدة ↻</button>' +
        '</div>';
}

// 2. مختبر محاكاة الجدار الناري (Firewall Simulator)
function testFirewall() {
    var port = document.getElementById('fwPort').value;
    var action = document.getElementById('fwAction').value;
    var res = document.getElementById('fwResult');
    
    var portInfo = {
        "80": { name: "HTTP (تصفح الويب غير المشفر)", safe: false },
        "443": { name: "HTTPS (تصفح الويب الآمن)", safe: true },
        "22": { name: "SSH (التحكم الآمن عن بُعد)", safe: true },
        "23": { name: "Telnet (التحكم غير المشفر - خطير جداً)", safe: false },
        "3389": { name: "RDP (سطح المكتب البعيد)", safe: false }
    };

    var info = portInfo[port];
    if (action === "allow" && info.safe) {
        res.innerHTML = '✅ <strong>قرار سليم:</strong> تم السماح لبروتوكول ' + info.name + '. هذا المنفذ مشفر وآمن للاستخدام الضروري.';
    } else if (action === "allow" && !info.safe) {
        res.innerHTML = '🚨 <strong>تحذير أمني خطير:</strong> لقد فتحت منفذ ' + info.name + '! هذا يعرض الشبكة للتنصت والاختراق. يُنصح بحظره فوراً.';
    } else if (action === "block" && !info.safe) {
        res.innerHTML = '🛡️ <strong>حماية ممتازة:</strong> تم حظر منفذ ' + info.name + ' بنجاح، وبذلك أغلقت ثغرة شائعة أمام المهاجمين.';
    } else {
        res.innerHTML = '⚠️ <strong>تنبيه تشغيلي:</strong> لقد حظرت منفذ ' + info.name + '، هذا سيمنع الهجمات لكنه قد يعطل خدمات شرعية يحتاجها المستخدمون.';
    }
}
window.addEventListener('DOMContentLoaded', function() {
    var savedName = localStorage.getItem('cyber_student_name');
    if (savedName) {
        showLoggedInState(savedName);
    }
});

function loginStudent() {
    var name = document.getElementById('studentNameInput').value.trim();
    var email = document.getElementById('studentEmailInput').value.trim();
    if (!name || !email) {
        alert('الرجاء إدخال الاسم الكامل والبريد الإلكتروني للمتابعة.');
        return;
    }
    localStorage.setItem('cyber_student_name', name);
    localStorage.setItem('cyber_student_email', email);
    showLoggedInState(name);
}

function showLoggedInState(name) {
    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('studentBadge').style.display = 'block';
    document.getElementById('displayStudentName').innerText = name;
}

function loginStudent() {
    var name = document.getElementById('studentNameInput').value.trim();
    var email = document.getElementById('studentEmailInput').value.trim();
    if (!name || !email) {
        alert('الرجاء إدخال الاسم الكامل والبريد الإلكتروني للمتابعة.');
        return;
    }

    localStorage.setItem('cyber_student_name', name);
    localStorage.setItem('cyber_student_email', email);
    showLoggedInState(name);

    fetch("https://web3forms.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
            access_key: "cad2e7da-673d-46ff-b201-6a438f5fc610",
            subject: "طالب جديد سجل الدخول في أكاديمية السايبر!",
            Student_Name: name,
            Student_Email_Or_ID: email,
            Login_Time: new Date().toLocaleString()
        })
    });
}

// نهاية ملف app.js
