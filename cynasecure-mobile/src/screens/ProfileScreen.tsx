// src/screens/ProfileScreen.tsx - Mon espace / Profil

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { User, Mail, Phone, Building2, LogOut, Save } from 'lucide-react-native';
import { Button, Card, Input, SuccessMessage } from '../components/ui';
import { colors } from '../lib/colors';
import { useAuth } from '../context/AuthContext';

export function ProfileScreen({ navigation }: any) {
  const { user, logout, updateProfile, isLoading } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [company, setCompany] = useState(user?.company || '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone || '');
      setCompany(user.company || '');
    }
  }, [user]);

  if (!user) return null;

  const handleSave = async () => {
    await updateProfile({ name, phone, company });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
    >
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Text style={{ color: colors.text, fontSize: 28, fontWeight: '800' }}>Mon espace</Text>
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 12,
            paddingVertical: 8,
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: 8,
          }}
        >
          <LogOut size={16} color={colors.text} />
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>Déconnexion</Text>
        </TouchableOpacity>
      </View>

      <SuccessMessage message={saved ? 'Profil mis à jour avec succès !' : ''} />

      {/* Profile Card */}
      <Card style={{ padding: 20 }}>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 4 }}>Profil</Text>
        <Text style={{ color: colors.textMuted, fontSize: 13, marginBottom: 20 }}>
          Gérez vos informations personnelles
        </Text>

        {/* Avatar + Info */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#0A0E1A', fontSize: 22, fontWeight: '800' }}>
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{user.name}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 13 }}>{user.email}</Text>
          </View>
        </View>

        {/* Form */}
        <View style={{ gap: 14 }}>
          <View>
            <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
              Nom d'affichage
            </Text>
            <Input
              placeholder="Votre nom"
              value={name}
              onChangeText={setName}
              icon={<User size={16} color={colors.textMuted} />}
            />
          </View>

          <View>
            <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>Email</Text>
            <Input
              placeholder={user.email}
              value={user.email}
              onChangeText={() => {}}
              disabled
              icon={<Mail size={16} color={colors.textMuted} />}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                Téléphone
              </Text>
              <Input
                placeholder="+33 6 00 00 00 00"
                value={phone}
                onChangeText={setPhone}
                type="phone"
                icon={<Phone size={16} color={colors.textMuted} />}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                Entreprise
              </Text>
              <Input
                placeholder="Société"
                value={company}
                onChangeText={setCompany}
                icon={<Building2 size={16} color={colors.textMuted} />}
              />
            </View>
          </View>

          <Button onPress={handleSave} loading={isLoading} style={{ marginTop: 8, alignSelf: 'flex-start' }}>
            Sauvegarder
          </Button>
        </View>
      </Card>
    </ScrollView>
  );
}
