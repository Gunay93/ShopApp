import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const insets = useSafeAreaInsets();
  
    return (
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        {children}
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
  });