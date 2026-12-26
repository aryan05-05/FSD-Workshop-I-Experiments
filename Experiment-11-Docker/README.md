# Experiment 11: Dockerizing a Node.js Application

## Aim
Create a Dockerfile for a Node.js Express application, build a Docker image, and run it inside a container.

## Steps to Run
1. Build the image: `docker build -t fsd-node-app .`
2. Run the container: `docker run -p 3000:3000 fsd-node-app`
3. Open `http://localhost:3000` in a browser.

## Result
Successfully built the Docker image and served the Express app from a running container.