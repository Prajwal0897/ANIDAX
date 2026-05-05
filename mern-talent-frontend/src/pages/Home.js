import {
  Container,
  Typography,
  Button,
  Stack,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: "center", mt: 12 }}>
        
        {/* Heading */}
        <Typography variant="h3" fontWeight="bold">
          Hire MERN Developers in India 🇮🇳
        </Typography>

        {/* Subheading */}
        <Typography sx={{ mt: 2, fontSize: "18px", color: "gray" }}>
          Find verified developers for your startup.  
          Flexible hiring: Hourly • Daily • Weekly • Monthly
        </Typography>

        {/* CTA Buttons */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ mt: 5 }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => nav("/developers")}
          >
            Find Developers
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={() => nav("/post")}
          >
            Post Requirement
          </Button>
        </Stack>

        {/* Extra trust section */}
        <Box sx={{ mt: 8 }}>
          <Typography variant="h6">
            Why choose us?
          </Typography>

          <Typography sx={{ mt: 2 }}>
            ✔ Pre-vetted MERN developers  
          </Typography>
          <Typography>
            ✔ Flexible pricing model  
          </Typography>
          <Typography>
            ✔ Fast hiring within 48 hours  
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}