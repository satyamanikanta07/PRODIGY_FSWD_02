import mongoose from 'mongoose';
import Employee from '../models/Employee.js';

const requiredFields = [
  'fullName',
  'email',
  'phone',
  'department',
  'designation',
  'salary',
  'joiningDate',
  'address',
];

const missingFields = (body) =>
  requiredFields.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');

export const getEmployees = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 100);
    const search = req.query.search?.trim();
    const department = req.query.department?.trim();
    const filter = {};

    if (search) filter.fullName = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    if (department) filter.department = department;

    const [employees, total, departments] = await Promise.all([
      Employee.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Employee.countDocuments(filter),
      Employee.distinct('department'),
    ]);

    return res.json({
      employees,
      pagination: { page, limit, total, pages: Math.max(Math.ceil(total / limit), 1) },
      departments: departments.sort(),
    });
  } catch (error) {
    next(error);
  }
};

export const getEmployee = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    return res.json(employee);
  } catch (error) {
    next(error);
  }
};

export const createEmployee = async (req, res, next) => {
  try {
    const missing = missingFields(req.body);
    if (missing.length) {
      return res.status(400).json({ message: `Required fields missing: ${missing.join(', ')}` });
    }

    const email = String(req.body.email).trim().toLowerCase();
    if (await Employee.exists({ email })) {
      return res.status(409).json({ message: 'An employee with this email already exists.' });
    }

    const employee = await Employee.create({ ...req.body, email });
    return res.status(201).json({ message: 'Employee added successfully.', employee });
  } catch (error) {
    next(error);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }
    const missing = missingFields(req.body);
    if (missing.length) {
      return res.status(400).json({ message: `Required fields missing: ${missing.join(', ')}` });
    }

    const email = String(req.body.email).trim().toLowerCase();
    const duplicate = await Employee.exists({ email, _id: { $ne: req.params.id } });
    if (duplicate) {
      return res.status(409).json({ message: 'An employee with this email already exists.' });
    }

    const updates = { ...req.body, email };
    delete updates.employeeId;
    delete updates.createdAt;
    delete updates._id;

    const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    return res.json({ message: 'Employee updated successfully.', employee });
  } catch (error) {
    next(error);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    return res.json({ message: 'Employee deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
