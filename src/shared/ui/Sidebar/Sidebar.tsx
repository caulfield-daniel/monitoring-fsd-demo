import { Layout, Flex, Tabs, type TabsProps } from "antd";
import type { ReactNode } from "react";
import styles from "./Sidebar.module.scss";

type AntdSiderProps = React.ComponentProps<typeof Layout.Sider>;

interface SidebarProps extends AntdSiderProps {
  children?: ReactNode;
}

export const Sidebar = ({ children, ...siderProps }: SidebarProps) => {
  const navTabs: TabsProps["items"] = [
    {
      label: "Мониторинг",
      key: "1",
    },
    {
      label: "Трекинг",
      key: "2",
      disabled: true,
    },
    {
      label: "Отчеты",
      key: "3",
      disabled: true,
    },
  ];
  return (
    <Layout.Sider className={styles.sidebar} width={420} {...siderProps}>
      <Flex className={styles.sidebarContent} justify="center" vertical>
        <Tabs defaultActiveKey="1" items={navTabs} size="small" tabPlacement="bottom" centered/>
        {children}
      </Flex>
    </Layout.Sider>
  );
};
