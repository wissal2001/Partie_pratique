// src/screens/PaymentSuccessScreen.tsx - Confirmation de commande

import React, { useEffect } from 'react';
import { View, Text, ScrollView, Animated } from 'react-native';
import { Check, Mail, FileText, Shield } from 'lucide-react-native';
import { Button, Card } from '../components/ui';
import { colors } from '../lib/colors';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export function PaymentSuccessScreen({ route, navigation }: any) {
  const { total, itemsCount, method } = route.params;
  const { clearCart } = useCart();
  const { user } = useAuth();
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animation d'apparition du check
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  }, []);

  // Numéro de commande aléatoire
  const orderNumber = `CYNA-${Date.now().toString().slice(-8)}`;

  const methodLabel = method === 'card' ? 'Carte bancaire' : method === 'applepay' ? 'Apple Pay' : 'Google Pay';

  const handleReturnHome = () => {
    clearCart();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Tabs' }],
    });
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 20, paddingTop: 60, paddingBottom: 32 }}
    >
      {/* Animation du check */}
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        <Animated.View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: colors.success + '15',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20,
            transform: [{ scale: scaleAnim }],
          }}
        >
          <View
            style={{
              width: 70,
              height: 70,
              borderRadius: 35,
              backgroundColor: colors.success,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Check size={36} color="#fff" strokeWidth={3} />
          </View>
        </Animated.View>

        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>
          Commande confirmée !
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
          Merci pour votre confiance. Vos services sont en cours d'activation.
        </Text>
      </View>

      {/* Récap commande */}
      <Card style={{ marginBottom: 16 }}>
        <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 12, textTransform: 'uppercase' }}>
          Détails de la commande
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>N° de commande</Text>
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>{orderNumber}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>Services achetés</Text>
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>{itemsCount}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>Méthode de paiement</Text>
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>{methodLabel}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>Email</Text>
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>{user?.email}</Text>
        </View>

        <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 12 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: '700' }}>Total payé</Text>
          <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '800' }}>
            {total.toLocaleString('fr-FR')} €
          </Text>
        </View>
      </Card>

      {/* Prochaines étapes */}
      <Card style={{ marginBottom: 24 }}>
        <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 16 }}>
          Prochaines étapes
        </Text>

        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: colors.primary + '15',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Mail size={16} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>
                Email de confirmation
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                Vous recevrez un récapitulatif sur {user?.email}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: colors.primary + '15',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Shield size={16} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>
                Activation des services
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                Vos services sont activés sous 15 minutes
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: colors.primary + '15',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <FileText size={16} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '600' }}>
                Facture disponible
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                Téléchargez votre facture depuis votre espace
              </Text>
            </View>
          </View>
        </View>
      </Card>

      {/* CTA */}
      <Button onPress={handleReturnHome} size="lg" fullWidth>
        Retour à l'accueil
      </Button>
    </ScrollView>
  );
}
