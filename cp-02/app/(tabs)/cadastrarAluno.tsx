import { db } from "@/services/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function CadastrarAluno() {
  const router = useRouter();
  const [nome, setNome] = useState("");

  const criar = async () => {
    if (!nome.trim()) {
      router.push({
        pathname: "./alunoErro",
        params: { error: "O nome do aluno não pode estar vazio." },
      });
      return;
    }

    try {
      await addDoc(collection(db, "alunos"), { nome: nome.trim() });

      router.push({
        pathname: "./alunoSucesso",
        params: { nome: nome.trim() },
      });
    } catch (error: any) {
      console.log(error);

      router.push({
        pathname: "./alunoErro",
        params: { error: error.message },
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="← Voltar" onPress={() => router.back()} />
      </View>

      <Text style={styles.title}>Cadastrar Aluno</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        onChangeText={(text) => setNome(text)}
        value={nome}
      />

      <View style={styles.buttonContainer}>
        <Button title="Criar" onPress={criar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#f5f5f5",
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 8,
  },
});