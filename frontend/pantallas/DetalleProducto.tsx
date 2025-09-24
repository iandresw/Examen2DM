import React from "react";
import { View, Text, Button, Image } from "react-native";
import { deleteProducto } from "../services/api";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function DetalleProducto() {
  const route = useRoute<any>();
  const { producto } = route.params;
  const navigation = useNavigation<any>();

  const eliminar = async () => {
    await deleteProducto(producto.id);
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>{producto.nombre}</Text>
      <Text>{producto.descripcion}</Text>
      <Text>Precio: {producto.precio}</Text>
      <Text>Estado: {producto.estado}</Text>
      <Text>Categoría: {producto.categoria}</Text>
      {producto.urlFoto && (
        <Image source={{ uri: producto.urlFoto }} style={{ width: 200, height: 200 }} />
      )}
      <Button title="Eliminar" onPress={eliminar} />
    </View>
  );
}
