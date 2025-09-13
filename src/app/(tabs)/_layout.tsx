import "../../global.css";
import { Tabs } from "expo-router";
import {images} from "@/constants/images";
import TabBar from "@/components/TabBar";
import { ImageBackground,Text, Image } from "react-native";
import { icons } from "@/constants/icons";

const TabIcon = ({focused, icon, title}) => {
  if (focused) {
    return (
          <ImageBackground
          source={images.highlight} 
          className="flex flex-row w-full flex-1 min-w-[102px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden">
            <Image source={icon} tintColor='#151312' className="size-5"/>
            <Text className="text-secondary text-base fond-semibold ml-2">{title}</Text>
            </ImageBackground>
    )
  } else {
    return (
      <Image source={icon} tintColor='#a8b5db' className="size-5 mt-4"/>
    )
  }
}


export default function Layout() {
  return (
  <Tabs screenOptions={{ tabBarShowLabel: false,
    tabBarItemStyle:{
      width:'100%',
      height:'100%',
      justifyContent:'center',
      alignItems:'center',
      // borderColor:'blue', 
      // borderWidth:1
    },
    tabBarStyle:{
      backgroundColor:'#0f0d23',
      borderRadius:50,
      marginHorizontal:20,
      marginBottom:0,
      position:'absolute',
      height:52,
      overflow:'hidden',
      borderColor:'#0f0d23', 
      // borderWidth:1
    }

  }}>
    <Tabs.Screen name="index" options={{ 
      title: "Home", 
      headerShown:false,
      tabBarIcon: ({focused}) => {
        return <TabIcon focused={focused} icon={icons.home} title="Home"/>;
      }
      }} />
    <Tabs.Screen name="saved" options={{       
      title: "Save", 
      headerShown:false,
      tabBarIcon: ({focused}) => {
        return <TabIcon focused={focused} icon={icons.save} title="Saved"/>;
      }
      }} />
    <Tabs.Screen name="search" options={{      
      title: "Search", 
      headerShown:false,
      tabBarIcon: ({focused}) => {
        return <TabIcon focused={focused} icon={icons.search} title="Search"/>;
      }
      }} />
    <Tabs.Screen name="profile" options={{      
      title: "Profile", 
      headerShown:false,
      tabBarIcon: ({focused}) => {
        return <TabIcon focused={focused} icon={icons.person} title="Profile"/>;
      }
      }} />
  </Tabs>);
}
