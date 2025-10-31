import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  Animated,
  TextInputProps,
  TouchableOpacity,
  TextStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "@/styles/globalStyles";
import { TextComponent } from "./TextComponent";

interface AnimatedInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  isPassword?: boolean;
  style?: TextStyle | TextStyle[];
  error?: string;
}


export const InputComponent: React.FC<AnimatedInputProps> = ({
  label,
  value,
  onChangeText,
  isPassword = false,
  style,
  error,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(animatedLabel, {
      toValue: isFocused || value ? 1 : 0,
      useNativeDriver: false,
      stiffness: 150,
      damping: 15,
    }).start();
  }, [isFocused, value, animatedLabel]);

  const labelStyle = {
    position: "absolute" as const,
    left: 12,
    color: animatedLabel.interpolate({
      inputRange: [0, 1],
      outputRange: ["#999", "#999"],
    }),
    top: animatedLabel.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 1],
    }),
    fontSize: animatedLabel.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    backgroundColor: "white",
  };

  return (
    <View style={styles.wrapper}>
    <Animated.Text style={labelStyle} onPress={() => inputRef.current?.focus()}>
      {label}
    </Animated.Text>

    <TextInput
      value={value}
      onChangeText={onChangeText}
      style={[
        styles.input,
        style,
        error ? { borderColor: "red" } : {},
      ]}
      secureTextEntry={isPassword && !showPassword}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      placeholder=""
      placeholderTextColor="#999"
      {...props}
    />

    {error ? <TextComponent color="red" style={{ marginTop: 4 }}>{error}</TextComponent> : null}

    {isPassword && (
      <TouchableOpacity
        style={styles.eyeIcon}
        onPress={() => setShowPassword(!showPassword)}
      >
        <Ionicons name={showPassword ? "eye" : "eye-off"} size={24} color="#666" />
      </TouchableOpacity>
    )}
  </View>
  );
};