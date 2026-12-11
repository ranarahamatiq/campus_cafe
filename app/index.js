import { FlatList, StyleSheet, Text, View } from 'react-native';

import MenuCard from '../components/MenuCard';

// Q1: five menu items. Each item has an id, a name and a price.
// Some items have details and some do not (the card shows "No details yet").
// To test the empty state, change this to: const MENU_ITEMS = [];
const MENU_ITEMS = [
  { id: '1', name: 'Karak Chai', price: 80, details: 'Strong milk tea with cardamom' },
  { id: '2', name: 'Aloo Samosa', price: 40 },
  { id: '3', name: 'Chicken Karahi Rice', price: 320, details: 'Spicy karahi served over rice' },
  { id: '4', name: 'Club Sandwich', price: 280 },
  { id: '5', name: 'Cold Coffee', price: 220, details: 'Blended with ice cream' },
];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Green Bean Cafe</Text>
      <Text style={styles.count}>{MENU_ITEMS.length} items on the menu</Text>
      {MENU_ITEMS.length === 0 ? (
        <Text style={styles.empty}>No items found</Text>
      ) : (
        <FlatList
          data={MENU_ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard name={item.name} price={item.price} details={item.details} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  count: { fontSize: 16, color: '#555', marginBottom: 12 },
  empty: { fontSize: 16, color: '#888', marginTop: 20, textAlign: 'center' },
});
