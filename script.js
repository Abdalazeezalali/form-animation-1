const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');
let time = 0;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function drawLiquid() {
    time += 0.005;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < 3; i++) {
        const shift = i * 2;
        const r = 100 + Math.sin(time + shift) * 50;
        const g = 50 + Math.cos(time + shift) * 50;
        const b = 200 + Math.sin(time * 0.5) * 55;

        const grad = ctx.createRadialGradient(
            width / 2 + Math.sin(time + shift) * (width / 3),
            height / 2 + Math.cos(time * 0.7 + shift) * (height / 3),
            0,
            width / 2 + Math.sin(time + shift) * (width / 3),
            height / 2 + Math.cos(time * 0.7 + shift) * (height / 3),
            width * 0.8
        );

        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.15)`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
    }
    requestAnimationFrame(drawLiquid);
}

document.querySelectorAll('.magnetic-wrap').forEach(wrap => {
    wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        wrap.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
    });
    wrap.addEventListener('mouseleave', () => {
        wrap.style.transform = `translate(0, 0)`;
    });
});

function goToStep(step) {
    if (step > 1) {
        const currentInputs = document.querySelectorAll(`.form-step.active input, .form-step.active select, .form-step.active textarea`);
        let valid = true;
        currentInputs.forEach(input => {
            if (!input.checkValidity()) {
                valid = false;
                input.parentElement.classList.add('shake');
                setTimeout(() => input.parentElement.classList.remove('shake'), 400);
            }
        });
        if (!valid) return;
    }

    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');

    document.querySelectorAll('.step-dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx < step);
    });

    const texts = ["Basic Information", "Project Scope", "Final Review"];
    document.getElementById('stepSubtext').innerText = texts[step - 1];

    if (step === 3) {
        document.getElementById('review-name').innerText = document.getElementById('name').value;
        document.getElementById('review-budget').innerText = document.getElementById('budget').options[document.getElementById('budget').selectedIndex].text;
    }
}

const card = document.getElementById('card');
document.addEventListener('mousemove', (e) => {
    const rotateY = (window.innerWidth / 2 - e.pageX) / 40;
    const rotateX = (window.innerHeight / 2 - e.pageY) / 40;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

document.getElementById('ultraForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.innerText = "Processing Sequence...";
    btn.style.background = "#10b981";

    setTimeout(() => {
        card.style.transition = "all 1s ease";
        card.style.transform = "scale(0.8) translateY(-100px)";
        card.style.opacity = "0";
        setTimeout(() => {
            alert("Transmission Complete. Welcome aboard.");
            window.location.reload();
        }, 800);
    }, 1500);
});

window.addEventListener('resize', resize);
resize();
drawLiquid();