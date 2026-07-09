import LottieView from "lottie-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

type EmptyStateProps = {
  animation: any;
  title: string;
  subtitle: string;
  buttonText: string;
  onPress: () => void;
};

export default function EmptyState({
  animation,
  title,
  subtitle,
  buttonText,
  onPress,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <LottieView
        source={animation}
        autoPlay
        loop
        style={styles.animation}
      />

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>{subtitle}</Text>

      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  animation: {
    width: 220,
    height: 220,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
  },

  subtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#6B7280",
    lineHeight: 22,
  },

  button: {
    marginTop: 28,
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});