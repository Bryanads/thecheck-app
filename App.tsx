// App.tsx
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";

// Importa o CSS global (necessário para o NativeWind na Web)
import "./global.css";

export default function App() {
  return (
    // Usamos classes do Tailwind diretamente no `className`
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-cyan-400 text-3xl font-bold mb-4">
        TheCheck
      </Text>
      <Text className="text-slate-200 text-lg">
        Tailwind CSS com Expo funcionando!
      </Text>
      <View className="bg-slate-800 p-4 rounded-lg mt-8 w-11/12">
        <Text className="text-white text-center">Este é um card estilizado.</Text>
      </View>
      <StatusBar style="light" />
    </View>
  );
}