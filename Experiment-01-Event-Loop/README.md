# Experiment 1: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` triggering `greet` and `exit`, simulate DOM-like button click handling, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
1. `npm init -y`
2. `node event-demo.js`

## Result
Successfully emitted custom and DOM-like events and observed synchronous vs. asynchronous callback execution order (`nextTick` runs before timers and `setImmediate`).