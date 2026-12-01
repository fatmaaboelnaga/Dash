import { createStackNavigator } from "@react-navigation/stack";
import OrderStatus from "../pages/OrderStatus";

const Stack = createStackNavigator();

function MainStackNavigator() {
    return (
        <Stack.Navigator
        screenOptions={{headerShown:false}}
        >
            <Stack.Screen name="OrderStatus" component={OrderStatus} />

        </Stack.Navigator>
    )
}

export default MainStackNavigator