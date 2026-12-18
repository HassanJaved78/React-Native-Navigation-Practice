import { createDrawerNavigator } from '@react-navigation/drawer';
import Dashboard from '../Screens/DrawerScreens/Dashboard';
import Setting from '../Screens/DrawerScreens/Setting';

const Drawer = createDrawerNavigator();

export default function DrawerNav() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          title: 'My Dashboard',
          drawerLabel: 'Drawer Label',
          drawerActiveBackgroundColor: 'aqua',
          drawerActiveTintColor: 'red',
          drawerAllowFontScaling: true,
          drawerContentStyle: {
            // backgroundColor: 'grey',
          },
          drawerContentContainerStyle: {
            // borderWidth: 2,
          },
        }}
      />
      <Drawer.Screen name="Setting" component={Setting} />
    </Drawer.Navigator>
  );
}
