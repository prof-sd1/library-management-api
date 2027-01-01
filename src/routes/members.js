const router = require('express').Router();
const Member = require('../models/Member');
const createCrudController = require('../controllers/crudController');
const { validateId, validateMember } = require('../middleware/validate');

const members = createCrudController(Member, 'Member');
router.post('/', validateMember, members.create);
router.get('/', members.getAll);
router.get('/:id', validateId, members.getOne);
router.put('/:id', validateId, validateMember, members.update);
router.patch('/:id', validateId, validateMember, members.update);
router.delete('/:id', validateId, members.remove);

module.exports = router;
