import { AppBar, Toolbar, Button, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const nav = useNavigate();
  const { user, logout } = useContext(AuthContext);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => nav("/")}
        >
          DevHire
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button color="inherit" onClick={() => nav("/developers")}>
            Developers
          </Button>

          {user?.role === "client" && (
            <Button color="inherit" onClick={() => nav("/post")}>
              Post Job
            </Button>
          )}

          {user?.role === "developer" && (
            <Button color="inherit" onClick={() => nav("/create-profile")}>
              Create Profile
            </Button>
          )}

          {!user ? (
            <>
              <Button color="inherit" onClick={() => nav("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => nav("/register")}>
                Register
              </Button>
            </>
          ) : (
            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}