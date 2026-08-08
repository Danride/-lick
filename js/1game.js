<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
    >

    <title>CLICKER</title>

    <link rel="stylesheet" href="css/style.css">
</head>

<body>

<div class="game">

    <!-- HEADER -->

    <header class="header">

        <div class="title">
            CLICKER
        </div>

        <div class="subtitle">
            UNDERWORLD NETWORK
        </div>

    </header>


    <!-- КЛИКИ -->

    <div class="currency">

        <div class="currency-label">
            КЛИКИ
        </div>

        <div
            id="coins"
            class="currency-value"
        >
            0
        </div>

    </div>


    <!-- ================= ИГРА ================= -->

    <main
        id="gameScreen"
        class="screen active-screen"
    >

        <div class="click-area">

            <button
                id="clickButton"
                class="click-button"
            >
                <span class="click-button-text">
                    КЛИК
                </span>
            </button>

            <div class="click-power">
                +
                <span id="clickPower">
                    1
                </span>
            </div>

        </div>

    </main>


    <!-- ================= МАГАЗИН ================= -->

    <main
        id="shopScreen"
        class="screen"
    >
<button class="close-screen" data-close="shopScreen">
    ✕
</button>

        <div class="page-title">
            МАГАЗИН
        </div>


        <div class="shop-list">

            <!-- УЛУЧШЕНИЕ 1 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ I
                    </strong>

                    <span>
                        +1 к силе клика
                    </span>

                    <small>
                        Уровень:
                        <b id="upgrade1Level">0</b>
                    </small>

                </div>

                <button
                    id="upgrade1Button"
                    class="buy-button"
                >
                    10 🪙
                </button>

            </div>


            <!-- УЛУЧШЕНИЕ 2 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ II
                    </strong>

                    <span>
                        +8 к силе клика
                    </span>

                </div>

                <button
                    id="upgrade2Button"
                    class="buy-button"
                >
                    100 000 🪙
                </button>

            </div>


            <!-- УЛУЧШЕНИЕ 3 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ III
                    </strong>

                    <span>
                        +16 к силе клика
                    </span>

                </div>

                <button
                    id="upgrade3Button"
                    class="buy-button"
                >
                    1 000 000 🪙
                </button>

            </div>


            <!-- УЛУЧШЕНИЕ 4 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ IV
                    </strong>

                    <span>
                        +32 к силе клика
                    </span>

                </div>

                <button
                    id="upgrade4Button"
                    class="buy-button"
                >
                    10 000 000 🪙
                </button>

            </div>


            <!-- УЛУЧШЕНИЕ 5 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ V
                    </strong>

                    <span>
                        +64 к силе клика
                    </span>

                </div>

                <button
                    id="upgrade5Button"
                    class="buy-button"
                >
                    100 000 000 🪙
                </button>

            </div>


            <!-- УЛУЧШЕНИЕ 6 -->

            <div class="upgrade-card">

                <div class="upgrade-icon">
                    ⚡
                </div>

                <div class="upgrade-info">

                    <strong>
                        УСИЛЕНИЕ VI
                    </strong>

                    <span>
                        +128 к силе клика
                    </span>

                </div>

                <button
                    id="upgrade6Button"
                    class="buy-button"
                >
                    10 000 000 000 🪙
                </button>

            </div>

        </div>

    </main>


    <!-- ================= ПЕРСОНАЖ ================= -->

    <main
        id="characterScreen"
        class="screen"
    >

        <div class="page-title">
            ПЕРСОНАЖ
        </div>

        <!-- Здесь пока оставляем персонажа -->
        <!-- который был у тебя раньше -->

        <div class="character-card">

            <div
                id="characterAvatar"
                class="character-avatar"
            >
                👤
            </div>

            <div class="character-name">
                STREET BOSS
            </div>

            <div class="character-level">

                УРОВЕНЬ
                <span id="characterLevel">
                    1
                </span>

            </div>

        </div>


        <div class="stats">

            <div class="stat">

                <span>
                    СИЛА КЛИКА
                </span>

                <strong id="characterPower">
                    1
                </strong>

            </div>


            <div class="stat">

                <span>
                    ВСЕГО КЛИКОВ
                </span>

                <strong id="characterClicks">
                    0
                </strong>

            </div>


            <div class="stat">

                <span>
                    РАНГ
                </span>

                <strong>
                    ROOKIE
                </strong>

            </div>

        </div>

    </main>


    <!-- ================= ЛИДЕРЫ ================= -->

    <main
        id="leadersScreen"
        class="screen"
    >

        <div class="page-title">
            ЛИДЕРЫ
        </div>


        <div class="leaders-list">

            <div class="leader leader-first">

                <div class="leader-place">
                    #1
                </div>

                <div class="leader-avatar">
                    👑
                </div>

                <div class="leader-info">

                    <strong>
                        DARK BOSS
                    </strong>

                    <span>
                        999 999
                    </span>

                </div>

            </div>


            <div class="leader">

                <div class="leader-place">
                    #2
                </div>

                <div class="leader-avatar">
                    😈
                </div>

                <div class="leader-info">

                    <strong>
                        NIGHT
                    </strong>

                    <span>
                        750 420
                    </span>

                </div>

            </div>


            <div class="leader">

                <div class="leader-place">
                    #3
                </div>

                <div class="leader-avatar">
                    🕶️
                </div>

                <div class="leader-info">

                    <strong>
                        GHOST
                    </strong>

                    <span>
                        520 100
                    </span>

                </div>

            </div>

        </div>

    </main>


    <!-- ================= НИЖНЕЕ МЕНЮ ================= -->

    <nav class="bottom-menu">

        <button
            class="menu-button"
            id="shopButton"
        >

            <span class="menu-icon">
                🛒
            </span>

            <span>
                Магазин
            </span>

        </button>


        <button
            class="menu-button"
            id="characterButton"
        >

            <span class="menu-icon">
                👤
            </span>

            <span>
                Персонаж
            </span>

        </button>


        <button
            class="menu-button"
            id="leadersButton"
        >

            <span class="menu-icon">
                🏆
            </span>

            <span>
                Лидеры
            </span>

        </button>

    </nav>

</div>


<script src="js/game.js"></script>
<script src="js/shop.js"></script>
<script src="js/character.js"></script>
<script src="js/leaders.js"></script>
<script src="js/main.js"></script>

</body>

</html>