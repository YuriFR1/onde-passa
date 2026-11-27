import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Busca({ termo, onTermoAlterado, onLimpar, buscando }) {
const tamanho = termo.trim().length;

  return (
    <View style={styles.container}>
    <View style={styles.linha}>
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

        {buscando ? (
          <ActivityIndicator size="small" color="#FF0000" />
        ) : null}
      </View>

      {tamanho > 0 && tamanho < 3 ? (
        <Text style={styles.dica}>
          Digite pelo menos 3 letras.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    marginBottom: 15
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center'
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
  dica: {
    color: '#808080',
    fontSize: 12,
    marginTop: 5
  }
});