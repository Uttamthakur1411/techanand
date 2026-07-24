const words = ["Machine Learning Expert", "Data Analyst", "Python Developer", "UI/UX Designer"];
let i = 0, j = 0, currentWord = "", isDeleting = false;
const typingElement = document.getElementById("typing");
function type() {
    if(!typingElement) return;
    currentWord = words[i];
    typingElement.textContent = isDeleting ? currentWord.substring(0, j--) : currentWord.substring(0, j++);
    if (!isDeleting && j === currentWord.length) { isDeleting = true; setTimeout(type, 1500); }
    else if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % words.length; setTimeout(type, 500); }
    else { setTimeout(type, isDeleting ? 50 : 100); }
}
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-moon');
            icon.classList.toggle('fa-sun');
        }
    });
}
const aiBtn = document.querySelector('.ai-trigger');
const aiWindow = document.getElementById('aiWindow');
if (aiBtn) {
    aiBtn.addEventListener('click', () => { aiWindow.style.display = aiWindow.style.display === 'flex' ? 'none' : 'flex'; });
}
const aiInput = document.getElementById('aiInput');
if (aiInput) {
    aiInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const input = this.value.toLowerCase();
            const body = document.getElementById('aiBody');
            if (input.includes('project')) body.innerHTML += `<p><b>You:</b> ${input}</p><p><b>AI:</b> Anand has 7 major projects including Mirical AI and LiveDoc.</p>`;
            else if (input.includes('skill')) body.innerHTML += `<p><b>You:</b> ${input}</p><p><b>AI:</b> He is an expert in Python, Power BI, and SQL.</p>`;
            else body.innerHTML += `<p><b>You:</b> ${input}</p><p><b>AI:</b> I can help you with Anand's resume, projects, and skills!</p>`;
            this.value = '';
        }
    });
}
document.addEventListener("DOMContentLoaded", type);
window.addEventListener('scroll', () => {
    const archSection = document.querySelector('.arch-section');
    if (archSection) {
        const sectionPos = archSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;
        if (sectionPos < screenPos) {
            archSection.classList.add('animate-active');
        }
    }
});
function generateQR() {
    let link = document.getElementById("linkInput").value;
    let name = document.getElementById("nameInput").value;
    if (link === "") { alert("Enter link!"); return; }
    let qr = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + link;
    document.getElementById("qrImage").src = qr;
    document.getElementById("displayName").innerText = name;
    let file = document.getElementById("logoInput").files[0];
    if (file) {
        let reader = new FileReader();
        reader.onload = function(e) { document.getElementById("logoPreview").src = e.target.result; };
        reader.readAsDataURL(file);
    }
}
function downloadQR() {
    let img = document.getElementById("qrImage").src;
    let a = document.createElement("a");
    a.href = img;
    a.download = "qr.png";
    a.click();
}
function downloadPDF() {
    let card = document.getElementById("card");
    html2canvas(card).then(canvas => {
        let imgData = canvas.toDataURL("image/png");
        let pdf = new jspdf.jsPDF();
        pdf.addImage(imgData, 'PNG', 10, 10);
        pdf.save("portfolio-qr.pdf");
    });
}
document.addEventListener("DOMContentLoaded", function () {
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
        const lat = 26.8715, lng = 81.0726;
        const map = L.map('map').setView([lat, lng], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        const customIcon = L.icon({
            iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
            iconSize: [40, 40],
        });
        L.marker([lat, lng], { icon: customIcon }).addTo(map)
            .bindPopup(`<b>📍 My Location</b><br>Lucknow, UP`).openPopup();
    }
});
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const formData = new FormData(form);
        const submitBtn = form.querySelector("button");
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;
        try {
            const response = await fetch("https://formspree.io/f/mdawjqyn", {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) { alert("✅ Message sent successfully!"); form.reset(); }
            else { alert("❌ Failed to send message"); }
        } catch (error) { alert("⚠️ Network error, try again!"); }
        submitBtn.innerText = "Submit Feedback";
        submitBtn.disabled = false;
    });
}
function toggleChat() {
    const chat = document.getElementById('chat-window');
    if(chat) chat.classList.toggle('chat-hidden');
}
function handleEnter(event) { if (event.key === 'Enter') processChat(); }
function processChat() {
    const input = document.getElementById('user-input');
    const content = document.getElementById('chat-content');
    const text = input.value.toLowerCase().trim();
    if (text === "") return;
    const userDiv = document.createElement('div');
    userDiv.className = 'user-msg';
    userDiv.innerText = input.value;
    content.appendChild(userDiv);
    let response = "Try typing 'email', 'phone', or 'location'.";
    if (text.includes("email")) response = "✉️ anandsonianandsoni@gmail.com";
    else if (text.includes("phone")) response = "📞 6386929155";
    else if (text.includes("location")) response = "📍 Lucknow, Uttar Pradesh.";
    setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = 'bot-msg';
        botDiv.innerText = response;
        content.appendChild(botDiv);
        content.scrollTop = content.scrollHeight;
    }, 500);
    input.value = "";
}
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    const scrollBar = document.getElementById("scroll-progress");
    if(scrollBar) scrollBar.style.width = scrolled + "%";
};
window.addEventListener('load', () => {
    const progress = document.getElementById('loader-progress');
    const loader = document.getElementById('loader');
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                if(loader) {
                    loader.style.opacity = '0';
                    setTimeout(() => loader.style.display = 'none', 800);
                }
            }, 500);
        } else {
            width += 10;
            if(progress) progress.style.width = width + '%';
        }
    }, 150);
});
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, { threshold: 0.2 });
document.querySelectorAll('section').forEach(section => revealObserver.observe(section));
document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('growthChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.4)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
                datasets: [{
                    label: 'Skill Growth %',
                    data: [20, 35, 55, 75, 90],
                    borderColor: '#3b82f6',
                    borderWidth: 3,
                    pointBackgroundColor: '#fff',
                    fill: true,
                    backgroundColor: gradient,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, max: 100, ticks: { color: '#ededed' } },
                    x: { ticks: { color: '#ededed' } }
                }
            }
        });
    }
});
const btn = document.getElementById('theme-toggle-btn');
const overlay = document.getElementById('theme-wave-overlay');
btn.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('light-mode');
    overlay.style.backgroundColor = isDark ? "#ffffff" : "#081b29";
    overlay.classList.add('wave-active');
    setTimeout(() => {
        document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    }, 400);
    setTimeout(() => {
        overlay.classList.remove('wave-active');
    }, 850);
});
const themeToggle = document.getElementById('theme-toggle-btn');
themeToggle.addEventListener('click', () => {
    setTimeout(() => {
        const isLight = document.body.classList.contains('light-mode');
        const graphCards = document.querySelectorAll('.card, [class*="recharts-wrapper"], .learning-card');
        graphCards.forEach(card => {
            if (isLight) {
                card.style.backgroundColor = "#ffffff";
                card.style.color = "#111111";
                card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
            } else {
                card.style.backgroundColor = "#112e42";
                card.style.color = "#ededed";
            }
        });
        const svgTexts = document.querySelectorAll('svg text, .recharts-cartesian-axis-tick-value');
        svgTexts.forEach(text => {
            text.style.fill = isLight ? "#333333" : "#bdc3c7";
        });
        const strips = document.querySelectorAll('div[style*="background-color: white"], .recharts-legend-wrapper');
        strips.forEach(strip => {
            strip.style.backgroundColor = "transparent";
        });
    }, 100); 
});
gsap.to(".ach-icon", {
    y: -10,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.2
});
gsap.registerPlugin(ScrollTrigger);
const counters = document.querySelectorAll('.counter-value');
counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const isDecimal = counter.classList.contains('decimal-counter');
    ScrollTrigger.create({
        trigger: counter,
        start: "top 85%",
        once: true,
        onEnter: () => {
            let obj = { value: 0 };
            gsap.to(obj, {
                value: target,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => {
                    if (isDecimal) {
                        counter.innerText = obj.value.toFixed(2);
                    } else {
                        counter.innerText = Math.ceil(obj.value) + "+";
                    }
                }
            });
        }
    });
});
const termInput = document.getElementById('terminal-input');
const termBody = document.getElementById('terminal-body');
const outputArea = termBody.querySelector('.cmd-output');
termBody.addEventListener('click', () => {
    termInput.focus();
});
termInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const command = termInput.value.trim().toLowerCase();
        processCommand(command);
        termInput.value = '';
        termBody.scrollTop = termBody.scrollHeight;
    }
});
function processCommand(cmd) {
    const inputLine = document.createElement('p');
    inputLine.innerHTML = `<span class="prompt">anand@soni:~ $</span> ${cmd}`;
    outputArea.appendChild(inputLine);
    const response = document.createElement('p');
    switch(cmd) {
        case 'help':
            response.className = 'out-help';
            response.innerHTML = `
                Available Commands:<br>
                - about: My background<br>
                - stats: SGPA & Projects<br>
                - contact: My direct contact details<br>
                - clear: Clear terminal screen<br>
                - exit: Close terminal (will reload page)
            `;
            break;
        case 'about':
            response.innerText = "I am a Full Stack Developer & Data Analyst. Masters in Python, Django, ML.";
            break;
        case 'stats':
            response.innerText = "SGPA: 8.58 (BCA), Projects: 7+ Live Applications.";
            break;
        case 'contact':
            response.className = 'out-contact';
            response.innerHTML = `
                Phone: +91 6386929155<br>
                Email: anandkumarsoni@email.com<br>
                WhatsApp: wa.me/6386929155
            `;
            break;
        case 'clear':
            outputArea.innerHTML = '';
            return;
        case 'exit':
            response.innerText = "Exiting system... system will reload.";
            setTimeout(() => { location.reload(); }, 1500);
            break;
        case '':
            return;
        default:
            response.className = 'out-error';
            response.innerText = `Command not found: '${cmd}'. Type 'help' to see valid commands.`;
    }
    outputArea.appendChild(response);
}
function checkKey(e) {
    if (e.key === 'Enter') {
        const inputElement = document.getElementById('final-input');
        const output = document.getElementById('text-output');
        const displayBody = document.getElementById('display-body');
        const rawText = inputElement.value.toLowerCase();
        const p = document.createElement('p');
        p.innerHTML = `<span style="color: #2ecc71;">$</span> ${inputElement.value}`;
        output.appendChild(p);
        const res = document.createElement('div');
        res.className = "terminal-reply";
        if (rawText.includes('help')) {
            res.innerHTML = "Keywords: <b>bio, edu, skills, projects, contact, location</b>";
        } 
        else if (rawText.includes('name') || rawText.includes('naam') || rawText.includes('who')) {
            res.innerText = "I am Anand Kumar Soni, a BCA student and Developer from Lucknow.";
        }
        else if (rawText.includes('project') || rawText.includes('work') || rawText.includes('dekhao')) {
            res.innerHTML = "My Projects: <br>1. <b>QuickPass Pro</b> (Photo Tool)<br>2. <b>OCR-JS</b> (Text Extractor)<br>3. <b>Django Event Manager</b>";
        }
        else if (rawText.includes('skill') || rawText.includes('language') || rawText.includes('stack')) {
            res.innerHTML = "Tech Stack: Python, Django, SQL, NumPy, Pandas, & Web Dev.";
        }
        else if (rawText.includes('edu') || rawText.includes('college') || rawText.includes('padhai')) {
            res.innerHTML = "Currently pursuing BCA at Goel Institute (GIHSM) with 8.58 SGPA.";
        }
        else if (rawText.includes('contact') || rawText.includes('email') || rawText.includes('phone') || rawText.includes('number')) {
            res.innerHTML = "Email: anandkumarsoni@email.com <br> Phone: +91 6386929155";
        }
        else if (rawText.includes('location') || rawText.includes('address') || rawText.includes('kahan')) {
            res.innerText = "Current Location: Lucknow, Uttar Pradesh, India.";
        }
        else if (rawText.includes('clear') || rawText.includes('safai')) {
            output.innerHTML = '';
            inputElement.value = '';
            return;
        }
        else {
            res.innerHTML = "<span style='color: #ff5f56;'>I didn't get that. Try asking about my 'projects' or 'skills'.</span>";
        }
        output.appendChild(res);
        inputElement.value = '';
        setTimeout(() => {
            displayBody.scrollTo({ top: displayBody.scrollHeight, behavior: 'smooth' });
        }, 10);
    }
}
window.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        const palette = document.getElementById('command-palette');
        if (palette) {
            palette.style.display = 'flex';
            setTimeout(() => {
                const input = document.getElementById('cmd-input');
                if(input) input.focus();
            }, 50);
        }
    }
    if (e.key === 'Escape') {
        const palette = document.getElementById('command-palette');
        if(palette) palette.style.display = 'none';
    }
}, true);
document.addEventListener("DOMContentLoaded", () => {
    const introBox = document.querySelector(".intro-container-box");
    if (introBox) {
        window.addEventListener("scroll", () => {
            const top = introBox.getBoundingClientRect().top;
            if (top < window.innerHeight * 0.85) {
                introBox.classList.add("active");
            }
        });
    }
});
async function fetchGitHubActivity() {
    const username = "Anand_Soni03";
    const textElement = document.getElementById('github-text');
    try {
        const response = await fetch(`https://api.github.com/users/${username}/events/public`);
        if (!response.ok) throw new Error('User not found');
        const data = await response.json();
        const pushEvent = data.find(event => event.type === "PushEvent");
        if (pushEvent) {
            const repoName = pushEvent.repo.name.split('/')[1];
            const message = pushEvent.payload.commits[0].message;
            const cleanMessage = message.length > 50 ? message.substring(0, 47) + "..." : message;
            textElement.innerHTML = `<strong>Latest Commit:</strong> "${cleanMessage}" in <u>${repoName}</u>`;
        } else {
            textElement.innerText = "Active Coder: Working on new Python & Django features!";
        }
    } catch (error) {
        textElement.innerText = "Check out my latest projects on GitHub!";
        console.error("GitHub Error:", error);
    }
}
fetchGitHubActivity();
function animateCounter(id, target) {
    let count = 0;
    const element = document.getElementById(id);
    const step = target / 100;
    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            element.innerText = Math.floor(target).toLocaleString();
            clearInterval(interval);
        } else {
            element.innerText = Math.floor(count).toLocaleString();
        }
    }, 20);
}
window.addEventListener('load', () => {
    animateCounter('total-visits', 1542);
    animateCounter('live-users', 12);
    animateCounter('repo-stars', 85);
});
function toggleStatus() {
    const body = document.getElementById('p-body');
    const dot = document.getElementById('p-dot');
    if (body.style.display === "none" || body.style.display === "") {
        body.style.display = "block";
        dot.style.background = "#22c55e";
        dot.className = "dot-active-green";
    } else {
        body.style.display = "none";
        dot.style.background = "#ef4444";
        dot.className = "dot-active-red";
    }
}
function playClickEffect(event) {
    const btn = event.currentTarget;
    btn.classList.add('active-click');
    const oldText = btn.innerHTML;
    btn.innerHTML = '✓ Sent';
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.type = 'sine'; 
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        console.error("Audio block ho gaya:", e);
    }
    setTimeout(() => {
        btn.classList.remove('active-click');
        btn.innerHTML = oldText;
    }, 1000);
}
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
function playProfessionalSound(event) {
    const btn = event.currentTarget;
    btn.style.backgroundColor = "#22c55e"; 
    btn.style.borderColor = "#22c55e";
    btn.style.transform = "scale(0.95)";
    setTimeout(() => {
        btn.style.backgroundColor = ""; 
        btn.style.borderColor = "";
        btn.style.transform = "";
    }, 300);
    clickSound.currentTime = 0;
    clickSound.play().catch(function(error) {
        console.log("Browser ne sound block kiya, par ab chalega: ", error);
    });
}
function openLang() {
    let m = document.getElementById('myMenu');
    m.style.display = (m.style.display === 'none' || m.style.display === '') ? 'flex' : 'none';
    let timer = setInterval(() => {
        let select = document.querySelector('.goog-te-combo');
        if(select) {
            document.getElementById('load-msg').innerText = "Engine Ready ✅";
            document.getElementById('load-msg').style.color = "#4ade80";
            clearInterval(timer);
        }
    }, 500);
}
function forceTranslate(lang) {
    let select = document.querySelector('.goog-te-combo');
    if (select) {
        select.value = lang;
        select.dispatchEvent(new Event('change'));
        select.click(); 
        document.getElementById('myMenu').style.display = 'none';
        console.log("Language changed to: " + lang);
    } else {
        document.getElementById('load-msg').innerText = "Retrying... Wait 1s";
        setTimeout(() => { forceTranslate(lang); }, 1000);
    }
}
const metroStations = [
    "CCS Airport", "Amausi", "Transport Nagar", "Krishna Nagar", 
    "Singar Nagar", "Alambagh", "Alambagh Bus Stand", "Mawaiya", 
    "Durgapuri", "Charbagh", "Hussain Ganj", "Sachivalaya", 
    "Hazratganj", "KD Singh Babu Stadium", "University", "IT College", 
    "Badshahnagar", "Lekhraj Market", "Bhootnath Market", "Indira Nagar", "Munshipulia"
];
document.addEventListener('DOMContentLoaded', function() {
    const startSelect = document.getElementById('startNode');
    const endSelect = document.getElementById('endNode');
    startSelect.innerHTML = "";
    endSelect.innerHTML = "";
    metroStations.forEach(station => {
        let opt1 = document.createElement("option");
        opt1.value = station;
        opt1.innerHTML = station;
        startSelect.appendChild(opt1);
        let opt2 = document.createElement("option");
        opt2.value = station;
        opt2.innerHTML = station;
        endSelect.appendChild(opt2);
    });
    console.log("Metro Stations Loaded!");
});
function calculateRoute() {
    const start = document.getElementById('startNode').value;
    const end = document.getElementById('endNode').value;
    if (start === end) {
        alert("Bhai, same station hai! Kahin aur ka ticket lo.");
        return;
    }
    const startIndex = metroStations.indexOf(start);
    const endIndex = metroStations.indexOf(end);
    const totalStations = Math.abs(endIndex - startIndex);
    let fare = 10;
    if (totalStations >= 2) fare = 20;
    if (totalStations >= 6) fare = 30;
    if (totalStations >= 10) fare = 40;
    if (totalStations >= 14) fare = 50;
    if (totalStations >= 18) fare = 60;
    const time = Math.round(totalStations * 2.5);
    document.getElementById('route-result').style.display = "block";
    document.getElementById('res-stations').innerText = `Total Stations: ${totalStations}`;
    document.getElementById('res-fare').innerText = `Fare: ₹${fare}`;
    document.getElementById('res-time').innerText = `Time: ~${time} Minutes`;
}
function downloadSnap() {
    const element = document.getElementById('capture-frame');
    const btn = document.querySelector('.snap-tool-container button');
    if (typeof html2canvas === 'undefined') {
        alert("Bhai, library load nahi hui hai. Internet check karo!");
        return;
    }
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    html2canvas(element, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: true,
        allowTaint: true
    }).then(canvas => {
        try {
            const link = document.createElement('a');
            link.download = 'Lucknow-Dev-Snap.png';
            link.href = canvas.toDataURL("image/png");
            link.click();
        } catch (err) {
            console.error("Save error:", err);
            alert("Kuch error aaya, please try again!");
        }
        btn.innerHTML = originalText;
        btn.disabled = false;
    }).catch(err => {
        console.error("Canvas error:", err);
        alert("Generating fail ho gaya!");
        btn.innerHTML = originalText;
        btn.disabled = false;
    });
}
(function() {
    var script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
    script.onload = function() {
        console.log("Library Loaded Successfully!");
    };
    script.onerror = function() {
        var backup = document.createElement('script');
        backup.src = "https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.js";
        document.head.appendChild(backup);
    };
    document.head.appendChild(script);
})();
async function takeSnap() {
    const btn = document.getElementById('downloadBtn');
    const element = document.getElementById('final-frame');
    if (typeof html2canvas === 'undefined') {
        alert("Bhai, library abhi load ho rahi hai. 3 second ruko aur phir click karo!");
        return;
    }
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Taking Snap...';
    btn.disabled = true;
    try {
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: null,
            logging: false
        });
        const image = canvas.toDataURL("image/png");
        const link = document.createElement('a');
        link.download = 'Lucknow-Dev-Code.png';
        link.href = image;
        link.click();
    } catch (err) {
        console.error("Snap Error:", err);
        alert("Kuch error aaya, please try again!");
    } finally {
        btn.innerHTML = '<i class="fas fa-download"></i> DOWNLOAD PNG';
        btn.disabled = false;
    }
}
function startJarvis() {
    const btn = document.getElementById('v-btn');
    const status = document.getElementById('v-status');
    const msg = new SpeechSynthesisUtterance("Main kya aapki help kar sakta hoon scroll karne mein? Content bataiye.");
    msg.lang = 'hi-IN';
    window.speechSynthesis.speak(msg);
    msg.onend = function() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'hi-IN';
        recognition.start();
        recognition.onstart = () => {
            btn.classList.add('mic-on');
            status.style.display = 'inline-block';
            status.innerText = "Suno...";
        };
        recognition.onresult = (event) => {
            const command = event.results[0][0].transcript.toLowerCase();
            console.log("Aapne bola:", command);
            status.innerText = "Going to: " + command;
            if (command.includes('project') || command.includes('काम') || command.includes('प्रोजेक्ट')) {
                smoothScrollTo('project-sec');
            } 
            else if (command.includes('about') || command.includes('बारे में') || command.includes('कौन')) {
                smoothScrollTo('about-sec');
            }
            else if (command.includes('contact') || command.includes('संपर्क') || command.includes('नंबर')) {
                smoothScrollTo('contact-sec');
            }
            else if (command.includes('home') || command.includes('ऊपर') || command.includes('top')) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };
        recognition.onend = () => {
            btn.classList.remove('mic-on');
            setTimeout(() => { status.style.display = 'none'; }, 2000);
        };
        recognition.onerror = () => {
            btn.classList.remove('mic-on');
            status.innerText = "TRY AGAIN!";
        };
    };
}
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        alert("Bhai, Section ID '" + elementId + "' nahi mili! Apne HTML mein ID check karo.");
    }
}
    function updateMyGreeting() {
        const hour = new Date().getHours();
        const target = document.getElementById('dynamic-greeting-text');
        if (target) {
            let message = "";
            if (hour >= 5 && hour < 12) {
                message = "Good Morning ☀️";
            } else if (hour >= 12 && hour < 17) {
                message = "Good Afternoon 🌤️";
            } else if (hour >= 17 && hour < 21) {
                message = "Good Evening 🌙";
            } else {
                message = "Good Night 😴";
            }
            target.innerHTML = message;
        }
    }
    window.onload = updateMyGreeting;
    setTimeout(updateMyGreeting, 500);
    setInterval(updateMyGreeting, 60000);
    function updateGreetingOnceAndForAll() {
        const hour = new Date().getHours();
        const greetingElement = document.getElementById('dynamic-greeting-text');
        if (greetingElement) {
            let message = "";
            if (hour >= 5 && hour < 12) {
                message = "Good Morning ☀️";
            } else if (hour >= 12 && hour < 17) {
                message = "Good Afternoon 🌤️";
            } else if (hour >= 17 && hour < 21) {
                message = "Good Evening 🌙";
            } else {
                message = "Good Night 😴";
            }
            greetingElement.innerHTML = message;
            console.log("Time Check: " + hour + " | Greeting: " + message);
        }
    }
    window.onload = updateGreetingOnceAndForAll;
    setTimeout(updateGreetingOnceAndForAll, 1000);
