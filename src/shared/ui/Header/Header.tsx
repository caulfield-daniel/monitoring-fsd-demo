import { Flex, Layout } from "antd";
import type { ReactNode } from "react";
import styles from "./Header.module.scss";

interface HeaderProps extends React.ComponentProps<typeof Layout.Header> {
  _children?: ReactNode;
}

export const Header = ({ _children, ...headerProps }: HeaderProps) => {
  return (
    <Layout.Header className={styles.header} {...headerProps}>
      <Flex align="center">
        <span className={styles.headerTitle}>MONITORING-FSD</span>
      </Flex>
    </Layout.Header>
  );
};
