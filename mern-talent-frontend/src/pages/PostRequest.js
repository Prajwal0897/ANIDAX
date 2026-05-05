import { useState } from "react";
import API from "../api/api";
import {
  Container,
  TextField,
  Button,
  Typography,
  MenuItem
} from "@mui/material";

export default function PostRequest() {
  const [data, setData] = useState({
    requiredSkills: "",
    hiringType: "monthly",
    budget: "",
    description: ""
  });

  const submit = async () => {
    try {
      const res = await API.post("/clients", {
        ...data,
        requiredSkills: data.requiredSkills.split(",")
      });

      alert(`✅ Found ${res.data.matches.length} matching developers`);
    } catch (err) {
      console.error(err);
      alert("❌ Error posting request");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">Post Requirement</Typography>

      <TextField
        label="Required Skills (React,Node)"
        fullWidth
        sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, requiredSkills: e.target.value })}
      />

      <TextField
        select
        label="Hiring Type"
        fullWidth
        sx={{ mt: 2 }}
        value={data.hiringType}
        onChange={(e) => setData({ ...data, hiringType: e.target.value })}
      >
        <MenuItem value="hourly">Hourly</MenuItem>
        <MenuItem value="daily">Daily</MenuItem>
        <MenuItem value="weekly">Weekly</MenuItem>
        <MenuItem value="monthly">Monthly</MenuItem>
      </TextField>

      <TextField
        label="Budget ₹"
        fullWidth
        sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, budget: e.target.value })}
      />

      <TextField
        label="Description"
        fullWidth
        multiline
        rows={4}
        sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, description: e.target.value })}
      />

      <Button sx={{ mt: 3 }} variant="contained" onClick={submit}>
        Submit Requirement
      </Button>
    </Container>
  );
}