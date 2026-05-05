import { useState } from "react";
import { TextField, Button, Container, MenuItem } from "@mui/material";
import API from "../api/api";

export default function Register() {
  const [data, setData] = useState({ role: "developer" });

  const submit = async () => {
    await API.post("/auth/register", data);
    alert("Registered! Please login.");
  };

  return (
    <Container sx={{ mt: 10 }}>
      <TextField label="Name" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />
      <TextField label="Email" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <TextField select fullWidth sx={{ mt: 2 }}
        value={data.role}
        onChange={(e) => setData({ ...data, role: e.target.value })}
      >
        <MenuItem value="developer">Developer</MenuItem>
        <MenuItem value="client">Client</MenuItem>
      </TextField>

      <Button sx={{ mt: 3 }} variant="contained" onClick={submit}>
        Register
      </Button>
    </Container>
  );
}