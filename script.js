const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let finalText = "سرسوري";
function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

//====================
// النجوم
//====================

const stars = [];

for (let i = 0; i < 150; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        s: Math.random() * 0.5 + 0.2
    });
}

function drawStars() {
    ctx.fillStyle = "white";

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.s;

        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
}

//====================
// أماكن حروف سرسوري
//====================

const word = "سرسوري";
const points = [];

function createWord() {

    const temp = document.createElement("canvas");
    temp.width = canvas.width;
    temp.height = canvas.height;

    const c = temp.getContext("2d");

    c.fillStyle = "white";
    c.font = "bold 120px Arial";
    c.textAlign = "center";

    c.fillText(word, temp.width / 2, temp.height / 2);

    const img = c.getImageData(0, 0, temp.width, temp.height);

    for (let y = 0; y < temp.height; y += 6) {
        for (let x = 0; x < temp.width; x += 6) {

            const a = img.data[(y * temp.width + x) * 4 + 3];

            if (a > 150) {
                points.push({ x, y });
            }
        }
    }
}

createWord();

//====================
// القلوب
//====================

const hearts = [];

class Heart {

    constructor(target) {

        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;

        this.tx = target.x;
        this.ty = target.y;

        this.done = false;
    }

    update() {

        this.x += (this.tx - this.x) * 0.04;
        this.y += (this.ty - this.y) * 0.04;

        if (Math.abs(this.x - this.tx) < 1 &&
            Math.abs(this.y - this.ty) < 1) {

            this.done = true;
        }
    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.scale(0.8, 0.8);

        ctx.fillStyle = "#ff3366";

        ctx.beginPath();

        ctx.moveTo(0,0);

        ctx.bezierCurveTo(-5,-5,-10,3,0,12);

        ctx.bezierCurveTo(10,3,5,-5,0,0);

        ctx.fill();

        ctx.restore();

    }

}

points.forEach(p => hearts.push(new Heart(p)));
let ready = false;

//====================
// تشغيل القلوب تدريجيًا
//====================

function updateHearts() {

    hearts.forEach(h => {
        h.update();
        h.draw();
    });

}

//====================
// قلب كبير (بعد اكتمال الاسم)
//====================

function heartShape(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
    };
}

const bigHeart = [];

for (let i = 0; i < 200; i++) {
    let t = Math.random() * Math.PI * 2;
    let p = heartShape(t);

    bigHeart.push({
        x: canvas.width / 2 + p.x * 10,
        y: canvas.height / 2 + p.y * 10
    });
}

//====================
// رسم القلب الكبير
//====================

let showBigHeart = false;

function drawBigHeart() {

    ctx.fillStyle = "#ff3366";

    bigHeart.forEach(p => {

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

    });

}

//====================
// انفجار بسيط
//====================

const particles = [];

function explode() {

    for (let i = 0; i < 100; i++) {

        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            dx: (Math.random() - 0.5) * 6,
            dy: (Math.random() - 0.5) * 6,
            life: 80
        });

    }

    showBigHeart = true;
}

//====================
// تحديث الانفجار
//====================

function updateExplosion() {

    particles.forEach(p => {

        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.fillStyle = "#ff3366";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

    });

}

//====================
// الاسم النهائي
//====================

function drawName() {

    ctx.fillStyle = "#ff3366";
    ctx.font = "bold 80px Arial";
    ctx.textAlign = "center";
    ctx.shadowColor = "#ff3366";
    ctx.shadowBlur = 30;

    ctx.fillText(finalText, canvas.width / 2, canvas.height / 2);
}

//====================
// الحلقة الرئيسية
//====================

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawStars();

    if (!ready) {
        updateHearts();
    }

    if (ready) {
        updateExplosion();
        drawBigHeart();
        drawName();
    }

    requestAnimationFrame(animate);
}

animate();

//====================
// تشغيل المرحلة الثانية
//====================

setTimeout(() => {
    ready = true;
    explode();

    // بعد شوية من الانفجار يتغير النص
    setTimeout(() => {
        finalText = "بحبك";
    }, 1500);

}, 5000);
