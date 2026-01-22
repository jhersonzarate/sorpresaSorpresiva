// ==========================================
// ELEMENTOS DEL DOM
// ==========================================
const revealBtn = document.getElementById('revealBtn');
const messageContainer = document.getElementById('messageContainer');
const musicControl = document.getElementById('musicControl');
const musicBtn = document.getElementById('musicBtn');
const backgroundMusic = document.getElementById('backgroundMusic');

// ==========================================
// ESTADO DE LA APLICACIÓN
// ==========================================
let isMessageRevealed = false;
let isMusicPlaying = false;

// ==========================================
// REVELACIÓN DEL MENSAJE
// ==========================================
function revealMessage() {
    if (isMessageRevealed) return;
    
    // Intentar reproducir música inmediatamente (aprovecha la interacción del usuario)
    const playPromise = backgroundMusic.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            isMusicPlaying = true;
            musicBtn.classList.add('playing');
            musicBtn.querySelector('.music-text').textContent = 'Pausar música';
        }).catch(err => {
            console.log('No se pudo reproducir automáticamente:', err);
            isMusicPlaying = false;
        });
    }
    
    // Animación del botón al hacer clic
    revealBtn.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        // Ocultar el botón con animación
        revealBtn.style.opacity = '0';
        revealBtn.style.transform = 'translateY(-30px) scale(0.8)';
        
        setTimeout(() => {
            revealBtn.style.display = 'none';
            
            // Mostrar el mensaje con animación Monster High
            messageContainer.classList.remove('hidden');
            messageContainer.classList.add('visible');
            
            // Crear efecto de calaveras cayendo inicial
            createSkullRain();
            
            // INICIAR LLUVIA CONTINUA DE EMOJIS MONSTER HIGH
            startContinuousMonsterRain();
            
            // Mostrar control de música
            setTimeout(() => {
                musicControl.classList.remove('hidden');
            }, 600);
            
            isMessageRevealed = true;
        }, 400);
    }, 200);
}

