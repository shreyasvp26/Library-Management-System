const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { memberService } = require('../services');

const createMember = catchAsync(async (req, res) => {
    const member = await memberService.createMember(req.body);
    res.status(201).send(member);
});

const getMembers = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['memberType', 'status']);
    const options = pick(req.query, ['sortBy', 'limit', 'page', 'search']);
    const result = await memberService.queryMembers(filter, options);
    res.send(result);
});

const getMember = catchAsync(async (req, res) => {
    const member = await memberService.getMemberById(req.params.memberId);
    if (!member) {
        throw new ApiError(404, 'Member not found');
    }
    res.send(member);
});

const updateMember = catchAsync(async (req, res) => {
    const member = await memberService.updateMemberById(req.params.memberId, req.body);
    res.send(member);
});

const deleteMember = catchAsync(async (req, res) => {
    await memberService.deleteMemberById(req.params.memberId);
    res.status(204).send();
});

const getMemberLoans = catchAsync(async (req, res) => {
    // This will be implemented when Loan service is ready
    // For now return empty array
    res.send([]);
});

module.exports = {
    createMember,
    getMembers,
    getMember,
    updateMember,
    deleteMember,
    getMemberLoans,
};
