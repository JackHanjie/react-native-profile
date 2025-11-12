import { useEffect, useState } from "react";
import { ScrollView, Text, View, Image, StyleSheet } from "react-native";

export default function Index() {

  const [pokemons, setPokemons] = useState<{ name: string; url: string }[]>([]);

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
      const data = await response.json();
      setPokemons(data.results);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  return (
    <ScrollView>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
          Pokémon List
        </Text>
        <View style={{ flex:1, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {pokemons.map((pokemon, index) => (
            <View key={index} style={styles.container}>
              <Image
                source={{ uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png` }}
                style={{ width: 100, height: 100 }}
              />
              <Text style={{ fontSize: 18 }}>{pokemon.name}</Text>

            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#da2e2e',
    alignItems: 'center',
    gap: 10,
    width: 191,
    marginBottom: 10,
    padding: 10,
    borderRadius: 8,
  },
});
