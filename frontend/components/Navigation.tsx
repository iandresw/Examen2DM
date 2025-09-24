import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ListaProductos from "../pantallas/ListaProductos";
import CrearProducto from "../pantallas/crearproducto";
import DetalleProducto from "../pantallas/DetalleProducto";

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        <Stack.Screen name="Lista" component={ListaProductos} />
        <Stack.Screen name="Crear" component={CrearProducto} />
        <Stack.Screen name="Detalle" component={DetalleProducto} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}