const levels = [
    { imgA: "https://s.isanook.com/mv/0/ui/15/78593/img_9486_1528174515.jpg", imgB: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=600", imgB: "https://s.isanook.com/ca/0/ud/275/1378979/13026_723755437741076_8313306394135938199_n.jpg", isAi: 'a' },
    { imgA: "https://pbs.twimg.com/media/FtuydLeaYAAkBhE.jpg", imgB: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600", isAi: 'b' },
    { imgA: "https://files.gqthailand.com/uploads/men-curly-hairstyle-5.jpg", imgB: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1618151313441-bc79b11e5090?q=80&w=600", imgB: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600", isAi: 'a' }
];

const phishingLevels = [
    { senderTh: "📱 SMS: K-Bank แจ้งเตือน", senderEn: "📱 SMS: K-Bank Alert", msgTh: "บัญชีของคุณมีความเคลื่อนไหวผิดปกติ ยืนยันตัวตนที่: www.k-bunk-security.com", msgEn: "Unusual activity detected. Please verify at: www.k-bunk-security.com", isPhishing: true },
    { senderTh: "✉️ Email: มหาวิทยาลัย", senderEn: "✉️ Email: University", msgTh: "ประกาศผลสอบปลายภาค ให้นักศึกษาล็อกอินเข้าระบบเพื่อตรวจสอบเกรด", msgEn: "Final exam results out. Log in to check your grades now.", isPhishing: false },
    { senderTh: "💬 Line: Shopee แจกเงิน", senderEn: "💬 Line: Shopee Bonus", msgTh: "คุณคือผู้โชคดี! ได้รับ 10,000 บาท แอดไลน์เพื่อรับสิทธิ์!", msgEn: "Lucky winner! You won 10,000 THB. Add Line to claim now!", isPhishing: true },
    { senderTh: "✉️ Email: PEA การไฟฟ้า", senderEn: "✉️ Email: PEA Official", msgTh: "ใบเสร็จค่าไฟฟ้าออกแล้ว ตรวจสอบได้ที่แอป PEA Smart Plus", msgEn: "Electricity bill is ready. Check on PEA Smart Plus app.", isPhishing: false },
    { senderTh: "📱 SMS: Flash Express", senderEn: "📱 SMS: Flash Express", msgTh: "พัสดุค้างชำระค่าปรับ 50 บาทผ่านลิงก์: bit.ly/flash-pay", msgEn: "Parcel delivery failed. Pay 50 THB fee at: bit.ly/flash-pay", isPhishing: true }
];

let currentLevel = 0, score = 0, targetScore = levels.length; 
let timeLeft = 120, timerId = null, isProcessing = false; 
let currentLang = 'th', currentPhishingLevel = 0, phishingScore = 0;

const translations = {
    th: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "อุปกรณ์ปฏิบัติการของคุณ",
        btnMobile: "มือถือ", btnIpad: "ไอแพด",
        title: "DEEPFAKE DETECTIVE", subtitle: "ระบบวิเคราะห์ข้อมูล: ตรวจจับภาพAI",
        startBtn: "เริ่มภารกิจ", labelTime: "เวลา", labelScore: "คะแนน",
        instruction: "⚠️ คำสั่งระบบ: ภาพใดคือภาพที่ถูกสร้างโดย AI?", badgeA: "ภาพ A", badgeB: "ภาพ B",
        resSuccess: "ภารกิจสำเร็จ", resFail: "การวิเคราะห์ล้มเหลว",
        resMsgSuccess: "ยอดเยี่ยม! คุณคือสุดยอดนักสืบแห่งโลกดิจิทัล", resMsgFail: "คุณถูก AI หลอกลวงเข้าแล้ว!",
        tips: "<b>คำแนะนำ:</b> AI มักจะพลาดเรื่องรายละเอียดเล็กๆ เช่น พื้นหลังเบลอแปลกๆ หรือนิ้วมือที่ผิดรูป",
        restartBtn: "เริ่มใหม่ทั้งหมด", btnToMission2: "📱 ภารกิจที่ 2: ตรวจสอบข้อความ",
        phishTitle: "MESSAGE CHECKER", phishSubtitle: "ระบบตรวจสอบข้อความหลอกลวง", 
        phishInstruction: "⚠️ คำสั่ง: วิเคราะห์ข้อความนี้ว่า 'ปลอดภัย' หรือ 'หลอกลวง'",
        btnSafe: "🟢 ปลอดภัย", btnFake: "🔴 หลอกลวง",
        finalRankPerfect: "ระดับ: Professional", finalMsgPerfect: "คุณมีความรู้เท่าทันสื่อดิจิทัล จับผิด AI และหลบเลี่ยงกลโกงออนไลน์ได้สมบูรณ์แบบ!",
        finalRankFlawed: "ระดับ: ผู้ใช้งานทั่วไป", finalMsgFlawed: "คุณยังวิเคราะห์พลาดไปบ้าง ระวังการคลิกลิงก์ให้มากขึ้นนะ!"
    },
    en: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "SELECT OPERATING DEVICE",
        btnMobile: "PHONE", btnIpad: "IPAD",
        title: "DEEPFAKE DETECTIVE", subtitle: "DATA SYSTEM: DETECTING AI",
        startBtn: "START MISSION", labelTime: "TIME", labelScore: "SCORE",
        instruction: "⚠️ SYSTEM PROMPT: WHICH IMAGE IS AI-GENERATED?", badgeA: "IMAGE A", badgeB: "IMAGE B",
        resSuccess: "MISSION ACCOMPLISHED", resFail: "MISSION FAILED",
        resMsgSuccess: "EXCELLENT! YOU ARE THE DIGITAL GUARDIAN.", resMsgFail: "SIGNAL LOST! FAILED TO IDENTIFY TRUTH.",
        tips: "<b>Advice:</b> AI often misses micro-details like blurry backgrounds or weird fingers.",
        restartBtn: "RESTART SYSTEM", btnToMission2: "📱 Mission 2: Message Checker",
        phishTitle: "MESSAGE CHECKER", phishSubtitle: "MESSAGE INSPECTION SYSTEM", 
        phishInstruction: "⚠️ PROMPT: IS THIS MESSAGE 'SAFE' OR 'PHISHING'?",
        btnSafe: "🟢 SAFE", btnFake: "🔴 PHISHING",
        finalRankPerfect: "RANK: Professional", finalMsgPerfect: "Excellent! You exposed AI fakes and avoided scams perfectly!",
        finalRankFlawed: "RANK: General User", finalMsgFlawed: "You fell for some scams. Stay vigilant and think before you click!"
    }
};

