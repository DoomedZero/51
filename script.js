const tossInput = document.getElementById('ctv');
const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

let clogs = [];
let csno = 0;
let cCounts = [0, 0];

let ctv = 1;

tossInput.addEventListener('change', () => {
    ctv = tossInput.value;
})

tossInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        tossInput.blur();
        execCoin();
        tossInput.focus();
    }
})

function tossCoin() {

    csno++;

    const num = Math.random();
    const result = num < 0.50 ? 0 : 1;
    cCounts[result]++;

    pushCLog(csno, num, result);
    updateCProb();

    return result;
}

function pushCLog(csno, num, res) {

    clogs.push({ csno, num, res });

    const tbody = document.getElementById('ctbody');
    const newRow = tbody.insertRow(-1);

    const csnoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    csnoCell.textContent = csno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res ? 'H' : 'T';

    const wrapper = document.getElementById('tw1');
    wrapper.scrollTop = wrapper.scrollHeight;
}

function updateCProb() {

    const cells = document.querySelectorAll('.cpr');
    cells.forEach((cell, index) => {
        cell.textContent = (cCounts[index] / csno).toFixed(7);
    })
}

function execCoin() {
    for (let i = 0; i < ctv; i++) {
        coin.textContent = tossCoin() ? 'H' : 'T';
    }
}

tossButton.addEventListener('click', () => {
    execCoin();
})

//
// DICE
//

const diceInput = document.getElementById('drv')
const rollButton = document.getElementById('roll-button');
const dice = document.getElementById('dice');

let dlogs = [];
let dsno = 0;
let dCounts = [0, 0, 0, 0, 0, 0];

let drv = 1;

diceInput.addEventListener('change', () => {
    drv = diceInput.value
})

diceInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        diceInput.blur();
        execDice();
        diceInput.focus();
    }
})

function rollDice() {

    dsno++;

    const num = Math.random();
    const index = Math.floor(num * 6);
    const result = index + 1;
    dCounts[index]++;

    pushDLog(dsno, num, result);
    updateDProb();

    return result;
}

function pushDLog(dsno, num, res) {

    dlogs.push({ dsno, num, res });

    const tbody = document.getElementById('dtbody');
    const newRow = tbody.insertRow(-1);

    const csnoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    csnoCell.textContent = dsno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res;

    const wrapper = document.getElementById('tw2');
    wrapper.scrollTop = wrapper.scrollHeight;
}

function updateDProb() {

    const cells = document.querySelectorAll('.dpr');

    cells.forEach((cell, index) => {
        cell.textContent = (dCounts[index] / dsno).toFixed(7);
    })
}

function execDice() {
    for (let i = 0; i < drv; i++) {
        dice.textContent = rollDice();
    }
}

rollButton.addEventListener('click', () => {

    execDice();

})