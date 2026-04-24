import React, { useState, useEffect, useCallback } from 'react'
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, RefreshControl,
} from 'react-native'
import client from '../api/client'

export default function HomeScreen({ navigation }) {
  const [books, setBooks]       = useState([])
  const [search, setSearch]     = useState('')
  const [loading, setLoading]   = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchBooks = useCallback(async (q = '') => {
    try {
      const { data } = await client.get('/books/', { params: { search: q } })
      const list = data.data?.results || data.data || []
      setBooks(list)
    } catch {
      setBooks([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => { fetchBooks() }, [fetchBooks])

  useEffect(() => {
    const t = setTimeout(() => fetchBooks(search), 400)
    return () => clearTimeout(t)
  }, [search, fetchBooks])

  function renderBook({ item }) {
    return (
      <TouchableOpacity style={s.card} onPress={() => navigation.navigate('Borrow', { book: item })}>
        <View style={s.cardTop}>
          <View style={s.genreBadge}><Text style={s.genreText}>{item.genre}</Text></View>
          <View style={[s.availBadge, { backgroundColor: item.is_available ? '#E8F8F0' : '#FDECEC' }]}>
            <Text style={{ color: item.is_available ? '#1a7a45' : '#b03030', fontSize:10, fontWeight:'700' }}>
              {item.is_available ? 'Available' : 'Unavailable'}
            </Text>
          </View>
        </View>
        <Text style={s.title} numberOfLines={2}>{item.title}</Text>
        <Text style={s.author}>by {item.author}</Text>
        <Text style={s.copies}>{item.available_copies} {item.available_copies === 1 ? 'copy' : 'copies'}</Text>
      </TouchableOpacity>
    )
  }

  if (loading) return <ActivityIndicator style={{ flex:1 }} size="large" color="#1E3A5F" />

  return (
    <View style={s.page}>
      <TextInput
        style={s.search}
        value={search}
        onChangeText={setSearch}
        placeholder="Search books…"
        placeholderTextColor="#aaa"
      />
      <FlatList
        data={books}
        keyExtractor={b => b.id}
        renderItem={renderBook}
        numColumns={2}
        columnWrapperStyle={{ gap:10 }}
        contentContainerStyle={{ padding:12, gap:10 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchBooks(search) }} />}
        ListEmptyComponent={<Text style={s.empty}>No books found.</Text>}
      />
      <TouchableOpacity style={s.historyBtn} onPress={() => navigation.navigate('History')}>
        <Text style={s.historyBtnText}>My Borrow History</Text>
      </TouchableOpacity>
    </View>
  )
}

const s = StyleSheet.create({
  page:       { flex:1, backgroundColor:'#F4F6F9' },
  search:     { margin:12, padding:11, borderRadius:8, borderWidth:1, borderColor:'#DDE3EC', backgroundColor:'#fff', fontSize:14 },
  card:       { flex:1, backgroundColor:'#fff', borderRadius:12, padding:12, borderWidth:1, borderColor:'#DDE3EC' },
  cardTop:    { flexDirection:'row', gap:6, flexWrap:'wrap', marginBottom:6 },
  genreBadge: { backgroundColor:'#EEF2FF', borderRadius:999, paddingHorizontal:8, paddingVertical:2 },
  genreText:  { color:'#3730a3', fontSize:10, fontWeight:'700' },
  availBadge: { borderRadius:999, paddingHorizontal:8, paddingVertical:2 },
  title:      { fontSize:13, fontWeight:'700', color:'#1E3A5F', marginBottom:3 },
  author:     { fontSize:11, color:'#6B7A99', marginBottom:4 },
  copies:     { fontSize:10, color:'#aaa' },
  empty:      { textAlign:'center', marginTop:60, color:'#aaa', fontSize:14 },
  historyBtn: { margin:12, backgroundColor:'#1E3A5F', borderRadius:10, padding:14, alignItems:'center' },
  historyBtnText: { color:'#fff', fontWeight:'700', fontSize:14 },
})
