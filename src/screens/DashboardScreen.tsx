import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { supabase } from '../lib/supabase';
import { HelpRequest, CATEGORY_ICONS, URGENCY_CONFIG } from '../types';

export default function DashboardScreen({ navigation }: any) {
  const { user, profile, signOut } = useAuth();
  const { userRole, setUserRole } = useApp();
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('help_requests')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (!error && data) {
      // Transform the data to match our HelpRequest interface
      const transformedRequests = data.map((req: any) => ({
        id: req.id,
        title: req.title,
        description: req.description,
        category: req.category,
        urgency: req.urgency,
        deadline: req.deadline,
        reward: req.reward ? parseFloat(req.reward) : undefined,
        location: {
          lat: req.location_lat || 0,
          lng: req.location_lng || 0,
          address: req.location_address || '',
        },
        status: req.status,
        seekerId: req.seeker_id,
        seekerName: 'User', // We'll need to join with profiles to get this
        helperId: req.helper_id,
        createdAt: req.created_at,
        updatedAt: req.updated_at,
      }));
      setRequests(transformedRequests);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const renderRequest = ({ item }: { item: HelpRequest }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('RequestDetail', { request: item })}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <Ionicons name={CATEGORY_ICONS[item.category] as any} size={24} color="#8B5CF6" />
        </View>
        <View style={styles.cardHeaderText}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.seekerName}</Text>
        </View>
        <View style={[styles.urgencyBadge, { backgroundColor: URGENCY_CONFIG[item.urgency].color }]}>
          <Text style={styles.urgencyText}>{URGENCY_CONFIG[item.urgency].label}</Text>
        </View>
      </View>
      <Text style={styles.cardDescription} numberOfLines={2}>
        {item.description}
      </Text>
      {item.reward && (
        <View style={styles.rewardContainer}>
          <Ionicons name="cash-outline" size={16} color="#10B981" />
          <Text style={styles.reward}> ${item.reward}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {profile?.name || 'User'}!</Text>
          <Text style={styles.subtitle}>
            {userRole === 'helper' ? 'Ready to help?' : 'Need assistance?'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.roleToggle}
          onPress={() => setUserRole(userRole === 'helper' ? 'seeker' : 'helper')}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={userRole === 'helper' ? 'hand-right-outline' : 'help-circle-outline'} 
            size={16} 
            color="#FFFFFF" 
          />
          <Text style={styles.roleToggleText}>
            {userRole === 'helper' ? ' Helper' : ' Seeker'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actions}>
        {userRole === 'seeker' && (
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('CreateRequest')}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.createButtonText}> Create Request</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={requests}
        renderItem={renderRequest}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchRequests} />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="file-tray-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No requests available</Text>
          </View>
        }
      />

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Ionicons name="home" size={24} color="#8B5CF6" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.7}
        >
          <Ionicons name="person-outline" size={24} color="#64748B" />
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Settings')}
          activeOpacity={0.7}
        >
          <Ionicons name="settings-outline" size={24} color="#64748B" />
          <Text style={styles.navLabel}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  roleToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  roleToggleText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  actions: {
    padding: 16,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
    padding: 16,
    borderRadius: 12,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  urgencyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  reward: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
  },
  empty: {
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#94A3B8',
    marginTop: 12,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingBottom: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  navLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  navLabelActive: {
    color: '#8B5CF6',
    fontWeight: '600',
  },
});
