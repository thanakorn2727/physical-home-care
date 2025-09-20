import { PieChartOutlined, FileDoneOutlined, TeamOutlined} from "@ant-design/icons";

const navigationConfig = [
    // {
    //      key: "dashboard",
    //     title: "Dashboard",
    //     // translate: "DASHBOARD",
    //     icon: <FileDoneOutlined />,
    //     auth: true,
    // },
    {
        key: "customer-menagement",
        title: "Customer Menagement",
        // translate: "DASHBOARD_1",
        url: "/customer-menagement",
        icon: <TeamOutlined />,
        auth: true,
        permission: "DASHBOARD_1",
        action: "VIEW",

    },
    {
        key: "home",
        title: "Home 01",
        // translate: "DASHBOARD_1",
        url: "/home",
        icon: <FileDoneOutlined />,
        auth: true,
        permission: "DASHBOARD_2",
        action: "VIEW",

    },
    {
        key: "about",
        title: "About 02",
        // translate: "DASHBOARD_1",
        url: "/about",
        icon: <PieChartOutlined />,
        auth: true,
        permission: "DASHBOARD_3",
        action: "VIEW",

    },
    
    
];
console.log("navigationConfig 1 :::", navigationConfig)
export default navigationConfig;