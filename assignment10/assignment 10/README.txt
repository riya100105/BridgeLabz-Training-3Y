ASSIGNMENT 10 - JSON Server and AJAX Solutions

Folder contents
---------------
Q1: q1.html, q1.js, q1-db.json
Q2: q2.html, q2.js, q2-db.json
Q3: q3.html, q3.js, q3-db.json
Q4: q4.html, q4.js, q4-db.json
Q5: q5.html, q5.js, q5-db.json
Q6: q6.html, q6.js, q6-db.json

Each question has its OWN database file and runs on a DIFFERENT port:
Q1 -> 3001
Q2 -> 3002
Q3 -> 3003
Q4 -> 3004
Q5 -> 3005
Q6 -> 3006

Setup
-----
1. Install Node.js.
2. Open a terminal in this "assignment 10" folder.
3. Install JSON Server (one time):
   npm install -g json-server

Start each server in a SEPARATE terminal window:

Q1:
json-server --watch q1-db.json --port 3001

Q2:
json-server --watch q2-db.json --port 3002

Q3:
json-server --watch q3-db.json --port 3003

Q4:
json-server --watch q4-db.json --port 3004

Q5:
json-server --watch q5-db.json --port 3005

Q6:
json-server --watch q6-db.json --port 3006

Then open the corresponding HTML file in a browser. Keep the relevant JSON Server
terminal running while testing that question. An internet connection is needed
for the CDN libraries (jQuery and Axios) and the sample product images.

Important:
- Do not point a question's JavaScript to another question's JSON Server port.
- Q4 intentionally uses one Q4 database file with three resource collections
  (users, orders, products), as required for its three dashboard endpoints.
- Q6 checks duplicates against the Q6 users collection. For a real system,
  passwords must be securely hashed on the server; this demo stores sample
  form data only for assignment demonstration.
