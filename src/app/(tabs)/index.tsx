import React from "react";
import { Text, View, Image, ActivityIndicator } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { ScrollView } from "react-native";
import SearchBar from "@/components/SearchBar";
import { useFetch } from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import { FlatList } from "react-native";
import MovieCard from "@/components/MovieCard";

export default function Page() {

  const { data, loading, error, refetch, reset } = useFetch(fetchMovies, true);

  return (
    <View className="flex-1 justify-center items-center bg-primary">
      <Image source={images.bg} className="absolute w-full z-0 top-0" />
      <ScrollView className="flex-1 px-5 w-full" showsVerticalScrollIndicator={false} contentContainerStyle={{minHeight:"100%", paddingBottom:10 }}>
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
        <View className="flex-1 mt-5 w-full pt-5"> 
        <SearchBar />
        {loading?(
          <ActivityIndicator size="large" color="#0000ff" className="mt-10" />
        ):error?(
          <Text className="text-white text-center mt-10">Error: {error.message}</Text>
        ):(
          <FlatList 
          data={data} 
          keyExtractor={(item) => item.id.toString()} 
          renderItem={({ item }) => (<MovieCard {...item} />)}
          numColumns={3}
          columnWrapperStyle={{ justifyContent: 'flex-start', gap:20, paddingRight: 5, marginBottom: 10 }}
          />
        )
        
        }
        </View>
      </ScrollView>
    </View>
  );
}