let result = document.getElementById("result");
let guessInput = document.getElementById("guessInput");
let guessButton = document.getElementById("guessButton");
let startArea = document.getElementById("startArea");
let gameArea = document.getElementById("gameArea");

let answer = Math.floor(Math.random() * 100) + 1;
console.log(answer);

let count = 0;

let countText = document.getElementById("countText");

let gameOver = false;

let restartButton = document.getElementById("restartButton");


let title = document.getElementById("title");
console.log(title);

title.innerText = "업다운 숫자 맞추기!";

let StartButton = document.getElementById("StartButton");
console.log(StartButton);

StartButton.addEventListener("click", function() {
    title.innerText = "게임시작!";
    startArea.style.display = "none";
    gameArea.style.display = "block";

    console.log(gameArea);
    console.log(gameArea.style.display);
});

guessButton.addEventListener("click", function() {

    if (guessInput.value === "") {
        result.innerText = "숫자를 입력해주세요!";
        return;
    } else if (guessInput.value < 1) {
        result.innerText = "1이상의 숫자를 입력해주세요!";
        return;
    } else if (guessInput.value > 100) {
        result.innerText = "100이하의 숫자를 입력해주세요!";
        return;
    }

    let number = Number(guessInput.value);

    if (number > answer) {
        result.innerText = "다운!";
        count++;
        countText.innerText = "시도 횟수: " + count + "회";
    } else if (number < answer) {
        result.innerText = "업!";
        count++;
        countText.innerText = "시도 횟수: " + count + "회";
    } else if (number == answer) {
        result.innerText = "정답!";
        countText.innerText = "시도 횟수: " + count + "회";
        gameOver = true;
    }

    if (gameOver === true) {
    return;
    }
});


restartButton.addEventListener("click", function() {
    answer = Math.floor(Math.random() * 100) + 1;
    count = 0;
    gameOver = false;
    guessInput.value = "";
    result.innerText = "";
    countText.innerText = "";

});