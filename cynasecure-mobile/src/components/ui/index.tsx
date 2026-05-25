// src/components/ui/index.tsx - Composants UI CYNA

import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { colors } from '../../lib/colors';

// ============================================
// BUTTON
// ============================================
interface ButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  disabled?: boolean;
  loading?: boolean;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  style?: any;
}

export function Button({
  onPress,
  children,
  variant = 'primary',
  disabled = false,
  loading = false,
  size = 'md',
  fullWidth = false,
  style,
}: ButtonProps) {
  const getBgColor = () => {
    if (disabled) return colors.borderLight;
    switch (variant) {
      case 'primary': return colors.primary;
      case 'destructive': return colors.destructive;
      case 'outline': return 'transparent';
      case 'ghost': return 'transparent';
      case 'secondary': return colors.surface;
      default: return colors.primary;
    }
  };

  const getTextColor = () => {
    if (variant === 'primary') return '#0A0E1A';
    if (variant === 'outline') return colors.primary;
    if (variant === 'ghost') return colors.text;
    return colors.text;
  };

  const getBorderColor = () => {
    if (variant === 'outline') return colors.primary;
    if (variant === 'secondary') return colors.border;
    return 'transparent';
  };

  const padding = size === 'sm' ? 8 : size === 'lg' ? 14 : 12;
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 14;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        {
          backgroundColor: getBgColor(),
          borderRadius: 10,
          paddingVertical: padding,
          paddingHorizontal: padding * 1.5,
          opacity: disabled ? 0.5 : 1,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 8,
          borderWidth: variant === 'outline' || variant === 'secondary' ? 1 : 0,
          borderColor: getBorderColor(),
          width: fullWidth ? '100%' : 'auto',
        },
        style,
      ]}
    >
      {loading && <ActivityIndicator color={getTextColor()} size="small" />}
      <Text style={{ color: getTextColor(), fontSize, fontWeight: '600' }}>{children}</Text>
    </TouchableOpacity>
  );
}

// ============================================
// CARD
// ============================================
interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
  bordered?: boolean;
}

export function Card({ children, onPress, style, bordered = true }: CardProps) {
  const Component: any = onPress ? TouchableOpacity : View;
  return (
    <Component
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        {
          backgroundColor: colors.surface,
          borderRadius: 12,
          padding: 16,
          borderColor: bordered ? colors.border : 'transparent',
          borderWidth: bordered ? 1 : 0,
        },
        style,
      ]}
    >
      {children}
    </Component>
  );
}

// ============================================
// INPUT
// ============================================
interface InputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  type?: 'email' | 'password' | 'text' | 'phone';
  disabled?: boolean;
  style?: any;
  icon?: React.ReactNode;
}

export function Input({ placeholder, value, onChangeText, type = 'text', disabled = false, style, icon }: InputProps) {
  const secureTextEntry = type === 'password';
  const keyboardType: any = type === 'email' ? 'email-address' : type === 'phone' ? 'phone-pad' : 'default';

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.background,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 12,
        },
        style,
      ]}
    >
      {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={type === 'email' ? 'none' : 'sentences'}
        editable={!disabled}
        style={{
          flex: 1,
          color: colors.text,
          fontSize: 15,
          paddingVertical: 12,
        }}
      />
    </View>
  );
}

// ============================================
// LOADER
// ============================================
export function Loader({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

// ============================================
// ERROR & SUCCESS MESSAGES
// ============================================
export function ErrorMessage({ message }: { message: string }) {
  if (!message) return null;
  return (
    <View
      style={{
        backgroundColor: colors.destructive + '20',
        borderColor: colors.destructive,
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <Text style={{ color: colors.destructive, fontSize: 13 }}>{message}</Text>
    </View>
  );
}

export function SuccessMessage({ message }: { message: string }) {
  if (!message) return null;
  return (
    <View
      style={{
        backgroundColor: colors.success + '20',
        borderColor: colors.success,
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <Text style={{ color: colors.success, fontSize: 13 }}>{message}</Text>
    </View>
  );
}

// ============================================
// BADGE
// ============================================
export function Badge({ text, variant = 'primary' }: { text: string; variant?: 'primary' | 'success' | 'warning' }) {
  const color = variant === 'success' ? colors.success : variant === 'warning' ? colors.warning : colors.primary;
  return (
    <View
      style={{
        backgroundColor: color,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 3,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: '#0A0E1A', fontSize: 11, fontWeight: '700' }}>{text}</Text>
    </View>
  );
}

// ============================================
// SEGMENTED CONTROL (pour Mensuel/Annuel, Connexion/Inscription)
// ============================================
interface SegmentedControlProps {
  options: string[];
  selected: number;
  onChange: (index: number) => void;
}

export function SegmentedControl({ options, selected, onChange }: SegmentedControlProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: 10,
        padding: 4,
        borderColor: colors.border,
        borderWidth: 1,
      }}
    >
      {options.map((option, index) => (
        <TouchableOpacity
          key={option}
          onPress={() => onChange(index)}
          activeOpacity={0.8}
          style={{
            flex: 1,
            paddingVertical: 10,
            borderRadius: 8,
            backgroundColor: selected === index ? colors.primary : 'transparent',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: selected === index ? '#0A0E1A' : colors.textMuted,
              fontSize: 14,
              fontWeight: '600',
            }}
          >
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
