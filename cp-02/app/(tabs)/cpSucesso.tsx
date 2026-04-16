import { View, Text, Button, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function CpSucesso() {
  const { alunoNome, media } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notas salvas com sucesso!</Text>

      <Text style={styles.label}>Aluno:</Text>
      <Text style={styles.valor}>{alunoNome}</Text>

      <Text style={styles.label}>Média:</Text>
      <Text style={styles.valor}>{media}</Text>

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
    marginTop: 10,
  },
  valor: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginTop: 4,
  },
  button: {
    marginTop: 20,
  },
});