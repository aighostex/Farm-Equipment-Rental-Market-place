import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f0fdf4" }}>
      <View className="flex-1 items-center justify-center px-6">
        <Text
          accessibilityRole="header"
          className="text-center text-3xl font-bold text-green-950"
        >
          Farm Equipment Rental
        </Text>
      </View>
    </SafeAreaView>
  );
}
