'use strict';

function calcTip(price) {
    const tip = (price <= 300 && price >= 50 ? price * 0.15 : price * 0.2);
    return tip;
}

console.log(calcTip(100));

const bills = [125, 555, 44];

const tips = [];
const totals = [];

bills.forEach((value, index) => {
    tips.push(calcTip(value));
    totals.push(bills[index] + tips[index]);
});

console.log(totals);