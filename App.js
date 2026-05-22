import { Image as ExpoImage } from 'expo-image';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMemo, useState } from 'react';

const LOCAL_ASSET_NAME = 'timecapsule_general_148';
const LOCAL_ASSET_REQUIRE = require('./assets/timecapsule_general_148.png');

function AssetCase({ label, source }) {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const sourceLabel = useMemo(() => {
    if (typeof source === 'string') {
      return source;
    }
    if (typeof source === 'number') {
      return 'require(asset)';
    }
    return JSON.stringify(source);
  }, [source]);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{label}</Text>
      <Text style={styles.subtitle}>{sourceLabel}</Text>
      <Text style={styles.status}>
        {status}
        {message ? `: ${message}` : ''}
      </Text>

      <ExpoImage
        source={source}
        style={styles.image}
        contentFit="cover"
        transition={0}
        onLoad={() => {
          console.log(`[NativeAssetCase] ${label} loaded`);
          setStatus('loaded');
          setMessage('');
        }}
        onError={(event) => {
          const errorMessage = event.error ?? 'unknown error';
          console.log(`[NativeAssetCase] ${label} error`, errorMessage);
          setStatus('error');
          setMessage(errorMessage);
        }}
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>expo-image local resource name repro</Text>
        <AssetCase label="source as string" source={LOCAL_ASSET_NAME} />
        <AssetCase label="source as { uri }" source={{ uri: LOCAL_ASSET_NAME }} />
        <AssetCase label="source as require" source={LOCAL_ASSET_REQUIRE} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6'
  },
  content: {
    padding: 20,
    gap: 16
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827'
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827'
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: '#6b7280'
  },
  status: {
    marginTop: 4,
    marginBottom: 12,
    fontSize: 12,
    color: '#374151'
  },
  image: {
    width: 148,
    height: 165,
    borderRadius: 16,
    backgroundColor: '#d1d5db'
  }
});
