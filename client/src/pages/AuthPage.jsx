import React, { useState, useEffect } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Space,
  Tabs,
  message,
  Divider,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  UserOutlined,
  MobileOutlined,
  TeamOutlined,
  ShopOutlined,
  IdcardOutlined,
  DollarOutlined,
  SoundOutlined,
  CarOutlined,
  ArrowRightOutlined,
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { useAuth } from "@/context/AuthContext.jsx";
import { loginapi, signupapi } from "../redux/api/api";

const { Title, Text, Paragraph } = Typography;

const roleConfig = [
  {
    key: "organizer",
    label: "Event Organizer",
    icon: <TeamOutlined />,
    description: "Create & manage events",
  },
  {
    key: "exhibitor",
    label: "Exhibitor",
    icon: <ShopOutlined />,
    description: "Book booths & showcase",
  },
  {
    key: "visitor",
    label: "Visitor",
    icon: <IdcardOutlined />,
    description: "Attend & explore events",
  },
  {
    key: "sponsor",
    label: "Sponsor",
    icon: <DollarOutlined />,
    description: "Event sponsorship",
  },
  {
    key: "speaker",
    label: "Speaker/VIP",
    icon: <SoundOutlined />,
    description: "Sessions & keynotes",
  },
  {
    key: "vendor",
    label: "Vendor",
    icon: <CarOutlined />,
    description: "Services & logistics",
  },
];

