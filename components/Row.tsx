import { styles } from "@/styles/globalStyles";
import React from "react";
import { View, ViewStyle } from "react-native";

interface RowProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  justify?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly";
  align?: "flex-start" | "center" | "flex-end" | "stretch" | "baseline";
}

export const Row = ({ children, style, justify = "flex-start", align = "center" }: RowProps) => {
  return (
    <View style={[styles.row, { justifyContent: justify, alignItems: align }, style]}>
      {children}
    </View>
  );
};

