import React from 'react';
import { View, ViewProps } from 'react-native';

interface SpacerProps extends ViewProps {
  width?: number;
  height?: number;
}

export const Spacer: React.FC<SpacerProps> = ({ width = 0, height = 0, style, ...props }) => {
  return <View style={[{ width, height }, style]} {...props} />;
};