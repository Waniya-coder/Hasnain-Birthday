// 1. Hearts Background
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart-drop';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.getElementById('heart-container').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 450);

// 2. Countdown Logic
let timeLeft = 3;
const timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('progress-fill').style.width = (timeLeft / 3 * 100) + "%";
    if (timeLeft > 0) {
        document.getElementById('timer').innerText = timeLeft;
    } else {
        clearInterval(timerInterval);
        document.getElementById('countdown-overlay').style.display = 'none';
        showPage(1);
    }
}, 1000);

// 3. Typewriter Logic
function typeWriter(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "";
    let i = 0;
    const typing = setInterval(() => {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
        } else { clearInterval(typing); }
    }, 40);
}

// 4. Page Manager
function showPage(num) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    document.getElementById('page' + num).classList.add('active-page');
    
    // Typing triggers for each page
    if(num === 1) typeWriter("typing1", "You aren't just my love of life❤️, but you are my best friend and my home❣️. Today is all about you and I really really wish you'll like this...");
    if(num === 2) typeWriter("typing2", "23 years ago today, the world became brighter because you were born. I'm so glad I get to celebrate you. I really want to make this day soo special for you and i just tried this to make it some kinda special. Although every single day with you is special but ofc this day is more special than anything cuz u came in this world and honestly I feel to be the luckiest one that I have you and I m doing this for you. Believe me you r soo special and deserve every happiness of the world");
    
    // NEW: Typing for Page 4 (Promises)
    if(num === 4) typeWriter("typing4", "Hasnain, I promise to always stay by your side. I promise to support you in every step of your life no matter what,to be your safest space, and your favorite person to talk to and to be your peace. No matter where life takes us, my heart belongs to you forever and I will be beside you in every situation supporting you and telling you that you are not alone and will never be alone till I am alive.Ik things are not easy but it is also not impossible meri jaan and I PROMISE I WILL MAKE OUR HOME TOGETHER WHERE AUNTY, US AND OUR LITTLE FAMILY EVERYONE WILL BE SO HAPPY AMEEN. I will never let anyone hurt u and i also promise to heal ur every wound, hasnain mai kch undo tou nh krskti lkn han un sare dard ko aap s bht dur krdungi aur har khushi aap ko aur aunty ko laa doon gi cuz u both are my life hasnain. Mere hoty howy i will never let anyone hurt u. M aaj kl aur humesha aap k sath hun.");
    
    if(num === 5) typeWriter("typing5", "Happy Birthday, My Love! You deserve the world and so much more. Believe me i feel the luckiest and happiest person when i am with you and lit u r my flex. U are the only person I trust the most, u r my only comfort place in this chaotic world and the only person infront of whom i can be myself without any judgment fears. Thank you soo sooo soo much Hasnain for lightning up my life with your existence. YOU MEAN THE WHOLE WORLD TO ME HASNAIN.");
}

// 5. Memory Data
const memories = [
    { img: 'memories/1.jpeg', text: 'This ss is ofc so precious for me and uk why? Its because i love seeing u happy with me and believe me I will always try my level best to keep u the happiest person alive.Our laughter in this moment is my favorite sound. I love us' },
    { img: 'memories/2.jpeg', text: 'I just love this pic for no reasons but what i only know is k i can never get tired of staring u for hours.' },
    { img: 'memories/3.jpeg', text: 'I m in love with this pic cuz its only about us and I will not lie so i just love the way u r seeing me in this pic.' },
    { img: 'memories/4.jpeg', text: 'Honestly I lit want us like our family to be like this, The family we will make and i will recreate this moment ameen. I want u happy like this with our family.' },
    { img: 'memories/5.jpeg', text: 'I just love seeing u in peace and I will be your Peace, I will make a home for us and I will be ur peace when you will be tired from the whole world' },
    { img: 'memories/6.jpeg', text: 'It was the time when u gave me your hand infront of everyone and i was lit soo happy that time like this person is only mine and I can hold his hand infront of everyone that yes I am the luckiest one to have you. I just love it' },
    { img: 'memories/7.jpeg', text: 'Ofc he is my man and i really really love him.' },
    { img: 'memories/8.jpeg', text: 'Ofc I love staring you like this everywhere, talking to your eyes and your heart. I just fell in love again n again whenever i see ur eyes.' }
];

function openLetter(n) {
    document.getElementById('memory-img').src = memories[n-1].img;
    document.getElementById('memory-text').innerText = memories[n-1].text;
    document.getElementById('letter-modal').classList.remove('hidden');
}
function closeModal() { document.getElementById('letter-modal').classList.add('hidden'); }

function revealGift() {
    document.getElementById('gift-box').innerHTML = "💖";
    document.getElementById('gift-hint').innerText = "I Love You Today, Tomorrow and Forever! I LOVE YOU SOO SOO SOO MUCH";
    document.getElementById('gift-box').style.animation = "none";
}