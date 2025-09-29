import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import LoginPage from "./pages/LoginPage";
import UserListPage from "./pages/UserListPage";
import NotFound from "./pages/NotFound";
import AppLayout from "./layouts/AppLayout";

function App() {
  const { token } = useSelector((state) => state.auth);

  return (
    <Router>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/users" /> : <LoginPage />} />
        {token && (
          <>
            <Route
              path="/users"
              element={
                <AppLayout>
                  <UserListPage />
                </AppLayout>
              }
            />
          </>
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
