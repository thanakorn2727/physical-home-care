import { MenuOutlined, BellOutlined } from "@ant-design/icons";
import { Layout, theme, Button, Avatar } from "antd";
// import "./AuthLayout.css";
// import { useOutlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

import Navigation from "../components/Navigation";
import { selectNavigation } from "../store/navigationSlice";
import logoWeb from "../assets/images/logoWeb.png";

const { Header, Content, Sider } = Layout;
import { useState } from "react";

function AuthLayout() {
  //   const outlet = useOutlet();
  const [collapsed, setCollapsed] = useState(false);
  console.log("collapsed ::", collapsed);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  console.log("Outlet ::", Outlet);
  const navigation = useSelector(selectNavigation);
  console.log("navigation ::", navigation);
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <div className="h-auto overflow-auto">
        <Sider
          collapsed={collapsed}
          onCollapse={(value) => setCollapsed(value)}
          width={230}
          style={{ backgroundColor: "#fff", padding: "10px 0", height: "100%" }}
        >
          <div
            className={
              !collapsed
                ? "flex items-center justify-between px-2"
                : "flex items-center justify-center px-2"
            }
          >
            {!collapsed ? (
              <img width="160" src={logoWeb} alt="Logo" className="pt-2 pb-5" />
            ) : null}

            <Button
              type="text"
              onClick={() => {
                setCollapsed(!collapsed);
              }}
              className="flex items-center"
            >
              <MenuOutlined className="text-primary-blue text-xl" />
            </Button>
          </div>

          <Navigation navigation={navigation} />
        </Sider>
      </div>

      <Layout>
        {/* <Header style={{ padding: 0, background: "#173154" }}>
          <div className=" flex justify-end h-full items-center px-5">
            {" "}
            <Button type="text" className="flex items-center ">
              <BellOutlined className="text-white text-lg" />
            </Button>
            <div className=" flex h-full items-center">
              <div className="flex flex-col items-end">
                <p className="font-IBM text-sm text-white font-medium">
                  {" "}
                  ธิสุดา มาลาบุญ
                </p>
                <p className="font-IBM text-xs text-white font-light">
                  {" "}
                  Super Admin
                </p>
              </div>
              <Button type="text" className="flex items-center">
                <Avatar
                  style={{
                    backgroundColor: "#FA9E39",
                    verticalAlign: "middle",
                  }}
                  size="large"
                >
                  U
                </Avatar>
              </Button>
            </div>
          </div>
        </Header> */}

        <Header style={{ padding: 0, background: "#1E0F3D", height: 65 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              height: "100%",
              gap: "5px", // ช่องว่างระหว่าง Bell กับ user info
              padding: "0 24px",
              lineHeight: "10px"
    
            }}
          >
            {" "}
            {/* <Button  style={{color: "white"}} type="text" className="flex items-center " >
              <BellOutlined className="text-white text-lg" />
            </Button> */}
            <div style={{color: "white"}}>
              <p className="font-IBM text-sm text-red-500 font-medium">
                {" "}
                Test System
              </p>
              <p className="font-IBM text-xs text-white font-light">
                {" "}
                Super Admin
              </p>
            </div>
            <Button type="text" className="flex items-center">
              <Avatar
                style={{
                  backgroundColor: "#1BDECC",
                  verticalAlign: "middle",
                }}
                size="large"
              >
                IMG
              </Avatar>
            </Button>
          </div>
        </Header>

        <Content
          style={{ margin: "20px 20px " }}
          className=" bg-white rounded-t-xl"
        >
          <div>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default AuthLayout;
