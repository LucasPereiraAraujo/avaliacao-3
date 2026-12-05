import { View, Text, Image, Button, StyleSheet, Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface Props {
  foto?: string;
  onChange: (uri: string | undefined) => void;
}

export default function SelecionadorFoto({ foto, onChange }: Props) {
  function avisarPermissao(podePerguntarDeNovo: boolean) {
    if (podePerguntarDeNovo) {
      Alert.alert('Permissão negada...', 'Sem a permissão não da pr anexar a foto, mas você pode tentar novamente ok.',);
    } else {
      Alert.alert('Permissão negada', 'Ok, permissão negada duas vezes... abre sua configuração e permita por lá agora', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Abrir configurações', onPress: () => Linking.openSettings() },
      ]);
    }
  }

  async function tirarFoto() {
    try {
      const permissao = await ImagePicker.requestCameraPermissionsAsync();
      if (!permissao.granted) {
        avisarPermissao(permissao.canAskAgain);
        return;
      }
      const resultado = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.5 });
      if (!resultado.canceled) {
        onChange(resultado.assets[0].uri);
      }
    } catch (e) {
      Alert.alert('Câmera indisponível', 'Ops... nao conseguimos abrir sua camera, da uma olhadinha se nao tem nada aberto, ou coisa assim');
    }
  }

  async function escolherDaGaleria() {
    try {
      const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissao.granted) {
        avisarPermissao(permissao.canAskAgain);
        return;
      }
      const resultado = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.5 });
      if (!resultado.canceled) {
        onChange(resultado.assets[0].uri);
      }
    } catch (e) {
      Alert.alert('Galeria indisponível', 'Vixi... nao deu pra acessar sua galeria... verifica rapidinho');
    }
  }

  return (
    <View>
      {foto ? (
        <View>
          <Image source={{ uri: foto }} style={styles.foto} />
          <Button title="Remover foto" color="#888" onPress={() => onChange(undefined)} />
        </View>
      ) : (
        <Text style={styles.semFoto}>Nenhuma foto anexada.</Text>
      )}
      <View style={styles.botoes}>
        <View style={{ flex: 1 }}>
          <Button title="Câmera" onPress={tirarFoto} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Galeria" onPress={escolherDaGaleria} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  foto: { width: '100%', height: 200, borderRadius: 8, marginBottom: 8 },
  semFoto: { color: '#888', marginBottom: 8 },
  botoes: { flexDirection: 'row', gap: 8, marginTop: 8 },
});