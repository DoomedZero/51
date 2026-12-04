const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

const logTable = document.getElementById('log-table');
let logs = [];
let sno = 0;

function chance(probability) {

    sno = sno + 1;

    const num = Math.random();
    console.log(num);

    const result = num < probability;
    console.log(result)

    pushLog(sno, num, result);
    console.log(logs);

    return result;

}

function pushLog(sno, num, res) {

    logs.push({ sno, num, res });

    const tbody = document.getElementById('tbody');
    console.log(tbody)

    const newRow = tbody.insertRow(-1);
    console.log(newRow)

    const snoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    snoCell.textContent = sno;
    numCell.textContent = num;
    resCell.textContent = res ? 'Head' : 'Tails';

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