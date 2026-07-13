// =========================
// LOADING
// =========================

window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    setTimeout(() => {
        loading.classList.add("hide-loading");
    }, 1800);

});


// =========================
// BUTTON SCROLL
// =========================

const btn = document.getElementById("mulai");

btn.addEventListener("click", () => {

    document.querySelector(".gallery").scrollIntoView({
        behavior: "smooth"
    });

});


// =========================
// SLIDESHOW
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

function nextSlide(){

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

}

setInterval(nextSlide, 3500);


// klik dot
dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        current=index;
        showSlide(current);

    });

});


// =========================
// FLOATING BLUE HEARTS
// =========================

const container = document.querySelector(".petals");

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "🩵";

    heart.style.position = "fixed";

    heart.style.left = Math.random()*100+"vw";
    heart.style.top = Math.random()*100+"vh";

    heart.style.fontSize = (18+Math.random()*20)+"px";

    heart.style.opacity = .15 + Math.random()*.4;

    heart.style.pointerEvents = "none";

    heart.style.userSelect = "none";

    heart.style.zIndex = "-1";

    const x = (Math.random()-0.5)*250;
    const y = (Math.random()-0.5)*180;
    const rotate = 360 + Math.random()*360;

    heart.animate([

        {
            transform:"translate(0,0) rotate(0deg)"
        },

        {
            transform:`translate(${x}px,${y}px) rotate(${rotate}deg)`
        },

        {
            transform:"translate(0,0) rotate(720deg)"
        }

    ],{

        duration:8000 + Math.random()*5000,

        iterations:Infinity,

        direction:"alternate",

        easing:"ease-in-out"

    });

    container.appendChild(heart);

}

for(let i=0;i<15;i++){

    createHeart();

}


/* =====================================
   LOVE CLICK EFFECT
===================================== */

document.addEventListener("click",function(e){

const love=document.createElement("div");

love.innerHTML="🩵";

love.style.position="fixed";

love.style.left=e.clientX+"px";

love.style.top=e.clientY+"px";

love.style.fontSize="24px";

love.style.pointerEvents="none";

love.style.animation="naikLove 1.5s forwards";

document.body.appendChild(love);

setTimeout(()=>{

love.remove();

},1500);

});

/* =====================================
   STYLE UNTUK LOVE
===================================== */

const style=document.createElement("style");

style.innerHTML=`

@keyframes naikLove{

0%{

opacity:1;

transform:translate(-50%,-50%) scale(1);

}

100%{

opacity:0;

transform:translate(-50%,-140px) scale(2);

}

}

`;

document.head.appendChild(style);


// =========================
// FADE VIDEO SAAT MUNCUL
// =========================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.animate([

                {
                    opacity:0,
                    transform:"translateY(40px)"
                },

                {
                    opacity:1,
                    transform:"translateY(0)"
                }

            ],{

                duration:900,
                fill:"forwards"

            });

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".video-card,.letter")
.forEach(el=>observer.observe(el));
