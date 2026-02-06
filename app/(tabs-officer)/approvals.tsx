import React, { useState, useCallback } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Text, Surface } from "react-native-paper";
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getBookById } from "@/utils/data";
import { storage } from "@/utils/storage";
import { Borrowing, User } from "@/types";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Calendar,
  User as UserIcon,
  BookOpen,
  Filter,
  Check,
  X,
} from "lucide-react-native";

interface BorrowingWithBook extends Borrowing {
  book?: any;
  user?: User;
}

export default function OfficerApprovalsScreen() {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [borrowings, setBorrowings] = useState<BorrowingWithBook[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<"pending" | "all">("pending");

  useFocusEffect(
    useCallback(() => {
      loadBorrowings();
      const interval = setInterval(loadBorrowings, 3000);
      return () => clearInterval(interval);
    }, []),
  );

  const loadBorrowings = async () => {
    const allBorrowings = await storage.getBorrowings();
    const allUsers = await storage.getAllUsers();

    const borrowingsWithDetails = await Promise.all(
      allBorrowings.map(async (b: Borrowing) => ({
        ...b,
        book: await getBookById(b.book_id),
        user: allUsers.find((u: User) => u.id === b.user_id),
      })),
    );

    setBorrowings(
      borrowingsWithDetails.sort(
        (a, b) =>
          new Date(b.borrow_date).getTime() - new Date(a.borrow_date).getTime(),
      ),
    );
  };

  const handleAction = async (id: number, status: "approved" | "rejected") => {
    try {
      await storage.updateBorrowing(id, { status });
      await loadBorrowings();
    } catch (error) {
      console.error(error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBorrowings();
    setRefreshing(false);
  };

  const renderItem = ({ item }: { item: BorrowingWithBook }) => {
    if (!item.book || !item.user) return null;
    const isPending = item.status === "pending";

    return (
      <Surface
        className={`mx-6 mb-5 p-5 rounded-[32px] border ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-50"} shadow-sm`}
        elevation={1}
      >
        <View className="flex-row mb-4">
          <Image
            source={{ uri: item.book.image_url }}
            className="w-14 h-20 rounded-xl"
          />
          <View className="flex-1 ml-4 justify-center">
            <Text
              className={`font-extrabold text-base leading-5 ${isDark ? "text-white" : "text-slate-900"}`}
              numberOfLines={1}
            >
              {item.book.title}
            </Text>
            <View className="flex-row items-center mt-2">
              <View className="w-5 h-5 rounded-full bg-primary-500/10 items-center justify-center">
                <UserIcon size={10} color="#6366f1" />
              </View>
              <Text className="ml-2 text-xs font-bold text-slate-500">
                {item.user.name}
              </Text>
            </View>
          </View>
          <View
            className={`px-3 py-1.5 rounded-full self-start ${item.status === "pending" ? "bg-amber-500/10" : item.status === "approved" ? "bg-green-500/10" : "bg-rose-500/10"}`}
          >
            <Text
              className="text-[9px] font-black uppercase tracking-tighter"
              style={{
                color:
                  item.status === "pending"
                    ? "#f59e0b"
                    : item.status === "approved"
                      ? "#10b981"
                      : "#f43f5e",
              }}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center py-4 border-t border-slate-700/5">
          <View className="flex-row items-center">
            <Calendar size={14} color="#64748b" />
            <Text className="ml-2 text-xs font-bold text-slate-500">
              {item.borrow_date}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Clock size={14} color="#64748b" />
            <Text className="ml-2 text-xs font-bold text-slate-500">
              {item.due_date}
            </Text>
          </View>
        </View>

        {isPending && (
          <View className="flex-row gap-3 mt-2">
            <TouchableOpacity
              onPress={() => handleAction(item.id, "rejected")}
              className="flex-1 bg-rose-500/10 py-4 rounded-2xl flex-row items-center justify-center"
            >
              <X size={18} color="#f43f5e" />
              <Text className="ml-2 font-black text-rose-500 text-xs">
                TOLAK
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleAction(item.id, "approved")}
              className="flex-1 bg-green-500 py-4 rounded-2xl flex-row items-center justify-center shadow-lg shadow-green-500/30"
            >
              <Check size={18} color="#fff" />
              <Text className="ml-2 font-black text-white text-xs">
                SETUJUI
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </Surface>
    );
  };

  const filteredData = borrowings.filter(
    (b) => filter === "all" || b.status === "pending",
  );

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <View
        style={{ paddingTop: insets.top }}
        className="px-6 py-6 border-b border-slate-700/5"
      >
        <Text
          className={`text-3xl font-black ${isDark ? "text-white" : "text-slate-900"}`}
        >
          Persetujuan
        </Text>

        <View className="flex-row mt-6 p-1.5 rounded-3xl bg-slate-500/10">
          <TouchableOpacity
            onPress={() => setFilter("pending")}
            className={`flex-1 py-3 rounded-2xl items-center ${filter === "pending" ? (isDark ? "bg-slate-800" : "bg-white shadow-sm") : ""}`}
          >
            <Text
              className={`font-black text-xs ${filter === "pending" ? (isDark ? "text-white" : "text-slate-900") : "text-slate-500"}`}
            >
              MENUNGGU
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter("all")}
            className={`flex-1 py-3 rounded-2xl items-center ${filter === "all" ? (isDark ? "bg-slate-800" : "bg-white shadow-sm") : ""}`}
          >
            <Text
              className={`font-black text-xs ${filter === "all" ? (isDark ? "text-white" : "text-slate-900") : "text-slate-500"}`}
            >
              SEMUA
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 24, paddingBottom: 120 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20 px-10">
            <View className="p-8 rounded-full bg-slate-500/10 mb-6">
              <CheckCircle2 size={48} color="#94a3b8" />
            </View>
            <Text
              className={`text-lg font-bold text-center ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Semua Beres!
            </Text>
            <Text className="text-slate-500 text-center mt-2">
              Tidak ada permintaan peminjaman yang perlu diproses saat ini.
            </Text>
          </View>
        }
      />
    </View>
  );
}
