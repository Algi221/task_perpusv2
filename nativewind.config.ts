import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Surface, TextInput, Button, IconButton } from 'react-native-paper';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

// Export all components that need NativeWind className support
export const nativewindComponents = {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Surface,
  TextInput,
  Button,
  IconButton,
  AnimatedView: Animated.View,
  LinearGradient,
};
