import { sendError } from "../utils/response.js";

export const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  sendError(
    res,
    err.message || "Internal Server Error",
    process.env.NODE_ENV === "development" ? err.stack : null,
    statusCode,
  );
};
