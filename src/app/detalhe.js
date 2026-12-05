import { useState, useEffect } from 'react';
import { Text, Image, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';

export default function Detalhe() {
  const params = useLocalSearchParams();
  const [personagem, setPersonagem] = useState(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    // chamada à api com o id que veio da lista
    fetch('https://rickandmortyapi.com/api/character/' + params.id)
      .then((resposta) => resposta.json())
      .then((json) => setPersonagem(json))
      .catch(() => setErro(true));
  }, [params.id]);

  if (erro) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.texto_aviso}>Não foi possível carregar o personagem.</Text>
      </SafeAreaView>
    );
  }

  if (personagem === null) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.texto_aviso}>Carregando...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Image source={{ uri: personagem.image }} style={styles.imagem} />
      <Text style={styles.titulo}>{personagem.name}</Text>
      <Text style={styles.texto}>Status: {personagem.status}</Text>
      <Text style={styles.texto}>Espécie: {personagem.species}</Text>
      <Text style={styles.texto}>Gênero: {personagem.gender}</Text>
      <Text style={styles.texto}>Origem: {personagem.origin.name}</Text>
      <Text style={styles.texto}>Local atual: {personagem.location.name}</Text>
      <Text style={styles.texto}>Episódios: {personagem.episode.length}</Text>

      <Pressable style={styles.botao} onPress={() => router.navigate('/')}>
        <Text style={styles.texto_botao}>Voltar ao início</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  texto_aviso: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 32,
  },
  imagem: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginVertical: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  texto: {
    fontSize: 18,
    marginVertical: 4,
  },
  botao: {
    width: 200,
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
