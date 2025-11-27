import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_URL } from './service/api'; // <- caminho corrigido

export default function ExpenseListScreen() {
  const [gastos, setGastos] = useState<any[]>([]);

  const carregarGastos = async () => {
    try {
      const response = await fetch(`${API_URL}/gastos`);
      if (!response.ok) {
        console.log('Erro na requisição GET /gastos', response.status);
        return;
      }
      const data = await response.json();
      setGastos(data);
    } catch (error) {
      console.log('Erro ao carregar gastos:', error);
    }
  };

  useEffect(() => {
    carregarGastos();
  }, []);

  const totalGastos = gastos.reduce((total, gasto) => total + (gasto.valor || 0), 0);

  const renderGasto = ({ item }: any) => (
    <View style={styles.itemGasto}>
      <View style={styles.infoGasto}>
        <Text style={styles.descricaoGasto}>{item.nome}</Text>
        <View style={styles.detalhes}>
          <Text style={styles.categoria}>{item.categoria}</Text>
        </View>
      </View>
      <Text style={styles.valorGasto}>R$ {Number(item.valor).toFixed(2).replace('.', ',')}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Meus Gastos</Text>
        <Text style={styles.total}>Total: R$ {totalGastos.toFixed(2).replace('.', ',')}</Text>
      </View>

      <FlatList
        data={gastos}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderGasto}
        style={styles.lista}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listaContent}
      />
    </SafeAreaView>
  );
}

/* -- estilos (use os seus ou cole os existentes) -- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 20, backgroundColor: '#4A90E2' },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  total: { fontSize: 18, color: '#fff', opacity: 0.9 },
  lista: { flex: 1 },
  listaContent: { padding: 20 },
  itemGasto: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoGasto: { flex: 1 },
  descricaoGasto: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 5 },
  detalhes: { flexDirection: 'row', gap: 15 },
  categoria: { fontSize: 12, color: '#4A90E2', fontWeight: '500' },
  valorGasto: { fontSize: 16, fontWeight: 'bold', color: '#F44336' },
});
