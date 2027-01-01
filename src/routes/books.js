const router = require('express').Router();
const Book = require('../models/Book');
const createCrudController = require('../controllers/crudController');
const { validateId, validateBook } = require('../middleware/validate');

const books = createCrudController(Book, 'Book');
router.post('/', validateBook, books.create);
router.get('/', books.getAll);
router.get('/:id', validateId, books.getOne);
router.put('/:id', validateId, validateBook, books.update);
router.patch('/:id', validateId, validateBook, books.update);
router.delete('/:id', validateId, books.remove);

module.exports = router;
