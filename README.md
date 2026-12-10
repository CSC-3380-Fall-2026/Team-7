# Globetrotter : Team 7

# Members
Project Manager: Diamond Lewis (dlew137)\
Communications Lead: Reagan Mangram (r3aman)\
Git Master: Jeremiah Holmes (Jerry0555)\
Design Lead: Chastity Hampton (chastiy7)\
Quality Assurance Tester: Daylen Doucet (d-douc)\
Quality Assurance Tester: Justin McCright (justinjelani)

# About Our Software

Globetrotter is a travel web app that matches users with vacation destinations based on their preferences. Users swipe through destination cards and save the ones they like, and the app adjusts its suggestions to their choices. It also includes a trip planner and a vacation budget planner that helps further plan the trip.

## Platforms Tested on
- Linux (Fedora)
- Windows
- mac

  
# Important Links
Kanban Board: https://globetrotter1.atlassian.net/?continue=https%3A%2F%2Fglobetrotter1.atlassian.net%2Fwelcome%2Fsoftware%3FprojectId%3D10000&atlOrigin=eyJpIjoiZGQ2MjZiYzFkMzgxNDcwMmI4YzRiODg0MTM3NjBlNzQiLCJwIjoiamlyYS1zb2Z0d2FyZSJ9

Designs: https://www.figma.com/design/v8geiwCpkoekAwOy9lu720/Globetrotter?node-id=8-2&t=HHg7Czn4b397aH9b-1

Styles Guides:Airbnb JavaScript Style Guide (https://github.com/airbnb/javascript), 
Airbnb React/JSX Style Guide (https://github.com/airbnb/javascript/tree/master/react), 
Google TypeScript Style Guide (https://google.github.io/styleguide/tsguide.html) 

# How to Run Dev and Test Environment

## Dependencies
- Node.js 24 LTS (24.15.0 or newer), which includes npm 11
- Git
- MongoDB: free MongoDB Atlas (M0) cluster
  
Client packages (installed by npm install):

- react 19.3.0, react-dom 19.3.0, react-router-dom 7.18.5
- vite 8.3.2, @vitejs/plugin-react 6.1.1, typescript 6.0.3
- vitest 5.1.0, @testing-library/react 16.3.3, @testing-library/jest-dom 7.0.1, jsdom 30.1.3
- oxlint 1.86.0
- @types/react 19.3.0, @types/react-dom 19.3.0, @types/node 24.19.1

Server packages (installed by npm install):

- express 5.2.1, mongoose 9.10.4, bcryptjs 3.0.3, jsonwebtoken 9.0.3, cors 2.8.6, dotenv 18.0.5
- tsx 4.23.15, typescript 5.9.3, vitest 5.1.0
- @types/express 5.0.6, @types/cors 2.8.19, @types/jsonwebtoken 9.0.10, @types/node 24.19.1
  
### Downloading Dependencies
- Node.js: download and install the LTS version from https://nodejs.org.
- Git: download and install
- MongoDB (choose one):
MongoDB Atlas:
Create an account at https://www.mongodb.com/cloud/atlas/register.
Under Database Access, add a database user with a username and password.
Under Network Access, choose Allow Access from Anywhere.
Click Connect → Drivers and copy the connection string. Replace <password> with your password and add globetrotter after .mongodb.net/, for example: mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/globetrotter?retryWrites=true&w=majority
- Project packages: installed with npm install in the commands below.

## Commands
- Clone the repository:
git clone https://github.com/CSC-3380-Fall-2026/Team-7.git
cd Team-7

- Run the server (terminal 1):
cd server
npm install
copy .env.example .env        # Windows (use "cp .env.example .env" on macOS/Linux)

- Open server/.env and fill it in:
PORT=5000
MONGO_URI=your MongoDB connection string from above
JWT_SECRET=any long random text

- Load the 15 destinations into the database (only needed once), then start the server:
npx tsx src/scripts/seedDestinations.ts
npm run dev


- Run the client (terminal 2, from the Team-7 folder):
cd client
npm install
npm run dev

Open http://localhost:5173 in your browser. Keep both terminals running.

- Run the tests (from the Team-7 folder):
cd client
npm test
cd ../server
npm test
