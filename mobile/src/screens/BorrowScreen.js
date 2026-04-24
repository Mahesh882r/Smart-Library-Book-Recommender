import React, { useState } from 'react'
import {
  View, Text, TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator, ScrollView,
} from 'react-native'
import client from '../api/client'

export default function BorrowScreen({ route, navigation }) {
  const { book } = route.params
  const [loading, setLoading] = useState(false)

  async function handleBorrow() {
    Alert.alert(
      'Confirm Borrow',
      `Borrow "${book.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Borrow', onPress: async () => {
            setLoading(true)
            try {
              await client.post('/borrows/', { book: book.id })
              Alert.alert('Success', 'Book borrowed successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ])
            } catch (e) {
              Alert.alert('Failed', e.response?.data?.message || 'Could not borrow this book.')
            } finally {
              setLoading(false)
            }
          }
        },
      ]
    )
  }

  return (
    <ScrollView style={s.page} contentContainerStyle={{ padding:16 }}>
      <View style={s.card}>
        {/* Badges */}
        <View style={s.badges}>
          <View style={s.genreBadge}><Text style={s.genreText}>{book.genre}</Text></View>
          <View style={[s.availBadge, { backgroundColor: book.is_available ? '#E8F8F0' : '#FDECEC' }]}>
            <Text style={{ color: book.is_available ? '#1a7a45' : '#b03030', fontSize:11, fontWeight:'700' }}>
              {book.is_available ? 'Available' : 'Unavailable'}
            </Text>
          </View>
        </View>

        <Text style={s.title}>{book.title}</Text>
        <Text style={s.author}>by {book.author}</Text>

        {/* Meta */}
        <View style={s.metaRow}>
          <View style={s.metaItem}>
            <Text style={s.metaLabel}>ISBN</Text>
            <Text style={s.metaVal}>{book.isbn}</Text>
          </View>
          <View style={s.metaItem}>
            <Text style={s.metaLabel}>Copies</Text>
            <Text style={s.metaVal}>{book.available_copies}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[s.btn, !book.is_available && s.btnDisabled]}
        onPress={handleBorrow}
        disabled={!book.is_available || loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={s.btnText}>{book.is_available ? 'Borrow This Book' : 'Not Available'}</Text>
        }
      </TouchableOpacity>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  page:        { flex:1, backgroundColor:'#F4F6F9' },
  card:        { backgroundColor:'#fff', borderRadius:14, padding:18, marginBottom:14, borderWidth:1, borderColor:'#DDE3EC' },
  badges:      { flexDirection:'row', gap:8, marginBottom:12 },
  genreBadge:  { backgroundColor:'#EEF2FF', borderRadius:999, paddingHorizontal:10, paddingVertical:3 },
  genreText:   { color:'#3730a3', fontSize:11, fontWeight:'700' },
  availBadge:  { borderRadius:999, paddingHorizontal:10, paddingVertical:3 },
  title:       { fontSize:20, fontWeight:'800', color:'#1E3A5F', marginBottom:4 },
  author:      { fontSize:13, color:'#6B7A99', marginBottom:16 },
  metaRow:     { flexDirection:'row', gap:24, borderTopWidth:1, borderTopColor:'#DDE3EC', paddingTop:12 },
  metaItem:    { flex:1 },
  metaLabel:   { fontSize:10, fontWeight:'700', color:'#6B7A99', textTransform:'uppercase', letterSpacing:0.7, marginBottom:2 },
  metaVal:     { fontSize:13, fontWeight:'600', color:'#1A202C' },
  btn:         { backgroundColor:'#2E86AB', borderRadius:10, padding:16, alignItems:'center', marginTop:4 },
  btnDisabled: { backgroundColor:'#ccc' },
  btnText:     { color:'#fff', fontWeight:'700', fontSize:15 },
})
