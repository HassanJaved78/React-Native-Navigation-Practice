import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import Stack from './src/Navigation/Stack';
import DrawerNav from './src/Navigation/DrawerNav';
import TabNav from './src/Navigation/TabNav';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle={'dark-content'} />
      {/* <Stack /> */}
      {/* <DrawerNav /> */}
      {/* <TabNav /> */}
    </NavigationContainer>
  );
}
