
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

import Cabecalho from './src/components/Cabecalho';
import Creditos from './src/components/Creditos';
import Carregando from './src/components/Carregando';
import ListaFilmes from './src/components/ListaFilmes';
import backendClient from './src/utils/backendClient';

export default function App() {
  const [emAlta, setEmAlta] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarFilmes = async () => {
      try {
        const result = await backendClient.get('/em-alta');
        setEmAlta(result.data);
        setCarregando(false);
      } catch (erro) {
        console.log(erro);
        setCarregando(false);
        setErro('Não foi possível carregar os filmes. Verifique se o backend está no ar.');
      }
    };

    carregarFilmes();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Cabecalho />

        <View style={styles.conteudo}>
          {carregando ? (
            <Carregando mensagem="Buscando os filmes em alta..." />
          ) : erro ? (
            <Text style={styles.erro}>{erro}</Text>
          ) : (
            <ListaFilmes
              titulo="Em alta nesta semana"
              filmes={emAlta}
            />
          )}
        </View>

        <Creditos />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  conteudo: {
    flex: 1
  },
  erro: {
    color: '#FF0000',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 16,
    marginTop: 20
  }
});