// ==========================================
// LLUVIA DE CALAVERAS (EFECTO ESPECIAL)
// ==========================================
function createSkullRain() {
    const emojis = ['💀', '⚡', '🖤', '💜', '🦇', '🥀'];
    const colors = ['#ff00ff', '#ff1493', '#00ffff'];
    const skullCount = 30;
    
    for (let i = 0; i < skullCount; i++) {
        const skull = document.createElement('div');
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        skull.textContent = emoji;
        skull.style.position = 'fixed';
        skull.style.fontSize = (Math.random() * 30 + 20) + 'px';
        skull.style.left = Math.random() * 100 + '%';
        skull.style.top = '-50px';
        skull.style.opacity = '0';
        skull.style.pointerEvents = 'none';
        skull.style.zIndex = '1000';
        skull.style.filter = `drop-shadow(0 0 10px ${color})`;
        
        document.body.appendChild(skull);
        
        // Animación de caída
        const duration = Math.random() * 2 + 2;
        const rotation = Math.random() * 720 - 360;
        const drift = (Math.random() - 0.5) * 200;
        
        skull.animate([
            { 
                transform: 'translateY(0) rotate(0deg) translateX(0)',
                opacity: 0 
            },
            { 
                transform: `translateY(50px) rotate(${rotation * 0.3}deg) translateX(${drift * 0.3}px)`,
                opacity: 1,
                offset: 0.2
            },
            { 
                transform: `translateY(100vh) rotate(${rotation}deg) translateX(${drift}px)`,
                opacity: 0 
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        // Eliminar el elemento después de la animación
        setTimeout(() => {
            skull.remove();
        }, duration * 1000);
    }
}

// ==========================================
// CONFETI EXPLOSIVO MONSTER HIGH
// ==========================================
function createMonsterConfetti() {
    const particles = ['💀', '⚡', '💜', '🖤', '✨', '🦇'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const particle = particles[Math.floor(Math.random() * particles.length)];
        
        confetti.textContent = particle;
        confetti.style.position = 'fixed';
        confetti.style.fontSize = (Math.random() * 25 + 15) + 'px';
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.opacity = '1';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        // Animación de explosión
        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = Math.random() * 200 + 150;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        const rotation = Math.random() * 720 - 360;
        const duration = Math.random() * 1.5 + 1;
        
        confetti.animate([
            { 
                transform: 'translate(-50%, -50%) rotate(0deg) scale(0)',
                opacity: 1 
            },
            { 
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotation}deg) scale(1)`,
                opacity: 1,
                offset: 0.7
            },
            { 
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + 100}px)) rotate(${rotation}deg) scale(0.5)`,
                opacity: 0 
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// ==========================================
// CONTROL DE MÚSICA
// ==========================================
function toggleMusic() {
    if (!backgroundMusic.src) {
        // Si no hay fuente de audio configurada
        showMusicMessage();
        return;
    }
    
    if (isMusicPlaying) {
        backgroundMusic.pause();
        isMusicPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.querySelector('.music-text').textContent = 'Reproducir música';
    } else {
        backgroundMusic.play();
        isMusicPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.querySelector('.music-text').textContent = 'Pausar música';
    }
}

// ==========================================
// MENSAJE SI NO HAY MÚSICA CONFIGURADA
// ==========================================
function showMusicMessage() {
    const originalText = musicBtn.querySelector('.music-text').textContent;
    musicBtn.querySelector('.music-text').textContent = '¡Agrega tu canción!';
    
    setTimeout(() => {
        musicBtn.querySelector('.music-text').textContent = originalText;
    }, 2500);
}

// ==========================================
// PARTÍCULAS MÁGICAS AL MOVER EL CURSOR
// ==========================================
let mouseX = 0;
let mouseY = 0;
let lastParticleTime = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    const currentTime = Date.now();
    
    // Crear partículas solo cada 50ms para no saturar
    if (currentTime - lastParticleTime > 50) {
        createMagicParticle(mouseX, mouseY);
        lastParticleTime = currentTime;
    }
});

function createMagicParticle(x, y) {
    const particles = ['✨', '💜', '⚡'];
    const particle = document.createElement('div');
    const emoji = particles[Math.floor(Math.random() * particles.length)];
    
    particle.textContent = emoji;
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = '12px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.opacity = '1';
    
    document.body.appendChild(particle);
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 30 + 10;
    const offsetX = Math.cos(angle) * distance;
    const offsetY = Math.sin(angle) * distance;
    
    particle.animate([
        { 
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 1 
        },
        { 
            transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) scale(0)`,
            opacity: 0 
        }
    ], {
        duration: 800,
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        particle.remove();
    }, 800);
}

// ==========================================
// RAYOS ANIMADOS AL AZAR
// ==========================================
function createRandomBolt() {
    const bolt = document.createElement('div');
    bolt.textContent = '⚡';
    bolt.style.position = 'fixed';
    bolt.style.fontSize = '40px';
    bolt.style.left = Math.random() * 100 + '%';
    bolt.style.top = '-50px';
    bolt.style.opacity = '0';
    bolt.style.pointerEvents = 'none';
    bolt.style.zIndex = '5';
    bolt.style.color = '#00ffff';
    bolt.style.filter = 'drop-shadow(0 0 15px #00ffff)';
    
    document.body.appendChild(bolt);
    
    bolt.animate([
        { 
            opacity: 0,
            transform: 'translateY(0) rotate(0deg)'
        },
        { 
            opacity: 1,
            transform: 'translateY(100px) rotate(20deg)',
            offset: 0.1
        },
        { 
            opacity: 0,
            transform: 'translateY(200px) rotate(40deg)'
        }
    ], {
        duration: 1500,
        easing: 'ease-in'
    });
    
    setTimeout(() => {
        bolt.remove();
    }, 1500);
}

// Crear rayos aleatorios cada cierto tiempo
setInterval(() => {
    if (Math.random() > 0.7) {
        createRandomBolt();
    }
}, 3000);

// ==========================================
// LLUVIA CONTINUA DE EMOJIS MONSTER HIGH
// ==========================================
let continuousRainInterval = null;

function startContinuousMonsterRain() {
    // Si ya existe un intervalo, no crear otro
    if (continuousRainInterval) return;
    
    // Emojis temáticos Monster High
    const monsterEmojis = [
        '💀',  // Calavera
        '🥀',  // Rosa marchita
        '🖤',  // Corazón negro
        '❤️',  // Corazón rojo
        '⚡',  // Rayo
        '🦇',  // Murciélago
        '💜',  // Corazón morado
        '🕷️',  // Araña
        '🕸️',  // Telaraña
        '⚰️',  // Ataúd
        '🔮',  // Bola de cristal
        '✨',  // Brillos
        '💎',  // Diamante
        '🌙',  // Luna
        '⭐'   // Estrella
    ];
    
    const colors = [
        '#ff00ff',    // Rosa neón
        '#ff1493',    // Rosa fuerte
        '#00ffff',    // Cyan
        '#8b00ff',    // Morado
        '#ffffff',    // Blanco
        '#ff0066'     // Rosa/rojo
    ];
    
    // Función para crear un emoji cayendo
    function createFallingEmoji() {
        const emoji = document.createElement('div');
        const randomEmoji = monsterEmojis[Math.floor(Math.random() * monsterEmojis.length)];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        emoji.textContent = randomEmoji;
        emoji.style.position = 'fixed';
        emoji.style.fontSize = (Math.random() * 25 + 15) + 'px';
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.top = '-60px';
        emoji.style.opacity = '0';
        emoji.style.pointerEvents = 'none';
        emoji.style.zIndex = '3';
        emoji.style.filter = `drop-shadow(0 0 8px ${randomColor})`;
        
        document.body.appendChild(emoji);
        
        // Parámetros de animación
        const duration = Math.random() * 4 + 3; // 3-7 segundos
        const rotation = Math.random() * 360 - 180;
        const drift = (Math.random() - 0.5) * 150;
        
        // Animación de caída
        emoji.animate([
            { 
                transform: 'translateY(0) rotate(0deg) translateX(0)',
                opacity: 0 
            },
            { 
                transform: `translateY(100px) rotate(${rotation * 0.2}deg) translateX(${drift * 0.2}px)`,
                opacity: 0.8,
                offset: 0.1
            },
            { 
                transform: `translateY(50vh) rotate(${rotation * 0.6}deg) translateX(${drift * 0.6}px)`,
                opacity: 0.6,
                offset: 0.5
            },
            { 
                transform: `translateY(100vh) rotate(${rotation}deg) translateX(${drift}px)`,
                opacity: 0 
            }
        ], {
            duration: duration * 1000,
            easing: 'linear'
        });
        
        // Eliminar el emoji después de la animación
        setTimeout(() => {
            emoji.remove();
        }, duration * 1000);
    }
    
    // Crear emojis cada cierto tiempo (más frecuente para efecto lluvia)
    continuousRainInterval = setInterval(() => {
        // Crear entre 1 y 3 emojis por iteración
        const count = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createFallingEmoji();
            }, i * 200); // Pequeño delay entre cada uno
        }
    }, 600); // Cada 600ms crea nuevos emojis
}

// Función para detener la lluvia (opcional, por si quieres control)
function stopContinuousMonsterRain() {
    if (continuousRainInterval) {
        clearInterval(continuousRainInterval);
        continuousRainInterval = null;
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================
revealBtn.addEventListener('click', () => {
    revealMessage();
    // Crear confeti Monster High al revelar
    setTimeout(() => {
        createMonsterConfetti();
    }, 400);
});

musicBtn.addEventListener('click', toggleMusic);

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('💀 Monster High Birthday Card cargada! 💀');
    
    // Animación de entrada suave
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Crear algunos rayos iniciales
    setTimeout(createRandomBolt, 1000);
    setTimeout(createRandomBolt, 2000);
});

// ==========================================
// EASTER EGG: SONIDO AL HACER TRIPLE CLICK
// ==========================================
let clickCount = 0;
let clickTimer = null;

document.addEventListener('click', () => {
    clickCount++;
    
    if (clickCount === 3) {
        // Triple click detectado
        createMonsterConfetti();
        clickCount = 0;
    }
    
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
        clickCount = 0;
    }, 500);
});