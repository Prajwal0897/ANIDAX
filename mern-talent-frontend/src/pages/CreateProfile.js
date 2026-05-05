import { useState } from "react";
import API from "../api/api";
import {
  Container,
  TextField,
  Button,
  Typography
} from "@mui/material";

export default function CreateProfile() {
  const [data, setData] = useState({
    skills: "",
    experience: "",
    bio: "",
    hourly: "",
    daily: "",
    weekly: "",
    monthly: ""
  });

  const submit = async () => {
    try {
      await API.post("/developers", {
        skills: data.skills.split(","),
        experience: Number(data.experience),
        bio: data.bio,
        pricing: {
          hourly: Number(data.hourly),
          daily: Number(data.daily),
          weekly: Number(data.weekly),
          monthly: Number(data.monthly)
        }
      });

      alert("✅ Profile created!");
    } catch (err) {
      console.error(err);
      alert("❌ Error creating profile");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">Create Developer Profile</Typography>

      <TextField label="Skills (React,Node)" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, skills: e.target.value })}
      />

      <TextField label="Experience (years)" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, experience: e.target.value })}
      />

      <TextField label="Bio" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, bio: e.target.value })}
      />

      <TextField label="Hourly ₹" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, hourly: e.target.value })}
      />

      <TextField label="Daily ₹" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, daily: e.target.value })}
      />

      <TextField label="Weekly ₹" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, weekly: e.target.value })}
      />

      <TextField label="Monthly ₹" fullWidth sx={{ mt: 2 }}
        onChange={(e) => setData({ ...data, monthly: e.target.value })}
      />

      <Button sx={{ mt: 3 }} variant="contained" onClick={submit}>
        Save Profile
      </Button>
    </Container>
  );
}