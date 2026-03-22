// const eltext = document.querySelector("p");

// function soat() {
//     const hour = new Date().getHours();
//     const minute = new Date().getMinutes();
//     const second = new Date().getSeconds();
//     const milisecond = new Date().getMilliseconds();

//     eltext.innerHTML = String(hour).padStart(2, "0")
//         + ":" + String(minute).padStart(2, "0") +
//         ":" + String(second).padStart(2, "0") +":"+ String(milisecond).padStart(3,"0")

// }
// setInterval(soat, 10)
let startTime, elapsedTime = 0, timerInterval;

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return `${formattedMM}:${formattedSS}:${formattedMS}`;
}

function print(txt) {
    document.querySelector(".display").innerHTML = txt;
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));
    }, 10);
    showButton("STOP");
}

function stop() {
    clearInterval(timerInterval);
    showButton("START");
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00");
    elapsedTime = 0;
    showButton("START");
}

// Tugmalarni boshqarish (ixtiyoriy)
function showButton(buttonKey) {
    // Bu yerda start/stop tugmalarini almashtirish mantiqini yozish mumkin
}