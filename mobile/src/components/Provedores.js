
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Provedores({ titulo, provedores }) {
  if (provedores.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>

      <ScrollView horizontal>
        {provedores.map((provedor) => (
          <View key={provedor.nome} style={styles.provedor}>
            <Image
              source={{ uri: provedor.logo }}
              style={styles.logo}
            />

            <Text style={styles.nome} numberOfLines={2}>
              {provedor.nome}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8
  },
  provedor: {
    width: 80,
    alignItems: 'center',
    paddingHorizontal: 5
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 3
  },
  nome: {
    fontSize: 11,
    color: '#000000',
    textAlign: 'center',
    marginTop: 4
  }
});
