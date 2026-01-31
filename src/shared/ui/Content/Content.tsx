import { Layout } from "antd";
import type { ReactNode } from "react";

interface ContentProps extends React.ComponentProps<typeof Layout.Content> {
  children?: ReactNode;
}

export const Content = ({ children, ...contentProps }: ContentProps) => {
  return <Layout.Content {...contentProps}>{children}</Layout.Content>;
};
