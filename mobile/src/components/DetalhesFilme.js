import { useEffect, useState } from 'react';
import {
Image,
Pressable,
ScrollView,
StyleSheet,
Text,
View
} from 'react-native';

import Carregando from './Carregando';
import backendClient from '../utils/backendClient';
import { formatarNota, formatarDuracao } from '../utils/formatacao';

const formatarInformacoes = (filme) => {
  let informacoes = filme.ano ? filme.ano : '';
  const duracao = formatarDuracao(filme.duracao);

  if (duracao) {
    informacoes = informacoes ? `${informacoes} ·   ${duracao}` : duracao;
  }

  for (const genero of filme.generos) {
    informacoes = informacoes ? `${informacoes} ·  ${genero}` : genero;
  }

  return informacoes;
};

export default function DetalhesFilme({ id, onVoltar }) {
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarDetalhes = async () => {
      setCarregando(true);
      setErro(null);

      try {
        const result = await backendClient.get('/filme', {
          params: {
            id: id
          }
        });

        setFilme(result.data);
      } catch (erro) {
        console.log(erro);

        if (erro.response && erro.response.data && erro.response.data.mensagem) {
          setErro(erro.response.data.mensagem);
        } else {
          setErro('Não foi possível carregar os detalhes.');
        }
      }

      setCarregando(false);
    };

    carregarDetalhes();
  }, [id]);

  return (
    <View style={styles.container}>
      <View style={styles.areaVoltar}>
        <Pressable style={styles.botaoVoltar} onPress={onVoltar}>
          <Text style={styles.textoVoltar}>‹ Voltar</Text>
        </Pressable>
      </View>

      {carregando ? (
        <Carregando mensagem="Carregando os detalhes..." />
      ) : erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : (
        <ScrollView style={styles.rolagem}>
          {filme.fundo ? (
            <Image
              source={{ uri: filme.fundo }}
              style={styles.fundo}
            />
          ) : null}

          <View style={styles.detalhes}>
            {filme.poster ? (
              <Image
                source={{ uri: filme.poster }}
                style={styles.poster}
              />
            ) : (
              <View style={styles.semPoster}>
                <Text style={styles.textoSemPoster}>Sem pôster</Text>
              </View>
            )}

            <View style={styles.informacoes}>
              <Text style={styles.titulo}>{filme.titulo}</Text>

              
              <Text style={styles.nota}>
                {formatarNota(filme.nota)}
            

                <Text style={styles.linhaInformacoes}>
                {formatarInformacoes(filme)}

                </Text>

              </Text>
            </View>
          </View>

          <View style={styles.sinopse}>
            <Text style={styles.tituloSecao}>Sinopse</Text>

            <Text style={styles.textoSinopse}>
              {filme.sinopse ? filme.sinopse : 'Sinopse indisponível.'}
            </Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  areaVoltar: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'flex-start'
  },
  botaoVoltar: {
    backgroundColor: '#000000',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 3
  },
  textoVoltar: {
    fontSize: 16,
    color: '#FFFFFF'
  },
  rolagem: {
    flex: 1
  },
  fundo: {
    width: '100%',
    height: 180
  },
  detalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 3
  },
  semPoster: {
    width: 500,
    height: 100,
    borderRadius: 6,
    backgroundColor: '#D3D3D3',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoSemPoster: {
    fontSize: 10,
    color: '#000000',
    textAlign: 'center'
  },
  informacoes: {
    flex: 1,
    paddingHorizontal: 12
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000'
  },
  linhaInformacoes: {
    fontSize: 15,
    color: '#555555',
    marginTop: 10
  },
  nota: {
    fontSize: 18,
    color: '#000000',
    marginTop: 6
  },
  sinopse: {
    paddingHorizontal: 16,
    paddingVertical: 16
  },
  tituloSecao: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8
  },
  textoSinopse: {
    fontSize: 14,
    color: '#000000'
  },
  erro: {
    fontSize: 16,
    color: '#FF0000',
    textAlign: 'center',
    paddingHorizontal: 16,
    marginTop: 20
  }
});