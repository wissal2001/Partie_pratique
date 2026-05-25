// src/screens/HomeScreen.tsx - Page d'accueil CYNA avec modale démo

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Shield, Monitor, Network, Cloud, Fingerprint, ShoppingCart, Lock, Zap, ShieldCheck } from 'lucide-react-native';
import { Button, Card, Badge } from '../components/ui';
import { DemoModal } from '../components/DemoModal';
import { colors } from '../lib/colors';
import { SERVICES, CATEGORIES, STATS, POPULAR_SERVICES_IDS } from '../lib/services';
import { useCart } from '../context/CartContext';

const ICON_MAP: Record<string, any> = {
  Shield, Monitor, Network, Cloud, Fingerprint,
};

export function HomeScreen({ navigation }: any) {
  const { addToCart, isInCart } = useCart();
  const [demoVisible, setDemoVisible] = useState(false);
  const popularServices = SERVICES.filter((s) => POPULAR_SERVICES_IDS.includes(s.id));

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* HERO SECTION */}
        <View style={{ padding: 20, paddingTop: 32 }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.primary + '40',
              borderWidth: 1,
              borderRadius: 999,
              paddingHorizontal: 12,
              paddingVertical: 6,
              alignSelf: 'flex-start',
              marginBottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Shield size={14} color={colors.primary} />
            <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600' }}>
              Plateforme de cybersécurité B2B #1 en France
            </Text>
          </View>

          <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text, lineHeight: 38, marginBottom: 12 }}>
            Protégez votre entreprise avec des{' '}
            <Text style={{ color: colors.primary }}>solutions de pointe</Text>
          </Text>

          <Text style={{ fontSize: 14, color: colors.textMuted, lineHeight: 22, marginBottom: 24 }}>
            SOC, EDR, XDR — souscrivez en ligne à nos services de cybersécurité managés.
            Déploiement instantané, protection immédiate.
          </Text>

          <View style={{ gap: 10 }}>
            <Button onPress={() => navigation.navigate('Catalogue')} size="lg" fullWidth>
              Explorer le catalogue
            </Button>
            <Button onPress={() => setDemoVisible(true)} variant="secondary" size="lg" fullWidth>
              Demander une démo
            </Button>
          </View>
        </View>

        {/* STATS */}
        <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {STATS.map((stat) => (
              <View
                key={stat.label}
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: 1,
                  borderRadius: 12,
                  padding: 16,
                  width: '48%',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: colors.primary, fontSize: 22, fontWeight: '800' }}>{stat.value}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 11, marginTop: 4, textAlign: 'center' }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* CATEGORIES */}
        <View style={{ padding: 20, marginTop: 24 }}>
          <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 8 }}>
            Nos catégories de solutions
          </Text>
          <Text style={{ fontSize: 13, color: colors.textMuted, textAlign: 'center', marginBottom: 20 }}>
            Des solutions adaptées à chaque besoin de sécurité.
          </Text>

          <View style={{ gap: 10 }}>
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Shield;
              return (
                <Card
                  key={cat.id}
                  onPress={() => navigation.navigate('Catalogue', { category: cat.name })}
                >
                  <View style={{ alignItems: 'center', gap: 8 }}>
                    <View
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        backgroundColor: colors.primary + '15',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Icon size={24} color={colors.primary} />
                    </View>
                    <Text style={{ color: colors.text, fontSize: 15, fontWeight: '700' }}>{cat.name}</Text>
                    <Text style={{ color: colors.textMuted, fontSize: 12, textAlign: 'center', lineHeight: 18 }}>
                      {cat.description}
                    </Text>
                    <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600', marginTop: 4 }}>
                      {cat.serviceCount} services →
                    </Text>
                  </View>
                </Card>
              );
            })}
          </View>
        </View>

        {/* SERVICES POPULAIRES */}
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 8 }}>
            Services populaires
          </Text>
          <Text style={{ fontSize: 13, color: colors.textMuted, textAlign: 'center', marginBottom: 20 }}>
            Les solutions les plus adoptées par nos clients entreprises.
          </Text>

          <View style={{ gap: 12 }}>
            {popularServices.map((service) => (
              <Card key={service.id} onPress={() => navigation.navigate('ServiceDetail', { id: service.id })}>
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
                    disabled={isInCart(service.id)}
                    style={{
                      width: 40,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: isInCart(service.id) ? colors.borderLight : colors.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <ShoppingCart size={16} color={isInCart(service.id) ? colors.textMuted : '#0A0E1A'} />
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>

          <Button
            onPress={() => navigation.navigate('Catalogue')}
            variant="secondary"
            style={{ marginTop: 16 }}
            fullWidth
          >
            Voir tout le catalogue →
          </Button>
        </View>

        {/* CTA FINAL */}
        <View style={{ padding: 20 }}>
          <Card style={{ padding: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 16 }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center' }}>
                <Lock size={20} color={colors.primary} />
              </View>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center' }}>
                <Zap size={20} color={colors.primary} />
              </View>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center' }}>
                <ShieldCheck size={20} color={colors.primary} />
              </View>
            </View>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>
              Prêt à sécuriser votre infrastructure ?
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: 13, textAlign: 'center', marginBottom: 16, lineHeight: 19 }}>
              Essai gratuit 14 jours. Aucune carte bancaire requise.
            </Text>
            <Button onPress={() => navigation.navigate('Catalogue')} fullWidth>
              Commencer gratuitement →
            </Button>
          </Card>
        </View>

        {/* FOOTER */}
        <View style={{ padding: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Shield size={18} color={colors.primary} />
            <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>CynaSecure</Text>
          </View>
          <Text style={{ color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 16 }}>
            © 2026 CynaSecure. Tous droits réservés.
          </Text>
        </View>
      </ScrollView>

      {/* Modal de démo */}
      <DemoModal visible={demoVisible} onClose={() => setDemoVisible(false)} />
    </>
  );
}
