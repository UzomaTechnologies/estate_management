import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// @desc    Get all users
// @route   GET /api/users
// @access  Private/EstateManager
export const getUsers = asyncHandler(async (req, res) => {
     const users = await User.find({}).select('-password').populate('associatedProperty');
    res.json(users);
});

// @desc    Get single user by ID
// @route   GET /api/users/:id
// @access  Private
export const getUserById = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-password').populate('associatedProperty');

    if (user) {
        // Allow user to view their own profile, or manager to view any
        if (req.user.role === 'estate_manager' || req.user._id.toString() === user._id.toString()) {
            res.json(user);
        } else {
            res.status(403); // Forbidden
            throw new Error('Not authorized to view this user profile');
        }
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
export const updateUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        // Estate manager can update any user, other roles can only update themselves
        if (req.user.role !== 'estate_manager' && req.user._id.toString() !== user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to update this user profile');
        }

        user.firstName = req.body.firstName || user.firstName;
        user.lastName = req.body.lastName || user.lastName;
        user.email = req.body.email || user.email;
        user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
        // Password update should be handled separately for security
        // Only manager can change role
        if (req.user.role === 'estate_manager' && req.body.role) {
            user.role = req.body.role;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            email: updatedUser.email,
            phoneNumber: updatedUser.phoneNumber,
            role: updatedUser.role,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/EstateManager
export const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        await User.deleteOne({ _id: user._id }); // Use deleteOne or findByIdAndDelete
        res.json({ message: 'User removed' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

//export {
  //  getUsers,
    //getUserById,
    //updateUser,
    //deleteUser,
//};