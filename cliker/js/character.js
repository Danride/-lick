const inventory = [];

const equipped = {

    head: null,
    shirt: null,
    gloves: null,
    pants: null,
    shoes: null,
    hat: null

};


/*
=========================================
ПРЕДМЕТЫ
=========================================
*/


const commonItems = [

    {
        name: "Уличная кепка",
        slot: "head",
        click: 1,
        luck: 1,
        crit: 0,
        rarity: "common"
    },

    {
        name: "Старая футболка",
        slot: "shirt",
        click: 2,
        luck: 0,
        crit: 1,
        rarity: "common"
    },

    {
        name: "Кожаные перчатки",
        slot: "gloves",
        click: 1,
        luck: 2,
        crit: 1,
        rarity: "common"
    },

    {
        name: "Уличные штаны",
        slot: "pants",
        click: 2,
        luck: 1,
        crit: 0,
        rarity: "common"
    },

    {
        name: "Грубые ботинки",
        slot: "shoes",
        click: 3,
        luck: 0,
        crit: 1,
        rarity: "common"
    },

    {
        name: "Капюшон",
        slot: "hat",
        click: 1,
        luck: 3,
        crit: 0,
        rarity: "common"
    }

];


const rareItems = [

    {
        name: "Неоновая куртка",
        slot: "shirt",
        click: 10,
        luck: 3,
        crit: 2,
        rarity: "rare"
    },

    {
        name: "Тактические перчатки",
        slot: "gloves",
        click: 7,
        luck: 4,
        crit: 3,
        rarity: "rare"
    },

    {
        name: "Неоновые кроссовки",
        slot: "shoes",
        click: 12,
        luck: 2,
        crit: 3,
        rarity: "rare"
    },

    {
        name: "Бандитская маска",
        slot: "head",
        click: 8,
        luck: 5,
        crit: 2,
        rarity: "rare"
    }

];


const superRareItems = [

    {
        name: "Кибернетический капюшон",
        slot: "hat",
        click: 30,
        luck: 8,
        crit: 5,
        rarity: "super"
    },

    {
        name: "Куртка босса",
        slot: "shirt",
        click: 45,
        luck: 10,
        crit: 7,
        rarity: "super"
    },

    {
        name: "Перчатки киллера",
        slot: "gloves",
        click: 35,
        luck: 6,
        crit: 10,
        rarity: "super"
    }

];


/*
=========================================
УНИКАЛЬНЫЕ ПРЕДМЕТЫ
=========================================
*/


const uniqueRareItems = [

    {
        name: "Золотая маска",
        slot: "head",
        click: 75,
        luck: 15,
        crit: 8,
        rarity: "unique"
    },

    {
        name: "Пиджак босса",
        slot: "shirt",
        click: 100,
        luck: 12,
        crit: 12,
        rarity: "unique"
    },

    {
        name: "Перчатки миллионера",
        slot: "gloves",
        click: 80,
        luck: 20,
        crit: 10,
        rarity: "unique"
    },

    {
        name: "Золотые штаны",
        slot: "pants",
        click: 90,
        luck: 10,
        crit: 15,
        rarity: "unique"
    },

    {
        name: "Кроссовки босса",
        slot: "shoes",
        click: 120,
        luck: 8,
        crit: 18,
        rarity: "unique"
    }

];


const uniqueSuperItems = [

    {
        name: "Корона криминала",
        slot: "hat",
        click: 300,
        luck: 25,
        crit: 20,
        rarity: "unique-super"
    },

    {
        name: "Костюм легенды",
        slot: "shirt",
        click: 400,
        luck: 20,
        crit: 30,
        rarity: "unique-super"
    },

    {
        name: "Перчатки босса",
        slot: "gloves",
        click: 350,
        luck: 30,
        crit: 25,
        rarity: "unique-super"
    },

    {
        name: "Штаны легенды",
        slot: "pants",
        click: 380,
        luck: 25,
        crit: 28,
        rarity: "unique-super"
    },

    {
        name: "Золотые ботинки",
        slot: "shoes",
        click: 450,
        luck: 20,
        crit: 35,
        rarity: "unique-super"
    }

];


/*
=========================================
КЕЙСЫ
=========================================
*/


const casePrices = {

    common: 1000,

    rare: 100000,

    super: 10000000

};


function getCasePool(type) {

    if (type === "common") {

        return commonItems;

    }


    if (type === "rare") {

        return [
            ...commonItems,
            ...rareItems
        ];

    }


    if (type === "super") {

        return [
            ...commonItems,
            ...rareItems,
            ...superRareItems
        ];

    }

}


/*
=========================================
ОТКРЫТИЕ КЕЙСА
=========================================
*/


