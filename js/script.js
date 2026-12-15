const panes=[...document.querySelectorAll('.step-pane')];
const progressFill=document.getElementById('progressFill');
const stepLabel=document.getElementById('stepLabel');
const progressPercent=document.getElementById('progressPercent');
let currentStep=0;
function goToStep(index){
 currentStep=Math.max(0,Math.min(index,panes.length-1));
 panes.forEach((pane,i)=>pane.classList.toggle('active',i===currentStep));
 const pct=Math.round(((currentStep+1)/panes.length)*100);
 progressFill.style.width=pct+'%';progressPercent.textContent=pct+'%';
 stepLabel.textContent=currentStep===6?'COMPLETE':'STEP '+(currentStep+1)+' OF 6';
 burstHearts(currentStep===6?28:8);
}
document.getElementById('startBtn').addEventListener('click',()=>goToStep(1));
const quizReply=document.getElementById('quizReply');
const quizContinue=document.getElementById('quizContinue');
document.getElementById('yesBtn').addEventListener('click',()=>{
 quizReply.textContent='Correct answer! Your boyfriend awards you 1,000 kisses and a lifetime membership. 😘❤️';
 quizContinue.hidden=false;burstHearts(22);
});
let noCount=0;const noBtn=document.getElementById('noBtn');
function dodgeNo(){noCount++;quizReply.textContent=noCount===1?'Hmm… that button seems to be shy. Try again. 😂':'The NO button has left the chat. Please select YES, Princess. 😭';const parent=noBtn.parentElement;const maxX=Math.max(0,parent.clientWidth-noBtn.offsetWidth-10);noBtn.style.transform=`translate(${Math.random()*Math.min(maxX,90)-30}px,${Math.random()*22-11}px)`;if(noCount>=3){noBtn.textContent='Okay fine… YES? 😂';noBtn.onclick=()=>document.getElementById('yesBtn').click();}}
noBtn.addEventListener('mouseenter',dodgeNo);noBtn.addEventListener('click',dodgeNo);
quizContinue.addEventListener('click',()=>goToStep(2));
document.getElementById('letterContinue').addEventListener('click',()=>goToStep(3));
const reasons=['Your smile could make my bad day resign immediately.','You are cute even when you\'re being a tiny headache. 😂','You make my heart do things it has not been trained for.','I would share my fries with you. Please understand how serious that is.','Your laugh is one of my favourite sounds.','You make even doing absolutely nothing feel special.','You are my favourite notification. Even over M-Pesa. 😭','Because if I had to choose again, I\'d still choose you. Every time. ❤️'];
let reasonIndex=0;const reasonBtn=document.getElementById('reasonBtn');
reasonBtn.addEventListener('click',()=>{if(reasonIndex<reasons.length-1){reasonIndex++;document.getElementById('reasonText').textContent=reasons[reasonIndex];document.getElementById('reasonCounter').textContent=String(reasonIndex+1).padStart(2,'0')+' / 08';if(reasonIndex===reasons.length-1){reasonBtn.textContent='All reasons revealed! 💗';document.getElementById('reasonContinue').hidden=false;}}else{document.getElementById('reasonContinue').hidden=false;}burstHearts(5);});
document.getElementById('reasonContinue').addEventListener('click',()=>goToStep(4));
document.getElementById('memoryContinue').addEventListener('click',()=>goToStep(5));
const giftBtn=document.getElementById('giftBtn');
giftBtn.addEventListener('click',()=>{document.getElementById('giftMessage').hidden=false;giftBtn.textContent='Surprise unlocked ❤️';giftBtn.disabled=true;giftBtn.style.opacity='.7';burstHearts(24);});
document.getElementById('finishBtn').addEventListener('click',()=>goToStep(6));
document.getElementById('restartBtn').addEventListener('click',()=>{reasonIndex=0;document.getElementById('reasonText').textContent=reasons[0];document.getElementById('reasonCounter').textContent='01 / 08';reasonBtn.textContent='Show me another reason ✨';document.getElementById('reasonContinue').hidden=true;quizContinue.hidden=true;quizReply.textContent='Choose wisely, Princess… 😂';giftBtn.disabled=false;giftBtn.textContent='Unlock my surprise 🔐';giftBtn.style.opacity='1';document.getElementById('giftMessage').hidden=true;noCount=0;noBtn.textContent='No 🙄';noBtn.style.transform='';goToStep(0);});
const songs={'know-you':'assets/music/know-you.mp3','october':'assets/music/we-fell-in-love-in-october.mp3'};
const songSelect=document.getElementById('songSelect'),loveSong=document.getElementById('loveSong'),musicBtn=document.getElementById('musicBtn');
loveSong.src=songs[songSelect.value];
songSelect.addEventListener('change',()=>{const playing=!loveSong.paused;loveSong.src=songs[songSelect.value];if(playing)loveSong.play().catch(()=>{});});
musicBtn.addEventListener('click',async()=>{if(loveSong.paused){try{await loveSong.play();musicBtn.textContent='❚❚ Pause soundtrack';}catch{alert('Tap Play again to start the song.');}}else{loveSong.pause();musicBtn.textContent='▶ Play our soundtrack';}});
function burstHearts(count){const layer=document.querySelector('.sparkle-layer');for(let i=0;i<count;i++){const heart=document.createElement('span');heart.className='floating-heart';heart.textContent=Math.random()>.25?'♥':'♡';heart.style.left=Math.random()*100+'%';heart.style.fontSize=(12+Math.random()*20)+'px';heart.style.animationDuration=(3+Math.random()*3)+'s';layer.appendChild(heart);setTimeout(()=>heart.remove(),6200);}}
setInterval(()=>burstHearts(1),2600);
goToStep(0);
