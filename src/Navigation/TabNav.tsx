import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Tab = createBottomTabNavigator();

import ProfileScreen from '../Screens/TabScreens/ProfileScreen';
import ChatsScreen from '../Screens/TabScreens/ChatsScreen';

export default function TabNav() {
  return (
    <Tab.Navigator
      screenOptions={{
        // headerShown: false,
        // tabBarLabelPosition: 'beside-icon',
        tabBarActiveTintColor: 'purple',
      }}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'My profile',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="person" size={24} color={color} />
          ),
          tabBarBadge: 2,
        }}
      />
      <Tab.Screen
        name="Chats"
        component={ChatsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="chat" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
