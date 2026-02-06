import React, { useState } from "react";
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
  Checkbox,
} from "react-native-paper";
import { useRouter } from "expo-router";
import { storage } from "@/utils/storage";
import { User } from "@/types";
import {
  User as UserIcon,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Moon,
  Sun,
  UserRound,
  UserCircle,
  ArrowLeft,
} from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function RegisterScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "male",
    phone: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const { isDark, setThemeMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const toggleDarkMode = async () => {
    const newMode = isDark ? "light" : "dark";
    await setThemeMode(newMode);
  };

  const handleRegister = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.phone
    ) {
      Alert.alert(
        t.error || "Error",
        t.fillAllFields || "Semua field harus diisi",
      );
      return;
    }

    if (!agreedToTerms) {
      Alert.alert(
        t.error || "Error",
        t.mustAgreeTerms ||
          "Anda harus menyetujui Terms & Privacy terlebih dahulu",
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert(
        t.error || "Error",
        t.passwordMismatch || "Password tidak cocok",
      );
      return;
    }

    setLoading(true);
    try {
      const existingUser = await storage.getUserByEmail(formData.email);
      if (existingUser) {
        Alert.alert(
          t.error || "Error",
          t.emailExists || "Email sudah terdaftar",
        );
        setLoading(false);
        return;
      }

      const newUser: User = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: "siswa",
        phone: formData.phone,
      };

      await storage.registerUser(newUser);
      Alert.alert(
        t.success || "Berhasil",
        t.registrationSuccess || "Registrasi berhasil! Silakan login.",
        [
          {
            text: "OK",
            onPress: () => router.replace("/login"),
          },
        ],
      );
    } catch (error: any) {
      Alert.alert(
        t.error || "Error",
        error.message || "Terjadi kesalahan saat registrasi",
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 pt-16 pb-12">
          {/* Top Controls */}
          <View className="flex-row justify-between items-center mb-8">
            <TouchableOpacity
              onPress={() => router.back()}
              className={`p-3 rounded-2xl ${isDark ? "bg-slate-800/80" : "bg-white/80"} shadow-sm border border-white/20`}
            >
              <ArrowLeft size={24} color={isDark ? "#fff" : "#1e293b"} />
            </TouchableOpacity>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setLanguage(language === "id" ? "en" : "id")}
                className={`px-4 py-2 rounded-2xl ${isDark ? "bg-slate-800/80" : "bg-white/80"} shadow-sm border border-white/20`}
              >
                <Text className="text-xl">
                  {language === "id" ? "🇮🇩" : "🇬🇧"}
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
          </View>

          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(1000)}
            className="mb-8"
          >
            <Text
              className={`text-4xl font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {t.createAccount}
            </Text>
            <Text
              className={`text-lg opacity-70 ${isDark ? "text-slate-300" : "text-slate-600"} mt-2`}
            >
              {t.fillDetails}
            </Text>
          </Animated.View>

          {/* Register Card */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(1000)}
            className={`p-6 rounded-4xl ${isDark ? "bg-slate-800/60" : "bg-white/70"} border border-white/30 shadow-2xl`}
          >
            <View className="gap-5">
              {/* Full Name */}
              <Surface
                elevation={0}
                className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
              >
                <UserIcon size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                <TextInput
                  value={formData.name}
                  onChangeText={(text) =>
                    setFormData({ ...formData, name: text })
                  }
                  placeholder={t.fullname}
                  placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
                  mode="flat"
                  className="flex-1 bg-transparent"
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  textColor={isDark ? "#fff" : "#1e293b"}
                />
              </Surface>

              {/* Email */}
              <Surface
                elevation={0}
                className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
              >
                <Mail size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                <TextInput
                  value={formData.email}
                  onChangeText={(text) =>
                    setFormData({ ...formData, email: text })
                  }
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

              {/* Phone */}
              <Surface
                elevation={0}
                className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
              >
                <Phone size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                <TextInput
                  value={formData.phone}
                  onChangeText={(text) =>
                    setFormData({ ...formData, phone: text })
                  }
                  placeholder={t.phoneNumber}
                  placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
                  mode="flat"
                  className="flex-1 bg-transparent"
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  textColor={isDark ? "#fff" : "#1e293b"}
                  keyboardType="phone-pad"
                />
              </Surface>

              {/* Password */}
              <Surface
                elevation={0}
                className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
              >
                <Lock size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                <TextInput
                  value={formData.password}
                  onChangeText={(text) =>
                    setFormData({ ...formData, password: text })
                  }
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

              {/* Confirm Password */}
              <Surface
                elevation={0}
                className={`flex-row items-center px-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}
              >
                <Lock size={20} color={isDark ? "#94a3b8" : "#64748b"} />
                <TextInput
                  value={formData.confirmPassword}
                  onChangeText={(text) =>
                    setFormData({ ...formData, confirmPassword: text })
                  }
                  placeholder={t.confirmPassword}
                  placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
                  mode="flat"
                  className="flex-1 bg-transparent"
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  textColor={isDark ? "#fff" : "#1e293b"}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} color="#64748b" />
                  ) : (
                    <Eye size={20} color="#64748b" />
                  )}
                </TouchableOpacity>
              </Surface>
            </View>

            {/* Terms */}
            <TouchableOpacity
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              className="mt-6 flex-row items-center"
            >
              <Checkbox
                status={agreedToTerms ? "checked" : "unchecked"}
                onPress={() => setAgreedToTerms(!agreedToTerms)}
                color="#6366f1"
              />
              <Text
                className={`flex-1 ml-2 text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                {t.agreeTerms}{" "}
                <Text className="text-primary-500 font-bold">
                  {t.termsPrivacy}
                </Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading || !agreedToTerms}
              className={`mt-8 overflow-hidden rounded-2xl shadow-lg ${agreedToTerms ? "shadow-primary-500/30" : "opacity-50"}`}
            >
              <LinearGradient
                colors={["#6366f1", "#a855f7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ paddingVertical: 16, alignItems: "center" }}
              >
                <Text className="text-white font-bold text-lg">
                  {t.createAccount}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <View className="mt-8 flex-row justify-center items-center">
              <Text
                className={`${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                {t.alreadyHaveAccount}
              </Text>
              <TouchableOpacity onPress={() => router.replace("/login")}>
                <Text className="ml-1 text-primary-500 font-bold">
                  {t.signIn}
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
});
