var express = require('express');
var router = express.Router();

/* GET a greeting for the web app, which reaches it through the dev proxy. */
router.get('/hello', function(req, res) {
  res.json({ message: 'Hello from the API' });
});

module.exports = router;
