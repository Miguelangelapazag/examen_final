import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
export default function ContactItem({ icon, text }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={24} color="black" />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
  }
const styles = StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    text: {
      marginLeft: 16,
      fontSize: 16,
      color: '#333',
      flexShrink: 1,
    },
  });


