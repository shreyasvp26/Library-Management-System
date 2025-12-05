const express = require('express');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const memberValidation = require('../validations/member.validation');
const memberController = require('../controllers/member.controller');

const router = express.Router();

router
    .route('/')
    .post(auth('admin', 'librarian'), validate(memberValidation.createMember), memberController.createMember)
    .get(auth('admin', 'librarian'), validate(memberValidation.getMembers), memberController.getMembers);

router
    .route('/:memberId')
    .get(auth('admin', 'librarian'), validate(memberValidation.getMember), memberController.getMember)
    .put(auth('admin', 'librarian'), validate(memberValidation.updateMember), memberController.updateMember)
    .delete(auth('admin'), validate(memberValidation.deleteMember), memberController.deleteMember);

router.get('/:memberId/loans', auth('admin', 'librarian'), memberController.getMemberLoans);

module.exports = router;
