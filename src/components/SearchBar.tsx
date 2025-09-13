import {StyleSheet, Text, View} from "react-native";
import React from "react";
import { Image, TextInput } from "react-native";
import { icons } from "@/constants/icons";

export default function SearchBar() {
  return (
    <View className="flex-row items-center px-5 py-4 bg-dark-200 rounded-full w-full">
        <Image source={icons.search} className="size-5" resizeMode="contain" tintColor="#ab8bff"/>
      <TextInput onPress={() => {}}
        placeholder="Search for a movie"
        value=""
        onChangeText={() => {}}
        placeholderTextColor="#a8b5db"
        className="flex-1 ml-3 text-white" />
    </View>     
  );
}