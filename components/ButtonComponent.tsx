import { styles } from "@/styles/globalStyles";
import React from "react";
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle } from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle | ViewStyle[];
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline";
}

export const ButtonComponent = ({
  title,
  onPress,
  style,
  disabled = false,
  loading = false,
  variant = "primary",
}: ButtonProps) => {
  const getVariantStyle = () => {
    switch (variant) {
      case "secondary":
        return {
          backgroundColor: "#e5e5e5",
          textColor: "#222",
          borderColor: "transparent",
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          textColor: "#007AFF",
          borderColor: "white",
        };
      default:
        return {
          backgroundColor: "#007AFF",
          textColor: "#fff",
          borderColor: "transparent",
        };
    }
  };

  const variantStyle = getVariantStyle();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.textColor} />
      ) : (
        <Text style={[styles.textbutton, { color: variantStyle.textColor }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
