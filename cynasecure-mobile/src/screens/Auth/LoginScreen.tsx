// src/screens/Auth/LoginScreen.tsx - Connexion / Inscription combinés

import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Shield, Mail, Lock, User, Eye, EyeOff } from 'lucide-react-native';
import { Button, Input, ErrorMessage, SegmentedControl } from '../../components/ui';
import { colors } from '../../lib/colors';
import { useAuth } from '../../context/AuthContext';

export function LoginScreen() {
  const { login, register, isLoading } = useAuth();
  const [tabIndex, setTabIndex] = useState(0); // 0 = Connexion, 1 = Inscription

  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Register fields
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');

  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    const result = await login(email, password);
    if (!result.success) setError(result.error || 'Erreur de connexion');
  };

  const handleRegister = async () => {
    setError('');
    const result = await register(registerName, registerEmail, registerPassword);
    if (!result.success) setError(result.error || "Erreur d'inscription");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: colors.primary + '15',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <Shield size={32} color={colors.primary} />
          </View>
          <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 6 }}>
            Bienvenue sur CynaSecure
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: 14 }}>
            Connectez-vous ou créez votre compte
          </Text>
        </View>

        <View
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: 14,
            padding: 20,
          }}
        >
          {/* Tabs */}
          <View style={{ marginBottom: 20 }}>
            <SegmentedControl
              options={['Connexion', 'Inscription']}
              selected={tabIndex}
              onChange={(idx) => {
                setTabIndex(idx);
                setError('');
              }}
            />
          </View>

          <ErrorMessage message={error} />

          {tabIndex === 0 ? (
            /* LOGIN FORM */
            <View style={{ gap: 12 }}>
              <View>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>Email</Text>
                <Input
                  placeholder="vous@exemple.com"
                  value={email}
                  onChangeText={setEmail}
                  type="email"
                  icon={<Mail size={16} color={colors.textMuted} />}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                  Mot de passe
                </Text>
                <View style={{ position: 'relative' }}>
                  <Input
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    type={showPassword ? 'text' : 'password'}
                    icon={<Lock size={16} color={colors.textMuted} />}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: 12, top: 14 }}
                  >
                    {showPassword ? <EyeOff size={18} color={colors.textMuted} /> : <Eye size={18} color={colors.textMuted} />}
                  </TouchableOpacity>
                </View>
              </View>

              <Button onPress={handleLogin} loading={isLoading} size="lg" fullWidth style={{ marginTop: 8 }}>
                Se connecter
              </Button>
            </View>
          ) : (
            /* REGISTER FORM */
            <View style={{ gap: 12 }}>
              <View>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                  Nom d'affichage
                </Text>
                <Input
                  placeholder="Jean Dupont"
                  value={registerName}
                  onChangeText={setRegisterName}
                  icon={<User size={16} color={colors.textMuted} />}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>Email</Text>
                <Input
                  placeholder="vous@exemple.com"
                  value={registerEmail}
                  onChangeText={setRegisterEmail}
                  type="email"
                  icon={<Mail size={16} color={colors.textMuted} />}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                  Mot de passe
                </Text>
                <View style={{ position: 'relative' }}>
                  <Input
                    placeholder="Min. 6 caractères"
                    value={registerPassword}
                    onChangeText={setRegisterPassword}
                    type={showPassword ? 'text' : 'password'}
                    icon={<Lock size={16} color={colors.textMuted} />}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: 12, top: 14 }}
                  >
                    {showPassword ? <EyeOff size={18} color={colors.textMuted} /> : <Eye size={18} color={colors.textMuted} />}
                  </TouchableOpacity>
                </View>
              </View>

              <Button onPress={handleRegister} loading={isLoading} size="lg" fullWidth style={{ marginTop: 8 }}>
                Créer mon compte
              </Button>
            </View>
          )}
        </View>

        <Text style={{ color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 24 }}>
          © 2026 CynaSecure. Tous droits réservés.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
