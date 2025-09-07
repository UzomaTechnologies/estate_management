import asyncHandler from 'express-async-handler'; // npm install express-async-handler
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import User from '../models/User.js';
import Property from '../models/Property.js'; // Assuming Property model exists for associatedProperty check

// Helper function to generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};

const generateCookieToken = (id) => {
    return jwt.sign({ id, email, phoneNumber }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};


// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
    const { firstName, lastName, email, phoneNumber, password, role, associatedPropertyId } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !phoneNumber || !password || !role) {
        res.status(400);
        throw new Error('Please enter all required fields');
    }

    // Check if user already exists
    const userExists = await User.findOne({ $or: [{ email }, { phoneNumber }] });
    if (userExists) {
        res.status(400);
        throw new Error('User with this email or phone number already exists');
    }

    // Validate associatedPropertyId if role is landlord or tenant
    let property = null;
    if (['landlord', 'tenant'].includes(role)) {
        if (!associatedPropertyId) {
            res.status(400);
            throw new Error('Associated property ID is required for landlords and tenants');
        }
        property = await Property.findById(associatedPropertyId);
        if (!property) {
            res.status(404);
            throw new Error('Associated property not found');
        }
        // Additional logic: check if property is already associated with a landlord/tenant if unique
        // For simplicity, we'll allow association, but in a real app, you'd add checks
        // e.g., if (role === 'landlord' && property.owner) { throw new Error('Property already has an owner'); }
    }

    // hash password
    
   const salt = await bcryptjs.genSalt(10);
   const hashPassword = await bcryptjs.hash(password, salt);

    const user = await User.create({
        firstName,
        lastName,
        email,
        phoneNumber,
        password: hashPassword, 
        role,
        associatedProperty: property ? property._id : undefined,
    });
        const payload = {
             _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            associatedProperty: user.associatedProperty,
            token: generateToken(user._id)
        }

    if (user) {
         res.status(201).json({
           message: "user created successfully",
           success: true,
           data: payload
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Check for user email 
    const user = await User.findOne({ email });

    if(!user){
        res.status(401); // Unauthorized
        throw new Error('Invalid email or password');
    }
    const checkPassword = await bcryptjs.compare(password, user.password);
    if(!checkPassword){
      res.status(401); // Unauthorized
        throw new Error('Invalid email or password');  
    }
    user.lastLogin = new Date();
    await user.save();
    const cookieToken = generateCookieToken(user._id, user.email, user.phoneNumber)
        const payload = {
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            associatedProperty: user.associatedProperty,
            token: generateToken(user._id),
        }
        const cookieOption ={
            http:true,
            secure:true
        }
        res.status(200).cookie("cookieToken",cookieToken, cookieOption).json({
           message:"user Login successfully" ,
           succes: true,
           data:payload
        });
    });
    // @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
export const getDetails= asyncHandler(async (req, res) => {
    // req.user is set by the protect middleware
    const user = await User.findById(req.user._id).select('-password').populate('associatedProperty'); // Exclude password and populate property details

    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


//module.exports = {
   // registerUser,
    //loginUser,
    
//};