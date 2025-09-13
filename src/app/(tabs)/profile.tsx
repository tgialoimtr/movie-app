import {StyleSheet, Text, View} from "react-native";
import React from "react";

export default function Profile() {
  return (
    <View className="flex-1 justify-center items-center bg-gray">
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Let's get you started!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3f3f3fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
}); 