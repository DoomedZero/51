const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

let clogs = [];
let csno = 0;
let hc = 0;
let tc = 0;

function tossCoin(probability) {

    csno = csno + 1;

    const num = Math.random();

    const result = num < probability;
    if (result) hc = hc + 1
    else tc = tc + 1

    pushCLog(csno, num, result);

    updateCProb(csno);

    return result;

}


function updateCProb(csno) {

    const hp = hc / csno;
    const tp = tc / csno;

    const hr = document.getElementById('hp');
    const tr = document.getElementById('tp');

    hr.textContent = hp.toFixed(7);
    tr.textContent = tp.toFixed(7);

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

}

tossButton.addEventListener('click', () => {

    const testRow = document.getElementById('test-row-coin');
    if (testRow) testRow.remove();

    coin.textContent = tossCoin(0.50) ? 'H' : 'T';

})

const rollButton = document.getElementById('roll-button');
const dice = document.getElementById('dice');

let dlogs = [];
let dsno = 0;

let c1 = 0;
let c2 = 0;
let c3 = 0;
let c4 = 0;
let c5 = 0;
let c6 = 0;

function rollDice() {

    dsno = dsno + 1;

    const num = Math.random();

    let result = 0;

    if (num > 0 && num < 0.167) {
        result = 1;
        c1 = c1 + 1;
    };
    if (num > 0.167 && num < 0.334) {
        result = 2;
        c2 = c2 + 1;
    }
    if (num > 0.334 && num < 0.501) {
        result = 3;
        c3 = c3 + 1;
    }
    if (num > 0.501 && num < 0.668) {
        result = 4;
        c4 = c4 + 1;
    }
    if (num > 0.668 && num < 0.835) {
        result = 5;
        c5 = c5 + 1;
    }
    if (num > 0.835 && num < 1) {
        result = 6;
        c6 = c6 + 1;
    }

    pushDLog(dsno, num, result);

    updateDProb(dsno);

    return result;

}

function updateDProb(dsno) {

    const p1 = c1 / dsno;
    const p2 = c2 / dsno;
    const p3 = c3 / dsno;
    const p4 = c4 / dsno;
    const p5 = c5 / dsno;
    const p6 = c6 / dsno;

    const p1r = document.getElementById('p1');
    const p2r = document.getElementById('p2');
    const p3r = document.getElementById('p3');
    const p4r = document.getElementById('p4');
    const p5r = document.getElementById('p5');
    const p6r = document.getElementById('p6');

    p1r.textContent = p1.toFixed(7);
    p2r.textContent = p2.toFixed(7);
    p3r.textContent = p3.toFixed(7);
    p4r.textContent = p4.toFixed(7);
    p5r.textContent = p5.toFixed(7);
    p6r.textContent = p6.toFixed(7);

}

function pushDLog(dsno, num, res) {

    dlogs.push({ dsno, num, res });

    console.log(dlogs)

    const tbody = document.getElementById('dtbody');
    const newRow = tbody.insertRow(-1);

    const csnoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    csnoCell.textContent = dsno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res;

}

rollButton.addEventListener('click', () => {

    const testRow = document.getElementById('test-row-dice');
    if (testRow) testRow.remove();

    const r = rollDice();

    dice.textContent = r;

})