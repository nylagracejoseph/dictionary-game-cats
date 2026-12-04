// track what state the cats are in
let currentState = 0;

const states = [
    {
        label: "current state: chilling",
        message: "both cats are chilling on the rug :)"
    },
    {
        label: "current state: zoomies!",
        message: "both cats are bouncing off the walls!!"
    },
    {
        label: "current state: yarn attack",
        message: "not your yarn ball anymore."
    }
];

// function 1: runs when the user clicks either cat
function petCat(catType) {
    const speechBubble = document.getElementById("cat-speech");
    if (!speechBubble) return;

    if (catType === "orange") {
        speechBubble.textContent = "orange cat: purrrrr... *kneads biscuits*";
    }  else {
        speechBubble.textContent = "tuxedo cat: meoww! *headbutts your hand*";
    }
}

// function 2: change activity
function cycleMood() {
    const speechBubble = document.getElementById("cat-speech");
    const moodLabel = document.getElementById("mood-label");
    const orangeCat = document.getElementById("orange-cat");
    const tuxedoCat = document.getElementById("tuxedo-cat");
    const yarnBall = document.getElementById("yarn-ball");

    //go to next activity
    currentState = (currentState + 1) % states.length;
    const activeState = states[currentState];

    // update text on screen
    moodLabel.textContent = states[currentState].label;
    speechBubble.textContent = states[currentState].message;

    //reset animations
    if (orangeCat) orangeCat.classList.remove("zoomies-active");
    if (tuxedoCat) tuxedoCat.classList.remove("zoomies-active");
    if (yarnBall) yarnBall.setAttribute("transform", "translate(0,0)");

    //visual change based on state
    if (currentState === 1) {
        //zoomies bounce
        if (orangeCat) orangeCat.classList.add("zoomies-active");
        if (tuxedoCat) tuxedoCat.classList.add("zoomies-active");
    } else if (currentState === 2) {
        //move yarn ball closer to tuxedo cat
        if (yarnBall) yarnBall.setAttribute("transform", "translate(65, -5)");
    }
}