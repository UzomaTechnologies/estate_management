import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: [
            'landlord',
            'tenant',
            'estate_manager',
            'security_personnel',
            'maintenance_staff',
            'vendor'
        ],
        default: 'tenant', // Default role for new registrations
    },
    associatedProperty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Property',
        required: function() {
            // Associated property is required for landlords and tenants
            return ['landlord', 'tenant'].includes(this.role);
        }
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    lastLogin: {
        type: Date,
    },
}, {
    timestamps: true, // Adds createdAt and updatedAt fields
});

// Middleware to hash password before saving
//userSchema.pre('save', async function (next) {
    //if (!this.isModified('password')) {
      //  next();
    //}
   // const salt = await bcrypt.genSalt(10);
    //this.password = await bcrypt.hash(this.password, salt);
//});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;