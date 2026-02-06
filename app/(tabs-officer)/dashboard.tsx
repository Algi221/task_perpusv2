import React, { useState, useCallback } from "react";
import {
  View,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Text, Surface, IconButton } from "react-native-paper";
import { useRouter, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getBooks } from "@/utils/data";
import { storage } from "@/utils/storage";
import { Book } from "@/types";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Plus,
  BookOpen,
  Users,
  Clock,
  TrendingUp,
  Activity,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function OfficerDashboardScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalBorrowings: 0,
    pendingApprovals: 0,
    activeBorrowings: 0,
  });

  useFocusEffect(
    useCallback(() => {
      loadData();
      const interval = setInterval(loadData, 5000);
      return () => clearInterval(interval);
    }, []),
  );

  const loadData = async () => {
    const allBooks = await getBooks();
    const borrowings = await storage.getBorrowings();

    setStats({
      totalBooks: allBooks.length,
      totalBorrowings: borrowings.length,
      pendingApprovals: borrowings.filter((b) => b.status === "pending").length,
      activeBorrowings: borrowings.filter((b) => b.status === "borrowed")
        .length,
    });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header analytics style */}
        <Surface
          elevation={0}
          className={`px-6 pt-16 pb-12 ${isDark ? "bg-slate-900" : "bg-white"} rounded-b-[48px]`}
        >
          <View className="flex-row justify-between items-center mb-10">
            <View className="p-3 rounded-2xl bg-primary-500/10">
              <LayoutDashboard size={24} color="#6366f1" />
            </View>
            <TouchableOpacity
              onPress={() => router.push("/officer/book/new")}
              className="bg-primary-500 px-6 py-3 rounded-2xl flex-row items-center"
            >
              <Plus size={20} color="#fff" />
              <Text className="ml-2 text-white font-extrabold">Buku Baru</Text>
            </TouchableOpacity>
          </View>

          <Text
            className={`text-4xl font-black ${isDark ? "text-white" : "text-slate-900"}`}
          >
            {t.dashboard || "Dashboard"}
          </Text>
          <Text className="text-slate-500 font-medium text-lg">
            Pusat Kendali Petugas
          </Text>
        </Surface>

        {/* Stats Grid */}
        <View className="px-6 -mt-8">
          <View className="flex-row flex-wrap justify-between">
            {[
              {
                label: "Total Buku",
                value: stats.totalBooks,
                icon: <BookOpen color="#fff" />,
                colors: ["#6366f1", "#818cf8"],
                route: "/officer/books",
              },
              {
                label: "Persetujuan",
                value: stats.pendingApprovals,
                icon: <Clock color="#fff" />,
                colors: ["#f59e0b", "#fbbf24"],
                route: "/officer/approvals",
              },
              {
                label: "Aktif Pinjam",
                value: stats.activeBorrowings,
                icon: <Activity color="#fff" />,
                colors: ["#10b981", "#34d399"],
                route: "/officer/approvals",
              },
              {
                label: "Total Transaksi",
                value: stats.totalBorrowings,
                icon: <TrendingUp color="#fff" />,
                colors: ["#a855f7", "#c084fc"],
                route: "/officer/approvals",
              },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => router.push(item.route as any)}
                className="w-[48%] mb-4 overflow-hidden rounded-[32px] shadow-sm"
              >
                <LinearGradient
                  colors={item.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="p-5"
                >
                  <View className="flex-row justify-between items-start mb-4">
                    <View className="p-2 rounded-xl bg-white/20">
                      {item.icon}
                    </View>
                    <ChevronRight size={16} color="#fff" opacity={0.5} />
                  </View>
                  <Text className="text-3xl font-black text-white">
                    {item.value}
                  </Text>
                  <Text className="text-[10px] font-bold text-white/70 uppercase tracking-widest">
                    {item.label}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity Placeholder */}
        <View className="px-6 mt-8">
          <Text
            className={`text-xl font-extrabold mb-5 ${isDark ? "text-white" : "text-slate-900"}`}
          >
            Aktivitas Terkini
          </Text>
          <Surface
            className={`p-6 rounded-[32px] ${isDark ? "bg-slate-900" : "bg-white"}`}
            elevation={1}
          >
            {[1, 2, 3].map((_, i) => (
              <View
                key={i}
                className={`flex-row items-center py-4 ${i !== 2 ? (isDark ? "border-b border-slate-800" : "border-b border-slate-50") : ""}`}
              >
                <View
                  className={`w-12 h-12 rounded-2xl items-center justify-center ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
                >
                  <Users size={20} color="#64748b" />
                </View>
                <View className="ml-4 flex-1">
                  <Text
                    className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                  >
                    Peminjaman Baru
                  </Text>
                  <Text className="text-slate-500 text-xs">
                    Oleh Siswa #10{i}
                  </Text>
                </View>
                <Text className="text-[10px] font-bold text-slate-400 capitalize">
                  Tadi
                </Text>
              </View>
            ))}
          </Surface>
        </View>
      </ScrollView>
    </View>
  );
}
