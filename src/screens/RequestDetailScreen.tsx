import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { CATEGORY_ICONS, URGENCY_CONFIG } from '../types';

export default function RequestDetailScreen({ route, navigation }: any) {
  const { request } = route.params;
  const { user } = useAuth();

  const handleAccept = async () => {
    const { error } = await supabase
      .from('help_requests')
      .update({
        status: 'accepted',
        helper_id: user?.id,
      })
      .eq('id', request.id);

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'Request accepted! You can now contact the seeker.');
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconContainer}>
          <Ionicons name={CATEGORY_ICONS[request.category] as any} size={40} color="#8B5CF6" />
        </View>

        <Text style={styles.title}>{request.title}</Text>

        <View style={styles.meta}>
          <View style={[styles.urgencyBadge, { backgroundColor: URGENCY_CONFIG[request.urgency].color }]}>
            <Text style={styles.urgencyText}>{URGENCY_CONFIG[request.urgency].label}</Text>
          </View>
          <View style={styles.statusBadge}>
            <Text style={styles.status}>{request.status.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{request.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Posted by</Text>
          <View style={styles.userInfo}>
            <Ionicons name="person-circle-outline" size={24} color="#64748B" />
            <Text style={styles.seekerName}> {request.seekerName}</Text>
          </View>
        </View>

        {request.reward && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reward</Text>
            <View style={styles.rewardContainer}>
              <Ionicons name="cash-outline" size={24} color="#10B981" />
              <Text style={styles.reward}> ${request.reward}</Text>
            </View>
          </View>
        )}

        {request.status === 'open' && request.seekerId !== user?.id && (
          <TouchableOpacity 
            style={styles.acceptButton} 
            onPress={handleAccept}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.acceptButtonText}> Accept Request</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  urgencyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  urgencyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seekerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reward: {
    fontSize: 24,
    fontWeight: '700',
    color: '#10B981',
  },
  acceptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    padding: 18,
    marginTop: 16,
    marginBottom: 32,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
