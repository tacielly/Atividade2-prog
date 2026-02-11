import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image} from 'react-native';


export default function App() {

 const [text, onChangeText] = React.useState('Useless Text');
  const [number, onChangeNumber] = React.useState('');

  return (
    <View style={styles.container}>


      <Image
        style={styles.logo}
        source={{
          uri: 'https://www.pngarts.com/files/5/User-Avatar-PNG-Transparent-Image.png'
        }}
      />
  
      
      <Text>login</Text>
    
      <Text>Email</Text>
     <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={text}
        />
        <Text>Senha</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
          placeholder="useless placeholder"
          keyboardType="numeric"
        />
       <Button
          title="logar-se"
      color="#f194ff"
        />
        <Button
          title="cadastrar-se"
         color="#f194ff"
        />
  <Text> ESqueceu a Senha</Text>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  logo: {
    width: 200,
    height: 200,
  },
});
