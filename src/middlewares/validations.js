import logger from "../utils/logger.js";

export default (schema) => {
  return (req, res, next) => {
    const { value, error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      logger.warn(
        `Validation failed for ${req.method} ${req.originalUrl} → ${error.details
          .map((d) => d.message)
          .join(", ")}`
      );

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    logger.info(
      `Validation successful for ${req.method} ${req.originalUrl}`
    );

    req.body = value;
    next();
  };
};
