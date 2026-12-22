import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const icon = (glyph: string) => function TabGlyph({ color }: { color: any }) { return <Text style={{ color, fontSize: 21 }}>{glyph}</Text>; };
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: Colors[colorScheme].tint, tabBarLabelStyle: { fontSize: 11 } }}>
    <Tabs.Screen name="index" options={{ title: '首页', tabBarIcon: icon('⌂') }} />
    <Tabs.Screen name="learn" options={{ title: '学习', tabBarIcon: icon('▣') }} />
    <Tabs.Screen name="report" options={{ title: '报告', tabBarIcon: icon('▥') }} />
    <Tabs.Screen name="profile" options={{ title: '我的', tabBarIcon: icon('●') }} />
  </Tabs>;
}
