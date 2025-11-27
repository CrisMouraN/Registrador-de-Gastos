import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_URL } from './service/api';

export default function AddExpenseScreen({ navigation }: any) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');

  const categorias = [
    'Alimentação',
    'Transporte',
    'Saúde',
    'Lazer',
    'Contas',
    'Outros'
  ];

  const salvarGasto = async () => {
    if (!descricao || !valor || !categoria) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      const body = {
        nome: descricao,
        valor: parseFloat(String(valor).replace(',', '.')),
        categoria,
      };

      console.log('Enviando gasto:', body);

      const response = await fetch(`${API_URL}/gastos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const text = await response.text();
        console.log('Resposta não OK:', response.status, text);
        throw new Error('Erro ao salvar gasto');
      }

      Alert.alert('Sucesso', 'Gasto adicionado!', [
        { text: 'OK', onPress: () => {
            setDescricao('');
            setValor('');
            setCategoria('');
            if (navigation && navigation.goBack) navigation.goBack();
          }
        }
      ]);
    } catch (err) {
      console.log('Erro ao salvar gasto:', err);
      Alert.alert('Erro', 'Não foi possível salvar o gasto');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.titulo}>Adicionar Gasto</Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={styles.input}
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Ex: Supermercado"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Valor (R$)</Text>
          <TextInput
            style={styles.input}
            value={valor}
            onChangeText={setValor}
            placeholder="0,00"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Categoria</Text>
          <View style={styles.categorias}>
            {categorias.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.botaoCategoria,
                  categoria === cat && styles.categoriaSelecionada
                ]}
                onPress={() => setCategoria(cat)}
              >
                <Text style={[
                  styles.textoCategoria,
                  categoria === cat && styles.textoCategoriaSelecionada
                ]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.botoes}>
          <TouchableOpacity style={styles.botaoSalvar} onPress={salvarGasto}>
            <Text style={styles.textoBotaoSalvar}>Salvar Gasto</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoCancelar} onPress={() => {
            setDescricao(''); setValor(''); setCategoria('');
            if (navigation && navigation.goBack) navigation.goBack();
          }}>
            <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* -- estilos (pode colar os mesmos que já tinha) -- */
const styles = StyleSheet.create({
  /* ... copiei seu styles do original ... */
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 30, textAlign: 'center' },
  campo: { marginBottom: 25 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: { backgroundColor: '#fff', borderRadius: 8, padding: 15, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  categorias: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  botaoCategoria: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  categoriaSelecionada: { backgroundColor: '#4A90E2', borderColor: '#4A90E2' },
  textoCategoria: { color: '#666', fontSize: 14 },
  textoCategoriaSelecionada: { color: '#fff', fontWeight: '600' },
  botoes: { marginTop: 30, gap: 15 },
  botaoSalvar: { backgroundColor: '#F44336', borderRadius: 10, padding: 15, alignItems: 'center' },
  textoBotaoSalvar: { color: '#fff', fontSize: 16, fontWeight: '600' },
  botaoCancelar: { backgroundColor: 'transparent', borderRadius: 10, padding: 15, alignItems: 'center', borderWidth: 1, borderColor: '#ddd' },
  textoBotaoCancelar: { color: '#666', fontSize: 16 },
});
