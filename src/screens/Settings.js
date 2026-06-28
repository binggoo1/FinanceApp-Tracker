import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  TextInput, Alert, StatusBar, Platform, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Settings({ setTransactions }) {
  const [name, setName] = useState('Abimanyu');
  const [major, setMajor] = useState('Teknik Informatika');
  const [university, setUniversity] = useState('');
  const [currency, setCurrency] = useState('IDR > Rupiah');
  const [isEditing, setIsEditing] = useState(false);

  const handleReset = () => {
    Alert.alert(
      'Zona Berbahaya',
      'Yakin ingin menghapus semua transaksi? Tindakan ini tidak dapat dibatalkan.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus Semua',
          style: 'destructive',
          onPress: () => {
            if (setTransactions) setTransactions([]);
            Alert.alert('Selesai', 'Semua data transaksi telah dihapus.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.header}>Edit Profil</Text>

        <View style={styles.avatarWrapper}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name ? name[0].toUpperCase() : 'M'}</Text>
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera-outline" size={14} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.avatarName}>Mahasiswa</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.fieldLabel}>NAMA</Text>
          {isEditing ? (
            <TextInput
              style={styles.fieldInput}
              value={name}
              onChangeText={setName}
              placeholder="Nama"
              placeholderTextColor="#374151"
            />
          ) : (
            <View style={styles.fieldDisplay}>
              <Text style={styles.fieldValue}>{name}</Text>
            </View>
          )}

          <Text style={styles.fieldLabel}>JURUSAN</Text>
          {isEditing ? (
            <TextInput
              style={styles.fieldInput}
              value={major}
              onChangeText={setMajor}
              placeholder="Jurusan"
              placeholderTextColor="#374151"
            />
          ) : (
            <View style={styles.fieldDisplay}>
              <Text style={styles.fieldValue}>{major}</Text>
            </View>
          )}

          <Text style={styles.fieldLabel}>UNIVERSITAS</Text>
          {isEditing ? (
            <TextInput
              style={styles.fieldInput}
              value={university}
              onChangeText={setUniversity}
              placeholder="Universitas..."
              placeholderTextColor="#374151"
            />
          ) : (
            <View style={styles.fieldDisplay}>
              <Text style={[styles.fieldValue, !university && { color: '#374151' }]}>
                {university || 'Universitas...'}
              </Text>
            </View>
          )}

          <Text style={styles.fieldLabel}>MATA UANG</Text>
          <View style={styles.fieldDisplay}>
            <Ionicons name="card-outline" size={14} color="#6B7280" style={{ marginRight: 8 }} />
            <Text style={styles.fieldValue}>{currency}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.editBtn, isEditing && styles.editBtnActive]}
          onPress={() => setIsEditing(!isEditing)}
          activeOpacity={0.8}
        >
          <Ionicons name={isEditing ? 'checkmark-outline' : 'create-outline'} size={16} color={isEditing ? '#fff' : '#A78BFA'} />
          <Text style={[styles.editBtnText, isEditing && { color: '#fff' }]}>
            {isEditing ? 'Simpan Profil' : 'Edit Profil'}
          </Text>
        </TouchableOpacity>

        <View style={styles.menuCard}>
          {[
            { label: 'Tentang Aplikasi', icon: 'information-circle-outline' },
            { label: 'Hubungi Bantuan', icon: 'chatbubble-ellipses-outline' },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={[styles.menuItem, i > 0 && styles.menuBorder]}>
              <Ionicons name={item.icon} size={18} color="#6B7280" />
              <Text style={styles.menuText}>{item.label}</Text>
              <Ionicons name="chevron-forward-outline" size={16} color="#374151" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>ZONA BERBAHAYA</Text>
          <TouchableOpacity style={styles.dangerRow} onPress={handleReset}>
            <View>
              <Text style={styles.dangerLabel}>Reset Semua Data</Text>
              <Text style={styles.dangerSub}>Hapus semua transaksi</Text>
            </View>
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8}>
          <Text style={styles.logoutText}>Keluar Akun</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  scroll: { paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 20 : 10, paddingBottom: 40 },

  header: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', marginBottom: 24 },

  avatarWrapper: { alignItems: 'center', marginBottom: 32, position: 'relative' },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#7C3AED',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 8,
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '800' },
  cameraBtn: {
    position: 'absolute',
    bottom: 28, right: '35%',
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 5,
    borderWidth: 2,
    borderColor: '#0F0F1A',
  },
  avatarName: { fontSize: 13, color: '#A78BFA', fontWeight: '600' },

  section: { marginBottom: 20 },
  fieldLabel: {
    fontSize: 10, color: '#6B7280', fontWeight: '700', letterSpacing: 1.2,
    marginBottom: 8, marginTop: 16,
  },
  fieldDisplay: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  fieldValue: { fontSize: 15, color: '#FFFFFF', fontWeight: '500' },
  fieldInput: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '500',
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.4)',
  },

  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.3)',
  },
  editBtnActive: { backgroundColor: '#7C3AED', borderColor: '#7C3AED' },
  editBtnText: { fontSize: 14, fontWeight: '700', color: '#A78BFA' },

  menuCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  menuBorder: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  menuText: { flex: 1, fontSize: 14, color: '#D1D5DB', fontWeight: '500' },

  dangerCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  dangerTitle: {
    fontSize: 10, color: '#EF4444', fontWeight: '700', letterSpacing: 1.2, marginBottom: 12,
  },
  dangerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dangerLabel: { fontSize: 13, color: '#FECACA', fontWeight: '600' },
  dangerSub: { fontSize: 11, color: '#6B7280', marginTop: 2 },

  logoutBtn: { alignItems: 'center', paddingVertical: 14 },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '700' },
});