const Hub = require('../models/Hub');
const cache = require('../utils/cache');

const getHubs = async (req, res, next) => {
  try {
    const cachedHubs = cache.get('hubs:all');
    if (cachedHubs) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        hubs: cachedHubs,
      });
    }

    const hubs = await Hub.find();
    cache.set('hubs:all', hubs);
    res.set('X-Cache', 'MISS');

    return res.status(200).json({
      success: true,
      hubs,
    });
  } catch (error) {
    next(error);
  }
};

const toggleHubOperational = async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Hub not found',
      });
    }

    hub.isOperational = !hub.isOperational;
    await hub.save();
    cache.del('hubs:all');

    return res.status(200).json({
      success: true,
      hub,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHubs,
  toggleHubOperational,
};
