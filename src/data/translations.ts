import {
  CorporateCompany,
  CulturalSpot,
  FacultyMember,
  Language,
  LocalizedText,
  SectionId,
} from '../types';
import { MEDIA } from './media';

export const LANGUAGE_OPTIONS: {
  code: Language;
  label: string;
  nativeLabel: string;
  shortLabel: string;
}[] = [
  { code: 'ko', label: '한국어', nativeLabel: '한국어 (Korean)', shortLabel: '한국어' },
  { code: 'en', label: 'ENGLISH', nativeLabel: 'English', shortLabel: 'ENG' },
  { code: 'zh', label: '中文', nativeLabel: '中文 (Chinese)', shortLabel: '中文' },
];

export const SECTION_ORDER: { id: SectionId; label: LocalizedText }[] = [
  { id: 'hero', label: { ko: '캠프 홈', en: 'Camp Home', zh: '营地首页' } },
  { id: 'apply-top', label: { ko: '초기 상담 신청', en: 'Quick Inquiry', zh: '快速报名' } },
  { id: 'overview', label: { ko: '캠프 소개', en: 'Overview', zh: '项目简介' } },
  { id: 'corporate', label: { ko: '글로벌 기업 탐방', en: 'Global Tech', zh: '名企参访' } },
  { id: 'culture', label: { ko: '시애틀 문화체험', en: 'Culture Tour', zh: '文化体验' } },
  { id: 'apply-mid', label: { ko: '중간 상담 신청', en: 'Mid-Page Form', zh: '在线咨询' } },
  { id: 'curriculum', label: { ko: '커리큘럼 · 강사진', en: 'Curriculum', zh: '课程师资' } },
  { id: 'schedule', label: { ko: '4주 일정 · 식단', en: 'Schedule', zh: '日程餐饮' } },
  { id: 'comparison', label: { ko: '타 캠프 비교', en: 'Comparison', zh: '营地对比' } },
  { id: 'leadership', label: { ko: '현지 대표 · 법인', en: 'Leadership', zh: '领队机构' } },
  { id: 'apply-end', label: { ko: '최종 상담 신청', en: 'Final Inquiry', zh: '最终报名' } },
];

