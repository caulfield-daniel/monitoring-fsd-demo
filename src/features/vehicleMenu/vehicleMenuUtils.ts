import { theme } from "antd";

export const getColorBySpeed = (speed: number) => {
  const { token } = theme.useToken();
  if (speed < 70) {
    return token.colorSuccess;
  } else if (speed < 95) {
    return token.colorWarning;
  } else {
    return token.colorError;
  }
};

export const getColorBySignalStrength = (signalStrength: number) => {
  const { token } = theme.useToken();
  if (signalStrength > 75) {
    return token.colorSuccess;
  } else if (signalStrength > 50) {
    return token.colorWarning;
  } else {
    return token.colorError;
  }
};
