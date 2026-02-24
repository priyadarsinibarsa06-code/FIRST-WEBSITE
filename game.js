let score = 0;
let timeLeft = 30;
let timer;
let soundEnabled = false;

// enable sound (browser unblock)
function enableSound(){
  const sounds = document.querySelectorAll("audio");

  sounds.forEach(sound=>{
    sound.muted = true;
    sound.play().then(()=>{
      sound.pause();
      sound.currentTime = 0;
      sound.muted = false;
    });
  });

  soundEnabled = true;
  document.getElementById("enableSoundBtn").innerText = "✅ SOUND ENABLED";
}

// random target move
function moveTarget(){
  const target = document.getElementById("target");
  const box = document.querySelector(".game-box");

  const maxX = box.clientWidth - target.clientWidth;
  const maxY = box.clientHeight - target.clientHeight;

  target.style.left = Math.random() * maxX + "px";
  target.style.top  = Math.random() * maxY + "px";
}

// hit target
function hitTarget(){
  if(!soundEnabled){
    alert("Please ENABLE SOUND first 🔊");
    return;
  }

  score++;
  document.getElementById("score").innerText = score;

  // play gun sound
  const sound = document.getElementById("akmSound");
  sound.currentTime = 0;
  sound.play();

  moveTarget();
}

// timer start
function startGame(){
  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    if(timeLeft <= 0){
      clearInterval(timer);
      alert("Game Over! Score: " + score);
    }
  },1000);
}

// restart game
function restartGame(){
  clearInterval(timer);
  score = 0;
  timeLeft = 30;

  document.getElementById("score").innerText = 0;
  document.getElementById("time").innerText = 30;

  moveTarget();
  startGame();
}

// auto start
window.onload = ()=>{
  moveTarget();
  startGame();
};