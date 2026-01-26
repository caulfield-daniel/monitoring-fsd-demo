import { ConfigProvider } from "antd";

export const CustomConfigProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ConfigProvider
      // Разрешает только один tooltip на страницу для более комфортного UX
      tooltip={{
        unique: true,
      }}
      theme={{
        cssVar: {
          prefix: 'ant',
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
