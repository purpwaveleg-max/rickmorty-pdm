import { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Lista() {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    // chamada à api, só a primeira página da lista
    fetch('https://rickandmortyapi.com/api/character')
      .then((resposta) => resposta.json())
      .then((json) => {
        setPersonagens(json.results);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, []);

  function abrirDetalhe(id) {
    router.push({ pathname: '/detalhe', params: { id: id } });
  }

  if (carregando) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.texto_aviso}>Carregando...</Text>
      </SafeAreaView>
    );
  }

  if (erro) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.texto_aviso}>Não foi possível carregar a lista.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={personagens}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable style={styles.item} onPress={() => abrirDetalhe(item.id)}>
            <Image source={{ uri: item.image }} style={styles.imagem} />
            <Text style={styles.texto_nome}>{item.name}</Text>
          </Pressable>
        )}
      />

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
  texto_aviso: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 32,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
  },
  imagem: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  texto_nome: {
    fontSize: 18,
  },
  botao: {
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  texto_botao: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
  },
});
