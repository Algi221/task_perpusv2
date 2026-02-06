import 'react-native-reanimated';
import { cssInterop } from 'react-native-css-interop';
import { 
  View, 
  Text as RNText, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  KeyboardAvoidingView, 
  FlatList, 
  Pressable, 
  SectionList, 
  TextInput as RNTextInput,
  ImageBackground
} from 'react-native';
import { 
  Surface, 
  TextInput, 
  Button, 
  IconButton, 
  Avatar, 
  Card, 
  Checkbox, 
  Chip, 
  DataTable, 
  FAB, 
  HelperText, 
  List, 
  ProgressBar, 
  RadioButton, 
  Searchbar, 
  Switch, 
  Text as PaperText,
  Portal,
  Modal
} from 'react-native-paper';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as LucideIcons from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

/**
 * SAFETY NET: NativeWind v4 tries to stringify props when printing upgrade warnings.
 * In React Navigation 7, stringifying the navigation object outside of context throws an error.
 * This patch prevents the entire app from crashing during this warning process.
 */
const originalStringify = JSON.stringify;
JSON.stringify = function(value, replacer, space) {
  try {
    return originalStringify(value, replacer, space);
  } catch (e: any) {
    if (e?.message?.includes('navigation context') || e?.message?.includes('NavigationContainer')) {
      return '"[NavigationObject]"';
    }
    throw e;
  }
} as any;

// Register all React Native core components
cssInterop(View, { className: 'style' });
cssInterop(RNText, { className: 'style' });
cssInterop(Image, { className: 'style' });
cssInterop(TouchableOpacity, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(ScrollView, { className: 'style' });
cssInterop(KeyboardAvoidingView, { className: 'style' });
cssInterop(FlatList, { className: 'style' });
cssInterop(SectionList, { className: 'style' });
cssInterop(RNTextInput, { className: 'style' });
cssInterop(ImageBackground, { className: 'style' });

// Register React Native Paper components
cssInterop(Surface, { className: 'style' });
cssInterop(TextInput, { className: 'style' });
cssInterop(Button, { className: 'style' });
cssInterop(IconButton, { className: 'style' });
cssInterop(PaperText, { className: 'style' });
cssInterop(Avatar.Icon, { className: 'style' });
cssInterop(Avatar.Image, { className: 'style' });
cssInterop(Avatar.Text, { className: 'style' });
cssInterop(Card, { className: 'style' });
cssInterop(Checkbox, { className: 'style' });
cssInterop(Chip, { className: 'style' });
cssInterop(Searchbar, { className: 'style' });
cssInterop(Modal, { className: 'style' });
cssInterop(Portal, { className: 'style' });
cssInterop(DataTable, { className: 'style' });
cssInterop(FAB, { className: 'style' });
cssInterop(HelperText, { className: 'style' });
cssInterop(List.Item, { className: 'style' });
cssInterop(List.Section, { className: 'style' });
cssInterop(List.Accordion, { className: 'style' });
cssInterop(ProgressBar, { className: 'style' });
cssInterop(RadioButton, { className: 'style' });
cssInterop(Switch, { className: 'style' });

// Register Animated components
cssInterop(Animated.View, { className: 'style' });
cssInterop(Animated.Text, { className: 'style' });
cssInterop(Animated.ScrollView, { className: 'style' });
cssInterop(Animated.Image, { className: 'style' });

// Register Expo & SafeArea components
cssInterop(LinearGradient, { className: 'style' });
cssInterop(BlurView, { className: 'style' });
cssInterop(SafeAreaProvider, { className: 'style' });
cssInterop(SafeAreaView, { className: 'style' });

// Register common Lucide icons used in the app
const iconsToRegister = [
  'User', 'Eye', 'EyeOff', 'Moon', 'Sun', 'GraduationCap', 'Users', 'Shield', 'Mail', 'Lock', 
  'Heart', 'Calendar', 'BookOpen', 'Tag', 'Clock', 'ArrowLeft', 'Share2', 'Bookmark', 
  'ChevronRight', 'Info', 'CircleUser', 'Bell', 'TrendingUp', 'LayoutGrid', 'History',
  'Settings', 'LogOut', 'Camera', 'Phone', 'ShieldCheck'
];

iconsToRegister.forEach(iconName => {
  const Icon = (LucideIcons as any)[iconName];
  if (Icon) {
    // @ts-ignore
    cssInterop(Icon, { className: 'style' });
  }
});
