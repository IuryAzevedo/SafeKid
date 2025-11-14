import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Login from "../screens/Login";
// import Register from "../screens/Register";
// import ForgetPass from "../screens/ForgetPass";
// import Dashboard from "../screens/Dashboard";
// import Settings from "../screens/Settings";
// import Profile from "../screens/Profile";
// import Reports from "../screens/Reports";
import Login from "../screens/Login";
const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  ForgotPass: undefined;
  Register: undefined;
  Profile: undefined;
  Reports: undefined;
  Settings: undefined;
};


export function AppStack() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      {/* <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="ForgetPass" component={ForgetPass} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Reports" component={Reports} /> */}
    </Stack.Navigator>
  );
}
