import {Text, View} from "react-native";
import React from "react";
import {useRouter, useLocalSearchParams} from "expo-router";

export default function MovieDetails() {
  const {id} = useLocalSearchParams();
  const router = useRouter();

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-lg">Movie ID: {id}</Text>
      <Text
        className="mt-6 p-4 bg-accent rounded"
        onPress={() => router.push("/")}
      >
        Go Back Home
      </Text>
    </View>
  );
}