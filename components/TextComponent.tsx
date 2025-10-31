import { styles } from "@/styles/globalStyles";
import React from "react";
import { Text, TextStyle } from "react-native";

interface TextComponentProps {
  text?: string;
  children?: React.ReactNode;
  size?: number;
  weight?: "normal" | "500" | "600" | "bold";
  color?: string;
  center?: boolean;
  style?: TextStyle | TextStyle[];
  numberOfLines?: number;
}

export const TextComponent = ({
  text,
  children,
  size = 16,
  weight = "normal",
  color = "#222",
  center = false,
  style,
  numberOfLines,
}: TextComponentProps) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        { fontSize: size, fontWeight: weight, color, textAlign: center ? "center" : "left" },
        style,
      ]}
    >
      {text || children}
    </Text>
  );
};

