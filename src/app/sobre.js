import { Text, Pressable, Linking, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Sobre() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>The Rick and Morty API</Text>
      <Text style={styles.texto}>
        API REST gratuita com personagens, locais e episódios da série Rick and Morty. O app usa a lista de personagens e os dados de cada um.
      </Text>

      <Pressable onPress={() => Linking.openURL('https://rickandmortyapi.com')}>
        <Text style={styles.texto_link}>https://rickandmortyapi.com</Text>
      </Pressable>

      <Pressable style={styles.botao} onPress={() => router.navigate('/')}>
        <Text style={styles.texto_botao}>Voltar ao início</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  texto: {
    fontSize: 18,
    marginBottom: 12,
  },
  texto_link: {
    fontSize: 18,
    color: '#1565c0',
    textDecorationLine: 'underline',
  },
  botao: {
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 8,
    marginTop: 24,
  },
  texto_botao: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
  },
});
