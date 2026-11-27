import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatarNota } from '../utils/formatacao';

export default function CartaoFilme({ titulo, ano, nota, poster, onSelecionar }) {
return (
    <Pressable style={styles.container} onPress={onSelecionar}>
      {poster ? (
        <Image source={{ uri: poster }} style={styles.poster} />
      ) : (
        <View style={styles.semPoster}>
          <Text style={styles.textoSemPoster}>Sem pôster</Text>
        </View>
      )}

      <View style={styles.informacoes}>
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>

        {ano ? <Text style={styles.ano}>{ano}</Text> : null}

        <Text style={styles.nota}>{formatarNota(nota)}</Text>
      </View>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#808080',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 16,
    marginBottom: 14
  },
  poster: {
    width: 70,
    height: 105,
    borderRadius: 3
  },
  semPoster: {
    width: 70,
    height: 105,
    borderRadius: 3,
    backgroundColor: '#D3D3D3',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoSemPoster: {
    fontSize: 12,
    color: '#000000',
    textAlign: 'center'
  },
  informacoes: {
    flex: 1,
    paddingHorizontal: 12
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000'
  },
  ano: {
    fontSize: 14,
    color: '#FF0000',
    marginTop: 4
  },
  nota: {
    fontSize: 15,
    color: '#000000',
    marginTop: 4
  }
});