import { View, Text, Button, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function AlunoSucesso() {
  const { nome } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aluno cadastrado com sucesso!</Text>

      <Text style={styles.label}>Nome:</Text>
      <Text style={styles.nome}>{nome}</Text>

      <View style={styles.button}>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2e7d32",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    color: "#555",
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 5,
    color: "#333",
  },
  button: {
    marginTop: 20,
  },
});