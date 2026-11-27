
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Carregando({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#FF0000" />
      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  mensagem: {
    fontSize: 16,
    color: '#000000',
    marginTop: 12
  }
});
