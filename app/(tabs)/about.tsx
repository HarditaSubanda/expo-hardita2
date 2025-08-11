import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tentang Aplikasi</Text>
      <Text style={styles.text}>
        Saya Membuat aplikasi ini dibuat untuk Tugas Lab ke 6.  
        Aplikasi ini memiliki tiga halaman utama:
      </Text>
      <Text style={styles.list}>
        • Home: Menampilkan informasi tentang Universitas Muhammadiyah Makassar.
      </Text>
      <Text style={styles.list}>
        • About: Menjelaskan tujuan pembuatan aplikasi dan fungsi tiap halaman.
      </Text>
      <Text style={styles.list}>
        • Profil: Menampilkan data diri dan foto profil mahasiswa.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
  list: {
    fontSize: 16,
    marginBottom: 5,
  },
});
