import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack
} from "@mui/material";
import { AuthContext } from "../context/AuthContext";

export default function Developers() {
  const [devs, setDevs] = useState([]);
  const [skill, setSkill] = useState("");
  const { user } = useContext(AuthContext);

  // fetch developers
  const fetchDevs = async () => {
    try {
      const res = await API.get(
        skill ? `/developers?skill=${skill}` : "/developers"
      );
      setDevs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDevs();
  }, []);

  // hire developer
  const hire = async (dev) => {
    try {
      await API.post("/match", {
        developerId: dev._id,
        hiringType: "monthly", // you can make this dynamic later
        price: dev.pricing?.monthly || 0
      });

      alert("✅ Hire request sent!");
    } catch (err) {
      console.error(err);
      alert("❌ Error hiring developer");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold">
        Find Developers
      </Typography>

      {/* Search */}
      <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
        <TextField
          label="Search by skill (React, Node...)"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={fetchDevs}>
          Search
        </Button>
      </Stack>

      {/* Developers List */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        {devs.map((dev) => (
          <Grid item xs={12} md={4} key={dev._id}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6">
                  {dev.bio || "MERN Developer"}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  Skills: {dev.skills?.join(", ")}
                </Typography>

                <Typography>
                  Experience: {dev.experience} yrs
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  💰 ₹{dev.pricing?.hourly}/hr
                </Typography>

                <Typography>
                  📅 ₹{dev.pricing?.monthly}/month
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  Status: {dev.availability}
                </Typography>

                {/* Hire button only for clients */}
                {user?.role === "client" && (
                  <Button
                    fullWidth
                    sx={{ mt: 2 }}
                    variant="contained"
                    onClick={() => hire(dev)}
                  >
                    Hire
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}