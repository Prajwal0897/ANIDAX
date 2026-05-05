import { useEffect, useState } from "react";
import API from "../api/api";
import {
  Typography,
  Card,
  CardContent,
  Grid
} from "@mui/material";

export default function DevDashboard() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await API.get("/match/dev"); // create this API
      setMatches(res.data);
    };
    fetch();
  }, []);

  return (
    <>
      <Typography variant="h4">My Hire Requests</Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {matches.map((m) => (
          <Grid item xs={12} md={4} key={m._id}>
            <Card>
              <CardContent>
                <Typography>Type: {m.hiringType}</Typography>
                <Typography>Price: ₹{m.price}</Typography>
                <Typography>Status: {m.status}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}