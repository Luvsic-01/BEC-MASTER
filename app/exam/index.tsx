import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useExamHistory, useExamPapers } from '@/lib/examRepository';

export default function ExamIndex() {
  const { items } = useExamPapers(); const history = useExamHistory(); const paper = items[0];
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.kicker}>BEC VANTAGE</Text><Text style={styles.title}>专项训练与模拟考试</Text>
    <Text style={styles.note}>四科均衡训练，成绩仅用于学习反馈，不等同于 Cambridge 官方成绩。</Text>
    <Text style={styles.section}>四科专项入口</Text>
    <View style={styles.grid}>{[['阅读','/reading','理解商务文本'],['听力','/listening','听取会议与谈判信息'],['写作','/writing','完成商务邮件与提案'],['口语','/speaking','练习表达与协商']].map(([label, href, sub]) => <Link key={label} href={href as any} asChild><Pressable style={styles.card}><Text style={styles.cardTitle}>{label}</Text><Text style={styles.cardSub}>{sub}</Text><Text style={styles.arrow}>›</Text></Pressable></Link>)}</View>
    {paper && <View style={styles.mock}><Text style={styles.mockKicker}>原创缩减版样卷</Text><Text style={styles.mockTitle}>{paper.title}</Text><Text style={styles.note}>{paper.description}</Text><Text style={styles.meta}>阅读 {paper.reading.length} 篇 · 听力 {paper.listening.length} 段 · 写作 {paper.writing.length} 题 · 口语 {paper.speaking.length} 题</Text><Link href={`/exam/mock/${paper.id}`} asChild><Pressable style={styles.primary}><Text style={styles.primaryText}>开始模拟考试</Text></Pressable></Link></View>}
    <Text style={styles.section}>历史记录</Text>{history.length === 0 ? <Text style={styles.empty}>还没有考试记录，完成一次样卷后会显示在这里。</Text> : history.map((item) => <View style={styles.history} key={item.id}><Text style={styles.cardTitle}>客观题 {item.objectiveScore}/{item.objectiveTotal}</Text><Text style={styles.note}>{new Date(item.submittedAt).toLocaleString()} · 用时 {Math.floor(item.elapsedSeconds / 60)} 分钟</Text></View>)}
  </ScrollView></View>;
}
const styles = StyleSheet.create({ screen:{flex:1,backgroundColor:'#F7F8FA'},content:{padding:22,paddingTop:58,paddingBottom:36},kicker:{color:'#2D6A58',fontWeight:'700',letterSpacing:1.3},title:{color:'#17221F',fontSize:29,fontWeight:'800',marginTop:8},note:{color:'#6B7773',fontSize:13,lineHeight:20,marginTop:7},section:{color:'#17221F',fontSize:19,fontWeight:'700',marginTop:25,marginBottom:12},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},card:{backgroundColor:'#FFF',borderRadius:16,width:'48%',padding:16,marginBottom:10,minHeight:98},cardTitle:{color:'#17221F',fontWeight:'700',fontSize:16},cardSub:{color:'#7C8984',fontSize:12,lineHeight:17,marginTop:6},arrow:{color:'#2D6A58',fontSize:22,position:'absolute',right:13,bottom:10},mock:{backgroundColor:'#173F35',borderRadius:18,padding:19,marginTop:8},mockKicker:{color:'#B8D9CA',fontSize:12,fontWeight:'700'},mockTitle:{color:'#FFF',fontWeight:'800',fontSize:19,marginTop:7},meta:{color:'#D9F2E5',fontSize:12,marginTop:10},primary:{backgroundColor:'#A7E1C2',borderRadius:12,padding:14,alignItems:'center',marginTop:16},primaryText:{color:'#173F35',fontWeight:'800'},empty:{color:'#8A9691',fontSize:13},history:{backgroundColor:'#FFF',borderRadius:14,padding:15,marginBottom:9}});
