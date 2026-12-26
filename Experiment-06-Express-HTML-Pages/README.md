# Experiment 6: Express Server Serving Multiple HTML Pages

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module, with a 404 handler for unknown routes.

## Steps to Run
1. `npm init -y`
2. Add `"type": "module"` to `package.json`
3. `npm install express`
4. `node server.js`
5. Visit `/`, `/about`, `/contact`, and `/services` in a browser.

## Result
Successfully served separate HTML pages for each route and returned status 404 (`Page not found`) for unknown routes.