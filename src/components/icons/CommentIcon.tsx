import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface CommentIconProps {
  size?: number;
  color?: string;
}

export const CommentIcon = React.memo(function CommentIcon({
  size = 20,
  color = '#5E5E66',
}: CommentIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
});