function startTheChaos() {
    document.body.classList.add('shake-screen');
    document.getElementById('gravity-trigger').style.display = 'none';
    setTimeout(() => {
        document.body.classList.remove('shake-screen');
        makeEverythingFall();
    }, 600);
}
function makeEverythingFall() {
    const tags = ['h1', 'h2', 'h3', 'p', 'img', 'button', '.btn', 'a', 'span', '.card', 'footer', 'li'];
    let delay = 0;
    const isMobile = window.innerWidth < 768;
    tags.forEach(tag => {
        const elements = document.querySelectorAll(tag);
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.height > 0 && el.id !== 'restore-btn') {
                setTimeout(() => {
                    el.style.width = rect.width + 'px';
                    el.style.left = rect.left + 'px';
                    el.style.top = rect.top + 'px';
                    el.style.position = 'fixed';
                    el.style.margin = '0';
                    el.classList.add('falling-element');
                    const maxRot = isMobile ? 10 : 35;
                    const randomRotation = Math.floor(Math.random() * (maxRot * 2)) - maxRot;
                    const fallDistance = window.innerHeight - rect.top - rect.height - 5;
                    el.style.transform = `translateY(${fallDistance}px) rotate(${randomRotation}deg)`;
                }, delay);
                delay += isMobile ? 15 : 30; 
            }
        });
    });
    setTimeout(() => {
        const refreshBtn = document.createElement('button');
        refreshBtn.id = 'restore-btn';
        refreshBtn.innerHTML = "🔄 Fix"; 
        refreshBtn.style.cssText = `
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            padding: 6px 14px; background: #22c55e; color: white; border: none;
            border-radius: 15px; cursor: pointer; z-index: 10001; font-weight: bold;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4); font-size: 12px;
            font-family: 'Poppins', sans-serif;
        `;
        refreshBtn.onclick = () => location.reload();
        document.body.appendChild(refreshBtn);
    }, delay + 800);
}
function updateGreeting() {
    const el = document.getElementById('final-live-text');
    if (!el) return;
    const h = new Date().getHours();
    let m = "";
    if (h >= 5 && h < 12) m = "Good Morning!";
    else if (h >= 12 && h < 17) m = "Good Afternoon!";
    else if (h >= 17 && h < 21) m = "Good Evening!";
    else m = "Working Late?";
    el.innerText = m;
}
updateGreeting();
setInterval(updateGreeting, 30000); 
const terminalInput = document.getElementById('final-input');
const textOutput = document.getElementById('text-output');
const displayBody = document.getElementById('display-body');
if (terminalInput) {
    terminalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = this.value.toLowerCase().trim();
            const userLine = document.createElement('p');
            userLine.innerHTML = `<span style="color: #60a5fa">anand@soni:~$</span> ${this.value}`;
            textOutput.appendChild(userLine);
            const response = document.createElement('p');
            response.style.margin = "5px 0 15px 0";
            if (command === 'help') {
                response.innerHTML = `
                    <span style="color: #facc15">Available Commands:</span><br>
                    - <b style="color: #00ff00">about</b>: Know more about me<br>
                    - <b style="color: #00ff00">skills</b>: See my tech stack<br>
                    - <b style="color: #00ff00">projects</b>: View my work<br>
                    - <b style="color: #00ff00">clear</b>: Clean terminal
                `;
            } else if (command === 'clear') {
                textOutput.innerHTML = '';
                this.value = '';
                return;
            } else if (command === '') {
            } else {
                response.innerHTML = `<span style="color: #ef4444">Command not found: ${command}. Type 'help'.</span>`;
            }
            textOutput.appendChild(response);
            this.value = '';
            displayBody.scrollTop = displayBody.scrollHeight;
        }
    });
}
window.makeSnap = async function() {
    console.log("Generating PDF Snap...");
    const terminalBox = document.querySelector('#final-capture > div'); 
    if (!terminalBox) {
        alert("Bhai, Terminal box nahi mila!");
        return;
    }
    try {
        const canvas = await html2canvas(terminalBox, {
            backgroundColor: null,
            scale: 3, 
            useCORS: true
        });
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [canvas.width / 2, canvas.height / 2]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
        pdf.save('Anand-Terminal-Snap.pdf');
        console.log("PDF Success!");
    } catch (error) {
        console.error("PDF Error:", error);
        alert("Panga ho gaya: " + error.message);
    }
};
const vibeMusic = new Audio('vibe-music.mp3');
vibeMusic.loop = true;
window.toggleVibe = function() {
    const vibeBtn = document.getElementById('vibe-btn');
    if (vibeMusic.paused) {
        vibeMusic.play().then(() => {
            console.log("Vibe Started!");
            vibeBtn.innerHTML = "● VIBE ON";
            vibeBtn.style.color = "#4ade80";
            startVibeAnimation(); 
        }).catch(error => {
            console.log("Mobile Autoplay Blocked: ", error);
            alert("Bhai, ek baar screen par kahin bhi click karo phir Vibe chalega!");
        });
    } else {
        vibeMusic.pause();
        vibeMusic.currentTime = 0;
        vibeBtn.innerHTML = "○ VIBE OFF";
        vibeBtn.style.color = "#fff";
        stopVibeAnimation();
    }
};
