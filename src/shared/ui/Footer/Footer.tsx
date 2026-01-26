import { Layout } from "antd";
import type { ReactNode } from "react";

interface FooterProps extends React.ComponentProps<typeof Layout.Footer> {
  children?: ReactNode;
}

export const Footer = ({ children, ...footerProps }: FooterProps) => {
  return <Layout.Footer {...footerProps}>{children}</Layout.Footer>;
};