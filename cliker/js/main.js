const screens = [
    "gameScreen",
    "shopScreen",
    "characterScreen",
    "leadersScreen"
];

function openScreen(screenId) {

    screens.forEach(id => {

        const screen =
            document.getElementById(id);

        if (screen) {
            screen.classList.remove(
                "active-screen"
            );
        }

    });


    const screen =
        document.getElementById(screenId);

    if (screen) {

        screen.classList.add(
            "active-screen"
        );
    }
}


function closeScreen(screenId) {

    const screen =
        document.getElementById(screenId);

    if (screen) {

        screen.classList.remove(
            "active-screen"
        );
    }


    const gameScreen =
        document.getElementById("gameScreen");

    gameScreen.classList.add(
        "active-screen"
    );
}


/* Магазин */

document
    .getElementById("shopButton")
    .addEventListener("click", () => {

        openScreen("shopScreen");

    });


/* Персонаж */

document
    .getElementById("characterButton")
    .addEventListener("click", () => {

        openScreen("characterScreen");

    });


/* Лидеры */

document
    .getElementById("leadersButton")
    .addEventListener("click", () => {

        openScreen("leadersScreen");

    });


/* Крестики */

document
    .querySelectorAll(".close-screen")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                closeScreen(
                    button.dataset.close
                );

            }
        );

    });