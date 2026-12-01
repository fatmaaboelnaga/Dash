import { createStackNavigator } from "@react-navigation/stack";
import OrderStatus from "../pages/OrderStatus";
import Checkout from "../pages/Checkout";
import MyTabs from "./BottomTapsNavigator";
import Home from "../pages/Home";

const Stack = createStackNavigator();

function MainStackNavigator() {
    return (
        <Stack.Navigator
        screenOptions={{headerShown:false}}
        >
            <Stack.Screen name="MyTabs" component={MyTabs} />
            <Stack.Screen name="OrderStatus" component={OrderStatus} />
            <Stack.Screen name="Checkout" component={Checkout} />
            <Stack.Screen name="Home" component={Home} />


        </Stack.Navigator>
    )
}

export default MainStackNavigator