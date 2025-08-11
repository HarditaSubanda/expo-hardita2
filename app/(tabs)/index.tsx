import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Universitas Muhammadiyah Makassar</Text>
      <Image source={require("../../assets/unismuh.jpg")} style={styles.image} />
      <Text style={styles.description}>
        Universitas Muhammadiyah Makassar, atau yang akrab disapa Unismuh Makassar, bukan sekadar tempat menuntut ilmu. Terletak di jantung kota Makassar, tepatnya di Jl. Sultan Alauddin No. 259, universitas ini menjadi pilihan menarik bagi kamu yang ingin mendapatkan pendidikan berkualitas sekaligus memperdalam nilai-nilai keislaman.
Sebagai salah satu perguruan tinggi swasta terbesar di Sulawesi Selatan, Unismuh Makassar menawarkan beragam program studi yang relevan dengan kebutuhan zaman, mulai dari bidang pendidikan, ekonomi, hingga teknik. Dengan kurikulum yang seimbang antara ilmu pengetahuan umum dan pendidikan agama Islam, Unismuh Makassar mencetak lulusan yang tidak hanya cerdas secara akademis, tapi juga berakhlak mulia.
Jadi, jika kamu mencari kampus yang menggabungkan keunggulan akademik dengan spiritualitas, Unismuh Makassar bisa menjadi pilihan yang tepat untuk mewujudkan masa depanmu!
.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  image: {
    width: 300,
    height: 200,
    resizeMode: "cover",
    borderRadius: 10,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: "justify",
  },
});
