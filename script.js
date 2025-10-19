const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
const emojis = {
  red: '❤️',
  orange: '🧡',
  yellow: '💛',
  green: '💚',
  blue: '💙',
  indigo: '💜',
  violet: '💗'
};

let isRunning = false;

function changeColor(color) {
    document.body.style.backgroundColor = color;
    document.body.textContent = `Color: ${color}`;
}

function delay(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(resolve, ms);
        if (!isRunning) {
            clearTimeout(id);
            resolve();
        }
    });
}

function getRandomColor() {
    const getRandomIndex = Math.floor(Math.random() * colors.length);
    return colors[getRandomIndex];
}

async function randomRainbow() {
    isRunning = true;
    const colorDisplay = document.getElementById('colorName');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');

    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';

    while (isRunning) {
        const randomColor = getRandomColor();
        const emoji = emojis[randomColor] || '🌈';

        // Background and text updates
        document.body.style.backgroundColor = randomColor;
        colorDisplay.style.color = randomColor === "yellow" ? "black" : "white";
        colorDisplay.textContent = `🌈Color: ${randomColor.toUpperCase()} ${emoji}`;
        await delay(800);
    }
    //const endTime = Date.now() + durationInMs;
    /*while (Date.now() < endTime) {
        const randomColor = getRandomColor();
        document.body.style.backgroundColor = randomColor;
        document.body.textContent = `Color: ${randomColor}`;
        await delay(800);
    }*/
    document.body.textContent = '🌈 Rainbow sequence completed!';
    document.body.style.backgroundColor = 'white';
    colorDisplay.style.color = '#000';
}

document.getElementById('startBtn').addEventListener('click', () => {
    if (!isRunning) {
        randomRainbow(5000);
    }
});

document.getElementById('stopBtn').addEventListener('click', () => {
    isRunning = false;
});

/* -----------------------
   🧠 Learning Section
   This part shows older or alternative versions
   I used while understanding Promises and async/await
   ------------------------ */

   /* 🌈 Using async/await (simpler version before loop) */
/*async function rainbowWithAsync() {
    for (const color of colors) {
        changeColor(color);
        await delay(1200);
    }


    document.body.textContent = '🌈 Rainbow sequence completed!';
    await delay(1000);
    document.body.textContent = '🌈 Enjoy the colors! 🌈';
    document.body.style.backgroundColor = 'white';
}

rainbowWithAsync();
*/

/* 🌈 Using Promises (Before async/await) */
/*function rainbowWithPromises() {
    delay(1000)
    .then(() => {
        changeColor('red');
        return delay(1000);
    })
    .then(() => {
        changeColor('orange');
        return delay(1000);
    })
    .then(() => {
        changeColor('yellow');
        return delay(1000);
    })
    .then(() => {
        changeColor('green');
        return delay(1000);
    })
    .then(() => {
        changeColor('blue');
        return delay(1000);
    })
    .then(() => {
        changeColor('indigo');
        return delay(1000);
    })
    .then(() => {
        changeColor('violet');
        return delay(1000);
    })
    .then(() => {
        console.log('🌈 Rainbow sequence completed!');
    });
}

rainbowWithPromises();
*/

