const messages = {
    sola: [
        "Aunque estés sola, nunca estás realmente sola. Siempre estoy contigo en cada pensamiento y en cada latido de mi corazón.",
        "La soledad es solo un momento para que te recuerdes a ti misma lo increíble que eres. Te quiero más de lo que las palabras pueden expresar.",
        "Cuando sientas que estás sola, cierra los ojos y siente mi abrazo. Estoy ahí, en cada recuerdo hermoso que hemos creado juntos.",
        "No importa la distancia, mi amor te acompaña siempre. Eres la persona más especial en mi vida y nunca te dejaré de querer.",
        "La soledad es temporal, pero mi amor por ti es eterno. Siempre estaré aquí para ti, sin importar dónde estés."
    ],
    triste: [
        "Está bien no estar bien. Permítete sentir, pero recuerda que después de la tormenta siempre sale el sol. Y yo estaré aquí hasta que brille de nuevo.",
        "Tus lágrimas son válidas, pero no dejes que nublen la belleza que hay en ti. Eres fuerte, eres valiosa y eres profundamente amada.",
        "Cuando la tristeza te visite, recuerdo que no eres tus emociones. Eres la luz que ilumina mi vida, incluso en los días oscuros.",
        "Déjame ser tu hombro en el que apoyarte. Juntos atravesaremos esto, porque nunca estás sola en tus batallas.",
        "La tristeza es como una nube que pasa, pero tú eres el cielo que siempre permanece. Te quiero y estoy aquí para ti."
    ],
    feliz: [
        "Tu felicidad es mi felicidad. Ver tú sonreír hace que mi mundo sea más brillante. ¡Sigue brillando, estrella!",
        "Celebra cada momento de alegría, te lo mereces más que nadie. Tu sonrisa es el regalo más hermoso que puedo recibir.",
        "Cuando estés feliz, recuerda que eres la razón de muchas sonrisas, incluyendo la mía. Te amo infinitamente.",
        "Que tu felicidad se multiplique y se comparta con todos los que te rodean. Eres una fuente de luz y alegría pura.",
        "Disfruta cada segundo de felicidad, porque tú eres la personificación de todo lo bueno en este mundo. ¡Te quiero mucho!"
    ],
    dolor: [
        "Siento tu dolor como si fuera mío. Deseo poder quitártelo, pero mientras tanto, estaré aquí sosteniéndote con todo mi amor.",
        "El dolor es difícil, pero no tienes que cargarlo sola. Déjame ayudarte a llevarlo, porque juntos somos más fuertes.",
        "Respira profundo, estoy contigo. Cada inhalación es un recordatorio de que no estás sola en esto. Te quiero y te cuidaré.",
        "Aunque el dolor duela, recuerda que también pasará. Y mientras tanto, tendrás todo mi apoyo, mi cariño y mi amor incondicional.",
        "Eres guerrera, eres fuerte. Este dolor no te define, tu valentía sí. Estoy orgulloso de ti y siempre estaré a tu lado."
    ]
};

const jarColors = {
    sola: 'from-blue-400 to-blue-600',
    triste: 'from-purple-400 to-purple-600',
    feliz: 'from-yellow-400 to-orange-500',
    dolor: 'from-pink-400 to-rose-500'
};

const jarTitles = {
    sola: 'Cuando te sientas sola',
    triste: 'Cuando estés triste',
    feliz: 'Cuando estés feliz',
    dolor: 'Cuando tengas dolor'
};

let currentMood = null;
let currentMessageIndex = 0;

function selectMood(mood) {
    currentMood = mood;
    
    // Hide selection screen
    document.getElementById('selectionScreen').classList.add('hidden');
    
    // Show jar screen
    document.getElementById('jarScreen').classList.remove('hidden');
    
    // Create jar
    createJar(mood);
    
    // Show first message
    showMessage(mood, 0);
    
    // Create heart rain
    createHeartRain();
}

function createJar(mood) {
    const container = document.getElementById('jarContainer');
    const color = jarColors[mood];
    
    container.innerHTML = `
        <div class="jar-display bg-gradient-to-b ${color} rounded-3xl p-12 shadow-2xl pulse-glow relative overflow-hidden mx-auto max-w-md">
            <div class="sparkle-intense absolute w-4 h-4 bg-white rounded-full" style="top: 20%; left: 20%;"></div>
            <div class="sparkle-intense absolute w-4 h-4 bg-white rounded-full" style="top: 40%; right: 20%; animation-delay: 0.3s;"></div>
            <div class="sparkle-intense absolute w-4 h-4 bg-white rounded-full" style="top: 60%; left: 30%; animation-delay: 0.6s;"></div>
            <div class="sparkle-intense absolute w-4 h-4 bg-white rounded-full" style="top: 30%; right: 30%; animation-delay: 0.9s;"></div>
            
            <div class="text-center">
                <div class="text-8xl mb-6">🫙</div>
                <h2 class="text-white text-2xl font-semibold mb-2">${jarTitles[mood]}</h2>
                <p class="text-white/80">Este frasco es para ti</p>
            </div>
        </div>
    `;
}

function showMessage(mood, index) {
    const container = document.getElementById('messageContainer');
    const messageList = messages[mood];
    
    container.innerHTML = `
        <div class="message-appear bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
            <p class="text-gray-700 text-xl leading-relaxed text-center">${messageList[index]}</p>
        </div>
    `;
}

function getNewMessage() {
    if (!currentMood) return;
    
    const messageList = messages[currentMood];
    let newIndex;
    
    do {
        newIndex = Math.floor(Math.random() * messageList.length);
    } while (newIndex === currentMessageIndex && messageList.length > 1);
    
    currentMessageIndex = newIndex;
    showMessage(currentMood, newIndex);
    
    // Add more hearts
    createHeartRain();
}

function goBack() {
    document.getElementById('jarScreen').classList.add('hidden');
    document.getElementById('selectionScreen').classList.remove('hidden');
    currentMood = null;
}

function goToMain() {
    window.location.href = 'index.html';
}

function createHeartRain() {
    const hearts = ['❤️', '💕', '💗', '💖', '💝'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 200);
    }
}
