export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  category: string;
  rating: number;
  pages: number;
  publishedYear: number;
}

export const DUMMY_BOOKS: Book[] = [
  {
    id: "1",
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    description:
      "Sebuah buku yang memperkenalkan filsafat Stoisisme dalam konteks kehidupan modern di Indonesia. Membantu pembaca untuk menjadi lebih tenang dan tangguh dalam menghadapi tantangan hidup.",
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1541065600i/42502737.jpg",
    category: "Self Improvement",
    rating: 4.8,
    pages: 320,
    publishedYear: 2018,
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "Cara yang sangat efektif untuk membangun kebiasaan baik dan menghentikan kebiasaan buruk. James Clear menjelaskan bagaimana perubahan kecil dapat memberikan hasil yang luar biasa.",
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg",
    category: "Self Improvement",
    rating: 4.9,
    pages: 306,
    publishedYear: 2018,
  },
  {
    id: "3",
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    description:
      "Sebuah novel yang mengangkat tema tentang perjuangan aktivis mahasiswa di masa Orde Baru. Cerita yang menyentuh tentang rasa kehilangan, pengkhianatan, dan harapan.",
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1505307406i/36254167.jpg",
    category: "Fiction",
    rating: 4.7,
    pages: 394,
    publishedYear: 2017,
  },
  {
    id: "4",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    description:
      'Menelusuri sejarah manusia dari Zaman Batu hingga abad ke-21. Harari mengeksplorasi bagaimana biologi dan sejarah telah mendefinisikan kita dan meningkatkan pemahaman kita tentang apa artinya menjadi "manusia".',
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1590321849i/23692271.jpg",
    category: "History",
    rating: 4.6,
    pages: 443,
    publishedYear: 2011,
  },
  {
    id: "5",
    title: "Pulang",
    author: "Leila S. Chudori",
    description:
      "Mengisahkan tentang keluarga yang terpisah karena peristiwa politik 1965. Novel ini membawa kita melakukan perjalanan dari Paris ke Jakarta dalam pencarian identitas dan kepulangan.",
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1352703816i/16127117.jpg",
    category: "Fiction",
    rating: 4.5,
    pages: 452,
    publishedYear: 2012,
  },
  {
    id: "6",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    description:
      "Pelajaran abadi tentang kekayaan, ketamakan, dan kebahagiaan. Housel membagikan 19 cerita pendek yang mengeksplorasi cara-cara aneh orang berpikir tentang uang.",
    coverImage:
      "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1592535035i/51861214.jpg",
    category: "Finance",
    rating: 4.8,
    pages: 252,
    publishedYear: 2020,
  },
];
