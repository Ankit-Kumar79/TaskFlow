import User from '../models/User.js';
import Task from '../models/Task.js';

/**
 * GET /api/admin/users - List all users (admin only).
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.search) {
      const regex = { $regex: req.query.search, $options: 'i' };
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const [users, total] = await Promise.all([
      User.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/users/:id - Delete user and their tasks.
 */
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }

    await Task.deleteMany({ user: user._id });
    await user.deleteOne();

    res.json({ success: true, message: 'User and associated tasks deleted' });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/stats - System-wide statistics.
 */
export const getAdminStats = async (req, res, next) => {
  try {
    const [userCount, taskCount, tasksByStatus] = await Promise.all([
      User.countDocuments(),
      Task.countDocuments(),
      Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);

    res.json({
      success: true,
      data: {
        users: userCount,
        tasks: taskCount,
        tasksByStatus,
      },
    });
  } catch (error) {
    next(error);
  }
};
