import { useState, useContext } from "react";
import { TextField, Button, Container, Typography } from "@mui/material";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async () => {
    const res = await API.post("/auth/login", data);
    login(res.data);
    nav("/dashboard");
  };

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Login</Typography>

      <TextField label="Email" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <Button sx={{ mt: 3 }} variant="contained" onClick={submit}>
        Login
      </Button>
    </Container>
  );
}