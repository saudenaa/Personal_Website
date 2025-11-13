const moviesObject = {

  "👸👹🌹": "Beauty And The Beast",
  "🧙👓⚡": "Harry Potter",
  "🦇🃏 ": "Joker",
  "👩‍❤️‍👨🚢🥶": "Titanic",
  "👻👻🔫": "Ghostbusters",
  "🐜👨 ": "Antman",
  "🐀👨‍🍳 ": "Ratatouille",
  "🖊️📓👩‍❤️‍👨": "The notebook",
  "😈👗👠": "Devil Wears Prada",
  "📱🍎 ": "Jobs",
  "🎉🍺🎊❎": "This Is the End",
  "🔍🐟 ": "Finding Nemo",
  "👸📔 ": "Princess Diaries",
  "🐔🏃 ": "Chicken Run",
  "🕸️🕷️👨": "Spider Man",
  "🦇🤵🌆": "Batman Begins",
  "🦸‍♂️🛡️🇺🇸": "Captain America The First Avenger",
  "🧑‍🔬⚗️👹": "The Incredible Hulk",
  "🧙⚡📚": "Doctor Strange",
  "👑⚡💥": "Black Panther",
  "🦸‍♀️🇬🇷🌍": "Wonder Woman",
  "🛸👽👩‍🚀": "Guardians of the Galaxy",
  "🕴️🎩👀": "Iron Man",
  "⚡👨‍👦🚀": "Shazam!",
  "🔨⚡🌈": "Thor",
  "🪨🔥🦸": "Fantastic Four",
  "🏹🦸‍♀️🎯": "The Hunger Games",
  "🐱‍👤🌙": "Catwoman",
  "👽🌎🔫": "Men in Black",
  "🦋☠️🌌": "X-Men Apocalypse",
  "💀🔫🔥": "Ghost Rider",
  "🤖👧🌌": "Alita Battle Angel",
  "👾⚔️👩‍🚀": "Captain Marvel",
  "🦸‍♂️💀🔫": "Deadpool",
  "🕴️🔫🐶": "John Wick",
  "🐭👩‍🍳": "Ratatouille",
  "🦁👑": "The Lion King",
  "👸👠🏰": "Cinderella", 
  "👸❄️": "Frozen",
  "🐟🔍": "Finding Nemo",
  "👨‍🍳🍕": "Luca",
  "🌈🦄": "The Last Unicorn",
  "👧🐸": "The Princess and the Frog",
  "👧🏽🐾": "Zootopia",
  "🧞‍♂️🕌": "Aladdin",
  "🎶👧🎤🏝️⛰️": "Moana", 
  "🐠👑": "Finding Dory",
  "🧚✨": "Peter Pan",
  "🎉🎊📚": "Wreck It Ralph",
  "🐉👧": "Mulan",
  "👻👧🎃": "Hocus Pocus",
  "🦁🐒🌴": "The Jungle Book",
  "🧜‍♀️🌊": "The Little Mermaid",
  "👨‍🎨🖌️": "Soul",
  "🦊👮‍♂️": "Zootopia",
};

const container = document.querySelector(".container");
const controls = document.querySelector(".controls-container");
const startButton = document.getElementById("start");
const letterContainer = document.getElementById("letter-container");
const userInputSection = document.getElementById("userInputSection");
const resultText = document.getElementById("result");
const hints = Object.keys(moviesObject);
let randomHint = "", randomWord = "";
let winCount = 0, lossCount = 5;

const generateRandomValue = (array) => Math.floor(Math.random() * array.length);

const blocker = () => {
  let letterButtons = document.querySelectorAll(".letters");
  letterButtons.forEach(button => {
    button.disabled = true;
  });
  stopGame();
};

const stopGame = () => {
  controls.classList.remove("hide");
};

const generateWord = () => {
  letterContainer.classList.remove("hide");
  userInputSection.innerText = "";
  randomHint = hints[generateRandomValue(hints)];
  randomWord = moviesObject[randomHint];
  container.innerHTML = `<div id="movieHint">${randomHint}</div>`;
  let displayItem = "";

  randomWord.split("").forEach((value) => {
    displayItem += value == " " ? `<span class="inputSpace">&nbsp;</span>` : `<span class="inputSpace">_</span>`;
  });
  userInputSection.innerHTML = displayItem;
};

const init = () => {
  winCount = 0;
  lossCount = 5;
  document.getElementById("chanceCount").innerHTML = `<span>Tries Left:</span> ${lossCount}`;
  randomHint = null;
  randomWord = "";
  resultText.innerHTML = "";
  letterContainer.classList.add("hide");
  letterContainer.innerHTML = "";
  generateWord();
  
  for (let i = 65; i < 91; i++) {
    let button = document.createElement("button");
    button.classList.add("letters");
    button.innerText = String.fromCharCode(i);
    button.addEventListener("click", () => {
      let charArray = randomWord.toUpperCase().split("");
      let inputSpace = document.getElementsByClassName("inputSpace");
      
      if (charArray.includes(button.innerText)) {
        charArray.forEach((char, index) => {
          if (char === button.innerText) {
            button.classList.add("used");
            inputSpace[index].innerText = char;
            winCount += 1;
            if (winCount == charArray.length) {
              resultText.innerHTML = "You Won!";
              blocker();
              showWinPopup();
            }
          }
        });
      } else {
        lossCount -= 1;
        document.getElementById("chanceCount").innerHTML = `<span>Tries Left:</span> ${lossCount}`;
        button.classList.add("used");
        if (lossCount === 0) {
          resultText.innerHTML = "Game Over";
          blocker();
        }
      }
      button.disabled = true;
    });
    letterContainer.appendChild(button);
  }
};

const showWinPopup = () => {
  const popup = document.createElement("div");
  popup.id = "winPopup";
  popup.innerHTML = `<div class="popup-content">
                        <h2>🎉 You Won! 🎉</h2>
                        <button onclick="closePopup()">Play Again</button>
                      </div>`;
  document.body.appendChild(popup);
  confettiEffect();
};

const closePopup = () => {
  document.getElementById("winPopup").remove();
  startButton.click(); // Restart the game
};

const confettiEffect = () => {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.animationDelay = `${Math.random() * 3}s`;
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
};



startButton.addEventListener("click", () => {
  controls.classList.add("hide");
  init();
});




window.onload = () => {
  init();
};
