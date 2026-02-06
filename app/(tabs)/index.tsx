import React, { useState, useEffect, useRef } from "react";
import {
  View,
  FlatList,
  ScrollView,
  Dimensions,
  Image,
  Animated,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text, Surface, Searchbar, IconButton } from "react-native-paper";
import { useRouter } from "expo-router";
import { getBooks, searchBooks } from "@/utils/data";
import { Book, User } from "@/types";
import { storage } from "@/utils/storage";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Search,
  Bell,
  ChevronRight,
  TrendingUp,
  Clock,
  LayoutGrid,
  CircleUser,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import FadeInDown from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [books, setBooks] = useState<Book[]>([]);
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const userData = await storage.getUser();
    setUser(userData);
    const allBooks = await getBooks();
    setBooks(allBooks);
    setFeaturedBooks(allBooks.slice(0, 5));
    const uniqueGenres = Array.from(
      new Set(allBooks.map((book) => book.genre)),
    ).sort();
    setCategories(["All", ...uniqueGenres]);
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || book.genre === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderFeaturedItem = ({ item }: { item: Book }) => (
    <TouchableOpacity
      onPress={() => router.push(`/book/${item.id}`)}
      className="mr-6 rounded-3xl overflow-hidden shadow-2xl"
      style={{ width: width * 0.75, height: 200 }}
    >
      <Image source={{ uri: item.image_url }} className="w-full h-full" />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.8)"]}
        className="absolute bottom-0 left-0 right-0 p-5"
      >
        <Text className="text-white font-bold text-xl" numberOfLines={1}>
          {item.title}
        </Text>
        <Text className="text-white/80 text-sm mt-1">{item.author}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderBookItem = ({ item }: { item: Book }) => (
    <TouchableOpacity
      onPress={() => router.push(`/book/${item.id}`)}
      className={`mb-6 flex-row items-center rounded-3xl p-3 border ${isDark ? "bg-slate-800/40 border-slate-800" : "bg-white border-slate-100"} shadow-sm`}
    >
      <Image
        source={{ uri: item.image_url }}
        className="w-24 h-32 rounded-2xl"
        resizeMode="cover"
      />
      <View className="flex-1 ml-4 justify-center">
        <View
          className={`px-2 py-1 rounded-lg self-start mb-2 ${isDark ? "bg-slate-700" : "bg-slate-100"}`}
        >
          <Text
            className={`text-[10px] font-bold ${isDark ? "text-slate-300" : "text-slate-500"}`}
          >
            {item.genre.toUpperCase()}
          </Text>
        </View>
        <Text
          className={`text-lg font-bold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text
          className={`text-sm mb-3 ${isDark ? "text-slate-400" : "text-slate-500"}`}
        >
          {item.author}
        </Text>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Clock size={12} color={isDark ? "#94a3b8" : "#64748b"} />
            <Text
              className={`ml-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}
            >
              {item.published_year}
            </Text>
          </View>
          <View
            className={`px-3 py-1 rounded-full ${item.available > 0 ? "bg-green-500/10" : "bg-red-500/10"}`}
          >
            <Text
              className={`text-[10px] font-bold ${item.available > 0 ? "text-green-500" : "text-red-500"}`}
            >
              {item.available > 0 ? t.available : t.outOfStock}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <LinearGradient
        colors={isDark ? ["#1e1b4b", "#0f172a"] : ["#e0e7ff", "#f8fafc"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: 120,
        }}
      >
        {/* Top Header */}
        <View className="px-6 flex-row justify-between items-center mb-8">
          <View>
            <Text
              className={`text-sm font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}
            >
              Selamat Pagi!
            </Text>
            <Text
              className={`text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {t.perpustakaan || "Librarian"}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity
              className={`p-3 rounded-2xl ${isDark ? "bg-slate-900/50" : "bg-white shadow-sm"}`}
            >
              <Bell size={20} color={isDark ? "#fff" : "#1e293b"} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/profile")}
              className={`p-0.5 rounded-full border-2 ${isDark ? "border-primary-500/50" : "border-primary-500"}`}
            >
              {user?.profile_image ? (
                <Image
                  source={{ uri: user.profile_image }}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <View
                  className={`w-10 h-10 rounded-full items-center justify-center ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
                >
                  <CircleUser
                    size={28}
                    color={isDark ? "#94a3b8" : "#64748b"}
                    strokeWidth={1.5}
                  />
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View className="px-6 mb-8">
          <Surface
            elevation={0}
            className={`flex-row items-center px-4 rounded-3xl border ${isDark ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-100 shadow-sm"}`}
          >
            <Search size={20} color={isDark ? "#94a3b8" : "#64748b"} />
            <Searchbar
              placeholder={t.searchBooks || "Cari buku favoritmu..."}
              onChangeText={setSearchQuery}
              value={searchQuery}
              className="flex-1 bg-transparent"
              mode="bar"
            />
          </Surface>
        </View>

        {/* Featured Section */}
        {selectedCategory === "All" && !searchQuery && (
          <View className="mb-10">
            <View className="px-6 flex-row justify-between items-end mb-5">
              <View className="flex-row items-center">
                <TrendingUp size={24} color="#6366f1" />
                <Text
                  className={`ml-2 text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                >
                  Terpopuler
                </Text>
              </View>
              <TouchableOpacity>
                <Text className="text-primary-500 font-bold">Lihat Semua</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={featuredBooks}
              renderItem={renderFeaturedItem}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingLeft: 24, paddingRight: 24 }}
              keyExtractor={(item) => `featured-${item.id}`}
            />
          </View>
        )}

        {/* Categories Section */}
        <View className="mb-8">
          <View className="px-6 flex-row items-center mb-5">
            <LayoutGrid size={24} color="#6366f1" />
            <Text
              className={`ml-2 text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {t.categories}
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: 24,
              paddingRight: 24,
              gap: 12,
            }}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl border ${
                  selectedCategory === cat
                    ? "bg-primary-500 border-primary-500 shadow-lg shadow-primary-500/30"
                    : isDark
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-slate-100 shadow-sm"
                }`}
              >
                <Text
                  className={`font-bold ${selectedCategory === cat ? "text-white" : isDark ? "text-slate-400" : "text-slate-500"}`}
                >
                  {cat === "All" ? t.all || "Semua" : cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Books List */}
        <View className="px-6">
          <View className="flex-row justify-between items-end mb-5">
            <Text
              className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {selectedCategory === "All" ? "Buku Terbaru" : selectedCategory}
            </Text>
            <Text
              className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}
            >
              {filteredBooks.length} Buku
            </Text>
          </View>

          {filteredBooks.map((item) => (
            <View key={item.id}>{renderBookItem({ item })}</View>
          ))}

          {filteredBooks.length === 0 && (
            <View className="py-20 items-center">
              <Text
                className={`text-lg font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}
              >
                Tidak ada buku ditemukan
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
