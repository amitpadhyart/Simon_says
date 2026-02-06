let gameSeq = [];
let userSeq = [];

let btns = ['red', 'green', 'blue', 'yellow'];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener('keypress', function() {
    if (started == false) {
        console.log('game started');
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add('flash');
    setTimeout(function() {
        btn.classList.remove('flash');
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000); 
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}


function handleColorPress(color) {
    let btn = document.querySelector(`#${color}`);
    btnFlash(btn);
    
    userSeq.push(color);
    checkAns(userSeq.length - 1);
}

function btnPress() {
    let btn = this;
    let userColor = btn.getAttribute('id');
    handleColorPress(userColor);
}

let allBtns = document.querySelectorAll('.btn');
for (btn of allBtns) {
    btn.addEventListener('click', btnPress);
}


document.addEventListener('keydown', function(event) {
    if(started) {
        if(event.key == "ArrowLeft") {
            handleColorPress("red");
        } 
        else if(event.key == "ArrowUp") {
            handleColorPress("green");
        }
        else if(event.key == "ArrowDown") {
            handleColorPress("blue");
        }
        else if(event.key == "ArrowRight") {
            handleColorPress("yellow");
        }
    }
});

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}