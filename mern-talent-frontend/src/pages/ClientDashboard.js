import { useEffect, useState } from "react";
import API from "../api/api";
import {
  Typography,
  Card,
  CardContent,
  Grid
} from "@mui/material";

export default function ClientDashboard() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await API.get("/clients/my");
      setRequests(res.data);
    };
    fetch();
  }, []);

  return (
    <>
      <Typography variant="h4">My Job Posts</Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {requests.map((r) => (
          <Grid item xs={12} md={4} key={r._id}>
            <Card>
              <CardContent>
                <Typography>
                  Skills: {r.requiredSkills.join(", ")}
                </Typography>
                <Typography>Budget: ₹{r.budget}</Typography>
                <Typography>Status: {r.status}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}