export const UI_TEXT = {
  brandWordmark: 'OHC × CHANNEL & GLOBAL',
  nav: {
    overview: { ko: '캠프 소개', en: 'Overview', zh: '项目简介' },
    corporate: { ko: '글로벌 기업', en: 'Global Tech', zh: '名企参访' },
    curriculum: { ko: '커리큘럼', en: 'Curriculum', zh: '课程设置' },
    schedule: { ko: '일정 · 비교', en: 'Schedule', zh: '日程对比' },
    culture: { ko: '문화체험', en: 'Culture', zh: '文化体验' },
    applyCta: { ko: '상담 신청', en: 'Apply Now', zh: '立即咨询' },
  },
  languageBar: {
    title: {
      ko: '언어 선택 · 언제든 변경 가능',
      en: 'Select Language · Switch Anytime',
      zh: '选择语言 · 随时切换',
    },
  },
  hero: {
    kicker: {
      ko: 'OHC × 채널앤글로벌 · 2013년 설립 시애틀 4주 글로벌 캠프',
      en: 'OHC × Channel & Global · Est. 2013 Seattle 4-Week Camp',
      zh: 'OHC × Channel & Global · 创立于2013年 西雅图4周全球研学营',
    },
    headline: {
      ko: '아이의 무한한 잠재력을 깨워주세요',
      en: 'Awaken Your Child’s Limitless Global Potential',
      zh: '唤醒孩子无限的全球成长潜能',
    },
    subheadline: {
      ko: '시애틀 영어 동기부여 글로벌 캠프 — 원어민 집중 ESL 영어 수업과 마이크로소프트·보잉·스타벅스·코스트코·아마존 현장 벤치마킹이 결합된 4주 몰입 과정입니다.',
      en: 'Seattle English Motivation Global Camp — A 4-week immersive program uniting daily native ESL instruction with direct benchmarking visits to Microsoft, Boeing, Starbucks, Costco, and Amazon.',
      zh: '西雅图英语激励全球研学营 — 将每日全真外教ESL英语课程与微软、波音、星巴克、开市客、亚马逊实地名企参访深度融合的4周沉浸式项目。',
    },
    primaryCta: {
      ko: '무료 상담 신청하기',
      en: 'Request Consultation',
      zh: '申请免费咨询',
    },
    secondaryCta: {
      ko: '글로벌 기업 탐방 보기',
      en: 'Explore Tech Visits',
      zh: '浏览名企参访',
    },
    stats: [
      { value: '4 Weeks', label: { ko: '시애틀 현지 몰입 + 밴쿠버 2박 3일', en: 'Seattle Immersion + Vancouver 2N3D', zh: '西雅图沉浸研学 + 温哥华3天2夜' } },
      { value: '0 Accidents', label: { ko: '2013년 설립 이후 무사고 안전 운영', en: 'Zero-Accident Record Since 2013', zh: '2013年设立以来零安全事故记录' } },
      { value: '5 Global Giants', label: { ko: 'MS · 보잉 · 스타벅스 · 코스트코 · 아마존', en: 'Microsoft · Boeing · Starbucks · Costco · Amazon', zh: '微软 · 波音 · 星巴克 · 开市客 · 亚马逊' } },
      { value: 'Door-to-Door', label: { ko: '전담자 동행 & 항공료 포함 올인원', en: 'Chaperoned & Airfare Included', zh: '全程专人陪护 · 含往返机票' } },
    ],
  },
  stepNav: {
    prev: { ko: '위로 이동', en: 'Previous Section', zh: '上一版块' },
    next: { ko: '아래로 이동', en: 'Next Section', zh: '下一版块' },
    top: { ko: '맨 위로', en: 'Back to Top', zh: '回到顶部' },
  },
  floating: {
    sectionsTitle: { ko: '섹션 바로가기', en: 'Sections', zh: '版块导航' },
    smsTitle: { ko: '문자 빠른 상담', en: 'SMS Quick Desk', zh: '短信快速咨询' },
    applyBtn: { ko: '상담신청서 작성', en: 'Open Inquiry Form', zh: '填写报名咨询表' },
    collapse: { ko: '사이드바 접기', en: 'Minimize', zh: '收起侧栏' },
    expand: { ko: '메뉴 · 언어', en: 'Menu & Lang', zh: '菜单 · 语言' },
  },
  overview: {
    title: { ko: '채널캠프 소개 및 핵심 경쟁력', en: 'Program Pillars & Camp Advantages', zh: '营地介绍与核心优势' },
    subtitle: {
      ko: '영국 런던 본사(Holmes Education Group)와 한국 채널앤글로벌㈜의 13년 노하우가 결합된 안전·어학·미래 동기부여 프로그램입니다.',
      en: 'Combining Holmes Education Group (London HQ) and Channel & Global’s 13-year track record in safe, speaking-focused, future-ready study camps.',
      zh: '结合英国伦敦总部（Holmes Education Group）与韩国Channel & Global 13年专业经验的安全、口语强化与未来激励项目。',
    },
    meta: [
      { label: { ko: '설립 연도', en: 'Established', zh: '创立年份' }, value: '2013' },
      { label: { ko: '글로벌 본사', en: 'Head Office', zh: '全球总部' }, value: '24 Great Chapel St, London W1F 8FS, UK' },
      { label: { ko: '시애틀 기후', en: 'Climate', zh: '西雅图气候' }, value: { ko: '해양성 온화 기후 (겨울 극한 추위 없음)', en: 'Mild Marine Climate (No Extreme Cold)', zh: '温和海洋性气候（冬季无严寒）' } },
    ],
    pillars: [
      {
        num: '01',
        title: { ko: '안전 중심 Door-to-Door 동행', en: 'Door-to-Door Safety Protocol', zh: '全程门到门安全护航' },
        body: {
          ko: '인천 출발부터 시애틀 현지 숙소·학교·귀국까지 전담 인솔자가 동행하며 2013년 이후 단 한 차례의 사고도 없는 안전한 캠프를 운영합니다.',
          en: 'Dedicated chaperones accompany students from departure to housing, school, and return — maintaining a zero-accident record since 2013.',
          zh: '从出发到西雅图住宿、学校及返程全程专人陪同管理饮食与适应，2013年至今保持零事故安全记录。',
        },
      },
      {
        num: '02',
        title: { ko: '철저한 스피킹 중심 어학 학교', en: 'Speaking-First ESL School', zh: '彻底以口语交流为核心' },
        body: {
          ko: '정규 3시간 + 집중 대화·토론 2시간 구성으로 읽기·듣기·말하기·쓰기를 통합 학습하며 실제 의사소통 역량을 끌어올립니다.',
          en: '3 hours of General English plus 2 hours of interactive speaking & debate daily to build real-world fluency across all four skills.',
          zh: '每天3小时核心英语+2小时口语讨论强化课，全方位提升听、说、读、写实际沟通能力。',
        },
      },
      {
        num: '03',
        title: { ko: '검증된 Teaching House 교사진', en: 'Certified Teaching House Faculty', zh: 'Teaching House 严格师资' },
        body: {
          ko: '교사 양성 기관 Teaching House를 운영하는 Holmes Education Group 소속으로, TESOL·DELTA·CELTA 자격 교사를 엄격히 선발합니다.',
          en: 'Part of Holmes Education Group (operator of Teaching House teacher training), staffing TESOL, DELTA, and CELTA-certified instructors.',
          zh: '隶属运营Teaching House教师培训机构的Holmes教育集团，严格选拔持有TESOL、DELTA、CELTA资质的资深教师。',
        },
      },
      {
        num: '04',
        title: { ko: '미래를 선도하는 글로벌 기업 탐방', en: 'Global Industry Benchmarking', zh: '全球顶尖名企实地探访' },
        body: {
          ko: '미국 최첨단 산업의 중심 시애틀에서 MS, 보잉, 스타벅스, 코스트코, 아마존을 직접 방문하고 기업의 핵심 가치와 전략을 학습합니다.',
          en: 'Direct on-site benchmarking at Microsoft, Boeing, Starbucks, Costco, and Amazon to inspire long-term academic and career vision.',
          zh: '走进全球创新中心西雅图，实地参访微软、波音、星巴克、开市客与亚马逊，学习核心企业文化与创新战略。',
        },
      },
      {
        num: '05',
        title: { ko: '다양한 교외 액티비티 및 명소 탐방', en: 'Immersive Cultural Activities', zh: '丰富校外活动与文化名胜' },
        body: {
          ko: '워싱턴대학교, 스페이스 니들, 뮤지엄 오브 플라이트, 밴쿠버 2박 3일 문화탐방 등 교실 밖에서 영어로 소통하는 즐거움을 경험합니다.',
          en: 'University of Washington, Space Needle, Museum of Flight, and a 3-day Vancouver cultural excursion reinforce English beyond the classroom.',
          zh: '华盛顿大学、太空针塔、飞行博物馆及温哥华3天2夜文化之旅，让学生在真实场景中快乐运用英语。',
        },
      },
      {
        num: '06',
        title: { ko: '단독 숙소 & 한식·현지 특화 식단', en: 'Private Lodging & Balanced Meals', zh: '独立住宿与营养中韩+本地餐饮' },
        body: {
          ko: '홈스테이 편차를 없앤 단독 진행 숙소와 직접 조리하는 균형 잡힌 한식 식단, 시애틀 로컬 특화 음식을 함께 제공합니다.',
          en: 'Private dedicated housing eliminates homestay variance, paired with freshly prepared Korean home meals and signature Seattle dishes.',
          zh: '独立管理住宿消除寄宿家庭差异，提供现做营养餐食与西雅图特色美食体验。',
        },
      },
    ],
  },
  corporate: {
    title: { ko: '시애틀 글로벌 빅테크 · 선도기업 벤치마킹', en: 'Seattle Global Corporate Benchmarking', zh: '西雅图全球科技与商业名企参访' },
    subtitle: {
      ko: '단순 기념사진 견학을 넘어, 각 기업의 핵심 가치·혁신 전략·조직 문화를 현장에서 학습하는 실전형 글로벌 인재 프로그램입니다. 사진을 클릭하면 크게 볼 수 있습니다.',
      en: 'More than sightseeing — students study each enterprise’s core values, innovation strategy, and workplace culture on-site. Click any photo to enlarge.',
      zh: '不止于观光打卡，而是深入学习各大世界名企的核心价值观、创新战略与组织文化。点击任意照片可放大浏览更多现场图集。',
    },
    photoCountSuffix: { ko: '장 현장 사진', en: 'Photos', zh: '张现场图集' },
    keyTakeawaysLabel: { ko: '핵심 배울 점', en: 'Key Learning Objectives', zh: '核心研学要点' },
    galleryHint: { ko: '현장 & 캠퍼스 사진 갤러리 (클릭하여 확대)', en: 'On-Site & Campus Gallery (Click to Expand)', zh: '现场与园区图集（点击放大查看）' },
  },
  culture: {
    title: { ko: '시애틀 명소 및 문화체험 안내', en: 'Seattle Landmarks & Cultural Immersion', zh: '西雅图城市文化与名胜体验' },
    subtitle: {
      ko: '워싱턴 대학교와 시애틀 센터의 대표 박물관, 공공 시장, 도서관까지 매주 다채로운 체험 활동을 진행합니다.',
      en: 'Weekly curated field excursions across Seattle Center, iconic museums, maritime waterfronts, and architectural landmarks.',
      zh: '涵盖西雅图中心、科技艺术博物馆、公共市场与地标建筑的每周精选文化实践活动。',
    },
  },
  curriculum: {
    title: { ko: 'OHC 교육과정 · 레벨테스트 · 전문 강사진', en: 'OHC Curriculum, Testing & Faculty', zh: 'OHC 课程体系 · 分级测试 · 专业师资' },
    subtitle: {
      ko: '주 1회 레벨테스트(Topic Listening & Speaking Interview)를 통해 학생 수준에 맞춘 담임제 맞춤형 영어 수업을 운영합니다.',
      en: 'Weekly Topic Listening & Speaking Interviews place every student into level-matched classes led by dedicated homeroom instructors.',
      zh: '每周一次分级听力与口语面试测评，依据学生水平开展小班定制化英语教学。',
    },
    steps: [
      {
        step: 'Step 1',
        title: 'Learn English',
        items: {
          ko: ['일반영어 (General English)', '일반영어+', '집중영어 (Elective)', '대화 및 발음', '상급반 준비', 'IELTS 준비', '학업 목적의 영어', '회화 및 문법 기술', '1:1 수업'],
          en: ['General English', 'General English+', 'Intensive English', 'Conversation & Pronunciation', 'Upper-Level Prep', 'IELTS Preparation', 'English for Academic Purposes', 'Speaking & Grammar Skills', '1:1 Tutoring'],
          zh: ['通用英语 (General English)', '通用英语强化+', '集中强化英语', '口语与发音训练', '高阶班预备', 'IELTS 雅思预备', '学术英语 (EAP)', '会话与语法技巧', '1对1专项辅导'],
        },
      },
      {
        step: 'Step 2',
        title: 'Holmes Education Group Partners',
        items: {
          ko: ['Sol Campus', 'Teaching House', 'Holmes Institute – 고등 교육 프로그램', 'Holmes Institute – 디플로마 프로그램 (VET Level)', 'Holmes Institute – Secondary Years 11 & 12', 'University of Worcester International College (UWIC)'],
          en: ['Sol Campus', 'Teaching House', 'Holmes Institute – Higher Education', 'Holmes Institute – Diploma (VET Level)', 'Holmes Institute – Secondary Years 11 & 12', 'University of Worcester International College (UWIC)'],
          zh: ['Sol Campus', 'Teaching House', 'Holmes Institute 高等教育项目', 'Holmes Institute 文凭课程 (VET Level)', 'Holmes Institute 中学 11 & 12 年级', '伍斯特大学国际学院 (UWIC)'],
        },
      },
      {
        step: 'Step 3',
        title: 'Teacher Training & Development',
        items: {
          ko: ['해외 선생님을 위한 영어 프로그램', 'CELTA – 성인 영어 교육 수료증', 'Cambridge Delta – 외국어로서의 영어교사 자격증', '집중 TOEFL 준비', 'St Mary’s University London (SMULIC)', '경영 영어 (Business English)'],
          en: ['Teacher English Development', 'CELTA Certification', 'Cambridge DELTA Qualification', 'Intensive TOEFL Prep', 'St Mary’s University London (SMULIC)', 'Business English'],
          zh: ['海外英语教师进修项目', 'CELTA 国际英语教学证书', '剑桥 DELTA 英语教师资格', '托福集中备考 (TOEFL)', '伦敦圣玛丽大学国际学院 (SMULIC)', '商务英语 (Business English)'],
        },
      },
    ],
    tracks: [
      {
        title: { ko: '일반영어 (General English) — 레벨별 수업', en: 'General English — Level-Based Core', zh: '通用英语 (General English) — 分级核心课' },
        hours: { ko: '1일 3시간', en: '3 Hours / Day', zh: '每日 3 小时' },
        bullets: {
          ko: ['레벨 별 담임제 맞춤형 수업', '매일 다른 주제로 읽기·듣기·쓰기·말하기 통합 학습', '말하기 중심 수업으로 실질적 의사소통 능력 향상'],
          en: ['Dedicated level-matched homeroom teacher', 'Daily rotating themes across Reading, Listening, Writing & Speaking', 'Speaking-centered instruction for practical fluency'],
          zh: ['按水平分班的班主任定制课程', '每日不同主题听说读写四项综合训练', '以口语输出为核心，切实提升交流能力'],
        },
      },
      {
        title: { ko: '집중영어 (Elective English) — 대화와 토론', en: 'Elective English — Dialogue & Debate', zh: '强化选修英语 (Elective) — 对话与辩论' },
        hours: { ko: '1일 2시간', en: '2 Hours / Day', zh: '每日 2 小时' },
        bullets: {
          ko: ['다양한 시사·문화 주제로 대화 및 토론 수업', '정규 수업에서 부족한 영역을 별도 집중 보완', '발음 교정 및 Speaking 위주의 실전 트레이닝'],
          en: ['Structured discussions and debates on real-world topics', 'Targeted reinforcement for individual skill gaps', 'Pronunciation coaching and intensive speaking drills'],
          zh: ['围绕多元主题开展小组对话与辩论', '针对核心课程薄弱环节进行专项补强', '发音纠正与高密度口语实战训练'],
        },
      },
    ],
    domains: [
      {
        area: { ko: '발음 / 말하기', en: 'Pronunciation & Speaking', zh: '发音与口语' },
        desc: {
          ko: '매일 주제에 맞는 표현법과 발음을 반복 연습하며 개개인 발음 교정으로 악센트를 자연스럽게 개선합니다.',
          en: 'Daily topic expressions with individualized pronunciation coaching to build natural clarity and reduce accent barriers.',
          zh: '结合每日主题表达进行系统发音练习，一对一纠音改善口音。',
        },
      },
      {
        area: { ko: '기본 회화', en: 'Core Conversation', zh: '日常会话' },
        desc: {
          ko: '레벨별 핵심 표현을 익히고 공항·레스토랑·기업 탐방 등 실제 상황에서 즉시 활용하는 스피킹 액티비티를 진행합니다.',
          en: 'Interactive speaking activities applying level-appropriate expressions in real-world scenarios.',
          zh: '结合机场、餐厅、研学等真实场景开展互动口语实践。',
        },
      },
      {
        area: { ko: '표현 / 숙어', en: 'Idioms & Expressions', zh: '地道表达与习语' },
        desc: {
          ko: '매주 달라지는 주제에 맞춰 원어민이 자주 쓰는 표현과 숙어를 익히고 실전 대화에서 활용합니다.',
          en: 'Weekly thematic idioms and phrasal expressions practiced in live peer conversations.',
          zh: '每周围绕新主题学习地道习语与惯用表达并在对话中高频运用。',
        },
      },
      {
        area: { ko: '구문 / 독해', en: 'Reading & Syntax', zh: '句型与阅读理解' },
        desc: {
          ko: '레벨별 리딩 지문을 바탕으로 핵심 어휘를 정리하고 리딩과 스피킹을 접목한 통합 수업을 진행합니다.',
          en: 'Leveled reading passages integrated with vocabulary building and spoken summaries.',
          zh: '通过分级阅读文章掌握核心词汇，并将阅读与口头复述训练相结合。',
        },
      },
      {
        area: { ko: '실용 문법', en: 'Practical Grammar', zh: '实用语法' },
        desc: {
          ko: '암기식이 아닌 실제 회화와 작문에 바로 쓰이는 실용 문법을 통해 의사소통의 정확도를 높입니다.',
          en: 'Functional grammar applied directly to speaking and writing for clearer accuracy.',
          zh: '注重学以致用的实用语法训练，提高实际表达的准确度。',
        },
      },
    ],
    facultyTitle: { ko: '검증된 글로벌 전문 강사진', en: 'Certified International Faculty', zh: '认证国际专业师资团队' },
  },
  schedule: {
    title: { ko: '4주 전체 일정 · 일과 · 방과 후 · 균형 식단', en: '4-Week Calendar, Daily Flow & Nutrition', zh: '4周完整日程 · 每日作息 · 营养餐饮' },
    dailyTitle: { ko: '평일 일과 안내', en: 'Weekday Daily Timetable', zh: '工作日每日安排' },
    dailyRows: [
      { time: '09:00 ~ 12:00', desc: { ko: '정규수업 — 듣기, 말하기, 읽기, 쓰기 및 핵심 기술 개발', en: 'Core Classes — Integrated Listening, Speaking, Reading & Writing', zh: '核心课程 — 听、说、读、写综合能力训练' } },
      { time: '12:00 ~ 13:00', desc: { ko: '점심시간 (균형 잡힌 자가 조리 식단 제공)', en: 'Lunch Break (Freshly prepared balanced meals)', zh: '午餐时间（现做营养均衡膳食）' } },
      { time: '13:00 ~ 16:00', desc: { ko: '특화 수업 + 단체 액티비티 (스피킹 · 문화활동)', en: 'Elective Speaking Workshop + Group Activities', zh: '专项强化课程 + 团队英文活动' } },
      { time: '16:00 ~', desc: { ko: '방과 후 활동 — 담임 교사 판단에 따라 보충수업 또는 반별 놀이문화 진행', en: 'After-School Program — Coaching review or roleplay/board games by class', zh: '课后活动 — 依班主任评估开展辅导或分组英文情景游戏' } },
    ],
    weekCalendarTitle: { ko: '4주 주간 마스터 일정표', en: '4-Week Master Schedule', zh: '4周主日程表' },
    afterSchoolTitle: { ko: '방과 후 액티비티 & 역할극 (9종)', en: 'After-School Roleplay & Games (9 Modules)', zh: '课后英语情景剧与互动游戏（9项）' },
    mealsTitle: { ko: '학생 성장 맞춤 식단 & 시애틀 현지 특화 음식', en: 'Balanced Meal Plan & Seattle Local Cuisine', zh: '营养膳食搭配与西雅图本地特色美食' },
    mealsNote: {
      ko: '단백질·비타민·칼슘·철분 균형을 고려한 한식 기반 자가 조리 식단과 함께, 학생들과 협의하여 시애틀 대표 현지 특화 음식을 제공합니다.',
      en: 'Home-style Korean meals balanced for protein, calcium, and vitamins, complemented by Seattle signature culinary experiences.',
      zh: '兼顾蛋白质与维生素均衡的自炊中韩营养餐，并结合学生意愿安排西雅图当地招牌美食。',
    },
    seattleDishes: {
      ko: ['클램 차우더', '연어 요리', '던지니스 크랩', '시애틀 굴 요리', '시애틀식 테리야키', '베트남 쌀국수', '마리온 베리 파이'],
      en: ['Clam Chowder', 'Pacific Salmon', 'Dungeness Crab', 'Puget Sound Oysters', 'Seattle Teriyaki', 'Vietnamese Pho', 'Marionberry Pie'],
      zh: ['蛤蜊浓汤', '太平洋三文鱼', '珍宝蟹', '西雅图生蚝', '西雅图照烧料理', '越南河粉', '马里昂莓派'],
    },
  },
  comparison: {
    title: { ko: '타 캠프 대비 채널캠프 압도적 비교', en: 'Program Comparison: Channel Camp vs Alternatives', zh: '项目对比：Channel 研学营核心优势' },
    subtitle: {
      ko: '4주 풀 스케줄, 단독 숙소, 왕복 항공 포함 조건까지 투명하게 비교하세요.',
      en: 'Compare duration, total cost, private lodging, airfare inclusion, and meal quality side by side.',
      zh: '透明对比营期时长、综合费用、独立住宿、往返机票及餐饮配置。',
    },
    headers: {
      item: { ko: '구분', en: 'Criteria', zh: '对比项目' },
      channel: { ko: '채널캠프 (추천)', en: 'Channel Camp', zh: 'Channel 研学营（推荐）' },
      mbc: { ko: 'M사 캠프', en: 'Camp M', zh: 'M 机构营地' },
      agency: { ko: '유학 전문사', en: 'Study Agency', zh: '留学中介机构' },
    },
    rows: [
      { label: { ko: '지역', en: 'Location', zh: '地区' }, channel: { ko: '시애틀', en: 'Seattle', zh: '西雅图' }, mbc: { ko: '시애틀', en: 'Seattle', zh: '西雅图' }, agency: { ko: '시애틀', en: 'Seattle', zh: '西雅图' } },
      { label: { ko: '기간', en: 'Duration', zh: '营期' }, channel: { ko: '4주', en: '4 Weeks', zh: '4 周' }, mbc: { ko: '3주', en: '3 Weeks', zh: '3 周' }, agency: { ko: '4주', en: '4 Weeks', zh: '4 周' } },
      { label: { ko: '비용 (만원 단위)', en: 'Fee (10K KRW)', zh: '费用（万韩元）' }, channel: { ko: '890', en: '890', zh: '890' }, mbc: { ko: '890', en: '890', zh: '890' }, agency: { ko: '1,207.5', en: '1,207.5', zh: '1,207.5' } },
      { label: { ko: '학교', en: 'School', zh: '学校' }, channel: { ko: 'OHC · 사립 연계', en: 'OHC · Private Schooling', zh: 'OHC · 私立合作' }, mbc: { ko: 'Life Christian', en: 'Life Christian', zh: 'Life Christian' }, agency: { ko: '크리스챤 사립', en: 'Christian Private', zh: '基督教私立学校' } },
      { label: { ko: '숙소', en: 'Accommodation', zh: '住宿' }, channel: { ko: '단독 진행 (전용 숙소)', en: 'Private Group Lodging', zh: '团队独立管理住宿' }, mbc: { ko: '홈스테이', en: 'Homestay', zh: '寄宿家庭' }, agency: { ko: '홈스테이', en: 'Homestay', zh: '寄宿家庭' } },
      { label: { ko: '항공권', en: 'Airfare', zh: '往返机票' }, channel: { ko: '포함', en: 'Included', zh: '包含' }, mbc: { ko: '불포함', en: 'Excluded', zh: '不包含' }, agency: { ko: '불포함', en: 'Excluded', zh: '不包含' } },
      { label: { ko: '문화체험', en: 'Cultural Tour', zh: '文化之旅' }, channel: { ko: '밴쿠버 2박 3일 + 시애틀 명소', en: 'Vancouver 2N3D + Seattle', zh: '温哥华3天2夜 + 西雅图' }, mbc: { ko: '밴쿠버 2박 3일', en: 'Vancouver 2N3D', zh: '温哥华3天2夜' }, agency: { ko: 'LA 3박 4일', en: 'LA 3N4D', zh: '洛杉矶4天3夜' } },
      { label: { ko: '식사', en: 'Meals', zh: '餐饮' }, channel: { ko: '전담 자가 제공 (한식 + 특식)', en: 'Dedicated Chef Meals', zh: '专人自炊营养餐+特色餐' }, mbc: { ko: '홈스테이', en: 'Homestay', zh: '寄宿家庭提供' }, agency: { ko: '홈스테이', en: 'Homestay', zh: '寄宿家庭提供' } },
    ],
  },
  leadership: {
    title: { ko: '시애틀 현지 총괄 대표 · 채널앤글로벌㈜ 소개', en: 'Seattle Field Director & Channel & Global HQ', zh: '西雅图当地总代表与机构介绍' },
    directorName: { ko: '김태엽 시애틀 대표', en: 'Tae-Yeop Kim · Seattle Director', zh: '金泰烨 · 西雅图当地总代表' },
    directorRole: {
      ko: '캠프 & 메디컬 총괄 · 시애틀 현지 지사 책임자 · 4262 129th PL SE #3, Bellevue, WA 98006',
      en: 'Camp & Medical Lead · Seattle Branch Director · Bellevue, WA 98006',
      zh: '营地及医疗总负责 · 西雅图分公司负责人 · Bellevue, WA 98006',
    },
    directorBio: {
      ko: [
        '고려대학교 영어영문학 학사 / 캐나다 콘코디아 대학원 항공경영학 석사',
        '한서대학교 항공정책최고경영자 과정 수료 / 경희대학교 관광학 박사 과정',
        '아시아나항공 미국 시애틀 지점장(미북서부·알래스카·서부캐나다 총괄) 및 대외협력 상무',
        '한국항공대학교 국제교류학부 초빙교수 / 한국항공협회 이사',
        '미국 육군 공로 훈장(Army Commendation Medal) · 워싱턴 주 한인상공회의소 "올해의 경영인 상"',
        '저서: 『시애틀 이야기 - 자연, 사색 그리고 사람』(공저), 『시애틀은 우산을 쓰지 않는다』(단독)',
      ],
      en: [
        'B.A. in English Literature, Korea University; M.S. in Aviation Management, Concordia University',
        'Doctoral studies in Tourism, Kyung Hee University; Hanseo Univ. Aviation Policy Executive Program',
        'Former Asiana Airlines Regional Manager (Seattle / Northwest US, Alaska, Western Canada) & VP of External Affairs',
        'Visiting Professor, Korea Aerospace University; Director, Korea Civil Aviation Association',
        'Recipient of the US Army Commendation Medal & Washington State Korean Chamber "Executive of the Year"',
        'Author of "Seattle Does Not Carry an Umbrella" & co-author of "Stories of Seattle"',
      ],
      zh: [
        '高丽大学英语英文学学士 / 加拿大康考迪亚大学航空管理硕士',
        '韩瑞大学航空政策高级管理研修 / 庆熙大学观光学博士课程',
        '曾任韩亚航空美国西雅图支社长（统筹美西北、阿拉斯加及加西业务）及对外合作常务',
        '韩国航空大学国际交流学部特聘教授 / 韩国航空协会理事',
        '荣获美国陆军功绩勋章及华盛顿州韩人商工会“年度企业家奖”',
        '著作：《西雅图不打伞》（独著）、《西雅图物语》（合著）',
      ],
    },
    companyTitle: { ko: '채널앤글로벌 주식회사 (Channel & Global Co., Ltd.)', en: 'Channel & Global Co., Ltd. (Seoul HQ)', zh: 'Channel & Global 股份有限公司（首尔总部）' },
    companyMeta: [
      { label: { ko: '대표이사', en: 'CEO', zh: '代表理事' }, value: '이현용 (Hyun-Yong Lee)' },
      { label: { ko: '설립일', en: 'Founded', zh: '成立时间' }, value: '2013. 01. 14' },
      { label: { ko: '법인등록 / 허가', en: 'License', zh: '注册及许可' }, value: '110111-5043552 · 관광사업등록 제 2021-000044호' },
      { label: { ko: '서울 본사', en: 'Seoul Office', zh: '首尔总部' }, value: '서울특별시 종로구 사직로8길 34, 1431호 (경희궁의아침 3단지)' },
      { label: { ko: '대표전화 / 팩스', en: 'Tel / Fax', zh: '电话 / 传真' }, value: '02-720-5467 / 070-7701-5183~4 (Fax 02-725-5468)' },
    ],
    milestones: [
      { year: '2026', text: { ko: '표준협회 부서장 해외연수, 문경대·삼육보건대 해외전공연수 및 글로벌 현장학습, 기아자동차 우수거래처 해외연수', en: 'KSA Executive Overseas Program, Samyook Health & Mungyeong Univ. Global Field Training, Kia Partners Program', zh: '韩国标准协会海外研修、大学海外专业研修及全球实地学习、起亚汽车优秀合作商研修' } },
      { year: '2025', text: { ko: '호주 APC·캔버라 교육청 한국 AGT 등록, KBSN 우수대리점 선정, 싱가포르 글로벌 리더 캠프', en: 'Official Korean AGT for APC & Canberra Education Directorate, KBSN Top Agency Award, Singapore Global Leader Camp', zh: '获批澳洲APC及堪培拉教育局韩国官方代理、KBSN优秀代理商、新加坡全球领袖营' } },
      { year: '2024', text: { ko: '우주과학 청소년단 일본·미서부 어학연수, 서울대 최고경영자과정 81기 해외연수, 국방대학교 안보대학 국외시찰, 한솔교육 시드니 캠프', en: 'SNU AMP 81st Overseas Program, Korea National Defense Univ. Field Study, Youth Space Science US West & Japan Camps', zh: '首尔大学AMP第81期海外研修、国防大学国外考察、宇宙科学青少年团美西及日本研学' } },
      { year: '2018', text: { ko: 'Odyssey of the Mind 세계대회 진행, 미국 ECHS·GEOS 한국 AGT 선정, 진대제 AMP 12기 해외연수', en: 'Odyssey of the Mind World Finals coordination, US ECHS & GEOS Korean AGT, Jin Dae-je AMP 12th Overseas Program', zh: '承办Odyssey of the Mind世界大赛、美国ECHS与GEOS官方代理、陈大济AMP海外研修' } },
      { year: '2013–2015', text: { ko: '채널앤글로벌㈜ 법인 설립(2013), 아시아나에어포트 우수대리점 선정, 한국 우주과학청소년단 미동부 어학연수', en: 'Channel & Global Inc. founded (2013), Asiana Airport Top Agency, Youth Space Science US East Camp', zh: '2013年公司正式成立，获选韩亚航空机场优秀代理，承办美东青少年研学项目' } },
    ],
  },
  form: {
    badges: {
      beginning: { ko: '빠른 입학 상담 신청 (상단)', en: 'Quick Admissions Inquiry (Top)', zh: '快速入学咨询申请（顶部）' },
      middle: { ko: '기업탐방·프로그램 맞춤 상담 (중간)', en: 'Program & Corporate Tour Inquiry (Mid)', zh: '名企研学定制咨询（中部）' },
      end: { ko: '시애틀 글로벌 캠프 최종 상담 신청', en: 'Final Camp Consultation Request', zh: '西雅图全球研学营最终报名咨询' },
    },
    title: {
      ko: '1:1 맞춤 캠프 상담 신청서',
      en: '1-on-1 Camp Consultation Request',
      zh: '1对1定制研学营咨询申请表',
    },
    subtitle: {
      ko: '아래 정보를 입력하시면 담당자가 확인 후 빠르게 연락드립니다. 구글폼(Google Forms) 직접 제출 또는 아래 번호로 즉시 문자 상담이 가능합니다.',
      en: 'Submit your details for a prompt follow-up, open our linked Google Form directly, or text our consultation desks below.',
      zh: '填写下方信息后，顾问将尽快与您联系；支持直连 Google Forms 提交或发送短信至下方咨询专线。',
    },
    fields: {
      parentName: { ko: '학부모 성함 *', en: 'Parent / Guardian Name *', zh: '家长姓名 *' },
      studentName: { ko: '학생 이름', en: 'Student Name', zh: '学生姓名' },
      studentGrade: { ko: '학생 학년 / 나이 *', en: 'Student Grade / Age *', zh: '学生年级 / 年龄 *' },
      phone: { ko: '연락처 (휴대폰) *', en: 'Mobile Phone *', zh: '联系电话 *' },
      email: { ko: '이메일 (선택)', en: 'Email (Optional)', zh: '电子邮箱（选填）' },
      track: { ko: '희망 상담 분야', en: 'Consultation Topic', zh: '咨询方向' },
      message: { ko: '문의사항 (출발 희망 시기 등)', en: 'Questions / Preferred Dates', zh: '咨询内容（期望出行时间等）' },
    },
    trackOptions: {
      ko: ['시애틀 4주 글로벌 캠프 전체 안내', '마이크로소프트·보잉·스타벅스·코스트코 기업탐방', '항공료·숙소·비용 상세 상담', '단체 / 학교 기관 연수 문의'],
      en: ['Full 4-Week Seattle Global Camp Info', 'Global Corporate Visits (MS, Boeing, Starbucks, Costco)', 'Tuition, Lodging & Airfare Details', 'School / Group Delegation Inquiry'],
      zh: ['西雅图4周全球研学营全案介绍', '微软/波音/星巴克/开市客名企参访详情', '费用明细、住宿及机票咨询', '学校/团体定制研学咨询'],
    },
    submitBtn: { ko: '상담 신청 접수하기', en: 'Submit Consultation Request', zh: '提交咨询申请' },
    googleFormBtn: { ko: 'Google Forms로 바로 작성', en: 'Open Google Form', zh: '前往 Google Forms 填写' },
    googleFormConfigureBtn: { ko: '구글폼 URL 연결 설정', en: 'Configure Google Form URL', zh: '配置 Google Form 链接' },
    smsHeader: { ko: '즉시 문자 상담 (클릭 시 문자 앱 연결 / 복사)', en: 'Instant SMS Consultation (Tap to Text or Copy)', zh: '即时短信咨询（点击发短信或复制号码）' },
    smsSendBtn: { ko: '문자 보내기', en: 'Send SMS', zh: '发送短信' },
    copyBtn: { ko: '복사', en: 'Copy', zh: '复制' },
    copiedText: { ko: '복사됨', en: 'Copied', zh: '已复制' },
    successTitle: { ko: '상담 신청이 정상 접수되었습니다.', en: 'Consultation Request Received.', zh: '您的咨询申请已成功提交。' },
    successBody: {
      ko: '담당 팀이 확인 후 연락드리겠습니다. 급한 문의는 010-2441-7870 또는 010-3962-7856으로 문자 주시면 즉시 안내해 드립니다.',
      en: 'Our team will contact you shortly. For immediate assistance, text 010-2441-7870 or 010-3962-7856.',
      zh: '我们的顾问老师将尽快与您联系。如有紧急咨询，请直接发送短信至 010-2441-7870 或 010-3962-7856。',
    },
    validationError: {
      ko: '학부모 성함, 학생 학년/나이, 연락처를 정확히 입력해 주세요.',
      en: 'Please enter parent name, student grade/age, and a valid phone number.',
      zh: '请完整填写家长姓名、学生年级/年龄及有效联系电话。',
    },
  },
};

