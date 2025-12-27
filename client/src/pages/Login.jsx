import React, { useState } from "react";
import {
  Button,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Typography,
  message,
} from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useAuth } from "@/context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { loginapi } from "@/redux/api/api";

const { Title } = Typography;

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values) => {
    setLoading(true);
    try {
      const response = await loginapi(values);

      console.log("Login API response:", response.data); // Debug

      if (response.data.success) {
        const { token, user } = response.data;

        console.log("Received user data:", user); // Debug

        // Verify user object has role
        if (!user.role) {
          console.error("User object missing role:", user);
          message.error("Invalid user data received");
          return;
        }

        // Use the login function from context
        login(user, token);

        message.success("Login successful!");

        // Small delay to ensure state is updated
        setTimeout(() => {
          const from = location.state?.from?.pathname || "/dashboard";
          console.log("Navigating to:", from); // Debug
          navigate(from, { replace: true });
        }, 100);
      } else {
        message.error(response.data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      message.error("Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Title level={2}>Admin Login</Title>
      <Form
        name="login_form"
        className="login-form"
        initialValues={{ remember: true }}
        onFinish={handleLogin}
      >
        <Form.Item
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input
            prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder="Email"
            size="large"
          />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password
            prefix={<LockOutlined className="site-form-item-icon" />}
            placeholder="Password"
            size="large"
          />
        </Form.Item>
        <Form.Item>
          <Row justify="space-between">
            <Col>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
            </Col>
            <Col>
              <a className="login-form-forgot" href="/forgot-password">
                Forgot password?
              </a>
            </Col>
          </Row>
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="login-form-button"
            loading={loading}
            size="large"
            block
          >
            Log in
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;
