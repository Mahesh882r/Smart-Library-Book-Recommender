import React, { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, KeyboardAvoidingView, Platform,
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import client from '../api/client'

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleLogin() {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter username and password.')
      return
    }
    setLoading(true)
    try {
      const { data } = await client.post('/auth/login/', { username, password })
      await AsyncStorage.multiSet([
        ['access_token',  data.access],
        ['refresh_token', data.refresh],
        ['username',      username],
      ])
      navigation.replace('Home')
    } catch {
      Alert.alert('Login Failed', 'Invalid username or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView style={s.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={s.card}>
        <Text style={s.logo}>📚</Text>
        <Text style={s.title}>SmartLibrary</Text>
        <Text style={s.sub}>Sign in to your account</Text>

        <Text style={s.label}>Username</Text>
        <TextInput style={s.input} value={username} onChangeText={setUsername} autoCapitalize="none" placeholder="Enter username" />

        <Text style={s.label}>Password</Text>
        <TextInput style={s.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Enter password" />

        <TouchableOpacity style={s.btn} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Sign In</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const s = StyleSheet.create({
  page:    { flex:1, backgroundColor:'#1E3A5F', justifyContent:'center', alignItems:'center' },
  card:    { backgroundColor:'#fff', borderRadius:16, padding:28, width:'88%', maxWidth:380 },
  logo:    { fontSize:40, textAlign:'center' },
  title:   { fontSize:22, fontWeight:'800', color:'#1E3A5F', textAlign:'center', marginTop:8 },
  sub:     { fontSize:13, color:'#6B7A99', textAlign:'center', marginBottom:24, marginTop:4 },
  label:   { fontSize:11, fontWeight:'700', color:'#6B7A99', textTransform:'uppercase', letterSpacing:0.8, marginBottom:5 },
  input:   { borderWidth:1, borderColor:'#DDE3EC', borderRadius:8, padding:11, fontSize:14, marginBottom:14, color:'#1A202C' },
  btn:     { backgroundColor:'#1E3A5F', borderRadius:8, padding:14, alignItems:'center', marginTop:6 },
  btnText: { color:'#fff', fontWeight:'700', fontSize:15 },
})
