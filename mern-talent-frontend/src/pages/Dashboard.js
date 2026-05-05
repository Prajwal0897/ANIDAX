import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import DevDashboard from "./DevDashboard";
import ClientDashboard from "./ClientDashboard";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  if (user?.role === "developer") return <DevDashboard />;
  if (user?.role === "client") return <ClientDashboard />;

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Dashboard</Typography>

      <Typography sx={{ mt: 2 }}>
        Role: {user?.role}
      </Typography>

      {user?.role === "client" && (
        <Button sx={{ mt: 2 }} onClick={() => nav("/post")}>
          Post Requirement
        </Button>
      )}

      {user?.role === "developer" && (
        <Button sx={{ mt: 2 }} onClick={() => nav("/developers")}>
          View Jobs
        </Button>
      )}

      <Button sx={{ mt: 2 }} color="error" onClick={logout}>
        Logout
      </Button>
    </Container>
  );
}