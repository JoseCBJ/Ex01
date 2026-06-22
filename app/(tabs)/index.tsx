import { useState } from "react";
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from "react-native";

export default function Setor(){
  const [setor, setSetor] = useState<string>();
  const [mensagem, setMensagem] = useState<string>();

  const verificarAcesso = () =>{
    if(setor==='TI'){
      setMensagem('Acesso permitido ao servidor!');
    }
    else{
      setMensagem('Acesso negado');
    }
  };

  const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
    },
  });

  return(
    <View style={styles.container}>
      <Text>Digite o setor</Text>
      <TextInput
        placeholder="Digite aqui o seu setor"
        onChangeText={setSetor}
        value={setor} 
      />
      <TouchableOpacity onPress={verificarAcesso}>
        <Text>Verificar nivel de acesso</Text>
      </TouchableOpacity>  
      <Text>{mensagem}</Text>
    </View>
  );

  
}