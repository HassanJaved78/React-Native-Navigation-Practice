import { Text, View, Button } from 'react-native';
import { useLayoutEffect } from 'react';

const AboutScreen = ({ route, navigation }) => {
  const { name, type } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'John',
    });
  }, [navigation, name]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>About</Text>
      <Text>
        From: {name}, Type: {type}
      </Text>
      <Button
        title="Update Name"
        onPress={() => navigation.setParams({ name: 'About' })}
      />
    </View>
  );
};

export default AboutScreen;
