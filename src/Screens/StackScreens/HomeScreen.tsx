import { Text, View, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// two ways of navigation
// 1- navigation prop passed by default in each UI element
// 2- useNavigation hook

const HomeScreen = ({ navigation }) => {
  const navigateHook = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        // backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: 'black' }}>Home</Text>
      <Button
        title="Go to About (Navigation Prop)"
        onPress={() =>
          navigation.navigate('About', {
            name: 'Home',
            type: 'Navigation prop',
          })
        }
      />

      <Button
        title="Go to About (Navigation hook)"
        onPress={() =>
          navigateHook.navigate('About', {
            name: 'Home',
            type: 'Navigation Hook',
          })
        }
      />
    </View>
  );
};

export default HomeScreen;
