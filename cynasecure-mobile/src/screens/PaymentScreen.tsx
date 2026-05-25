// src/screens/PaymentScreen.tsx - Page de paiement complète

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { ArrowLeft, CreditCard, Lock, Shield, Check } from 'lucide-react-native';
import { Button, Card, Input, ErrorMessage } from '../components/ui';
import { colors } from '../lib/colors';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

type PaymentMethod = 'card' | 'applepay' | 'googlepay';

export function PaymentScreen({ navigation }: any) {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState(user?.name || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Formattage du numéro de carte (4242 4242 4242 4242)
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
  };

  // Formattage de la date d'expiration (MM/AA)
  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 3) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    }
    return cleaned;
  };

  const handleCardNumberChange = (text: string) => {
    setCardNumber(formatCardNumber(text));
  };

  const handleExpiryChange = (text: string) => {
    setExpiry(formatExpiry(text));
  };

  const handleCvcChange = (text: string) => {
    setCvc(text.replace(/\D/g, '').slice(0, 3));
  };

  // Détecter type de carte (Visa, Mastercard)
  const getCardType = () => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (cleaned.startsWith('4')) return 'Visa';
    if (cleaned.startsWith('5')) return 'Mastercard';
    if (cleaned.startsWith('3')) return 'Amex';
    return '';
  };

  const validateForm = () => {
    if (method === 'card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 16) {
        setError('Numéro de carte invalide');
        return false;
      }
      if (expiry.length < 5) {
        setError("Date d'expiration invalide");
        return false;
      }
      if (cvc.length < 3) {
        setError('CVC invalide');
        return false;
      }
      if (!cardName.trim()) {
        setError('Nom du titulaire requis');
        return false;
      }
    }
    setError('');
    return true;
  };

  const handlePay = async () => {
    if (!validateForm()) return;

    setLoading(true);

    // Simulation du traitement Stripe (2 secondes)
    await new Promise((r) => setTimeout(r, 2000));

    setLoading(false);
    
    // Naviguer vers l'écran de succès
    navigation.replace('PaymentSuccess', {
      total,
      itemsCount: items.length,
      method,
    });
  };

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
        <Text style={{ color: colors.textMuted, marginBottom: 16 }}>Votre panier est vide</Text>
        <Button onPress={() => navigation.goBack()}>Retour</Button>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <View style={{ padding: 20, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800', flex: 1 }}>Paiement</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Lock size={14} color={colors.success} />
            <Text style={{ color: colors.success, fontSize: 11, fontWeight: '600' }}>Sécurisé</Text>
          </View>
        </View>

        {/* Récapitulatif */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Card>
            <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 12, textTransform: 'uppercase' }}>
              Récapitulatif
            </Text>
            {items.map((item) => (
              <View key={item.service.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ color: colors.text, fontSize: 13, flex: 1 }}>{item.service.name}</Text>
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>
                  {item.billing === 'monthly' ? item.service.price : item.service.priceYearly}€
                  <Text style={{ color: colors.textMuted, fontSize: 11 }}>
                    {item.billing === 'monthly' ? '/mois' : '/an'}
                  </Text>
                </Text>
              </View>
            ))}
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 12 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.text, fontSize: 15, fontWeight: '700' }}>Total</Text>
              <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '800' }}>
                {total.toLocaleString('fr-FR')} €
              </Text>
            </View>
          </Card>
        </View>

        {/* Méthodes de paiement */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 12 }}>
            Méthode de paiement
          </Text>

          {/* Carte bancaire */}
          <TouchableOpacity
            onPress={() => setMethod('card')}
            activeOpacity={0.8}
            style={{
              backgroundColor: colors.surface,
              borderColor: method === 'card' ? colors.primary : colors.border,
              borderWidth: method === 'card' ? 2 : 1,
              borderRadius: 12,
              padding: 16,
              marginBottom: 10,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: colors.primary + '15',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <CreditCard size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700' }}>Carte bancaire</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>Visa, Mastercard, Amex</Text>
            </View>
            {method === 'card' && (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: colors.primary,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Check size={14} color="#0A0E1A" />
              </View>
            )}
          </TouchableOpacity>

          {/* Apple Pay */}
          <TouchableOpacity
            onPress={() => setMethod('applepay')}
            activeOpacity={0.8}
            style={{
              backgroundColor: colors.surface,
              borderColor: method === 'applepay' ? colors.primary : colors.border,
              borderWidth: method === 'applepay' ? 2 : 1,
              borderRadius: 12,
              padding: 16,
              marginBottom: 10,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: '#000',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}> Pay</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700' }}>Apple Pay</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>Paiement rapide et sécurisé</Text>
            </View>
            {method === 'applepay' && (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: colors.primary,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Check size={14} color="#0A0E1A" />
              </View>
            )}
          </TouchableOpacity>

          {/* Google Pay */}
          <TouchableOpacity
            onPress={() => setMethod('googlepay')}
            activeOpacity={0.8}
            style={{
              backgroundColor: colors.surface,
              borderColor: method === 'googlepay' ? colors.primary : colors.border,
              borderWidth: method === 'googlepay' ? 2 : 1,
              borderRadius: 12,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: '#fff',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: '#4285F4' }}>G</Text>
              <Text style={{ fontSize: 6, color: '#000', position: 'absolute', bottom: 6 }}>Pay</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700' }}>Google Pay</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>Paiement rapide et sécurisé</Text>
            </View>
            {method === 'googlepay' && (
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: colors.primary,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Check size={14} color="#0A0E1A" />
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Formulaire carte (si carte sélectionnée) */}
        {method === 'card' && (
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Card>
              <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 16 }}>
                Informations de la carte
              </Text>

              <ErrorMessage message={error} />

              {/* Numéro de carte */}
              <View style={{ marginBottom: 12 }}>
                <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 6 }}>
                  Numéro de carte
                </Text>
                <View style={{ position: 'relative' }}>
                  <Input
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChangeText={handleCardNumberChange}
                    icon={<CreditCard size={16} color={colors.textMuted} />}
                  />
                  {getCardType() !== '' && (
                    <View
                      style={{
                        position: 'absolute',
                        right: 12,
                        top: 12,
                        backgroundColor: colors.surface,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 4,
                        borderWidth: 1,
                        borderColor: colors.border,
                      }}
                    >
                      <Text style={{ color: colors.primary, fontSize: 10, fontWeight: '700' }}>
                        {getCardType()}
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Expiration + CVC */}
              <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 6 }}>
                    Expiration
                  </Text>
                  <Input placeholder="MM/AA" value={expiry} onChangeText={handleExpiryChange} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 6 }}>
                    CVC
                  </Text>
                  <Input placeholder="123" value={cvc} onChangeText={handleCvcChange} type="password" />
                </View>
              </View>

              {/* Nom titulaire */}
              <View>
                <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 6 }}>
                  Nom du titulaire
                </Text>
                <Input placeholder="JEAN DUPONT" value={cardName} onChangeText={setCardName} />
              </View>

              {/* Info test */}
              <View
                style={{
                  marginTop: 12,
                  padding: 10,
                  backgroundColor: colors.primary + '10',
                  borderRadius: 8,
                  borderColor: colors.primary + '30',
                  borderWidth: 1,
                }}
              >
                <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '600' }}>
                  💳 Mode test : utilisez 4242 4242 4242 4242, expiration future, CVC libre
                </Text>
              </View>
            </Card>
          </View>
        )}

        {/* Sécurité Stripe */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: 10,
              padding: 12,
            }}
          >
            <Shield size={18} color={colors.success} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700' }}>
                Paiement sécurisé par Stripe
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 11 }}>
                Vos informations sont cryptées et sécurisées
              </Text>
            </View>
          </View>
        </View>

        {/* Bouton de paiement */}
        <View style={{ paddingHorizontal: 20 }}>
          <Button onPress={handlePay} loading={loading} size="lg" fullWidth>
            {loading ? 'Traitement en cours...' : `Payer ${total.toLocaleString('fr-FR')} €`}
          </Button>
          <Text style={{ color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 12 }}>
            En cliquant sur "Payer", vous acceptez nos CGV.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
