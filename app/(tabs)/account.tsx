import { Button, Text, View } from "react-native";
import { useAuth } from "../auth/auth-context";

export default function AccountScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Xin chào {user?.fullName}</Text>
      <Button title="Đăng xuất" onPress={logout} />
    </View>
  );
}