export const CORPORATE_COMPANIES: CorporateCompany[] = [
  {
    id: 'microsoft',
    name: { ko: '마이크로소프트', en: 'Microsoft', zh: '微软 Microsoft' },
    subtitle: { ko: '소프트웨어와 AI의 미래', en: 'The Future of Software & AI', zh: '软件与人工智能的未来' },
    location: { ko: '레드몬드 본사 (Redmond, WA)', en: 'Redmond Global HQ, WA', zh: '华盛顿州雷德蒙德全球总部' },
    description: {
      ko: 'Windows, Office, Azure 클라우드, 그리고 OpenAI와의 협력으로 전 세계 AI 혁신을 주도하는 마이크로소프트 레드몬드 본사를 방문합니다. 학생들은 세계 최대 소프트웨어 기업의 연구개발 환경과 성장 마인드셋(Growth Mindset) 조직 문화를 현장에서 직접 체험합니다.',
      en: 'At Microsoft’s Redmond headquarters—home to Windows, Azure Cloud, and global AI innovation—students experience world-class R&D spaces, cloud computing workflows, and Microsoft’s renowned Growth Mindset culture firsthand.',
      zh: '走进引领全球云计算与AI革新的微软雷德蒙德总部，学生将近距离感受世界顶级软件企业的研发环境、包容多元的文化氛围以及“成长型思维（Growth Mindset）”组织哲学。',
    },
    highlights: [
      { ko: '클라우드(Azure) 기반 디지털 전환 전략', en: 'Azure Cloud Digital Transformation Strategy', zh: '基于 Azure 云计算的数字化转型战略' },
      { ko: 'AI 및 머신러닝 기술의 실제 적용 사례', en: 'Real-World Applied AI & Machine Learning', zh: '人工智能与机器学习的真实应用场景' },
      { ko: '다양성과 포용성을 중시하는 글로벌 기업 문화', en: 'Global Culture of Diversity & Inclusion', zh: '重视多元与包容的全球化企业文化' },
      { ko: '성장 마인드셋(Growth Mindset) 조직 철학', en: 'Growth Mindset Organizational Philosophy', zh: '成长型思维（Growth Mindset）管理哲学' },
      { ko: '오픈소스 생태계와 협업 혁신 모델', en: 'Open-Source Ecosystem & Collaborative Innovation', zh: '开源生态体系与协同创新模式' },
    ],
    quote: {
      ko: '마이크로소프트의 사례는 기술 기업이 지속적인 혁신과 문화 변혁으로 어떻게 수십 년간 글로벌 선두를 유지하는지 보여주는 최고의 교과서입니다.',
      en: 'Microsoft demonstrates how continuous technological reinvention and cultural transformation sustain decades of global leadership.',
      zh: '微软的发展历程是科技企业如何通过持续创新与文化变革保持数十年全球领先的最佳教科书。',
    },
    metrics: [
      { label: { ko: '핵심 분야', en: 'Focus', zh: '核心领域' }, value: 'Cloud & AI' },
      { label: { ko: '캠퍼스 위치', en: 'Campus', zh: '园区位置' }, value: 'Redmond, WA' },
      { label: { ko: '핵심 철학', en: 'Philosophy', zh: '核心理念' }, value: 'Growth Mindset' },
    ],
    photos: [
      { src: MEDIA.corporate.microsoft.generatedCampus, caption: { ko: '레드몬드 본사 친환경 캠퍼스 전경', en: 'Microsoft Redmond Green Campus Pavilions', zh: '微软雷德蒙德绿色生态总部园区' } },
      { src: MEDIA.corporate.microsoft.stoneSign, caption: { ko: '마이크로소프트 레드몬드 본사 메인 사인', en: 'Microsoft Redmond HQ Plaza Sign', zh: '微软总部园区主标志广场' } },
      { src: MEDIA.corporate.microsoft.archway, caption: { ko: '캠퍼스 우드 아치 게이트웨이', en: 'Redmond Campus Timber Archway', zh: '微软园区木质拱门通道' } },
      { src: MEDIA.corporate.microsoft.visitorCenter, caption: { ko: '마이크로소프트 비지터 센터 입구', en: 'Microsoft Visitor Center Entrance', zh: '微软访客体验中心入口' } },
      { src: MEDIA.corporate.microsoft.interactiveLab, caption: { ko: '인터랙티브 디지털 기술 체험관', en: 'Interactive Technology & AI Exhibit', zh: '互动数字科技与AI体验区' } },
      { src: MEDIA.corporate.microsoft.aerialCampus, caption: { ko: '레드몬드 본사 항공 뷰', en: 'Aerial View of Redmond Headquarters', zh: '雷德蒙德总部航拍全景' } },
      { src: MEDIA.corporate.microsoft.globeLobby, caption: { ko: '마이크로소프트 글로벌 라운지', en: 'Microsoft Global Collaboration Lounge', zh: '微软全球协作展示大厅' } },
    ],
  },
  {
    id: 'boeing',
    name: { ko: '보잉', en: 'Boeing', zh: '波音 Boeing' },
    subtitle: { ko: '항공우주 제조 기술의 정수', en: 'Precision Aerospace Manufacturing', zh: '航空航天精密制造的巅峰' },
    location: { ko: '에버렛 공장 (Everett, WA)', en: 'Everett Assembly Plant, WA', zh: '华盛顿州埃弗雷特总装厂' },
    description: {
      ko: '단일 건물 기준 세계 최대 규모를 자랑하는 보잉 에버렛(Everett) 공장에서 보잉 787 드림라이너, 777X 등 최첨단 항공기 조립 과정을 견학합니다. 수만 개의 부품이 하나의 항공기로 완성되는 정밀 엔지니어링과 글로벌 공급망의 현장을 목격합니다.',
      en: 'Inside Boeing’s Everett plant—the largest manufacturing building in the world by volume—students witness wide-body 787 Dreamliner and 777X assembly, aerospace quality systems, and international supply-chain precision.',
      zh: '探访全球单体体积最大的波音埃弗雷特飞机制造工厂，近距离观摩波音787梦想客机等尖端机型组装流程，理解精密制造、全球供应链协作与航空工程团队精神。',
    },
    highlights: [
      { ko: '첨단 복합소재(탄소섬유) 활용 항공기 제조 기술', en: 'Carbon-Fiber Composite Airframe Engineering', zh: '碳纤维等先进复合材料制造技术' },
      { ko: '글로벌 공급망 관리와 국제 협력 생산 체계', en: 'Global Supply Chain Across 50+ Nations', zh: '跨国50余国的全球供应链协同体系' },
      { ko: '항공우주 분야의 엄격한 안전 기준과 품질 관리', en: 'Aerospace Safety & Quality Assurance Systems', zh: '航空航天级安全标准与质量管理体系' },
      { ko: '엔지니어링 혁신과 연구개발 투자', en: 'Sustained R&D & Propulsion Engineering', zh: '工程创新与持续研发投入的重要性' },
      { ko: '지속가능한 항공연료(SAF) 친환경 미래 전략', en: 'Sustainable Aviation Fuel (SAF) Roadmap', zh: '可持续航空燃料（SAF）绿色战略' },
    ],
    quote: {
      ko: '보잉 에버렛 공장은 연간 수백 대의 항공기를 생산하며 전 세계 50개국 이상의 공급업체와 협력하는 글로벌 제조 네트워크의 중심입니다.',
      en: 'Boeing Everett produces hundreds of commercial aircraft annually at the center of a 50+ nation precision manufacturing network.',
      zh: '波音埃弗雷特工厂每年生产数百架商用飞机，是连接全球50多个国家供应链的制造核心。',
    },
    metrics: [
      { label: { ko: '공장 규모', en: 'Facility', zh: '工厂规模' }, value: 'World #1 Volume' },
      { label: { ko: '글로벌 파트너', en: 'Suppliers', zh: '全球协作' }, value: '50+ Countries' },
      { label: { ko: '대표 기종', en: 'Aircraft', zh: '代表机型' }, value: '787 / 777X' },
    ],
    photos: [
      { src: MEDIA.corporate.boeing.generatedHangar, caption: { ko: '보잉 에버렛 드림라이너 조립 격납고', en: 'Boeing Everett Widebody Assembly Bay', zh: '波音埃弗雷特宽体客机总装车间' } },
      { src: MEDIA.corporate.boeing.enginesPerc, caption: { ko: '초대형 항공기 제트 엔진(PERC) 전시', en: 'Commercial Jet Engine Exhibit (PERC)', zh: '大型商用喷气发动机实景展区' } },
      { src: MEDIA.corporate.boeing.cockpit, caption: { ko: '항공기 조종석(Cockpit) 시뮬레이션 체험', en: 'Flight Deck Cockpit Experience', zh: '飞机驾驶舱实地体验' } },
      { src: MEDIA.corporate.boeing.noseAssembly, caption: { ko: '보잉 기수(Nose) 및 동체 정밀 조립 공정', en: 'Forward Fuselage Precision Assembly', zh: '机头与前机身精密装配工位' } },
      { src: MEDIA.corporate.boeing.spaceCapsule, caption: { ko: '항공우주 탐사 캡슐 전시관', en: 'Aerospace Crew Capsule Exhibit', zh: '航天返回舱与太空探索展品' } },
      { src: MEDIA.corporate.boeing.fuselageSection, caption: { ko: '항공기 객실 동체 구조 단면 체험', en: 'Fuselage Structural Cross-Section', zh: '机舱结构剖面展示体验' } },
      { src: MEDIA.corporate.boeing.factoryFloor, caption: { ko: '에버렛 생산 라인 전경', en: 'Everett Production Line Overview', zh: '埃弗雷特工厂生产线全景' } },
      { src: MEDIA.corporate.boeing.flightGallery, caption: { ko: '퓨처 오브 플라이트(Future of Flight) 항공관', en: 'Future of Flight Aviation Gallery', zh: '未来飞行航空展厅' } },
    ],
  },
  {
    id: 'starbucks',
    name: { ko: '스타벅스', en: 'Starbucks', zh: '星巴克 Starbucks' },
    subtitle: { ko: '글로벌 브랜드 문화와 제3의 공간', en: 'Global Brand Culture & The Third Place', zh: '全球品牌文化与“第三空间”战略' },
    location: { ko: '파이크 플레이스 1호점 & 본사 (Seattle, WA)', en: 'Pike Place 1st Store & Seattle HQ', zh: '派克市场1号店与西雅图总部' },
    description: {
      ko: '시애틀에서 탄생해 전 세계 80개국 3만 5천여 매장을 운영하는 스타벅스의 1호점(파이크 플레이스 마켓)과 리저브 로스터리·본사 일대를 탐방합니다. 단순한 커피를 넘어 "제3의 공간(Third Place)"과 고객 경험(CX) 설계 철학을 학습합니다.',
      en: 'Born in Seattle and now spanning 35,000+ stores in 80 countries, Starbucks teaches students brand storytelling, "Third Place" spatial design, partner-first culture, and mobile digital loyalty.',
      zh: '从诞生于西雅图的派克市场1号店到全球80国超3.5万家门店，深入学习星巴克首创的“第三空间”哲学、品牌叙事、伙伴文化以及数字化会员创新战略。',
    },
    highlights: [
      { ko: '고객 경험(CX) 중심의 "제3의 공간" 설계 철학', en: 'Customer Experience (CX) & Third Place Design', zh: '以顾客体验(CX)为核心的“第三空间”设计' },
      { ko: '직원(파트너) 중심 문화와 복지 전략', en: 'Partner-Centered Culture & Benefits', zh: '以“伙伴”为核心的员工关怀文化' },
      { ko: '디지털 전환과 모바일 오더·멤버십 혁신', en: 'Digital Transformation & Mobile Order Loyalty', zh: '数字化转型与移动点单会员创新' },
      { ko: '지역사회 연계 사회적 책임(CSR) 활동', en: 'Community-Rooted Corporate Responsibility', zh: '结合本地社区的企业社会责任(CSR)' },
    ],
    quote: {
      ko: '커피 한 잔을 넘어 공간·스토리·디지털 멤버십이 어떻게 전 세계 사람들의 일상을 바꾸는 글로벌 브랜드 문화를 만드는지 탐구합니다.',
      en: 'Students discover how spatial design, storytelling, and digital membership turn coffee into a global cultural institution.',
      zh: '探索一杯咖啡如何通过空间设计、品牌故事与数字会员体系发展为风靡全球的生活方式文化。',
    },
    metrics: [
      { label: { ko: '글로벌 매장', en: 'Global Scale', zh: '全球门店' }, value: '35,000+ Stores' },
      { label: { ko: '진출 국가', en: 'Countries', zh: '覆盖国家' }, value: '80+ Nations' },
      { label: { ko: '핵심 개념', en: 'Concept', zh: '核心理念' }, value: 'Third Place' },
    ],
    photos: [
      { src: MEDIA.corporate.starbucks.generatedRoastery, caption: { ko: '시애틀 헤리티지 로스터리 커피 바 & 브루잉 공간', en: 'Seattle Heritage Roastery & Espresso Bar', zh: '西雅图经典烘焙工坊与吧台空间' } },
      { src: MEDIA.corporate.starbucks.heritageBuilding, caption: { ko: '스타벅스 시애틀 브랜드 헤리티지 매장 전경', en: 'Starbucks Seattle Heritage Storefront', zh: '星巴克西雅图经典红砖门店外景' } },
      { src: MEDIA.corporate.starbucks.roasterySilos, caption: { ko: '스타벅스 리저브 로스터리 대형 로스팅 사일로', en: 'Starbucks Reserve Roastery Roasting Silos', zh: '星巴克臻选烘焙工坊大型烘焙设备' } },
      { src: MEDIA.corporate.starbucks.pikePlaceOrigin, caption: { ko: '1호점이 탄생한 시애틀 파이크 플레이스 마켓', en: 'Pike Place Market — Birthplace of Store #1', zh: '星巴克1号店诞生地——派克市场' } },
    ],
  },
  {
    id: 'costco',
    name: { ko: '코스트코', en: 'Costco', zh: '开市客 Costco' },
    subtitle: { ko: '멤버십 유통의 혁신', en: 'Membership Wholesale Innovation', zh: '会员制仓储零售的商业革新' },
    location: { ko: '이사콰 본사 인근 플래그십 (Issaquah, WA)', en: 'Issaquah HQ Flagship Warehouse, WA', zh: '华盛顿州伊萨夸总部旗舰仓储店' },
    description: {
      ko: '연간 멤버십 모델을 기반으로 세계 최대 창고형 할인점을 운영하는 코스트코의 이사콰(Issaquah) 본사 인근 매장을 방문합니다. 대량 구매 원가 절감, 자체 브랜드(커클랜드 시그니처) 전략, 직원 고임금 정책이 만드는 높은 고객 충성도를 분석합니다.',
      en: 'Visiting Costco near its Issaquah headquarters, students analyze how annual membership economics, curated SKU discipline, Kirkland Signature private-label quality, and industry-leading employee pay generate extraordinary loyalty.',
      zh: '参访位于伊萨夸总部旁的全球旗舰仓储门店，深度解析Costco以年度会员制为核心、精简SKU高周转、自有品牌Kirkland Signature及员工高薪低流失率所创造的商业奇迹。',
    },
    highlights: [
      { ko: '멤버십 기반 수익 모델과 높은 고객 락인(Lock-in) 전략', en: 'Membership-Driven Revenue & Renewal Loyalty', zh: '会员费为核心的盈利模式与超高续卡率' },
      { ko: 'PB(자체 브랜드: 커클랜드 시그니처) 상품 개발과 품질 관리', en: 'Kirkland Signature Private-Label Quality', zh: '自有品牌 Kirkland Signature 严苛品控战略' },
      { ko: '직원 고임금·복지 정책과 낮은 이직률의 선순환 상관관계', en: 'High-Wage Employee Policy & Low Turnover', zh: '高薪酬福利政策与极低员工流失率的正向循环' },
      { ko: '단순화된 SKU 전략(약 4,000개 품목)과 대량 구매 효율성', en: 'Curated SKU Discipline & Bulk Purchasing Scale', zh: '精简SKU精选策略与规模化采购效率' },
    ],
    quote: {
      ko: '마진을 최소화하고 고객과 직원에게 가치를 돌려주는 코스트코의 역발상 유통 철학을 현장에서 숫자와 운영 구조로 확인합니다.',
      en: 'Students see how disciplined SKU curation and fair employee compensation create unbeatable value for members.',
      zh: '在现场用真实商品结构与运营数据印证“控制毛利率、回馈会员与员工”的零售反常识哲学。',
    },
    metrics: [
      { label: { ko: '본사 소재지', en: 'HQ Location', zh: '总部所在地' }, value: 'Issaquah, WA' },
      { label: { ko: '자체 브랜드', en: 'Private Brand', zh: '自有品牌' }, value: 'Kirkland Sig.' },
      { label: { ko: '유통 모델', en: 'Model', zh: '商业模式' }, value: 'Membership Club' },
    ],
    photos: [
      { src: MEDIA.corporate.costco.generatedWarehouse, caption: { ko: '이사콰 플래그십 코스트코 웨어하우스 내부 팔레트 진열', en: 'Issaquah Flagship Warehouse Bulk Racking & Aisles', zh: '伊萨夸旗舰仓储卖场高架陈列与通道' } },
      { src: MEDIA.corporate.costco.issaquahPanorama, caption: { ko: '실제 시애틀 코스트코 매장 전경 파노라마', en: 'Actual Seattle Costco Warehouse Floor Panorama', zh: '西雅图开市客卖场实景全景' } },
    ],
  },
  {
    id: 'amazon',
    name: { ko: '아마존', en: 'Amazon', zh: '亚马逊 Amazon' },
    subtitle: { ko: '물류 혁신과 이커머스의 진화', en: 'Logistics Automation & The Spheres', zh: '智能物流创新与生态办公地标' },
    location: { ko: '시애틀 도심 스피어스 & 물류센터 (Seattle, WA)', en: 'Seattle Downtown Spheres & Fulfillment', zh: '西雅图市中心 Spheres 总部与物流中心' },
    description: {
      ko: '세계 최대 전자상거래 및 AWS 클라우드 기업 아마존의 상징 "더 스피어스(The Spheres)"와 스마트 물류 시스템(키바 로봇, 빅데이터 수요 예측, Prime Air 드론 배송)을 탐구하며 고객 중심주의(Customer Obsession)가 어떻게 기술로 구현되는지 학습합니다.',
      en: 'Exploring Amazon’s downtown Seattle glass Spheres and automated fulfillment architecture—Kiva robotics, real-time demand analytics, AWS, and Prime Air—students learn how "Customer Obsession" drives technological breakthroughs.',
      zh: '探访亚马逊西雅图标志性玻璃球体生态空间 The Spheres 与智能物流体系，了解 Kiva 仓储机器人、大数据路径优化、AWS 云平台及 Prime Air 无人机配送如何践行“客户至上”。',
    },
    highlights: [
      { ko: '키바(Kiva) 로봇 자동화 기반 스마트 물류 시스템', en: 'Kiva Robotics & Automated Fulfillment', zh: 'Kiva 机器人驱动的智能仓储自动化系统' },
      { ko: '수억 건 거래 데이터 분석을 통한 수요 예측 및 배송 최적화', en: 'Real-Time Big Data Demand & Route Optimization', zh: '海量交易数据实时分析与库存配送优化' },
      { ko: '고객 중심주의(Customer Obsession) 경영 철학', en: 'Customer Obsession Leadership Principle', zh: '“客户至上”核心领导力准则' },
      { ko: 'AWS 클라우드 및 Prime Air 미래 라스트마일 배송 혁신', en: 'AWS Cloud Scale & Prime Air Drone Delivery', zh: 'AWS 云业务多元扩展与 Prime Air 未来配送' },
    ],
    quote: {
      ko: '아마존은 물류 자동화, 빅데이터, 친환경 도심 온실 캠퍼스를 통해 일하는 방식과 상거래의 미래를 동시에 재정의합니다.',
      en: 'From living rainforest domes to robotic fulfillment, Amazon reimagines both workplace design and global commerce.',
      zh: '亚马逊以热带雨林球形办公生态与自动化智能物流，同时重塑了工作方式与全球商业的未来。',
    },
    metrics: [
      { label: { ko: '도심 랜드마크', en: 'Landmark', zh: '城市地标' }, value: 'The Spheres' },
      { label: { ko: '물류 자동화', en: 'Automation', zh: '物流自动化' }, value: 'Kiva Robotics' },
      { label: { ko: '미래 배송', en: 'Last-Mile', zh: '未来配送' }, value: 'Prime Air' },
    ],
    photos: [
      { src: MEDIA.corporate.amazon.generatedSpheres, caption: { ko: '시애틀 도심 아마존 더 스피어스(The Spheres) 외관', en: 'Amazon The Spheres Glass Domes in Downtown Seattle', zh: '西雅图市中心亚马逊 The Spheres 玻璃穹顶建筑' } },
      { src: MEDIA.corporate.amazon.fulfillmentFloor, caption: { ko: '아마존 풀필먼트 물류 자동화 라인', en: 'Amazon Fulfillment Center Operations', zh: '亚马逊智能物流中心分拣作业区' } },
      { src: MEDIA.corporate.amazon.roboticsArm, caption: { ko: '로봇 팔 & 키바(Kiva) 자동 피킹 시스템', en: 'Automated Robotic Picking & Kiva Units', zh: '智能机械臂与自动化仓储系统' } },
      { src: MEDIA.corporate.amazon.primeAirDrone, caption: { ko: '아마존 프라임 에어(Prime Air) 드론 배송', en: 'Amazon Prime Air Autonomous Delivery Drone', zh: '亚马逊 Prime Air 无人机配送技术' } },
      { src: MEDIA.corporate.amazon.spheresExterior, caption: { ko: '스피어스 캠퍼스 도심 광장', en: 'Amazon Spheres Urban Plaza', zh: '亚马逊园区城市生态广场' } },
    ],
  },
];

