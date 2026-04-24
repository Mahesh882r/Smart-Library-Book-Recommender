import React, { useState, useEffect, useCallback } from 'react'
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, RefreshControl,
} from 'react-native'
import client from '../api/client'

export default function HistoryScreen() {
  const [records, setRecords]     = useState([])
  const [loading, setLoading]     = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [returningId, setReturningId] = useState(null)

  const fetchHistory = useCallback(async () => {
    try {
      const { data } = await client.get('/borrows/')
      setRecords(data.data || [])
    } catch {
      setRecords([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => { fetchHistory() }, [fetchHistory])

  async function handleReturn(record) {
    Alert.alert('Return Book', `Return "${record.book_detail?.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Return', onPress: async () => {
          setReturningId(record.id)
          try {
            const { data } = await client.post(`/borrows/${record.id}/return/`)
            setRecords(prev => prev.map(r => r.id === record.id ? data.data : r))
          } catch {
            Alert.alert('Error', 'Failed to return book.')
          } finally {
            setReturningId(null)
          }
        }
      },
    ])
  }

  function renderItem({ item }) {
    const isActive = !item.is_returned
    return (
      <View style={s.card}>
        <View style={s.cardTop}>
          <View style={s.genreBadge}><Text style={s.genreText}>{item.book_detail?.genre}</Text></View>
          <View style={[s.statusBadge, { backgroundColor: isActive ? '#FEF3E2' : '#E8F8F0' }]}>
            <Text style={{ color: isActive ? '#9a6000' : '#1a7a45', fontSize:10, fontWeight:'700' }}>
              {isActive ? 'Active' : 'Returned'}
            </Text>
          </View>
        </View>
        <Text style={s.bookTitle} numberOfLines={1}>{item.book_detail?.title}</Text>
        <Text style={s.bookAuthor}>by {item.book_detail?.author}</Text>
        <Text style={s.date}>Borrowed: {new Date(item.borrowed_at).toLocaleDateString('en-GB')}</Text>
        {item.returned_at && (
          <Text style={s.date}>Returned: {new Date(item.returned_at).toLocaleDateString('en-GB')}</Text>
        )}
        {isActive && (
          <TouchableOpacity
            style={s.returnBtn}
            disabled={returningId === item.id}
            onPress={() => handleReturn(item)}
          >
            {returningId === item.id
              ? <ActivityIndicator color="#fff" size="small" />
              : <Text style={s.returnBtnText}>Return Book</Text>
            }
          </TouchableOpacity>
        )}
      </View>
    )
  }

  if (loading) return <ActivityIndicator style={{ flex:1 }} size="large" color="#1E3A5F" />

  return (
    <FlatList
      style={{ backgroundColor:'#F4F6F9' }}
      data={records}
      keyExtractor={r => String(r.id)}
      renderItem={renderItem}
      contentContainerStyle={{ padding:12, gap:10 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchHistory() }} />}
      ListEmptyComponent={<Text style={s.empty}>No borrow records yet.</Text>}
    />
  )
}

const s = StyleSheet.create({
  card:         { backgroundColor:'#fff', borderRadius:12, padding:14, borderWidth:1, borderColor:'#DDE3EC' },
  cardTop:      { flexDirection:'row', gap:8, marginBottom:8 },
  genreBadge:   { backgroundColor:'#EEF2FF', borderRadius:999, paddingHorizontal:8, paddingVertical:2 },
  genreText:    { color:'#3730a3', fontSize:10, fontWeight:'700' },
  statusBadge:  { borderRadius:999, paddingHorizontal:8, paddingVertical:2 },
  bookTitle:    { fontSize:14, fontWeight:'700', color:'#1E3A5F', marginBottom:2 },
  bookAuthor:   { fontSize:12, color:'#6B7A99', marginBottom:6 },
  date:         { fontSize:11, color:'#aaa', marginBottom:2 },
  returnBtn:    { backgroundColor:'#1E3A5F', borderRadius:8, padding:10, alignItems:'center', marginTop:10 },
  returnBtnText:{ color:'#fff', fontWeight:'600', fontSize:13 },
  empty:        { textAlign:'center', marginTop:60, color:'#aaa', fontSize:14 },
})
