const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
	console.log('Books route accessed');
	res.send('Here is the list of books');
});

router.post('/' , (req, res) => {
	res.send('Book has been added!');
});  



module.exports = router;