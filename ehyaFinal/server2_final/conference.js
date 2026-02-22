var express = require('express')
var router = express.Router();

const conference = [];

router.get('/', (req, res) => {
//   var query = (req.query['q'] || '').toLowerCase();
//   if (query) {
//     const foundStocks = stocks.filter(
//       (stock) => stock.name.toLowerCase().indexOf(query) != -1);
//     return res.status(200).json(foundStocks);
//   }
  return res.status(200).json(book);
});

router.post('/', (req, res) => {
  let books = req.body;
  let foundBook = book.some(each => each.email === books.email);
  if (foundBook) {
    return res.status(400)
        .json({msg: 'You have already booked'});
  }
  stocks.push(books);
  return res.status(200).json({msg: 'You have successfully booked a session'});
});


module.exports = router;