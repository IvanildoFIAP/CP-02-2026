import { db } from "@/services/firebase";
import {
  collection,
  onSnapshot,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

type Aluno = {
  id: string;
  nome: string;
};

export default function Alunos() {
  const router = useRouter();
  const [alunos, setAlunos] = useState<Aluno[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "alunos"), (snapshot) => {
      const lista: Aluno[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        nome: doc.data().nome,
      }));
      setAlunos(lista);
    });

    return () => unsubscribe();
  }, []);

  const confirmarRemocao = (aluno: Aluno) => {
  if (confirm(`Tem certeza que deseja remover ${aluno.nome}?`)) {
    removerAluno(aluno.id);
  }
};

  const removerAluno = async (id: string) => {
    try {
      await deleteDoc(doc(db, "alunos", id));
    } catch (error: any) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível remover o aluno.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alunos</Text>

      <FlatList
        data={alunos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.alunoRow}>
            <TouchableOpacity
              style={styles.alunoNome}
              onPress={() =>
                router.push({
                  pathname: "./checkpoints",
                  params: { alunoId: item.id, alunoNome: item.nome },
                })
              }
            >
              <Text style={styles.alunoText}>{item.nome}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => confirmarRemocao(item)}>
              <Text style={styles.remover}>X</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum aluno cadastrado.</Text>
        }
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Cadastrar"
          onPress={() => router.push("./cadastrarAluno")}
        />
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 40,
    color: "#333",
  },
  alunoRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  alunoNome: {
    flex: 1,
  },
  alunoText: {
    fontSize: 16,
    color: "#333",
  },
  remover: {
    fontSize: 16,
    color: "#c62828",
    fontWeight: "bold",
    paddingHorizontal: 8,
  },
  vazio: {
    textAlign: "center",
    color: "#999",
    marginTop: 30,
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 16,
  },
});