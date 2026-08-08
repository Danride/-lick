let coins = 0;

let clickPower = 1;

let totalClicks = 0;

let bonusClick = 0;

let bonusLuck = 0;

let bonusCrit = 0;


const coinsElement =
    document.getElementById("coins");

const clickPowerElement =
    document.getElementById("clickPower");

const clickButton =
    document.getElementById("clickButton");


function getTotalClickPower() {

    return clickPower + bonusClick;

}


function updateGameUI() {

    coinsElement.textContent =
        coins.toLocaleString("ru-RU");

    clickPowerElement.textContent =
        getTotalClickPower();

}


function createClickEffect() {

    const effect =
        document.createElement("div");

    effect.className =
        "click-effect";

    let amount =
        getTotalClickPower();


    /* КРИТ */

    const critChance =
        bonusCrit / 100;

    const isCritical =
        Math.random() < critChance;


    if (isCritical) {

        amount *= 2;

        effect.classList.add(
            "critical-effect"
        );

        effect.textContent =
            "CRIT +" + amount;

    } else {

        effect.textContent =
            "+" + amount;

    }


    coins += amount;


    const randomX =
        Math.random() * 80 - 40;

    effect.style.setProperty(
        "--x",
        randomX + "px"
    );

    clickButton.appendChild(
        effect
    );


    setTimeout(() => {

        effect.remove();

    }, 700);

}


function clickPlayer() {

    totalClicks++;

    createClickEffect();

    updateGameUI();

    updateCharacter();

    updateShopUI();

}


clickButton.addEventListener(
    "click",
    clickPlayer
);


updateGameUI();