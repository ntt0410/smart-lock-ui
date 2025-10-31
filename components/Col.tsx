import { View, ViewStyle, StyleProp } from "react-native";
import React from "react";

interface ColProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
}

export const Col = ({ children, style, align = "start" }: ColProps) => {

  const alignItemsMap: Record<string, ViewStyle['alignItems']> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
    baseline: 'baseline',
  };

  return (
    <View
      style={[
        { flexDirection: 'column', alignItems: alignItemsMap[align] },
        style, // style từ prop sẽ override
      ]}
    >
      {children}
    </View>
  );
};
