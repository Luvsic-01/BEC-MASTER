import { StyleSheet } from 'react-native';
import { Text, View } from './Themed';
export default function VoiceRecorder(_props: { onReady: (uri: string, durationSeconds: number) => void; onDeleted: () => void }) { return <View style={styles.box}><Text style={styles.text}>录音功能需要 iPhone 原生音频权限；网页预览不提供本地录音。</Text></View>; }
const styles = StyleSheet.create({ box: { backgroundColor: '#FFF', borderRadius: 16, padding: 17, marginBottom: 12 }, text: { color: '#74827D', fontSize: 12, lineHeight: 19 } });
