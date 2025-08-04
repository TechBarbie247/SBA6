export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);               // Call parent constructor with message
    this.name = "ApiError";      // Set a custom error name
    this.statusCode = statusCode; // Store HTTP status code or custom code

    // Fix prototype chain (needed for some JS environments)
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
