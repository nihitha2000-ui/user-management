// src/layouts/AppLayout.jsx
import React, { useState, useEffect } from "react";
import {
  Layout,
  Menu,
  Avatar,
  Dropdown,
  Typography,
  Grid,
  Switch,
} from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  TeamOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BulbOutlined,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate, Outlet } from "react-router-dom";
import "../styles/layout.css";

const { Header, Sider, Content } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

export default function AppLayout({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // Apply theme on load + change
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const menuItems = [
    {
      key: "users",
      icon: <TeamOutlined />,
      label: "Users",
      onClick: () => navigate("/users"),
    },
  ];

  const profileMenu = {
    items: [
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Logout",
        onClick: handleLogout,
      },
    ],
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        theme={darkMode ? "dark" : "light"}
        collapsible
        collapsed={collapsed}
        onCollapse={(val) => setCollapsed(val)}
        breakpoint="lg"
        collapsedWidth={screens.xs ? 0 : 80}
      >
        <div className="app-logo">{collapsed ? "UA" : "Admin Panel"}</div>
        <Menu theme={darkMode ? "dark" : "light"} mode="inline" items={menuItems} />
      </Sider>

      <Layout>
        {/* Header */}
        <Header className="app-header">
          <Title level={4} className="app-title">
            {collapsed ? "" : "User Management Panel"}
          </Title>

          <div className="app-header-actions">
            <Switch
              checked={darkMode}
              onChange={setDarkMode}
              checkedChildren={<BulbOutlined />}
              unCheckedChildren={<BulbOutlined />}
            />
            {collapsed ? (
              <MenuUnfoldOutlined
                onClick={() => setCollapsed(false)}
                className="collapse-icon"
              />
            ) : (
              <MenuFoldOutlined
                onClick={() => setCollapsed(true)}
                className="collapse-icon"
              />
            )}
            <Dropdown menu={profileMenu} placement="bottomRight" trigger={["click"]}>
              <Avatar
                style={{ cursor: "pointer", backgroundColor: "#1890ff" }}
                icon={<UserOutlined />}
              />
            </Dropdown>
          </div>
        </Header>

        {/* Content */}
        <Content className="app-content">{children || <Outlet />}</Content>
      </Layout>
    </Layout>
  );
}
