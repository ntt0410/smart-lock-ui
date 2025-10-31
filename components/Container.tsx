import { styles } from "@/styles/globalStyles";
import React from "react";
import { View, ViewStyle } from "react-native";

interface ContainerProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
}

export const Container = ({ children, style }: ContainerProps) => {
  return <View style={[styles.container, style]}>{children}</View>;
};
