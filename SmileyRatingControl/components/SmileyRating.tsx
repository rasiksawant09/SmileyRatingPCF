import * as React from 'react';
import { useState } from 'react';
import SmileyIcon from './SmileyIcon';
import Face, { FaceType } from './Face';

export interface ISmileyRatingProps {
  ratingValue?: number;
  ratingStyle?: number;
  lowerBound?: number;
  upperBound?: number;
  isReadOnly?: boolean;
  onChange?: (newValue: number) => void;
  emojiValues?: string;
}

const emojisColl = [
  { id: 1, emoji: '😡' },
  { id: 2, emoji: '😞' },
  { id: 3, emoji: '😐' },
  { id: 4, emoji: '🙂' },
  { id: 5, emoji: '😄' }
];


const svgEmojioptions: { value: number; type: FaceType }[] = [
  { value: 1, type: "verySad" },
  { value: 2, type: "sad" },
  { value: 3, type: "neutral" },
  { value: 4, type: "happy" },
  { value: 5, type: "veryHappy" },
];


export const SmileyRating: React.FC<ISmileyRatingProps> = (props) => {

  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const ratingStyle = props.ratingStyle ?? 1; // Default to emoji style if not provided

  if (ratingStyle === 3) {
    return (
      <>
        {svgEmojioptions.map((item) => (
          <Face 
            key={item.value}
            type={item.type}
            selected={props.ratingValue === item.value}
            onClick={props.isReadOnly ? undefined : () => props.onChange?.(item.value)}          
          />
        ))

        }
      </>
    )
  }

  return (
    <>
      {emojisColl.map((item) => (
        <SmileyIcon
          key={item.id}
          emoji={item.emoji}
          isSelected={props.ratingValue === item.id}
          isHovered={hoveredValue === item.id}
          isReadOnly={props.isReadOnly}
          onClick={props.isReadOnly ? undefined : () => props.onChange?.(item.id)}
          onMouseEnter={props.isReadOnly ? undefined : () => setHoveredValue(item.id)}
          onMouseLeave={props.isReadOnly ? undefined : () => setHoveredValue(null)}
        />
      ))}
    </>
  );
};