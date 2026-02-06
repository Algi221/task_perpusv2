import React, { useState, useCallback } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Text, Surface } from "react-native-paper";
import { useRouter, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getBookById } from "@/utils/data";
import { storage } from "@/utils/storage";
import { Book } from "@/types";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Heart, BookOpen, Trash2 } from "lucide-react-native";

const { width } = Dimensions.get("window");

export default function FavoritesScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [favoriteBooks, setFavoriteBooks] = useState<Book[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, []),
  );

  const loadFavorites = async () => {
    const favoriteIds = await storage.getFavorites();
    const books = await Promise.all(favoriteIds.map((id) => getBookById(id)));
    setFavoriteBooks(books.filter((b) => b !== undefined) as Book[]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const removeFavorite = async (bookId: number) => {
    await storage.removeFavorite(bookId);
    setFavoriteBooks((prev) => prev.filter((b) => b.id !== bookId));
  };

  const renderItem = ({ item }: { item: Book }) => (
    <View className="mb-6" style={{ width: (width - 60) / 2 }}>
      <TouchableOpacity
        onPress={() => router.push(`/book/${item.id}`)}
        className="rounded-[32px] overflow-hidden shadow-sm"
      >
        <Image source={{ uri: item.image_url }} className="w-full h-60" />
        <TouchableOpacity
          onPress={() => removeFavorite(item.id)}
          className="absolute top-3 right-3 p-2 bg-rose-500 rounded-full"
        >
          <Heart size={16} color="#fff" fill="#fff" />
        </TouchableOpacity>
      </TouchableOpacity>
      <View className="mt-3 px-2">
        <Text
          className={`font-extrabold text-sm ${isDark ? "text-white" : "text-slate-900"}`}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text className="text-xs text-slate-500 font-medium" numberOfLines={1}>
          {item.author}
        </Text>
      </View>
    </View>
  );

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <View style={{ paddingTop: insets.top }} className="px-6 py-8">
        <Text
          className={`text-3xl font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
        >
          Koleksi Favorit
        </Text>
        <Text className="text-base text-slate-500 font-medium">
          {favoriteBooks.length} Buku tersimpan
        </Text>
      </View>

      <FlatList
        data={favoriteBooks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 24,
        }}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={
          <View className="items-center justify-center py-20 px-10">
            <View className="p-8 rounded-full bg-rose-500/10 mb-6">
              <Heart size={48} color="#f43f5e" />
            </View>
            <Text
              className={`text-lg font-bold text-center ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Belum Ada Favorit
            </Text>
            <Text className="text-slate-500 text-center mt-2">
              Buku yang kamu sukai akan disimpan di sini.
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)")}
              className="mt-8 bg-primary-500 px-8 py-4 rounded-3xl"
            >
              <Text className="text-white font-bold">Jelajahi Sekarang</Text>
            </TouchableOpacity>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
