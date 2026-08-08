const upgrades = {

    1: {
        price: 10,
        power: 1,
        level: 0,
        repeatable: true
    },

    2: {
        price: 100000,
        power: 8,
        level: 0,
        repeatable: false
    },

    3: {
        price: 1000000,
        power: 16,
        level: 0,
        repeatable: false
    },

    4: {
        price: 10000000,
        power: 32,
        level: 0,
        repeatable: false
    },

    5: {
        price: 100000000,
        power: 64,
        level: 0,
        repeatable: false
    },

    6: {
        price: 10000000000,
        power: 128,
        level: 0,
        repeatable: false
    }

};


function buyUpgrade(id) {

    const upgrade = upgrades[id];

    if (!upgrade) {
        return;
    }


    /*
    Проверяем, хватает ли кликов
    */

    if (coins < upgrade.price) {
        return;
    }


    /*
    Забираем клики
    */

    coins -= upgrade.price;


    /*
    Увеличиваем силу клика
    */

    clickPower += upgrade.power;


    /*
    Увеличиваем уровень
    */

    upgrade.level++;


    /*
    Первое улучшение можно покупать
    много раз.

    Цена:

    10
    15
    23
    35
    53
    ...
    */

    if (upgrade.repeatable) {

        upgrade.price =
            Math.ceil(
                upgrade.price * 1.5
            );

    }


    /*
    Остальные улучшения
    покупаются только один раз.
    */

    if (!upgrade.repeatable) {

        const button =
            document.getElementById(
                "upgrade" + id + "Button"
            );

        if (button) {

            button.textContent =
                "КУПЛЕНО";

            button.disabled = true;

        }

    }


    updateGameUI();

    updateShopUI();

}


/*
=========================================
ОБНОВЛЕНИЕ МАГАЗИНА
=========================================
*/

function updateShopUI() {

    /*
    Первое улучшение
    */

    const button1 =
        document.getElementById(
            "upgrade1Button"
        );


    if (button1) {

        button1.textContent =
            upgrades[1].price
                .toLocaleString("ru-RU")
            + " 🪙";

    }


    /*
    Уровень первого улучшения
    */

    const level1 =
        document.getElementById(
            "upgrade1Level"
        );


    if (level1) {

        level1.textContent =
            upgrades[1].level;

    }


    /*
    Остальные улучшения
    */

    for (
        let i = 2;
        i <= 6;
        i++
    ) {

        const button =
            document.getElementById(
                "upgrade" + i + "Button"
            );


        if (!button) {
            continue;
        }


        if (
            upgrades[i].level > 0
        ) {

            button.textContent =
                "КУПЛЕНО";

            button.disabled =
                true;

        }

    }

}


/*
=========================================
КНОПКИ МАГАЗИНА
=========================================
*/

for (
    let i = 1;
    i <= 6;
    i++
) {

    const button =
        document.getElementById(
            "upgrade" + i + "Button"
        );


    if (!button) {
        continue;
    }


    button.addEventListener(
        "click",
        function () {

            buyUpgrade(i);

        }
    );

}


/*
Первоначальное состояние
*/

updateShopUI();