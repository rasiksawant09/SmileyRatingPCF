import * as React from 'react';

export interface ISmileyIconProps {
    emoji: string;
    isSelected?: boolean;
    isHovered?: boolean;
    onClick?: () => void;
    isReadOnly?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}

const SmileyIcon: React.FC<ISmileyIconProps> = (props: ISmileyIconProps) => {
    const className = props.isSelected ? "icon-Selected" : props.isHovered ? "icon-HoverDisplay" : "icon-NormalDisplay";
    const clickableClass = !props.isReadOnly ? "icon-clickable" : "";
    const events = props.isReadOnly ? {} : { onClick: props.onClick, onMouseEnter: props.onMouseEnter, onMouseLeave: props.onMouseLeave };
  return (
    <span className = {`${className} ${clickableClass}`} {...events}>
      {props.emoji}
    </span>
  )
}

export default SmileyIcon
