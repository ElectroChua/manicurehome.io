(function cleanUrl() {
    if (window.location.pathname.endsWith('.html') && window.history && window.history.replaceState) {
        const cleanPath = window.location.pathname === '/index.html'
            ? '/'
            : window.location.pathname.replace(/\.html$/, '');
        window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    }
})();

(function initSparkles() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('sparkleCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const sparkles = [];

    class Sparkle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.life = Math.random() * 100 + 50;
            this.maxLife = this.life;
            this.alpha = 0;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life--;
            if (this.maxLife - this.life < 20) this.alpha += 0.05;
            else if (this.life < 20) this.alpha -= 0.05;
            if (this.alpha < 0) this.alpha = 0;
            if (this.alpha > 0.8) this.alpha = 0.8;
            if (this.life <= 0 || this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, ' + this.alpha + ')';
            ctx.fill();
        }
    }

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const target = window.innerWidth < 768 ? 30 : 75;
        while (sparkles.length < target) sparkles.push(new Sparkle());
        while (sparkles.length > target) sparkles.pop();
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let rafId = null;
    function animate() {
        if (document.hidden) {
            rafId = null;
            return;
        }
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < sparkles.length; i++) {
            sparkles[i].update();
            sparkles[i].draw();
        }
        rafId = requestAnimationFrame(animate);
    }
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && rafId === null) {
            rafId = requestAnimationFrame(animate);
        }
    });
    animate();
})();

(function initConversionTracking() {
    function sendLeadConversion(eventName, label) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: eventName,
            page_path: window.location.pathname
        });
        if (typeof gtag === 'function') {
            gtag('event', 'generate_lead', {
                event_category: 'conversion',
                event_label: label,
                page_path: window.location.pathname,
                value: 1,
                transport_type: 'beacon'
            });
            gtag('event', 'conversion', {
                send_to: 'AW-18492550691/ehVeCJuz45gdEKPc9_FE',
                transport_type: 'beacon'
            });
        }
    }

    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
        link.addEventListener('click', function () {
            sendLeadConversion('whatsapp_click', 'WhatsApp Click');
        });
    });

    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.addEventListener('click', function () {
            sendLeadConversion('phone_call_click', 'Phone Call Click');
        });
    });
})();
