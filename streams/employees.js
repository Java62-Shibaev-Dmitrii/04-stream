import fs from 'node:fs';
import {differenceInYears} from 'date-fns';
import readLine from 'node:readline';

const fileStream = fs.createReadStream('./employees.csv', 'utf8');


//the default size of chink is 64kb
// fileStream.on('data', (chunk)=>{
//     console.log(chunk);
// });
//
// fileStream.on('end', ()=> {
//     console.log('File read successfully');
// })
//
// fileStream.on('error', (err)=> {
//     console.log(err)
// })
//
// fileStream.on('open', ()=>{
//     console.log('Opening...')
// })

const reader = readLine.createInterface({
    input: fileStream,
    crlfDelay: Infinity
});

let count = 0;
let salary = 0;
let age = 0;
let isFirstLine = true;

reader.on('line', (line)=>{
    if (isFirstLine){
        isFirstLine = false;
        return;
    }
    count++;
    const cells = line.split(',');
    salary += +cells[2];
    age += differenceInYears(new Date(), new Date(cells[3]));
})

reader.on('close', () => {
    console.log(`Total salary: ${salary}`);
    console.log(`Total employees: ${count}`);
    console.log(`Average salary: ${salary / count}`)
    console.log(`Average age: ${age / count}`)
})


// Total salary
// Total employees
// Average salary
// Average age


// fs.readFile('./employees.csv', 'utf-8', (err, data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         const arr = data.split('\n');
//         arr.shift();
//         let salary = 0;
//         let age = 0;
//         for (const line of arr) {
//             const cells = line.split(',');
//             salary += +cells[2];
//             age += differenceInYears(new Date(), new Date(cells[3]));
//         }
//         console.log(`Total salary: ${salary}`)
//         console.log(`Total employees: ${arr.length}`)
//         console.log(`Average salary: ${salary / arr.length}`)
//         console.log(`Average age: ${age / arr.length}`)
//     }
// })


// fs.appendFile('./employees.csv', '\n5000,Mark,11000,1994-03-21', (err) => {
//     if (err){
//         console.log(err);
//     } else {
//         console.log('File updated successfully!');
//     }
// })
