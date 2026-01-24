import { Tag, Tooltip } from "antd";

type AntTagProps = React.ComponentProps<typeof Tag>;

interface TagWithTooltipProps extends Omit<AntTagProps, "children"> {
  tooltip: string;
  children?: React.ReactNode;
}

export const TagWithTooltip = ({ tooltip, children, ...tagProps }: TagWithTooltipProps) => {
  return (
    <Tooltip title={tooltip} mouseEnterDelay={0.01} >
      <Tag children={children} {...tagProps} />
    </Tooltip>
  );
};