export const CULTURAL_SPOTS: CulturalSpot[] = [
  {
    id: 'pike-place',
    name: { ko: '파이크 플레이스 마켓', en: 'Pike Place Market', zh: '派克市场 (Pike Place Market)' },
    category: { ko: '역사 · 로컬 마켓', en: 'Historic Waterfront Market', zh: '百年公共农贸市场' },
    description: {
      ko: '1907년 개장한 미국에서 가장 오래된 연속 운영 공공 시장으로, 엘리엇 베이 해안가를 내려다보며 활기찬 시애틀의 일상을 체험합니다.',
      en: 'Opened in 1907 overlooking Elliott Bay, America’s oldest continuously operated public market showcases local artisans and seafood heritage.',
      zh: '始建于1907年，俯瞰艾略特湾，是美国历史最悠久的持续运营公共市场之一。',
    },
    image: MEDIA.culture.pikePlace,
  },
  {
    id: 'chihuly',
    name: { ko: '치훌리 가든 & 유리 박물관', en: 'Chihuly Garden and Glass', zh: '奇胡利玻璃艺术园' },
    category: { ko: '현대 예술 · 스페이스 니들 인접', en: 'Glass Art · Seattle Center', zh: '现代玻璃艺术 · 太空针塔旁' },
    description: {
      ko: '스페이스 니들 바로 옆에 위치한 세계적 유리 공예가 데일 치훌리의 환상적인 유리 조형 예술 전시 공간입니다.',
      en: 'Located beside the Space Needle, showcasing Dale Chihuly’s breathtaking monumental studio glass installations.',
      zh: '紧邻太空针塔，展示玻璃艺术大师戴尔·奇胡利绚丽震撼的玻璃雕塑作品。',
    },
    image: MEDIA.culture.chihuly,
  },
  {
    id: 'mopop',
    name: { ko: '팝 아트 뮤지엄 (MoPOP)', en: 'Museum of Pop Culture (MoPOP)', zh: '流行文化博物馆 (MoPOP)' },
    category: { ko: '대중문화 · 폴 앨런 설립', en: 'Pop Culture · Founded by Paul Allen', zh: '现代流行文化 · 保罗·艾伦创立' },
    description: {
      ko: 'MS 공동창업자 폴 앨런이 2000년 설립한 박물관으로 음악, SF 문학, 비디오 게임, 현대 대중문화 전시를 관람합니다.',
      en: 'Founded by Microsoft co-founder Paul Allen in 2000, celebrating contemporary music, sci-fi, gaming, and film.',
      zh: '由微软联合创始人保罗·艾伦于2000年创立，展出音乐、科幻文学与电子游戏等流行文化珍品。',
    },
    image: MEDIA.culture.mopop,
  },
  {
    id: 'pacific-science',
    name: { ko: '퍼시픽 사이언스 센터', en: 'Pacific Science Center', zh: '太平洋科学中心' },
    category: { ko: '과학 · 체험 학습', en: 'Science & Discovery', zh: '互动科学探索馆' },
    description: {
      ko: '1962년 시애틀 세계 박람회 당시 설립된 대표 과학 박물관으로 우주·생명과학·레이저 체험 전시를 즐깁니다.',
      en: 'Established for the 1962 Seattle World’s Fair, offering hands-on physics, planetarium, and STEM discovery galleries.',
      zh: '为1962年西雅图世博会而建，集天文、生物与前沿科学互动体验于一体。',
    },
    image: MEDIA.culture.pacificScience,
  },
  {
    id: 'library',
    name: { ko: '시애틀 중앙도서관', en: 'Seattle Central Library', zh: '西雅图中央图书馆' },
    category: { ko: '건축 · 렘 쿨하스 설계', en: 'Iconic Glass Architecture', zh: '11层玻璃钢铁地标建筑' },
    description: {
      ko: '2004년 개관한 11층 유리·강철 구조의 세계적 현대 건축물로, 시애틀의 독서·학구적 분위기를 느낄 수 있습니다.',
      en: 'An 11-story glass-and-steel architectural icon opened in 2004 in downtown Seattle.',
      zh: '2004年落成的11层玻璃与钢铁地标建筑，是西雅图公共阅读文化的象征。',
    },
    image: MEDIA.culture.publicLibrary,
  },
  {
    id: 'aquarium',
    name: { ko: '시애틀 아쿠아리움', en: 'Seattle Aquarium', zh: '西雅图水族馆' },
    category: { ko: '해양 생태 · 퓨젯 사운드', en: 'Marine Life · Waterfront', zh: '海滨海洋生态展馆' },
    description: {
      ko: '퓨젯 사운드 해역의 해양 생태계와 태평양 연안 해양 동물을 가까이서 관찰할 수 있는 시애틀 대표 수족관입니다.',
      en: 'Showcasing Pacific Northwest marine biodiversity, Puget Sound habitats, and ocean conservation.',
      zh: '展示西雅图周边普吉特海湾及太平洋沿岸丰富海洋生物的知名水族馆。',
    },
    image: MEDIA.culture.aquarium,
  },
  {
    id: 'sam',
    name: { ko: '시애틀 아트 뮤지엄 (SAM)', en: 'Seattle Art Museum (SAM)', zh: '西雅图艺术博物馆 (SAM)' },
    category: { ko: '미술관 · 25,000여 점 소장', en: 'Fine Arts · 25,000+ Works', zh: '艺术馆 · 馆藏逾2.5万件' },
    description: {
      ko: '25,000점 이상의 글로벌 예술 작품을 소장한 워싱턴주 대표 미술관으로 창의적 안목을 넓힙니다.',
      en: 'Housing over 25,000 global artworks spanning indigenous Northwest art, modern sculpture, and European classics.',
      zh: '馆藏超过25,000件艺术作品，拓宽学生的全球审美与艺术视野。',
    },
    image: MEDIA.culture.seattleArtMuseum,
  },
  {
    id: 'zoo',
    name: { ko: '우드랜드 파크 동물원', en: 'Woodland Park Zoo', zh: '林地公园动物园' },
    category: { ko: '생태 보호 · 65회 이상 수상', en: 'Wildlife Conservation', zh: '野生动物保护与自然教育' },
    description: {
      ko: '65개 이상의 상을 수상한 자연 생태형 동물원으로 야생 동물 보호와 생물 다양성의 가치를 배웁니다.',
      en: 'Awarded 65+ honors for naturalistic habitats and global wildlife conservation education.',
      zh: '荣获65项以上生态保育奖项，让学生在自然栖息地环境中了解生物多样性。',
    },
    image: MEDIA.culture.woodlandZoo,
  },
  {
    id: 'kids-science',
    name: { ko: '키즈 사이언스 랩스', en: 'Kids Science Labs – Seattle', zh: '儿童科学实验室 (KSL)' },
    category: { ko: 'STEM 실습 · 2~12세 특화', en: 'Hands-On STEM Lab', zh: '动手实践 STEM 科学课' },
    description: {
      ko: '실습 중심 접근법으로 호기심과 비판적 사고를 키워주는 시애틀 인기 과학 체험 센터입니다.',
      en: 'Hands-on inquiry labs designed to spark curiosity, experimentation, and critical thinking.',
      zh: '通过动手实验培养好奇心与批判性思维的西雅图特色科学探索中心。',
    },
    image: MEDIA.culture.kidsScienceLabs,
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    name: 'John Smith',
    nationality: { ko: '영국 (British)', en: 'British', zh: '英国 (British)' },
    education: { ko: '옥스퍼드 대학교 언어학 학사', en: 'B.A. in Linguistics, University of Oxford', zh: '牛津大学语言学学士' },
    experience: { ko: '유럽 및 아시아 전역 6년 이상 영어 교육 경력', en: '6 years teaching English across Europe and Asia', zh: '拥有6年欧洲及亚洲多国英语教学经验' },
    qualifications: 'TESOL, DELTA',
    photo: MEDIA.faculty.johnSmith,
  },
  {
    name: 'Stephen Johnson',
    nationality: { ko: '미국 (American)', en: 'American', zh: '美国 (American)' },
    education: { ko: '캘리포니아 대학교(UCLA) 영문학 학사', en: 'B.A. in English Literature, UCLA', zh: '加州大学洛杉矶分校(UCLA)英语文学学士' },
    experience: { ko: 'IELTS 전문 원어민 영어 교사 경력 8년', en: '8 years as a native English instructor specializing in IELTS', zh: '8年母语英语及雅思(IELTS)专项教学经验' },
    qualifications: 'Native ESL / IELTS Specialist',
    photo: MEDIA.faculty.stephenJohnson,
  },
  {
    name: 'Nonso Obasi',
    nationality: { ko: '나이지리아 (Nigerian)', en: 'Nigerian', zh: '尼日利亚 (Nigerian)' },
    education: { ko: '말레이시아 공과대학교(UTM) 공학 박사 과정', en: 'PhD Candidate in Engineering, UTM', zh: '马来西亚理工大学(UTM)工程学博士在读' },
    experience: { ko: 'STEM 분야 학생 대상 테크니컬·아카데믹 영어 6년 강의', en: '6 years teaching technical & academic English for STEM students', zh: '6年STEM理工科专业英语及学术英语教学经验' },
    qualifications: 'STEM Academic English',
    photo: MEDIA.faculty.nonsoObasi,
  },
  {
    name: 'Ifeoluwa Adeleke',
    nationality: { ko: '나이지리아 (Nigerian)', en: 'Nigerian', zh: '尼日利亚 (Nigerian)' },
    education: { ko: 'UTM 교육학 석사 · IELTS 8.0', en: 'M.Ed., UTM · IELTS 8.0', zh: 'UTM教育学硕士 · 雅思 8.0' },
    experience: { ko: '비원어민 학생 대상 영어 교수 경력 4년', en: '4 years teaching English to international non-native learners', zh: '4年面向非母语国际学生的英语教学经验' },
    qualifications: 'CELTA-Certified',
    photo: MEDIA.faculty.ifeoluwaAdeleke,
  },
];

