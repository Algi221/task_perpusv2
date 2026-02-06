import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Switch,
  Alert,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Text, Surface, Portal, Modal } from "react-native-paper";
import { useRouter } from "expo-router";
import { storage } from "@/utils/storage";
import { useTheme } from "@/contexts/ThemeContext";
import {
  Moon,
  Sun,
  Globe,
  Bell,
  Shield,
  HelpCircle,
  Info,
  ChevronRight,
  ArrowLeft,
  Smartphone,
  Check,
} from "lucide-react-native";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SettingsScreen() {
  const router = useRouter();
  const { themeMode, setThemeMode, isDark } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const handleThemeChange = async (newTheme: "light" | "dark" | "auto") => {
    await setThemeMode(newTheme);
  };

  const menuSections = [
    {
      title: "Tampilan",
      items: [
        {
          id: "appearance",
          label: "Mode Gelap",
          icon: <Moon size={20} color="#6366f1" />,
          right: (
            <View
              className={`flex-row p-1 rounded-xl ${isDark ? "bg-slate-800" : "bg-slate-100"}`}
            >
              {(["light", "dark", "auto"] as const).map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => handleThemeChange(m)}
                  className={`px-3 py-1.5 rounded-lg ${themeMode === m ? (isDark ? "bg-indigo-500" : "bg-white shadow-sm") : ""}`}
                >
                  <Text
                    className={`text-[10px] font-bold ${themeMode === m ? (isDark ? "text-white" : "text-indigo-600") : "text-slate-500"}`}
                  >
                    {m.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ),
        },
        {
          id: "language",
          label: "Bahasa",
          value: language === "id" ? "Indonesia" : "English",
          icon: <Globe size={20} color="#10b981" />,
          onPress: () => setShowLanguageModal(true),
        },
      ],
    },
    {
      title: "Preferensi",
      items: [
        {
          id: "notif",
          label: "Notifikasi Push",
          icon: <Bell size={20} color="#f59e0b" />,
          right: (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: "#334155", true: "#6366f1" }}
            />
          ),
        },
      ],
    },
    {
      title: "Dukungan",
      items: [
        {
          id: "privacy",
          label: "Privasi & Keamanan",
          icon: <Shield size={20} color="#f43f5e" />,
          onPress: () => {},
        },
        {
          id: "help",
          label: "Pusat Bantuan",
          icon: <HelpCircle size={20} color="#3b82f6" />,
          onPress: () => {},
        },
        {
          id: "about",
          label: "Tentang Aplikasi",
          icon: <Info size={20} color="#8b5cf6" />,
          onPress: () => {},
        },
      ],
    },
  ];

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <Surface
          elevation={0}
          className={`px-6 pt-16 pb-8 ${isDark ? "bg-slate-900" : "bg-white"} rounded-b-[40px]`}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            className="mb-6 self-start p-2 rounded-xl bg-slate-500/10"
          >
            <ArrowLeft size={24} color={isDark ? "#fff" : "#1e293b"} />
          </TouchableOpacity>
          <Text
            className={`text-3xl font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}
          >
            Pengaturan
          </Text>
          <Text className="text-slate-500 font-medium">
            Kustomisasi pengalaman membaca kamu
          </Text>
        </Surface>

        {/* Sections */}
        {menuSections.map((section, idx) => (
          <View key={idx} className="mt-8 px-6">
            <Text className="ml-2 mb-3 text-xs font-bold text-slate-500 uppercase tracking-widest">
              {section.title}
            </Text>
            <Surface
              className={`rounded-[32px] overflow-hidden ${isDark ? "bg-slate-900" : "bg-white"}`}
              elevation={1}
            >
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.id}
                  disabled={!item.onPress}
                  onPress={item.onPress}
                  className={`flex-row items-center p-5 ${i !== section.items.length - 1 ? (isDark ? "border-b border-slate-800" : "border-b border-slate-50") : ""}`}
                >
                  <View
                    className={`p-2.5 rounded-2xl ${isDark ? "bg-slate-800" : "bg-slate-50"}`}
                  >
                    {item.icon}
                  </View>
                  <Text
                    className={`ml-4 flex-1 font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                  >
                    {item.label}
                  </Text>
                  {item.value && (
                    <Text className="mr-3 text-sm font-bold text-slate-500">
                      {item.value}
                    </Text>
                  )}
                  {item.right ||
                    (item.onPress && (
                      <ChevronRight size={18} color="#94a3b8" />
                    ))}
                </TouchableOpacity>
              ))}
            </Surface>
          </View>
        ))}

        {/* Version Info */}
        <View className="mt-10 items-center">
          <Smartphone size={24} color="#94a3b8" />
          <Text className="mt-2 text-slate-500 font-bold">
            Librarian Mobile
          </Text>
          <Text className="text-slate-500 opacity-50 text-xs">
            Versi 2.1.0 (Build 2026)
          </Text>
        </View>
      </ScrollView>

      {/* Language Modal */}
      <Portal>
        <Modal
          visible={showLanguageModal}
          onDismiss={() => setShowLanguageModal(false)}
          contentContainerStyle={{ margin: 24 }}
        >
          <Surface
            className={`p-8 rounded-[40px] ${isDark ? "bg-slate-900" : "bg-white"}`}
          >
            <Text
              className={`text-2xl font-extrabold mb-6 ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Pilih Bahasa
            </Text>

            <TouchableOpacity
              onPress={() => {
                setLanguage("id");
                setShowLanguageModal(false);
              }}
              className={`flex-row justify-between items-center p-5 rounded-3xl mb-3 ${language === "id" ? "bg-primary-500" : isDark ? "bg-slate-800" : "bg-slate-50"}`}
            >
              <Text
                className={`font-bold ${language === "id" ? "text-white" : isDark ? "text-white" : "text-slate-900"}`}
              >
                Bahasa Indonesia
              </Text>
              {language === "id" && <Check size={20} color="#fff" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setLanguage("en");
                setShowLanguageModal(false);
              }}
              className={`flex-row justify-between items-center p-5 rounded-3xl ${language === "en" ? "bg-primary-500" : isDark ? "bg-slate-800" : "bg-slate-50"}`}
            >
              <Text
                className={`font-bold ${language === "en" ? "text-white" : isDark ? "text-white" : "text-slate-900"}`}
              >
                English
              </Text>
              {language === "en" && <Check size={20} color="#fff" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowLanguageModal(false)}
              className="mt-6 py-4"
            >
              <Text className="text-center font-bold text-slate-500">
                Batal
              </Text>
            </TouchableOpacity>
          </Surface>
        </Modal>
      </Portal>
    </View>
  );
}
