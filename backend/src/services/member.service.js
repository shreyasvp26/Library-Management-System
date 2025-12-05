const httpStatus = require('http-status');
const Member = require('../models/Member');
const ApiError = require('../utils/ApiError');

const createMember = async (memberBody) => {
    if (await Member.findOne({ email: memberBody.email })) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    }
    return Member.create(memberBody);
};

const queryMembers = async (filter, options) => {
    const { limit = 10, page = 1, sortBy, search } = options;
    const skip = (page - 1) * limit;

    let query = { ...filter };

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
        ];
    }

    let sort = {};
    if (sortBy) {
        const parts = sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sort = { createdAt: -1 };
    }

    const members = await Member.find(query).sort(sort).skip(skip).limit(limit);
    const totalResults = await Member.countDocuments(query);
    const totalPages = Math.ceil(totalResults / limit);

    return {
        results: members,
        page,
        limit,
        totalPages,
        totalResults,
    };
};

const getMemberById = async (id) => {
    return Member.findById(id);
};

const updateMemberById = async (memberId, updateBody) => {
    const member = await getMemberById(memberId);
    if (!member) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Member not found');
    }
    if (updateBody.email && (await Member.findOne({ email: updateBody.email, _id: { $ne: memberId } }))) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    }
    Object.assign(member, updateBody);
    await member.save();
    return member;
};

const deleteMemberById = async (memberId) => {
    const member = await getMemberById(memberId);
    if (!member) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Member not found');
    }
    await member.deleteOne();
    return member;
};

module.exports = {
    createMember,
    queryMembers,
    getMemberById,
    updateMemberById,
    deleteMemberById,
};
