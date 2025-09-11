import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExpenseListScreen() {
  
  const gastos = [
    { id: 1, descricao: 'Supermercado Extra', valor: 245.80, categoria: 'Alimentação', data: '08/09/2025' },
    { id: 2, descricao: 'Posto Shell', valor: 120.00, categoria: 'Transporte', data: '07/09/2025' },
    { id: 3, descricao: 'Farmácia', valor: 67.90, categoria: 'Saúde', data: '06/09/2025' },
    { id: 4, descricao: 'Netflix', valor: 29.90, categoria: 'Lazer', data: '05/09/2025' },
    { id: 5, descricao: 'Conta de Luz', valor: 189.50, categoria: 'Contas', data: '05/09/2025' },
    { id: 6, descricao: 'Restaurante', valor: 78.00, categoria: 'Alimentação', data: '04/09/2025' },
    { id: 7, descricao: 'Uber', valor: 25.50, categoria: 'Transporte', data: '03/09/2025' },
    { id: 8, descricao: 'Cinema', valor: 32.00, categoria: 'Lazer', data: '02/09/2025' },
  ];

  
  const totalGastos = gastos.reduce((total, gasto) => total + gasto.valor, 0);

  const renderGasto = ({ item }: any) => (
    <View style={styles.itemGasto}>
      <View style={styles.infoGasto}>
        <Text style={styles.descricaoGasto}>{item.descricao}</Text>
        <View style={styles.detalhes}>
          <Text style={styles.categoria}>{item.categoria}</Text>
          <Text style={styles.data}>{item.data}</Text>
        </View>
      </View>
      <Text style={styles.valorGasto}>
        R$ {item.valor.toFixed(2).replace('.', ',')}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Meus Gastos</Text>
        <Text style={styles.total}>
          Total: R$ {totalGastos.toFixed(2).replace('.', ',')}
        </Text>
      </View>

      

      
      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderGasto}
        style={styles.lista}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listaContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#4A90E2',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  total: {
    fontSize: 18,
    color: '#fff',
    opacity: 0.9,
  },
  filtros: {
    paddingVertical: 15,
    paddingLeft: 20,
  },
  filtro: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filtroAtivo: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  textoFiltro: {
    color: '#666',
    fontSize: 14,
  },
  textoFiltroAtivo: {
    color: '#fff',
    fontWeight: '600',
  },
  lista: {
    flex: 1,
  },
  listaContent: {
    padding: 20,
  },
  itemGasto: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoGasto: {
    flex: 1,
  },
  descricaoGasto: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  detalhes: {
    flexDirection: 'row',
    gap: 15,
  },
  categoria: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '500',
  },
  data: {
    fontSize: 12,
    color: '#666',
  },
  valorGasto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F44336',
  },
});