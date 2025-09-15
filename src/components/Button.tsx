import React from "react";
import { Pressable, Text, ActivityIndicator } from "react-native";
import { cn } from "../utils/cn";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  className,
}: ButtonProps) {
  const baseClasses = "rounded-xl flex-row items-center justify-center";
  
  const variantClasses = {
    primary: "bg-blue-500 active:bg-blue-600",
    secondary: "bg-gray-500 active:bg-gray-600",
    outline: "border-2 border-blue-500 bg-transparent active:bg-blue-50",
    danger: "bg-red-500 active:bg-red-600",
  };

  const sizeClasses = {
    sm: "px-3 py-2",
    md: "px-4 py-3",
    lg: "px-6 py-4",
  };

  const textVariantClasses = {
    primary: "text-white font-semibold",
    secondary: "text-white font-semibold",
    outline: "text-blue-500 font-semibold",
    danger: "text-white font-semibold",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const disabledClasses = disabled || loading ? "opacity-50" : "";

  return (
    <Pressable
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabledClasses,
        className
      )}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === "outline" ? "#3b82f6" : "white"}
          style={{ marginRight: 8 }}
        />
      )}
      <Text
        className={cn(
          textVariantClasses[variant],
          textSizeClasses[size]
        )}
      >
        {title}
      </Text>
    </Pressable>
  );
}