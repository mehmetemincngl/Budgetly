import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddExpenseScreen from '@/app/src/Screen/AddExpenseScreen';
import EditExpenseScreen from '@/app/src/Screen/EditExpenseScreen';
import HomeScreen from "@/app/src/Screen/HomeScreen";
import SummaryScreen from '@/app/src/Screen/SummaryScreen';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Add" component={AddExpenseScreen} />
      <Tab.Screen name="Ozet" component={SummaryScreen} />
    </Tab.Navigator>
  );
}

export default function BottomTabs() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={Tabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditExpense"
        component={EditExpenseScreen}
        options={{ title: 'Düzenle' }}
      />
    </Stack.Navigator>
  );
}
