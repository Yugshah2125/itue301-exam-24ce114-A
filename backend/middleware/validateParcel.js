const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body || {};

  if (typeof destinationCity !== 'string' || destinationCity.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'destinationCity must be a non-empty string',
    });
  }

  if (
    typeof weightKg !== 'number' ||
    Number.isNaN(weightKg) ||
    !Number.isFinite(weightKg) ||
    weightKg < 0.1 ||
    weightKg > 30
  ) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a number between 0.1 and 30',
    });
  }

  if (serviceType !== undefined && serviceType !== 'standard' && serviceType !== 'express') {
    return res.status(400).json({
      success: false,
      message: "serviceType must be 'standard' or 'express'",
    });
  }

  next();
};

module.exports = validateParcel;