function openCase(type) {

    const price =
        casePrices[type];


    if (coins < price) {

        alert(
            "Недостаточно кликов для открытия кейса!"
        );

        return;

    }


    coins -= price;


    let pool =
        getCasePool(type);


    /*
       Уникальные предметы появляются
       только в редком и суперредком.
    */

    if (type === "rare") {

        pool = [
            ...pool,
            ...uniqueRareItems
        ];

    }


    if (type === "super") {

        pool = [
            ...pool,
            ...superRareItems,
            ...uniqueSuperItems
        ];

    }


    /*
       Учитываем удачу игрока.
    */

    let item;


    const roll =
        Math.random() * 100;


    if (
        type === "super" &&
        roll < 5
    ) {

        item =
            uniqueSuperItems[
                Math.floor(
                    Math.random() *
                    uniqueSuperItems.length
                )
            ];

    }

    else if (
        type === "rare" &&
        roll < 5
    ) {

        item =
            uniqueRareItems[
                Math.floor(
                    Math.random() *
                    uniqueRareItems.length
                )
            ];

    }

    else {

        item =
            pool[
                Math.floor(
                    Math.random() *
                    pool.length
                )
            ];

    }


    /*
       Копируем предмет,
       чтобы одинаковые предметы
       могли существовать несколько раз.
    */

    const newItem = {

        ...item,

        id:
            Date.now() +
            Math.random()

    };


    inventory.push(newItem);


    alert(
        "ТЕБЕ ВЫПАЛО:\n\n" +
        newItem.name +
        "\n\n" +
        "⚡ +" +
        newItem.click +
        "\n" +
        "🍀 +" +
        newItem.luck +
        "% удачи\n" +
        "💥 +" +
        newItem.crit +
        "% крит"
    );


    updateInventory();

    updateGameUI();

}


/*
=========================================
ЭКИПИРОВКА
=========================================
*/


function equipItem(id) {

    const item =
        inventory.find(
            item => item.id === id
        );


    if (!item) return;


    equipped[item.slot] =
        item;


    updateBonuses();

    updateCharacter();

    updateInventory();

}


/*
=========================================
БОНУСЫ
=========================================
*/


function updateBonuses() {

    bonusClick = 0;

    bonusLuck = 0;

    bonusCrit = 0;


    Object.values(equipped)
        .forEach(item => {

            if (!item) return;


            bonusClick +=
                item.click;


            bonusLuck +=
                item.luck;


            bonusCrit +=
                item.crit;

        });


    updateGameUI();

    updateCharacter();

}


/*
=========================================
ИНВЕНТАРЬ
=========================================
*/


function updateInventory() {

    const list =
        document.getElementById(
            "inventoryList"
        );


    if (!list) return;


    list.innerHTML = "";


    if (inventory.length === 0) {

        list.innerHTML = `
            <div class="empty-inventory">
                ИНВЕНТАРЬ ПУСТ
            </div>
        `;

        return;

    }


    inventory.forEach(item => {

        const element =
            document.createElement(
                "div"
            );


        element.className =
            `inventory-item ${item.rarity}`;


        element.innerHTML = `

            <div class="item-icon">
                ${getItemIcon(item.slot)}
            </div>

            <div class="item-info">

                <strong>
                    ${item.name}
                </strong>

                <span>
                    ⚡ +${item.click}
                    &nbsp;
                    🍀 +${item.luck}%
                    &nbsp;
                    💥 +${item.crit}%
                </span>

            </div>

            <button
                class="equip-button"
                onclick="equipItem(${item.id})"
            >
                НАДЕТЬ
            </button>

        `;


        list.appendChild(
            element
        );

    });

}


function getItemIcon(slot) {

    const icons = {

        head: "🧢",

        shirt: "👕",

        gloves: "🧤",

        pants: "👖",

        shoes: "👟",

        hat: "🎩"

    };


    return icons[slot] || "📦";

}


/*
=========================================
ПЕРСОНАЖ
=========================================
*/


function updateCharacter() {

    const level =
        Math.floor(
            totalClicks / 100
        ) + 1;


    const levelElement =
        document.getElementById(
            "characterLevel"
        );


    if (!levelElement)
        return;


    levelElement.textContent =
        level;


    document.getElementById(
        "bonusClick"
    ).textContent =
        "+" + bonusClick;


    document.getElementById(
        "bonusLuck"
    ).textContent =
        "+" + bonusLuck + "%";


    document.getElementById(
        "bonusCrit"
    ).textContent =
        "+" + bonusCrit + "%";


    /*
       Показываем экипированные предметы
       в слотах.
    */

    document.querySelectorAll(
        ".equipment-slot"
    ).forEach(slot => {

        const type =
            slot.dataset.slot;


        const item =
            equipped[type];


        if (item) {

            slot.innerHTML = `

                <strong>
                    ${getItemIcon(type)}
                </strong>

                <span>
                    ${item.name}
                </span>

            `;

            slot.classList.add(
                "equipped"
            );

        }

    });

}


updateInventory();

updateCharacter();