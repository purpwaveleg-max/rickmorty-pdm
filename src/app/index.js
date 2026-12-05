import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.texto_logo}>R&M</Text>
      </View>
      <Text style={styles.titulo}>Rick and Morty</Text>

      <Pressable style={styles.botao} onPress={() => router.push('/lista')}>
        <Text style={styles.texto_botao}>Listar</Text>
      </Pressable>

      <Pressable style={styles.botao} onPress={() => router.push('/sobre')}>
        <Text style={styles.texto_botao}>Sobre</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#2e7d32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto_logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 16,
  },
  botao: {
    width: 200,
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  texto_botao: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
  },
});
