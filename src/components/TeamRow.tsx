import { StyleSheet, Text, View } from 'react-native';

export default function TeamRow({ name }: { name: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#1f2937',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
    width: 250,
  },
  name: {
    color: 'white',
    fontSize: 16,
  },
});