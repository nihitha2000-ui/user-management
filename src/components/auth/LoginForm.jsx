// src/components/auth/LoginForm.jsx
import React from "react";
import { Form, Input, Button, Checkbox, Alert } from "antd";

export default function LoginForm({ onSubmit, loading, error }) {
  return (
    <div style={{ maxWidth: 400, width: "100%", padding: "2rem", background: "#fff", borderRadius: 8, boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Login</h2>

      {error && <Alert type="error" message={error} style={{ marginBottom: 16 }} />}

      <Form
        layout="vertical"
        initialValues={{
          email: "eve.holt@reqres.in",
          password: "cityslicka",
          remember: true
        }}
        onFinish={onSubmit}
      >
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: "email", message: "Please enter a valid email" }]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: "Password is required" }]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>Remember me</Checkbox>
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading} block>
          Login
        </Button>
      </Form>
    </div>
  );
}
