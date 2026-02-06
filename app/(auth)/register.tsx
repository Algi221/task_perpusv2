import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import {
  Button,
  IconButton,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import Animated, { FadeIn } from "react-native-reanimated";
import { Storage } from "../../hooks/useStorage";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const theme = useTheme();

  const handleRegister = async () => {
    if (!name || !email || !password) return;
    setLoading(true);
    // Dummy register logic
    setTimeout(async () => {
      const dummyUser = { email, name, image: null };
      await Storage.saveUser(dummyUser);
      setLoading(false);
      router.replace("/(tabs)");
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeIn.duration(800)}>
          <IconButton
            icon="arrow-left"
            onPress={() => router.back()}
            style={styles.backButton}
          />

          <View style={styles.header}>
            <Text variant="headlineMedium" style={styles.title}>
              Buat Akun Baru
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Bergabunglah untuk mulai meminjam buku
            </Text>
          </View>

          <View style={styles.form}>
            <TextInput
              label="Nama Lengkap"
              mode="outlined"
              value={name}
              onChangeText={setName}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />

            <TextInput
              label="Email"
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
            />

            <TextInput
              label="Kata Sandi"
              mode="outlined"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secureText}
              style={styles.input}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={secureText ? "eye" : "eye-off"}
                  onPress={() => setSecureText(!secureText)}
                />
              }
            />

            <View style={styles.terms}>
              <Text variant="bodySmall" style={styles.termsText}>
                Dengan mendaftar, Anda menyetujui Syarat dan Ketentuan kami.
              </Text>
            </View>

            <Button
              mode="contained"
              onPress={handleRegister}
              loading={loading}
              disabled={loading}
              style={styles.registerButton}
              contentStyle={styles.buttonContent}
            >
              Daftar Sekarang
            </Button>

            <View style={styles.footer}>
              <Text variant="bodyMedium">Sudah punya akun?</Text>
              <Button mode="text" onPress={() => router.push("/(auth)/login")}>
                Masuk
              </Button>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  backButton: {
    marginLeft: -8,
    marginBottom: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontWeight: "bold",
  },
  subtitle: {
    opacity: 0.6,
    marginTop: 8,
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: "transparent",
  },
  terms: {
    marginTop: 8,
  },
  termsText: {
    textAlign: "center",
    opacity: 0.6,
  },
  registerButton: {
    marginTop: 10,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
});
