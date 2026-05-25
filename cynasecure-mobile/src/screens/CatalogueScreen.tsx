// src/screens/CatalogueScreen.tsx - Catalogue avec recherche et filtres

import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Search, ShoppingCart, Check } from 'lucide-react-native';
import { Button, Card, Badge, Input } from '../components/ui';
import { colors } from '../lib/colors';
import { SERVICES, CATEGORIES } from '../lib/services';
import { useCart } from '../context/CartContext';

const FILTER_TABS = ['Tous', ...CATEGORIES.map((c) => c.name)];

export function CatalogueScreen({ route, navigation }: any) {
  const initialCategory = route?.params?.category || 'Tous';
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const { addToCart, isInCart } = useCart();

  const filtered = useMemo(() => {
    let list = SERVICES;
    if (activeFilter !== 'Tous') {
      list = list.filter((s) => s.category === activeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q),
      );
    }
    return list;
  }, [activeFilter, search]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
    >
      {/* Header */}
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: 4 }}>
        Catalogue des solutions
      </Text>
      <Text style={{ fontSize: 13, color: colors.textMuted, marginBottom: 16 }}>
        Trouvez la protection adaptée à votre entreprise.
      </Text>

      {/* Search */}
      <View style={{ marginBottom: 12 }}>
        <Input
          placeholder="Rechercher un service..."
          value={search}
          onChangeText={setSearch}
          icon={<Search size={18} color={colors.textMuted} />}
        />
      </View>

      {/* Category Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -20, marginBottom: 20 }}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
      >
        {FILTER_TABS.map((tab) => {
          const active = activeFilter === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveFilter(tab)}
              activeOpacity={0.7}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                backgroundColor: active ? colors.primary : colors.surface,
                borderColor: active ? colors.primary : colors.border,
                borderWidth: 1,
                borderRadius: 999,
              }}
            >
              <Text
                style={{
                  color: active ? '#0A0E1A' : colors.textMuted,
                  fontSize: 12,
                  fontWeight: '600',
                }}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Services List */}
      <View style={{ gap: 12 }}>
        {filtered.length === 0 ? (
          <Card>
            <Text style={{ color: colors.textMuted, textAlign: 'center', padding: 20 }}>
              Aucun service trouvé
            </Text>
          </Card>
        ) : (
          filtered.map((service) => {
            const inCart = isInCart(service.id);
            return (
              <Card
                key={service.id}
                onPress={() => navigation.navigate('ServiceDetail', { id: service.id })}
                style={service.badge ? { borderColor: colors.primary } : undefined}
              >
                {service.badge && (
                  <View style={{ marginBottom: 8 }}>
                    <Badge text={service.badge} />
                  </View>
                )}
                <Text style={{ color: colors.text, fontSize: 17, fontWeight: '700', marginBottom: 6 }}>
                  {service.name}
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: 13, lineHeight: 19, marginBottom: 12 }}>
                  {service.shortDescription}
                </Text>
                <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800', marginBottom: 12 }}>
                  {service.price}€<Text style={{ color: colors.textMuted, fontSize: 13, fontWeight: '500' }}>/mois</Text>
                </Text>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Button
                      onPress={() => navigation.navigate('ServiceDetail', { id: service.id })}
                      variant="secondary"
                      size="sm"
                      fullWidth
                    >
                      Découvrir →
                    </Button>
                  </View>
                  <TouchableOpacity
                    onPress={() => addToCart(service)}
                    disabled={inCart}
                    style={{
                      width: 44,
                      borderRadius: 10,
                      backgroundColor: inCart ? colors.borderLight : colors.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    {inCart ? (
                      <Check size={18} color={colors.textMuted} />
                    ) : (
                      <ShoppingCart size={18} color="#0A0E1A" />
                    )}
                  </TouchableOpacity>
                </View>
              </Card>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}
