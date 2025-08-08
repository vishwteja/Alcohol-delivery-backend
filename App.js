import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import Home from './screens/Home';
import Login from './screens/Login';

// VERY simple navigation stub
export default function App() {
  const [user, setUser] = React.useState(null);
  if (!user) {
    return <Login onLogin={u=>setUser(u)} />;
  }
  return (
    <SafeAreaView style={styles.container}>
      <Home user={user} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
