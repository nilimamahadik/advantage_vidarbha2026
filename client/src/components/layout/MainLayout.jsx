import React, { useState } from "react";
import NotificationPanel, {
  NotificationBell,
} from "@/components/shared/NotificationPanel";
import {
  Layout,
  Menu,
  Dropdown,
  Avatar,
  Space,
  Select,
  Button,
  Typography,
  Badge,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  TeamOutlined,
  ShopOutlined,
  CalendarOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  FileTextOutlined,
  DollarOutlined,
  SafetyOutlined,
  SoundOutlined,
  CarOutlined,
  IdcardOutlined,
  FormOutlined,
  GiftOutlined,
  HomeOutlined,
  ScanOutlined,
  LayoutOutlined,
} from "@ant-design/icons";
// import { useAuth } from "@/context/AuthContext";
import { mockEvents } from "@/data/mockData";
import { useAuth } from "../../context/AuthContext";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const MainLayout = ({ children, activeKey, onMenuSelect }) => {
  const [collapsed, setCollapsed] = useState(window.innerWidth < 900);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Collapse sidebar automatically on resize for mobile
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 900) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const { user, logout, selectedEvent, setSelectedEvent } = useAuth();
  const navigate = useNavigate();

  const getMenuItems = (role) => {
    switch (role) {
      case "super_admin":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          {
            key: "organizers",
            icon: <TeamOutlined />,
            label: "Manage Organizers",
          },
          {
            key: "access-control",
            icon: <SafetyOutlined />,
            label: "Access Control",
          },
          { key: "events", icon: <CalendarOutlined />, label: "Manage Events" },
          {
            key: "event-builder",
            icon: <AppstoreOutlined />,
            label: "Event Builder",
          },
          {
            key: "halls-zones",
            icon: <LayoutOutlined />,
            label: "Halls & Zones",
          },
          {
            key: "floor-booths",
            icon: <AppstoreOutlined />,
            label: "Floor & Booths",
          },
          {
            key: "exhibitors",
            icon: <ShopOutlined />,
            label: "Manage Exhibitors",
          },
          {
            key: "visitors",
            icon: <IdcardOutlined />,
            label: "Manage Visitors",
          },
          {
            key: "sponsors",
            icon: <DollarOutlined />,
            label: "Manage Sponsors",
          },
          {
            key: "speakers",
            icon: <SoundOutlined />,
            label: "Manage Speakers/VIPs",
          },
          { key: "vendors", icon: <CarOutlined />, label: "Manage Vendors" },
          {
            key: "package-management",
            icon: <GiftOutlined />,
            label: "Package Management",
          },
          {
            key: "badge-printing",
            icon: <IdcardOutlined />,
            label: "Badge Printing",
          },
          {
            key: "accommodation",
            icon: <HomeOutlined />,
            label: "Accommodation",
          },
          {
            key: "content-management",
            icon: <FileTextOutlined />,
            label: "Content Management",
          },
          {
            key: "feedback-surveys",
            icon: <FormOutlined />,
            label: "Feedback & Surveys",
          },
          { key: "audit-log", icon: <FileTextOutlined />, label: "Audit Log" },
          {
            key: "support-tickets",
            icon: <FormOutlined />,
            label: "Support Tickets",
          },
          {
            key: "data-management",
            icon: <SettingOutlined />,
            label: "Data Management",
          },
          {
            key: "pricing",
            icon: <DollarOutlined />,
            label: "Pricing & Monetization",
          },
          {
            key: "analytics",
            icon: <BarChartOutlined />,
            label: "Platform Analytics",
          },
          { key: "settings", icon: <SettingOutlined />, label: "Settings" },
        ];
      case "organizer":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          { key: "events", icon: <CalendarOutlined />, label: "Manage Events" },
          {
            key: "event-builder",
            icon: <AppstoreOutlined />,
            label: "Event Builder",
          },
          {
            key: "halls-zones",
            icon: <LayoutOutlined />,
            label: "Halls & Zones",
          },
          {
            key: "floor-booths",
            icon: <AppstoreOutlined />,
            label: "Floor & Booths",
          },
          {
            key: "exhibitors",
            icon: <ShopOutlined />,
            label: "Manage Exhibitors",
          },
          {
            key: "visitors",
            icon: <IdcardOutlined />,
            label: "Manage Visitors",
          },
          {
            key: "sponsors",
            icon: <DollarOutlined />,
            label: "Manage Sponsors",
          },
          {
            key: "speakers",
            icon: <SoundOutlined />,
            label: "Manage Speakers/VIPs",
          },
          { key: "vendors", icon: <CarOutlined />, label: "Manage Vendors" },
          {
            key: "package-management",
            icon: <GiftOutlined />,
            label: "Package Management",
          },
          {
            key: "badge-printing",
            icon: <IdcardOutlined />,
            label: "Badge Printing",
          },
          {
            key: "accommodation",
            icon: <HomeOutlined />,
            label: "Accommodation",
          },
          {
            key: "content-management",
            icon: <FileTextOutlined />,
            label: "Content Management",
          },
          {
            key: "feedback-surveys",
            icon: <FormOutlined />,
            label: "Feedback & Surveys",
          },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
          {
            key: "access-control",
            icon: <SafetyOutlined />,
            label: "Access Control",
          },
          // {
          //   key: "logout",
          //   icon: <LogoutOutlined />,
          //   label: "Logout",
          // },
        ];
      case "exhibitor":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          {
            key: "user-management",
            icon: <UserOutlined />,
            label: "User Management",
          },
          {
            key: "booth-booking",
            icon: <ShopOutlined />,
            label: "Booth Booking",
          },
          { key: "forms", icon: <FormOutlined />, label: "Exhibitor Forms" },
          { key: "leads", icon: <ScanOutlined />, label: "Lead Management" },
          { key: "analytics", icon: <BarChartOutlined />, label: "Analytics" },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
        ];
      case "visitor":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          { key: "events", icon: <CalendarOutlined />, label: "Browse Events" },
          {
            key: "registrations",
            icon: <FileTextOutlined />,
            label: "My Registrations",
          },
          { key: "schedule", icon: <CalendarOutlined />, label: "My Schedule" },
          { key: "badge", icon: <IdcardOutlined />, label: "My Badge" },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
        ];
      case "sponsor":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          {
            key: "packages",
            icon: <DollarOutlined />,
            label: "Sponsorship Packages",
          },
          { key: "benefits", icon: <SafetyOutlined />, label: "My Benefits" },
          {
            key: "analytics",
            icon: <BarChartOutlined />,
            label: "ROI Analytics",
          },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
        ];
      case "speaker":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
          // { key: 'sessions', icon: <CalendarOutlined />, label: 'My Sessions' },
          // { key: 'profile', icon: <UserOutlined />, label: 'Speaker Profile' },
          // { key: 'materials', icon: <FileTextOutlined />, label: 'Presentation Materials' },
        ];
      case "vendor":
        return [
          { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
          {
            key: "assignments",
            icon: <FileTextOutlined />,
            label: "My Assignments",
          },
          {
            key: "schedule",
            icon: <CalendarOutlined />,
            label: "Work Schedule",
          },
          { key: "invoices", icon: <DollarOutlined />, label: "Invoices" },
          {
            key: "help-tickets",
            icon: <FormOutlined />,
            label: "Help Tickets",
          },
        ];
      default:
        return [];
    }
  };

  const getRoleLabel = (role) => {
    const labels = {
      super_admin: "Platform Super Admin",
      organizer: "Event Organizer",
      exhibitor: "Exhibitor",
      visitor: "Visitor",
      sponsor: "Sponsor",
      speaker: "Speaker/VIP",
      vendor: "Vendor",
    };
    return labels[role];
  };

  const userMenuItems = [
    { key: "profile", icon: <UserOutlined />, label: "My Profile" },
    { key: "settings", icon: <SettingOutlined />, label: "Settings" },
    { type: "divider" },
    { key: "logout", icon: <LogoutOutlined />, label: "Logout"},
  ];

  const handleUserMenuClick = ({ key }) => {
    if (key === "logout") {
      logout();
      navigate("/login");
    }
  };

  if (!user) return null;

  return (
    <Layout style={{ minHeight: "100vh", position: "relative" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={260}
        breakpoint="md"
        collapsedWidth={window.innerWidth < 600 ? 0 : 64}
        style={{
          background:
            "linear-gradient(180deg, hsla(220, 24%, 60%, 1.00) 0%, hsla(216, 4%, 72%, 1.00) 100%)",
          boxShadow: "2px 0 8px rgba(0,0,0,0.15)",
          position: window.innerWidth < 900 ? "fixed" : "relative",
          left: 0,
          top: 0,
          height: "auto",
          zIndex: 2000,

          transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
          display: window.innerWidth < 600 && collapsed ? "none" : "block",
        }}
        onClick={() => {
          if (window.innerWidth < 600) setCollapsed(true);
        }}
      >
        <div
          style={{
            padding: collapsed ? "16px 8px" : "24px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden", // Ensures the image doesn't bleed past the border radius
            }}
          >
            <img
              src="/favicon.png"
              alt="Icon"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
          {!collapsed && (
            <div>
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: 600,
                  display: "block",
                }}
              >
                Advantage Vidarbha
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>
                Enterprise Platform
              </Text>
            </div>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeKey]}
          items={getMenuItems(user.role)}
          onClick={({ key }) => {
            onMenuSelect(key);
            // Only close sidebar if overlay or toggle is clicked, not on menu select
          }}
          style={{
            marginTop: 8,
            padding: "0 8px",
            background: "transparent",
          }}
        />
      </Sider>

      {/* Sidebar overlay for mobile */}
      {window.innerWidth < 900 && !collapsed && (
        <div
          className="sidebar-overlay"
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.25)",
            zIndex: 1999,
          }}
        />
      )}
      <Layout
        style={{
          marginLeft: window.innerWidth < 600 && !collapsed ? 260 : 0,
          transition: "margin-left 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <Header
          style={{
            padding: "0 24px",
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            position: "sticky",
            top: 0,
            zIndex: 100,
            left: window.innerWidth < 900 && !collapsed ? 260 : 0,
            transition: "left 0.3s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          <Space size="large">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: 16, width: 40, height: 40, zIndex: 2100 }}
            />
            {/* Overlay for mobile sidebar */}
            {window.innerWidth < 900 && !collapsed && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  background: "rgba(0,0,0,0.25)",
                  zIndex: 1999,
                }}
                onClick={() => setCollapsed(true)}
              />
            )}

            {user.role !== "super_admin" && (
              <Select
                value={selectedEvent?.id}
                style={{ width: 280 }}
                onChange={(value) => {
                  const event = mockEvents.find((e) => e.id === value);
                  setSelectedEvent(event || null);
                }}
                placeholder="Select Event"
                options={mockEvents.map((event) => ({
                  value: event.id,
                  label: (
                    <Space>
                      <span>{event.name}</span>
                      <Badge
                        status={
                          event.status === "live"
                            ? "success"
                            : event.status === "draft"
                            ? "warning"
                            : "default"
                        }
                        text={event.status.toUpperCase()}
                        style={{ marginLeft: 8 }}
                      />
                    </Space>
                  ),
                }))}
              />
            )}
          </Space>

          <Space size="middle">
            {/* Notification Bell and Panel */}
            <NotificationBell onClick={() => setNotificationOpen((v) => !v)} />
            <NotificationPanel
              open={notificationOpen}
              onClose={() => setNotificationOpen(false)}
            />

            <div
              style={{
                // background: "hsl(24 95% 53% / 0.1)",
                padding: "2px 4px",
                borderRadius: 16,
               
                // border: "1px solid hsl(24 55% 3% / 0.2)",
              }}
            >
              <Text
                style={{
                  color: "hsl(24 95% 40%)",
                  fontSize: 12,
                  fontWeight: 400,
                }}
              >
                {getRoleLabel(user.role)}
              </Text>
            </div>

            <Dropdown
              menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <Space style={{ cursor: "pointer" }}>
                <Avatar
                  style={{
                    background:
                      "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
                  }}
                  icon={<UserOutlined />}
                />
                <div style={{ lineHeight: 1.3 }}>
                  <Text style={{ display: "block", fontWeight: 500 }}>
                    {user.name}
                  </Text>
                  <Text
                    style={{ display: "block", fontSize: 11, color: "#888" }}
                  >
                    {user.organization}
                  </Text>
                </div>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            margin: 24,
            minHeight: 280,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
