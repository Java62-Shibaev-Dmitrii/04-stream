import fs from 'node:fs';
import readline from 'node:readline';

const fileStream = fs.createReadStream('./train.csv', 'utf8');

const reader = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
});

let isFirstLine = true;
let totalFares = 0;
let totalSurvived = 0;
let totalNotSurvived = 0;

const stats = {
    1: {total:0, count:0},
    2: {total:0, count:0},
    3: {total:0, count:0}
}

const people = {
    Male: {survived: 0, notSurvived: 0},
    Female: {survived: 0, notSurvived: 0}
}
const genderMap = {
    male: 'Male',
    female: 'Female'
};

const children = {
    survived: 0,
    notSurvived: 0
}

reader.on('line', (line) => {
    if (isFirstLine) {
        isFirstLine = false;
        return;
    }
    const cells = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    if (!Number.isNaN(+cells[9])){
        totalFares += +cells[9];
    }
const pClass = +cells[2];
const  fare = +cells[9];

const genderKey = genderMap[cells[4]];
const age = +cells[5];
const surv = +cells[1];



if (people[genderKey]) {
    if (surv===1) {
        people[genderKey].survived++;
        totalSurvived++;
    } else {
        people[genderKey].notSurvived++;
            totalNotSurvived++; }
}

if (!Number.isNaN(age)&&age>0 && age<18) {
    if (surv===1){
        children.survived++;
    } else {
        children.notSurvived++;
    }
}

if (!Number.isNaN(fare)&&stats[pClass]){
    stats[pClass].total += fare;
    stats[pClass].count++;
}
})

reader.on('close', () => {
    console.log(`Total fares: ${totalFares.toFixed(2)}`);

    for (const cls in stats) {
        const { total, count } = stats[cls];
        console.log(
            `Class ${cls} avg fare b: ${(total / count).toFixed(2)}`
        );
    }

    console.log(`Total survived ${totalSurvived}, not survived ${totalNotSurvived}`);

    for (const ppl in people) {
        const {survived, notSurvived} = people[ppl];
        console.log(
            `${ppl} survived: ${survived}, not survived: ${notSurvived}`
        )
    }
    console.log(`Children survived: ${children.survived}, not survived: ${children.notSurvived}`);

})

