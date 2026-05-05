import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Developers from "./pages/Developers";
import PostRequest from "./pages/PostRequest";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AuthProvider from "./context/AuthContext";
import Navbar from "./components/Navbar";
import CreateProfile from "./pages/CreateProfile";
import Layout from "./components/Layout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/post" element={<PostRequest />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-profile" element={<CreateProfile />} />
          <Route path="/post" element={<PostRequest />} />
          <Route path="/dashboard" element={
  <Layout>
    <Dashboard />
  </Layout>
} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;