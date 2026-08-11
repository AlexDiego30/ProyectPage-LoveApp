// Messages for each jar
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

let currentJars = {
    sola: 0,
    triste: 0,
    feliz: 0,
    dolor: 0
};

function openJar(type) {
    const jar = event.currentTarget;
    const content = jar.querySelector('.jar-content');
    const messageContainer = document.getElementById(`message-${type}`);
    
    // Toggle active state
    jar.classList.toggle('active');
    
    if (jar.classList.contains('active')) {
        // Show content
        content.classList.remove('hidden');
        
        // Get random message
        const messageList = messages[type];
        const randomIndex = Math.floor(Math.random() * messageList.length);
        currentJars[type] = randomIndex;
        
        // Display message with animation
        messageContainer.innerHTML = `
            <p class="text-lg leading-relaxed">${messageList[randomIndex]}</p>
            <p class="text-sm mt-3 opacity-75">Toca de nuevo para otro mensaje</p>
        `;
        
        // Add animation delay
        setTimeout(() => {
            messageContainer.style.animationDelay = '0.2s';
        }, 100);
    } else {
        // Hide content
        content.classList.add('hidden');
    }
}

// Add click handler to get new message when already open
document.querySelectorAll('.jar').forEach(jar => {
    jar.addEventListener('click', function(e) {
        if (this.classList.contains('active')) {
            const type = this.getAttribute('onclick').match(/'(\w+)'/)[1];
            const messageContainer = document.getElementById(`message-${type}`);
            
            // Get different message
            let newIndex;
            const messageList = messages[type];
            do {
                newIndex = Math.floor(Math.random() * messageList.length);
            } while (newIndex === currentJars[type] && messageList.length > 1);
            
            currentJars[type] = newIndex;
            
            // Animate out
            messageContainer.style.opacity = '0';
            messageContainer.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                messageContainer.innerHTML = `
                    <p class="text-lg leading-relaxed">${messageList[newIndex]}</p>
                    <p class="text-sm mt-3 opacity-75">Toca de nuevo para otro mensaje</p>
                `;
                messageContainer.style.animation = 'none';
                messageContainer.offsetHeight; // Trigger reflow
                messageContainer.style.animation = 'fadeInUp 0.5s ease forwards';
            }, 300);
        }
    });
});

// Add some random sparkles dynamically
function createSparkle() {
    const jars = document.querySelectorAll('.jar');
    jars.forEach(jar => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        jar.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    });
}

// Create sparkles periodically
setInterval(createSparkle, 2000);

// Función para cerrar sesión
function logout() {
    auth.signOut().then(() => {
        window.location.href = 'login.html';
    }).catch((error) => {
        console.error('Error al cerrar sesión:', error);
        // Fallback
        sessionStorage.removeItem('loggedIn');
        window.location.href = 'login.html';
    });
}
