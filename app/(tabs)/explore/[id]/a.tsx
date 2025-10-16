import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

export default function TestId() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <Text style={{ color: 'red' }}>{id}</Text>;
}