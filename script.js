// 語言資料庫
const greetings = {
    ja: { text: "こんにちは、セカイ", sub: "歡迎來到這個世界" },
    en: { text: "Hello World", sub: "Welcome to the universe" },
    "zh-TW": { text: "你好，世界", sub: "很高興見到你" },
    fr: { text: "Bonjour le monde", sub: "Bienvenue à tous" },
    es: { text: "Hola Mundo", sub: "Bienvenido a mi mundo" },
    ichika: { 
        text: "歌おう、一緒に！", 
        sub: "Leo/need - 星乃一歌" 
    }
};

const greetingEl = document.getElementById('greeting-text');
const subTextEl = document.getElementById('sub-text');
const langSelect = document.getElementById('lang-select');
const speakBtn = document.getElementById('speak-btn');
const ichikaAudio = document.getElementById('ichika-audio');

// 初始化
let currentLang = 'ja';
typeWriter(greetings[currentLang].text);

// 監聽語言切換
langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    // 重置並執行打字機效果
    typeWriter(greetings[currentLang].text);
    subTextEl.textContent = greetings[currentLang].sub;
    subTextEl.style.opacity = 0;
    setTimeout(() => { subTextEl.style.opacity = 1; }, 1000);
});

// 監聽按鈕點擊 (發聲功能)
speakBtn.addEventListener('click', () => {
    playVoice(currentLang);
    createBurstParticles(); // 點擊時產生特效
});

// --- 功能 1: 打字機特效 ---
function typeWriter(text) {
    greetingEl.innerHTML = '<span class="cursor"></span>';
    let i = 0;
    const speed = 100; // 打字速度

    function type() {
        if (i < text.length) {
            greetingEl.innerHTML = text.substring(0, i + 1) + '<span class="cursor"></span>';
            i++;
            setTimeout(type, speed);
        } else {
            // 移除光標或保持閃爍
            greetingEl.innerHTML = text; 
        }
    }
    type();
}

// --- 功能 2: 強大的語音處理 (包含後備方案) ---
function playVoice(lang) {
    // 特殊處理：如果是星乃一歌模式，嘗試播放真實音檔
    if (lang === 'ichika') {
        // 嘗試播放 HTML 中的 audio tag
        const playPromise = ichikaAudio.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // 如果沒有音檔 (或是自動播放被擋)，使用合成語音模擬
                console.log("Audio file not found, using TTS fallback.");
                speakText("みんな、一緒に歌おう！", "ja-JP");
            });
        }
    } else {
        // 其他語言使用瀏覽器內建 TTS
        let ttsLang = 'en-US';
        if (lang === 'ja') ttsLang = 'ja-JP';
        if (lang === 'zh-TW') ttsLang = 'zh-TW';
        if (lang === 'fr') ttsLang = 'fr-FR';
        if (lang === 'es') ttsLang = 'es-ES';
        
        speakText(greetings[lang].text, ttsLang);
    }
}

function speakText(text, langCode) {
    // 檢查瀏覽器支援
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.9; // 稍微放慢一點比較溫馨
        utterance.pitch = 1.1; // 稍微高一點點的音調
        window.speechSynthesis.speak(utterance);
    } else {
        alert("您的瀏覽器不支援語音合成功能");
    }
}

// --- 功能 3: 背景動態音符生成 ---
function createBackgroundNotes() {
    const container = document.querySelector('.background-animation');
    const notes = ['♪', '♫', '♬', '♩'];
    
    setInterval(() => {
        const note = document.createElement('div');
        note.classList.add('music-note');
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        
        // 隨機位置與大小
        note.style.left = Math.random() * 100 + 'vw';
        note.style.fontSize = (Math.random() * 20 + 10) + 'px';
        note.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        container.appendChild(note);
        
        // 動畫結束後移除元素以節省記憶體
        setTimeout(() => {
            note.remove();
        }, 10000);
    }, 800);
}

// 點擊按鈕時的爆發特效
function createBurstParticles() {
    const btn = document.getElementById('speak-btn');
    const rect = btn.getBoundingClientRect();
    
    for(let i=0; i<10; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = (rect.left + rect.width/2) + 'px';
        particle.style.top = (rect.top + rect.height/2) + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = '#FFD700';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.transition = 'all 0.8s ease-out';
        
        document.body.appendChild(particle);
        
        // 讓粒子擴散
        setTimeout(() => {
            const x = (Math.random() - 0.5) * 200;
            const y = (Math.random() - 0.5) * 200;
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = 0;
        }, 10);
        
        setTimeout(() => particle.remove(), 800);
    }
}

// 啟動背景動畫
createBackgroundNotes();