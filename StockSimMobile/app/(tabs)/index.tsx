import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';

export default function HomeScreen() {

  const [stocks, setStocks] = useState([]);

  const fetchStocks = async () => {

    try {

      const response = await fetch(
        'http://192.168.29.117/api/Stock'
      );

      const data = await response.json();

      setStocks(data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchStocks();

  }, []);

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        📈 Stock Market Simulator
      </Text>

      <FlatList
        data={stocks}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (

          <View style={styles.card}>

            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              ₹ {item.price}
            </Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>
                Buy
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#081229',
    paddingTop: 60,
    paddingHorizontal: 20
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  card: {
    backgroundColor: '#13203a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15
  },

  name: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },

  price: {
    color: '#00ff99',
    fontSize: 18,
    marginTop: 5
  },

  button: {
    backgroundColor: '#00b894',
    padding: 12,
    borderRadius: 10,
    marginTop: 15
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

});