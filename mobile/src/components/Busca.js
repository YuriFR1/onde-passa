import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Busca({ termo, onTermoAlterado, onBuscar, onLimpar }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.campo}
        value={termo}
        onChangeText={onTermoAlterado}
        placeholder="Digite o título de um filme"
      />

      {termo !== '' ? (
        <Pressable style={styles.botaoLimpar} onPress={onLimpar}>
          <Text style={styles.textoLimpar}>✕</Text>
        </Pressable>
      ) : null}

      <Pressable style={styles.botaoBuscar} onPress={onBuscar}>
        <Text style={styles.textoBuscar}>Buscar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 15
  },
  campo: {
    flex: 1,
    backgroundColor: '#DDDDDD',
    color: '#000000',
    fontSize: 15,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 5
  },
  botaoLimpar: {
    backgroundColor: '#FF0000',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 5,
    marginLeft: 7
  },
  textoLimpar: {
    color: '#000000',
    fontSize: 15
  },
  botaoBuscar: {
    backgroundColor: '#000000',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 5,
    marginLeft: 7
  },
  textoBuscar: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold'
  }
});