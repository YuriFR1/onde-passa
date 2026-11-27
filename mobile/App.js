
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
import Busca from './src/components/Busca';
import DetalhesFilme from './src/components/DetalhesFilme';
import backendClient from './src/utils/backendClient';

export default function App() {
  const [emAlta, setEmAlta] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const [termo, setTermo] = useState('');
  const [termoBuscado, setTermoBuscado] = useState('');
  const [resultados, setResultados] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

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

  useEffect(() => {
  const busca = termo.trim();

  setBuscando(false);

  if (busca === '') {
    setResultados(null);
    setErro(null);
    return;
  }

  if (busca.length < 3) {
    return;
  }

  let ativa = true;

  const id = setTimeout(async () => {
    setBuscando(true);
    setErro(null);

    try {
      const result = await backendClient.get('/filmes', {
        params: {
          busca: busca
        }
      });

      if (!ativa) return;

      setResultados(result.data);
      setTermoBuscado(busca);
      setErro(null);
    } catch (erro) {
      if (!ativa) return;

      console.log(erro);

      if (erro.response && erro.response.data && erro.response.data.mensagem) {
        setErro(erro.response.data.mensagem);
      } else {
        setErro('Não foi possível buscar os filmes.');
      }
    }

    setBuscando(false);
  }, 600);

  return () => {
    clearTimeout(id);
    ativa = false;
  };
}, [termo]);

const onLimpar = () => {
setTermo('');
};

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Cabecalho />

        {filmeSelecionado === null ? (
          <View style={styles.conteudo}>
            <Busca
              termo={termo}
              onTermoAlterado={setTermo}
              onLimpar={onLimpar}
              buscando={buscando}
            />

            <View style={styles.conteudo}>
              {carregando ? (
                <Carregando mensagem="Buscando os filmes em alta..." />
              ) : erro ? (
                <Text style={styles.erro}>{erro}</Text>
              ) : resultados === null ? (
                <ListaFilmes
                  titulo="Em alta nesta semana"
                  filmes={emAlta}
                  onSelecionar={setFilmeSelecionado}
                />
              ) : resultados.length === 0 ? (
                <Text style={styles.semResultados}>
                  {`Nenhum filme encontrado para “${termoBuscado}”.`}
                </Text>
              ) : (
                <ListaFilmes
                  titulo={`Resultados para “${termoBuscado}”`}
                  filmes={resultados}
                  onSelecionar={setFilmeSelecionado}
                />
              )}
            </View>
          </View>
        ) : (
          <DetalhesFilme
            id={filmeSelecionado}
            onVoltar={() => setFilmeSelecionado(null)}
          />
        )}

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
    fontSize: 19,
    textAlign: 'center',
    paddingHorizontal: 19,
    marginTop: 40
  },
  semResultados: {
    color: '#000000',
    fontSize: 19,
    textAlign: 'center',
    paddingHorizontal: 19,
    marginTop: 40
  }
});