const AuthPage = ({ initialTab = "login" }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedRole, setSelectedRole] = useState("organizer");
  const [loading, setLoading] = useState(false);
  const [loginForm] = Form.useForm();
  const [signupForm] = Form.useForm();

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    navigate(key === "login" ? "/login" : "/signup");
  };

  const handleLogin = async (values) => {
    console.log("Login attempt with values:", values);
    // return;
    setLoading(true);
    try {
      const response = await loginapi({
        email: values.email,
        password: values.password,
      });
      console.log("Login API response:", response.data);
      
      if (response.data.success) {
        const { token, user } = response.data;
        if (!user.role) {
          message.error("Invalid user data received");
          return;
        }
        localStorage.setItem("authToken", token);
        const loginSuccess = login(user, token);
        if (loginSuccess) {
          message.success(`Welcome , ${user.name}!`);
          loginForm.resetFields();
          navigate("/dashboard", { replace: true });
        }
      } else {
        message.error(response.data.message || "Login failed");
        alert("Please try again");
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Invalid credentials");
      alert("invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (values) => {
    setLoading(true);
    try {
      const signupData = {
        name: values.name,
        email: values.email,
        password: values.password,
        phone: values.phone,
        role: selectedRole,
        organization: values.companyName || values.organization || "",
        status: true,
      };

      const response = await signupapi(signupData);
      if (response.data.success) {
        const { token, user } = response.data;
        localStorage.setItem("authToken", token);
        login(user, token);
        message.success(`Welcome to Advantage Vidarbha, ${user.name}!`);
        signupForm.resetFields();
        navigate("/dashboard", { replace: true });
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  // Helper to render role selection buttons
  const renderRoleButtons = (roles) =>
    roles.map((role) => (
      <div
        key={role.key}
        onClick={() => setSelectedRole(role.key)}
        style={{
          padding: "12px 8px",
          borderRadius: 8,
          border:
            selectedRole === role.key
              ? "2px solid #f97316"
              : "1px solid hsl(30 15% 88%)",
          background:
            selectedRole === role.key ? "hsl(24 95% 53% / 0.05)" : "white",
          cursor: "pointer",
          textAlign: "center",
          transition: "all 0.2s",
        }}
      >
        <div
          style={{
            fontSize: 20,
            color: selectedRole === role.key ? "#f97316" : "hsl(220 10% 45%)",
          }}
        >
          {role.icon}
        </div>
        <Text
          style={{
            fontSize: 11,
            display: "block",
            marginTop: 4,
            fontWeight: selectedRole === role.key ? 600 : 400,
            color: selectedRole === role.key ? "#f97316" : "inherit",
          }}
        >
          {role.label}
        </Text>
      </div>
    ));

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, hsl(30 30% 98%) 0%, hsl(30 20% 94%) 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          width: "100%",
          display: "flex",
          gap: 40,
          alignItems: "center",
        }}
      >
        {/* Left - Branding */}
        <div style={{ flex: 1 }}>
          <Space align="center" style={{ marginBottom: 24 }}>
            <img
              src="/bharatonline.png"
              alt="Logo"
              style={{ width: 100, height: 100 }}
            />
            <div>
              <Title level={2} style={{ margin: 0, color: "hsl(220 60% 20%)" }}>
                Advantage Vidarbha
              </Title>
              <Text style={{ color: "hsl(220 10% 45%)" }}>
                Enterprise Expo Platform
              </Text>
            </div>
          </Space>
          <Title
            level={1}
            style={{
              fontSize: 42,
              lineHeight: 1.2,
              marginBottom: 16,
              color: "hsl(220 60% 15%)",
            }}
          >
            Manage Your <br />{" "}
            <span style={{ color: "#f97316" }}>Trade Fairs</span> <br /> Like
            Never Before
          </Title>
          <Paragraph
            style={{ fontSize: 16, color: "hsl(220 10% 45%)", maxWidth: 400 }}
          >
            Complete lifecycle management for commercial trade fairs.
          </Paragraph>
        </div>

        {/* Right - Auth Form */}
        <Card
          style={{
            width: 480,
            borderRadius: 16,
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
            border: "none",
          }}
        >
          <Tabs
            activeKey={activeTab}
            onChange={handleTabChange}
            centered
            items={[
              { key: "login", label: "Login" },
              { key: "signup", label: "Sign Up" },
            ]}
          />

          <div style={{ padding: "16px 0" }}>
            {/* ROLE SELECTION - Only visible on Sign Up */}
            {activeTab === "signup" && (
              <>
                <Text
                  style={{
                    fontWeight: 500,
                    marginBottom: 12,
                    display: "block",
                  }}
                >
                  Select Your Role
                </Text>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  {renderRoleButtons(roleConfig.slice(0, 4))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 8,
                    marginBottom: 24,
                  }}
                >
                  {renderRoleButtons(roleConfig.slice(4))}
                </div>
                <Divider style={{ margin: "16px 0" }} />
              </>
            )}

            {activeTab === "login" ? (
              <Form form={loginForm} layout="vertical" onFinish={handleLogin}>
                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true, message: "Enter email" },
                    { type: "email" },
                  ]}
                >
                  <Input
                    prefix={<MailOutlined />}
                    placeholder="your@email.com"
                    size="large"
                  />
                </Form.Item>
                <Form.Item
                  name="password"
                  label="Password"
                  rules={[{ required: true, message: "Enter password" }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Enter password"
                    size="large"
                  />
                </Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  loading={loading}
                  icon={<ArrowRightOutlined />}
                  style={{ height: 48 }}
                >
                  Login
                </Button>
              </Form>
            ) : (
              <Form form={signupForm} layout="vertical" onFinish={handleSignup}>
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[{ required: true }]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    placeholder="Full Name"
                    size="large"
                  />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[{ required: true, type: "email" }]}
                >
                  <Input
                    prefix={<MailOutlined />}
                    placeholder="your@email.com"
                    size="large"
                  />
                </Form.Item>
                <Form.Item
                  name="password"
                  label="Password"
                  rules={[{ required: true, min: 6 }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Create password"
                    size="large"
                  />
                </Form.Item>
                <Form.Item
                  name="phone"
                  label="Mobile Number"
                  rules={[{ required: true, pattern: /^[0-9]{10}$/ }]}
                >
                  <Input
                    prefix={<MobileOutlined />}
                    placeholder="Mobile Number"
                    size="large"
                    addonBefore="+91"
                  />
                </Form.Item>

                {/* Conditional Fields based on Role */}
                {(selectedRole === "organizer" ||
                  selectedRole === "exhibitor" ||
                  selectedRole === "vendor" ||
                  selectedRole === "sponsor") && (
                  <Form.Item
                    name="companyName"
                    label="Company Name"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Company Name" size="large" />
                  </Form.Item>
                )}
                {selectedRole === "visitor" && (
                  <Form.Item
                    name="city"
                    label="City"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Your City" size="large" />
                  </Form.Item>
                )}

                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  loading={loading}
                  icon={<ArrowRightOutlined />}
                  style={{ height: 48 }}
                >
                  Sign Up
                </Button>
              </Form>
            )}

            <Divider style={{ margin: "16px 0" }} />
            <div style={{ textAlign: "center" }}>
              <Text>
                {activeTab === "login"
                  ? "Don't have an account? "
                  : "Already have an account? "}
              </Text>
              <Button
                type="link"
                onClick={() =>
                  handleTabChange(activeTab === "login" ? "signup" : "login")
                }
                style={{ fontWeight: 600 }}
              >
                {activeTab === "login" ? "Sign Up" : "Login"}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AuthPage;
