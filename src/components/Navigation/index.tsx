import { Menu } from "antd";
import { memo, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation({ navigation }: any) {
  console.log("navigation :::", navigation);
  const location = useLocation();
  const [current, setCurrent] = useState(location.pathname);

  function handleClick(e: any) {
    setCurrent(e.key);
  }

  const navItems = (item: any) => {
    console.log("<<< item", item);
    if (item.children) {
      console.log("item.children ::", item.children);
      return (
        <Menu.SubMenu key={item.key} icon={item.icon} title={item.title}>
          {item.children.map((subItem: any) =>
            subItem.children ? (
              navItems(subItem)
            ) : (
              <Menu.Item key={subItem.key}>
                <Link to={subItem.url}>{subItem.title}</Link>
              </Menu.Item>
            )
          )}
        </Menu.SubMenu>
      );
    } else {
      return (
        <Menu.Item key={item.key} icon={item.icon}>
          <Link to={item.url}>{item.title}</Link>
        </Menu.Item>
      );
    }
  };

  const menuItems = useMemo(() => {
    return navigation.map((_item: any) => {
      if (_item.children?.length > 0) {
        return navItems(_item);
      } else {
        return (
          <Menu.Item key={_item.key} icon={_item.icon}>
            <Link to={_item.url}>{_item.title}</Link>
          </Menu.Item>
        );
      }
    });
  }, [navigation]);

  return (
    <Menu onClick={handleClick} mode="inline" selectedKeys={[current]}>
      {menuItems}
    </Menu>
  );
}

export default memo(Navigation);
