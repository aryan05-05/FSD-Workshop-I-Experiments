const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

myEmitter.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

const button = new EventEmitter();

button.on('click', () => {
  console.log('Listener 1: button clicked');
});

button.on('click', () => {
  console.log('Listener 2: update interface');
});

button.emit('click');

console.log('1. Synchronous start');

setTimeout(() => {
  console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
  console.log('4. setImmediate callback');
});

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

console.log('5. Synchronous end');