// screens/SearchScreen.js
import React, { useState } from 'react';
import { TextInput, FlatList, Pressable, ActivityIndicator, Image } from 'react-native';
import { Box, Text } from '@gluestack-ui/themed';
import { useSearchAnime } from '../hooks/useSearchAnime';
import { useNavigation } from '@react-navigation/native';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const { data, loading } = useSearchAnime(query);
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <Pressable onPress={() => navigation.navigate('Detail', { id: item.mal_id })}>
      <Box style={{ flexDirection: 'row', padding: 12, alignItems: 'center', borderBottomWidth: 1, borderColor: '#E5E7EB', backgroundColor: 'white' }}>
        <Image 
          source={{ uri: item.images.jpg.image_url }} 
          style={{ width: 50, height: 70, borderRadius: 8, marginRight: 12 }}
          resizeMode="cover"
        />
        <Box style={{ flex: 1 }}>
          <Text style={{ fontWeight: 'bold', fontSize: 14 }} numberOfLines={2}>{item.title}</Text>
          <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>Score: {item.score}</Text>
          <Text style={{ fontSize: 11, color: '#888', marginTop: 2 }}>Type: {item.type}</Text>
        </Box>
      </Box>
    </Pressable>
  );

  return (
    <Box style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <Box style={{ padding: 16, backgroundColor: 'white' }}>
        <TextInput
          placeholder="Cari anime..."
          value={query}
          onChangeText={setQuery}
          style={{ 
            padding: 12, 
            borderWidth: 1, 
            borderColor: '#D1D5DB', 
            borderRadius: 8,
            backgroundColor: 'white',
            fontSize: 16,
          }}
          placeholderTextColor="#999"
        />
      </Box>
      
      {loading && (
        <Box style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#0ea5e9" />
        </Box>
      )}
      
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.mal_id.toString()}
        ListEmptyComponent={() => !loading && query.length > 0 && (
          <Box style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ textAlign: 'center', color: '#666' }}>Tidak ada hasil ditemukan</Text>
          </Box>
        )}
        ListHeaderComponent={() => !loading && query.length === 0 && (
          <Box style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ textAlign: 'center', color: '#666' }}>Ketik nama anime untuk mencari</Text>
          </Box>
        )}
        showsVerticalScrollIndicator={false}
      />
    </Box>
  );
}