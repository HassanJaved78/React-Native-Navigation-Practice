import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../Screens/StackScreens/HomeScreen';
import AboutScreen from '../Screens/StackScreens/AboutScreen';
import { Alert, Image, Pressable } from 'react-native';

import { s } from 'react-native-size-matters';

const StackNav = createNativeStackNavigator();

export default function Stack() {
  return (
    <StackNav.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: 'center',
        headerBackTitle: 'hi',
        headerStyle: {
          backgroundColor: '#6a51ae',
        },
        headerTintColor: 'yellow',
        headerTitleStyle: {
          fontWeight: 'bold',
          color: 'white',
        },
        contentStyle: {
          backgroundColor: 'rgba(136, 168, 148, 0.9)',
        },
        headerRight: () => (
          <Pressable onPress={() => Alert.alert('Menu')}>
            <Image
              style={{ width: s(40), height: s(40), borderRadius: s(50) }}
              source={{ uri: 'https://picsum.photos/200' }}
            />
          </Pressable>
        ),

        // headerLeft: () => (
        //   <Pressable onPress={() => Alert.alert('Menu')}>
        //     <Image
        //       style={{ width: s(40), height: s(40), borderRadius: s(50)  }}
        //       source={{ uri: 'https://picsum.photos/200' }}
        //     />
        //   </Pressable>
        // ),
      }}
    >
      <StackNav.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Welcome Home',
        }}
      />
      <StackNav.Screen
        name="About"
        component={AboutScreen}
        initialParams={{ name: 'guest' }}
        // options={({ route }) => ({
        //   title: route.params.name,
        // })}
      />
    </StackNav.Navigator>
  );
}
