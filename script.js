function checkPassword() {

    const password = document.getElementById("password").value;

    if (password === "2011") {
        window.location.href = "home.html";
    } else {
        alert("Wrong password 🌸");
    }

}
function playMusic() {

    document
        .getElementById("bg-music")
        .play();

}
function playNanaMusic(){

    document
        .getElementById("nana-music")
        .play();
}
function playCatMusic(){

    document.getElementById("cat-music").play();

}
function playAnimeMusic(){

    document.getElementById("anime-music").play();

}
function playOpenWhenMusic(){

    document.getElementById("openwhen-music").play();

}
music.pause();
document.querySelector(".letter-content")
.style.display = "none";

document.querySelector(".overlay")
.style.background = "transparent";
function playLetterMusic(){

    document.getElementById("letter-music").play();

}
function playArchiveMusic(){

    document.getElementById("archive-music").play();

}
function playTeamNanaMusic(){

    document.getElementById("teamnana-music").play();

}
function playRoseMusic(){

    document.getElementById("rose-music").play();

}

function showRose(number){

    const messages = {

        1:"🌹 The shame archives are permanent. There is no escape.",

        2:"🌹 A cat somewhere is currently committing a crime.",

        3:"🌹 Remember when Adrian was definitely a serial killer? Good times.",

        4:"🌹 You are loved. Unfortunately, so is the evidence against you.",

        5:"🌹 Your grandfather remains available for dream-related disciplinary services.",

        6:"🌹 Drink water. This is not a suggestion.",

        7:"🌹 The council has reviewed your behaviour. The council is disappointed.",

        8:"🌹 You once sent 'Senpai, you're not giving me all your attention.' This rose has not recovered.",

        9:"🌹 Your microphone once sounded like it was broadcasting directly from hell.",

        10:"🌹 Congratulations. You found a rare rose. Reward: absolutely nothing.",

        11:"🌹 You are one of my favourite people. Don't let it get to your head.",

        12:"🌹 One shirtless picture request remains unanswered."
    };

    document.getElementById("rose-message").innerHTML =
    messages[number];

}
function playDaydreamMusic(){

    document.getElementById("daydream-music").play();

}

function showDream(number){

    const dreams = {

        1:"Become rich.",

        2:"Immediately spend all our money on things we don't need.",

        3:"Buy a comically large mansion.",

        4:"Fill the mansion with cats.",

        5:"Lose control of the mansion because the cats are now in charge.",

        6:"meet adrian then take turns with him in bed (if he's hot).",

        7:"finally see adrian's face and find out he's hot!!.",

        8:"Build a museum where every exhibit is a shameful act.",

        9:"travel to japan and live like hachi and nana.",

        10:"Discover what was actually going through our heads during the Adrian Serial Killer Incident and find out who he truly is!!.",

        11:"work at a maid cat girl cafe",

        12:"Open a cat café.",

        13:"Realize the cats are terrible employees.",

        14:"make loads of money and blow it off on stupid stuff",

        15:"meet each other for the first time and make out as a greeting",

        16:"Create a support group for embarrassing messages. Vowvie will be president.",

        17:"Rule the world together!!.",

        18:"scissors together for the first time.",

        19:"live together and master debate at the same time to have a goonection.",

        20:"Grow old and still laugh at every single ridiculous incident."
    };

    document.getElementById("dream-message").innerHTML =
    dreams[number];

}
function playCandyMusic(){

    document.getElementById("candy-music").play();

}
function playHobbyMusic(){

    document.getElementById("hobby-music").play();

}
function playPokemonMusic(){

    document.getElementById("pokemon-music").play();

}