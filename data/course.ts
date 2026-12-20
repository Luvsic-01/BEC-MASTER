export type StudyTask = { id: string; title: string; duration: number; type: string; done: boolean };
export const weeklyPlan = { week: 1, title: '英语基础', todayTasks: [
  { id: 'vocab-1', title: '基础词汇：日常与工作', duration: 25, type: '词汇', done: true }, { id: 'grammar-1', title: '语法：句子成分入门', duration: 30, type: '语法', done: true }, { id: 'sentence-1', title: '句型：介绍自己与工作', duration: 20, type: '句型', done: true }, { id: 'reading-1', title: '分级阅读：A working day', duration: 25, type: '阅读', done: true }, { id: 'review-1', title: '间隔复习与学习回顾', duration: 20, type: '复习', done: true }, { id: 'writing-1', title: '写作：写出 5 个完整句子', duration: 20, type: '写作', done: true },
] as StudyTask[] };
export const learningModules = [
  { id: 'vocabulary', title: '词汇', subtitle: '分级词汇与间隔复习', icon: '📚', progress: 0 }, { id: 'grammar', title: '语法', subtitle: '从基础到商务语法', icon: '🧩', progress: 0 }, { id: 'sentences', title: '句型', subtitle: '结构分析与常用表达', icon: '💬', progress: 0 }, { id: 'reading', title: '阅读', subtitle: '分级文章与理解练习', icon: '📖', progress: 0 }, { id: 'listening', title: '听力', subtitle: '音频与理解测试', icon: '🎧', progress: 0 }, { id: 'writing', title: '写作', subtitle: '商务邮件与写作训练', icon: '✍️', progress: 0 }, { id: 'speaking', title: '口语', subtitle: '跟读、录音与表达', icon: '🎙️', progress: 0 }, { id: 'bec', title: 'BEC 考试', subtitle: '四部分专项与模拟', icon: '🎯', progress: 0 },
];
