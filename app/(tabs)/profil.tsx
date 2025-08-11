import { View, Text, Image, StyleSheet } from "react-native";

export default function ProfilScreen() {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/profil.jpg")} style={styles.image} />
      <Text style={styles.text}>Nama: Hardita Subanda</Text>
      <Text style={styles.text}>NIM: 105841111722</Text>
      <Text style={styles.text}>Kelas: 6D</Text>
      <Text style={styles.text}>Jurusan: Teknik Informatika</Text>
      <Text style={styles.text}>Fakultas: Teknik</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
});