function switchLang(lang) {
    currentLang = lang;
    document.getElementById('btn-th').classList.toggle('active', lang === 'th');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    const t = translations[lang];

    document.getElementById('title-device').innerText = t.setupTitle;
    document.getElementById('subtitle-device').innerText = t.setupSubtitle;
    document.getElementById('txt-btn-mobile').innerText = t.btnMobile;
    document.getElementById('txt-btn-ipad').innerText = t.btnIpad;
    document.getElementById('title-start').innerText = t.title;
    document.getElementById('subtitle-start').innerText = t.subtitle;
    document.querySelector('.txt-start-btn').innerText = t.startBtn;
    document.querySelector('.txt-label-time').innerText = t.labelTime;
    document.querySelector('.txt-label-score').innerText = t.labelScore;
    document.getElementById('txt-instruction-game1').innerText = t.instruction;
    document.querySelector('.txt-badge-a').innerText = t.badgeA;
    document.querySelector('.txt-badge-b').innerText = t.badgeB;

    // แก้ส่วนแปลภาษาหน้าจอที่คุณส่งรูปมา (Screen Result)
    const status = document.getElementById('res-status');
    const msg = document.getElementById('res-msg');
    if (score === targetScore) { status.innerText = t.resSuccess; msg.innerText = t.resMsgSuccess; } 
    else { status.innerText = t.resFail; msg.innerText = t.resMsgFail; }
    document.getElementById('txt-tips-label').innerHTML = t.tips;
    document.getElementById('btn-to-mission2').innerText = t.btnToMission2;
    document.querySelectorAll('.txt-restart-btn').forEach(b => b.innerText = t.restartBtn);

    // หน้าเล่นเกม 2
    document.getElementById('phish-title').innerText = t.phishTitle;
    document.getElementById('subtitle-phishing').innerText = t.phishSubtitle;
    document.querySelector('.txt-label-score-phish').innerText = t.labelScore;
    document.getElementById('txt-phishing-instruction').innerText = t.phishInstruction;
    document.getElementById('btn-phishing-safe').innerText = t.btnSafe;
    document.getElementById('btn-phishing-fake').innerText = t.btnFake;
    updateFinalResultText();
    if(document.getElementById('screen-phishing').classList.contains('active')) loadPhishingMessage();
}

