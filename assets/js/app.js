/**
 * OPA AutoTechPro - Frontend Controller
 * Autor: Chavalow Rider | OSTP Agent
 */
document.addEventListener('DOMContentLoaded', function() {
    initScanEffect();
    initPanelInteractions();
    initQuantumCanvas();
});

function initScanEffect() {
    var body = document.body;
    var scanner = document.createElement('div');
    scanner.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 5px; background: #D71513; box-shadow: 0 0 20px #D71513; z-index: 9999; transition: top 1.5s cubic-bezier(0.4, 0, 0.2, 1);';
    body.appendChild(scanner);
    
    setTimeout(function() { scanner.style.top = '100%'; }, 100);
    setTimeout(function() {
        scanner.remove();
        hideLoaderOverlay();
        revealContent();
    }, 1600);
}

function hideLoaderOverlay() {
    var loader = document.getElementById('loader-overlay');
    if (!loader) return;
    loader.style.transition = 'opacity 0.4s ease';
    loader.style.opacity = '0';
    setTimeout(function() { loader.remove(); }, 400);
}

function revealContent() {
    var panels = document.querySelectorAll('.tech-panel');
    panels.forEach(function(panel, index) {
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(20px)';
        panel.style.transition = 'all 0.6s ease';
        setTimeout(function() {
            panel.style.opacity = '1';
            panel.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

function initPanelInteractions() {
    var panels = document.querySelectorAll('.tech-panel');
    panels.forEach(function(panel) {
        panel.addEventListener('mouseenter', function() {
            this.style.borderColor = '#D71513';
        });
        panel.addEventListener('mouseleave', function() {
            this.style.borderColor = '#580300';
        });
    });
}

function initQuantumCanvas() {
    var canvas = document.getElementById('quantumCanvas');
    if (!canvas) return;
    
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    var particles = [];
    var particleCount = 30;
    
    for (var i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.3 + 0.1,
            color: Math.random() > 0.5 ? 'rgba(215, 21, 19, 0.1)' : 'rgba(88, 3, 0, 0.1)'
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(function(particle) {
            particle.y += particle.speed;
            if (particle.y > canvas.height) {
                particle.y = 0;
                particle.x = Math.random() * canvas.width;
            }
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
