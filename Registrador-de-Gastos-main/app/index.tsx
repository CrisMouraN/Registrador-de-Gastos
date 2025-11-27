import * as Network from "expo-network";
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { API_URL } from "./service/api";

export default function Index() {
  
  const [isConnected, setIsConnected] = useState(true);
  const [gastos, setGastos] = useState([]);
  const [gastosMes, setGastosMes] = useState(0);
  const [recentes, setRecentes] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      getUserConnection();
    }, 3000);

    carregarDados();
    return () => clearInterval(interval);
  }, []);

  async function getUserConnection() {
    const connectionState = await Network.getNetworkStateAsync();
    setIsConnected(connectionState.isConnected!);
  }

  async function carregarDados() {
    try {
      const response = await fetch(`${API_URL}/gastos`);
      const data = await response.json();

      setGastos(data);

      
      const totalMes = data.reduce((sum, item) => sum + item.valor, 0);
      setGastosMes(totalMes);

      
      const ultimos = data.slice(-3).reverse();
      setRecentes(ultimos);

    } catch (error) {
      console.log("Erro ao carregar dados:", error);
    }
  }

  if (!isConnected) {
    return (
      <SafeAreaView style={styles.containerCentro}>
        <Text style={styles.textoSemConexao}>
          Sem conexão disponível! Verificando conexão novamente em instantes...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Meus Gastos</Text>
          <Text style={styles.mes}>Novembro 2025</Text>
        </View>

        <View style={styles.cardSaldo}>
          <Text style={styles.labelSaldo}>Saldo Atual</Text>
          <Text style={styles.valorSaldo}>
            R$ {(1650).toFixed(2).replace(".", ",")}
          </Text>

          <Text style={styles.labelGastos}>Gastos do Mês</Text>
          <Text style={styles.valorGastos}>
            R$ {gastosMes.toFixed(2).replace(".", ",")}
          </Text>
        </View>

        <View style={styles.botoes}>
          <TouchableOpacity style={[styles.botao, styles.botaoReceita]}>
            <Link href={"/statistics"}>
              <Text style={styles.textoBotao}>Geral</Text>
            </Link>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.botaoGasto]}>
            <Link href={"/expenseslist"}>
              <Text style={styles.textoBotao}>Gastos</Text>
            </Link>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.botaoListagem]}>
            <Link href="/addexpenses">
              <Text style={styles.textoBotao}>Adicionar Gasto</Text>
            </Link>
          </TouchableOpacity>
        </View>

        <View style={styles.secaoGastos}>
          <Text style={styles.tituloSecao}>Gastos Recentes</Text>

          {recentes.length === 0 ? (
            <Text style={{ color: "#999" }}>Nenhum gasto registrado.</Text>
          ) : (
            recentes.map((gasto) => (
              <View key={gasto.id} style={styles.itemGasto}>
                <Text style={styles.descricaoGasto}>{gasto.nome}</Text>
                <Text style={styles.valorGastoItem}>
                  R$ {gasto.valor.toFixed(2).replace(".", ",")}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  containerCentro: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  textoSemConexao: {
    color: "#4A90E2",
    textAlign: "center",
    fontSize: 25,
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  mes: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  cardSaldo: {
    backgroundColor: "#4A90E2",
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
  },
  labelSaldo: {
    color: "#fff",
    fontSize: 16,
    opacity: 0.9,
  },
  valorSaldo: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 15,
  },
  labelGastos: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.8,
  },
  valorGastos: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  botoes: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 30,
  },
  botao: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoReceita: {
    backgroundColor: "#4CAF50",
  },
  botaoGasto: {
    backgroundColor: "#F44336",
  },
  botaoListagem: {
    backgroundColor: "#00a6f4",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secaoGastos: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  itemGasto: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    justifyContent: "space-between",
  },
  descricaoGasto: {
    fontSize: 16,
    color: "#333",
  },
  valorGastoItem: {
    fontSize: 16,
    fontWeight: "600",
    color: "#F44336",
  },
});
