import Task from '../models/Task.js';

/**
 * Build filter query from search, status, priority query params.
 */
const buildFilter = (userId, query, isAdmin) => {
  const filter = isAdmin ? {} : { user: userId };

  if (query.status) filter.status = query.status;
  if (query.priority) filter.priority = query.priority;

  if (query.search) {
    const searchRegex = { $regex: query.search, $options: 'i' };
    filter.$or = [{ title: searchRegex }, { description: searchRegex }];
  }

  return filter;
};

/**
 * GET /api/tasks - List tasks with pagination, search, filter.
 */
export const getTasks = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const isAdmin = req.user.role === 'admin';
    const filter = buildFilter(req.user._id, req.query, isAdmin);

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Task.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/tasks/stats - Dashboard statistics for current user (or all if admin).
 */
export const getTaskStats = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const match = isAdmin ? {} : { user: req.user._id };

    const stats = await Task.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await Task.countDocuments(match);
    const byStatus = { pending: 0, 'in-progress': 0, completed: 0 };
    stats.forEach((s) => {
      byStatus[s._id] = s.count;
    });

    const highPriority = await Task.countDocuments({
      ...match,
      priority: 'high',
      status: { $ne: 'completed' },
    });

    res.json({
      success: true,
      data: {
        total,
        pending: byStatus.pending,
        inProgress: byStatus['in-progress'],
        completed: byStatus.completed,
        highPriority,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/tasks/:id - Get single task.
 */
export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('user', 'name email');
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (req.user.role !== 'admin' && task.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/tasks - Create new task.
 */
export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/tasks/:id - Update task.
 */
export const updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/tasks/:id - Delete task.
 */
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await task.deleteOne();
    res.json({ success: true, message: 'Task removed' });
  } catch (error) {
    next(error);
  }
};
