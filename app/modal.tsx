import { Link } from 'expo-router';
import { Button, StyleSheet } from 'react-native';
import ToastModule from "../modules/BatteryModule"
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  const showToaster = ()=>{
    ToastModule.show("Alter");
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      <Button title='Click Me' onPress={()=>showToaster()}></Button>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
