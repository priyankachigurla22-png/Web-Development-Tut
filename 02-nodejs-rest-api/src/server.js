const app = require("./app");

const port = process.env.PORT || 3000;

// The server file stays tiny so the app can be reused in tests later.
app.listen(port, () => {
  console.log(`Node.js REST API listening on http://localhost:${port}`);
});
