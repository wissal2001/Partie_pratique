// src/screens/ServiceDetailScreen.tsx - Détail produit

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ArrowLeft, Check, ShoppingCart } from 'lucide-react-native';
import { Button, Card, SegmentedControl } from '../components/ui';
import { colors } from '../lib/colors';
import { SERVICES } from '../lib/services';
import { useCart } from '../context/CartContext';

export function ServiceDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const service = SERVICES.find((s) => s.id === id);
  const [billingIndex, setBillingIndex] = useState(0); // 0 = Mensuel, 1 = Annuel
  const { addToCart, isInCart } = useCart();

  if (!service) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: colors.textMuted }}>Service introuvable</Text>
      </View>
    );
  }

  const isYearly = billingIndex === 1;
  const displayPrice = isYearly ? service.priceYearly : service.price;
  const priceUnit = isYearly ? '/an' : '/mois';
  const inCart = isInCart(service.id);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Back button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          padding: 20,
          paddingBottom: 8,
        }}
      >
        <ArrowLeft size={18} color={colors.textMuted} />
        <Text style={{ color: colors.textMuted, fontSize: 14 }}>Retour au catalogue</Text>
      </TouchableOpacity>

      {/* Header */}
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600', marginBottom: 4 }}>
          {service.category}
        </Text>
        <Text style={{ color: colors.text, fontSize: 30, fontWeight: '800', marginBottom: 16, lineHeight: 36 }}>
          {service.name}
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: 14, lineHeight: 22, marginBottom: 24 }}>
          {service.fullDescription}
        </Text>
      </View>

      {/* Price Card */}
      <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
        <Card style={{ padding: 20 }}>
          <SegmentedControl
            options={['Mensuel', 'Annuel']}
            selected={billingIndex}
            onChange={setBillingIndex}
          />

          <View style={{ marginVertical: 20, alignItems: 'flex-start' }}>
            <Text style={{ color: colors.text, fontSize: 36, fontWeight: '800' }}>
              {displayPrice}€
              <Text style={{ color: colors.textMuted, fontSize: 16, fontWeight: '500' }}>{priceUnit}</Text>
            </Text>
            {isYearly && (
              <Text style={{ color: colors.success, fontSize: 12, fontWeight: '600', marginTop: 4 }}>
                Économisez 17% sur l'année
              </Text>
            )}
          </View>

          <Button
            onPress={() => addToCart(service)}
            disabled={inCart}
            size="lg"
            fullWidth
          >
            {inCart ? '✓ Déjà au panier' : 'Ajouter au panier'}
          </Button>

          <View style={{ height: 8 }} />

          <Button onPress={() => {}} variant="secondary" size="lg" fullWidth>
            Essai gratuit 14 jours
          </Button>

          <Text style={{ color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 12 }}>
            Sans engagement · Annulation à tout moment
          </Text>
        </Card>
      </View>

      {/* Features */}
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 16 }}>
          Fonctionnalités incluses
        </Text>
        <View style={{ gap: 12 }}>
          {service.features.map((feature, idx) => (
            <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: colors.primary + '15',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Check size={14} color={colors.primary} />
              </View>
              <Text style={{ color: colors.text, fontSize: 14, flex: 1 }}>{feature}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