export const FOUR_WEEK_SCHEDULE = [
  {
    week: { ko: '1주차', en: 'Week 1', zh: '第1周' },
    morning: [
      { ko: '인천-시애틀 이동', en: 'ICN → Seattle', zh: '仁川-西雅图抵达' },
      { ko: '휴식 및 적응', en: 'Rest & Settle', zh: '休整适应' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '주말 휴식', en: 'Weekend Rest', zh: '周末休息' },
      { ko: '글로벌 기업 방문', en: 'Global Corp Visit', zh: '全球名企参访' },
    ],
    afternoon: [
      { ko: '숙소 체크인', en: 'Dorm Check-in', zh: '入住营地住宿' },
      { ko: 'Level Test', en: 'Level Test', zh: '分班水平测试' },
      { ko: 'Simon Says', en: 'Simon Says', zh: 'Simon Says 互动' },
      { ko: 'Simon Says', en: 'Simon Says', zh: 'Simon Says 互动' },
      { ko: 'Simon Says', en: 'Simon Says', zh: 'Simon Says 互动' },
      { ko: '자유 활동', en: 'Campus Life', zh: '自由休整' },
      { ko: '시애틀 문화탐방', en: 'Seattle Culture', zh: '西雅图文化探访' },
    ],
  },
  {
    week: { ko: '2주차', en: 'Week 2', zh: '第2周' },
    morning: [
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '주말 휴식', en: 'Weekend Rest', zh: '周末休息' },
      { ko: '글로벌 기업 방문', en: 'Global Corp Visit', zh: '全球名企参访' },
    ],
    afternoon: [
      { ko: 'Treasure Hunt', en: 'Treasure Hunt', zh: '英文寻宝任务' },
      { ko: 'Treasure Hunt', en: 'Treasure Hunt', zh: '英文寻宝任务' },
      { ko: 'Treasure Hunt', en: 'Treasure Hunt', zh: '英文寻宝任务' },
      { ko: 'Treasure Hunt', en: 'Treasure Hunt', zh: '英文寻宝任务' },
      { ko: 'Charades', en: 'Charades', zh: '英文比划猜词' },
      { ko: '자유 활동', en: 'Campus Life', zh: '自由休整' },
      { ko: '시애틀 문화탐방', en: 'Seattle Culture', zh: '西雅图文化探访' },
    ],
  },
  {
    week: { ko: '3주차', en: 'Week 3', zh: '第3周' },
    morning: [
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '휴식', en: 'Mid-Camp Break', zh: '期中休整' },
      { ko: '글로벌 기업 방문', en: 'Global Corp Visit', zh: '全球名企参访' },
      { ko: '글로벌 기업 방문', en: 'Global Corp Visit', zh: '全球名企参访' },
      { ko: '명사 특강', en: 'Special Lecture', zh: '专家专题讲座' },
    ],
    afternoon: [
      { ko: 'Charades', en: 'Charades', zh: '英文比划猜词' },
      { ko: 'Charades', en: 'Charades', zh: '英文比划猜词' },
      { ko: 'Charades', en: 'Charades', zh: '英文比划猜词' },
      { ko: '재충전 휴식', en: 'Recharge', zh: '营地休整' },
      { ko: '기업 워크숍', en: 'Corp Workshop', zh: '企业参访研讨' },
      { ko: '기업 워크숍', en: 'Corp Workshop', zh: '企业参访研讨' },
      { ko: '현지 기관 방문', en: 'Institution Visit', zh: '本地机构参访' },
    ],
  },
  {
    week: { ko: '4주차', en: 'Week 4', zh: '第4周' },
    morning: [
      { ko: '정규 수업', en: 'Core Class', zh: '核心英语课' },
      { ko: '밴쿠버 2박 3일 문화탐방', en: 'Vancouver 2N3D Tour', zh: '温哥华3天2夜文化之旅' },
      { ko: '밴쿠버 2박 3일 문화탐방', en: 'Vancouver 2N3D Tour', zh: '温哥华3天2夜文化之旅' },
      { ko: '밴쿠버 2박 3일 문화탐방', en: 'Vancouver 2N3D Tour', zh: '温哥华3天2夜文化之旅' },
      { ko: '최종 정리 · 수료식', en: 'Wrap-up & Graduation', zh: '结业总结与毕业典礼' },
      { ko: '시애틀 출발', en: 'Depart Seattle', zh: '西雅图起飞返程' },
      { ko: '인천공항 도착', en: 'Arrive Incheon', zh: '安全抵达仁川机场' },
    ],
    afternoon: [
      { ko: 'Charades', en: 'Charades', zh: '英文比划猜词' },
      { ko: '캐나다 명소 탐방', en: 'Canada Highlights', zh: '温哥华名胜参访' },
      { ko: '캐나다 문화체험', en: 'Cultural Tour', zh: '当地文化体验' },
      { ko: '시애틀 복귀', en: 'Return to Seattle', zh: '返回西雅图' },
      { ko: '공항 이동', en: 'Airport Transfer', zh: '前往机场' },
      { ko: '귀국 비행', en: 'Return Flight', zh: '国际航班返程' },
      { ko: '귀가 및 해산', en: 'Safe Return Home', zh: '平安返家' },
    ],
  },
];

