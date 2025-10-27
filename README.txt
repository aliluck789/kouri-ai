KOURI AI — Full project with Node.js proxy (personal API key embedded)
-----------------------------------------------------------------------

Files:
- index.html
- style.css
- script.js
- server.js    => Express proxy (contains your DeepAI API key)
- package.json
- logo.png
- README.txt

How to run locally:
1) Install dependencies:
   npm install

2) Start the server:
   npm start
   or
   node server.js

3) Open in browser:
   http://localhost:3000

Security note:
- You asked the API key to be embedded for personal use. The key is hardcoded in server.js.
  If you plan to publish the code or host it on a public repo, **remove the key** or use
  environment variables instead to avoid unauthorized usage.
- Uploaded images are stored temporarily in /uploads and removed after forwarding to DeepAI.

Enjoy!
