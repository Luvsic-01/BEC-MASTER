export type VocabularyLevel = '基础' | '初级商务' | '商务核心';
export type VocabularySeed = {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningZh: string;
  example: string;
  collocations: string[];
  level: VocabularyLevel;
  topic: string;
};

// These are common English/BEC foundation words with manually checked examples and collocations.
export const vocabularySeed: VocabularySeed[] = [
  { id: 'vocab-arrange', word: 'arrange', phonetic: '/əˈreɪndʒ/', partOfSpeech: 'v.', meaningZh: '安排；筹备', example: 'I will arrange a meeting with the sales team.', collocations: ['arrange a meeting', 'arrange a visit'], level: '基础', topic: '工作日常' },
  { id: 'vocab-confirm', word: 'confirm', phonetic: '/kənˈfɜːm/', partOfSpeech: 'v.', meaningZh: '确认；证实', example: 'Please confirm your attendance by Friday.', collocations: ['confirm an appointment', 'confirm the details'], level: '基础', topic: '沟通' },
  { id: 'vocab-deadline', word: 'deadline', phonetic: '/ˈdedlaɪn/', partOfSpeech: 'n.', meaningZh: '截止日期；最后期限', example: 'We need to meet the deadline for the report.', collocations: ['meet a deadline', 'tight deadline'], level: '基础', topic: '工作日常' },
  { id: 'vocab-develop', word: 'develop', phonetic: '/dɪˈveləp/', partOfSpeech: 'v.', meaningZh: '发展；开发；培养', example: 'The company is developing a new training programme.', collocations: ['develop a product', 'develop skills'], level: '基础', topic: '发展' },
  { id: 'vocab-improve', word: 'improve', phonetic: '/ɪmˈpruːv/', partOfSpeech: 'v.', meaningZh: '改善；提高', example: 'The new process should improve customer service.', collocations: ['improve performance', 'improve efficiency'], level: '基础', topic: '工作日常' },
  { id: 'vocab-increase', word: 'increase', phonetic: '/ɪnˈkriːs/', partOfSpeech: 'v./n.', meaningZh: '增加；增长', example: 'The company hopes to increase sales this year.', collocations: ['increase sales', 'a significant increase'], level: '基础', topic: '数据' },
  { id: 'vocab-manage', word: 'manage', phonetic: '/ˈmænɪdʒ/', partOfSpeech: 'v.', meaningZh: '管理；设法完成', example: 'She manages a small team of designers.', collocations: ['manage a team', 'manage resources'], level: '基础', topic: '管理' },
  { id: 'vocab-meeting', word: 'meeting', phonetic: '/ˈmiːtɪŋ/', partOfSpeech: 'n.', meaningZh: '会议', example: 'The weekly meeting starts at nine o’clock.', collocations: ['attend a meeting', 'hold a meeting'], level: '基础', topic: '沟通' },
  { id: 'vocab-project', word: 'project', phonetic: '/ˈprɒdʒekt/', partOfSpeech: 'n.', meaningZh: '项目；计划', example: 'The project is on schedule and within budget.', collocations: ['project team', 'project plan'], level: '基础', topic: '项目' },
  { id: 'vocab-report', word: 'report', phonetic: '/rɪˈpɔːt/', partOfSpeech: 'n./v.', meaningZh: '报告；汇报', example: 'I need to finish the monthly report today.', collocations: ['write a report', 'annual report'], level: '基础', topic: '沟通' },
  { id: 'vocab-budget', word: 'budget', phonetic: '/ˈbʌdʒɪt/', partOfSpeech: 'n.', meaningZh: '预算', example: 'The department has a limited travel budget.', collocations: ['set a budget', 'within budget'], level: '初级商务', topic: '财务' },
  { id: 'vocab-client', word: 'client', phonetic: '/ˈklaɪənt/', partOfSpeech: 'n.', meaningZh: '客户', example: 'Our client is based in Singapore.', collocations: ['client meeting', 'client relationship'], level: '初级商务', topic: '客户' },
  { id: 'vocab-contract', word: 'contract', phonetic: '/ˈkɒntrækt/', partOfSpeech: 'n.', meaningZh: '合同；合约', example: 'Both parties signed the contract yesterday.', collocations: ['sign a contract', 'employment contract'], level: '初级商务', topic: '法律与采购' },
  { id: 'vocab-deliver', word: 'deliver', phonetic: '/dɪˈlɪvə/', partOfSpeech: 'v.', meaningZh: '交付；发表；实现', example: 'The supplier will deliver the equipment next week.', collocations: ['deliver a service', 'deliver on time'], level: '初级商务', topic: '运营' },
  { id: 'vocab-negotiation', word: 'negotiation', phonetic: '/nɪˌɡəʊʃiˈeɪʃn/', partOfSpeech: 'n.', meaningZh: '谈判；协商', example: 'The negotiation took several days.', collocations: ['business negotiation', 'negotiation skills'], level: '初级商务', topic: '沟通' },
  { id: 'vocab-profit', word: 'profit', phonetic: '/ˈprɒfɪt/', partOfSpeech: 'n.', meaningZh: '利润；收益', example: 'Higher sales led to an increase in profit.', collocations: ['make a profit', 'profit margin'], level: '初级商务', topic: '财务' },
  { id: 'vocab-recruit', word: 'recruit', phonetic: '/rɪˈkruːt/', partOfSpeech: 'v./n.', meaningZh: '招聘；新成员', example: 'The company plans to recruit two engineers.', collocations: ['recruit staff', 'recruitment process'], level: '初级商务', topic: '人力资源' },
  { id: 'vocab-supplier', word: 'supplier', phonetic: '/səˈplaɪə/', partOfSpeech: 'n.', meaningZh: '供应商', example: 'We are looking for a reliable supplier.', collocations: ['key supplier', 'supplier contract'], level: '初级商务', topic: '采购' },
  { id: 'vocab-target', word: 'target', phonetic: '/ˈtɑːɡɪt/', partOfSpeech: 'n./v.', meaningZh: '目标；以……为目标', example: 'The team exceeded its sales target.', collocations: ['sales target', 'target market'], level: '初级商务', topic: '销售' },
  { id: 'vocab-agenda', word: 'agenda', phonetic: '/əˈdʒendə/', partOfSpeech: 'n.', meaningZh: '议程；待办事项', example: 'The first item on the agenda is the budget.', collocations: ['meeting agenda', 'set the agenda'], level: '商务核心', topic: '会议' },
  { id: 'vocab-forecast', word: 'forecast', phonetic: '/ˈfɔːkɑːst/', partOfSpeech: 'n./v.', meaningZh: '预测；预报', example: 'The sales forecast has been revised upwards.', collocations: ['sales forecast', 'economic forecast'], level: '商务核心', topic: '数据' },
  { id: 'vocab-implement', word: 'implement', phonetic: '/ˈɪmplɪment/', partOfSpeech: 'v.', meaningZh: '实施；执行', example: 'The company will implement the new policy in June.', collocations: ['implement a plan', 'implement changes'], level: '商务核心', topic: '管理' },
  { id: 'vocab-margin', word: 'margin', phonetic: '/ˈmɑːdʒɪn/', partOfSpeech: 'n.', meaningZh: '利润率；余地', example: 'The business has a healthy profit margin.', collocations: ['profit margin', 'wide margin'], level: '商务核心', topic: '财务' },
  { id: 'vocab-outsource', word: 'outsource', phonetic: '/ˈaʊtsɔːs/', partOfSpeech: 'v.', meaningZh: '外包', example: 'They decided to outsource their IT support.', collocations: ['outsource production', 'outsource services'], level: '商务核心', topic: '运营' },
  { id: 'vocab-revenue', word: 'revenue', phonetic: '/ˈrevənjuː/', partOfSpeech: 'n.', meaningZh: '收入；营业额', example: 'Annual revenue rose by eight per cent.', collocations: ['annual revenue', 'generate revenue'], level: '商务核心', topic: '财务' },
  { id: 'vocab-strategy', word: 'strategy', phonetic: '/ˈstrætədʒi/', partOfSpeech: 'n.', meaningZh: '战略；策略', example: 'We need a clear strategy for entering the market.', collocations: ['business strategy', 'marketing strategy'], level: '商务核心', topic: '管理' },
  { id: 'vocab-sustainable', word: 'sustainable', phonetic: '/səˈsteɪnəbl/', partOfSpeech: 'adj.', meaningZh: '可持续的', example: 'The company is investing in sustainable energy.', collocations: ['sustainable growth', 'sustainable development'], level: '商务核心', topic: '发展' },
  { id: 'vocab-turnover', word: 'turnover', phonetic: '/ˈtɜːnəʊvə/', partOfSpeech: 'n.', meaningZh: '营业额；人员流动率', example: 'The company’s turnover increased last quarter.', collocations: ['annual turnover', 'staff turnover'], level: '商务核心', topic: '数据' },
];
