import AsyncStorage from "@react-native-async-storage/async-storage";
import { Book } from "../constants/DummyData";

const KEYS = {
  USER: "user",
  FAVORITES: "favorites",
  BORROWED: "borrowed",
  THEME: "theme",
};

export const Storage = {
  // User Profile
  saveUser: async (user: any) => {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },
  getUser: async () => {
    const user = await AsyncStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  logout: async () => {
    await AsyncStorage.removeItem(KEYS.USER);
  },

  // Favorites
  getFavorites: async (): Promise<string[]> => {
    const favs = await AsyncStorage.getItem(KEYS.FAVORITES);
    return favs ? JSON.parse(favs) : [];
  },
  toggleFavorite: async (bookId: string) => {
    const favs = await Storage.getFavorites();
    const index = favs.indexOf(bookId);
    if (index > -1) {
      favs.splice(index, 1);
    } else {
      favs.push(bookId);
    }
    await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs));
    return favs;
  },

  // Borrowed Books
  getBorrowed: async (): Promise<any[]> => {
    const borrowed = await AsyncStorage.getItem(KEYS.BORROWED);
    return borrowed ? JSON.parse(borrowed) : [];
  },
  borrowBook: async (book: Book) => {
    const borrowed = await Storage.getBorrowed();
    const isAlreadyBorrowed = borrowed.some((item) => item.id === book.id);
    if (!isAlreadyBorrowed) {
      const newItem = {
        ...book,
        borrowDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      };
      borrowed.push(newItem);
      await AsyncStorage.setItem(KEYS.BORROWED, JSON.stringify(borrowed));
    }
  },
  returnBook: async (bookId: string) => {
    const borrowed = await Storage.getBorrowed();
    const filtered = borrowed.filter((item) => item.id !== bookId);
    await AsyncStorage.setItem(KEYS.BORROWED, JSON.stringify(filtered));
  },

  // Theme
  setTheme: async (theme: "light" | "dark") => {
    await AsyncStorage.setItem(KEYS.THEME, theme);
  },
  getTheme: async (): Promise<"light" | "dark"> => {
    const theme = await AsyncStorage.getItem(KEYS.THEME);
    return (theme as "light" | "dark") || "light";
  },
};
