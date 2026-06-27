import mongoose from 'mongoose';
import crypto from 'node:crypto';

const createEmployeeId = () =>
  `EMP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, unique: true, default: createEmployeeId, immutable: true },
  fullName: { type: String, required: [true, 'Full name is required'], trim: true },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9+()\-\s]{7,15}$/, 'Phone number must contain 7 to 15 valid characters'],
  },
  department: { type: String, required: [true, 'Department is required'], trim: true },
  designation: { type: String, required: [true, 'Designation is required'], trim: true },
  salary: { type: Number, required: [true, 'Salary is required'], min: [0, 'Salary cannot be negative'] },
  joiningDate: { type: Date, required: [true, 'Joining date is required'] },
  address: { type: String, required: [true, 'Address is required'], trim: true },
  profileImage: { type: String, default: '', trim: true },
  createdAt: { type: Date, default: Date.now },
});

employeeSchema.index({ fullName: 'text' });

export default mongoose.model('Employee', employeeSchema);
