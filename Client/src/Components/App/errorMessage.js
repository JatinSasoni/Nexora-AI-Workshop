// Readable message for a failed API call, including network errors with no response.
export const errorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong. Try again.";
