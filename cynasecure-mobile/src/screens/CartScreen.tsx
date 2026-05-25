// src/screens/CartScreen.tsx - Panier avec navigation vers paiement

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Trash2, ShoppingCart } from 'lucide-react-native';
import { Button, Card, SegmentedControl } from '../components/ui';
import { colors } from '../lib/colors';
import { useCart } from '../context/CartContext';

export function CartScreen({ navigation }: any) {
  const { items, removeFromCart, toggleBilling, clearCart, total, count } = useCart();

  if (count === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: colors.surface,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <ShoppingCart size={36} color={colors.textMuted} />
        </View>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 8 }}>
          Votre panier est vide
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: 14, textAlign: 'center', marginBottom: 24 }}>
          Découvrez nos solutions de cybersécurité.
        </Text>
        <Button onPress={() => navigation.navigate('Catalogue')} size="lg">
          Explorer le catalogue
        </Button>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <ShoppingCart size={24} color={colors.primary} />
        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800' }}>Panier ({count})</Text>
      </View>

      <View style={{ gap: 12, marginBottom: 20 }}>
        {items.map((item) => (
          <Card key={item.service.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: colors.text, fontSize: 15, fontWeight: '700', flex: 1, marginRight: 8 }}>
                {item.service.name}
              </Text>
              <TouchableOpacity
                onPress={() => removeFromCart(item.service.id)}
                style={{
                  width: 32,
                  height: 32,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Trash2 size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginBottom: 12, lineHeight: 18 }}>
              {item.service.shortDescription}
            </Text>

            <SegmentedControl
              options={['Mensuel', 'Annuel -17%']}
              selected={item.billing === 'monthly' ? 0 : 1}
              onChange={() => toggleBilling(item.service.id)}
            />

            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', textAlign: 'right', marginTop: 12 }}>
              {item.billing === 'monthly' ? item.service.price : item.service.priceYearly}€
              <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '500' }}>
                {item.billing === 'monthly' ? '/mois' : '/an'}
              </Text>
            </Text>
          </Card>
        ))}
      </View>

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{ color: colors.textMuted, fontSize: 14 }}>Total</Text>
          <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800' }}>{total.toLocaleString('fr-FR')} €</Text>
        </View>

        <Button onPress={() => navigation.navigate('Payment')} size="lg" fullWidth>
          Passer commande →
        </Button>

        <View style={{ height: 8 }} />

        <Button onPress={clearCart} variant="ghost" size="sm" fullWidth>
          — Vider le panier
        </Button>
      </Card>
    </ScrollView>
  );
}
