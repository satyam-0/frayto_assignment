module.exports = (req, res, next) => {
  const userId = req.header('x-user-id');
  if (!userId) return res.status(401).json({ success: false, error: 'x-user-id header required' });
  req.userId = userId;
  next();
};