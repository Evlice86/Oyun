let playerName = "";
let playerColor = "";
let playerAvatar = "";
let questions = [];
let currentIndex = 0;
let votes = {};
let scores = { "Bayram":0, "Mehmet":0, "Ömer":0, "Eyüp":0, "Tolga":0 };
let timeLeft = 15;
let timer;
let phase = "add";
let hasVoted = false;

const playerNameEl = document.getElementById("playerName");
const playerAvatarEl = document.getElementById("playerAvatar");
const loginDiv = document.getElementById("loginDiv");
const gameDiv = document.getElementById("gameDiv");
const questionEl = document.getElementById("question");
const timerEl = document.getElementById("timer");
const input = document.getElementById("questionInput");
const nameInput = document.getElementById("nameInput");
const resultEl = document.getElementById("result");
const scoresEl = document.getElementById("scores");
const buttons = document.querySelectorAll(".buttons button");
const votePop = document.getElementById("votePop");

buttons.forEach(b => b.disabled = true);

// WhatsApp linkten isim gelirse
const urlParams = new URLSearchParams(window.location.search);
const nameParam = urlParams.get("name");
if(nameParam && nameParam.trim() !== "") {
  nameInput.value = nameParam;
  setName();
}

function getRandomColor() {
  const colors = ["#FF0080","#00FFFF","#FFDD00","#FF6600","#00FF66","#9900FF"];
  return colors[Math.floor(Math.random()*colors.length)];
}

function getRandomAvatar() {
  const avatars = ["😎","🤖","👽","🐱","🦄","🐸","🦊"];
  return avatars[Math.floor(Math.random()*avatars.length)];
}

function setName() {
  if (nameInput.value.trim() === "") return;
  playerName = nameInput.value.trim();
  playerColor = getRandomColor();
  playerAvatar = getRandomAvatar();
  playerNameEl.innerText = `Kullanıcı: ${playerName}`;
  playerNameEl.style.color = playerColor;
  playerAvatarEl.innerText = playerAvatar;
  loginDiv.style.display = "none";
  gameDiv.style.display = "block";
}

function addQuestion() {
  if (input.value.trim() === "") return;
  questions.push(input.value);
  input.value = "";
  questionEl.innerText = `Toplam soru: ${questions.length}`;
}

function startGame() {
  if (questions.length === 0) return;
  currentIndex = 0;
  showQuestion();
}

function showQuestion() {
  phase = "voting";
  votes = {};
  timeLeft = 15;
  hasVoted = false;
  localStorage.removeItem("voted");

  questionEl.innerText = questions[currentIndex];
  timerEl.innerText = `⏳ ${timeLeft}`;
  resultEl.innerHTML = "";
  buttons.forEach(b => b.disabled = false);

  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `⏳ ${timeLeft}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showResults();
    }
  }, 1000);
}

function vote(name) {
  if (phase !== "voting") return;
  if (hasVoted || localStorage.getItem("voted")) {
    alert("Zaten oy verdin!");
    return;
  }

  votes[name] = (votes[name] || 0) + 1;
  hasVoted = true;
  localStorage.setItem("voted", "true");
  buttons.forEach(b => b.disabled = true);

  playerAvatarEl.classList.add("avatar-vote");
  setTimeout(()=>{playerAvatarEl.classList.remove("avatar-vote");},500);
}

function showResults() {
  phase = "result";

  for (let name in votes) {
    scores[name] += votes[name];
  }

  let html = "<h3>📊 Sonuç</h3>";
  for (let name in votes) {
    html += `<p>${name}: ${votes[name]}</p>`;
  }
  resultEl.innerHTML = html;

  let scoreHTML = "<h3>🏆 Puan Tablosu</h3>";
  for (let name in scores) {
    scoreHTML += `<p>${name}: ${scores[name]}</p>`;
  }
  scoresEl.innerHTML = scoreHTML;

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < questions.length) {
      showQuestion();
    } else {
      questionEl.innerText = "Oyun bitti 🎉";
      timerEl.innerText = "";
      resultEl.innerHTML += "<p>Tüm sorular tamamlandı. Yeniden başlatmak için sayfayı yenileyin.</p>";
    }
  }, 5000);
}

// WhatsApp link oluşturucu
function generateLink() {
  const name = document.getElementById("shareName").value.trim();
  if(name === "") {
    alert("Lütfen bir isim girin!");
    return;
  }
  const baseURL = window.location.origin + window.location.pathname;
  const fullLink = `https://wa.me/?text=${encodeURIComponent(baseURL + "?name=" + name)}`;
  document.getElementById("shareLink").innerHTML = `<a href="${fullLink}" target="_blank">${fullLink}</a>`;
}