
import { StyleSheet, Text, View } from 'react-native';

export default function Creditos() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 8
  },
  texto: {
    fontSize: 9,
    color: '#808080',
    textAlign: 'center'
  }
});
