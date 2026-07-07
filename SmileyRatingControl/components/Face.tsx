import * as React from 'react';

export type FaceType = "verySad" | "sad" | "neutral" | "happy" | "veryHappy";

export interface IFaceProps{
    
  type: FaceType;
  selected?: boolean;
  onClick?: () => void;

}

const colorMap: Record<FaceType, { stroke: string; fill: string }> = {
  verySad:   { stroke: "#C50F1F", fill: "#FCECEA" },
  sad:       { stroke: "#D26B6B", fill: "#FDE8E8" },
  neutral:   { stroke: "#F7A700", fill: "#FFF4CC" },
  happy:     { stroke: "#6BB700", fill: "#E5F5D7" },
  veryHappy: { stroke: "#107C10", fill: "#C8F0C6" },
};

const Face = (props: IFaceProps) => {
  const selected = props.selected ?? false;
  const { stroke, fill } = colorMap[props.type];
  const strokeColor = selected ? stroke : "#8A8886";
  const fillColor = selected ? fill : "transparent";

  
  const mouths = {
    verySad: "M28 42 Q40 28 52 42",
    sad: "M28 40 Q40 32 52 40",
    neutral: "M30 40 L50 40",
    happy: "M28 36 Q40 48 52 36",
    veryHappy: "M24 34 Q40 54 56 34",
  };


  return (

    <svg
      width="36"
      height="36"
      viewBox="0 0 80 80"
      onClick={props.onClick}
      style={{
        cursor: "pointer",
      }}
    >
      <circle
        cx="40"
        cy="40"
        r="28"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="3"
      />

      {/* Eyes */}
      <circle cx="30" cy="32" r="2.5" fill={strokeColor} />
      <circle cx="50" cy="32" r="2.5" fill={strokeColor} />

      {/* Mouth */}
      <path
        d={mouths[props.type]}
        fill="none"
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default Face

