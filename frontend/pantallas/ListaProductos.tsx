import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, TouchableOpacity } from "react-native";
import { getProductos } from "../services/api";
import { useNavigation } from "@react-navigation/native";

export default function ListaProductos() {
  const [productos, setProductos] = useState<any[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const resProdcutos = await getProductos();
    setProductos(resProdcutos);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Nuevo Producto" onPress={() => navigation.navigate("Crear")} />
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Detalle", { producto: item })}
          >
            <Text style={{ fontSize: 18 }}>{item.nombre} - {item.precio}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
