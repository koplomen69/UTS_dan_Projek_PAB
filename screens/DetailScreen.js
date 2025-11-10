// screens/DetailScreen.js
import React, { useEffect, useState } from 'react';
import { ScrollView, ActivityIndicator, Image } from 'react-native';
import { Box, Text } from '@gluestack-ui/themed';
import axios from 'axios';

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://api.jikan.moe/v4/anime/${id}`)
      .then(res => {
        setAnime(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Box style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
        <ActivityIndicator size="large" color="#0ea5e9" />
      </Box>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <Box style={{ backgroundColor: 'white' }}>
        <Image
          source={{ uri: anime.images.jpg.large_image_url }}
          style={{ width: '100%', height: 300 }}
          resizeMode="cover"
        />
      </Box>
      <Box style={{ padding: 16, backgroundColor: 'white', marginTop: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 8, color: '#1f2937' }}>{anime.title}</Text>
        <Text style={{ fontSize: 16, color: '#0ea5e9', marginBottom: 12 }}>Score: {anime.score}/10 ({anime.scored_by} votes)</Text>
        
        <Box style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <Box style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }}>
            <Text style={{ fontSize: 12, color: '#374151' }}>Episodes: {anime.episodes || 'N/A'}</Text>
          </Box>
          <Box style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }}>
            <Text style={{ fontSize: 12, color: '#374151' }}>Status: {anime.status}</Text>
          </Box>
          <Box style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }}>
            <Text style={{ fontSize: 12, color: '#374151' }}>Type: {anime.type}</Text>
          </Box>
        </Box>

        <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8 }}><Text style={{ fontWeight: 'bold', color: '#374151' }}>Aired:</Text> {anime.aired.string}</Text>
        
        <Text style={{ fontWeight: 'bold', fontSize: 18, marginTop: 16, marginBottom: 8, color: '#1f2937' }}>Synopsis</Text>
        <Text style={{ lineHeight: 22, color: '#4b5563' }}>{anime.synopsis || 'Tidak ada sinopsis.'}</Text>
      </Box>
    </ScrollView>
  );
}