export const AFTER_SCHOOL_MODULES: LocalizedText[] = [
  { ko: '1. 상황극-1: 공항, 레스토랑, 마트, 병원 실전 영어', en: '1. Roleplay-1: Airport, Restaurant, Market & Clinic', zh: '1. 情景剧-1：机场、餐厅、超市、医院实战英语' },
  { ko: '2. 상황극-2: 동화 및 만화 캐릭터 대본 연습 & 연기', en: '2. Roleplay-2: Story & Character Script Acting', zh: '2. 情景剧-2：童话与动漫角色英文剧本排练与表演' },
  { ko: '3. 상황극-3: 직업체험 역할극 (의사·경찰관·요리사·유튜버)', en: '3. Roleplay-3: Career Simulation (Doctor, Chef, Creator)', zh: '3. 情景剧-3：职业体验扮演（医生、警官、厨师、博主）' },
  { ko: '4. 그룹 게임-1: 사이먼 세즈 (신체 부위·동사 표현)', en: '4. Group Game-1: Simon Says (Body & Action Verbs)', zh: '4. 小组游戏-1：Simon Says（肢体与动词表达）' },
  { ko: '5. 그룹 게임-2: 보물찾기 (영어 힌트 카드 해독)', en: '5. Group Game-2: English Hint Treasure Hunt', zh: '5. 小组游戏-2：英文线索寻宝挑战' },
  { ko: '6. 그룹 게임-3: 영어 단어 & 스피킹 퀴즈게임', en: '6. Group Game-3: Vocabulary & Quiz Challenge', zh: '6. 小组游戏-3：英语词汇与抢答竞赛' },
  { ko: '7. 그룹 게임-4: 스피드 퀴즈 (팀 협력 설명)', en: '7. Group Game-4: Team Speed Quiz', zh: '7. 小组游戏-4：团队限时快问快答' },
  { ko: '8. 그룹 게임-5: 스무고개 (Yes/No 질문 표현 연습)', en: '8. Group Game-5: 20 Questions (Yes/No Inquiry)', zh: '8. 小组游戏-5：20个问题（Yes/No 提问训练）' },
  { ko: '9. 그룹 게임-6: 대형 블루마블 & 영어 단어 보드게임', en: '9. Group Game-6: Giant Team English Board Game', zh: '9. 小组游戏-6：大型团队英语桌游与单词挑战' },
];

