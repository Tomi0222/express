var express = require('express');
var router = express.Router();

/* GET random dog image from Dog API */
router.get('/', async function (req, res, next) {
  try {
    const response = await fetch('https://dog.ceo/api/breeds/image/random');
    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch from Dog API' });
    }
    const data = await response.json();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;