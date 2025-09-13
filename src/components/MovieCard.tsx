import {StyleSheet, Text, Touchable, View} from "react-native";
import React from "react";
import { Image, TextInput } from "react-native";
import { Link } from "expo-router";
import { TouchableOpacity } from "react-native";

export default function MovieCard({id, poster_path, title, vote_average, release_date}: Movie) {
  return (
    <Link href={`/movie/${id}`} asChild>
        <TouchableOpacity className="w-[30%]">
            <Image source={{uri: `https://image.tmdb.org/t/p/w500${poster_path}`}} className="w-full h-40 rounded-lg mb-2" />   
            <Text className="text-white text-lg">{title}</Text>
        </TouchableOpacity>

    </Link>)
  
}