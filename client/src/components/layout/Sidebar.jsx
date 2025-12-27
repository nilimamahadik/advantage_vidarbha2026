import React from 'react';
import { Menu } from 'antd';
import { UserOutlined, ShopOutlined, DollarOutlined, TrophyOutlined } from '@ant-design/icons';

const Sidebar = () => {
    return (
        <aside className="sidebar-fixed">
            <div className="sidebar-logo">
                <img src="/logo192.png" alt="Logo" style={{ width: 40, marginBottom: 8 }} />
                <span style={{ fontWeight: 700, fontSize: 18 }}>Admin Panel</span>
            </div>
            <Menu
                mode="inline"
                defaultSelectedKeys={["dashboard"]}
                style={{ borderRight: 0 }}
                items={[
                    {
                        key: "dashboard",
                        icon: <UserOutlined />,
                        label: "Dashboard",
                    },
                    {
                        key: "exhibitors",
                        icon: <ShopOutlined />,
                        label: "Exhibitors",
                    },
                    {
                        key: "sponsors",
                        icon: <DollarOutlined />,
                        label: "Sponsors",
                    },
                    {
                        key: "awards",
                        icon: <TrophyOutlined />,
                        label: "Awards",
                    },
                ]}
            />
        </aside>
    );
};

export default Sidebar;
