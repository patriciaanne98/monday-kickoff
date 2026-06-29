const messages = [
  {
    title: "🏆 Today's Match",
    text: "✓ Learn something new.\n✓ Help someone.\n✓ Finish one meaningful task."
  },
  {
    title: "⚽ Kickoff Moment",
    text: "Today's win doesn't have to be big.\nSmall progress is still progress."
  },
  {
    title: "⭐ Small Win Challenge",
    text: "One conversation.\nOne good idea.\nOne small win.\nThat's a successful day."
  },
  {
    title: "Today's Goal",
    text: "Take your best shot.\nThen enjoy the journey."
  },
  {
    title: "🌍 Match Day Reminder",
    text: "Celebrate progress.\nSupport your teammates.\nHave fun along the way."
  },
  {
    title: "🏅 Monday Momentum",
    text: "If you're reading this...\nYou've already kicked off the week.\nKeep going! You've got this."
  },
  {
    title: "🤝 Team Spirit",
    text: "Great teams look out for one another.\nMake someone's day a little easier."
  },
  {
    title: "⚽ Next Play",
    text: "Focus on the next play.\nOne task at a time."
  },
  {
    title: "✨ Good Start",
    text: "A good week starts with a good attitude\nand one small step forward."
  },
  {
    title: "🏆 Weekly Win",
    text: "Be kind.\nStay curious.\nCelebrate one small win."
  }
];

const kickoffBtn = document.getElementById("kickoffBtn");
const buttonText = document.getElementById("buttonText");
const loading = document.getElementById("loading");
const messageCard = document.getElementById("messageCard");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const trophy = document.getElementById("trophy");
const rollingBall = document.getElementById("rollingBall");
const flash = document.querySelector(".stadium-flash");
const confettiLayer = document.getElementById("confettiLayer");

let lastIndex = -1;

function getRandomMessage() {
  let index;

  do {
    index = Math.floor(Math.random() * messages.length);
  } while (index === lastIndex);

  lastIndex = index;
  return messages[index];
}

function launchConfetti() {
  const pieces = ["⚽", "🏆", "✨", "⭐", "🎉"];

  for (let i = 0; i < 24; i++) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 1.5 + 2 + "s";
    confetti.style.fontSize = Math.random() * 12 + 12 + "px";

    confettiLayer.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3600);
  }
}

function playAnimation() {
  kickoffBtn.classList.add("clicked");
  rollingBall.classList.add("roll");
  flash.classList.add("flash");
  trophy.classList.add("glow");

  setTimeout(() => {
    kickoffBtn.classList.remove("clicked");
    rollingBall.classList.remove("roll");
    flash.classList.remove("flash");
    trophy.classList.remove("glow");
  }, 1200);
}

function showNewMatch() {
  const match = getRandomMessage();

  playAnimation();

  buttonText.textContent = "Kicking Off...";
  messageCard.classList.add("hidden");
  loading.classList.remove("hidden");

  setTimeout(() => {
    loading.classList.add("hidden");

    messageTitle.textContent = match.title;
    messageText.textContent = match.text;

    messageCard.classList.remove("hidden");
    buttonText.textContent = "Next Match";

    launchConfetti();
  }, 1200);
}

kickoffBtn.addEventListener("click", showNewMatch);