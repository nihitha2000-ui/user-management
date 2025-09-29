import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/authSlice";
import LoginForm from "../components/auth/LoginForm";

export default function LoginPage() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleLogin = (values) => {
    dispatch(loginUser(values));
  };

  return (
    <div style={styles.container}>
      <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ece9e6, #ffffff)",
    padding: "1rem",
  },
};