export const MEAL_CATEGORIES = [
  {
    title: { ko: '밥 · 면류', en: 'Rice & Noodles', zh: '主食米面' },
    items: {
      ko: '쌀밥, 잡곡밥, 스파게티, 볶음밥(2~3종)',
      en: 'Steamed Rice, Multigrain Rice, Spaghetti, Fried Rice (2–3 styles)',
      zh: '白米饭、杂粮饭、意面、各式炒饭（2~3种）',
    },
  },
  {
    title: { ko: '국 · 찌개', en: 'Soups & Stews', zh: '营养汤羹' },
    items: {
      ko: '소고기 뭇국, 미역국, 콩나물국, 된장국/만두국, 닭곰탕/설렁탕, 맑은 순두부국, 냉모밀장국',
      en: 'Beef Radish Soup, Seaweed Soup, Soybean Sprout Soup, Doenjang/Dumpling Soup, Chicken Gomtang, Soft Tofu Soup',
      zh: '牛肉萝卜汤、海带汤、豆芽汤、大酱饺子汤、鸡汤/雪浓汤、清淡嫩豆腐汤',
    },
  },
  {
    title: { ko: '메인 요리', en: 'Main Protein', zh: '主菜蛋白' },
    items: {
      ko: '돈까스, 돼지갈비찜, 닭갈비, 제육볶음, 생선구이(3~4종), 두부구이·조림, 계란말이, 카레, 짜장',
      en: 'Pork Cutlet, Braised Pork Ribs, Dakgalbi, Spicy Pork, Grilled Fish (3–4 types), Pan-seared Tofu, Rolled Omelette',
      zh: '炸猪排、炖排骨、铁板鸡、炒肉片、烤鱼（3~4种）、煎烧豆腐、鸡蛋卷、咖喱',
    },
  },
  {
    title: { ko: '밑반찬 · 디저트', en: 'Sides & Fresh Fruit', zh: '配菜与水果甜点' },
    items: {
      ko: '김치/깍두기, 나물무침 2종, 연근·감자조림, 멸치·미역줄기볶음, 샐러드, 계절과일·바나나·멜론·포도·요구르트·주스',
      en: 'Kimchi, Seasoned Greens, Braised Potatoes/Lotus Root, Fresh Salad, Seasonal Fruit, Melon, Grapes, Yogurt & Juice',
      zh: '泡菜、两款凉拌菜、炖土豆莲藕、时蔬沙拉、应季水果、甜瓜、葡萄、酸奶与果汁',
    },
  },
];
