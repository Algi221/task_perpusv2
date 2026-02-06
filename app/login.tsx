import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  TextInput,
  Button,
  Text,
  IconButton,
  Surface,
} from "react-native-paper";
import { useRouter } from "expo-router";
import { getUserByEmail } from "@/utils/data";
import { storage } from "@/utils/storage";
import {
  User,
  Eye,
  EyeOff,
  Moon,
  Sun,
  GraduationCap,
  Users,
  Shield,
  Mail,
  Lock,
} from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<
    "siswa" | "umum" | "petugas"
  >("siswa");
  const { isDark, themeMode, setThemeMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const toggleDarkMode = async () => {
    const newMode = isDark ? "light" : "dark";
    await setThemeMode(newMode);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        t.error || "Error",
        t.fillAllFields || "Email dan password harus diisi",
      );
      return;
    }

    setLoading(true);
    try {
      let user = await storage.getUserByEmail(email);
      if (!user) {
        user = getUserByEmail(email);
      }

      if (user && user.password === password && user.role === selectedRole) {
        await storage.saveUser(user);
        if (user.role === "petugas") {
          router.replace("/(tabs-officer)/dashboard");
        } else {
          router.replace("/(tabs)");
        }
      } else if (
        user &&
        user.password === password &&
        user.role !== selectedRole
      ) {
        const roleLabel =
          user.role === "siswa"
            ? t.student
            : user.role === "umum"
              ? t.general
              : t.officer;
        Alert.alert(
          t.error || "Error",
          `${t.emailRegisteredAs || "Email ini terdaftar sebagai"} ${roleLabel}. ${t.pleaseSelectCorrectRole || "Silakan pilih role yang sesuai."}`,
        );
      } else {
        Alert.alert(
          t.error || "Error",
          t.invalidCredentials || "Email atau password salah",
        );
      }
    } catch (error) {
      Alert.alert(
        t.error || "Error",
        t.loginError || "Terjadi kesalahan saat login",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={
          isDark
            ? ["#0f172a", "#1e1b4b", "#312e81"]
            : ["#eef2ff", "#e0e7ff", "#c7d2fe"]
        }
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative Circles */}
      <View
        style={[
          styles.circle,
          {
            top: -50,
            right: -50,
            backgroundColor: isDark ? "#4f46e5" : "#818cf8",
            opacity: 0.2,
          },
        ]}
      />
      <View
        style={[
          styles.circle,
          {
            bottom: -100,
            left: -100,
            width: 300,
            height: 300,
            backgroundColor: isDark ? "#a855f7" : "#c084fc",
            opacity: 0.1,
          },
        ]}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 pt-16 pb-12">
          {/* Top Controls */}
          <View className="flex-row justify-between items-center mb-10">
            <TouchableOpacity
              onPress={() => setLanguage(language === "id" ? "en" : "id")}
              className={`px-4 py-2 rounded-2xl ${isDark ? "bg-slate-800/80" : "bg-white/80"} shadow-sm border border-white/20`}
            >
              <Text className="text-xl">
                {language === "id" ? "🇮🇩 ID" : "🇬🇧 EN"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={toggleDarkMode}
              className={`p-3 rounded-2xl ${isDark ? "bg-slate-800/80" : "bg-white/80"} shadow-sm border border-white/20`}
            >
              {isDark ? (
                <Sun size={24} color="#fbbf24" />
              ) : (
                <Moon size={24} color="#4f46e5" />
              )}
            </TouchableOpacity>
          </View>

          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(1000)}
            className="items-center mb-10"
          >
            <Surface elevation={4} className="p-4 rounded-[40px] bg-white mb-6">
              <Image
                source={require("@/assets/logo.png")}
                className="w-24 h-24"
                resizeMode="contain"
              />
            </Surface>
            <Text
              className={`text-4xl font-extrabold ${isDark ? "text-white" : "text-slate-900"} text-center`}
            >
              {t.perpustakaan || "Librarian"}
            </Text>
            <Text
              className={`text-lg opacity-70 ${isDark ? "text-slate-300" : "text-slate-600"} text-center mt-2`}
            >
              {t.tarunaBhakti || "SMK Taruna Bhakti"}
            </Text>
          </Animated.View>

          {/* Login Card */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(1000)}
            className={`p-6 rounded-4xl ${isDark ? "bg-slate-800/60" : "bg-white/70"} border border-white/30 shadow-2xl overflow-hidden`}
            style={{ backdropFilter: "blur(20px)" }}
          >
            <Text
              className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {t.welcomeBack}
            </Text>
            <Text
              className={`text-sm mb-8 opacity-70 ${isDark ? "text-slate-300" : "text-slate-600"}`}
            >
              {t.signInContinue}
            </Text>

            {/* Role Tab */}
            <View
              className={`flex-row p-1.5 rounded-2xl mb-8 ${isDark ? "bg-slate-900/50" : "bg-slate-200/50"}`}
            >
              {(["siswa", "umum", "petugas"] as const).map((role) => (
                <TouchableOpacity
                  key={role}
                  onPress={() => setSelectedRole(role)}
                  className={`flex-1 flex-row items-center justify-center py-2.5 rounded-xl ${selectedRole === role ? (isDark ? "bg-primary-500" : "bg-white shadow-sm") : ""}`}
                >
                  {role === "siswa" && (
                    <GraduationCap
                      size={16}
                      color={
                        selectedRole === role
                          ? isDark
                            ? "#fff"
                            : "#4f46e5"
                          : isDark
                            ? "#94a3b8"
                            : "#64748b"
                      }
                    />
                  )}
                  {role === "umum" && (
                    <Users
                      size={16}
                      color={
                        selectedRole === role
                          ? isDark
                            ? "#fff"
                            : "#4f46e5"
                          : isDark
                            ? "#94a3b8"
                            : "#64748b"
                      }
                    />
                  )}
                  {role === "petugas" && (
                    <Shield
                      size={16}
                      color={
                        selectedRole === role
                          ? isDark
                            ? "#fff"
                            : "#4f46e5"
                          : isDark
                            ? "#94a3b8"
                            : "#64748b"
                      }
                    />
                  )}
                  <Text
                    className={`ml-2 text-xs font-bold ${selectedRole === role ? (isDark ? "text-white" : "text-primary-600") : isDark ? "text-slate-400" : "text-slate-500"}`}
                  >
                    {role === "siswa"
                      ? t.student
                      : role === "umum"
                        ? t.general
                        : t.officer}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Inputs */}
            <View className="gap-6">
              <View>
                <Surface
                  elevation={0}
                  className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                >
                  <Mail size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder={t.email}
                    placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
                    mode="flat"
                    className="flex-1 bg-transparent"
                    underlineColor="transparent"
                    activeUnderlineColor="transparent"
                    textColor={isDark ? "#fff" : "#1e293b"}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </Surface>
              </View>

              <View>
                <Surface
                  elevation={0}
                  className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                >
                  <Lock size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder={t.password}
                    placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
                    mode="flat"
                    className="flex-1 bg-transparent"
                    underlineColor="transparent"
                    activeUnderlineColor="transparent"
                    textColor={isDark ? "#fff" : "#1e293b"}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={20} color="#64748b" />
                    ) : (
                      <Eye size={20} color="#64748b" />
                    )}
                  </TouchableOpacity>
                </Surface>
              </View>
            </View>

            <TouchableOpacity className="mt-4 self-end">
              <Text className="text-primary-500 font-semibold">
                {t.forgotPassword}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className="mt-10 overflow-hidden rounded-2xl shadow-lg shadow-primary-500/30"
            >
              <LinearGradient
                colors={["#6366f1", "#a855f7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ paddingVertical: 16, alignItems: "center" }}
              >
                {loading ? (
                  <Text className="text-white font-bold">
                    {t.loading || "Loading..."}
                  </Text>
                ) : (
                  <Text className="text-white font-bold text-lg">
                    {t.login}
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <View className="mt-8 flex-row justify-center items-center">
              <Text
                className={`${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                {t.dontHaveAccount}
              </Text>
              <TouchableOpacity onPress={() => router.push("/register")}>
                <Text className="ml-1 text-primary-500 font-bold">
                  {t.signUp}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  circle: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 150,
  },
});
