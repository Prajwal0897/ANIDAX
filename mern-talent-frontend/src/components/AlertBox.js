import { Alert } from "@mui/material";

export default function AlertBox({ type, message }) {
  if (!message) return null;

  return <Alert severity={type} sx={{ mt: 2 }}>{message}</Alert>;
}