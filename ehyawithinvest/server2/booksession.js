var express = require('express')
var router = express.Router();

const book = [];

router.get('/', (req, res) => {

  return res.status(200).json(book);
});

router.post('/', (req, res) => {
  let books = req.body;
  let foundBook = book.some(each => each.email === books.email);
  if (foundBook) {
    return res.status(400)
        .json({msg: 'You have already booked'});
  }
  book.push(books);
  return res.status(200).json({msg: 'You have successfully booked a session'});
});


module.exports = router;