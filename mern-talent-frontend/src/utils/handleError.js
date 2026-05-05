export const handleError = (err) => {
  return err?.response?.data?.msg || err?.message || "Something went wrong";
};