function setDevice(device) {
    document.getElementById('screen-device').classList.remove('active');
    document.getElementById('screen-start').classList.add('active');
    document.getElementById('app').className = device + '-mode';
}

function startMission() {
    document.getElementById('screen-start').classList.remove('active');
    document.getElementById('screen-game').classList.add('active');
    loadLevel(); startTimer();
}

function loadLevel() {
    const lvl = levels[currentLevel];
    document.getElementById('img-a').src = lvl.imgA;
    document.getElementById('img-b').src = lvl.imgB;
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;
}

function guessAI(choice) {
    if (isProcessing) return;
    isProcessing = true;
    const isAi = levels[currentLevel].isAi;
    const panel = document.getElementById('panel-' + choice);
    if (choice === isAi) { panel.classList.add('correct'); score++; }
    else { panel.classList.add('wrong'); }
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;
    setTimeout(() => {
        panel.classList.remove('correct', 'wrong');
        currentLevel++;
        if (currentLevel >= targetScore) { clearInterval(timerId); showResult(); }
        else { loadLevel(); isProcessing = false; }
    }, 1200);
}

function startTimer() {
    timerId = setInterval(() => {
        timeLeft--;
        let m = Math.floor(timeLeft/60), s = timeLeft%60;
        document.getElementById('timer').innerText = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
        if (timeLeft <= 0) { clearInterval(timerId); showResult(); }
    }, 1000);
}

function showResult() {
    document.getElementById('screen-game').classList.remove('active');
    document.getElementById('screen-result').classList.add('active');
    document.getElementById('res-score').innerText = `${score}/${targetScore}`;
    switchLang(currentLang); // สั่งอัปเดตภาษาทันทีที่เข้าหน้าสรุป
    isProcessing = false;
}

function startNextMission(type) {
    if (type === 'phishing') {
        document.getElementById('screen-result').classList.remove('active');
        document.getElementById('screen-phishing').classList.add('active');
        startPhishingGame();
    }
}

function startPhishingGame() {
    currentPhishingLevel = 0; phishingScore = 0; isProcessing = false;
    document.getElementById('phishing-score-text').innerText = `0/5`;
    loadPhishingMessage();
}

function loadPhishingMessage() {
    const lvl = phishingLevels[currentPhishingLevel];
    document.getElementById('phish-sender').innerText = currentLang === 'th' ? lvl.senderTh : lvl.senderEn;
    document.getElementById('phish-msg').innerText = currentLang === 'th' ? lvl.msgTh : lvl.msgEn;
}

function guessPhishing(guess) {
    if (isProcessing) return;
    isProcessing = true;
    const correct = phishingLevels[currentPhishingLevel].isPhishing;
    if (guess === correct) phishingScore++;
    document.getElementById('phishing-score-text').innerText = `${phishingScore}/5`;
    setTimeout(() => {
        currentPhishingLevel++;
        if (currentPhishingLevel >= 5) showFinalResult();
        else { loadPhishingMessage(); isProcessing = false; }
    }, 800);
}

function showFinalResult() {
    updateFinalResultText();
    document.getElementById('screen-phishing').classList.remove('active');
    document.getElementById('screen-final-result').classList.add('active');
}

function updateFinalResultText() {
    const t = translations[currentLang];
    const rank = document.getElementById('final-rank'), msg = document.getElementById('final-msg');
    if (!rank) return;
    if (phishingScore === 5) { rank.innerText = t.finalRankPerfect; msg.innerText = t.finalMsgPerfect; rank.style.color = "var(--neon-green)"; }
    else { rank.innerText = t.finalRankFlawed; msg.innerText = t.finalMsgFlawed; rank.style.color = "var(--neon-pink)"; }
}

function restartMission() {
    score = 0; currentLevel = 0; timeLeft = 120; phishingScore = 0; currentPhishingLevel = 0;
    clearInterval(timerId);
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    document.getElementById('screen-device').classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => switchLang('th'));