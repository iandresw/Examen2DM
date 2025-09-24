import React, { useState } from "react";
import { View, TextInput, Button, Text, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { addProducto } from "../services/api"
import { useNavigation } from "@react-navigation/native";

export default function CrearProducto() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [foto, setFoto] = useState<string | null>(null);
  const navigation = useNavigation<any>();

  const cargarImagen = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes:["images"],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const guardar = async () => {
    await addProducto({
      nombre,
      precio,
      descripcion: "Producto",
      estado: "Disponible",
      categoria: "General",
      urlFoto: foto,
    });
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} />
      <TextInput placeholder="Precio" value={precio} onChangeText={setPrecio} />
      <Button title="Tomar Foto" onPress={cargarImagen} />
      {foto && <Image source={{ uri: foto }} style={{ width: 100, height: 100 }} />}
      <Button title="Guardar" onPress={guardar} />
    </View>
  );
}
