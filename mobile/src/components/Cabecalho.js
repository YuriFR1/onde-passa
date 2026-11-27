
import { StyleSheet, Text, View } from 'react-native';

export default function Cabecalho() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>OndePassa 🍿</Text>
      <Text style={styles.subtitulo}>
        Descubra onde assistir qualquer filme
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 12
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0000'
  },
  subtitulo: {
    fontSize: 16,
    color: '#000000',
    marginTop: 1
  }
});
