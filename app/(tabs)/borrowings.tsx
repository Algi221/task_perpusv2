import React, { useState, useCallback } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Text, Surface } from "react-native-paper";
import { useRouter, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getBookById } from "@/utils/data";
import { storage } from "@/utils/storage";
import { Borrowing, Book } from "@/types";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

interface BorrowingWithBook extends Borrowing {
  book?: Book;
}

export default function BorrowingsScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [borrowings, setBorrowings] = useState<BorrowingWithBook[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadBorrowings();
      const interval = setInterval(loadBorrowings, 3000);
      return () => clearInterval(interval);
    }, []),
  );

  const loadBorrowings = async () => {
    try {
      const user = await storage.getUser();
      if (!user) return;

      const allBorrowings = await storage.getBorrowings();
      const userBorrowings = allBorrowings.filter(
        (b) => b.user_id === user.id,
      ) as BorrowingWithBook[];

      const borrowingsWithBooks = await Promise.all(
        userBorrowings.map(async (b) => ({
          ...b,
          book: await getBookById(b.book_id),
        })),
      );

      setBorrowings(
        borrowingsWithBooks.sort(
          (a, b) =>
            new Date(b.borrow_date).getTime() -
            new Date(a.borrow_date).getTime(),
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBorrowings();
    setRefreshing(false);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "borrowed":
        return {
          label: "Dipinjam",
          color: "#6366f1",
          icon: <BookOpen size={14} color="#6366f1" />,
          bg: "bg-indigo-500/10",
        };
      case "returned":
        return {
          label: "Kembali",
          color: "#10b981",
          icon: <CheckCircle2 size={14} color="#10b981" />,
          bg: "bg-green-500/10",
        };
      case "pending":
        return {
          label: "Menunggu",
          color: "#f59e0b",
          icon: <Clock size={14} color="#f59e0b" />,
          bg: "bg-amber-500/10",
        };
      case "approved":
        return {
          label: "Disetujui",
          color: "#8b5cf6",
          icon: <CheckCircle2 size={14} color="#8b5cf6" />,
          bg: "bg-purple-500/10",
        };
      case "rejected":
        return {
          label: "Ditolak",
          color: "#ef4444",
          icon: <XCircle size={14} color="#ef4444" />,
          bg: "bg-rose-500/10",
        };
      default:
        return {
          label: status,
          color: "#94a3b8",
          icon: <AlertCircle size={14} color="#94a3b8" />,
          bg: "bg-slate-500/10",
        };
    }
  };

  const renderItem = ({ item }: { item: BorrowingWithBook }) => {
    if (!item.book) return null;
    const config = getStatusConfig(item.status);

    return (
      <TouchableOpacity
        onPress={() => router.push(`/book/${item.book_id}`)}
        className={`mx-6 mb-5 overflow-hidden rounded-[32px] border ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"} shadow-sm`}
      >
        <View className="p-5 flex-row">
          <Image
            source={{ uri: item.book.image_url }}
            className="w-20 h-28 rounded-2xl"
          />
          <View className="flex-1 ml-4 justify-between">
            <View>
              <View className="flex-row justify-between items-start">
                <View
                  className={`px-2 py-1 rounded-lg ${config.bg} flex-row items-center`}
                >
                  {config.icon}
                  <Text
                    className="ml-1.5 text-[10px] font-bold"
                    style={{ color: config.color }}
                  >
                    {config.label.toUpperCase()}
                  </Text>
                </View>
                <Text className="text-[10px] font-bold text-slate-500">
                  ID: #{item.id.toString().slice(-5)}
                </Text>
              </View>
              <Text
                className={`mt-2 text-lg font-bold leading-5 ${isDark ? "text-white" : "text-slate-900"}`}
                numberOfLines={1}
              >
                {item.book.title}
              </Text>
              <Text className="text-xs text-slate-500 font-medium">
                {item.book.author}
              </Text>
            </View>

            <View className="flex-row items-center justify-between border-t border-slate-700/5 pt-3">
              <View>
                <Text className="text-[8px] font-bold text-slate-400 uppercase">
                  TENGGAT
                </Text>
                <Text
                  className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                >
                  {item.due_date}
                </Text>
              </View>
              <ChevronRight size={18} color="#94a3b8" />
            </View>
          </View>
        </View>
        {item.status === "borrowed" && (
          <LinearGradient
            colors={["#6366f1", "#a855f7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="h-1"
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <ScrollView
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 120 }}
      >
        <View
          className={`px-6 py-6 ${isDark ? "bg-slate-950/80" : "bg-slate-50/80"} backdrop-blur-md`}
        >
          <Text
            className={`text-3xl font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
          >
            Tiket Pinjam
          </Text>
          <Text className="text-base text-slate-500 font-medium">
            Lacak status peminjaman bukumu
          </Text>
        </View>

        <FlatList
          data={borrowings}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          ListEmptyComponent={
            <View className="items-center justify-center py-20 px-10">
              <View className="p-8 rounded-full bg-slate-500/10 mb-6">
                <BookOpen size={48} color="#94a3b8" />
              </View>
              <Text
                className={`text-lg font-bold text-center ${isDark ? "text-white" : "text-slate-900"}`}
              >
                Belum Ada Peminjaman
              </Text>
              <Text className="text-slate-500 text-center mt-2">
                Buku yang kamu pinjam akan muncul di sini.
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </ScrollView>
    </View>
  );
}
