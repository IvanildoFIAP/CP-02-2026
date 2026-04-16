import { db } from "@/services/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Checkpoints() {
  const router = useRouter();
  const { alunoId, alunoNome } = useLocalSearchParams();

  const [cp1, setCp1] = useState("");
  const [cp2, setCp2] = useState("");
  const [cp3, setCp3] = useState("");

  const calcularMedia = (): number | null => {
    const n1 = parseFloat(cp1.replace(",", "."));
    const n2 = parseFloat(cp2.replace(",", "."));
    const n3 = parseFloat(cp3.replace(",", "."));

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) return null;
    return (n1 + n2 + n3) / 3;
  };

  const media = calcularMedia();

  const salvar = async () => {
    if (media === null) {
      router.push({
        pathname: "./cpErro",
        params: { error: "Preencha todos os CheckPoints com valores numéricos válidos." },
      });
      return;
    }

    const n1 = parseFloat(cp1.replace(",", "."));
    const n2 = parseFloat(cp2.replace(",", "."));
    const n3 = parseFloat(cp3.replace(",", "."));

    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
      router.push({
        pathname: "./cpErro",
        params: { error: "As notas devem estar entre 0 e 10." },
      });
      return;
    }

    try {
      await setDoc(doc(db, "alunos", alunoId as string), {
        nome: alunoNome,
        cp1: n1,
        cp2: n2,
        cp3: n3,
        media: parseFloat(media.toFixed(2)),
      }, { merge: true });

      router.push({
        pathname: "./cpSucesso",
        params: {
          alunoNome,
          media: media.toFixed(2),
        },
      });
    } catch (error: any) {
      console.log(error);

      router.push({
        pathname: "./cpErro",
        params: { error: error.message },
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="← Voltar" onPress={() => router.back()} />
      </View>

      <Text style={styles.title}>Check Points</Text>
      <Text style={styles.subtitle}>{alunoNome}</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite CP1"
        keyboardType="numeric"
        onChangeText={(text) => setCp1(text)}
        value={cp1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite CP2"
        keyboardType="numeric"
        onChangeText={(text) => setCp2(text)}
        value={cp2}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite CP3"
        keyboardType="numeric"
        onChangeText={(text) => setCp3(text)}
        value={cp3}
      />

      <Text style={styles.media}>
        Média: {media !== null ? media.toFixed(2) : "-"}
      </Text>

      <View style={styles.buttonContainer}>
        <Button title="Salvar" onPress={salvar} />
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
    color: "#333",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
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
  media: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1976d2",
    marginVertical: 10,
  },
  buttonContainer: {
    marginTop: 8,
  },
});