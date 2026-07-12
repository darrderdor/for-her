// ======================================
// LOVE LETTER POPUP
// ======================================

const popup = document.getElementById("popup");
const letterBtn = document.getElementById("letterBtn");
const closeBtn = document.getElementById("close");

letterBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});

// ======================================
// RELATIONSHIP TIMER
// ======================================

// Change this to your anniversary ❤️
const startDate = new Date("2026-04-03T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;

    const minutes = Math.floor(diff / (1000 * 60)) % 60;

    const seconds = Math.floor(diff / 1000) % 60;

    document.getElementById("counter").innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;

}

updateCounter();
setInterval(updateCounter, 1000);

// ======================================
// FLOATING HEARTS
// ======================================

const floatingHearts = document.getElementById("floatingHearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floatHeart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 18) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 400);

// ======================================
// QUIZ VARIABLES
// ======================================

const secretBtn = document.getElementById("secretBtn");

const question = document.getElementById("question");

const answers = document.getElementById("answers");

const result = document.getElementById("result");

const quiz = [

{
    question:"Yang kta paling suka?",
    answers:[
        "A. You ❤️",
        "B. Tidur ",
        "C. Vanilla ",
        "D. Makan "
    ],
    correct:0
},

{
    question:"Tempat paling kta suka?",
    answers:[
        "A. Rumah",
        "B. Kampus",
        "C. Anywhere with you ❤️",
        "D. Kopken "
    ],
    correct:2
},

{
    question:"How much do I love you?",
    answers:[
        "A little",
        "A lot",
        "Infinity ❤️",
        "Maybe"
    ],
    correct:2
}

];

let currentQuestion = 0;

// ======================================
// LOAD QUIZ
// ======================================

function loadQuestion() {

    if (currentQuestion >= quiz.length) {

        question.innerHTML = "🎉 ANJAYY BETUL SEMUA!!";

        answers.innerHTML = "";

        result.innerHTML = "❤️ I LOVE YOU ❤️";

        secretBtn.disabled = false;

        secretBtn.classList.add("unlocked");

        secretBtn.innerHTML = "🎁 Open Surprise ❤️";

        return;

    }

    question.innerHTML = quiz[currentQuestion].question;

    answers.innerHTML = "";

    quiz[currentQuestion].answers.forEach((answer,index)=>{

        const btn = document.createElement("button");

        btn.className = "answerBtn";

        btn.innerHTML = answer;

        btn.onclick = () => {

            if(index === quiz[currentQuestion].correct){

                result.innerHTML = "✅ Correct ❤️";

            }else{

                result.innerHTML = "😂 Salah woi";

            }

            currentQuestion++;

            setTimeout(loadQuestion,700);

        };

        answers.appendChild(btn);

    });

}

loadQuestion();

// ======================================
// CONFETTI
// ======================================

function confetti(){

    for(let i=0;i<100;i++){

        const emoji=document.createElement("div");

        emoji.innerHTML=["❤️","💖","🌸","✨","💕"][Math.floor(Math.random()*5)];

        emoji.style.position="fixed";

        emoji.style.left=Math.random()*100+"vw";

        emoji.style.top="-50px";

        emoji.style.fontSize=(20+Math.random()*20)+"px";

        emoji.style.pointerEvents="none";

        emoji.style.zIndex="9999";

        document.body.appendChild(emoji);

        let y=-50;

        const speed=2+Math.random()*4;

        const drift=(Math.random()-0.5)*3;

        const fall=setInterval(()=>{

            y+=speed;

            emoji.style.top=y+"px";

            emoji.style.left=(parseFloat(emoji.style.left)+drift)+"px";

            emoji.style.transform=`rotate(${y*2}deg)`;

            if(y>window.innerHeight+50){

                clearInterval(fall);

                emoji.remove();

            }

        },16);

    }

}

// ======================================
// SECRET BUTTON
// ======================================

secretBtn.addEventListener("click",()=>{

    confetti();

    setTimeout(()=>{

        alert(`❤️

Hi Sayang,

Thank you udah buka website abal abal ini.

I know it's simple,
tapi isokelaaa.

I love you today,
tomorrow,
and every day after that.

❤️`);

    },700);

});