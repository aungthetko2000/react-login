import { useEffect } from "react";
import "./App.css";
import { AuthProvider } from "./components/AuthContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  useEffect(() => {
  }, []);

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>

            } />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
