const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

const logTable = document.getElementById('log-table');
let logs = [];
let sno = 0;
let hc = 0;
let tc = 0;

function chance(probability) {

    sno = sno + 1;

    const num = Math.random();

    const result = num < probability;
    if (result) hc = hc + 1
    else tc = tc + 1

    pushLog(sno, num, result);

    updateProb(sno);

    return result;

}


function updateProb(sno) {

    const hp = hc / sno;
    const tp = tc / sno;

    const hr = document.getElementById('hp');
    const tr = document.getElementById('tp');

    hr.textContent = hp.toFixed(7) ;
    tr.textContent = tp.toFixed(7) ;

}

function pushLog(sno, num, res) {

    logs.push({ sno, num, res });

    const tbody = document.getElementById('tbody');
    const newRow = tbody.insertRow(-1);

    const snoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    snoCell.textContent = sno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res ? 'H' : 'T';

}

tossButton.addEventListener('click', () => {

    const testRow = document.querySelectorAll('.test-row');
    testRow.forEach(testRow => {
        if (testRow) {
            testRow.remove();
        }
    })

    coin.textContent = chance(0.50) ? 'H' : 'T';

})