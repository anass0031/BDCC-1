import React, { useState } from "react";
import {
  Text,
  Image,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
  Alert,
} from "react-native";

export default function ProfilStatique() {
  const [var1, setVar1] = useState();
  const [var2, setVar2] = useState();
  const [imc, setImc] = useState(null);
  const [imageSource, setImageSource] = useState(null);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>For II-Master BDCC 1</Text>
      <Image source={require("./assets/imc.png")} style={styles.image} />
      <View  style={styles.inputs}>
      <Text style={styles.inputText}>Poids :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre poids"
        keyboardType="numeric"
        value={var1}
        onChangeText={setVar1}
      />
      <Text style={styles.inputText}> KG </Text>
      </View>
      <View style={styles.inputs}>
      <Text style={styles.inputText}>Taille :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre taille"
        keyboardType="numeric"
        value={var2}
        onChangeText={setVar2}
      />
      <Text style={styles.inputText}> CM </Text>
      </View>
      <Text>{"\n"}</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button}
          onPress={() => {
            const poids = parseFloat(var1);
            const taille = parseFloat(var2) / 100;

            if (poids > 0 && taille > 0) {
              const resultatIMC = poids / (taille * taille);
              setImc(resultatIMC);
              if (resultatIMC < 18.5) {
                setImageSource(require("./assets/maigre.png"));
              } else if (resultatIMC < 25) {
                setImageSource(require("./assets/normal.png"));
              } else if (resultatIMC < 30) {
                setImageSource(require("./assets/surpoids.png"));
              } else if (resultatIMC < 40) {
                setImageSource(require("./assets/obese.png"));
              } else {
                setImageSource(require("./assets/t_obese.png"));
              }
            } else {
              Alert.alert(
                "Entrée invalide, Veuillez entrer un poids et une taille valides."
              );
            }
          }}
        ><Text style={styles.buttonText}>Calculer IMC</Text></Pressable>
      </View>

      {imc !== null && (
        <>
          <Text style={styles.resultText}>
            Votre IMC est de {imc.toFixed(2)}
          </Text>
          <Image source={imageSource} style={styles.resultImage} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  image: {
    width: 200,
    height: 150,
    marginTop: 30,
    resizeMode: "contain",
    marginBottom: 10,
  },
  input: {
    width : "70%",
    borderBottomWidth: 1,
    padding: 10,
    marginBottom: 20,
  },
  inputText:{
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputs:{
    width:"100%",
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  buttonContainer: {
    width: "100%",
    marginBottom: 10,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#7f4cafff', 
    padding:10,
    width:"70%",
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  resultText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  resultImage: {
    width: 150,
    height: 200,
    resizeMode: "contain",
    marginTop: 20,
  },
});
