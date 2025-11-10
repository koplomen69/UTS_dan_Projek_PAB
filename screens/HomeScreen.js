// screens/HomeScreen.js
import React from 'react';
import { FlatList, Pressable, RefreshControl, Image } from 'react-native';
import { Box, Text } from '@gluestack-ui/themed';
import { useTopAnime } from '../hooks/useAnime';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const { data, loading, refetch } = useTopAnime();
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    refetch().then(() => setRefreshing(false));
  }, [refetch]);

  const renderItem = ({ item }) => (
    <Pressable onPress={() => navigation.navigate('Detail', { id: item.mal_id })}>
      <Box style={{ marginBottom: 16, padding: 12, backgroundColor: 'white', borderRadius: 8, elevation: 2 }}>
        <Box style={{ flexDirection: 'row', gap: 12 }}>
          <Image 
            source={{ uri: item.images.jpg.image_url }} 
            style={{ width: 80, height: 120, borderRadius: 4 }}
            resizeMode="cover"
          />
          <Box style={{ flex: 1 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 16 }} numberOfLines={2}>{item.title}</Text>
            <Text style={{ color: '#666', fontSize: 14, marginTop: 4 }}>Score: {item.score}/10</Text>
            <Text style={{ color: '#666', fontSize: 12, marginTop: 2 }}>Episodes: {item.episodes || 'N/A'}</Text>
          </Box>
        </Box>
      </Box>
    </Pressable>
  );

  return (
    <Box style={{ flex: 1, padding: 16, backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#333' }}>Top Anime</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.mal_id.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      />
    </Box>
  );
}