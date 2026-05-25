// src/components/DemoModal.tsx - Popup "Demander une démo"

import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { X, User, Mail, Building2, MessageSquare, Check } from 'lucide-react-native';
import { Button, Input, ErrorMessage } from './ui';
import { colors } from '../lib/colors';

interface DemoModalProps {
  visible: boolean;
  onClose: () => void;
}

export function DemoModal({ visible, onClose }: DemoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const reset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setError('');
    setSuccess(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    if (!name || !email || !company) {
      setError('Nom, email et entreprise sont requis');
      return;
    }

    if (!email.includes('@')) {
      setError('Email invalide');
      return;
    }

    setError('');
    setLoading(true);

    // Simulation envoi (2 secondes)
    await new Promise((r) => setTimeout(r, 1500));

    setLoading(false);
    setSuccess(true);

    // Auto-close après 3 secondes
    setTimeout(() => {
      handleClose();
    }, 3000);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' }}
      >
        <View
          style={{
            backgroundColor: colors.background,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            maxHeight: '90%',
            paddingBottom: 20,
          }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 20,
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
            }}
          >
            <View>
              <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800' }}>
                Demander une démo
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                Notre équipe vous contactera sous 24h
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: colors.surface,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <X size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {success ? (
              /* Écran de succès */
              <View style={{ alignItems: 'center', paddingVertical: 24 }}>
                <View
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: colors.success + '15',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <View
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 28,
                      backgroundColor: colors.success,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Check size={28} color="#fff" strokeWidth={3} />
                  </View>
                </View>
                <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginBottom: 8 }}>
                  Demande envoyée !
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: 13, textAlign: 'center', lineHeight: 19 }}>
                  Merci {name} ! Notre équipe commerciale vous contactera très prochainement à l'adresse {email}.
                </Text>
              </View>
            ) : (
              /* Formulaire */
              <View style={{ gap: 14 }}>
                <ErrorMessage message={error} />

                <View>
                  <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                    Nom complet *
                  </Text>
                  <Input
                    placeholder="Jean Dupont"
                    value={name}
                    onChangeText={setName}
                    icon={<User size={16} color={colors.textMuted} />}
                  />
                </View>

                <View>
                  <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                    Email professionnel *
                  </Text>
                  <Input
                    placeholder="jean.dupont@entreprise.com"
                    value={email}
                    onChangeText={setEmail}
                    type="email"
                    icon={<Mail size={16} color={colors.textMuted} />}
                  />
                </View>

                <View>
                  <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                    Entreprise *
                  </Text>
                  <Input
                    placeholder="Nom de votre entreprise"
                    value={company}
                    onChangeText={setCompany}
                    icon={<Building2 size={16} color={colors.textMuted} />}
                  />
                </View>

                <View>
                  <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 }}>
                    Message (optionnel)
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      backgroundColor: colors.background,
                      borderColor: colors.border,
                      borderWidth: 1,
                      borderRadius: 10,
                      paddingHorizontal: 12,
                      paddingTop: 12,
                    }}
                  >
                    <MessageSquare size={16} color={colors.textMuted} style={{ marginRight: 8, marginTop: 2 }} />
                    <View style={{ flex: 1 }}>
                      <Input
                        placeholder="Vos besoins, questions..."
                        value={message}
                        onChangeText={setMessage}
                        style={{ borderWidth: 0, padding: 0, backgroundColor: 'transparent' }}
                      />
                    </View>
                  </View>
                </View>

                <Button onPress={handleSubmit} loading={loading} size="lg" fullWidth style={{ marginTop: 8 }}>
                  {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
                </Button>

                <Text style={{ color: colors.textMuted, fontSize: 11, textAlign: 'center' }}>
                  En envoyant ce formulaire, vous acceptez d'être contacté par nos équipes.
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
