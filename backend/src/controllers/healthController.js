const healthService = require('../services/healthService.js');

exports.getRoot = (req, res) => {
  res.json({ message: 'Backend is running' });
};

exports.getHealth = async (req, res) => {
  try {
    const isDbConnected = await healthService.checkDbConnection();
    if (isDbConnected) {
      res.json({ status: 'OK', database: 'Connected' });
    } else {
      res.status(500).json({ status: 'ERROR', database: 'Disconnected' });
    }
  } catch (error) {
    res.status(500).json({ status: 'ERROR', message: error.message });
  }
};
