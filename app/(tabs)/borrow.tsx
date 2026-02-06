import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import {
  Button,
  Card,
  IconButton,
  ProgressBar,
  Text,
  useTheme,
} from "react-native-paper";
import Animated, { FadeInUp } from "react-native-reanimated";
import { Storage } from "../../hooks/useStorage";

export default function BorrowScreen() {
  const [borrowedBooks, setBorrowedBooks] = useState<any[]>([]);
  const theme = useTheme();

  const loadBorrowed = useCallback(async () => {
    const data = await Storage.getBorrowed();
    setBorrowedBooks(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadBorrowed();
    }, [loadBorrowed]),
  );

  const handleReturn = async (id: string) => {
    await Storage.returnBook(id);
    loadBorrowed();
  };

  const calculateProgress = (borrowDate: string, dueDate: string) => {
    const start = new Date(borrowDate).getTime();
    const end = new Date(dueDate).getTime();
    const now = Date.now();
    const total = end - start;
    const elapsed = now - start;
    return Math.min(Math.max(elapsed / total, 0), 1);
  };

  const renderBorrowedItem = ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => {
    const progress = calculateProgress(item.borrowDate, item.dueDate);
    const daysLeft = Math.ceil(
      (new Date(item.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
    );

    return (
      <Animated.View entering={FadeInUp.delay(index * 100)}>
        <Card style={styles.card}>
          <View style={styles.cardContent}>
            <Image source={{ uri: item.coverImage }} style={styles.cover} />
            <View style={styles.info}>
              <Text variant="titleMedium" numberOfLines={1}>
                {item.title}
              </Text>
              <Text variant="bodySmall" style={styles.author}>
                {item.author}
              </Text>

              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <Text variant="labelSmall">Status Peminjaman</Text>
                  <Text
                    variant="labelSmall"
                    style={{
                      color:
                        daysLeft < 2
                          ? theme.colors.error
                          : theme.colors.primary,
                    }}
                  >
                    {daysLeft > 0 ? `${daysLeft} hari lagi` : "Terlambat!"}
                  </Text>
                </View>
                <ProgressBar
                  progress={progress}
                  color={
                    daysLeft < 2 ? theme.colors.error : theme.colors.primary
                  }
                  style={styles.progressBar}
                />
              </View>

              <Button
                mode="outlined"
                onPress={() => handleReturn(item.id)}
                style={styles.returnButton}
                labelStyle={styles.returnButtonLabel}
              >
                Kembalikan
              </Button>
            </View>
          </View>
        </Card>
      </Animated.View>
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <FlatList
        data={borrowedBooks}
        renderItem={renderBorrowedItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <IconButton icon="book-off" size={64} style={{ opacity: 0.2 }} />
            <Text variant="bodyLarge" style={styles.emptyText}>
              Anda belum meminjam buku apapun.
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Cari buku menarik di Beranda!
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 16,
  },
  card: {
    borderRadius: 16,
    elevation: 2,
  },
  cardContent: {
    flexDirection: "row",
    padding: 12,
  },
  cover: {
    width: 80,
    height: 110,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },
  author: {
    opacity: 0.6,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  returnButton: {
    marginTop: 12,
    borderRadius: 8,
    borderColor: "#e0e0e0",
  },
  returnButtonLabel: {
    fontSize: 12,
  },
  emptyState: {
    marginTop: 150,
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  emptySubtext: {
    textAlign: "center",
    opacity: 0.5,
    marginTop: 4,
  },
});
