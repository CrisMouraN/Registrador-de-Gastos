import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StatsScreen() {
  const [periodoSelecionado, setPeriodoSelecionado] = useState('Este Mês');
  
  const periodos = ['Esta Semana', 'Este Mês', 'Últimos 3 Meses'];
  
  const estatisticas = {
    totalGastos: 2847.60,
    totalReceitas: 5500.00,
    economia: 2652.40,
    maiorGasto: { descricao: 'Supermercado Extra', valor: 245.80 },
    mediaGastos: 142.38,
    gastosCategoria: [
      { categoria: 'Alimentação', valor: 890.50, porcentagem: 31, cor: '#FF6B6B' },
      { categoria: 'Transporte', valor: 680.20, porcentagem: 24, cor: '#4ECDC4' },
      { categoria: 'Contas', valor: 590.90, porcentagem: 21, cor: '#45B7D1' },
      { categoria: 'Saúde', valor: 380.00, porcentagem: 13, cor: '#96CEB4' },
      { categoria: 'Lazer', valor: 306.00, porcentagem: 11, cor: '#FFEAA7' },
    ]
  };

  const CardEstatistica = ({ titulo, valor, cor, isValor = false }: any) => (
    <View style={[styles.cardEstat, { borderLeftColor: cor }]}>
      <Text style={styles.tituloCard}>{titulo}</Text>
      <Text style={[styles.valorCard, { color: cor }]}>
        {isValor ? `R$ ${valor.toFixed(2).replace('.', ',')}` : valor}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.titulo}>Estatísticas</Text>

        
        <View style={styles.seletorPeriodo}>
          {periodos.map((periodo) => (
            <TouchableOpacity
              key={periodo}
              style={[
                styles.botaoPeriodo,
                periodoSelecionado === periodo && styles.periodoAtivo
              ]}
              onPress={() => setPeriodoSelecionado(periodo)}
            >
              <Text style={[
                styles.textoPeriodo,
                periodoSelecionado === periodo && styles.textoPeriodoAtivo
              ]}>
                {periodo}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        
        <View style={styles.resumo}>
          <CardEstatistica 
            titulo="Total de Gastos" 
            valor={estatisticas.totalGastos} 
            cor="#F44336" 
            isValor={true}
          />
          <CardEstatistica 
            titulo="Total de Receitas" 
            valor={estatisticas.totalReceitas} 
            cor="#4CAF50" 
            isValor={true}
          />
          <CardEstatistica 
            titulo="Economia" 
            valor={estatisticas.economia} 
            cor="#4A90E2" 
            isValor={true}
          />
          <CardEstatistica 
            titulo="Média de Gastos" 
            valor={estatisticas.mediaGastos} 
            cor="#FF9800" 
            isValor={true}
          />
        </View>

        
        <View style={styles.secao}>
          <Text style={styles.tituloSecao}>Maior Gasto do Período</Text>
          <View style={styles.maiorGasto}>
            <Text style={styles.descricaoMaiorGasto}>{estatisticas.maiorGasto.descricao}</Text>
            <Text style={styles.valorMaiorGasto}>
              R$ {estatisticas.maiorGasto.valor.toFixed(2).replace('.', ',')}
            </Text>
          </View>
        </View>

        
        <View style={styles.secao}>
          <Text style={styles.tituloSecao}>Gastos por Categoria</Text>
          {estatisticas.gastosCategoria.map((item, index) => (
            <View key={index} style={styles.itemCategoria}>
              <View style={styles.infoCategoria}>
                <View style={[styles.corCategoria, { backgroundColor: item.cor }]} />
                <Text style={styles.nomeCategoria}>{item.categoria}</Text>
              </View>
              <View style={styles.valoresCategoria}>
                <Text style={styles.valorCategoria}>
                  R$ {item.valor.toFixed(2).replace('.', ',')}
                </Text>
                <Text style={styles.porcentagemCategoria}>{item.porcentagem}%</Text>
              </View>
              <View style={styles.barraProgresso}>
                <View 
                  style={[
                    styles.preenchimentoBarra, 
                    { width: `${item.porcentagem}%`, backgroundColor: item.cor }
                  ]} 
                />
              </View>
            </View>
          ))}
        </View>

        
        <View style={styles.secao}>
          <Text style={styles.tituloSecao}>Meta do Mês</Text>
          <View style={styles.meta}>
            <Text style={styles.textoMeta}>Limite: R$ 3.000,00</Text>
            <Text style={styles.textoMeta}>
              Restante: R$ {(3000 - estatisticas.totalGastos).toFixed(2).replace('.', ',')}
            </Text>
            <View style={styles.barraProgresso}>
              <View 
                style={[
                  styles.preenchimentoBarra, 
                  { 
                    width: `${(estatisticas.totalGastos / 3000) * 100}%`, 
                    backgroundColor: estatisticas.totalGastos > 3000 ? '#F44336' : '#4CAF50'
                  }
                ]} 
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  seletorPeriodo: {
    flexDirection: 'row',
    marginBottom: 25,
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 5,
  },
  botaoPeriodo: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  periodoAtivo: {
    backgroundColor: '#4A90E2',
  },
  textoPeriodo: {
    color: '#666',
    fontSize: 14,
  },
  textoPeriodoAtivo: {
    color: '#fff',
    fontWeight: '600',
  },
  resumo: {
    marginBottom: 25,
  },
  cardEstat: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tituloCard: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  valorCard: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  secao: {
    marginBottom: 25,
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  maiorGasto: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  descricaoMaiorGasto: {
    fontSize: 16,
    color: '#333',
  },
  valorMaiorGasto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F44336',
  },
  itemCategoria: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  corCategoria: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  nomeCategoria: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  valoresCategoria: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  valorCategoria: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  porcentagemCategoria: {
    fontSize: 14,
    color: '#666',
  },
  barraProgresso: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
  },
  preenchimentoBarra: {
    height: '100%',
    borderRadius: 3,
  },
  meta: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  textoMeta: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
});