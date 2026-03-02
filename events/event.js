import EventEmitter from "node:events";

import dotenv from 'dotenv';
dotenv.config();


const helloHandler = (name = 'Anonimus') => {
    console.log(`Hello ${name}`);
}

const helloHandler2 = (name = 'Anonimus') => {
    console.log(`Aloha ${name}`);
}

const emitter = new EventEmitter();
emitter.on('greeting', helloHandler);
// emitter.on('greeting', helloHandler2);


// emitter.once('greeting', (name = 'Anonimus') => {
// console.log(`Hello ${name}`);
// })


emitter.emit('greeting', 'John');
emitter.emit('greeting', 'Mary');
// emitter.removeListener('greeting', helloHandler)
// emitter.emit('greeting', 'Peter');
// emitter.removeAllListeners('greeting');
emitter.emit('greeting');
emitter.emit('greet', "Peter");
emitter.emit('greeting', process.env.NAME);