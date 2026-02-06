import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Alert,
  Image,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from "react-native";
import { Text, Surface, IconButton } from "react-native-paper";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { storage } from "@/utils/storage";
import { User } from "@/types";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  History,
  BookOpen,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
  Camera,
  Mail,
  Phone,
  ShieldCheck,
  LayoutGrid,
  User as UserIcon,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    totalBorrowings: 0,
    totalFavorites: 0,
    activeBorrowings: 0,
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const userData = await storage.getUser();
    setUser(userData);

    if (userData) {
      const borrowings = await storage.getBorrowings();
      const favorites = await storage.getFavorites();
      const active = borrowings.filter(
        (b) => b.status === "pending" || b.status === "borrowed",
      ).length;
      setStats({
        totalBorrowings: borrowings.length,
        totalFavorites: favorites.length,
        activeBorrowings: active,
      });
    }
  };

  const handleLogout = () => {
    Alert.alert("Konfirmasi", "Apakah Anda yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: async () => {
          await storage.removeUser();
          router.replace("/login");
        },
      },
    ]);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0].uri && user) {
      const updatedUser = { ...user, profile_image: result.assets[0].uri };
      await storage.saveUser(updatedUser);
      setUser(updatedUser);
    }
  };

  if (!user) return null;

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Header Section */}
        <View className="relative pb-10">
          <LinearGradient
            colors={isDark ? ["#1e1b4b", "#0f172a"] : ["#6366f1", "#818cf8"]}
            className="absolute inset-0 h-80 rounded-b-[48px]"
          />

          <View className="pt-16 px-6 items-center">
            <View className="relative">
              <Surface
                elevation={5}
                className={`rounded-full p-1 ${isDark ? "bg-slate-800" : "bg-white"}`}
              >
                {user.profile_image ? (
                  <Image
                    source={{ uri: user.profile_image }}
                    className="w-32 h-32 rounded-full"
                  />
                ) : (
                  <View
                    className={`w-32 h-32 rounded-full items-center justify-center ${isDark ? "bg-slate-700" : "bg-slate-100"}`}
                  >
                    <UserIcon
                      size={64}
                      color={isDark ? "#94a3b8" : "#64748b"}
                      strokeWidth={1.5}
                    />
                  </View>
                )}
              </Surface>
              <TouchableOpacity
                onPress={pickImage}
                className="absolute bottom-0 right-0 p-2.5 bg-primary-500 rounded-full border-4 border-slate-900"
              >
                <Camera size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            <Text className="mt-6 text-2xl font-extrabold text-white">
              {user.name}
            </Text>
            <View className="mt-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md">
              <Text className="text-white text-xs font-bold uppercase tracking-widest">
                {user.role === "siswa"
                  ? "PELAJAR"
                  : user.role === "petugas"
                    ? "PETUGAS"
                    : "UMUM"}
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row px-6 -mt-4 mb-8 justify-between">
          {[
            {
              label: "Pinjam",
              value: stats.totalBorrowings,
              icon: <BookOpen size={20} color="#6366f1" />,
              bg: "bg-indigo-50",
            },
            {
              label: "Aktif",
              value: stats.activeBorrowings,
              icon: <History size={20} color="#10b981" />,
              bg: "bg-green-50",
            },
            {
              label: "Favorit",
              value: stats.totalFavorites,
              icon: <Heart size={20} color="#f43f5e" />,
              bg: "bg-rose-50",
            },
          ].map((stat, i) => (
            <Surface
              key={i}
              elevation={2}
              className={`w-[30%] p-4 rounded-3xl ${isDark ? "bg-slate-900" : "bg-white"} items-center`}
            >
              <View
                className={`p-2 rounded-xl ${isDark ? "bg-slate-800" : stat.bg}`}
              >
                {stat.icon}
              </View>
              <Text
                className={`mt-3 text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}
              >
                {stat.value}
              </Text>
              <Text className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                {stat.label}
              </Text>
            </Surface>
          ))}
        </View>

        {/* Menu Sections */}
        <View className="px-6 gap-6">
          {/* Account Info */}
          <Surface
            className={`p-6 rounded-[32px] ${isDark ? "bg-slate-900" : "bg-white"} shadow-sm`}
            elevation={1}
          >
            <View className="flex-row items-center mb-6">
              <LayoutGrid size={20} color="#6366f1" />
              <Text
                className={`ml-3 text-lg font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
              >
                Informasi Akun
              </Text>
            </View>

            <View className="gap-5">
              <View className="flex-row items-center">
                <View
                  className={`p-2.5 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
                >
                  <Mail size={18} color={isDark ? "#94a3b8" : "#64748b"} />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-[10px] font-bold text-slate-500 uppercase">
                    Email
                  </Text>
                  <Text
                    className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                  >
                    {user.email}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <View
                  className={`p-2.5 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
                >
                  <Phone size={18} color={isDark ? "#94a3b8" : "#64748b"} />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-[10px] font-bold text-slate-500 uppercase">
                    Nomor Telepon
                  </Text>
                  <Text
                    className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                  >
                    {user.phone || "-"}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <View
                  className={`p-2.5 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
                >
                  <ShieldCheck
                    size={18}
                    color={isDark ? "#94a3b8" : "#64748b"}
                  />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-[10px] font-bold text-slate-500 uppercase">
                    Status Keanggotaan
                  </Text>
                  <Text
                    className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                  >
                    Aktif Sampai 2026
                  </Text>
                </View>
              </View>
            </View>
          </Surface>

          {/* Settings Menu */}
          <Surface
            className={`p-6 rounded-[32px] ${isDark ? "bg-slate-900" : "bg-white"} shadow-sm`}
            elevation={1}
          >
            <View className="flex-row items-center mb-6">
              <Settings size={20} color="#6366f1" />
              <Text
                className={`ml-3 text-lg font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
              >
                Pengaturan
              </Text>
            </View>

            {[
              {
                label: "Buku Favorit",
                route: "/(tabs)/favorites",
                icon: <Heart size={20} color="#f43f5e" />,
              },
              {
                label: "Riwayat Pinjam",
                route: "/(tabs)/borrowings",
                icon: <History size={20} color="#3b82f6" />,
              },
              {
                label: "Preferensi Aplikasi",
                route: "/settings",
                icon: <Settings size={20} color="#6366f1" />,
              },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => router.push(item.route as any)}
                className={`flex-row items-center py-4 ${i !== 2 ? "border-b border-slate-700/5" : ""}`}
              >
                <View
                  className={`p-2.5 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-50"}`}
                >
                  {item.icon}
                </View>
                <Text
                  className={`ml-4 flex-1 font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                >
                  {item.label}
                </Text>
                <ChevronRight size={20} color="#94a3b8" />
              </TouchableOpacity>
            ))}
          </Surface>

          <TouchableOpacity
            onPress={handleLogout}
            className="flex-row items-center justify-center p-6 rounded-[32px] bg-rose-500/10 border border-rose-500/20"
          >
            <LogOut size={20} color="#f43f5e" />
            <Text className="ml-3 font-extrabold text-rose-500">
              Keluar dari Akun
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
