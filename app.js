(function(){
'use strict';

/* ---------- course data (hours are editable estimates, not official) ---------- */
var COURSES={
ca:{id:'ca',name:'Studify CA',short:'CA',title:'Chartered Accountancy',icon:'⚖️',color:'#6366f1',levels:['foundation','inter','final'],defLevel:'inter'},
cs:{id:'cs',name:'Studify CS',short:'CS',title:'Company Secretary',icon:'📜',color:'#8b5cf6',levels:['cseet','csexec','csprof'],defLevel:'csexec'},
cma:{id:'cma',name:'Studify CMA',short:'CMA',title:'Cost & Management Accounting',icon:'📊',color:'#10b981',levels:['cmafound','cmainter','cmafinal'],defLevel:'cmainter'},
gov:{id:'gov',name:'Studify Gov & Defense',short:'Gov & Defense',title:'UPSC • RAS • CDS • NDA • REET • SSC • Banking',icon:'🏛️',color:'#b45309',levels:['upsc','ras','cds','nda','reet','ssc_cgl','ibps_po'],defLevel:'upsc'},
med_eng:{id:'med_eng',name:'Studify Med & Engg',short:'Med & Engg',title:'NEET UG (Medical) • JEE Main & Advanced (Engineering)',icon:'🔬',color:'#059669',levels:['neet','jee'],defLevel:'neet'},
school:{id:'school',name:'Studify School',short:'School',title:'CBSE • RBSE • ICSE • Class 5th to 12th & CUET',icon:'🎒',color:'#f59e0b',levels:['c5','c8','c9','c10','c11','c11s','c11a','c12','c12s','c12a','cuet'],defLevel:'c10'},
college:{id:'college',name:'Studify College',short:'College',title:'Medical (BPT/B.Pharm/Nursing) • Engineering • Commerce • Management • IT • Sciences • Arts • Law • Design Degrees',icon:'🎓',color:'#0284c7',levels:['bpt','bpharm','bsc_nurs','bt_mech','bt_civil','bt_eee','btech_cs','btech_ai','bcom_h','bcom','baf','bbi','bfm','bba','bms','bhm','mba','mcom','bca','mca','bsc','bsc_bio','bsc_cs','bsc_agri','ba','ba_econ','ba_eng','ba_soc','bjmc','bdes','barch','llb','int_law','bed'],defLevel:'bpt'}
};
var PAPERS={
FD1:{n:'Principles and Practices of Accounting',h:110,short:'P1'},
FD2:{n:'Business Laws',h:90,short:'P2'},
FD3:{n:'Quantitative Aptitude',h:110,short:'P3'},
FD4:{n:'Business Economics',h:90,short:'P4'},
IN1:{n:'Advanced Accounting',h:180,short:'P1'},
IN2:{n:'Corporate and Other Laws',h:130,short:'P2'},
IN3:{n:'Taxation',h:170,short:'P3'},
IN4:{n:'Cost and Management Accounting',h:150,short:'P4'},
IN5:{n:'Auditing and Ethics',h:120,short:'P5'},
IN6:{n:'Financial Management and Strategic Management',h:140,short:'P6'},
FN1:{n:'Financial Reporting',h:220,short:'P1'},
FN2:{n:'Advanced Financial Management',h:200,short:'P2'},
FN3:{n:'Advanced Auditing, Assurance and Professional Ethics',h:200,short:'P3'},
FN4:{n:'Direct Tax Laws and International Taxation',h:220,short:'P4'},
FN5:{n:'Indirect Tax Laws',h:180,short:'P5'},
FN6:{n:'Integrated Business Solutions',h:150,short:'P6'},

CS_ET1:{n:'Business Communication',h:50,short:'P1'},
CS_ET2:{n:'Legal Aptitude and Logical Reasoning',h:60,short:'P2'},
CS_ET3:{n:'Economic and Business Environment',h:50,short:'P3'},
CS_ET4:{n:'Current Affairs and Quantitative Aptitude',h:50,short:'P4'},
CS_EX1:{n:'Jurisprudence, Interpretation & General Laws',h:120,short:'P1'},
CS_EX2:{n:'Company Law & Practice',h:150,short:'P2'},
CS_EX3:{n:'Setting Up of Business, Industrial & Labour Laws',h:120,short:'P3'},
CS_EX4:{n:'Corporate Accounting & Financial Management',h:140,short:'P4'},
CS_EX5:{n:'Capital Markets & Securities Laws',h:120,short:'P5'},
CS_EX6:{n:'Economic, Commercial & Intellectual Property Laws',h:130,short:'P6'},
CS_EX7:{n:'Tax Laws & Practice',h:140,short:'P7'},
CS_PR1:{n:'ESG – Principles & Practice',h:120,short:'P1'},
CS_PR2:{n:'Drafting, Pleadings and Appearances',h:120,short:'P2'},
CS_PR3:{n:'Compliance Management, Audit & Due Diligence',h:130,short:'P3'},
CS_PR4:{n:'CSR & Sustainability (Elective)',h:110,short:'P4'},
CS_PR5:{n:'Strategic Management & Corporate Finance',h:130,short:'P5'},
CS_PR6:{n:'Corporate Restructuring, Valuation & Insolvency',h:140,short:'P6'},
CS_PR7:{n:'Insolvency Law & Practice (Elective)',h:110,short:'P7'},

CM_FD1:{n:'Fundamentals of Business Laws & Communication',h:80,short:'P1'},
CM_FD2:{n:'Fundamentals of Financial & Cost Accounting',h:100,short:'P2'},
CM_FD3:{n:'Fundamentals of Business Maths & Statistics',h:90,short:'P3'},
CM_FD4:{n:'Fundamentals of Business Economics & Management',h:80,short:'P4'},
CM_IN1:{n:'Business Laws and Ethics',h:110,short:'P1'},
CM_IN2:{n:'Financial Accounting',h:140,short:'P2'},
CM_IN3:{n:'Direct and Indirect Taxation',h:150,short:'P3'},
CM_IN4:{n:'Cost Accounting',h:130,short:'P4'},
CM_IN5:{n:'Operations Management & Strategic Management',h:120,short:'P5'},
CM_IN6:{n:'Corporate Accounting and Auditing',h:130,short:'P6'},
CM_IN7:{n:'Financial Management & Business Data Analytics',h:130,short:'P7'},
CM_IN8:{n:'Management Accounting',h:120,short:'P8'},
CM_FN1:{n:'Corporate and Economic Laws',h:130,short:'P1'},
CM_FN2:{n:'Strategic Financial Management',h:140,short:'P2'},
CM_FN3:{n:'Direct Tax Laws & International Taxation',h:150,short:'P3'},
CM_FN4:{n:'Strategic Cost Management',h:140,short:'P4'},
CM_FN5:{n:'Cost and Management Audit',h:120,short:'P5'},
CM_FN6:{n:'Corporate Financial Reporting',h:150,short:'P6'},
CM_FN7:{n:'Indirect Tax Laws and Practice',h:140,short:'P7'},
CM_FN8:{n:'Strategic Performance Management & Business Valuation',h:130,short:'P8'},

SC_M5:{n:'Mathematics Class 5',h:60,short:'P1'},
SC_E5:{n:'Environmental Studies (EVS) Class 5',h:50,short:'P2'},
SC_EN5:{n:'English Class 5',h:40,short:'P3'},
SC_H5:{n:'Hindi Class 5',h:40,short:'P4'},

SC_M8:{n:'Mathematics Class 8',h:90,short:'P1'},
SC_S8:{n:'Science Class 8',h:90,short:'P2'},
SC_SST8:{n:'Social Science Class 8',h:80,short:'P3'},
SC_EN8:{n:'English Class 8',h:60,short:'P4'},

SC_M9:{n:'Mathematics Class 9 (Ganita Manjari, NCERT 2026-27)',h:110,short:'P1'},
SC_S9:{n:'Science Class 9 (Exploration, NCERT 2026-27)',h:110,short:'P2'},
SC_SST9:{n:'Social Science Class 9 (Understanding Society, NCERT 2026-27)',h:100,short:'P3'},
SC_EN9:{n:'English Class 9 (Kaveri, NCERT 2026-27)',h:70,short:'P4'},
SC_H9:{n:'Hindi Class 9 (NCERT 2026-27)',h:70,short:'P5'},
SC_IT9:{n:'Information Technology (Skill Code 402) Class 9',h:60,short:'P6'},

SC_M10:{n:'Mathematics Class 10 (Latest NCERT Rationalised)',h:120,short:'P1'},
SC_S10:{n:'Science Class 10 (Latest NCERT Rationalised)',h:120,short:'P2'},
SC_SST10:{n:'Social Science Class 10 (Latest NCERT 4 Books)',h:100,short:'P3'},
SC_EN10:{n:'English Language & Literature Class 10 (First Flight & Footprints)',h:70,short:'P4'},
SC_H10:{n:'Hindi (Course A & B) Class 10 (Kshitij & Kritika)',h:70,short:'P5'},
SC_IT10:{n:'Information Technology (Skill Code 402) Class 10',h:60,short:'P6'},

SC_AC11:{n:'Accountancy Class 11',h:100,short:'P1'},
SC_BS11:{n:'Business Studies Class 11',h:80,short:'P2'},
SC_EC11:{n:'Economics Class 11',h:90,short:'P3'},
SC_EN11:{n:'English Core Class 11',h:60,short:'P4'},
SC_AC12:{n:'Accountancy Class 12',h:120,short:'P1'},
SC_BS12:{n:'Business Studies Class 12',h:90,short:'P2'},
SC_EC12:{n:'Economics Class 12',h:100,short:'P3'},
SC_EN12:{n:'English Core Class 12',h:70,short:'P4'},
SC_PH11:{n:'Physics Class 11',h:110,short:'P1'},
SC_CH11:{n:'Chemistry Class 11',h:110,short:'P2'},
SC_MA11:{n:'Mathematics Class 11',h:120,short:'P3'},
SC_BI11:{n:'Biology Class 11',h:120,short:'P4'},
SC_PH12:{n:'Physics Class 12',h:110,short:'P1'},
SC_CH12:{n:'Chemistry Class 12',h:110,short:'P2'},
SC_MA12:{n:'Mathematics Class 12',h:120,short:'P3'},
SC_BI12:{n:'Biology Class 12',h:120,short:'P4'},
SC_HS11:{n:'History Class 11',h:80,short:'P1'},
SC_PS11:{n:'Political Science Class 11',h:90,short:'P2'},
SC_GE11:{n:'Geography Class 11',h:100,short:'P3'},
SC_SO11:{n:'Sociology Class 11',h:70,short:'P4'},
SC_PY11:{n:'Psychology Class 11',h:70,short:'P5'},
SC_HS12:{n:'History Class 12',h:100,short:'P1'},
SC_PS12:{n:'Political Science Class 12',h:90,short:'P2'},
SC_GE12:{n:'Geography Class 12',h:100,short:'P3'},
SC_SO12:{n:'Sociology Class 12',h:80,short:'P4'},
SC_PY12:{n:'Psychology Class 12',h:70,short:'P5'},
SC_HI11:{n:'Hindi Core Class 11',h:60,short:'P1'},
SC_HI12:{n:'Hindi Core Class 12',h:60,short:'P2'},
CU_AC:{n:'CUET Accountancy',h:80,short:'P1'},
CU_BS:{n:'CUET Business Studies',h:70,short:'P2'},
CU_EC:{n:'CUET Economics',h:70,short:'P3'},
CU_GT:{n:'CUET General Test',h:90,short:'P4'},

BC_FA:{n:'Financial Accounting',h:100,short:'P1'},
BC_BL:{n:'Business Laws & Corporate Framework',h:80,short:'P2'},
BC_BM:{n:'Business Mathematics & Statistics',h:90,short:'P3'},
BC_EC:{n:'Business Economics & Public Finance',h:80,short:'P4'},
BC_CA:{n:'Corporate Accounting & Auditing',h:110,short:'P5'},
BC_TX:{n:'Direct Tax Laws & GST',h:120,short:'P6'},

BB_POM:{n:'Principles of Management & Org Behaviour',h:80,short:'P1'},
BB_MK:{n:'Marketing Management & Consumer Insights',h:80,short:'P2'},
BB_FM:{n:'Financial Management & Corporate Finance',h:90,short:'P3'},
BB_HR:{n:'Human Resource Management & Talent Strategy',h:70,short:'P4'},
BB_BS:{n:'Business Strategy & Entrepreneurship',h:80,short:'P5'},

BCA_PRG:{n:'Programming in C/C++ & Python',h:100,short:'P1'},
BCA_DS:{n:'Data Structures & Algorithms',h:100,short:'P2'},
BCA_DB:{n:'Database Management Systems (DBMS & SQL)',h:90,short:'P3'},
BCA_WD:{n:'Web Technologies & Full-Stack Development',h:80,short:'P4'},
BCA_OS:{n:'Operating Systems & Computer Networks',h:90,short:'P5'},

MBA_SM:{n:'Strategic Management & Executive Leadership',h:80,short:'P1'},
MBA_MF:{n:'Managerial Finance & Corporate Valuation',h:90,short:'P2'},
MBA_MK:{n:'Strategic Marketing & Brand Building',h:80,short:'P3'},
MBA_OP:{n:'Operations & Supply Chain Management',h:80,short:'P4'},
MBA_HR:{n:'Organizational Development & Strategic HR',h:70,short:'P5'},
MBA_BA:{n:'Business Analytics & Decision Science',h:90,short:'P6'},

MC_AF:{n:'Advanced Financial Management & Ind AS',h:100,short:'P1'},
MC_MA:{n:'Strategic Management Accounting',h:90,short:'P2'},
MC_TX:{n:'Advanced Corporate Taxation & Tax Planning',h:100,short:'P3'},
MC_RM:{n:'Research Methodology & Statistical Analytics',h:80,short:'P4'},

BCH_FA:{n:'Financial Accounting & Ind AS (Hons)',h:110,short:'P1'},
BCH_BL:{n:'Corporate & Business Laws (Hons)',h:90,short:'P2'},
BCH_FM:{n:'Financial Management & Markets (Hons)',h:100,short:'P3'},
BCH_CA:{n:'Cost & Corporate Accounting (Hons)',h:110,short:'P4'},
BCH_TX:{n:'Income Tax Law & GST Practice (Hons)',h:120,short:'P5'},
BCH_AUD:{n:'Auditing & Corporate Governance (Hons)',h:90,short:'P6'},

BT_EM:{n:'Engineering Mathematics & Discrete Structures',h:100,short:'P1'},
BT_DSA:{n:'Data Structures & Algorithms (C++/Java)',h:110,short:'P2'},
BT_OS:{n:'Operating Systems & Systems Programming',h:90,short:'P3'},
BT_DBMS:{n:'Database Management Systems & SQL (B.Tech)',h:90,short:'P4'},
BT_CN:{n:'Computer Networks & Cloud Protocols',h:90,short:'P5'},
BT_SE:{n:'Software Engineering & System Design',h:80,short:'P6'},

BSC_M:{n:'Mechanics & Waves (Physics)',h:100,short:'P1'},
BSC_CH:{n:'Inorganic & Organic Chemistry',h:90,short:'P2'},
BSC_MA:{n:'Differential Calculus & Linear Algebra',h:100,short:'P3'},
BSC_CS:{n:'Programming & Python for Science',h:90,short:'P4'},

BA_POL:{n:'Political Theory & Indian Constitution',h:80,short:'P1'},
BA_HIS:{n:'History of India & World Civilizations',h:90,short:'P2'},
BA_EC:{n:'Micro & Macro Economics (BA)',h:80,short:'P3'},
BA_ENG:{n:'English Literature & Critical Prose',h:70,short:'P4'},

SC_RB10:{n:'Rajasthan Ka Itihas Evam Sanskriti (RBSE Class 10)',h:70,short:'P5'},

UP_GS:{n:'General Studies Paper 1 (UPSC Prelims - History, Polity, Geo, Econ, Env)',h:180,short:'GS1'},
UP_CSAT:{n:'CSAT Paper 2 (UPSC Prelims - Aptitude, Reasoning, Comprehension)',h:120,short:'CSAT'},
UP_M1:{n:'Mains GS 1 (Indian Heritage, Culture, World History & Society)',h:150,short:'M-GS1'},
UP_M2:{n:'Mains GS 2 (Governance, Constitution, Polity, Social Justice & IR)',h:150,short:'M-GS2'},
UP_M3:{n:'Mains GS 3 (Technology, Economic Dev, Biodiversity, Security & Disaster)',h:150,short:'M-GS3'},
UP_M4:{n:'Mains GS 4 (Ethics, Integrity and Aptitude)',h:130,short:'M-GS4'},

RAS_GS:{n:'RAS Prelims (General Knowledge, General Science & Rajasthan History/Culture)',h:150,short:'GS'},
RAS_M1:{n:'RAS Mains Paper 1 (History, Economics, Sociology, Management & Accounting)',h:140,short:'P1'},
RAS_M2:{n:'RAS Mains Paper 2 (Administrative Ethics, General Science & Technology)',h:130,short:'P2'},
RAS_M3:{n:'RAS Mains Paper 3 (Indian Political System, Public Administration & Law)',h:140,short:'P3'},
RAS_M4:{n:'RAS Mains Paper 4 (General Hindi & General English)',h:110,short:'P4'},

CDS_ENG:{n:'English Language (CDS / AFCAT Defence)',h:100,short:'ENG'},
CDS_GK:{n:'General Knowledge & Current Affairs (CDS Defence)',h:120,short:'GK'},
CDS_MATH:{n:'Elementary Mathematics (CDS Defence - Arithmetic, Algebra, Geo)',h:130,short:'MTH'},

NDA_MATH:{n:'NDA Mathematics (Calculus, Coordinate Geometry, Vectors & Trig)',h:140,short:'MTH'},
NDA_GAT:{n:'NDA General Ability Test (English & General Science/GK)',h:130,short:'GAT'},

REET_CDP:{n:'Child Development & Pedagogy (REET Bal Vikas)',h:90,short:'CDP'},
REET_L1:{n:'Language 1 - Hindi / English (REET Shikshan Vidhiya)',h:80,short:'L1'},
REET_L2:{n:'Language 2 - English / Sanskrit (REET Vyakaran)',h:80,short:'L2'},
REET_M:{n:'Mathematics & Pedagogy (REET Level 1 & 2)',h:100,short:'MTH'},
REET_EVS:{n:'Environmental Studies & Rajasthan Geography/Culture (REET)',h:90,short:'EVS'},

SSC_QA:{n:'Quantitative Aptitude (SSC CGL - Arithmetic & Advanced)',h:130,short:'QA'},
SSC_GI:{n:'General Intelligence & Logical Reasoning (SSC CGL)',h:100,short:'GI'},
SSC_ENG:{n:'English Language & Comprehension (SSC CGL)',h:90,short:'ENG'},
SSC_GA:{n:'General Awareness & Static GK (SSC CGL)',h:110,short:'GA'},

BK_QA:{n:'Quantitative Aptitude & Data Interpretation (Bank PO / Clerk)',h:130,short:'QA'},
BK_REAS:{n:'Reasoning Ability & Computer Aptitude (Bank PO / Clerk)',h:120,short:'REAS'},
BK_ENG:{n:'English Language & Reading Comprehension (Bank PO / Clerk)',h:90,short:'ENG'},
BK_GA:{n:'Banking, Financial Awareness & Current Affairs (Bank PO / Clerk)',h:100,short:'GA'},

NEET_PHY:{n:'Physics for NEET (Mechanics, Electrodynamics, Optics, Modern)',h:180,short:'PHY'},
NEET_CHEM:{n:'Chemistry for NEET (Physical, Organic & Inorganic)',h:180,short:'CHEM'},
NEET_BOT:{n:'Botany for NEET (Plant Physiology, Genetics, Diversity)',h:150,short:'BOT'},
NEET_ZOO:{n:'Zoology for NEET (Human Physiology, Animal Kingdom, Evolution)',h:150,short:'ZOO'},

JEE_MATH:{n:'Mathematics for JEE Main & Advanced (Calculus, Algebra, Coord)',h:200,short:'MTH'},
JEE_PHY:{n:'Physics for JEE Main & Advanced (Mechanics, Electromagnetism)',h:200,short:'PHY'},
JEE_CHEM:{n:'Chemistry for JEE Main & Advanced (Physical, Organic, Inorganic)',h:180,short:'CHEM'},

BAF_FA:{n:'Financial Accounting & Ind AS Standards (BAF)',h:100,short:'P1'},
BAF_AUD:{n:'Auditing & Internal Assurance (BAF)',h:90,short:'P2'},
BAF_TAX:{n:'Direct & Indirect Taxation (BAF)',h:100,short:'P3'},
BAF_FM:{n:'Financial Management & Valuation (BAF)',h:95,short:'P4'},

BBI_BO:{n:'Banking Operations & RBI Regulations (BBI)',h:85,short:'P1'},
BBI_PI:{n:'Principles & Practice of Insurance (BBI)',h:85,short:'P2'},
BBI_RM:{n:'Risk Management & Underwriting in Insurance (BBI)',h:90,short:'P3'},
BBI_FS:{n:'Financial Services & Wealth Management (BBI)',h:85,short:'P4'},

BFM_EM:{n:'Equity Markets & Portfolio Management (BFM)',h:90,short:'P1'},
BFM_DM:{n:'Debt & Fixed Income Securities (BFM)',h:85,short:'P2'},
BFM_CD:{n:'Commodities & Financial Derivatives (BFM)',h:95,short:'P3'},
BFM_FX:{n:'Foreign Exchange & Global Financial Markets (BFM)',h:90,short:'P4'},

AI_ML:{n:'Machine Learning Algorithms & Pattern Recognition',h:120,short:'P1'},
AI_PY:{n:'Python for Data Science, NumPy & Pandas',h:100,short:'P2'},
AI_DL:{n:'Deep Learning, Neural Networks & PyTorch',h:130,short:'P3'},
AI_BD:{n:'Big Data Analytics, Hadoop & Spark',h:110,short:'P4'},

MCA_AA:{n:'Advanced Algorithms & Computational Complexity (MCA)',h:110,short:'P1'},
MCA_CC:{n:'Cloud Computing Architecture & Virtualization (MCA)',h:100,short:'P2'},
MCA_SE:{n:'Software Engineering & Agile DevOps (MCA)',h:95,short:'P3'},
MCA_NS:{n:'Network Security & Modern Cryptography (MCA)',h:105,short:'P4'},

BSC_BOT:{n:'Plant Diversity, Physiology & Taxonomy (Botany)',h:90,short:'P1'},
BSC_ZOO:{n:'Animal Diversity, Cell Biology & Genetics (Zoology)',h:90,short:'P2'},
BSC_BT:{n:'Biotechnology, Recombinant DNA & Immunology',h:95,short:'P3'},

BSC_CF:{n:'Computer Fundamentals & Digital Circuit Design',h:85,short:'P1'},
BSC_PROG:{n:'Object-Oriented Programming with Modern C++',h:95,short:'P2'},
BSC_OS:{n:'Operating System Concepts & Unix Shell Scripting',h:90,short:'P3'},

BA_BL:{n:'British Literature, Shakespeare & Elizabethan Poetry',h:80,short:'P1'},
BA_IWE:{n:'Indian Writing in English & Postcolonial Fiction',h:80,short:'P2'},
BA_LC:{n:'Literary Criticism & Modern Critical Theory',h:85,short:'P3'},
BA_LIN:{n:'English Linguistics, Phonetics & Grammar Structure',h:75,short:'P4'},

BA_PSY:{n:'Foundations of General & Cognitive Psychology',h:85,short:'P1'},
BA_SOC1:{n:'Principles of Sociology & Classical Social Thought',h:85,short:'P2'},
BA_SOC2:{n:'Social Psychology, Group Behavior & Attitudes',h:80,short:'P3'},
BA_RM:{n:'Research Methods in Behavioral & Social Sciences',h:80,short:'P4'},

LLB_CL:{n:'Constitutional Law of India (LLB)',h:120,short:'P1'},
LLB_TOR:{n:'Law of Torts & Consumer Protection Act (LLB)',h:90,short:'P2'},
LLB_IPC:{n:'Indian Penal Code & Criminal Jurisprudence (LLB)',h:120,short:'P3'},
LLB_CON:{n:'Law of Contracts & Specific Relief Act (LLB)',h:110,short:'P4'},
BPT_AN:{n:'Human Anatomy & Histology',short:'ANAT',h:60},
BPT_PH:{n:'Human Physiology',short:'PHYS',h:60},
BPT_BM:{n:'Biomechanics & Kinesiology',short:'BIOM',h:55},
BPT_EP:{n:'Exercise Therapy & Movement',short:'EXER',h:55},
BPT_ET:{n:'Electrotherapy & Physical Agents',short:'ELEC',h:50},
BPT_PT:{n:'Clinical Physiotherapy & Rehab',short:'CLIN',h:60},
BPH_PH:{n:'Pharmaceutics & Drug Delivery',short:'PCEU',h:60},
BPH_PC:{n:'Pharmaceutical Chemistry & Analysis',short:'PCHM',h:55},
BPH_PL:{n:'Pharmacology & Toxicology',short:'PCOL',h:60},
BPH_COG:{n:'Pharmacognosy & Phytochemistry',short:'PCOG',h:50},
NUR_F:{n:'Nursing Foundation & Patient Care',short:'NFND',h:60},
NUR_MS:{n:'Medical Surgical Nursing',short:'MSUR',h:65},
NUR_CH:{n:'Community Health Nursing',short:'COMM',h:50},
NUR_OB:{n:'Midwifery & Obstetrical Nursing',short:'MIDW',h:55},
BT_TD:{n:'Thermodynamics & Heat Transfer',short:'THRM',h:60},
BT_FM:{n:'Fluid Mechanics & Machinery',short:'FLUD',h:55},
BT_SOM:{n:'Strength of Materials & Mechanics',short:'STMT',h:60},
BT_MD:{n:'Machine Design & Manufacturing',short:'MDES',h:55},
BT_SM:{n:'Structural Analysis & RCC Design',short:'STRU',h:60},
BT_GE:{n:'Geotechnical & Foundation Engg',short:'GEOT',h:55},
BT_TE:{n:'Transportation & Highway Engg',short:'TRAN',h:50},
BT_SUR:{n:'Surveying & Project Management',short:'SURV',h:50},
BT_CT:{n:'Circuit Theory & Signals',short:'CIRC',h:55},
BT_EMF:{n:'Electrical Machines & Power Systems',short:'MACH',h:60},
BT_DCL:{n:'Analog & Digital Electronics',short:'ELEC',h:55},
BT_CS:{n:'Control Systems & Feedback',short:'CTRL',h:50},
AG_AGR:{n:'Agronomy & Field Crops',short:'AGRO',h:55},
AG_SOIL:{n:'Soil Science & Agro-Chemistry',short:'SOIL',h:50},
AG_GEN:{n:'Genetics & Plant Breeding',short:'BREED',h:55},
AG_HOR:{n:'Horticulture & Crop Protection',short:'HORT',h:50},
BMS_FM:{n:'Management Foundations & HR',short:'MFND',h:50},
BMS_MM:{n:'Marketing & Consumer Insight',short:'MKTG',h:50},
BMS_CF:{n:'Corporate Finance & Capital',short:'CORP',h:55},
BMS_OB:{n:'Business Policy & Strategy',short:'STRAT',h:50},
BHM_FP:{n:'Food Production & Culinary Arts',short:'CULN',h:55},
BHM_FBS:{n:'Food & Beverage Service',short:'SERV',h:50},
BHM_FO:{n:'Front Office Operations',short:'FRNT',h:45},
BHM_HK:{n:'Housekeeping & Facility Operations',short:'HOUS',h:45},
BAE_MIC:{n:'Microeconomic Theory & Analysis',short:'MICR',h:55},
BAE_MAC:{n:'Macroeconomic Policy & Models',short:'MACR',h:55},
BAE_ECM:{n:'Econometrics & Statistical Methods',short:'ECMT',h:55},
BAE_IND:{n:'Indian Economy & Development Policy',short:'INDE',h:50},
JMC_PR:{n:'Media Theory & Mass Communication',short:'COMM',h:50},
JMC_RP:{n:'Print Reporting & Editing',short:'REPT',h:50},
JMC_BC:{n:'Radio & Television Broadcasting',short:'BCST',h:50},
JMC_DM:{n:'Digital Media & Public Relations',short:'DPR',h:45},
DES_DF:{n:'Design Fundamentals & UX',short:'DFND',h:50},
DES_DR:{n:'Drawing & Visualization',short:'VISU',h:50},
DES_MT:{n:'Materials, 3D Prototyping & Methods',short:'MATR',h:50},
DES_CD:{n:'Computer Aided Design & Portfolio',short:'CADP',h:45},
ARC_AD:{n:'Architectural Design & Studio',short:'ADES',h:60},
ARC_BC:{n:'Building Construction & Materials',short:'BCON',h:55},
ARC_TO:{n:'Structural Systems & Mechanics',short:'STRC',h:50},
ARC_HA:{n:'History of Architecture & Settlements',short:'HIST',h:45},
BED_CD:{n:'Childhood & Growing Up',short:'CHLD',h:50},
BED_TL:{n:'Learning & Teaching Theories',short:'LRNG',h:50},
BED_PED:{n:'Pedagogy & Curriculum Design',short:'PEDG',h:50},
BED_AC:{n:'Assessment & Inclusive Education',short:'EVAL',h:45},
IL_CL:{n:'Constitutional Law of India',short:'CNST',h:60},
IL_CR:{n:'Criminal Law & IPC / BNS',short:'CRIM',h:55},
IL_CP:{n:'Corporate & Commercial Laws',short:'CORP',h:55},
IL_AD:{n:'Civil Procedure, Evidence & ADR',short:'ADR',h:50}
};
var LEVELS={
foundation:{course:'ca',name:'CA Foundation',exempt:false,groups:{ALL:{n:'All 4 papers',p:['FD1','FD2','FD3','FD4']}}},
inter:{course:'ca',name:'CA Intermediate',exempt:true,groups:{G1:{n:'Group 1',p:['IN1','IN2','IN3']},G2:{n:'Group 2',p:['IN4','IN5','IN6']}}},
final:{course:'ca',name:'CA Final',exempt:true,groups:{G1:{n:'Group 1',p:['FN1','FN2','FN3','FN4']},G2:{n:'Group 2',p:['FN5','FN6']}}},

cseet:{course:'cs',name:'CSEET (Foundation)',exempt:false,groups:{ALL:{n:'All 4 papers',p:['CS_ET1','CS_ET2','CS_ET3','CS_ET4']}}},
csexec:{course:'cs',name:'CS Executive',exempt:true,groups:{G1:{n:'Group 1',p:['CS_EX1','CS_EX2','CS_EX3','CS_EX4']},G2:{n:'Group 2',p:['CS_EX5','CS_EX6','CS_EX7']}}},
csprof:{course:'cs',name:'CS Professional',exempt:true,groups:{G1:{n:'Group 1',p:['CS_PR1','CS_PR2','CS_PR3','CS_PR4']},G2:{n:'Group 2',p:['CS_PR5','CS_PR6','CS_PR7']}}},

cmafound:{course:'cma',name:'CMA Foundation',exempt:false,groups:{ALL:{n:'All 4 papers',p:['CM_FD1','CM_FD2','CM_FD3','CM_FD4']}}},
cmainter:{course:'cma',name:'CMA Intermediate',exempt:true,groups:{G1:{n:'Group 1',p:['CM_IN1','CM_IN2','CM_IN3','CM_IN4']},G2:{n:'Group 2',p:['CM_IN5','CM_IN6','CM_IN7','CM_IN8']}}},
cmafinal:{course:'cma',name:'CMA Final',exempt:true,groups:{G1:{n:'Group 1',p:['CM_FN1','CM_FN2','CM_FN3','CM_FN4']},G2:{n:'Group 2',p:['CM_FN5','CM_FN6','CM_FN7','CM_FN8']}}},

c5:{course:'school',name:'Class 5 (Primary)',exempt:false,groups:{ALL:{n:'All 4 subjects',p:['SC_M5','SC_E5','SC_EN5','SC_H5']}}},
c8:{course:'school',name:'Class 8 (Middle)',exempt:false,groups:{ALL:{n:'All 4 subjects',p:['SC_M8','SC_S8','SC_SST8','SC_EN8']}}},
c9:{course:'school',name:'Class 9 (Secondary / NCERT)',exempt:false,groups:{ALL:{n:'Latest NCERT Subjects',p:['SC_M9','SC_S9','SC_SST9','SC_EN9','SC_H9','SC_IT9']}}},
c10:{course:'school',name:'Class 10 Boards (CBSE / RBSE / State)',exempt:false,groups:{ALL:{n:'Latest Board Subjects',p:['SC_M10','SC_S10','SC_SST10','SC_EN10','SC_H10','SC_RB10','SC_IT10']}}},
c11:{course:'school',name:'Class 11 Commerce',exempt:false,groups:{ALL:{n:'Commerce subjects',p:['SC_AC11','SC_BS11','SC_EC11','SC_EN11','SC_HI11']}}},
c11s:{course:'school',name:'Class 11 Science (PCM / PCB)',exempt:false,groups:{ALL:{n:'Science subjects',p:['SC_PH11','SC_CH11','SC_MA11','SC_BI11','SC_EN11','SC_HI11']}}},
c11a:{course:'school',name:'Class 11 Arts / Humanities',exempt:false,groups:{ALL:{n:'Arts subjects',p:['SC_HS11','SC_PS11','SC_GE11','SC_SO11','SC_PY11','SC_EC11','SC_EN11','SC_HI11']}}},
c12:{course:'school',name:'Class 12 Commerce',exempt:false,groups:{ALL:{n:'Commerce subjects',p:['SC_AC12','SC_BS12','SC_EC12','SC_EN12','SC_HI12']}}},
c12s:{course:'school',name:'Class 12 Science (PCM / PCB)',exempt:false,groups:{ALL:{n:'Science subjects',p:['SC_PH12','SC_CH12','SC_MA12','SC_BI12','SC_EN12','SC_HI12']}}},
c12a:{course:'school',name:'Class 12 Arts / Humanities',exempt:false,groups:{ALL:{n:'Arts subjects',p:['SC_HS12','SC_PS12','SC_GE12','SC_SO12','SC_PY12','SC_EC12','SC_EN12','SC_HI12']}}},
cuet:{course:'school',name:'CUET UG (Entrance)',exempt:false,groups:{ALL:{n:'Domain + General',p:['CU_AC','CU_BS','CU_EC','CU_GT']}}},

bcom:{course:'college',faculty:'comm',name:'B.Com (Undergraduate)',exempt:false,groups:{ALL:{n:'Core B.Com Subjects',p:['BC_FA','BC_BL','BC_BM','BC_EC','BC_CA','BC_TX']}}},
bba:{course:'college',faculty:'arts',faculty:'mgmt',name:'BBA (Management)',exempt:false,groups:{ALL:{n:'Core BBA Subjects',p:['BB_POM','BB_MK','BB_FM','BB_HR','BB_BS']}}},
bca:{course:'college',faculty:'it',name:'BCA (Computer Applications)',exempt:false,groups:{ALL:{n:'Core BCA Subjects',p:['BCA_PRG','BCA_DS','BCA_DB','BCA_WD','BCA_OS']}}},
mba:{course:'college',faculty:'mgmt',name:'MBA (Postgraduate)',exempt:false,groups:{ALL:{n:'Core MBA Modules',p:['MBA_SM','MBA_MF','MBA_MK','MBA_OP','MBA_HR','MBA_BA']}}},
mcom:{course:'college',faculty:'comm',name:'M.Com (Postgraduate)',exempt:false,groups:{ALL:{n:'Core M.Com Modules',p:['MC_AF','MC_MA','MC_TX','MC_RM']}}},

bcom_h:{course:'college',faculty:'comm',name:'B.Com (Honours)',exempt:false,groups:{ALL:{n:'Core B.Com Honours Papers',p:['BCH_FA','BCH_BL','BCH_FM','BCH_CA','BCH_TX','BCH_AUD']}}},
btech_cs:{course:'college',faculty:'engg',name:'B.Tech (CSE / IT)',exempt:false,groups:{ALL:{n:'Engineering Core Modules',p:['BT_EM','BT_DSA','BT_OS','BT_DBMS','BT_CN','BT_SE']}}},
bsc:{course:'college',faculty:'sci',name:'B.Sc (Science & IT)',exempt:false,groups:{ALL:{n:'Core B.Sc Subjects',p:['BSC_M','BSC_CH','BSC_MA','BSC_CS']}}},
ba:{course:'college',name:'BA (Arts & Humanities)',exempt:false,groups:{ALL:{n:'Core BA Subjects',p:['BA_POL','BA_HIS','BA_EC','BA_ENG']}}},

upsc:{course:'gov',name:'UPSC Civil Services (IAS / IPS)',exempt:false,groups:{Prelims:{n:'Prelims Exam',p:['UP_GS','UP_CSAT']},Mains:{n:'Mains GS Papers',p:['UP_M1','UP_M2','UP_M3','UP_M4']}}},
ras:{course:'gov',name:'RAS (Rajasthan Administrative Services)',exempt:false,groups:{Prelims:{n:'RAS Prelims',p:['RAS_GS']},Mains:{n:'RAS Mains Papers',p:['RAS_M1','RAS_M2','RAS_M3','RAS_M4']}}},
cds:{course:'gov',name:'CDS (Combined Defence Services - Army/Navy/Air Force)',exempt:false,groups:{ALL:{n:'All 3 Papers',p:['CDS_ENG','CDS_GK','CDS_MATH']}}},
nda:{course:'gov',name:'NDA (National Defence Academy)',exempt:false,groups:{ALL:{n:'Both Papers',p:['NDA_MATH','NDA_GAT']}}},
reet:{course:'gov',name:'REET (Rajasthan Teacher Eligibility)',exempt:false,groups:{ALL:{n:'REET Core Subjects',p:['REET_CDP','REET_L1','REET_L2','REET_M','REET_EVS']}}},
ssc_cgl:{course:'gov',name:'SSC CGL (Staff Selection Commission)',exempt:false,groups:{Tier1:{n:'Tier-1 Four Sections',p:['SSC_QA','SSC_GI','SSC_ENG','SSC_GA']}}},
ibps_po:{course:'gov',name:'Bank PO / Clerk (IBPS / SBI)',exempt:false,groups:{ALL:{n:'Banking Core Sections',p:['BK_QA','BK_REAS','BK_ENG','BK_GA']}}},

neet:{course:'med_eng',name:'NEET UG (Medical Entrance - MBBS/BDS)',exempt:false,groups:{ALL:{n:'Four Core Sections',p:['NEET_PHY','NEET_CHEM','NEET_BOT','NEET_ZOO']}}},
jee:{course:'med_eng',name:'JEE Main & Advanced (Engineering)',exempt:false,groups:{ALL:{n:'Three Core Subjects',p:['JEE_MATH','JEE_PHY','JEE_CHEM']}}},

baf:{course:'college',faculty:'comm',name:'B.Com (Accounting & Finance - BAF)',exempt:false,groups:{ALL:{n:'BAF Core Modules',p:['BAF_FA','BAF_AUD','BAF_TAX','BAF_FM']}}},
bbi:{course:'college',faculty:'comm',name:'B.Com (Banking & Insurance - BBI)',exempt:false,groups:{ALL:{n:'BBI Core Modules',p:['BBI_BO','BBI_PI','BBI_RM','BBI_FS']}}},
bfm:{course:'college',faculty:'comm',name:'B.Com (Financial Markets - BFM)',exempt:false,groups:{ALL:{n:'BFM Core Modules',p:['BFM_EM','BFM_DM','BFM_CD','BFM_FX']}}},
btech_ai:{course:'college',faculty:'engg',name:'B.Tech (AI & Data Science)',exempt:false,groups:{ALL:{n:'Core AI & Data Engineering',p:['AI_ML','AI_PY','AI_DL','AI_BD']}}},
mca:{course:'college',faculty:'it',name:'MCA (Master of Computer Applications)',exempt:false,groups:{ALL:{n:'Advanced MCA Modules',p:['MCA_AA','MCA_CC','MCA_SE','MCA_NS']}}},
bsc_bio:{course:'college',faculty:'sci',name:'B.Sc (Life Sciences / Biotech)',exempt:false,groups:{ALL:{n:'Life Science Core',p:['BSC_BOT','BSC_ZOO','BSC_BT']}}},
bsc_cs:{course:'college',faculty:'it',name:'B.Sc (Computer Science & IT)',exempt:false,groups:{ALL:{n:'Computer Science Core',p:['BSC_CF','BSC_PROG','BSC_OS']}}},
ba_eng:{course:'college',faculty:'arts',name:'BA (English Literature)',exempt:false,groups:{ALL:{n:'Literature & Linguistics',p:['BA_BL','BA_IWE','BA_LC','BA_LIN']}}},
ba_soc:{course:'college',faculty:'arts',name:'BA (Psychology & Sociology)',exempt:false,groups:{ALL:{n:'Social Sciences Core',p:['BA_PSY','BA_SOC1','BA_SOC2','BA_RM']}}},
llb:{course:'college',faculty:'law',name:'LLB / Integrated Law',exempt:false,groups:{ALL:{n:'Core Legal Foundations',p:['LLB_CL','LLB_TOR','LLB_IPC','LLB_CON']}}},
bpt:{course:'college',name:'BPT (Bachelor of Physiotherapy)',faculty:'health',exempt:false,groups:{ALL:{n:'Core Physiotherapy Subjects',p:['BPT_AN','BPT_PH','BPT_BM','BPT_EP','BPT_ET','BPT_PT']}}},
bpharm:{course:'college',name:'B.Pharm (Bachelor of Pharmacy)',faculty:'health',exempt:false,groups:{ALL:{n:'Pharmacy Core Curriculum',p:['BPH_PH','BPH_PC','BPH_PL','BPH_COG']}}},
bsc_nurs:{course:'college',name:'B.Sc Nursing (Patient Care & Clinical)',faculty:'health',exempt:false,groups:{ALL:{n:'Nursing Core Subjects',p:['NUR_F','NUR_MS','NUR_CH','NUR_OB']}}},
bt_mech:{course:'college',name:'B.Tech (Mechanical Engineering)',faculty:'engg',exempt:false,groups:{ALL:{n:'Mechanical Engineering Core',p:['BT_TD','BT_FM','BT_SOM','BT_MD']}}},
bt_civil:{course:'college',name:'B.Tech (Civil Engineering)',faculty:'engg',exempt:false,groups:{ALL:{n:'Civil Engineering Core',p:['BT_SM','BT_GE','BT_TE','BT_SUR']}}},
bt_eee:{course:'college',name:'B.Tech (Electrical & Electronics)',faculty:'engg',exempt:false,groups:{ALL:{n:'Electrical & Electronics Core',p:['BT_CT','BT_EMF','BT_DCL','BT_CS']}}},
bsc_agri:{course:'college',name:'B.Sc (Agriculture - ICAR)',faculty:'sci',exempt:false,groups:{ALL:{n:'Agricultural Science Core',p:['AG_AGR','AG_SOIL','AG_GEN','AG_HOR']}}},
bms:{course:'college',name:'BMS (Bachelor of Management Studies)',faculty:'mgmt',exempt:false,groups:{ALL:{n:'Management Studies Core',p:['BMS_FM','BMS_MM','BMS_CF','BMS_OB']}}},
bhm:{course:'college',name:'BHM (Hotel Management & Hospitality)',faculty:'mgmt',exempt:false,groups:{ALL:{n:'Hospitality Core Operations',p:['BHM_FP','BHM_FBS','BHM_FO','BHM_HK']}}},
ba_econ:{course:'college',name:'BA (Economics Honours)',faculty:'arts',exempt:false,groups:{ALL:{n:'Economics Honours Core',p:['BAE_MIC','BAE_MAC','BAE_ECM','BAE_IND']}}},
bjmc:{course:'college',name:'BJMC (Journalism & Mass Comm)',faculty:'arts',exempt:false,groups:{ALL:{n:'Media & Journalism Core',p:['JMC_PR','JMC_RP','JMC_BC','JMC_DM']}}},
bdes:{course:'college',name:'B.Des (Design - Fashion/Graphic/Product)',faculty:'arts',exempt:false,groups:{ALL:{n:'Design Core Studio',p:['DES_DF','DES_DR','DES_MT','DES_CD']}}},
barch:{course:'college',name:'B.Arch (Architecture - COA)',faculty:'arts',exempt:false,groups:{ALL:{n:'Architecture Studio & Theory',p:['ARC_AD','ARC_BC','ARC_TO','ARC_HA']}}},
bed:{course:'college',name:'B.Ed (Bachelor of Education)',faculty:'edu',exempt:false,groups:{ALL:{n:'Education & Pedagogy Core',p:['BED_CD','BED_TL','BED_PED','BED_AC']}}},
int_law:{course:'college',name:'5-Year Integrated Law (BA/BBA LLB)',faculty:'law',exempt:false,groups:{ALL:{n:'Integrated Law Core Curriculum',p:['IL_CL','IL_CR','IL_CP','IL_AD']}}}
};
var SYLVER='2026-11-18',SYLREM={FD2:['Business Correspondence – Communication', 'Business Correspondence – Sentence Types and Vocabulary', 'Business Correspondence – Comprehension Passage and Note-Making', 'Business Correspondence – Précis, Article, Report, Formal Letters and Mails, Résumé, Meetings'],FD3:['Logical Reasoning – Syllogism']},SYLINFO='New ICAI scheme: Business Correspondence and Reporting is removed (CA Foundation). Added: Negotiable Instruments Act, Indian Regulatory Framework, Accounts from Incomplete Records, and the Company Accounts, Buyback, Amalgamation, Reconstruction, Branch chapters of CA Intermediate Paper 1.';
var RCK='ca_studyos_remote';
var GPW={"FN1":{"n":13,"m":{"Ind AS on Presentation of General Purpose Financial Statements":94,"Accounting and Technology":50,"Ind AS 115 Revenue from Contracts with Customers":106,"Ind AS on Liabilities of the Financial Statements":148,"Accounting and Reporting of Financial Instruments":133,"Ind AS 103 Business Combinations":81,"Ind AS 101 First-time Adoption of Ind AS":32,"Analysis of Financial Statements":97,"Ind AS on Measurement based on Accounting Policies":90,"Ind AS on Assets of the Financial Statements":188,"Other Indian Accounting Standards":37,"Ind AS on Disclosures in the Financial Statements":21,"Ind AS on Items impacting the Financial Statements":25,"Consolidated and Separate Financial Statements of Group Entities":139,"Conceptual Framework for Financial Reporting under Ind AS":38,"Professional and Ethical Duty of a Chartered Accountant":16,"Introduction to Indian Accounting Standards":5}},
"FN2":{"n":12,"m":{"Derivatives Analysis and Valuation":115,"Advanced Capital Budgeting Decisions":55,"Mergers, Acquisitions and Corporate Restructuring":93,"Financial Policy and Corporate Strategy":116,"Security Valuation":54,"Portfolio Management":186,"Foreign Exchange Exposure and Risk Management":112,"Risk Management":116,"Security Analysis":54,"Interest Rate Risk Management":94,"Mutual Funds":60,"Business Valuation":28,"Startup Finance":44,"Securitization":47,"International Financial Management":26}},"FN3":{"n":12,"m":{"Professional Ethics & Liabilities of Auditors":173,"Reporting":126,"Specialised Areas":24,"Digital Auditing & Assurance":51,"Materiality, Risk Assessment and Internal Control":62,"SDG & ESG Assurance":67,"Internal Audit":32,"Review of Financial Information":19,"Audit Evidence":103,"Group Audits":65,"Quality Control":63,"General Auditing Principles and Auditors Responsibilities":54,"Related Services":26,"Special Features of Audit of Banks & Non-Banking Financial Companies":87,"Completion and Review":71,"Due Diligence, Investigation & Forensic Accounting":28,"Audit Planning, Strategy and Execution":41,"Overview of Audit of Public Sector Undertakings":56,"Prospective Financial Information and Other Assurance Services":52}},"FN4":{"n":13,"m":{"Capital Gains":43,"Basic Concepts":68,"Appeals and Revision":62,"Aggregation of Income, Set Off or Carry Forward of Losses":39,"Miscellaneous Provisions":43,"Assessment of Various Entities":133,"Assessment of Trusts and Institutions, Political Parties and Other Special Entities":115,"Incomes which do not form part of Total Income":35,"Income from Other Sources":60,"Profits and Gains of Business or Profession":63,"International Tax – Double Taxation Relief":60,"International Tax – Non-Resident Taxation":42,"Deduction, Collection and Recovery of Tax":78,"International Tax – Overview of Model Tax Conventions":4,"International Tax – Fundamentals of BEPS":38,"International Tax – Application and Interpretation of Tax Treaties":46,"International Tax – Advance Rulings":44,"Tax Audit and Ethical Compliance":25,"Taxation of Digital Transactions":29,"International Tax – Latest Developments in International Taxation":19,"Provisions to Counteract Unethical Tax Practices":10,"International Tax – Transfer Pricing":85,"Deductions from Gross Total Income":10,"Income Tax Authorities":49,"Tax Planning, Tax Avoidance and Tax Evasion":11,"Assessment Procedure":50,"Dispute Resolution":35,"Income of Other Persons included in Assessee's Total Income":4}},"FN5":{"n":12,"m":{"GST – Tax Invoice, Credit and Debit Notes":51,"GST – Value of Supply":22,"GST – Registration":41,"GST – Exemptions from GST":32,"Customs – Classification of Imported and Export Goods":25,"GST – Electronic Commerce Transactions":71,"GST – Accounts and Records; E-way Bill":30,"GST – Refunds":25,"GST – Time of Supply":82,"GST – Demands and Recovery":56,"GST – Advance Ruling":50,"GST – Inspection, Search, Seizure and Arrest":30,"GST – Charge of GST":37,"GST – Payment of Tax":38,"GST – Appeals and Revision":57,"GST – Input Tax Credit":78,"Customs – Valuation under the Customs Act, 1962":30,"Customs – Types of Duty":42,"Customs – Refund":17,"GST – Import and Export under GST":27,"GST – Job Work":36,"Customs – Levy of and Exemptions from Customs Duty":30,"GST – Offences and Penalties and Ethical Aspects":35,"GST – Assessment and Audit":23,"Customs – Foreign Trade Policy":31,"Customs – Importation and Exportation of Goods":14,"Customs – Warehousing":33,"GST – Liability to Pay in Certain Cases":51,"GST – Supply under GST":52,"GST – Place of Supply":22,"GST – Miscellaneous Provisions":18,"GST – Returns":14}},"FN6":{"n":11,"m":{"IBS – Direct Tax and International Tax":195,"IBS – Financial Reporting and Analysis":153,"IBS – Advanced Financial Management":192,"IBS – Indirect Tax (GST and Customs)":318,"IBS – Auditing, Assurance and Ethics":129,"IBS – Corporate Laws, Governance and Strategy":113}},"FD1":{"n":4,"m":{"Theoretical Framework":24,"Accounting Process":37,"Bank Reconciliation Statement":27,"Inventories":23,"Concept and Accounting of Depreciation":24,"Accounting for Special Transactions (incl. Bills of Exchange)":20,"Final Accounts of Sole Proprietors":41,"Partnership Accounts":73,"Financial Statements of Not-for-Profit Organisations":42,"Introduction to Company Accounts":89}},"FD2":{"n":14,"m":{"Business Laws – The Indian Contract Act, 1872 › Unit 5 Breach of Contract and its Remedies":68,"Business Laws – The Indian Contract Act, 1872 › Unit 3 Other Essential Elements of a Valid Contract":40,"Business Laws – The Companies Act, 2013":286,"Business Laws – The Indian Partnership Act, 1932 › Unit 1 Nature of Partnership":238,"Business Laws – The Sale of Goods Act, 1930 › Unit 4 Performance of the Contract of Sale":110,"Business Laws – The Indian Contract Act, 1872 › Unit 9 Contract of Agency":47,"Business Laws – The Indian Contract Act, 1872 › Unit 4 Performance of Contract":22,"Business Laws – The Indian Contract Act, 1872 › Unit 6 Contingent and Quasi Contracts":60,"Business Laws – The Indian Contract Act, 1872 › Unit 7 Contract of Indemnity and Guarantee":71,"Business Laws – The Sale of Goods Act, 1930 › Unit 1 Formation of the Contract of Sale":116,"Business Laws – The Indian Contract Act, 1872 › Unit 1 Nature of Contract and its Essentials":72,"Business Laws – The Indian Contract Act, 1872 › Unit 2 Consideration":25,"Business Laws – The Indian Contract Act, 1872 › Unit 8 Contract of Bailment and Pledge":59,"Business Laws – The Limited Liability Partnership Act, 2008":70,"Business Laws – The Sale of Goods Act, 1930 › Unit 2 Conditions and Warranties":43,"Business Laws – The Sale of Goods Act, 1930 › Unit 5 Rights of an Unpaid Seller":11,"Business Laws – The Indian Partnership Act, 1932 › Unit 3 Relations of Partners with Third Parties":8,"Business Laws – The Indian Partnership Act, 1932 › Unit 6 Registration of Firms":13,"Business Laws – The Indian Partnership Act, 1932 › Unit 4 Admission, Retirement and Expulsion":24,"Business Laws – The Indian Partnership Act, 1932 › Unit 5 Dissolution of Firm":7,"Business Laws – The Sale of Goods Act, 1930 › Unit 6 Remedies for Breach":3,"Business Laws – The Sale of Goods Act, 1930 › Unit 3 Transfer of Property":7}},"FD3":{"n":19,"m":{"Business Maths – Ratio and Proportion, Indices and Logarithms":127,"Business Maths – Equations and Matrices":88,"Business Maths – Linear Inequalities":13,"Business Maths – Time Value of Money":276,"Business Maths – Permutations and Combinations":67,"Business Maths – Sequence and Series":57,"Business Maths – Sets, Relations and Functions":93,"Logical Reasoning – Number Series, Coding-Decoding, Odd Man Out":96,"Logical Reasoning – Direction Tests":124,"Logical Reasoning – Seating Arrangements":78,"Logical Reasoning – Blood Relations":94,"Statistics – Statistical Representation of Data":104,"Statistics – Measures of Central Tendency and Dispersion":310,"Statistics – Probability":124,"Statistics – Theoretical Distributions":67,"Statistics – Correlation and Regression":49,"Business Maths – Basic Applications of Differential and Integral Calculus":25,"Statistics – Index Numbers and Time Series":83,"Logical Reasoning – Syllogism":25}},"FD4":{"n":17,"m":{"Business Economics – Introduction to Business Economics":100,"Business Economics – Theory of Demand and Supply":301,"Business Economics – Theory of Production and Cost":162,"Business Economics – Price Determination in Different Markets":162,"Business Economics – Determination of National Income":224,"Business Economics – Business Cycles":74,"Business Economics – Public Finance":191,"Business Economics – Money Market":216,"Business Economics – International Trade":161,"Business Economics – Indian Economy":109}},"IN1":{"n":11,"m":{"Presentation & Disclosures Based Accounting Standards":120,"Accounting Standards Based on Items Impacting Financial Statements":232,"Assets Based Accounting Standards":410,"Applicability of Accounting Standards":11,"Liabilities Based Accounting Standards":300,"Framework for Preparation and Presentation of Financial Statements":27}},"IN2":{"n":12,"m":{"Company Law – Declaration and Payment of Dividend":60,"Other Laws – The Foreign Exchange Management Act, 1999":116,"Company Law – Share Capital and Debentures":80,"Company Law – Registration of Charges":75,"Company Law – Audit and Auditors":65,"Company Law – Acceptance of Deposits by Companies":54,"Company Law – Accounts of Companies":68,"Other Laws – The General Clauses Act, 1897":115,"Company Law – Incorporation of Company and Matters Incidental Thereto":78,"Other Laws – Interpretation of Statutes":77,"LLP – The Limited Liability Partnership Act, 2008":114,"Company Law – Management & Administration":150,"Company Law – Companies Incorporated Outside India":35,"Company Law – Preliminary":84,"Company Law – Prospectus and Allotment of Securities":29}},"IN3":{"n":12,"m":{"Income Tax – Advance Tax, TDS & TCS":42,"Income Tax – Deductions from Gross Total Income":10,"Income Tax – Heads of Income: Capital Gains":62,"Income Tax – Heads of Income: Profits and Gains of Business or Profession":65,"Income Tax – Aggregation of Income, Set-Off & Carry Forward of Losses":20,"Income Tax – Filing of Return of Income & Self-Assessment":46,"GST – Registration":51,"GST – Tax Invoice; Credit and Debit Notes":45,"GST – E-Way Bill":55,"GST – Charge of GST":58,"GST – Accounts and Records":21,"GST – Place of Supply":116,"GST – Time of Supply":33,"GST – Returns":43,"Income Tax – Income Tax Liability: Computation & Optimisation":26,"GST – Payment of Tax":80,"Income Tax – Basic Concepts":46,"Income Tax – Heads of Income: Salaries":39,"Income Tax – Residence and Scope of Total Income":35,"GST – Input Tax Credit":21,"GST – Supply under GST":49,"GST – GST in India: An Introduction":81,"Income Tax – Heads of Income: House Property":54,"GST – TDS and TCS under GST":4,"Income Tax – Income of Other Persons Included in Assessee's Total Income":10,"GST – Exemptions from GST":46,"Income Tax – Heads of Income: Other Sources":9,"GST – Value of Supply":33}},"IN4":{"n":12,"m":{"Standard Costing":95,"Cost Accounting Systems":83,"Cost Sheet":53,"Employee Cost and Direct Expenses":108,"Joint Products and By Products":57,"Process & Operation Costing":134,"Overheads – Absorption Costing Method":89,"Activity Based Costing":110,"Introduction to Cost and Management Accounting":84,"Budgets and Budgetary Control":109,"Unit & Batch Costing":26,"Material Cost":83,"Service Costing":124,"Marginal Costing":33,"Job Costing":12}},"IN5":{"n":12,"m":{"Audit of Items of Financial Statements":171,"Special Features of Audit of Different Type of Entities":99,"Nature, Objective and Scope of Audit":93,"Ethics and Terms of Audit Engagements":91,"Audit Evidence":145,"Completion and Review":82,"Audit Report":106,"Audit of Banks":87,"Risk Assessment and Internal Control":137,"Audit Strategy, Audit Planning and Audit Programme":142,"Audit Documentation":47}},"IN6":{"n":12,"m":{"FM – Financial Analysis and Planning: Ratio Analysis":100,"FM – Financing Decisions: Capital Structure":40,"FM – Financing Decisions: Leverages":66,"FM – Investment Decisions":197,"FM – Dividend Decision":58,"FM – Types of Financing":104,"FM – Management of Working Capital":97,"SM – Strategic Analysis: Internal Environment":69,"SM – Strategy Implementation and Evaluation":84,"SM – Strategic Choices":71,"SM – Strategic Analysis: External Environment":60,"FM – Cost of Capital":83,"SM – Introduction to Strategic Management":100,"FM – Scope and Objectives of Financial Management":71}}};
/* Starter chapter catalogue. Compiled Oct 2026 from public sources (Physics Wallah, Careers360, CA Test Series).
   NOT an official ICAI document: names/order can differ from your study material. */
var SYL_NOTE='Starter chapter list compiled in Oct 2026 from public sources (Physics Wallah, Careers360, CA Test Series). It is not an official ICAI document. Check it against the ICAI syllabus and your study material.';
var SYL={
FD1:['Theoretical Framework','Accounting Process','Bank Reconciliation Statement','Inventories','Concept and Accounting of Depreciation','Accounting for Special Transactions (incl. Bills of Exchange)','Final Accounts of Sole Proprietors','Partnership Accounts','Financial Statements of Not-for-Profit Organisations','Accounts from Incomplete Records','Introduction to Company Accounts'],
FD2:['Business Laws – Indian Regulatory Framework','Business Laws – The Indian Contract Act, 1872','Business Laws – The Sale of Goods Act, 1930','Business Laws – The Indian Partnership Act, 1932','Business Laws – The Limited Liability Partnership Act, 2008','Business Laws – The Companies Act, 2013','Business Laws – The Negotiable Instruments Act, 1881'],
FD3:['Business Maths – Ratio and Proportion, Indices and Logarithms','Business Maths – Equations and Matrices','Business Maths – Linear Inequalities','Business Maths – Time Value of Money','Business Maths – Permutations and Combinations','Business Maths – Sequence and Series','Business Maths – Sets, Relations and Functions','Business Maths – Basic Applications of Differential and Integral Calculus','Logical Reasoning – Number Series, Coding-Decoding, Odd Man Out','Logical Reasoning – Direction Tests','Logical Reasoning – Seating Arrangements','Logical Reasoning – Blood Relations','Statistics – Statistical Representation of Data','Statistics – Measures of Central Tendency and Dispersion','Statistics – Probability','Statistics – Theoretical Distributions','Statistics – Correlation and Regression','Statistics – Index Numbers and Time Series'],
FD4:['Business Economics – Introduction to Business Economics','Business Economics – Theory of Demand and Supply','Business Economics – Theory of Production and Cost','Business Economics – Price Determination in Different Markets','Business Economics – Determination of National Income','Business Economics – Business Cycles','Business Economics – Public Finance','Business Economics – Money Market','Business Economics – International Trade','Business Economics – Indian Economy'],
IN1:['Introduction to Accounting Standards','Framework for Preparation and Presentation of Financial Statements','Applicability of Accounting Standards','Presentation & Disclosures Based Accounting Standards','Assets Based Accounting Standards','Liabilities Based Accounting Standards','Accounting Standards Based on Items Impacting Financial Statements','Revenue Based Accounting Standards','Accounting Standards for Consolidated Financial Statements','Financial Statements of Companies','Buyback of Securities','Amalgamation of Companies','Reconstruction of Companies','Branch Accounting (including Foreign Branches)'],
IN2:['Company Law – Preliminary','Company Law – Incorporation of Company and Matters Incidental Thereto','Company Law – Prospectus and Allotment of Securities','Company Law – Share Capital and Debentures','Company Law – Acceptance of Deposits by Companies','Company Law – Registration of Charges','Company Law – Management & Administration','Company Law – Declaration and Payment of Dividend','Company Law – Accounts of Companies','Company Law – Audit and Auditors','Company Law – Companies Incorporated Outside India','LLP – The Limited Liability Partnership Act, 2008','Other Laws – The General Clauses Act, 1897','Other Laws – Interpretation of Statutes','Other Laws – The Foreign Exchange Management Act, 1999'],
IN3:['Income Tax – Basic Concepts','Income Tax – Residence and Scope of Total Income','Income Tax – Heads of Income: Salaries','Income Tax – Heads of Income: House Property','Income Tax – Heads of Income: Profits and Gains of Business or Profession','Income Tax – Heads of Income: Capital Gains','Income Tax – Heads of Income: Other Sources','Income Tax – Income of Other Persons Included in Assessee\'s Total Income','Income Tax – Aggregation of Income, Set-Off & Carry Forward of Losses','Income Tax – Deductions from Gross Total Income','Income Tax – Advance Tax, TDS & TCS','Income Tax – Filing of Return of Income & Self-Assessment','Income Tax – Income Tax Liability: Computation & Optimisation','GST – GST in India: An Introduction','GST – Supply under GST','GST – Charge of GST','GST – Place of Supply','GST – Exemptions from GST','GST – Time of Supply','GST – Value of Supply','GST – Input Tax Credit','GST – Registration','GST – Tax Invoice; Credit and Debit Notes','GST – Accounts and Records','GST – E-Way Bill','GST – Payment of Tax','GST – TDS and TCS under GST','GST – Returns'],
IN4:['Introduction to Cost and Management Accounting','Material Cost','Employee Cost and Direct Expenses','Overheads – Absorption Costing Method','Activity Based Costing','Cost Sheet','Cost Accounting Systems','Unit & Batch Costing','Job Costing','Process & Operation Costing','Joint Products and By Products','Service Costing','Standard Costing','Marginal Costing','Budgets and Budgetary Control'],
IN5:['Nature, Objective and Scope of Audit','Audit Strategy, Audit Planning and Audit Programme','Risk Assessment and Internal Control','Audit Evidence','Audit of Items of Financial Statements','Audit Documentation','Completion and Review','Audit Report','Special Features of Audit of Different Type of Entities','Audit of Banks','Ethics and Terms of Audit Engagements'],
IN6:['FM – Scope and Objectives of Financial Management','FM – Types of Financing','FM – Financial Analysis and Planning: Ratio Analysis','FM – Cost of Capital','FM – Financing Decisions: Capital Structure','FM – Financing Decisions: Leverages','FM – Investment Decisions','FM – Dividend Decision','FM – Management of Working Capital','SM – Introduction to Strategic Management','SM – Strategic Analysis: External Environment','SM – Strategic Analysis: Internal Environment','SM – Strategic Choices','SM – Strategy Implementation and Evaluation'],
FN1:['Introduction to Indian Accounting Standards','Conceptual Framework for Financial Reporting under Ind AS','Ind AS on Presentation of General Purpose Financial Statements','Ind AS on Measurement based on Accounting Policies','Ind AS on Assets of the Financial Statements','Ind AS on Liabilities of the Financial Statements','Ind AS on Items impacting the Financial Statements','Ind AS on Disclosures in the Financial Statements','Ind AS 115 Revenue from Contracts with Customers','Other Indian Accounting Standards','Accounting and Reporting of Financial Instruments','Ind AS 103 Business Combinations','Consolidated and Separate Financial Statements of Group Entities','Ind AS 101 First-time Adoption of Ind AS','Analysis of Financial Statements','Professional and Ethical Duty of a Chartered Accountant','Accounting and Technology'],
FN2:['Financial Policy and Corporate Strategy','Risk Management','Advanced Capital Budgeting Decisions','Security Analysis','Security Valuation','Portfolio Management','Securitization','Mutual Funds','Derivatives Analysis and Valuation','Foreign Exchange Exposure and Risk Management','International Financial Management','Interest Rate Risk Management','Business Valuation','Mergers, Acquisitions and Corporate Restructuring','Startup Finance'],
FN3:['Quality Control','General Auditing Principles and Auditors Responsibilities','Audit Planning, Strategy and Execution','Materiality, Risk Assessment and Internal Control','Audit Evidence','Completion and Review','Reporting','Specialised Areas','Related Services','Review of Financial Information','Prospective Financial Information and Other Assurance Services','Digital Auditing & Assurance','Group Audits','Special Features of Audit of Banks & Non-Banking Financial Companies','Overview of Audit of Public Sector Undertakings','Internal Audit','Due Diligence, Investigation & Forensic Accounting','SDG & ESG Assurance','Professional Ethics & Liabilities of Auditors'],
FN4:['Basic Concepts','Incomes which do not form part of Total Income','Profits and Gains of Business or Profession','Capital Gains','Income from Other Sources','Income of Other Persons included in Assessee\'s Total Income','Aggregation of Income, Set Off or Carry Forward of Losses','Deductions from Gross Total Income','Assessment of Various Entities','Assessment of Trusts and Institutions, Political Parties and Other Special Entities','Tax Planning, Tax Avoidance and Tax Evasion','Taxation of Digital Transactions','Deduction, Collection and Recovery of Tax','Income Tax Authorities','Assessment Procedure','Appeals and Revision','Dispute Resolution','Miscellaneous Provisions','Provisions to Counteract Unethical Tax Practices','Tax Audit and Ethical Compliance','International Tax – Non-Resident Taxation','International Tax – Double Taxation Relief','International Tax – Advance Rulings','International Tax – Transfer Pricing','International Tax – Fundamentals of BEPS','International Tax – Application and Interpretation of Tax Treaties','International Tax – Overview of Model Tax Conventions','International Tax – Latest Developments in International Taxation'],
FN5:['GST – Supply under GST','GST – Charge of GST','GST – Place of Supply','GST – Exemptions from GST','GST – Time of Supply','GST – Value of Supply','GST – Input Tax Credit','GST – Registration','GST – Tax Invoice, Credit and Debit Notes','GST – Accounts and Records; E-way Bill','GST – Payment of Tax','GST – Electronic Commerce Transactions','GST – Returns','GST – Import and Export under GST','GST – Refunds','GST – Job Work','GST – Assessment and Audit','GST – Inspection, Search, Seizure and Arrest','GST – Demands and Recovery','GST – Liability to Pay in Certain Cases','GST – Offences and Penalties and Ethical Aspects','GST – Appeals and Revision','GST – Advance Ruling','GST – Miscellaneous Provisions','Customs – Levy of and Exemptions from Customs Duty','Customs – Types of Duty','Customs – Classification of Imported and Export Goods','Customs – Valuation under the Customs Act, 1962','Customs – Importation and Exportation of Goods','Customs – Warehousing','Customs – Refund','Customs – Foreign Trade Policy'],
FN6:['IBS – Financial Reporting and Analysis','IBS – Advanced Financial Management','IBS – Auditing, Assurance and Ethics','IBS – Direct Tax and International Tax','IBS – Indirect Tax (GST and Customs)','IBS – Corporate Laws, Governance and Strategy'],
CS_ET1:['Essentials of Good English','Business Correspondence','Common Business Terminologies','Electronic Business Communication'],
CS_ET2:['Constitution of India','Elements of General Laws (Contract & Torts)','Elements of Company Law','Legal Reasoning','Logical Reasoning','Verbal & Analytical Reasoning'],
CS_ET3:['Basics of Demand & Supply and Markets','National Income Accounting','Indian Union Budget and Fiscal Policy','Financial Markets and Banking','Indian Economy and Business Environment'],
CS_ET4:['Current Affairs – National & International','Current Affairs – Business & Financial','Ratios, Proportions and Variations','Percentage, Profit and Loss','Number System and Equations','Data Interpretation'],
CS_EX1:['Sources of Law and Precedents','Constitution of India','Interpretation of Statutes','General Clauses Act, 1897','Administrative Law','Law of Torts & Consumer Protection','Limitation Act, 1963','Civil Procedure Code (CPC)','Criminal Law (IPC/BNS & CrPC/BNSS)','Indian Evidence Act / BSA','Right to Information Act','Information Technology Act'],
CS_EX2:['Introduction to Company Law','Types of Companies','Incorporation and Incidental Matters','MOA and AOA','Prospectus and Allotment','Share Capital and Debentures','Members and Shareholders','Acceptance of Deposits','Charges Registration','Company Meetings (AGM/EGM)','Resolutions and Secretarial Standards','Dividend Declaration & Payment','Accounts of Companies & Internal Audit','CSR Provisions','Audit and Auditors'],
CS_EX3:['Choice of Business Organisation','LLP and Partnerships','Startups and MSME Registration','Approvals and Licenses','Factories Act','ESI Act','EPF Act','Gratuity Act','Industrial Relations & Disputes','Code on Wages','POSH Act'],
CS_EX4:['Overview of Ind AS','Accounting for Share Capital & Debentures','Financial Statements of Companies','Consolidated Financial Statements','Valuation of Shares & Goodwill','Financial Management Overview','Time Value of Money','Capital Budgeting (NPV, IRR)','Cost of Capital','Capital Structure & Leverages','Working Capital Management','Dividend Decisions'],
CS_EX5:['Basics of Capital Market','SCRA Act','SEBI Act and Regulations','SEBI (ICDR) Regulations – IPOs','SEBI (LODR) Regulations','SEBI (PIT) Insider Trading','SEBI (SAST) Takeovers','Mutual Funds & AIF','Depositories Act'],
CS_EX6:['FEMA Act, 1999','Foreign Direct Investment (FDI) & ODI','FCRA Act','PMLA Prevention of Money Laundering','Competition Act, 2002','RERA Act','Patents Act','Trade Marks Act','Copyright Act','Geographical Indications'],
CS_EX7:['Direct Tax – Basic Concepts & Residence','Direct Tax – Salaries & House Property','Direct Tax – PGBP','Direct Tax – Capital Gains & Other Sources','Direct Tax – Deductions, TDS & TCS','Direct Tax – Assessment of Companies','GST – Concepts & Supply','GST – Input Tax Credit (ITC)','GST – Registration, Invoice & E-Way Bill','GST – Returns & Payment','Customs Law Overview'],
CM_FD1:['Fundamentals of Commercial Laws','Industrial Laws Overview','Business Communication'],
CM_FD2:['Accounting Fundamentals','Accounting for Special Transactions','Preparation of Final Accounts','Fundamentals of Cost Accounting'],
CM_FD3:['Arithmetic (Ratios, Proportion, Interest)','Algebra (Set Theory, Indices, Equations)','Calculus Basics','Statistical Representation of Data','Measures of Central Tendency & Dispersion','Correlation & Regression','Probability'],
CM_FD4:['Basic Economic Concepts','Theory of Demand and Supply','Theory of Production and Cost','Forms of Market and Pricing','Money and Banking','Management Concepts and Functions'],
CM_IN1:['Commercial Laws & Contracts','Company Law & Administration','Industrial Laws','Business Ethics'],
CM_IN2:['Accounting for Special Transactions','Preparation of Financial Statements','Corporate Accounting Overview','Accounting Standards Overview'],
CM_IN3:['Direct Tax – Basic Concepts & Heads of Income','Direct Tax – Total Income & Tax Liability','Direct Tax – Assessment, TDS & TCS','Indirect Tax – Concept of GST & Levy','Indirect Tax – Time, Value & Place of Supply','Indirect Tax – Input Tax Credit (ITC)','Customs Law Basics'],
CM_IN4:['Introduction to Cost Accounting','Cost Ascertainment – Elements of Cost','Cost Accounting Standards','Cost Book Keeping','Methods of Costing (Job, Batch, Process, Service)','Cost Accounting Techniques (Marginal, Standard, Budgetary)'],
SC_M5:['Large Numbers & Place Value','Addition & Subtraction','Multiplication & Division','Factors and Multiples (HCF & LCM)','Fractions and Decimals','Measurement (Length, Weight, Capacity)','Perimeter, Area and Volume','Time and Temperature','Basic Geometry (Angles & Shapes)','Data Handling & Patterns'],
SC_E5:['Super Senses','A Snake Charmer\'s Story','From Tasting to Digesting','Mangoes Round the Year','Seeds and Seeds','Every Drop Counts','Experiments with Water','A Treat for Mosquitoes','Up You Go!','Walls Tell Stories','Sunita in Space','What if it Finishes...?','A Shelter so High!','When the Earth Shook!','Blow Hot, Blow Cold','Who will do this Work?'],
SC_EN5:['Ice-cream Man & Wonderful Waste!','Teamwork & Flying Together','My Shadow & Robinson Crusoe','Crying & My Elder Brother','Rip Van Winkle','Class Discussion & The Talkative Barber','Topsy-turvy Land & Gulliver\'s Travels','Nobody\'s Friend & The Little Bully','Sing a Song of People & Around the World','Malu Bhalu & Who Will be Ningthou?'],
SC_H5:['राख की रस्सी','फ़सलों के त्योहार','खिलौनेवाला','नन्हा फनकार','जहाँ चाह वहाँ राह','चिट्ठी का सफ़र','डाकिए की कहानी','वे दिन भी क्या दिन थे','एक माँ की बेबसी','एक दिन की बादशाहत','चावल की रोटियाँ','गुरु और चेला','स्वामी की दादी','बाघ आया उस रात','बिशन की दिलेरी','पानी रे पानी','छोटी-सी हमारी नदी','चुनौती हिमालय की'],

SC_M8:['Ch 1: Rational Numbers','Ch 2: Linear Equations in One Variable','Ch 3: Understanding Quadrilaterals','Ch 4: Data Handling','Ch 5: Square and Square Roots','Ch 6: Cube and Cube Roots','Ch 7: Comparing Quantities (Percentage, Profit-Loss, CI)','Ch 8: Algebraic Expressions and Identities','Ch 9: Mensuration (Area and Volume)','Ch 10: Exponents and Powers','Ch 11: Direct and Inverse Proportions','Ch 12: Factorisation','Ch 13: Introduction to Graphs'],
SC_S8:['Ch 1: Crop Production and Management','Ch 2: Microorganisms: Friend and Foe','Ch 3: Coal and Petroleum','Ch 4: Combustion and Flame','Ch 5: Conservation of Plants and Animals','Ch 6: Reproduction in Animals','Ch 7: Reaching the Age of Adolescence','Ch 8: Force and Pressure','Ch 9: Friction','Ch 10: Sound','Ch 11: Chemical Effects of Electric Current','Ch 12: Some Natural Phenomena','Ch 13: Light'],
SC_SST8:['History Ch 1: How, When and Where','History Ch 2: From Trade to Territory','History Ch 3: Ruling the Countryside','History Ch 4: Tribals, Dikus and the Vision of a Golden Age','History Ch 5: When People Rebel 1857 and After','History Ch 6: Civilising the Native, Educating the Nation','History Ch 7: Women, Caste and Reform','History Ch 8: The Making of the National Movement 1870s-1947','Geography Ch 1: Resources','Geography Ch 2: Land, Soil, Water, Natural Vegetation and Wildlife','Geography Ch 3: Agriculture','Geography Ch 4: Industries','Geography Ch 5: Human Resources','Civics Ch 1: The Indian Constitution','Civics Ch 2: Understanding Secularism','Civics Ch 3: Parliament and the Making of Laws','Civics Ch 4: Judiciary','Civics Ch 5: Understanding Marginalisation & Confronting It','Civics Ch 6: Public Facilities & Law and Social Justice'],
SC_EN8:['Honeydew Prose: The Best Christmas Present in the World','Honeydew Prose: The Tsunami','Honeydew Prose: Glimpses of the Past','Honeydew Prose: Bepin Choudhury\'s Lapse of Memory','Honeydew Prose: The Summit Within','Honeydew Prose: This is Jody\'s Fawn','Honeydew Prose: A Visit to Cambridge','Honeydew Prose: A Short Monsoon Diary','Honeydew Poetry: The Ant and the Cricket, Geography Lesson, Macavity','Honeydew Poetry: The Last Bargain, The School Boy, On the Grasshopper and Cricket','It So Happened: How the Camel got his hump, Children at work, The Selfish Giant','It So Happened: The Treasure within, Princess September, The Fight, Jalebis, Ancient Education System'],

SC_M9:[
  'Part 1 Ch 1: Orienting Yourself: The Use of Coordinates',
  'Part 1 Ch 2: Introduction to Linear Polynomials',
  'Part 1 Ch 3: The World of Numbers',
  'Part 1 Ch 4: Exploring Algebraic Identities',
  'Part 1 Ch 5: I\'m Up and Down, and Round and Round',
  'Part 1 Ch 6: Measuring Space: Perimeter and Area',
  'Part 1 Ch 7: The Mathematics of Maybe: Introduction to Probability',
  'Part 1 Ch 8: Predicting What Comes Next: Exploring Sequences and Progressions',
  'Part 2 Ch 9: Propositions and their Converses',
  'Part 2 Ch 10: How Quantities Combine: Understanding Data',
  'Part 2 Ch 11: The World of Algorithms',
  'Part 2 Ch 12: Quadrilaterals',
  'Part 2 Ch 13: Two Variables, One Line',
  'Part 2 Ch 14: Math of Space: Surface Area and Volume'
],
SC_S9:[
  'Ch 1: Exploration: Entering the World of Secondary Science',
  'Ch 2: Cell: The Building Block of Life',
  'Ch 3: Tissues in Action',
  'Ch 4: Describing Motion Around Us',
  'Ch 5: Exploring Mixtures and Their Separation',
  'Ch 6: How Forces Affect Motion',
  'Ch 7: Work, Energy and Simple Machines',
  'Ch 8: Journey Inside the Atom',
  'Ch 9: Atomic Foundations of Matter',
  'Ch 10: Sound Waves: Characteristics and Applications',
  'Ch 11: Reproduction: How Life Continues',
  'Ch 12: Patterns in Life: Diversity and Classification',
  'Ch 13: Earth as a System: Energy, Matter and Life'
],
SC_SST9:[
  'Part 1 Ch 1: Understanding Social Science',
  'Part 1 Ch 2: Shaping of the Earth\'s Surface',
  'Part 1 Ch 3: Atmosphere and Climate',
  'Part 1 Ch 4: Early Humans and Beginning of Civilisation',
  'Part 1 Ch 5: State and Society up to 1000 CE',
  'Part 1 Ch 6: Democracy',
  'Part 1 Ch 7: Elections',
  'Part 1 Ch 8: Building Blocks in Economics: The Problem of Choice',
  'Part 1 Ch 9: The Price Puzzle: What Drives the Market',
  'Part 2 Ch 1: Oceans and Life',
  'Part 2 Ch 2: Life on Earth',
  'Part 2 Ch 3: Resistance and Resilience (1000-1700 CE)',
  'Part 2 Ch 4: Governance and Public Policy',
  'Part 2 Ch 5: Managing Your Personal Finances',
  'Part 2 Ch 6: From Ideas to Startups'
],
SC_EN9:[
  'Kaveri Ch 1: How I Taught My Grandmother to Read',
  'Kaveri Ch 2: The Pot Maker',
  'Kaveri Ch 3: Winds of Change',
  'Kaveri Ch 4: Vitamin-M',
  'Kaveri Ch 5: The World of Limitless Possibilities',
  'Kaveri Ch 6: Twin Melodies',
  'Kaveri Ch 7: Carrier of Words',
  'Kaveri Ch 8: Follow That Dream',
  'Grammar: Tenses, Modals & Subject-Verb Concord',
  'Grammar: Reported Speech (Commands, Requests, Statements, Questions)',
  'Writing Skills: Descriptive Paragraph (Person, Place, Event)',
  'Writing Skills: Diary Entry, Story Writing & Reading Comprehension'
],
SC_H9:[
  'Hindi Ch 1: Do Bailon Ki Katha',
  'Hindi Ch 2: Kya Likhun?',
  'Hindi Ch 3: Samvadheen',
  'Hindi Ch 4: Meri Awaaz Hi Pehchaan Hai',
  'Hindi Ch 5: Aakhiri Chattan Tak',
  'Hindi Ch 6: Reedh Ki Haddi',
  'Hindi Ch 7: Main Aur Mera Desh',
  'Hindi Ch 8: Raidas Ke Pad',
  'Hindi Ch 9: Ram-Lakshman-Parshuram Samvad',
  'Hindi Ch 10: Bharati, Jai, Vijay Kare!',
  'Hindi Ch 11: Jhansi Ki Rani',
  'Hindi Ch 12: Ghar Ki Yaad',
  'Hindi Vyakaran: Upsarg evam Pratyay',
  'Hindi Vyakaran: Samas (Tatpurush, Dvigu, Dwandva, Bahuvrihi)',
  'Hindi Vyakaran: Vakya Bhed',
  'Hindi Vyakaran: Alankar',
  'Hindi Lekhan: Anuched Lekhan, Formal & Informal Patra, Samvad Lekhan'
],
SC_IT9:[
  'Employability Skills Unit 1: Communication Skills - I',
  'Employability Skills Unit 2: Self-Management Skills - I',
  'Employability Skills Unit 3: Information and Communication Technology (ICT) Skills - I',
  'Employability Skills Unit 4: Entrepreneurial Skills - I',
  'Employability Skills Unit 5: Green Skills - I',
  'Subject Skills Unit 1: Introduction to IT-ITeS Industry & Applications',
  'Subject Skills Unit 2: Data Entry and Keyboarding Skills (Rapid Typing)',
  'Subject Skills Unit 3: Digital Documentation (LibreOffice Writer / MS Word)',
  'Subject Skills Unit 4: Electronic Spreadsheet (Calc / Excel - Formulas & Charts)',
  'Subject Skills Unit 5: Digital Presentation (Impress / PowerPoint - Slide Masters & Animations)'
],

SC_M10:[
  'Ch 1: Real Numbers (Fundamental Theorem of Arithmetic, Irrationality)',
  'Ch 2: Polynomials (Zeroes & Graph Relationship)',
  'Ch 3: Pair of Linear Equations in Two Variables (Algebraic & Graphical)',
  'Ch 4: Quadratic Equations (Factorisation & Quadratic Formula)',
  'Ch 5: Arithmetic Progressions (nth Term & Sum of AP)',
  'Ch 6: Triangles (Basic Proportionality Theorem & Similarity Criteria)',
  'Ch 7: Coordinate Geometry (Distance & Section Formula)',
  'Ch 8: Introduction to Trigonometry (Trig Ratios & Standard Angle Values)',
  'Ch 9: Some Applications of Trigonometry (Heights and Distances)',
  'Ch 10: Circles (Tangents from an External Point & Theorems)',
  'Ch 11: Areas Related to Circles (Sectors & Segments)',
  'Ch 12: Surface Areas and Volumes (Combination of Solids)',
  'Ch 13: Statistics (Mean, Median and Mode of Grouped Data)',
  'Ch 14: Probability (Theoretical Probability of Events)'
],
SC_S10:[
  'Chemistry Ch 1: Chemical Reactions and Equations',
  'Chemistry Ch 2: Acids, Bases and Salts',
  'Chemistry Ch 3: Metals and Non-metals',
  'Chemistry Ch 4: Carbon and its Compounds (Covalent Bonding & Functional Groups)',
  'Biology Ch 5: Life Processes (Nutrition, Respiration, Transport, Excretion)',
  'Biology Ch 6: Control and Coordination (Nervous System, Tropism, Hormones)',
  'Biology Ch 7: How do Organisms Reproduce? (Asexual & Sexual Reproduction)',
  'Biology Ch 8: Heredity (Mendelian Genetics & Sex Determination)',
  'Physics Ch 9: Light – Reflection and Refraction (Mirrors, Lenses & Lens Formula)',
  'Physics Ch 10: The Human Eye and the Colourful World (Atmospheric Refraction & Dispersion)',
  'Physics Ch 11: Electricity (Ohm\'s Law, Resistance in Series/Parallel, Joule\'s Heating)',
  'Physics Ch 12: Magnetic Effects of Electric Current (Field Lines, Solenoid, Motor/Induction)',
  'Biology Ch 13: Our Environment (Trophic Levels, 10% Law, Ozone & Waste Management)'
],
SC_SST10:[
  'History Ch 1: The Rise of Nationalism in Europe',
  'History Ch 2: Nationalism in India',
  'History Ch 3: The Making of a Global World',
  'History Ch 4: The Age of Industrialisation',
  'History Ch 5: Print Culture and the Modern World',
  'Geography Ch 1: Resources and Development',
  'Geography Ch 2: Forest and Wildlife Resources',
  'Geography Ch 3: Water Resources',
  'Geography Ch 4: Agriculture',
  'Geography Ch 5: Minerals and Energy Resources',
  'Geography Ch 6: Manufacturing Industries',
  'Geography Ch 7: Lifelines of National Economy',
  'Civics Ch 1: Power Sharing',
  'Civics Ch 2: Federalism',
  'Civics Ch 3: Gender, Religion and Caste',
  'Civics Ch 4: Political Parties',
  'Civics Ch 5: Outcomes of Democracy',
  'Economics Ch 1: Development',
  'Economics Ch 2: Sectors of the Indian Economy',
  'Economics Ch 3: Money and Credit',
  'Economics Ch 4: Globalisation and the Indian Economy',
  'Economics Ch 5: Consumer Rights'
],
SC_EN10:[
  'First Flight Prose 1: A Letter to God (GL Fuentes)',
  'First Flight Prose 2: Nelson Mandela: Long Walk to Freedom',
  'First Flight Prose 3: Two Stories about Flying (His First Flight, Black Aeroplane)',
  'First Flight Prose 4: From the Diary of Anne Frank',
  'First Flight Prose 5: Glimpses of India (A Baker from Goa, Coorg, Tea from Assam)',
  'First Flight Prose 6: Mijbil the Otter (Gavin Maxwell)',
  'First Flight Prose 7: Madam Rides the Bus (Vallikkannan)',
  'First Flight Prose 8: The Sermon at Benares',
  'First Flight Prose 9: The Proposal (Anton Chekhov)',
  'First Flight Poetry: Dust of Snow & Fire and Ice (Robert Frost)',
  'First Flight Poetry: A Tiger in the Zoo & How to Tell Wild Animals',
  'First Flight Poetry: The Ball Poem & Amanda!',
  'First Flight Poetry: The Trees, Fog & Tale of Custard the Dragon',
  'First Flight Poetry: For Anne Gregory (WB Yeats)',
  'Footprints Ch 1: A Triumph of Surgery (James Herriot)',
  'Footprints Ch 2: The Thief\'s Story (Ruskin Bond)',
  'Footprints Ch 3: The Midnight Visitor (Robert Arthur)',
  'Footprints Ch 4: A Question of Trust (Victor Canning)',
  'Footprints Ch 5: Footprints without Feet (HG Wells)',
  'Footprints Ch 6: The Making of a Scientist (Robert W Peterson)',
  'Footprints Ch 7: The Necklace (Guy de Maupassant)',
  'Footprints Ch 8: Bholi (KA Abbas)',
  'Footprints Ch 9: The Book That Saved the Earth (Claire Boiko)',
  'Grammar: Tenses, Modals & Subject-Verb Concord',
  'Grammar: Reported Speech (Commands, Requests, Statements, Questions)',
  'Writing Skills: Formal Letters (Editor, Complaint, Inquiry, Order)',
  'Writing Skills: Analytical Paragraph Writing based on Map/Chart/Graph'
],
SC_H10:[
  'Kshitij Gadya 1: Netaji Ka Chashma (Swayam Prakash)',
  'Kshitij Gadya 2: Balgobin Bhagat (Ramvriksh Benipuri)',
  'Kshitij Gadya 3: Lakhnavi Andaaz (Yashpal)',
  'Kshitij Gadya 4: Ek Kahani Yeh Bhi (Mannu Bhandari)',
  'Kshitij Gadya 5: Naubat Khane Mein Ibadat (Yatindra Mishra)',
  'Kshitij Gadya 6: Sanskriti (Bhadant Anand Kausalyayan)',
  'Kshitij Kavya 1: Surdas Ke Pad',
  'Kshitij Kavya 2: Ram-Lakshman-Parshuram Samvad (Tulsidas)',
  'Kshitij Kavya 3: Utsah & At Nahin Rahi Hai (Suryakant Tripathi Nirala)',
  'Kshitij Kavya 4: Yeh Danturit Muskaan & Fasal (Nagarjun)',
  'Kshitij Kavya 5: Sangatkaar (Manglesh Dabral)',
  'Kritika Ch 1: Mata Ka Aanchal (Shivpujan Sahay)',
  'Kritika Ch 2: Sana Sana Hath Jodi (Madhu Kankariya)',
  'Kritika Ch 3: Main Kyon Likhta Hoon? (Agyeya)',
  'Hindi Vyakaran: Rachna ke aadhar par Vakya bhed (Saral, Sanyukt, Mishr)',
  'Hindi Vyakaran: Vachya (Kartrivachya, Karmavachya, Bhavavachya)',
  'Hindi Vyakaran: Pad Parichay (Sangya, Sarvanam, Visheshan, Kriya, Avyay)',
  'Hindi Vyakaran: Alankar (Shabd alankar evam Arth alankar)',
  'Hindi Lekhan: Anuched Lekhan, Formal Patra, Vigyapan Lekhan, Sandesh Lekhan, E-mail Lekhan'
],
SC_IT10:[
  'Employability Skills Unit 1: Communication Skills - II',
  'Employability Skills Unit 2: Self-Management Skills - II',
  'Employability Skills Unit 3: Information and Communication Technology (ICT) Skills - II',
  'Employability Skills Unit 4: Entrepreneurial Skills - II',
  'Employability Skills Unit 5: Green Skills - II',
  'Subject Skills Unit 1: Digital Documentation Advanced (Styles, Images, TOC, Mail Merge)',
  'Subject Skills Unit 2: Electronic Spreadsheet Advanced (Consolidate, Subtotals, What-If, Macros)',
  'Subject Skills Unit 3: Database Management System (RDBMS, Tables, Relationships, Forms, Queries, Reports)',
  'Subject Skills Unit 4: Web Applications and Security (Networking, Accessibility, Workplace Safety, Cyber Security)'
],

SC_AC11:['Introduction to Accounting','Basic Accounting Terms','Theory Base of Accounting & AS','Accounting Equation','Rules of Debit and Credit','Source Documents and Vouchers','Journal Entries','Ledger Posting','Cash Book','Special Purpose Books','Bank Reconciliation Statement (BRS)','Trial Balance','Depreciation, Provisions & Reserves','Rectification of Errors','Financial Statements of Sole Proprietorship'],
SC_AC12:['Partnership Fundamentals','Goodwill: Nature and Valuation','Change in Profit Sharing Ratio','Admission of a Partner','Retirement and Death of a Partner','Dissolution of a Partnership Firm','Accounting for Share Capital','Issue and Redemption of Debentures','Financial Statements of a Company','Financial Statement Analysis & Ratios','Cash Flow Statement (AS-3)'],
SC_BS12:['Nature and Significance of Management','Principles of Management','Business Environment','Planning','Organising','Staffing','Directing','Controlling','Financial Management','Financial Markets','Marketing Management','Consumer Protection'],
SC_EC12:['Macroeconomics – National Income & Aggregates','Macroeconomics – Money and Banking','Macroeconomics – Determination of Income & Employment','Macroeconomics – Government Budget','Macroeconomics – Balance of Payments & Forex','IED – Development Experience (1947-90)','IED – Economic Reforms Since 1991 (LPG)','IED – Human Capital Formation','IED – Rural Development','IED – Employment & Growth','IED – Sustainable Development','IED – Comparative Development (India-China-Pak)'],
SC_EN12:['Reading Comprehension','Creative Writing Skills (Notice, Letter, Article, Report)','Flamingo – Prose Chapters','Flamingo – Poetry','Vistas – Supplementary Reader'],
SC_PH11:['Units and Measurements','Motion in a Straight Line','Motion in a Plane','Laws of Motion','Work, Energy and Power','System of Particles and Rotational Motion','Gravitation','Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter','Thermodynamics','Kinetic Theory','Oscillations','Waves'],
SC_CH11:['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements and Periodicity in Properties', 'Chemical Bonding and Molecular Structure', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Organic Chemistry – Some Basic Principles and Techniques', 'Hydrocarbons'],
SC_MA11:['Sets', 'Relations and Functions', 'Trigonometric Functions', 'Complex Numbers and Quadratic Equations', 'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series', 'Straight Lines', 'Conic Sections', 'Introduction to Three Dimensional Geometry', 'Limits and Derivatives', 'Statistics', 'Probability'],
SC_BI11:['The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom', 'Morphology of Flowering Plants', 'Anatomy of Flowering Plants', 'Structural Organisation in Animals', 'Cell: The Unit of Life', 'Biomolecules', 'Cell Cycle and Cell Division', 'Photosynthesis in Higher Plants', 'Respiration in Plants', 'Plant Growth and Development', 'Breathing and Exchange of Gases', 'Body Fluids and Circulation', 'Excretory Products and their Elimination', 'Locomotion and Movement', 'Neural Control and Coordination', 'Chemical Coordination and Integration'],
SC_PH12:['Electric Charges and Fields','Electrostatic Potential and Capacitance','Current Electricity','Moving Charges and Magnetism','Magnetism and Matter','Electromagnetic Induction','Alternating Current','Electromagnetic Waves','Ray Optics and Optical Instruments','Wave Optics','Dual Nature of Radiation and Matter','Atoms','Nuclei','Semiconductor Electronics: Materials, Devices and Simple Circuits'],
SC_CH12:['Solutions', 'Electrochemistry', 'Chemical Kinetics', 'The d- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules'],
SC_MA12:['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability', 'Applications of Derivatives', 'Integrals', 'Applications of Integrals', 'Differential Equations', 'Vector Algebra', 'Three Dimensional Geometry', 'Linear Programming', 'Probability'],
SC_BI12:['Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health','Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease','Microbes in Human Welfare','Biotechnology – Principles and Processes','Biotechnology and its Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation'],
SC_HS11:['Writing and City Life','An Empire Across Three Continents','Nomadic Empires','The Three Orders','Changing Cultural Traditions','Displacing Indigenous Peoples','Paths to Modernisation'],
SC_PS11:['Constitution: Why and How?','Rights in the Indian Constitution','Election and Representation','Executive','Legislature','Judiciary','Federalism','Local Governments','Constitution as a Living Document','The Philosophy of the Constitution','Political Theory: An Introduction','Freedom','Equality','Social Justice','Rights','Citizenship','Nationalism','Secularism'],
SC_GE11:['Geography as a Discipline','The Origin and Evolution of the Earth','Interior of the Earth','Distribution of Oceans and Continents','Geomorphic Processes','Landforms and their Evolution','Composition and Structure of Atmosphere','Solar Radiation, Heat Balance and Temperature','Atmospheric Circulation and Weather Systems','Water in the Atmosphere','World Climate and Climate Change','Water (Oceans)','Movements of Ocean Water','Biodiversity and Conservation','India – Location','Structure and Physiography','Drainage System','Climate','Natural Vegetation','Natural Hazards and Disasters'],
SC_SO11:['Sociology, Society and its Relationship with other Social Sciences','Terms, Concepts and their Use in Sociology','Understanding Social Institutions','Culture and Socialisation','Social Change and Social Order in Rural and Urban Society','Introducing Western Sociologists','Indian Sociologists'],
SC_PY11:['Understanding Psychology','Methods of Enquiry in Psychology','Human Development','Sensory, Attentional and Perceptual Processes','Learning','Human Memory','Thinking','Motivation and Emotion'],
SC_HS12:['Bricks, Beads and Bones: The Harappan Civilisation','Kings, Farmers and Towns: Early States and Economies','Kinship, Caste and Class: Early Societies','Thinkers, Beliefs and Buildings: Cultural Developments','Through the Eyes of Travellers: Perceptions of Society','Bhakti-Sufi Traditions: Changes in Religious Beliefs','An Imperial Capital: Vijayanagara','Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire','Colonialism and the Countryside: Exploring Official Archives','Rebels and the Raj: 1857 Revolt and its Representations','Mahatma Gandhi and the National Movement','Framing the Constitution: The Beginning of a New Era'],
SC_PS12:['The End of Bipolarity','Contemporary Centres of Power','Contemporary South Asia','International Organisations','Security in the Contemporary World','Environment and Natural Resources','Globalisation','Challenges of Nation-Building','Era of One-Party Dominance','Politics of Planned Development','India’s External Relations','Challenges to and Restoration of the Congress System','The Crisis of Democratic Order','Regional Aspirations','Recent Developments in Indian Politics'],
SC_GE12:['Human Geography','The World Population: Distribution, Density and Growth','Human Development','Primary Activities','Secondary Activities','Tertiary and Quaternary Activities','Transport, Communication and Trade','International Trade','Population: Distribution, Density, Growth and Composition','Human Settlements','Land Resources and Agriculture','Water Resources','Mineral and Energy Resources','Planning and Sustainable Development in Indian Context','Transport and Communication','International Trade (India)','Geographical Perspective on Selected Issues and Problems'],
SC_SO12:['Introducing Indian Society','The Demographic Structure of Indian Society','Social Institutions: Continuity and Change','Patterns of Social Inequality and Exclusion','The Challenges of Cultural Diversity','Structural Change','Cultural Change','Change and Development in Rural Society','Change and Development in Industrial Society','Social Movements'],
SC_PY12:['Variations in Psychological Attributes','Self and Personality','Meeting Life Challenges','Psychological Disorders','Therapeutic Approaches','Attitude and Social Cognition','Social Influence and Group Processes'],
SC_HI11:['आरोह – कबीर: संतो देखत जग बौराना','आरोह – मीरा: पग घुँघरू बाँध मीरा नाची','आरोह – रामनरेश त्रिपाठी: पथिक','आरोह – सुमित्रानंदन पंत: वे आँखें','आरोह – कृष्णनाथ: स्पीति में बारिश','आरोह – सैयद हैदर रज़ा: आत्मा का ताप','वितान भाग 1 – पूरक पाठ','अभिव्यक्ति और माध्यम – अपठित बोध','अभिव्यक्ति और माध्यम – रचनात्मक लेखन','अभिव्यक्ति और माध्यम – जनसंचार माध्यम'],
SC_HI12:['आरोह भाग 2 – गजानन माधव मुक्तिबोध: सहर्ष स्वीकारा है','आरोह भाग 2 – फ़िराक़ गोरखपुरी: गज़ल','आरोह भाग 2 – विष्णु प्रभाकर: चार्ली चैप्लिन यानी हम सब','आरोह भाग 2 – रज़िया सज्जाद ज़हीर: नमक','वितान भाग 2 – डायरी के पन्ने (ऐन फ्रैंक)','अभिव्यक्ति और माध्यम – अपठित बोध','अभिव्यक्ति और माध्यम – रचनात्मक लेखन','अभिव्यक्ति और माध्यम – जनसंचार माध्यम'],
CU_AC:['Accounting for Not-for-Profit & Partnership','Accounting for Companies (Shares & Debentures)','Analysis of Financial Statements','Computerized Accounting'],
CU_BS:['Principles and Functions of Management','Business Finance and Marketing','Consumer Protection and Entrepreneurship'],
CU_EC:['Introductory Microeconomics','Consumer Behaviour and Demand','Introductory Macroeconomics','National Income and Aggregates','Indian Economic Development'],
CU_GT:['General Knowledge & Current Affairs','General Mental Ability','Numerical Ability & Quantitative Reasoning','Logical & Analytical Reasoning'],

BC_FA:['Accounting Concepts and Conventions','Journal, Ledger and Trial Balance','Depreciation and Reserves','Final Accounts of Sole Proprietors','Consignment and Joint Venture Accounts','Hire Purchase and Instalment Purchase','Partnership Accounts – Admission, Retirement and Dissolution','Branch and Departmental Accounts'],
BC_BL:['Indian Contract Act, 1872 – Nature and Offer-Acceptance','Consideration and Capacity to Contract','Free Consent, Legality and Void Agreements','Contingent and Quasi Contracts','Performance and Breach of Contract','Special Contracts – Indemnity and Guarantee','Bailment and Pledge','Contract of Agency','Sale of Goods Act, 1930','Negotiable Instruments Act, 1881','Consumer Protection Act, 2019'],
BC_BM:['Matrices and Determinants','Calculus and Marginal Concepts','Simple and Compound Interest and Annuities','Collection and Presentation of Data','Measures of Central Tendency (Mean, Median, Mode)','Measures of Dispersion (Standard Deviation, Variance)','Correlation Analysis (Karl Pearson and Spearman)','Regression Analysis','Index Numbers and Time Series Analysis'],
BC_EC:['Nature and Scope of Business Economics','Demand Analysis and Elasticity of Demand','Consumer Behaviour – Cardinal and Ordinal Utility','Production Function and Laws of Returns','Cost Concepts and Short-run/Long-run Curves','Market Structures – Perfect Competition and Monopoly','Monopolistic Competition and Oligopoly','National Income Accounting and Inflation','Business Cycles and Fiscal Policy'],
BC_CA:['Issue, Forfeiture and Reissue of Shares','Redemption of Preference Shares and Debentures','Final Accounts of Joint Stock Companies','Valuation of Shares and Goodwill','Amalgamation, Absorption and External Reconstruction','Internal Reconstruction and Capital Reduction','Cash Flow Statement (AS 3 / Ind AS 7)','Auditing Concepts, Types and Audit Program','Internal Check, Internal Control and Vouching','Company Auditor – Appointment, Rights and Duties'],
BC_TX:['Basic Concepts and Residential Status','Heads of Income – Salaries','Heads of Income – House Property','Heads of Income – Profits and Gains of Business/Profession','Heads of Income – Capital Gains','Heads of Income – Other Sources','Clubbing of Income and Set-off/Carry Forward of Losses','Deductions under Chapter VI-A (80C to 80U)','Assessment of Individuals and Computation of Tax','Introduction to GST and Levy & Collection','Input Tax Credit (ITC) and GST Returns'],

BB_POM:['Management Concept, Evolution and Henri Fayol Principles','Planning and Decision Making','Organizing and Organizational Structures','Staffing and Motivation Theories (Maslow, Herzberg)','Leadership Styles and Grid Theories','Controlling and Quality Control Techniques','Individual Behaviour, Personality and Perception','Group Dynamics, Teams and Conflict Resolution','Organizational Culture, Change Management and Stress Management'],
BB_MK:['Marketing Concepts, Needs, Wants and Demands','Marketing Mix – 4Ps and 7Ps','Market Segmentation, Targeting and Positioning (STP)','Consumer Decision-Making Process','Product Life Cycle (PLC) and New Product Development','Branding, Packaging and Labelling Strategies','Pricing Strategies and Methods','Distribution Channels and Logistics','Integrated Marketing Communications (IMC) and Digital Marketing'],
BB_FM:['Objectives and Scope of Financial Management','Time Value of Money (PV, FV, Annuity)','Capital Budgeting Techniques (Payback, NPV, IRR, PI)','Cost of Capital (Ke, Kd, Kp, WACC)','Operating, Financial and Combined Leverages','Capital Structure Theories (NI, NOI, MM Approach)','Working Capital Management and Cash Budgeting','Receivables and Inventory Management','Dividend Decisions and Theories (Walter, Gordon, MM)'],
BB_HR:['Nature, Scope and Evolution of HRM','Human Resource Planning and Job Analysis','Recruitment and Selection Techniques','Training and Development Methods','Performance Appraisal Systems and 360-degree Feedback','Compensation Management and Incentives','Employee Relations and Grievance Handling','Industrial Disputes and Trade Unions','Workplace Diversity and Strategic HRM'],
BB_BS:['Strategic Management Process and Environmental Scanning','SWOT and PESTLE Analysis','Porter’s Five Forces and Generic Strategies','Corporate Level Strategies (Growth, Diversification, Retrenchment)','Strategy Implementation and Balanced Scorecard','Entrepreneurship – Idea Generation and Feasibility Study','Business Plan Preparation and Pitching','Startup Funding – Bootstrapping, Angels and Venture Capital','Intellectual Property and Legal Compliance for Startups'],

BCA_PRG:['Data Types, Variables and Operators','Control Structures – If-Else and Loops','Functions and Recursion','Arrays and Strings Handling','Pointers and Dynamic Memory Allocation','Structures and Unions','File Handling in C','Object-Oriented Programming (Classes, Objects, Inheritance)','Polymorphism and Encapsulation in C++','Python Basics – Lists, Tuples, Dictionaries','Python Functions and Modules'],
BCA_DS:['Algorithm Complexity – Time and Space (Big O)','Arrays and Sparse Matrices','Linked Lists – Singly, Doubly and Circular','Stacks – Implementation and Applications (Infix to Postfix)','Queues – Linear, Circular and Priority Queues','Trees – Binary Trees, BST Traversal (Inorder, Preorder, Postorder)','AVL Trees and B-Trees Basics','Graphs – Representation, BFS and DFS','Sorting Algorithms (Bubble, Quick, Merge, Heap)','Searching Techniques – Linear and Binary Search'],
BCA_DB:['Database System Architecture and 3-Schema Architecture','Entity-Relationship (ER) Modeling','Relational Model and Relational Algebra','SQL – DDL, DML and DCL Commands','Complex SQL Queries, Subqueries and Joins','Normalization – 1NF, 2NF, 3NF and BCNF','Transaction Processing and ACID Properties','Concurrency Control Techniques and Locking','Crash Recovery and Database Security'],
BCA_WD:['HTML5 Semantic Elements and Forms','CSS3 Styling, Flexbox and Grid Layouts','Responsive Design and Media Queries','JavaScript Basics – DOM Manipulation and Events','ES6 Features (Arrow Functions, Promises, Async/Await)','Fetch API and JSON Integration','Bootstrap or Tailwind CSS Basics','Introduction to Backend & RESTful APIs (Node.js/Express)','Version Control with Git and GitHub'],
BCA_OS:['OS Services, System Calls and Structure','Process Management – PCB, Process States and IPC','CPU Scheduling Algorithms (FCFS, SJF, Round Robin)','Process Synchronization, Semaphores and Deadlocks','Deadlock Prevention, Avoidance (Banker\'s Algorithm) and Detection','Memory Management – Paging and Segmentation','Virtual Memory – Demand Paging and Page Replacement','OSI 7-Layer and TCP/IP Reference Models','IP Addressing, Subnetting, Routing and Protocols (TCP, UDP, HTTP, DNS)'],

MBA_SM:['Vision, Mission and Strategic Intent','Industry and Competitive Analysis (Porter’s Five Forces)','Internal Capabilities and Resource-Based View (VRIO)','Corporate Strategy – Mergers, Acquisitions and Strategic Alliances','Business-Level Strategies and Cost Leadership vs Differentiation','Strategy Execution, Alignment and Change Leadership','Corporate Governance, Board Roles and Ethics','Transformational vs Transactional Leadership'],
MBA_MF:['Financial Statement Analysis and Ratio Analysis','Discounted Cash Flow (DCF) Valuation Models','Capital Structure Optimization and Cost of Capital','Valuation of Mergers and Acquisitions','Risk and Return – CAPM and Portfolio Theory','Capital Investment Decisions under Uncertainty','Working Capital Strategy and Treasury Management','Financial Derivatives and Hedging Basics'],
MBA_MK:['Strategic Marketing Planning and Audit','Customer Lifetime Value (CLV) and CRM','Consumer Psychology and Decision Journeys','Brand Architecture, Equity and Re-positioning','Omnichannel Retail and D2C Strategies','Pricing Architecture and Revenue Management','B2B Marketing Strategies','Digital Marketing Analytics, Funnels and Performance Marketing'],
MBA_OP:['Operations Strategy and Process Design','Total Quality Management (TQM) and Six Sigma','Lean Management, Kaizen and JIT','Supply Chain Network Design and Bullwhip Effect','Demand Forecasting and Aggregate Planning','Inventory Management Models (EOQ, Safety Stock)','Procurement, Sourcing and Vendor Management','Logistics and Reverse Supply Chain'],
MBA_HR:['Strategic Talent Acquisition and Employer Branding','Competency Mapping and Assessment Centers','High-Performance Work Systems','Succession Planning and Leadership Pipelines','Organizational Development Interventions','Employee Engagement and Culture Audits','HR Analytics and Workforce Metrics','Global HR and Cross-Cultural Management'],
MBA_BA:['Data-Driven Decision Making Frameworks','Descriptive, Predictive and Prescriptive Analytics','Data Visualization and Storytelling with Dashboards','Hypothesis Testing and Regression for Business','Customer Segmentation using Clustering','Predictive Modeling for Churn and Sales','A/B Testing and Experimentation','AI and Machine Learning Use Cases in Business'],

MC_AF:['Applicability of Ind AS and Differences with AS','Ind AS 1, 16, 115 and 116 Overview','Advanced Capital Budgeting under Risk and Inflation','Corporate Restructuring and Valuation Methods','International Financial Management and Forex Exposure','Corporate Dividend Policy and Share Repurchases'],
MC_MA:['Marginal Costing and Cost-Volume-Profit (CVP) Analysis','Differential Cost Analysis and Managerial Decisions','Standard Costing and Variance Analysis','Budgetary Control and Zero-Based Budgeting (ZBB)','Activity Based Costing (ABC) and Target Costing','Transfer Pricing and Responsibility Centers'],
MC_TX:['Corporate Tax Planning vs Tax Evasion/Avoidance','Minimum Alternate Tax (MAT) under Section 115JB','Tax Planning for Capital Structure and Mergers','Taxation of Companies and Special Provisions','Transfer Pricing Regulations and Documentation','Appeals, Revision and Settlement Commission'],
MC_RM:['Research Design and Problem Formulation','Sampling Techniques and Sample Size Determination','Measurement Scales and Questionnaire Design','Data Collection Methods – Primary and Secondary','Hypothesis Testing – Parametric Tests (t-test, z-test, ANOVA)','Non-Parametric Tests (Chi-Square, Mann-Whitney)','Report Writing, Plagiarism and Ethical Issues in Research'],

BCH_FA:['Conceptual Framework & Ind AS Overview','Accounting Process & BRS','Inventory Valuation (Ind AS 2)','Depreciation Accounting','Financial Statements of Companies','Partnership Accounts – Dissolution & Insolvency','Branch & Departmental Accounts','Accounting for Leases'],
BCH_BL:['Indian Contract Act, 1872 – Essentials & Remedies','Special Contracts – Bailment, Pledge, Indemnity','Sale of Goods Act, 1930','Limited Liability Partnership Act, 2008','Information Technology Act, 2000','Companies Act, 2013 – Key Provisions','Competition Act, 2002'],
BCH_FM:['Financial Management Scope & Capital Market Interface','Time Value of Money & Risk-Return Tradeoff','Capital Budgeting – DCF & Advanced Techniques','Cost of Capital (WACC) & Marginal Cost','Capital Structure Theories & EBIT-EPS Analysis','Leverage Analysis (Operating, Financial, Combined)','Dividend Policy Models (Walter, Gordon, MM)','Working Capital Optimization & Cash Management'],
BCH_CA:['Cost Sheet & Material/Labor Cost Control','Overheads Allocation & Activity Based Costing','Marginal Costing & CVP Decision Models','Standard Costing & Variance Analysis','Issue & Redemption of Preference Shares/Debentures','Valuation of Shares & Goodwill','Amalgamation & Reconstruction (Ind AS 14)','Cash Flow Statement Analysis'],
BCH_TX:['Basic Tax Concepts & Residential Status Assessment','Salary Income & Exemptions','Income from House Property','Profits & Gains of Business or Profession (PGBP)','Capital Gains & Deductions under Sec 54','Income from Other Sources','Clubbing, Set-off & Carry Forward of Losses','Deductions under Chapter VI-A (80C to 80U)','GST Fundamentals, Input Tax Credit & Returns'],
BCH_AUD:['Auditing Concepts, Standards & Code of Ethics','Internal Control, Internal Check & Audit Risk','Audit Evidence, Sampling & Analytical Procedures','Audit of Joint Stock Companies & CARO 2020','Audit Report & Auditor Opinions','Corporate Governance Framework & Clause 49 / SEBI LODR','CSR Audit & ESG Reporting'],

BT_EM:['Linear Algebra – Matrices & Eigenvalues','Calculus – Multiple Integrals & Vector Calculus','Differential Equations & Laplace Transforms','Discrete Mathematics – Set Theory & Logic','Graph Theory – Trees, Eulerian & Hamiltonian Graphs','Combinatorics & Recurrence Relations','Probability Distributions & Statistics'],
BT_DSA:['Asymptotic Notation & Time Complexity (Big O)','Arrays, Strings & Bit Manipulation','Linked Lists – Singly, Doubly & Circular','Stacks & Queues (Applications & Monotonic Stacks)','Trees – Binary Trees, BST Traversal & Balancing','Heaps & Priority Queues','Graphs – BFS, DFS, Dijkstra, Prim & Kruskal','Dynamic Programming – 1D & 2D Memoization','Sorting & Searching Algorithms'],
BT_OS:['Operating System Architecture & Kernel Types','Process Scheduling & Context Switching','Process Synchronization – Mutex, Semaphores, Monitors','Deadlock Prevention, Detection & Avoidance','Memory Management – Paging & Segmentation','Virtual Memory – Demand Paging & Page Replacement','File Systems & Disk Scheduling (SCAN, C-SCAN)','Linux Shell & System Calls'],
BT_DBMS:['Database Architecture & 3-Tier Schema','ER Modeling & Relational Model Mapping','SQL – Queries, Joins, Aggregations & Window Functions','Relational Algebra & Tuple Calculus','Normalization – 1NF, 2NF, 3NF, BCNF & Multivalued Dependency','Transactions & ACID Properties','Concurrency Control – 2-Phase Locking & Timestamping','Indexing, B+ Trees & Query Optimization','NoSQL Basics & MongoDB'],
BT_CN:['OSI 7-Layer & TCP/IP Reference Models','Physical & Data Link Layers – Framing & Error Detection','MAC Protocols – CSMA/CD, ALOHA & Ethernet','Network Layer – IPv4, IPv6, Subnetting & CIDR','Routing Protocols – Distance Vector & Link State (OSPF, BGP)','Transport Layer – TCP Handshake, UDP & Flow Control','Congestion Control Algorithms','Application Layer – HTTP/HTTPS, DNS, SMTP & WebSockets'],
BT_SE:['Software Development Life Cycle (SDLC) & Agile/Scrum','Software Requirements Specification (SRS)','System Design – High Level & Low Level Design (HLD/LLD)','UML Diagrams – Use Case, Sequence, Class Diagrams','Software Testing – Unit, Integration, Black/White Box','Design Patterns – Creational, Structural, Behavioral','CI/CD Pipelines, Docker & Microservices Overview'],

BSC_M:['Vector Calculus & Coordinate Systems','Newtonian Mechanics & Conservation Laws','Rotational Motion & Moment of Inertia','Oscillations & Simple Harmonic Motion (SHM)','Fluid Dynamics & Viscosity','Special Theory of Relativity Basics'],
BSC_CH:['Periodic Properties & Chemical Bonding','Thermodynamics & Chemical Equilibrium','States of Matter – Gases and Liquids','Reaction Mechanisms in Organic Chemistry','Hydrocarbons, Alcohols & Carbonyl Compounds','Coordination Compounds & Electrochemistry'],
BSC_MA:['Sequences and Series of Real Numbers','Functions of Several Variables & Partial Differentiation','Ordinary Differential Equations (ODEs)','Linear Algebra – Vector Spaces & Subspaces','Numerical Analysis & Curve Fitting'],
BSC_CS:['Computer Architecture & Data Representation','Python Programming Fundamentals','Control Flow, Loops & Functions in Python','Data Structures in Python (Lists, Dictionaries, Sets)','File I/O, Exception Handling & Libraries (NumPy)'],

BA_POL:['Basic Concepts of Political Theory (Liberty, Equality, Justice)','Indian Constitution – Preamble & Fundamental Rights','Directive Principles & Union Executive (President, PM)','Parliamentary System & Judiciary (Supreme Court)','Local Governance & Panchayati Raj','International Relations & Indian Foreign Policy'],
BA_HIS:['Ancient Indian Civilizations – Indus Valley & Vedic Age','Mauryan Empire & Gupta Golden Era','Medieval India – Delhi Sultanate & Mughal Empire','Colonial Rule in India & Economic Impact','Indian National Movement & Independence Struggle','World History – Industrial Revolution & World Wars'],
BA_EC:['Microeconomics – Demand, Supply & Market Equilibrium','Consumer Theory & Production Decisions','Macroeconomics – National Income & Fiscal Policy','Money, Banking & Inflation Control','Indian Economy – Agriculture, Industry & Services Sector','International Trade & Balance of Payments'],
BA_ENG:['History of English Literature & Literary Periods','Poetry Analysis – Shakespeare to Modern Poets','Prose, Essays & Rhetorical Devices','Drama – Classical to Modern Indian Theatre','Novel & Fiction Studies','Critical Thinking & Academic Essay Writing'],

SC_RB10:['Rajasthan Ka Itihas – Ek Parichay','Rajasthan Ke Pramukh Sant Evam Lokdevta','Rajasthan Ke Utsav, Tyohar Evam Mele','Rajasthan Ke Vastra Evam Aabhushan','Rajasthan Ki Chitrakala Evam Lok Kala','Rajasthan Ke Sthapatya Evam Shilp (Durg, Mandir, Haveli)','Rajasthan Ke Lok Sangeet, Lok Nritya Evam Lok Natya','Rajasthan Ke Pramukh Aitihasik Sthal'],

UP_GS:['Ancient, Medieval & Modern Indian History & National Movement','Indian and World Geography – Physical, Social & Economic','Indian Polity & Governance – Constitution, Political System & Rights','Economic & Social Development – Poverty, Inclusion & Demographics','Environmental Ecology, Biodiversity & Climate Change','General Science & Recent Technology Applications','Current Events of National & International Importance'],
UP_CSAT:['Reading Comprehension & Critical Reasoning','Interpersonal Skills including Communication Skills','Logical Reasoning & Analytical Ability','Decision Making & Problem Solving','Basic Numeracy & Data Interpretation (Class X Level)'],
UP_M1:['Indian Culture – Art Forms, Literature & Architecture from Ancient to Modern','Modern Indian History from mid-18th Century to Present','The Freedom Struggle – Its various stages and important contributors','Post-independence consolidation and reorganization within the country','History of the World – Industrial revolution, World wars, Colonization','Salient features of Indian Society, Diversity of India, Role of women','Salient features of world physical geography, Distribution of key natural resources'],
UP_M2:['Indian Constitution – Historical underpinnings, Evolution, Features, Amendments','Functions and responsibilities of the Union and the States, Federal structure','Comparison of the Indian constitutional scheme with that of other countries','Parliament and State Legislatures – Structure, Functioning, Conduct of Business','Appointment to various Constitutional posts, Powers and Responsibilities','Development processes and the development industry – Role of NGOs, SHGs','Welfare schemes for vulnerable sections, Health, Education, Human Resources','Important aspects of governance, Transparency, Accountability, e-governance','India and its neighborhood – International Relations & Global Groupings'],
UP_M3:['Indian Economy and issues relating to planning, mobilization of resources, growth','Inclusive growth and issues arising from it, Government Budgeting','Major crops – cropping patterns in various parts of the country, irrigation','Issues related to direct and indirect farm subsidies and minimum support prices','Food processing and related industries in India – Scope, significance, location','Land reforms in India, Effects of liberalization on the economy','Infrastructure: Energy, Ports, Roads, Airports, Railways','Science and Technology – Developments and their applications and effects in everyday life','Achievements of Indians in science & technology, Indigenization of technology','Awareness in the fields of IT, Space, Computers, Robotics, Nano-technology, Bio-technology','Conservation, Environmental pollution and degradation, Environmental impact assessment','Disaster and disaster management, Linkages between development and spread of extremism','Role of external state and non-state actors in creating challenges to internal security'],
UP_M4:['Ethics and Human Interface – Essence, determinants and consequences of Ethics','Human Values – Lessons from the lives and teachings of great leaders, reformers','Attitude – Content, structure, function; its influence and relation with thought and behavior','Aptitude and foundational values for Civil Service – Integrity, Impartiality, Empathy','Emotional intelligence – Concepts, and their utilities and application in administration','Contributions of moral thinkers and philosophers from India and world','Public/Civil service values and Ethics in Public administration – Status and problems','Ethical concerns and dilemmas in government and private institutions','Probity in Governance – Concept of public service, Philosophical basis of governance','Information sharing and transparency in government, Right to Information, Codes of Ethics','Citizen Charters, Work culture, Quality of service delivery, Utilization of public funds','Case Studies on above issues'],

RAS_GS:['History, Art, Culture, Literature, Tradition & Heritage of Rajasthan','Indian History – Ancient, Medieval and Modern National Movement','Geography of World, India and Rajasthan – Physical & Natural Resources','Indian Constitution, Political System & Governance of Rajasthan','Economic Concepts and Indian Economy with special focus on Rajasthan Economy','Science & Technology – Daily Science, Nanotechnology, Health Care & Environment','Reasoning & Mental Ability, Basic Numeracy & Data Analysis','Current Affairs of Rajasthan, National and International Importance'],
RAS_M1:['History, Art, Culture, Literature and Heritage of Rajasthan','Indian History & Culture and History of Modern World','Indian Economy, Major Sectors & Recent Initiatives','Economy of Rajasthan – Agriculture, Industry, Infrastructure & Schemes','Sociology – Caste, Class, Social Problems of Rajasthan','Management – Modern Concepts, Marketing, Financial Management & HR','Business Accounting and Auditing Basics'],
RAS_M2:['Administrative Ethics – Values, Gita Rahasya, Role of Administrators','General Science & Technology – Chemistry, Physics, Biology in Daily Life','Nanotechnology, Nuclear Technology, Telecommunication & Space Technology','Environment, Bio-diversity and Climate Change Issues','Geology & Geography of World, India and Rajasthan'],
RAS_M3:['Indian Political System, World Politics and Current Affairs','Public Administration and Management – Functions, Principles, Administrative Setup in Rajasthan','Sports and Yoga – Yoga Asanas, Sports Policies of Rajasthan & Awards','Behavior and Law – Perception, Personality, Contemporary Laws (Women, Children, Cyber)'],
RAS_M4:['General Hindi – Samas, Sandhi, Upasarg, Pratyay, Muhavare, Vakya Shuddhi, Patra Lekhan, Nibandh','General English – Grammar, Comprehension, Précis Writing, Translation & Essay'],

CDS_ENG:['Spotting Errors in Sentences','Reading Comprehension & Theme Detection','Sentence Arrangement & Ordering of Words','Synonyms, Antonyms & Idiomatic Usage','Cloze Test & Fill in the Blanks','Sentence Improvement & Active-Passive Voice'],
CDS_GK:['Indian History – Ancient, Medieval & Freedom Struggle','Indian Polity & Armed Forces Structure','Physical, Indian & World Geography','General Science – Physics, Chemistry, Biology Class 9-10 Level','Current National & International Defense Affairs & Military Exercises'],
CDS_MATH:['Number System, HCF & LCM, Fractions and Decimals','Commercial Arithmetic – Simple & Compound Interest, Profit & Loss, Percentages','Algebra – Basic Operations, Factorization, Linear & Quadratic Equations','Trigonometry – Trigonometric Ratios, Identities, Heights & Distances','Geometry – Lines, Angles, Triangles, Circles, Quadrilaterals','Mensuration – Areas, Volumes and Surface Areas of 2D/3D Figures','Statistics – Frequency Tables, Histograms, Mean, Median, Mode'],

NDA_MATH:['Algebra – Sets, Venn Diagrams, De Morgan laws, Progressions, Complex Numbers','Matrices and Determinants – Operations, Inverses, System of Linear Equations','Trigonometry – Angles, Ratios, Identities, Properties of Triangles, Inverse Trig','Analytical Geometry of Two and Three Dimensions – Lines, Circles, Conics, Planes','Differential Calculus – Limits, Continuity, Derivatives, Tangents, Maxima & Minima','Integral Calculus & Differential Equations – Definite Integrals, Areas, Order & Degree','Vector Algebra – Scalar & Vector Products, Applications to Mechanics','Statistics and Probability – Distributions, Bayes Theorem, Correlation'],
NDA_GAT:['English Grammar & Vocabulary (Part A)','Physics – Properties of Matter, Mechanics, Heat, Sound, Electricity & Optics','Chemistry – Elements, Compounds, Physical & Chemical Changes, Acids, Bases & Salts','General Science – Life Processes, Human Body Systems, Diseases & Epidemics','History, Freedom Movement & Panchayati Raj','Geography – Solar System, Earth Movements, Rivers, Climate, Trade Routes','Current Events – Defense Events, Personalities, Summits & Sports'],

REET_CDP:['Child Development – Growth and Development, Heredity and Environment','Individual Differences – Meaning, Types and Determinants, Inclusive Education','Learning – Meaning, Theories (Thorndike, Piaget, Vygotsky), Factors Affecting Learning','Motivation and Implications for Learning','Assessment, Evaluation and Action Research, Right to Education Act, 2009'],
REET_L1:['Hindi Grammar – Sandhi, Samas, Kriya, Karak, Vakya Rachna, Muhavare','Unseen Prose & Poetry Comprehension','Pedagogy of Language Development – Teaching Methods, Teaching Learning Material','Continuous and Comprehensive Evaluation in Language Teaching'],
REET_L2:['English Grammar – Parts of Speech, Tenses, Modals, Voice, Narration','Unseen Comprehension Passages','Phonetic Transcription and Basic Elementary Sounds of English','Principles of Teaching English, Challenges of Teaching English in Diverse Classroom'],
REET_M:['Numbers – Whole Numbers, Fractions, Factors and Multiples, Percentage, Profit-Loss','Simple Interest, Unitary Method, Average, Ratio and Proportion','Lines and Angles, Plane and Solid Geometric Figures, Area and Perimeter','Nature of Mathematics/Logical Thinking, Curriculum Place, Evaluation Methods'],
REET_EVS:['Family, Friends and Work – Social Evils (Child Marriage, Dowry, Child Labor)','Clothes and Habitats – Living in Rajasthan, Traditional Houses, Conservation','Our Culture and Heritage – Festivals of Rajasthan, National Festivals, Fairs and Forts','Public Places and Institutions, Transport and Communication of Rajasthan','Plants, Animals and Environmental Conservation, Solar System, Mountains & Rivers'],

SSC_QA:['Arithmetic – Percentages, Profit & Loss, Discount, Simple & Compound Interest','Ratio & Proportion, Mixture & Alligation, Time & Work, Pipes & Cisterns','Time, Speed & Distance, Boats & Streams, Problems on Trains','Algebra – Linear & Quadratic Equations, Polynomials, Surds & Indices','Geometry – Triangle Congruence, Similarity, Circles, Tangents, Polygons','Mensuration – 2D Areas & Perimeters, 3D Solids (Cylinder, Cone, Sphere, Prism)','Trigonometry – Height & Distances, Circular Measure, Identities','Data Interpretation – Bar Graph, Pie Chart, Histograms, Line Tables'],
SSC_GI:['Analogy & Classification (Semantic, Symbolic, Number)','Series Completion (Number, Alphabet, Alpha-numeric)','Coding-Decoding & Matrix Representation','Blood Relations & Direction Sense Test','Venn Diagrams & Syllogisms','Non-Verbal Reasoning – Paper Folding, Cutting, Mirror & Water Images, Embedded Figures','Cube, Dice & Counting of Figures'],
SSC_ENG:['Reading Comprehension & Cloze Test','Spotting Errors, Sentence Correction & Sentence Improvement','Synonyms, Antonyms, One Word Substitution & Idioms/Phrases','Fill in the Blanks (Prepositions, Tenses, Vocabulary)','Active and Passive Voice Transformation','Direct and Indirect Speech (Narration)','Parajumbles & Sentence Rearrangement'],
SSC_GA:['History – Ancient, Medieval & Modern Indian Freedom Struggle','Indian Polity & Constitution – Fundamental Rights, Directive Principles, Parliament','Geography – Physical, Indian (Rivers, Minerals, Climate) & World Geography','Economy – National Income, Inflation, Budget, Monetary Policy & RBI','General Science – Physics, Chemistry, Biology Fundamentals (NCERT Class 6-10)','Current Affairs – Sports, Awards, Books & Authors, International Summits'],

BK_QA:['Simplification & Approximation Tricks','Quadratic Equations Comparison (x & y)','Number Series – Missing & Wrong Number Series','Data Interpretation – Tabular, Bar, Line, Pie & Radar Charts','Caselet DI & Arithmetic-based DI Sets','Word Problems – Profit-Loss, SI-CI, Time-Work, Speed-Distance, Ages, Partnership'],
BK_REAS:['Seating Arrangement – Circular, Linear, Parallel Rows, Square/Rectangular','Puzzles – Floor, Box, Month-Date, Scheduling, Matrix Puzzles','Syllogism (Only A Few, Reverse Syllogisms)','Inequalities (Coded & Direct)','Coding-Decoding (Chinese & New Pattern)','Input-Output Machine & Step-by-Step Processing','Critical & Analytical Reasoning – Statement & Assumptions, Arguments, Course of Action'],
BK_ENG:['Reading Comprehension with Vocab & Inference Questions','Cloze Test (New Pattern with Multiple Fillers)','Error Spotting (Phrase Replacement & Column Matching)','Sentence Rearrangement & Para Jumbles','Word Swap & Word Usage Exercises','Fillers (Single, Double & Connectors)'],
BK_GA:['Banking Awareness – RBI Functions, Monetary Policy, Priority Sector Lending','Types of Bank Accounts, Negotiable Instruments & Digital Banking (UPI, NEFT, RTGS)','Financial Terms – Inflation, Repo Rate, Reverse Repo, CRR, SLR, NPA Management','Government Schemes (PMJDY, PMSBY, PMJJBY, APY)','Recent 6 Months National & International Current Affairs, Summits & MoUs'],

NEET_PHY:['Physical World, Units and Measurements & Mathematical Tools','Kinematics – Motion in a Straight Line & Motion in a Plane','Laws of Motion & Work, Energy and Power','System of Particles and Rotational Motion','Gravitation & Mechanical Properties of Solids and Fluids','Thermal Properties of Matter & Thermodynamics','Kinetic Theory of Gases & Oscillations and Waves','Electrostatics – Electric Charges, Fields & Capacitance','Current Electricity & Moving Charges and Magnetism','Magnetism and Matter & Electromagnetic Induction and AC','Optics – Ray Optics, Optical Instruments & Wave Optics','Dual Nature of Radiation and Matter, Atoms & Nuclei','Semiconductor Electronics – Materials, Devices & Simple Circuits'],
NEET_CHEM:['Some Basic Concepts of Chemistry & Structure of Atom','Classification of Elements and Periodicity in Properties','Chemical Bonding and Molecular Structure','Chemical Thermodynamics & Equilibrium (Physical and Chemical)','Redox Reactions & Solutions','Electrochemistry & Chemical Kinetics','The p-Block Elements, d- and f-Block Elements & Coordination Compounds','Organic Chemistry – Some Basic Principles and Techniques (GOC)','Hydrocarbons (Alkanes, Alkenes, Alkynes & Aromatic)','Haloalkanes and Haloarenes & Alcohols, Phenols and Ethers','Aldehydes, Ketones and Carboxylic Acids & Amines','Biomolecules – Carbohydrates, Proteins, Nucleic Acids & Vitamins'],
NEET_BOT:['The Living World & Biological Classification','Plant Kingdom – Algae, Bryophytes, Pteridophytes, Gymnosperms & Angiosperms','Morphology of Flowering Plants & Anatomy of Flowering Plants','Cell: The Unit of Life, Biomolecules & Cell Cycle and Cell Division','Photosynthesis in Higher Plants & Respiration in Plants','Plant Growth and Development','Sexual Reproduction in Flowering Plants','Principles of Inheritance and Variation (Mendelian Genetics)','Molecular Basis of Inheritance (DNA Replication, Transcription, Translation)','Biotechnology: Principles and Processes & Applications in Agriculture and Medicine','Organisms and Populations, Ecosystem & Biodiversity and Conservation'],
NEET_ZOO:['Animal Kingdom – Non-chordates and Chordates Classification','Structural Organisation in Animals – Animal Tissues & Cockroach/Frog','Breathing and Exchange of Gases & Body Fluids and Circulation','Excretory Products and their Elimination','Locomotion and Movement & Neural Control and Coordination','Chemical Coordination and Integration (Endocrine System)','Human Reproduction & Reproductive Health','Evolution – Origin of Life, Evidence of Evolution, Hardy-Weinberg Principle','Human Health and Disease – Immunity, AIDS, Cancer, Drugs and Alcohol Abuse','Biotechnology and its Applications in Human Welfare'],

JEE_MATH:['Sets, Relations and Functions','Complex Numbers and Quadratic Equations','Matrices and Determinants','Permutations and Combinations & Mathematical Induction','Binomial Theorem and Its Simple Applications','Sequence and Series (AP, GP, HP & Special Series)','Limit, Continuity and Differentiability','Integral Calculus – Indefinite and Definite Integrals, Applications to Areas','Differential Equations – Formation, Ordinary First Order Solutions','Coordinate Geometry – Straight Lines, Circles, Conic Sections (Parabola, Ellipse, Hyperbola)','Three Dimensional Geometry – Direction Cosines, Planes & Lines','Vector Algebra – Scalar & Vector Products, Triple Products','Statistics and Probability – Measures of Dispersion, Probability Distributions','Trigonometry – Trigonometrical Identities and Equations, Inverse Trig Functions'],
JEE_PHY:['Physics and Measurement & Kinematics','Laws of Motion, Work, Energy and Power','Rotational Motion – Torque, Angular Momentum, Moment of Inertia','Gravitation – Kepler Laws, Gravitational Potential & Satellites','Properties of Solids and Liquids – Elasticity, Viscosity, Surface Tension','Thermodynamics and Kinetic Theory of Gases','Oscillations and Waves – Simple Harmonic Motion, Doppler Effect','Electrostatics & Current Electricity','Magnetic Effects of Current and Magnetism','Electromagnetic Induction and Alternating Currents','Electromagnetic Waves & Optics (Geometrical and Wave Optics)','Dual Nature of Matter and Radiation & Atoms and Nuclei','Electronic Devices – Semiconductor Diodes, Transistors, Logic Gates','Communication Systems & Experimental Skills'],
JEE_CHEM:['Some Basic Concepts in Chemistry & States of Matter','Atomic Structure & Chemical Bonding and Molecular Structure','Chemical Thermodynamics & Solutions','Equilibrium (Chemical & Ionic) & Redox Reactions and Electrochemistry','Chemical Kinetics & Surface Chemistry','Classification of Elements and Periodic Properties','General Principles and Processes of Isolation of Metals (Metallurgy)','Hydrogen, s-Block & p-Block Elements (Groups 13 to 18)','d- and f-Block Elements & Coordination Compounds','Environmental Chemistry','Purification and Characterisation of Organic Compounds','Basic Principles of Organic Chemistry & Hydrocarbons','Organic Compounds Containing Halogens (Alkyl/Aryl Halides)','Organic Compounds Containing Oxygen (Alcohols, Phenols, Ethers, Carbonyls, Acids)','Organic Compounds Containing Nitrogen (Amines, Diazonium Salts)','Polymers and Biomolecules & Chemistry in Everyday Life'],

BAF_FA:['Accounting Standards & Framework (Ind AS)','Final Accounts of Banking & Insurance Companies','Valuation of Goodwill and Shares','Accounting for Amalgamation and Absorption','Internal Reconstruction & Capital Reduction','Liquidation of Companies & Statement of Affairs'],
BAF_AUD:['Auditing Concepts & Audit Documentation','Internal Audit, Internal Check & Internal Control','Audit of Payments, Receipts and Purchases','Vouching & Verification of Assets and Liabilities','Company Audit – Qualification, Disqualification, Powers & Duties','Audit Reports & Reporting Standards'],
BAF_TAX:['Basic Concepts of Income Tax Act, 1961','Computation of Income under Head Salaries & House Property','Profits and Gains of Business or Profession (PGBP)','Capital Gains & Income from Other Sources','Deductions under Chapter VI-A & Computation of Total Income','Introduction to Goods and Services Tax (GST) Framework'],
BAF_FM:['Scope and Objectives of Financial Management','Time Value of Money & Risk-Return Tradeoff','Cost of Capital (Equity, Debt, Retained Earnings, WACC)','Capital Budgeting Techniques (NPV, IRR, Payback)','Leverage Analysis (Operating, Financial, Combined)','Working Capital Management & Cash Management'],

BBI_BO:['Structure of Indian Banking Sector & Central Banking (RBI)','Commercial Bank Lending, Credit Appraisal & Loan Recovery','Non-Performing Assets (NPA) Resolution & SARFAESI Act','Electronic Banking – Core Banking, RTGS, NEFT, IMPS & UPI','Customer Relationship Management in Modern Banks','Anti-Money Laundering (AML) and KYC Norms'],
BBI_PI:['Concept of Risk and Evolution of Insurance','Principles of Insurance – Utmost Good Faith, Indemnity, Insurable Interest','Life Insurance Products – Term, Endowment, ULIP & Annuities','General Insurance – Fire, Marine, Motor and Health Insurance','Insurance Regulatory and Development Authority of India (IRDAI) Act','Claim Settlement Procedures in Life and Non-Life Insurance'],
BBI_RM:['Identification and Classification of Financial Risks','Credit Risk, Market Risk and Operational Risk in Banks','Basel Accords (Basel I, II & III) Norms and Capital Adequacy Ratio','Underwriting Practices and Actuarial Principles in Insurance','Enterprise Risk Management (ERM) Framework','Use of Derivatives in Hedging Banking and Insurance Risks'],
BBI_FS:['Overview of Indian Financial System & Financial Markets','Merchant Banking & Issue Management Process','Mutual Funds – Structure, Types and NAV Calculation','Leasing, Hire Purchase and Factoring Services','Credit Rating Agencies – Methodology and Importance','Venture Capital and Private Equity Financing'],

BFM_EM:['Primary Market Operations & Initial Public Offers (IPOs)','Secondary Market Trading Mechanisms – NSE & BSE Platforms','Stock Indices – Calculation of Nifty 50 and Sensex','Fundamental Analysis – Economy, Industry and Company (EIC)','Technical Analysis – Candlestick Patterns, Indicators & Trendlines','Portfolio Theory – Markowitz Model and Capital Asset Pricing Model (CAPM)'],
BFM_DM:['Money Market Instruments – T-Bills, Commercial Paper, Certificates of Deposit','Government Securities (G-Secs) Market in India','Corporate Bond Market – Issuance, Yields and Duration','Term Structure of Interest Rates & Yield Curves','Credit Rating of Debt Securities and Default Risk','Securitization of Debt Instruments & Asset-Backed Securities'],
BFM_CD:['Introduction to Commodity Derivatives & Major Exchanges (MCX, NCDEX)','Forward and Futures Contracts – Pricing, Margins and Settlement','Options Contracts – Call and Put Options, Moneyness, Payoff Diagrams','Option Greeks – Delta, Gamma, Theta, Vega and Rho','Trading Strategies – Straddles, Strangles, Bull and Bear Spreads','Hedging and Speculation in Agricultural and Metal Commodities'],
BFM_FX:['Foreign Exchange Market Structure & Major Currency Pairs','Exchange Rate Quotations – Direct, Indirect, Bid-Ask Spreads','Purchasing Power Parity (PPP) and Interest Rate Parity (IRP)','Currency Futures and Options on Indian Exchanges','Foreign Exchange Risk Exposure – Transaction, Translation & Economic','Role of RBI and FEMA in Regulating Foreign Exchange in India'],

AI_ML:['Supervised Learning – Linear Regression, Logistic Regression, Decision Trees','Model Evaluation Metrics – Confusion Matrix, Precision, Recall, ROC-AUC','Ensemble Methods – Random Forest, Gradient Boosting, XGBoost','Unsupervised Learning – K-Means Clustering, Hierarchical, PCA','Support Vector Machines (SVM) & Kernel Methods','Overfitting, Regularization (L1/L2) and Hyperparameter Tuning'],
AI_PY:['Python Data Structures – Lists, Dictionaries, Sets & Tuples','NumPy Arrays, Broadcasting and Vectorized Operations','Pandas DataFrames – Data Cleaning, Merging, GroupBy and Aggregation','Data Visualization with Matplotlib and Seaborn','Scikit-Learn Pipeline for Preprocessing and Feature Engineering','Exploratory Data Analysis (EDA) on Real-World Datasets'],
AI_DL:['Artificial Neural Networks – Perceptrons, Activation Functions, Backpropagation','Optimization Algorithms – SGD, Momentum, Adam, Learning Rate Scheduling','Convolutional Neural Networks (CNNs) – Image Classification & Pooling','Recurrent Neural Networks (RNNs) & LSTMs for Sequential Data','Transformers Architecture & Self-Attention Mechanism','Transfer Learning and Fine-Tuning Pre-Trained Models using PyTorch/TensorFlow'],
AI_BD:['Big Data Characteristics (Volume, Velocity, Variety, Veracity)','Hadoop Distributed File System (HDFS) Architecture & MapReduce','Apache Spark Framework – RDDs, DataFrames and Spark SQL','NoSQL Databases – MongoDB, Cassandra, Key-Value & Document Stores','Real-Time Stream Processing with Apache Kafka','Cloud Big Data Services (AWS S3, EMR, Google BigQuery)'],

MCA_AA:['Asymptotic Notations and Recurrence Relations (Master Theorem)','Divide and Conquer – Advanced Sorts, Median Finding, Matrix Multiplication','Greedy Algorithms – Huffman Coding, Minimum Spanning Trees (Kruskal, Prim)','Dynamic Programming – Longest Common Subsequence, Matrix Chain, Knapsack','Graph Algorithms – Shortest Paths (Dijkstra, Bellman-Ford, Floyd-Warshall)','NP-Completeness – P vs NP, Reduction and Circuit Satisfiability'],
MCA_CC:['Cloud Service Models (IaaS, PaaS, SaaS) & Deployment Models (Public, Private, Hybrid)','Virtualization Technologies – Hypervisors, Containers, Docker','Microservices Architecture and RESTful API Integration','Cloud Storage & Data Management (Object, Block, File Storage)','Cloud Security, Identity and Access Management (IAM)','Kubernetes Container Orchestration and Serverless Computing'],
MCA_SE:['Software Development Life Cycle (SDLC) & Agile Scrum Framework','Requirement Engineering – Use Cases, User Stories and SRS Documentation','Software Architecture Patterns – Layered, Microkernel, Event-Driven','Continuous Integration and Continuous Deployment (CI/CD) Pipelines','Software Testing Strategies – Unit, Integration, Regression, Automated Testing','Software Maintenance, Refactoring and Technical Debt'],
MCA_NS:['Classical Encryption Techniques and Cryptanalysis','Symmetric Key Cryptography – DES, AES and Modes of Operation','Asymmetric Key Cryptography – RSA Algorithm, Diffie-Hellman Key Exchange','Hash Functions – SHA-256, Message Authentication Codes (MAC), Digital Signatures','Network Security Protocols – TLS/SSL, IPsec, Kerberos, SSH','Firewalls, Intrusion Detection Systems (IDS), DDoS and Cyber Attacks'],

BSC_BOT:['Diversity of Microorganisms and Cryptogams (Algae, Fungi, Bryophytes)','Pteridophytes, Gymnosperms and Paleobotany','Angiosperm Taxonomy – Bentham & Hooker Classification and Major Families','Plant Anatomy and Secondary Growth in Dicot and Monocot Stems','Plant Physiology – Water Relations, Mineral Nutrition, Photosynthesis & Respiration','Plant Ecology and Environmental Phytogeography'],
BSC_ZOO:['Invertebrate Classification and Comparative Anatomy','Chordate Diversity – Fishes, Amphibians, Reptiles, Birds and Mammals','Cell Biology – Cell Organelles, Cytoskeleton and Cell Division','Mammalian Physiology – Digestion, Circulation, Respiration & Nervous System','Developmental Biology – Gametogenesis, Fertilization and Cleavage','Genetics and Evolutionary Biology of Animals'],
BSC_BT:['Recombinant DNA Technology – Restriction Enzymes, Vectors and Gene Cloning','Polymerase Chain Reaction (PCR) and DNA Sequencing Techniques','Plant and Animal Tissue Culture Methods & Applications','Microbial Biotechnology – Fermentation Technology, Bioreactors and Downstream Processing','Immunology – Antigens, Antibodies, Vaccines and Diagnostic Techniques','Bioinformatics Tools, BLAST, FASTA and GenBank Database'],

BSC_CF:['Number Systems – Binary, Octal, Hexadecimal and Binary Arithmetic','Boolean Algebra, Logic Gates and Karnaugh Maps (K-Maps)','Combinational Logic Circuits – Adders, Subtractors, Multiplexers, Decoders','Sequential Logic Circuits – Flip-Flops, Counters, Shift Registers','Basic Computer Organization – CPU, Memory Hierarchy, I/O Interfacing','Instruction Sets, Addressing Modes and Assembly Language Basics'],
BSC_PROG:['Principles of Object-Oriented Programming (Encapsulation, Inheritance, Polymorphism)','Classes, Objects, Constructors, Destructors and Memory Management','Function Overloading, Operator Overloading and Type Conversions','Inheritance Types – Single, Multiple, Multilevel, Hierarchical, Virtual Base Classes','Pointers, Virtual Functions, Dynamic Binding and Abstract Classes','File Handling, Templates (Function & Class) and Exception Handling in C++'],
BSC_OS:['Operating System Structures, System Calls and Dual-Mode Operation','Process Management – Process States, PCB, Scheduling Algorithms (FCFS, SJF, RR)','Inter-process Communication and Synchronization – Semaphores, Mutex, Deadlocks','Memory Management – Paging, Segmentation, Virtual Memory and Page Replacement','File System Implementation, Directory Structure and Disk Scheduling (SSTF, SCAN)','Unix/Linux Shell Scripting, File Permissions and Process Monitoring'],

BA_BL:['Old English and Middle English Literature – Geoffrey Chaucer and The Canterbury Tales','Elizabethan Drama – William Shakespeare (Tragedies, Comedies, Sonnets) and Christopher Marlowe','Metaphysical Poetry – John Donne, George Herbert and Andrew Marvell','Milton and the Epic Tradition – Paradise Lost Analysis','Restoration and Augustan Age – Alexander Pope and Jonathan Swift','The Romantic Revival – William Wordsworth, S.T. Coleridge, John Keats, P.B. Shelley','Victorian Literature – Charles Dickens, Alfred Lord Tennyson, Robert Browning'],
BA_IWE:['Beginnings of Indian Writing in English – Raja Ram Mohan Roy, Toru Dutt, Sarojini Naidu','The Big Three of Indian Fiction – R.K. Narayan, Raja Rao, Mulk Raj Anand','Modern Indian Poetry – Nissim Ezekiel, Kamala Das, A.K. Ramanujan','Post-Independence Drama – Girish Karnad, Mahesh Dattani, Vijay Tendulkar','Contemporary Indian Fiction – Salman Rushdie, Arundhati Roy, Amitav Ghosh','Themes of Partition, Diaspora, Identity and Colonial Legacy'],
BA_LC:['Classical Literary Criticism – Aristotle (Poetics, Catharsis, Hamartia) and Plato','Renaissance and Neoclassical Criticism – Sir Philip Sidney and John Dryden','Romantic and Victorian Criticism – Wordsworth (Preface to Lyrical Ballads) and Matthew Arnold','New Criticism and Formalism – I.A. Richards, T.S. Eliot, Cleanth Brooks','Structuralism and Post-Structuralism – Ferdinand de Saussure, Roland Barthes, Jacques Derrida','Feminist Literary Criticism and Marxist Criticism'],
BA_LIN:['Nature and Characteristics of Human Language vs Animal Communication','Phonetics and Phonology – Organs of Speech, International Phonetic Alphabet (IPA), Phonemes','Morphology – Morphemes, Allomorphs, Word Formation Processes (Prefixation, Suffixation, Compounding)','Syntax – Structural Grammar, Phrase Structure Rules, Immediate Constituent Analysis','Semantics and Pragmatics – Synonyms, Antonyms, Speech Acts, Conversational Implicature','Sociolinguistics – Language Variations, Dialects, Sociolects, Register and Diglossia'],

BA_PSY:['Evolution of Psychology – Schools of Thought (Structuralism, Functionalism, Behaviorism, Psychoanalysis)','Biological Bases of Behavior – Neurons, Central Nervous System, Endocrine System','Sensory Processes, Perception and Perceptual Illusions','Learning Theories – Classical Conditioning, Operant Conditioning, Observational Learning','Memory – Sensory, Short-Term, Long-Term Memory, Forgetting Theories','Emotion and Motivation – Theories of Emotion (James-Lange, Cannon-Bard), Maslow Hierarchy','Intelligence – Theories of Intelligence (Spearman, Gardner, Sternberg), IQ Testing'],
BA_SOC1:['Sociological Imagination and Definition of Sociology','Basic Sociological Concepts – Society, Community, Association, Institution, Social Groups','Culture – Elements of Culture, Cultural Lag, Ethnocentrism, Cultural Relativism','Socialization – Agencies of Socialization, Theories of Self (Cooley, Mead)','Social Stratification – Class, Caste, Estate, Social Mobility','Founding Fathers of Sociology – Auguste Comte, Karl Marx, Emile Durkheim, Max Weber'],
BA_SOC2:['Nature and Scope of Social Psychology','Social Perception and Attribution – Heuristics, Fundamental Attribution Error','Attitudes – Formation, Measurement and Cognitive Dissonance Theory','Prosocial Behavior and Altruism – Factors Influencing Helping Behavior','Aggression and Social Conflict – Theories and Reduction Strategies','Group Dynamics – Conformity (Asch), Compliance, Obedience (Milgram), Groupthink'],
BA_RM:['Foundations of Social Research – Deductive and Inductive Logic, Scientific Method','Formulation of Research Problem and Research Hypothesis','Research Design – Exploratory, Descriptive, Explanatory and Experimental Designs','Sampling Techniques – Probability (Random, Stratified, Cluster) and Non-Probability Sampling','Data Collection Tools – Questionnaires, Structured Interviews, Observation, Case Study','Data Analysis and Report Writing – Tabulation, Qualitative Coding, Ethical Concerns'],

LLB_CL:['Historical Background, Preamble and Salient Features of the Indian Constitution','Fundamental Rights (Articles 12 to 35) – Right to Equality, Freedom, Life and Liberty','Directive Principles of State Policy (DPSP) and Fundamental Duties','Union and State Judiciary – Supreme Court & High Courts, Judicial Review & PIL','Union and State Executives – Powers of President, Governor, Prime Minister','Legislative Relations between Union and States, Emergency Provisions, Constitutional Amendments'],
LLB_TOR:['Nature, Definition and Essentials of Tort – Damnum Sine Injuria & Injuria Sine Damno','General Defenses in Torts – Volenti Non Fit Injuria, Act of God, Inevitable Accident','Strict Liability and Absolute Liability (Rylands v. Fletcher, M.C. Mehta Case)','Vicarious Liability – Master-Servant Relationship, State Liability','Specific Torts – Negligence, Nuisance, Defamation, Trespass to Person and Land','Consumer Protection Act, 2019 – Consumer Rights, Redressal Commissions and Unfair Trade Practices'],
LLB_IPC:['General Principles of Criminal Law – Actus Reus, Mens Rea, Stages of Crime','General Exceptions (Sections 76 to 106 IPC) – Mistake of Fact, Infancy, Insanity, Right of Private Defense','Offences against the Human Body – Culpable Homicide, Murder, Kidnapping, Abduction','Offences against Property – Theft, Extortion, Robbery, Dacoity, Cheating, Criminal Breach of Trust','Offences against Public Tranquility – Unlawful Assembly, Rioting, Affray','Offences relating to Documents – Forgery, Cyber Crimes under IT Act'],
LLB_CON:['Formation of Contract – Offer, Acceptance, Intention to Create Legal Relations','Consideration – Essentials, Doctrine of Privity of Contract, Exceptions','Capacity to Contract – Minor Agreements (Mohori Bibee Case), Persons of Unsound Mind','Free Consent – Coercion, Undue Influence, Fraud, Misrepresentation, Mistake','Void Agreements – Restraint of Trade, Restraint of Marriage, Wagering Agreements','Discharge of Contract – Performance, Frustration (Doctrine of Frustration), Breach and Remedies (Damages)'],
BPT_AN:['General Anatomy, Connective Tissues & Embryology','Musculoskeletal System – Upper Extremity','Musculoskeletal System – Lower Extremity & Pelvis','Neuroanatomy, Brain & Spinal Cord Tracts','Thorax, Cardiovascular & Respiratory Anatomy','Abdominal Viscera & Pelvic Organs','Surface Anatomy, Palpation & Biomechanical Landmarks'],
BPT_PH:['General Cellular Physiology & Transport Mechanisms','Nerve, Muscle Action Potentials & Neuromuscular Junction','Cardiovascular Dynamics, Cardiac Cycle & Blood Pressure','Respiratory Mechanics & Gas Exchange','Neurophysiology, Sensory Motor Pathways & Reflexes','Endocrine Regulation & Renal Function','Physiology of Exercise, Fatigue & Recovery'],
BPT_BM:['Basic Mechanics, Forces, Levers & Mechanical Advantage','Joint Structure, Articular Cartilage & Ligament Biomechanics','Biomechanics of Spine & Postural Alignment','Kinetics & Kinematics of Normal and Pathological Gait','Upper Limb Mechanics (Shoulder, Elbow, Wrist & Hand)','Lower Limb Mechanics (Hip, Knee, Ankle & Foot Complex)','Ergonomics, Work-Related Stress & Lifting Mechanics'],
BPT_EP:['Principles & Classification of Therapeutic Exercise','Passive, Active-Assisted & Active Resisted Movements','Goniometry, Range of Motion & Joint Measurement','Manual Muscle Testing (MMT) & Muscle Grading','Suspension Therapy, Hydrotherapy & Aquatic Rehab','Breathing Exercises, Postural Drainage & Chest PT','Stretching, Mobilization & Neuromuscular Facilitation (PNF)'],
BPT_ET:['Basic Physics of Electricity & Electrical Safety in Clinic','Low Frequency Currents – Galvanic, Faradic & Tensile Stimulation','Transcutaneous Electrical Nerve Stimulation (TENS) & IFT','Medium & High Frequency – Shortwave Diathermy (SWD) & Ultrasound','Cryotherapy, Cold Packs & Superficial Heat Modalities','Laser Therapy, Phototherapy & Infrared Radiation','Biofeedback, Shockwave & Clinical Electrodiagnosis'],
BPT_PT:['Physiotherapy in Fractures, Dislocations & Post-Surgical Rehab','Assessment & Management of Stroke (Hemiplegia) & Spinal Cord Injury','Cerebral Palsy & Pediatric Neuro-Developmental Therapy','Cardiopulmonary Rehabilitation, Post-CABG & ICU Physiotherapy','Sports Injuries – ACL, Meniscus, Rotator Cuff & Ankle Sprain','Degenerative Joint Disorders – Osteoarthritis & Spondylosis','Geriatric Care, Fall Prevention & Assistive Devices (Prosthetics/Orthotics)'],
BPH_PH:['Historical Background & Development of Pharmacy Profession','Dosage Form Design & Pre-formulation Studies','Liquid Dosage Forms (Solutions, Suspensions, Emulsions)','Semisolid Dosage Forms (Ointments, Creams, Gels)','Solid Dosage Forms – Tablets, Granulation & Coating','Capsules – Hard and Soft Gelatin Formulation','Novel Drug Delivery Systems (Liposomes, Nanoparticles, Transdermal)','Biopharmaceutics, Bioavailability & Pharmacokinetics'],
BPH_PC:['Inorganic Pharmaceutical Substances & Radio-pharmaceuticals','Organic Reaction Mechanisms & Functional Group Synthesis','Structure-Activity Relationships (SAR) of Drug Classes','Medicinal Chemistry of Antibiotics, Antivirals & Anticancer Drugs','Instrumental Analysis – UV-Visible & IR Spectroscopy','Chromatographic Techniques (HPLC, TLC, Column)','Quality Control, GMP Guidelines & Impurity Profiling'],
BPH_PL:['General Pharmacology, Routes of Administration & Receptors','Pharmacokinetics – Absorption, Distribution, Metabolism, Excretion','Drugs Acting on Central Nervous System (Sedatives, Antidepressants)','Drugs Acting on Autonomic Nervous System (Cholinergic, Adrenergic)','Cardiovascular Drugs (Antihypertensives, Antianginal, Antiarrhythmic)','Chemotherapy of Infectious Diseases & Microbial Resistance','Toxicology, Adverse Drug Reactions & Pharmacovigilance'],
BPH_COG:['Introduction, Classification & History of Pharmacognosy','Sources of Crude Drugs – Plant, Animal, Mineral, Marine','Cultivation, Collection, Processing & Storage of Medicinal Plants','Secondary Plant Metabolites – Alkaloids, Glycosides, Tannins','Extraction & Isolation of Phytoconstituents (Soxhlet, Maceration)','Herbal Formulation Technology & Quality Standardization','Ayurvedic, Siddha & Unani Traditional Medicine Formulations'],
NUR_F:['Nursing as a Profession, Ethics & Legal Responsibilities','Patient Assessment, Nursing Process & Documentation','Vital Signs Monitoring (Temperature, Pulse, Respiration, BP)','Infection Control, Asepsis, Bio-Medical Waste Management','Medication Administration – Oral, Parenteral, IV Fluid Therapy','Meeting Basic Human Needs (Nutrition, Elimination, Oxygenation)','Cardiopulmonary Resuscitation (CPR) & Emergency First Aid'],
NUR_MS:['Care of Patients with Cardiovascular Disorders (CAD, Heart Failure)','Respiratory System Nursing Management (COPD, Pneumonia, Asthma)','Gastrointestinal & Hepatic Conditions (Ulcers, Cirrhosis)','Endocrine Disorders – Diabetes Mellitus & Thyroid Conditions','Musculoskeletal Trauma, Fractures & Orthopaedic Nursing','Pre-operative, Intra-operative & Post-operative Surgical Care','Oncology Nursing & Palliative Care Principles'],
NUR_CH:['Concepts of Community Health & Primary Health Care (PHC)','Epidemiology, Disease Transmission & Outbreak Investigation','National Health Programs of India (NHM, Ayushman Bharat, RMNCH+A)','Maternal & Child Health Services, Family Planning Methods','Environmental Health, Water Sanitation & Waste Disposal','School Health Services & Occupational Health Hazards','Health Education, Communication & Community Nutrition'],
NUR_OB:['Anatomy & Physiology of Female Reproductive System','Physiological Changes in Pregnancy & Antenatal Assessment','Stages of Normal Labour and Delivery Management','Newborn Assessment, Immediate Care & Neonatal Resuscitation','Postnatal Nursing Care, Lactation & Complications','High-Risk Pregnancy Identification (Pre-eclampsia, Gestational Diabetes)','Obstetric Emergencies – PPH, Eclampsia & Cord Prolapse'],
BT_TD:['Basic Concepts, First Law of Thermodynamics & Energy Equations','Second Law of Thermodynamics, Entropy, Exergy & Availability','Properties of Pure Substances & Steam Tables','Thermodynamic Power Cycles (Rankine, Brayton, Otto, Diesel)','Steady-State Heat Conduction & Extended Surfaces (Fins)','Convective Heat Transfer (Free & Forced Convection)','Radiation Laws & Heat Exchangers Design (LMTD, NTU)'],
BT_FM:['Fluid Properties, Hydrostatic Pressure & Manometry','Fluid Kinematics – Velocity Potential, Stream Function & Continuity','Fluid Dynamics – Euler, Bernoulli Equation & Energy Losses in Pipes','Laminar & Turbulent Flows, Boundary Layer Theory','Impact of Jets & Hydraulic Turbines (Pelton, Francis, Kaplan)','Centrifugal & Reciprocating Pumps Characteristics','Dimensional Analysis & Similitude'],
BT_SOM:['Stress, Strain, Hooke\'s Law & Elastic Constants','Shear Force and Bending Moment Diagrams in Beams','Flexural Bending Stresses & Shear Stress Distribution','Torsion of Circular Shafts & Springs','Deflection of Beams – Double Integration & Moment Area Methods','Principal Stresses, Mohr\'s Circle & Theories of Failure','Columns and Struts – Euler & Rankine Formulas'],
BT_MD:['Design Considerations, Stress Concentration & Factor of Safety','Fatigue Failure & Design for Fluctuating Loads (S-N Curve)','Design of Shafts, Keys, Couplings & Fasteners','Design of Welded, Riveted & Bolted Joints','Metal Casting, Pattern Making & Gating Design','Metal Forming (Rolling, Forging, Extrusion, Wire Drawing)','Machining Science, Tool Wear, CNC Systems & Additive Manufacturing'],
BT_SM:['Static and Kinematic Indeterminacy of Structures','Analysis of Statically Indeterminate Beams & Frames (Moment Distribution)','Energy Methods & Slope Deflection Equations','Design of RCC Beams (Singly, Doubly Reinforced) by Limit State Method','Design of RCC Slabs (One-Way & Two-Way) and Columns','Design of Steel Structures, Welded & Bolted Connections','Plastic Analysis of Steel Frames & Plate Girders'],
BT_GE:['Soil Origin, Phase Relationships & Index Properties','Soil Classification Systems & Clay Mineralogy','Permeability, Seepage Analysis & Flow Nets','Compaction, Consolidation & Settlement of Soils','Shear Strength of Soil – Direct Shear & Triaxial Tests','Lateral Earth Pressure & Design of Retaining Walls','Bearing Capacity of Shallow Foundations & Deep Pile Foundations'],
BT_TE:['Highway Development, Planning & Alignment in India','Geometric Design of Highways (Sight Distance, Super-elevation, Curves)','Highway Materials Testing (Aggregates, Bitumen, Subgrade)','Design of Flexible and Rigid Pavements (IRC Guidelines)','Traffic Engineering Studies, Volume, Speed & Level of Service','Traffic Signs, Signals, Roundabouts & Road Safety Audits','Railway Engineering Track Elements, Points, Crossings & Airports'],
BT_SUR:['Principles of Surveying, Chain Surveying & Compass Traverse','Levelling, Contouring, Profile & Cross-Sectional Areas','Theodolite Surveying, Trigonometrical Levelling & Tacheometry','Total Station Surveying, GPS Principles & GIS Mapping Basics','Estimation, Quantity Surveying & Bill of Quantities (BOQ)','Project Scheduling with CPM and PERT Networks','Contract Administration, Tenders & Construction Safety'],
BT_CT:['Network Theorems – Thevenin, Norton, Superposition, Maximum Power','Steady State AC Circuit Analysis, Resonance & Three-Phase Systems','Transient Response of RL, RC and RLC Circuits','Laplace Transform Applications in Circuit Analysis','Two-Port Network Parameters (Z, Y, ABCD, h-parameters)','Signals Classification, Fourier Series & Fourier Transforms','Passive Filter Design (Low-pass, High-pass, Band-pass)'],
BT_EMF:['Magnetic Circuits, Single-Phase & Three-Phase Transformers','DC Generators – Construction, EMF Equation & Characteristics','DC Motors – Torque Equation, Speed Control & Starting','Three-Phase Induction Motors – Torque-Slip Characteristics & Starting','Synchronous Generators & Motors – Voltage Regulation & V-Curves','Structure of Power Systems, Transmission Line Modeling','Symmetrical & Unsymmetrical Fault Analysis, Switchgear & Relays'],
BT_DCL:['Semiconductor Diode Characteristics & Rectifier Power Supplies','Bipolar Junction Transistors (BJT) & MOSFET Biasing and Amplifiers','Operational Amplifiers (Op-Amps) and Analog Applications','Number Systems, Boolean Algebra & Karnaugh Maps (K-Map)','Combinational Logic Circuits – Multiplexers, Decoders, Adders','Sequential Logic Circuits – Flip-Flops, Counters & Shift Registers','Microprocessor Architecture, Memory Interfacing & Assembly Basics'],
BT_CS:['Basic Elements of Control Systems, Open-Loop vs Closed-Loop','Mathematical Modeling of Mechanical & Electrical Systems','Block Diagram Reduction & Signal Flow Graphs (Mason\'s Gain)','Time Response Analysis of First and Second Order Systems','Routh-Hurwitz Stability Criterion','Root Locus Technique & System Design','Frequency Response – Bode Plots, Nyquist Criterion & Gain/Phase Margin'],
AG_AGR:['Agronomy Principles, Agrometeorology & Climate Change Adaptation','Cultivation Practices of Kharif Crops (Rice, Maize, Pulses, Cotton)','Cultivation Practices of Rabi Crops (Wheat, Mustard, Chickpea)','Weed Biology, Integrated Weed Management & Herbicide Classification','Water Resources, Crop Water Requirements & Micro-Irrigation (Drip/Sprinkler)','Organic Farming, Biofertilizers & Sustainable Crop Rotation','Farming Systems, Precision Agriculture & Post-Harvest Handling'],
AG_SOIL:['Soil Formation, Weathering & Soil Profile Characteristics','Soil Physical Properties – Texture, Structure, Density & Color','Soil Chemical Properties – Cation Exchange Capacity (CEC), pH & Salinity','Essential Plant Nutrients & Nutrient Deficiency Symptoms','Manufacture & Efficient Use of Nitrogenous, Phosphatic & Potassic Fertilizers','Problematic Soils (Saline, Sodic, Acidic) and Reclamation Methods','Soil Microbiology, Organic Matter Decomposition & Carbon Sequestration'],
AG_GEN:['Mendelian Principles, Gene Interaction & Multiple Alleles','Cell Division (Mitosis, Meiosis), Linkage & Genetic Recombination','Plant Reproductive Biology, Pollination & Self-Incompatibility','Methods of Plant Breeding in Self-Pollinated Crops (Pedigree, Bulk)','Methods of Plant Breeding in Cross-Pollinated Crops (Heterosis, Hybrids)','Mutation Breeding, Polyploidy & Tissue Culture Applications','Seed Production Technology, Certification & Intellectual Property Rights'],
AG_HOR:['Production Technology of Fruit Crops (Mango, Citrus, Banana, Apple)','Production Technology of Vegetables (Tomato, Potato, Onion, Cole Crops)','Ornamental Gardening, Landscaping & Commercial Floriculture','Insect Pests of Major Crops & Integrated Pest Management (IPM)','Major Plant Diseases (Fungal, Bacterial, Viral) & Fungicide Management','Protected Cultivation Technology (Polyhouse, Shade Net)','Post-Harvest Handling, Processing & Storage of Horticultural Produce'],
BMS_FM:['Evolution of Management Thought – Classical to Modern','Planning, Objective Setting (MBO) & Decision-Making Frameworks','Organizing Structures, Departmentation & Authority Delegation','Human Resource Planning, Job Analysis & Talent Acquisition','Training, Executive Development & Performance Appraisal Systems','Compensation Management, Employee Relations & Labour Laws','Leadership Styles, Motivation Theories (Maslow, Herzberg) & Communication'],
BMS_MM:['Marketing Environment, Digital Transformation & Ethics','Market Segmentation, Targeting and Positioning (STP Strategies)','Product Life Cycle (PLC), New Product Development & Brand Architecture','Pricing Objectives, Strategies and Tactics in Competitive Markets','Distribution Channel Management, Retailing, Wholesaling & Logistics','Integrated Marketing Communications (IMC) – Advertising & PR','Consumer Buying Decision Process, Perception & Neuromarketing Basics'],
BMS_CF:['Financial Environment, Objectives of Financial Management','Time Value of Money, Compounding & Discounting Principles','Capital Budgeting Evaluation Techniques (NPV, IRR, Payback Period)','Cost of Capital – Debt, Equity, Preference & WACC','Operating and Financial Leverage, EBIT-EPS Analysis','Capital Structure Theories (Net Income, Traditional, MM Hypothesis)','Working Capital Management – Cash, Inventory & Receivables'],
BMS_OB:['Strategic Management Process – Vision, Mission & Goals','External Environmental Analysis – PESTEL, Porter\'s Five Forces','Internal Resource Audit, VRIO Framework & Core Competencies','Generic Business Strategies (Cost Leadership, Differentiation, Focus)','Corporate Strategies – Diversification, Mergers, Acquisitions & Alliances','Strategy Implementation, McKinsey 7S Framework & Organizational Control','Corporate Governance, Business Ethics & Corporate Social Responsibility (CSR)'],
BHM_FP:['Kitchen Organization, Classical Brigade & Safety/Hygiene (HACCP)','Cookery Methods – Boiling, Poaching, Roasting, Baking, Frying','Stocks, Soups and Mother Sauces Preparation','Indian Regional Cuisines – Kashmiri, Awadhi, Mughlai, South Indian','International Cuisines – French, Italian, Chinese, Mediterranean','Bakery & Confectionery – Yeast Breads, Pastries, Cakes, Desserts','Food Costing, Yield Management & Menu Engineering'],
BHM_FBS:['Food & Beverage Service Organization & Job Roles','Table Service Styles – American, French, Russian, Silver, Buffet','Operating Equipment – Cutlery, Crockery, Glassware & Linen','Non-Alcoholic Beverages, Tea, Coffee & Mocktails','Alcoholic Beverages – Beer, Wine Making & Wine Regions of World','Spirits – Whisky, Rum, Vodka, Gin, Tequila, Brandy & Cocktails','Banquet and Event Catering Operations & Billing Procedures'],
BHM_FO:['Classification of Hotels & Front Office Organizational Chart','Guest Cycle in Hotel – Pre-arrival, Arrival, Stay, Departure','Reservation Systems, Channels & Central Reservation System (CRS)','Guest Registration, Check-in Procedures & Room Allocation','Front Office Accounting, Folios, Vouchers & Night Audit','Revenue Management, Average Daily Rate (ADR) & RevPAR Calculation','Handling Guest Complaints, Emergencies & VIP Protocol'],
BHM_HK:['Role of Housekeeping in Hospitality & Inter-departmental Coordination','Cleaning Equipment (Manual & Mechanical) and Cleaning Agents','Cleaning Procedures of Guest Rooms, Bathrooms & Public Areas','Linen Room Operations, Laundry Processes & Fabric Care','Pest Control, Waste Disposal & Environmental Sustainability','Interior Decoration, Floral Arrangements & Room Staging','Safety, Security, Lost & Found Procedures in Housekeeping'],
BAE_MIC:['Consumer Preferences, Indifference Curves & Budget Constraints','Utility Maximization, Demand Functions & Elasticity Measures','Production Functions, Isoquants, Returns to Scale & Cost Functions','Profit Maximization & Perfect Competition Equilibrium','Monopoly Pricing, Price Discrimination & Deadweight Loss','Oligopoly Models – Cournot, Bertrand & Stackelberg Equilibrium','General Equilibrium Theory, Pareto Efficiency & Welfare Theorems'],
BAE_MAC:['National Income Accounting, Circular Flow & GDP Measurement','Classical Theory of Output, Employment, Money & Interest','Simple Keynesian Model of Income Determination & Multipliers','IS-LM Model – Goods & Money Market Equilibrium','Monetary and Fiscal Policy Impacts in Closed and Open Economies','Aggregate Demand and Aggregate Supply (AD-AS) Framework','Inflation, Unemployment & Short/Long-Run Phillips Curve'],
BAE_ECM:['Probability Distributions, Sampling Theory & Hypothesis Testing','Classical Linear Regression Model (CLRM) – Assumptions & OLS','Properties of OLS Estimators (Gauss-Markov Theorem)','Hypothesis Testing in Multiple Regression (t-test, F-test, R-squared)','Violations of CLRM – Multicollinearity Causes and Detection','Heteroscedasticity & Autocorrelation Consequences and Remedies','Dummy Variables & Basics of Time Series Regression'],
BAE_IND:['Structure of Indian Economy at Independence & Five-Year Plans','Economic Reforms of 1991 – Liberalization, Privatization, Globalization','Agriculture in India – Green Revolution, Land Reforms, Food Security','Industrial Policy, Public Sector Reforms & MSME Growth in India','Services Sector Boom, IT Industry & Employment Trends','Fiscal Policy, Tax Reforms (GST) & Fiscal Federalism in India','Foreign Trade Policy, Balance of Payments (BOP) & Foreign Exchange'],
JMC_PR:['Communication Process, Elements, Forms & Barrier Types','Theories and Models of Mass Communication (Lasswell, Shannon-Weaver)','History and Evolution of Journalism in India (Pre & Post Independence)','Freedom of Speech and Expression – Article 19(1)(a) & Reasonable Restrictions','Defamation, Contempt of Court, Official Secrets Act & Copyright','Press Council of India, News Broadcasting Standards Authority & Ethics','Media Ownership Patterns, Commercialization & Public Interest'],
JMC_RP:['News Values, Elements of News & Anatomy of a News Story','Inverted Pyramid Structure, Leads and Headline Writing','Beats of Reporting – Political, Crime, Business, Sports, Civic','Investigative, Development and Data Journalism Methods','Copy Editing Principles, Stylebooks & Fact-Checking Workflows','Newspaper Layout, Page Making Software & Photojournalism','Feature Writing, Editorial, Op-Ed Columns & Interviewing Techniques'],
JMC_BC:['Radio as an Audio Medium – Formats, Talk Shows, News Bulletins','Radio Production Techniques – Sound Recording, Editing & Podcasts','Television News Studio Setup, PCR, Teleprompter & Cameras','TV News Packaging, Piece to Camera (PTC), Anchoring & Interviews','Video Editing Fundamentals, Transitions & Non-Linear Editing (NLE)','Documentary Film Making Stages – Research, Shooting, Post-Production','Television Rating Points (TRP), Audience Research & Ethics in Broadcast'],
JMC_DM:['Online Journalism Characteristics, Hypertextuality & Multimedia Content','Writing and Curating Content for Web Portals & Mobile Platforms','Search Engine Optimization (SEO) & Social Media Engagement for Media','Public Relations (PR) Principles, Tools, Press Releases & Press Conferences','Corporate Communications, Crisis PR Management & Brand Image Building','Advertising Principles, Copywriting, Media Planning & Advertising Agencies','Cyber Laws, IT Act 2000, Deepfakes, Misinformation & Fact-Checking Tools'],
DES_DF:['Elements of Design – Point, Line, Shape, Form, Space, Texture','Principles of Design – Balance, Contrast, Rhythm, Proportion, Harmony','Color Theory, Color Psychology & Harmony Schemes in Design','Design Thinking Methodology – Empathize, Define, Ideate, Prototype, Test','Human-Centered Design, Ergonomics & Anthropometric Data','Typography Anatomy, Font Families, Hierarchy & Readability','Visual Semiotics, Brand Identity Design & Packaging Design'],
DES_DR:['Freehand Drawing, Line Quality, Contour Drawing & Gestures','Perspective Drawing (1-Point, 2-Point, 3-Point Perspective)','Light, Shadow, Shading Techniques & Texture Rendering','Human Anatomy Drawing, Fashion Croquis & Figure Proportions','Object Drawing, Orthographic & Isometric Projections','Storyboarding, Narrative Sequencing & Concept Sketching','Digital Sketching on Tablets with Pressure Sensitive Stylus'],
DES_MT:['Classification of Design Materials – Paper, Polymers, Wood, Metals, Textiles','Material Properties, Formability, Tactile Qualities & Sustainability','3D Form Exploration, Joinery & Model-Making Techniques','Scale Modeling, Clay Modeling, Foam Prototyping & Laser Cutting','Manufacturing Processes for Designers (Injection Molding, Sheet Metal)','Eco-Design Principles, Circular Economy & Waste Reduction in Design','User Testing of Prototypes, Usability Feedback & Iteration Cycles'],
DES_CD:['Vector Graphic Design Software (Illustrator / CorelDraw)','Raster Image Manipulation & Digital Retouching (Photoshop)','UI/UX Wireframing, Prototyping & Interaction Design (Figma)','3D CAD Modeling Fundamentals (Rhino / SolidWorks / Blender)','Rendering, Lighting & Material Assignment in 3D Views','Design Research Documentation, Case Studies & Trend Forecasting','Curating a Professional Design Portfolio & Presentation Skills'],
ARC_AD:['Architectural Space Conception, Proportion, Scale & Enclosure','Anthropometrics & Ergonomics in Built Environment','Site Analysis, Topography, Microclimate & Solar Orientation','Climate-Responsive Architecture – Passive Heating, Cooling & Shading','Architectural Programming & Spatial Organization of Residences','Design of Commercial, Institutional & Public Buildings','Sustainable Architecture, Green Building Rating Systems (LEED / GRIHA)'],
ARC_BC:['Brick Masonry – Bonds, Cavity Walls, Arches & Lintels','Stone Masonry, Classification, Quarrying & Construction Details','Concrete Construction, Reinforced Cement Concrete (RCC) Formwork','Doors and Windows Details – Timber, Aluminium, Steel, uPVC','Roofing Systems – Flat Roofs, Pitched Trusses & Waterproofing Details','Building Finishes – Plasters, Paints, Cladding & Flooring Materials','Vertical Circulation – Staircase Design, Ramps, Elevators & Escalators'],
ARC_TO:['Forces, Moments, Couples & Equilibrium in Architectural Structures','Bending Moment & Shear Force Diagrams for Beams','Tension and Compression Members – Cables, Arches & Trusses','RCC Structure Behavior – Beams, Slabs, Columns & Footings','Steel Framing Systems, Portal Frames & Long-Span Enclosures','Lateral Load Resisting Systems – Wind & Earthquake Design Basics','Foundations for Different Soil Conditions & Retaining Walls'],
ARC_HA:['Ancient Indian Architecture – Indus Valley, Vedic & Buddhist Architecture','Evolution of Hindu Temple Architecture (Nagara, Dravida, Vesara)','Indo-Islamic & Mughal Architecture (Delhi Sultanate, Agra, Fatehpur Sikri)','Western Classical Traditions – Greek, Roman, Romanesque & Gothic','Renaissance, Baroque & Industrial Revolution Architectural Impacts','Modern Architecture Pioneers (Le Corbusier, Louis Kahn, Frank Lloyd Wright)','Post-Independence Modern Indian Architecture & Vernacular Traditions'],
BED_CD:['Physical, Motor, Cognitive & Language Development in Children','Social and Emotional Development, Moral Development (Piaget, Kohlberg)','Adolescence – Challenges, Identity Formation & Peer Influences','Contexts of Socialization – Family, School, Community & Media','Individual Differences – Multiple Intelligences, Learning Styles, Creativity','Mental Health, Adjustment Mechanisms & Guidance/Counselling','Child Rights, Child Protection Policies & Safe School Environments'],
BED_TL:['Behaviorist Theories of Learning (Pavlov, Skinner, Thorndike)','Cognitive and Constructivist Perspectives (Vygotsky, Bruner)','Motivation in Learning – Intrinsic vs Extrinsic & Teacher Role','Transfer of Learning and Remembering/Forgetting Mechanisms','Teaching Models, Lesson Planning & Instructional Strategies','Information & Communication Technology (ICT) in School Education','Reflective Teaching, Teacher Professionalism & Code of Conduct'],
BED_PED:['Aims, Values and Objectives of Teaching School Subject','Formulation of Instructional Objectives in Behavioral Terms (Bloom Taxonomy)','Pedagogical Analysis of School Subject Topics & Unit Planning','Designing Innovative Teaching-Learning Materials (TLM) & Digital Content','Experiential Learning, Project Method & Inquiry-Based Approaches','National Curriculum Framework (NCF) & National Education Policy (NEP 2020)','Textbook Evaluation, Curriculum Enrichment & Interdisciplinary Teaching'],
BED_AC:['Concepts of Measurement, Assessment, Evaluation & Examination','Formative vs Summative Assessment, Continuous & Comprehensive Evaluation (CCE)','Designing Blueprints, Question Papers & Rubrics for Grading','Diagnostic Testing and Remedial Teaching Strategies','Education of Children with Special Needs (CWSN) – Physical, Sensory, Learning','Inclusive Education Policies, Rights of Persons with Disabilities (RPWD Act)','Classroom Accommodations, Assistive Devices & Positive Behavioral Support'],
IL_CL:['Salient Features of Indian Constitution & Concept of Constitutionalism','Preamble, Citizenship & Definition of State under Article 12','Fundamental Rights – Equality (Arts 14-18), Freedoms (Art 19) & Life (Art 21)','Freedom of Religion, Cultural/Educational Rights & Constitutional Remedies (Art 32)','Directive Principles of State Policy (DPSP) & Fundamental Duties','Union and State Legislature, Executive and Independence of Judiciary','Emergency Provisions, Constitutional Amendments & Basic Structure Doctrine'],
IL_CR:['Principles of Criminal Liability, Mens Rea & Actus Reus','General Exceptions under Penal Code (Mistake, Self-Defense, Insanity)','Joint Liability, Abetment, Criminal Conspiracy & Offences against State','Offences against Human Body – Culpable Homicide, Murder, Hurt, Kidnapping','Offences against Property – Theft, Extortion, Robbery, Dacoity, Cheating','Offences against Women and Children, Cruelty, Dowry Death & POSCO','Arrest, Search, Seizure, First Information Report (FIR) & Bail Provisions'],
IL_CP:['Indian Contract Act – Formation, Consideration, Capacity & Free Consent','Void Agreements, Contingent Contracts & Quasi-Contracts','Breach of Contract, Remedies, Damages & Specific Performance','Law of Torts – Negligence, Strict Liability, Absolute Liability & Defamation','Companies Act – Incorporation, MOA, AOA, Prospectus & Share Capital','Corporate Governance, Directors\' Duties, Meetings & Prevention of Oppression','Intellectual Property Rights (IPR) – Patents, Trademarks, Copyrights & Trade Secrets'],
IL_AD:['Civil Procedure Code (CPC) – Jurisdiction, Res Judicata & Place of Suing','Pleadings – Plaint, Written Statement, Counter-Claim & Set-Off','Appearance, Ex-Parte Decrees, Discovery & Inspection of Documents','Execution of Decrees, Appeals, Reference, Review and Revision','Indian Evidence Act – Relevancy of Facts, Admissions & Confessions','Burden of Proof, Estoppel, Competency of Witnesses & Cross-Examination','Alternative Dispute Resolution (ADR) – Arbitration, Conciliation, Mediation & Lok Adalats']
};
var I18N={"hg": {"Today": "Aaj", "Papers": "Papers", "Results": "Results", "Plan": "Plan", "Log": "Log", "AI": "AI", "Partner": "Partner", "Settings": "Settings", "Save": "Save karo", "Cancel": "Cancel", "Delete": "Delete", "Edit": "Edit", "Done": "Ho gaya", "✓ Done": "✓ Ho gaya", "Start": "Shuru karo", "Add": "Add karo", "Choose": "Chuno", "Resume": "Dobara shuru", "Discard": "Hata do", "Stop and log": "Roko aur log karo", "Today’s plan": "Aaj ka plan", "Name": "Naam", "Your name": "Aapka naam", "Level": "Level", "Paper": "Paper", "Attempt": "Attempt", "Dates": "Dates", "Phase": "Phase", "Hrs": "Ghante", "Wk": "Hafta", "Monday": "Somvar", "Tuesday": "Mangalvar", "Wednesday": "Budhvar", "Thursday": "Guruvar", "Friday": "Shukravar", "Saturday": "Shanivar", "Sunday": "Ravivar", "learn": "padhai", "revise": "revision", "mock": "mock", "Learning phase": "Padhai ka phase", "CA Foundation": "CA Foundation", "CA Intermediate": "CA Intermediate", "CA Final": "CA Final", "Foundation": "Foundation", "Intermediate": "Intermediate", "Final": "Final", "Group 1": "Group 1", "Group 2": "Group 2", "Create your plan": "Apna plan banao", "Create my plan": "Mera plan banao", "Everything is saved only in this browser on this device. Your partner can open the same link on her own phone or laptop and make her own profile.": "Sab kuch sirf isi device ke browser me save hota hai. Aapka partner wahi link apne phone ya laptop par kholkar apna profile bana sakta hai.", "Which group(s) are you preparing for?": "Kaun sa group (ya groups) prepare kar rahe ho?", "Exam attempt you are preparing for": "Kis attempt ki taiyari kar rahe ho", "Exam start date": "Exam shuru hone ki date", "Study hours per day you can really give": "Roz kitne ghante sach me de sakte ho", "Weekly rest day": "Hafte ka rest day", "No rest day": "Koi rest day nahi", "How are you joining Intermediate?": "Intermediate me kaise aa rahe ho?", "I passed Foundation": "Maine Foundation pass kiya", "Direct entry (graduate)": "Direct entry (graduate)", "Your graduation": "Aapki graduation", "Commerce graduate / PG": "Commerce graduate / PG", "Other graduate / PG": "Doosra graduate / PG", "CS / CMA qualified": "CS / CMA qualified", "Not a graduate": "Graduate nahi hu", "Graduation (for direct entry)": "Graduation (direct entry ke liye)", "PH:Graduation marks %": "PH:Graduation ke marks %", "PH:Marks %": "PH:Marks %", "PH:Name": "PH:Naam", "PH:Score": "PH:Score", "I have passed both groups of Intermediate": "Maine Intermediate ke dono groups pass kiye hain", "Intermediate opens after you pass Foundation. Add your Foundation attempt marks below, or choose Direct entry if you are a graduate.": "Foundation pass karne ke baad Intermediate khulega. Neeche apne Foundation attempts ke marks daalo, ya graduate ho to Direct entry chuno.", "Final opens after you pass both Intermediate groups. Add your Intermediate marks below or tick the box.": "Final tab khulega jab Intermediate ke dono groups pass ho jaye. Neeche Intermediate ke marks daalo ya box tick karo.", "Already attempted an exam? Create the plan first, then enter your marks in": "Pehle exam de chuke ho? Pehle plan banao, phir apne marks daalo:", "1. Enter your past marks in": "1. Apne purane marks yahan daalo:", ". The app will adjust the plan.": ". App plan ko apne aap adjust kar dega.", "Add an attempt": "Ek attempt add karo", "Add this attempt": "Ye attempt add karo", "None added yet.": "Abhi koi add nahi hua.", "CA Foundation attempts you already gave (add every attempt, passed or failed)": "CA Foundation ke jo attempts de chuke ho (har attempt add karo, pass ya fail)", "CA Intermediate attempts you already gave (add every attempt, passed or failed)": "CA Intermediate ke jo attempts de chuke ho (har attempt add karo, pass ya fail)", "Hi Student": "Hi Student", "Study streak": "Study streak", "Streak": "Streak", "This week": "Is hafte", "Last week": "Pichle hafte", "Study timer": "Study timer", "Any chapter": "Koi bhi chapter", "Stop starting new things. Revise, practise and fix mistakes.": "Nayi cheezein shuru karna band karo. Revise karo, practice karo aur galtiyan sudharo.", "Revisions due today": "Aaj ke revisions", "Mock tests in the last 14 days": "Pichle 14 din ke mock tests", "Mistakes waiting for retest": "Retest ke liye ruki galtiyan", "Check: admit card, exam centre address, ID, pens, travel plan. Sleep matters more than one extra hour.": "Check karo: admit card, exam centre ka pata, ID, pens, travel plan. Ek extra ghante se zyada neend zaroori hai.", "Get back on track": "Wapas track par aao", "See attempt options": "Attempt ke options dekho", "The plan already rebalances every day from what you have really logged.": "Plan roz aapke asli log ke hisaab se khud adjust hota hai.", "Retest these mistakes": "In galtiyon ka retest karo", "Solve each again without looking at the answer.": "Har ek ko bina jawab dekhe dobara solve karo.", "Got it right": "Sahi kiya", "Wrong again": "Phir galat", "Which attempt should you give?": "Kaun sa attempt dena chahiye?", "This is only a suggestion from your syllabus left, daily hours and ICAI dates. You choose.": "Ye sirf ek suggestion hai (bacha syllabus, roz ke ghante aur ICAI dates ke hisaab se). Chunna aapko hai.", "Realistic": "Realistic", "Tight": "Tight", "Not enough time": "Time kam hai", "Form closed": "Form band", "Suggested": "Suggested", "Your choice": "Aapka choice", "Behind": "Peeche", "On track": "Track par", "Tick what you finished": "Jo khatam kiya wo tick karo", "and tick what you finished.": "aur jo khatam kiya wo tick karo.", "Focus broken.": "Focus toota.", "You left the app, so the timer is paused. Tap Resume when you are back to studying.": "Aap app se bahar chale gaye, isliye timer ruk gaya. Padhai par wapas aao to Dobara shuru dabao.", "Nothing due. When you mark a chapter Done in Papers, revisions are scheduled automatically.": "Abhi kuch baki nahi. Papers me chapter Done karte hi revisions apne aap lag jayenge.", "Revision strategy by paper": "Paper ke hisaab se revision strategy", "Exempt (60+ earlier). You do not appear for it. Revise it only if exemption will expire.": "Exempt (pehle 60+ aaye). Is paper ka exam nahi dena. Exemption expire ho raha ho tabhi revise karo.", "Milestones": "Milestones", "Week by week": "Hafte ke hisaab se", "Where the time goes": "Time kahan jata hai", "Learning phase ends / revision starts": "Padhai khatam / revision shuru", "Mock and practice phase starts": "Mock aur practice shuru", "Exam starts": "Exam shuru", "Syllabus completion (at your pace)": "Syllabus khatam hone ki date (aapki speed se)", "not before the exam": "exam se pehle nahi", "The plan is recalculated from your logged hours every time you open the app, so missed days and early finishes automatically rebalance the weeks ahead. Weak papers (low last score) and Focus papers get more time.": "Plan har baar app kholne par aapke log kiye ghanton se dobara banta hai, isliye chhooti hui ya jaldi khatam hui padhai agle hafton me khud adjust ho jati hai. Weak papers (kam last score) aur Focus papers ko zyada time milta hai.", "You are behind. Options: raise daily hours, use your rest day, or lower the hours for a paper you already know well (Papers tab).": "Aap peeche ho. Options: roz ke ghante badhao, rest day use karo, ya jo paper achhe se aata hai uske ghante kam karo (Papers tab).", "What you need next": "Aage kya chahiye", "Plan next attempt": "Agla attempt plan karo", "Add attempt result": "Attempt ka result add karo", "Attempt history": "Attempt history", "Save result": "Result save karo", "Marks out of 100 (leave blank if absent)": "Marks (100 me se, absent ho to khali chhodo)", "Not passed": "Pass nahi", "Passed": "Pass", "Rule used: 40 marks in every paper and 50% in the group total. A paper with 60+ in an attempt where you sat every paper of that group but failed the group is exempt for the next 3 attempts. Exempted marks are counted as scored. Confirm with ICAI before relying on exact numbers.": "Rule: har paper me 40 marks aur group total me 50%. Jis attempt me group ke saare paper diye par group fail hua, usme jis paper me 60+ aaye wo agle 3 attempts ke liye exempt. Exempt marks scored maane jate hain. Exact numbers par bharosa karne se pehle ICAI se confirm karo.", "Log a study session": "Study session log karo", "Add mock / test score": "Mock / test score add karo", "Pending work": "Baki kaam", "Mistake notebook": "Galtiyon ki copy", "Recent sessions": "Pichle sessions", "Save mistake": "Galti save karo", "PH:What went wrong and what is the right way?": "PH:Kya galat hua aur sahi tareeka kya hai?", "Concept not clear": "Concept clear nahi", "Calculation error": "Calculation ki galti", "Silly mistake": "Silly mistake", "Ran out of time": "Time khatam ho gaya", "Forgot formula / section": "Formula / section bhool gaya", "Mistakes you note appear here. Each one comes back for a retest after 3, 7 and 21 days.": "Jo galtiyan likhoge yahan dikhengi. Har ek 3, 7 aur 21 din baad retest ke liye wapas aayegi.", "Practice tracker (past papers, MTP, RTP)": "Practice tracker (past papers, MTP, RTP)", "Past papers": "Purane papers", "MTP": "MTP", "RTP": "RTP", "Count each paper you solve fully. Download them from icai.org.": "Jo paper poora solve karo uski ginti badhao. Papers icai.org se download karo.", "Session review": "Session review", "Chapter (optional)": "Chapter (optional)", "Minutes actually studied": "Asli me kitne minute padha", "How well did you understand? (optional)": "Kitna samajh aaya? (optional)", "Mistakes or confusing points (optional)": "Galtiyan ya confusing baatein (optional)", "Pending work left (optional)": "Baki kaam (optional)", "I finished this chapter (schedule revisions)": "Maine ye chapter khatam kiya (revisions lagao)", "Save session": "Session save karo", "Profile settings": "Profile settings", "Save settings": "Settings save karo", "Study hours per day": "Roz ke study ghante", "Weekly goal (hours)": "Hafte ka goal (ghante)", "Target marks per paper (used to find weak papers)": "Har paper ka target marks (weak paper dhoondhne ke liye)", "Groups you are preparing for": "Jin groups ki taiyari kar rahe ho", "A chapter can be ticked only after studying it with the timer": "Chapter tabhi tick hoga jab timer ke saath padha ho", "Level: CA Intermediate (when you pass it, the next level opens by itself on the Today tab)": "Level: CA Intermediate (pass karte hi agla level Aaj tab par khud khul jayega)", "Language": "Bhasha", "Daily reminder": "Roz ka reminder", "Download reminder": "Reminder download karo", "Adds a repeating study reminder to your phone calendar. Open the downloaded file and choose your calendar app.": "Phone calendar me roz repeat hone wala study reminder jodta hai. Download hui file kholo aur apna calendar app chuno.", "Share this app": "Ye app share karo", "Share app link": "App link share karo", "Send the link to friends. Each person signs up with their own email and gets their own plan.": "Link dosto ko bhejo. Har koi apne email se sign up karke apna plan paata hai.", "Backup": "Backup", "Export backup": "Backup export karo", "Import backup": "Backup import karo", "Your data lives only in this browser. Export a backup file regularly and keep it safe. Importing adds profiles; it never overwrites existing ones.": "Aapka data sirf is browser me hai. Backup file regular export karke surakshit rakho. Import se profiles add hote hain, purane overwrite nahi hote.", "Danger zone": "Khatre ka zone", "Delete this profile": "Ye profile delete karo", "Cloud account (sync + Partner)": "Cloud account (sync + Partner)", "Sync now": "Abhi sync karo", "Sign out": "Sign out", "Disconnect": "Disconnect", "ICAI dates": "ICAI dates", "ICAI dates (admin)": "ICAI dates (admin)", "Check ICAI now": "Abhi ICAI check karo", "Read dates from this text": "Is text se dates padho", "No dates waiting for approval.": "Approval ke liye koi date nahi ruki.", "Following the ICAI schedule automatically.": "ICAI schedule apne aap follow ho raha hai.", "Exam form:": "Exam form:", "Always confirm on icai.org before acting.": "Kuch karne se pehle icai.org par confirm zaroor karo.", "Set from the ICAI schedule (first paper of your group). It will update by itself if ICAI changes it.": "ICAI schedule se set hua (aapke group ka pehla paper). ICAI badle to khud update hoga.", "ICAI has not announced this attempt yet, so this is an estimate. The app will fix it by itself when the date is published.": "ICAI ne ye attempt abhi announce nahi kiya, isliye ye anumaan hai. Date aate hi app khud theek kar dega.", "ICAI has not published the Sep 2026 schedule in this app yet. Your exam date is an estimate and will be corrected automatically when it is added.": "ICAI ka Sep 2026 schedule abhi is app me nahi hai. Exam date anumaan hai, add hote hi apne aap sahi ho jayegi.", "Sign in to your cloud account first (Settings → Cloud account). The AI runs on your own Supabase project, so no key is ever kept in this page.": "Pehle cloud account me sign in karo (Settings → Cloud account). AI aapke apne Supabase project par chalta hai, isliye is page me koi key nahi rakhi jati.", "Go to Settings": "Settings par jao", "My CA journey": "Meri CA journey", "You are here": "Aap yahan ho", "Skipped (direct entry)": "Skip (direct entry)", "Locked until both Intermediate groups are passed": "Intermediate ke dono groups pass hone tak locked", "Open": "Kholo", "Not on this level? Tap ＋ at the top and choose your level. Intermediate opens only after Foundation is passed, or by direct entry for graduates. Final opens after both Intermediate groups.": "Is level par nahi ho? Upar ＋ dabao aur apna level chuno. Intermediate Foundation pass hone ke baad hi khulta hai, ya graduates ke liye direct entry se. Final dono Intermediate groups ke baad.", "Earlier-level marks help the plan: related subjects you scored low in get more hours.": "Pichle level ke marks plan ki madad karte hain: jin related subjects me kam marks aaye unko zyada ghante milte hain.", "Show chapters": "Chapters dikhao", "Focus paper": "Focus paper", "Hours needed": "Zaroori ghante", "Each unit or accounting standard is ticked on its own. Ticking schedules its revisions.": "Har unit ya accounting standard alag se tick hota hai. Tick karte hi uske revisions lag jate hain.", "Default hours are rough estimates: edit them to match your lecture hours. Starter chapter list compiled in Oct 2026 from public sources (Physics Wallah, Careers360, CA Test Series). It is not an official ICAI document. Check it against the ICAI syllabus and your study material. Final Paper 6 (Integrated Business Solutions) is a case-study paper with no fixed chapter list.": "Default ghante mote anumaan hain: apne lecture ke ghanton ke hisaab se badlo. Chapter list Oct 2026 me public sources se bani hai (Physics Wallah, Careers360, CA Test Series). Ye ICAI ka official document nahi hai. ICAI syllabus aur apne study material se milakar dekho. Final Paper 6 (Integrated Business Solutions) case-study paper hai, iski fixed chapter list nahi hai.", "AI tutor": "AI tutor", "What do you want?": "Aapko kya chahiye?", "Answer my doubt": "Meri doubt ka jawab do", "Explain a topic": "Ek topic samjhao", "Give me practice questions": "Practice questions do", "Suggest how to study this week": "Is hafte kaise padhna hai batao", "Answer only from text I paste (from my material)": "Sirf meri paste ki hui text se jawab do (mere material se)", "Your question or topic": "Aapka sawal ya topic", "Ask a doubt, get a topic explained, or get 5 practice questions. Up to 30 a day. Answers can be wrong: check important points in ICAI material.": "Doubt pucho, topic samjhao, ya 5 practice questions lo. Roz 30 tak. Jawab galat ho sakte hain: zaroori baatein ICAI material se check karo.", "Paste text from your study material (up to 6000 characters)": "Apne study material se text paste karo (6000 akshar tak)", "The AI will use only this text. If the answer is not in it, it will say so.": "AI sirf isi text ka use karega. Jawab isme na ho to wo bata dega.", "Ask": "Pucho", "Sign in": "Sign in", "Create account": "Account banao", "Signed in as": "Sign in hai:", "Signed in": "Sign in ho gaya", "Password (min 6 characters)": "Password (kam se kam 6 akshar)", "Not admin": "Admin nahi", "You are the admin": "Aap admin ho", "Changes sync automatically a few seconds after you make them. If you are offline, they are kept and sent later.": "Badlav kuch second baad apne aap sync ho jate hain. Offline ho to save rehte hain aur baad me bhej diye jate hain.", "Partner features need the free cloud account. Setting it up takes about 10 minutes, once.": "Partner features ke liye free cloud account chahiye. Setup me ek baar lagbhag 10 minute lagte hain.", "Open cloud setup": "Cloud setup kholo", "Invite a partner or friend": "Partner ya dost ko invite karo", "Send invite": "Invite bhejo", "Invitation sent, waiting for a reply": "Invite bhej diya, jawab ka intezaar", "They need their own account (same app link). The invite shows up in their Partner tab.": "Unka apna account chahiye (wahi app link). Invite unke Partner tab me dikhega.", "If you accept, you can each choose what to share. Nothing is shared until you switch it on.": "Accept karoge to dono chun sakte ho kya share karna hai. Jab tak switch on na karo kuch share nahi hota.", "Your partner": "Aapka partner", "Open Partner": "Partner kholo", "Leaderboard (last 7 days)": "Leaderboard (pichle 7 din)", "Shared goals": "Shared goals", "New shared goal": "Naya shared goal", "No shared goals yet.": "Abhi koi shared goal nahi.", "No connections yet.": "Abhi koi connection nahi.", "Profile you share with your partner": "Jo profile partner ke saath share karte ho", "What you share with them": "Aap unke saath kya share karte ho", "Sharing on": "Sharing on", "Sharing off": "Sharing off", "Overall progress": "Kul progress", "Subject-wise progress": "Subject ke hisaab se progress", "Chapter completion": "Chapter completion", "Study goals": "Study goals", "Study time and streaks": "Study time aur streaks", "Test and attempt results": "Test aur attempt ke results", "Revision status": "Revision status", "Shown automatically. Notes, mistakes and pending work are never shared.": "Apne aap dikhta hai. Notes, galtiyan aur baki kaam kabhi share nahi hote.", "Your partner only sees what you switch on for her below. Notes, mistakes, pending work and anything private are never shared.": "Partner sirf wahi dekhta hai jo aap neeche on karte ho. Notes, galtiyan, baki kaam aur private cheezein kabhi share nahi hoti.", "You are not sharing anything right now, so they cannot see your progress.": "Abhi aap kuch share nahi kar rahe, isliye wo aapki progress nahi dekh sakte.", "Nothing is shared yet. Ask them to open the app once so it syncs.": "Abhi kuch share nahi hua. Unse kaho app ek baar khole taaki sync ho.", "Compares study hours with everyone connected to you who has switched on “Study time and streaks”.": "Un sabke saath study hours compare karta hai jo aapse jude hain aur jinhone “Study time aur streaks” on kiya hai.", "Study hours (automatic)": "Study hours (automatic)", "Chapters completed (automatic)": "Chapters complete (automatic)", "Chapters completed": "Chapters complete", "Your number updates automatically from your logged": "Aapka number aapke log kiye hue se apne aap update hota hai", "Most time on:": "Sabse zyada time:", "Study this week:": "Is hafte padhai:", "Share this report": "Ye report share karo", "Weekly report": "Weekly report", "Study time": "Study time", "Mock tests": "Mock tests", "Mock tests:": "Mock tests:", "Chapters / units finished": "Chapters / units khatam", "Chapters/units finished:": "Chapters/units khatam:", "Last 6 weeks (hours logged vs weekly goal)": "Pichle 6 hafte (log ghante vs weekly goal)", "Study streak:": "Study streak:", "Syllabus hours covered": "Syllabus ke ghante poore", "Syllabus hours covered:": "Syllabus ke ghante poore:", "Fix these first": "Pehle inhe theek karo", "Based on your confidence ratings and the mistakes you note after sessions.": "Aapki confidence ratings aur session ke baad likhi galtiyon ke aadhar par.", "Weak chapters:": "Weak chapters:", "Weakest now:": "Abhi sabse kamzor:", "Getting started": "Shuruaat", "Got it, hide this": "Samajh gaya, ise chhupao", "2. Check chapters in": "2. Chapters check karo:", "3. Each day open": "3. Roz kholo:", "4. Add mock scores in": "4. Mock scores add karo:", "5. Install the app: browser menu → Install app.": "5. App install karo: browser menu → Install app.", "Show all": "Sab dikhao", "Show fewer weeks": "Kam hafte dikhao", "Hide chapters": "Chapters chhupao", "Add your own chapters (one per line)": "Apne chapters add karo (har line me ek)", "No chapter list for this paper. Add your own below.": "Is paper ki chapter list nahi hai. Neeche apne add karo.", "This is a case-study paper with no fixed chapter list. Add your own practice sets if you want to track them.": "Ye case-study paper hai, iski fixed chapter list nahi. Track karna ho to apne practice sets add karo.", "No study blocks today.": "Aaj koi study block nahi.", "Today is your rest day. Optional: 20 minutes of light revision.": "Aaj aapka rest day hai. Chaho to 20 minute halka revision karo.", "Nothing left to study for the selected group(s): they are passed or fully exempt. Change groups in Settings if you start another group.": "Chune hue group(s) me padhne ko kuch nahi bacha: pass hain ya poori exemption hai. Doosra group shuru karo to Settings me group badlo.", "This group is passed. No need to study it again.": "Ye group pass ho chuka hai. Dobara padhne ki zaroorat nahi.", "Timed mock / PYQ paper": "Timed mock / PYQ paper", "Revise + practice": "Revise + practice", "Practice / PYQs": "Practice / PYQs", "Revision only": "Sirf revision", "Study": "Padhai", "Revision": "Revision", "Course finished: revise and solve PYQs": "Course khatam: revise karo aur PYQs solve karo", "Write under exam conditions, then review every mistake": "Exam jaise halat me likho, phir har galti review karo", "Maintenance (course finished, scored 60+)": "Maintenance (course khatam, 60+ aaye)", "Revision only (course finished)": "Sirf revision (course khatam)", "One light revision pass a week and a few PYQs.": "Hafte me ek halka revision aur thode PYQs.", "Two revision passes, then PYQs and a timed paper.": "Do revision, phir PYQs aur ek timed paper.", "Finish the syllabus first, then revise.": "Pehle syllabus khatam karo, phir revise karo.", "Syllabus update available": "Syllabus update available", "Apply update": "Update lagao", "Your ticks and progress are kept. Chapters you already started are never deleted.": "Aapke tick aur progress bache rehte hain. Jo chapters shuru kar chuke ho wo kabhi delete nahi hote.", "Removed by ICAI": "ICAI ne hataya", "Exam form last date:": "Exam form ki last date:", "Confirm on icai.org before registering.": "Register karne se pehle icai.org par confirm karo.", "Check these on icai.org before approving.": "Approve karne se pehle ye icai.org par check karo.", "Use ICAI date": "ICAI date use karo", "ICAI date is": "ICAI date hai", "Set by you.": "Aapne set ki.", "You chose this date yourself, so it will not change automatically.": "Ye date aapne khud chuni, isliye apne aap nahi badlegi.", "Estimate. Will be corrected automatically when ICAI publishes the date.": "Anumaan. ICAI date publish karte hi apne aap sahi ho jayegi.", "Your browser is blocking saving. Data will be lost when you close this page. Use Settings → Export backup often.": "Aapka browser saving block kar raha hai. Page band karte hi data chala jayega. Settings → Export backup baar baar karo.", "It is tight but possible. Missing days will push you behind, so protect your study time.": "Tight hai par ho sakta hai. Din chhootne se peeche ho jaoge, isliye study time bachao.", "Focus on revision, past papers and your weak chapters. Do not start big new topics now.": "Revision, purane papers aur weak chapters par dhyan do. Ab bade naye topics shuru mat karo.", "Foundation: this app does not apply any paper exemption. You pass with 40% in every paper and 50% overall. Check the latest ICAI rules.": "Foundation me ye app koi paper exemption nahi lagata. Har paper me 40% aur total 50% par pass. Latest ICAI rules check karo.", "Congratulations. You have passed both groups of CA Final.": "Badhai ho. Aapne CA Final ke dono groups pass kar liye.", "CA Final cleared": "CA Final clear", "Final is open.": "Final khul gaya.", "Not recorded": "Record nahi", "Locked until Foundation is passed": "Foundation pass hone tak locked", "Qualified CA/CS/CMA: eligible for direct entry.": "CA/CS/CMA qualified: direct entry ke yogya.", "Commerce graduates need at least 55%. Foundation route is the way.": "Commerce graduates ko kam se kam 55% chahiye. Foundation wala raasta lo.", "Other graduates need at least 60%. Foundation route is the way.": "Doosre graduates ko kam se kam 60% chahiye. Foundation wala raasta lo.", "Direct entry needs a graduation/PG degree (or CS/CMA). Otherwise start with Foundation.": "Direct entry ke liye graduation/PG degree (ya CS/CMA) chahiye. Nahi to Foundation se shuru karo.", "Not now": "Abhi nahi", "Save and connect": "Save karo aur connect karo", "Project URL": "Project URL", "Anon / publishable key": "Anon / publishable key", "Plan created": "Plan ban gaya", "Settings saved": "Settings save ho gayi", "Session saved": "Session save ho gaya", "Result saved": "Result save ho gaya", "Score added": "Score add ho gaya", "Saved": "Save ho gaya", "Revision done": "Revision ho gaya", "Moved to tomorrow, confidence lowered": "Kal par shift, confidence kam kiya", "Revisions scheduled automatically": "Revisions apne aap lag gaye", "Pick at least one group": "Kam se kam ek group chuno", "Choose the exam date": "Exam date chuno", "Daily hours must be between 1 and 14": "Roz ke ghante 1 se 14 ke beech hone chahiye", "Marks must be between 0 and 100": "Marks 0 se 100 ke beech hone chahiye", "Enter marks for at least one paper": "Kam se kam ek paper ke marks daalo", "Enter at least one paper mark": "Kam se kam ek paper ka mark daalo", "Enter minutes between 5 and 720": "5 se 720 ke beech minute daalo", "Write the mistake first": "Pehle galti likho", "Type your question first": "Pehle apna sawal likho", "Paste the text from your material first": "Pehle apne material ka text paste karo", "Paste the ICAI notice text first": "Pehle ICAI notice ka text paste karo", "Enter your email and password": "Email aur password daalo", "Password must be at least 6 characters": "Password kam se kam 6 akshar ka ho", "Please sign in first": "Pehle sign in karo", "Sign in first (Settings → Cloud account).": "Pehle sign in karo (Settings → Cloud account).", "Something went wrong": "Kuch gadbad ho gayi", "No answer came back.": "Koi jawab nahi aaya.", "Signed out. Your data stays on this device.": "Sign out ho gaya. Data is device par rahega.", "Goal created": "Goal ban gaya", "ICAI date set": "ICAI date set ho gayi", "Reminder file downloaded. Open it to add to your calendar.": "Reminder file download ho gayi. Calendar me jodne ke liye kholo.", "Backup downloaded": "Backup download ho gaya", "Copied. Paste it in WhatsApp.": "Copy ho gaya. WhatsApp me paste karo.", "Sharing updated": "Sharing update ho gayi", "Study this chapter with the timer first.": "Pehle is chapter ko timer ke saath padho.", "Cancel edit": "Edit cancel karo", "Exam date has passed": "Exam date nikal chuki hai", "Next suggested paper:": "Agla suggested paper:", "Due now:": "Abhi due:", "Revisions due": "Revisions due", "TI:Add profile": "TI:Profile add karo", "TI:Theme": "TI:Theme", "TI:Language": "TI:Bhasha", "Where you lose marks:": "Marks kahan jate hain:", "Goals": "Goals", "The cloud library could not load. Check your internet and reload the page.": "Cloud library load nahi hui. Internet check karo aur page reload karo.", "☁ cloud library not loaded": "☁ cloud library load nahi hui", "Mock test analysis": "Mock test ka analysis", "Analyse": "Analyse karo", "Analyse this mock": "Is mock ka analysis karo", "Save analysis": "Analysis save karo", "Close": "Band karo", "Minutes taken": "Kitne minute lage", "Tap Analyse on a mock above and enter where you lost marks. The app will show your biggest leak.": "Upar kisi mock par Analyse dabao aur batao marks kahan gaye. App aapki sabse badi leak dikhayega.", "Re-learn the concept from your book, then solve 5 questions on it.": "Concept book se dobara padho, phir us par 5 sawal solve karo.", "Do 10 calculation-only questions daily and check each step.": "Roz 10 sirf calculation wale sawal karo aur har step check karo.", "Re-read the question twice and underline what is asked before you answer.": "Jawab se pehle sawal do baar padho aur jo poocha hai usse underline karo.", "Practise with a timer: set a time limit for every question.": "Timer ke saath practice karo: har sawal ka time limit rakho.", "Make formula and section cards (Log tab) and revise them daily.": "Formula aur section cards banao (Log tab) aur roz revise karo.", "Badges": "Badges", "First step": "Pehla kadam", "Log your first study session": "Apna pehla study session log karo", "7-day streak": "7 din ki streak", "Study 7 days in a row": "Lagatar 7 din padho", "30-day streak": "30 din ki streak", "Study 30 days in a row": "Lagatar 30 din padho", "50 hours": "50 ghante", "Log 50 hours": "50 ghante log karo", "100 hours": "100 ghante", "Log 100 hours": "100 ghante log karo", "250 hours": "250 ghante", "Log 250 hours": "250 ghante log karo", "First chapter": "Pehla chapter", "Finish one chapter or unit": "Ek chapter ya unit khatam karo", "25 chapters": "25 chapters", "Finish 25 chapters or units": "25 chapters ya units khatam karo", "100 chapters": "100 chapters", "Finish 100 chapters or units": "100 chapters ya units khatam karo", "Mock starter": "Mock shuruaat", "Add your first mock score": "Apna pehla mock score add karo", "Mock regular": "Mock regular", "Add 5 mock scores": "5 mock scores add karo", "Mistake fixer": "Galti sudharne wala", "Fix 10 mistakes for good": "10 galtiyan hamesha ke liye theek karo", "Card maker": "Card banane wala", "Make 20 flash cards": "20 flash cards banao", "Today’s study goal": "Aaj ka study goal", "Daily goal done. Well done.": "Daily goal poora. Shabaash.", "Take care of yourself": "Apna khayal rakho", "Rest and sleep are part of the plan. A lighter day today will help you study better tomorrow.": "Rest aur neend plan ka hissa hain. Aaj ka halka din kal ki padhai behtar karega.", "Make today a light day": "Aaj ko halka din banao", "I am fine": "Main theek hu", "Light day set: half the hours today": "Halka din set: aaj aadhe ghante", "Study material links": "Study material ke links", "Save link": "Link save karo", "Save your lecture, PDF or notes links here. They also show on the timer while you study that paper.": "Apne lecture, PDF ya notes ke links yahan save karo. Us paper ko padhte waqt timer par bhi dikhenge.", "PH:Title (example: AS 10 lecture)": "PH:Title (jaise: AS 10 lecture)", "Link saved": "Link save ho gaya", "Enter a link that starts with https://": "https:// se shuru hone wala link daalo", "Flash cards due:": "Flash cards due:", "Show answer": "Jawab dikhao", "I knew it": "Mujhe aata tha", "Did not know": "Nahi aata tha", "Formula and section cards": "Formula aur section cards", "Save card": "Card save karo", "Make 5 cards with AI": "AI se 5 cards banao", "Make cards with AI (needs your cloud account)": "AI se cards banao (cloud account chahiye)", "PH:Front (question or term)": "PH:Front (sawal ya term)", "PH:Back (answer, formula or section)": "PH:Peeche (jawab, formula ya section)", "PH:Topic, example: AS 10 recognition and measurement": "PH:Topic, jaise: AS 10 recognition aur measurement", "Card saved": "Card save ho gaya", "Fill both the front and the back": "Front aur back dono bharo", "Type a topic first": "Pehle topic likho", "The AI answer could not be read. Add the cards by hand.": "AI ka jawab padha nahi ja saka. Cards haath se add karo.", "Remembered": "Yaad tha", "Half": "Aadha", "Forgot": "Bhool gaya", "Revision done, you remember about half": "Revision ho gaya, aadha yaad hai", "Your material:": "Aapka material:", "Average by paper:": "Paper ke hisaab se average:", "Biggest leak:": "Sabse badi leak:", "Mock and practice phase": "Mock aur practice phase", "Revision phase": "Revision phase", "Most time": "Sabse zyada time", "Nothing pending.": "Kuch baki nahi.", "Practice tracker": "Practice tracker", "Notifications": "Notifications", "Sign in to your cloud account to use notifications.": "Notifications ke liye apne cloud account me sign in karo.", "This browser cannot show notifications. On iPhone, first add the app to your Home Screen (Share, then Add to Home Screen) and open it from there.": "Ye browser notifications nahi dikha sakta. iPhone par pehle app ko Home Screen par add karo (Share, phir Add to Home Screen) aur wahin se kholo.", "Notifications are blocked for this app. Allow them in your browser or phone settings, then come back.": "Is app ke liye notifications block hain. Browser ya phone settings me allow karo, phir wapas aao.", "Get a daily study reminder, partner nudges and group messages, even when the app is closed.": "Roz study reminder aur partner nudges pao, app band ho tab bhi.", "Turn on notifications": "Notifications chalu karo", "Daily study reminder": "Roz ka study reminder", "Show partner nudges and group messages as notifications": "Partner nudges notification ki tarah dikhao", "Send test": "Test bhejo", "Turn off": "Band karo", "Let my connected partners send me nudges": "Mere connected partners ko mujhe nudge bhejne do", "Nudges": "Nudges", "Got it": "Samajh gaya", "Send nudge": "Nudge bhejo", "Study time? Let's go.": "Padhai ka time? Chalo shuru karein.", "Did you study today?": "Aaj padhai ki?", "Proud of you. Keep going.": "Tum par garv hai. Lage raho.", "Let's do a study session together.": "Chalo saath me ek study session karein.", "Study groups": "Study groups", "Members of a group see only your name, last-7-day hours, streak and whether you studied today, plus anything you choose to share here (a session topic, challenge hours, links). Nothing else. Up to 12 people, and you can be in 3 groups.": "Group ke members sirf aapka naam, pichle 7 din ke ghante, streak aur aaj padha ya nahi, ye dekhte hain. Aur kuch nahi. 12 log tak, aur aap 3 groups me ho sakte ho.", "PH:New group name": "PH:Naye group ka naam", "Create group": "Group banao", "PH:Group code": "PH:Group code", "Join group": "Group join karo", "Copy code": "Code copy karo", "Leave": "Chhodo", "Loading…": "Load ho raha hai…", "7 days": "7 din", " (you)": " (aap)", "Notifications on": "Notifications chalu", "Notifications off": "Notifications band", "Sent": "Bhej diya", "Code copied": "Code copy ho gaya", "Type a group name": "Group ka naam likho", "Type the group code": "Group code likho", "Leave this group?": "Ye group chhodna hai?", "This browser cannot show notifications.": "Ye browser notifications nahi dikha sakta.", "Notifications are blocked. Allow them in your browser or phone settings for this app.": "Notifications block hain. Is app ke liye browser ya phone settings me allow karo.", "Notification keys are not set up yet. Follow SETUP_BATCH3 first.": "Notification keys abhi set nahi hain. Pehle SETUP_BATCH3 follow karo.", "The notification function is not reachable. Deploy send-push first.": "Notification function nahi mil raha. Pehle send-push deploy karo.", "Just these 3 today": "Aaj sirf ye 3 kaam", "Show the full day": "Poora din dikhao", "Hide the rest": "Baaki chhupao", "Start timer": "Timer shuru karo", "Retest old mistakes": "Purani galtiyon ka retest", "Revise due chapters": "Due chapters revise karo", "Log tab, Mistake notebook": "Log tab, Galti notebook", "Revisions due, below": "Revisions due, neeche dekho", "Finish these and today is a good day.": "Ye ho gaye to aaj ka din achha hai.", "A timer is already running": "Timer pehle se chal raha hai", "Average mock score": "Average mock score", "Next week: one thing to fix": "Agle hafte ek cheez theek karni hai", "Log your first study session today.": "Aaj apna pehla study session log karo.", "Add 30 minutes on each study day next week, or lower the weekly goal to a number you can keep.": "Agle hafte har study din 30 minute badhao, ya weekly goal itna rakho jo aap nibha sako.", "Write one timed paper next week and analyse it.": "Agle hafte ek timed paper likho aur uska analysis karo.", "Keep the same pace.": "Yahi raftaar rakho.", "Your weekly report is ready": "Aapka weekly report ready hai", "See how the week went and the one thing to fix next week.": "Dekho hafta kaisa gaya aur agle hafte kya theek karna hai.", "Open report": "Report kholo", "Important chapters (from past papers)": "Important chapters (purane papers se)", "Open an old ICAI paper, count the marks each chapter carried and add them here. Add every paper you check. Chapters with the most marks get a star and come first in your tick list.": "Purana ICAI paper kholo, dekho har chapter ke kitne marks the aur yahan daalo. Jitne paper dekho sab jodo. Sabse zyada marks wale chapters par star lagta hai aur tick list me pehle aate hain.", "Chapter": "Chapter", "Marks asked": "Poocha gaya marks", "Share": "Hissa", "Most important:": "Sabse zaroori:", "Paper writing practice": "Paper likhne ki practice", "Paper finished": "Paper khatam", "Enter the marks you would give yourself, or leave it empty.": "Apne aap ko jitne marks doge wo daalo, ya khali chhodo.", "Save paper": "Paper save karo", "Paper time left": "Paper ka time bacha", "Next question": "Agla sawal", "Last question done": "Aakhri sawal ho gaya", "Finish paper": "Paper khatam karo", "Each question gets time in proportion to its marks. The clock turns red when you cross it.": "Har sawal ko uske marks ke hisaab se time milta hai. Time paar karte hi clock laal ho jata hai.", "Write a full paper against the clock. The app gives every question its share of the time and tells you where you ran over.": "Poora paper clock ke saath likho. App har sawal ko uska time deta hai aur batata hai kahan time zyada laga.", "Total minutes": "Kul minute", "Marks of each question, separated by commas": "Har sawal ke marks, comma se alag karke", "Start timed paper": "Timed paper shuru karo", "On time": "Time par", "Paper practice is running": "Paper practice chal rahi hai", "Your timed paper is still on.": "Aapka timed paper abhi chal raha hai.", "Open paper practice": "Paper practice kholo", "Time for this question is over. Move on.": "Is sawal ka time khatam. Aage badho.", "Check the paper, the minutes (20 to 300) and the marks list": "Paper, minute (20 se 300) aur marks ki list check karo", "Discard this paper?": "Ye paper hata dein?", "Paper saved": "Paper save ho gaya", "You kept time on every question.": "Aapne har sawal par time rakha.", "Exam checklist": "Exam checklist", "Exam form filled and fee paid": "Exam form bhara aur fee di", "Admit card downloaded and printed": "Admit card download aur print", "ID proof ready": "ID proof ready", "Exam centre address and route checked": "Exam centre ka pata aur raasta dekh liya", "Pens, pencil and ruler packed": "Pen, pencil aur ruler rakh liye", "Water and a light snack packed": "Paani aur halka snack rakh liya", "Plan to sleep well the night before": "Pichli raat achhi neend ka plan", "Sleep matters more than one extra hour.": "Neend ek extra ghante se zyada zaroori hai.", "You are offline. Everything is saved on this device and will sync when the internet is back.": "Aap offline ho. Sab kuch is device par save hai aur internet aate hi sync ho jayega.", "Back up your data": "Apna data backup karo", "You have never made a backup.": "Aapne kabhi backup nahi banaya.", "Your data lives only in this browser. One tap saves it to a file you can keep on WhatsApp or Drive.": "Aapka data sirf is browser me hai. Ek tap me file ban jati hai jo WhatsApp ya Drive me rakh sakte ho.", "Back up now": "Abhi backup karo", "Later": "Baad me", "Back up and share": "Backup karo aur share karo", "Shared goal for today": "Aaj ka shared goal", "You": "Aap", "Set the goal for tomorrow": "Kal ka goal set karo", "Pick one hours goal together tonight. In the morning you both see how it is going.": "Aaj raat saath me ghanton ka ek goal chuno. Subah dono dekhoge kaisa chal raha hai.", "Open Partner tab": "Partner tab kholo", "The goal for tomorrow is set. You will both see it on the Today tab.": "Kal ka goal set hai. Dono ko Aaj tab par dikhega.", "Goal for tomorrow (hours each)": "Kal ka goal (har ek ke ghante)", "Set goal": "Goal set karo", "Choose 1 to 16 hours": "1 se 16 ghante chuno", "Goal set for tomorrow": "Kal ka goal set ho gaya", "Help": "Madad", "How is my daily plan made?": "Mera daily plan kaise banta hai?", "The app looks at your exam date, the hours you can give, your past marks, mock scores and how much of each paper is left. Weak papers get more time. Change the hours any time in Settings.": "App aapki exam date, aapke ghante, purane marks, mock scores aur har paper me kitna bacha hai ye dekhta hai. Kamzor papers ko zyada time milta hai. Ghante Settings me kabhi bhi badal sakte ho.", "Why can I not tick a chapter?": "Chapter tick kyu nahi ho raha?", "A chapter is ticked only after you study it with the timer for enough minutes. This keeps your progress honest. You can switch this off in Settings.": "Chapter tabhi tick hota hai jab aap timer ke saath kaafi minute padh lo. Isse progress sachchi rehti hai. Settings me ise band kar sakte ho.", "What does the timer do?": "Timer kya karta hai?", "It counts only the time you really study. If you leave the app for more than 10 seconds it pauses and says Focus broken.": "Ye sirf asli padhai ka time ginta hai. App 10 second se zyada chhodoge to ruk jata hai aur Focus broken likhta hai.", "What can my partner see?": "Mera partner kya dekh sakta hai?", "Only what you switch on in the Partner tab. All switches start OFF. Notes, mistakes and anything private are never shared.": "Sirf wahi jo aap Partner tab me on karo. Sab switch pehle OFF hote hain. Notes, galtiyan aur private cheezein kabhi share nahi hoti.", "Where is my data kept?": "Mera data kahan rehta hai?", "On this phone or browser. If you sign in to the cloud account, a copy is also saved there so you can use another device. Back up regularly.": "Is phone ya browser me. Cloud account me sign in karo to ek copy wahan bhi save hoti hai taaki dusre device par chala sako. Backup regular karo.", "How do I get reminders?": "Reminder kaise aayenge?", "Settings, then Notifications, then turn them on. On iPhone, first add the app to your Home Screen.": "Settings me Notifications me jao aur chalu karo. iPhone par pehle app ko Home Screen par add karo.", "About and privacy": "App ke baare me aur privacy", "Studify CA is a free study planner for CA Foundation, Intermediate and Final. It is not an ICAI product. Chapter lists and exam dates can be wrong, so always confirm on icai.org.": "Studify CA, CA Foundation, Intermediate aur Final ke liye free study planner hai. Ye ICAI ka product nahi hai. Chapter list aur exam dates galat ho sakti hain, isliye icai.org par zaroor confirm karo.", "We do not sell or show your data to anyone. Your study data stays on your device unless you sign in. If you share with a partner or a group, only the items you switch on are visible.": "Hum aapka data kisi ko bechte ya dikhate nahi. Sign in na karo to padhai ka data aapke device par hi rehta hai. Partner ya group ke saath share karo to sirf wahi cheezein dikhti hain jo aap on karo.", "Report a problem": "Problem batao", "Something not working? Copy a short report and send it to the person who gave you this app.": "Kuch kaam nahi kar raha? Ek chhoti report copy karo aur jisne ye app diya use bhej do.", "Copy problem report": "Problem report copy karo", "Copied. Send it with a screenshot.": "Copy ho gaya. Screenshot ke saath bhejo.", "Install the app": "App install karo", "Opens like a normal app, works offline and can send reminders.": "Normal app ki tarah khulta hai, offline chalta hai aur reminder bhej sakta hai.", "Install": "Install karo", "Text size": "Text ka size", "Normal": "Normal", "Large": "Bada", "ICAI updates": "ICAI ke updates", "For your level and the levels just below and above it.": "Aapke level aur uske ek neeche-upar ke levels ke liye.", "CA Foundation September 2026 result": "CA Foundation September 2026 ka result", "Reported date: 6 Nov 2026. Check caresults.icai.org on the day.": "Bataayi gayi date: 6 Nov 2026. Us din caresults.icai.org par dekho.", "CA Intermediate September 2026 result declared": "CA Intermediate September 2026 ka result aa gaya", "Reported as declared on 22 Oct 2026.": "22 Oct 2026 ko aaya bataya gaya.", "Taken from news sites and the ICAI schedule saved in this app, so it can be late or wrong. Always confirm on icai.org.": "Ye news sites aur app me saved ICAI schedule se liya gaya hai, isliye late ya galat ho sakta hai. Hamesha icai.org par confirm karo.", "Fill automatically with AI": "AI se apne aap bharo", "Copy the text of one old ICAI question paper from the PDF and paste it here. The AI reads each question, picks the chapter and counts the marks. You check the result before it is saved. Needs sign in. Use one paper at a time.": "Ek purane ICAI question paper ka text PDF se copy karke yahan paste karo. AI har sawal padhkar chapter chunta hai aur marks ginta hai. Save hone se pehle aap result check karoge. Sign in chahiye. Ek baar me ek hi paper.", "PH:Paste the question paper text here": "PH:Question paper ka text yahan paste karo", "Read the paper": "Paper padho", "Reading the paper...": "Paper padh raha hai...", "Check this before you add it": "Jodne se pehle ise check karo", "The AI can make mistakes. If the numbers look wrong, discard them and add the marks by hand.": "AI galti kar sakta hai. Numbers galat lagein to hata do aur marks haath se daalo.", "Add these marks": "Ye marks jodo", "Paste the full text of the question paper": "Question paper ka poora text paste karo", "Marks added": "Marks jud gaye", "The AI function is not reachable. Has it been deployed?": "AI function nahi mil raha. Kya deploy hua hai?", "The AI answer could not be read. Try again, or add the marks by hand.": "AI ka jawab padha nahi ja saka. Dobara try karo ya marks haath se daalo.", "Latest news from news sites": "News sites ki taaza khabarein", "Headlines from news sites, not from ICAI. Open the link and confirm on icai.org.": "Ye news sites ki headlines hain, ICAI ki nahi. Link kholo aur icai.org par confirm karo.", "Dates are taken from news sites and the ICAI schedule saved in this app, so they can be late or wrong. Always confirm on icai.org.": "Dates news sites aur app me saved ICAI schedule se li gayi hain, isliye late ya galat ho sakti hain. Hamesha icai.org par confirm karo.", "Upload the paper (PDF or photo/scan)": "Paper upload karo (PDF ya photo/scan)", "One old ICAI paper. PDF or clear photos of each page. Max about 4 MB in total.": "Ek purana ICAI paper. PDF ya har page ki saaf photo. Total max lagbhag 4 MB.", "Read the file": "File padho", "Or copy the text of one old ICAI question paper from the PDF and paste it here. The AI reads each question, picks the chapter and counts the marks. You check the result before it is saved. Needs sign in. Use one paper at a time.": "Ya PDF se ek purane ICAI paper ka text copy karke yahan paste karo. AI har question padhkar chapter chunta hai aur marks ginta hai. Save hone se pehle tum result check karoge. Sign in chahiye. Ek baar me ek paper.", "Choose a PDF or photo first": "Pehle PDF ya photo chuno", "Choose at most 6 files": "Maximum 6 files chuno", "Only PDF, JPG, PNG or WEBP files": "Sirf PDF, JPG, PNG ya WEBP files", "Files are too big (max about 4 MB in total). Use fewer pages or a smaller PDF.": "Files bahut badi hain (total max lagbhag 4 MB). Kam pages ya chhota PDF use karo.", "The file reader is not reachable. Has paper-read been deployed?": "File reader nahi mil raha. Kya paper-read deploy hua hai?", "The file could not be read properly. Try a clearer file, or paste the text.": "File theek se padhi nahi gayi. Saaf file try karo ya text paste karo.", "A file could not be read": "Ek file padhi nahi ja saki", "🔒 AI tutor (locked for now)": "🔒 AI tutor (abhi locked)", "The AI tutor will open for everyone when we cross 500 users. Until then you can use everything else in the app: plan, timer, revision, papers, partner.": "AI tutor sabke liye tab khulega jab hum 500 users cross karenge. Tab tak baaki sab app me use karo: plan, timer, revision, papers, partner.", "Users so far: ": "Abhi tak users: ", "Share the app with your friends to open it sooner.": "App dosto ko share karo, jaldi khulega.", "No checked papers for this subject yet. They are added by the admin. You can also add marks yourself below.": "Is subject ke abhi koi checked papers nahi hain. Admin unhe add karta hai. Neeche tum khud bhi marks add kar sakte ho.", "Your extra marks": "Tumhare extra marks", "ICAI registration number": "ICAI registration number", "Not available right now. Try again later.": "Abhi available nahi hai. Baad me try karo.", "✓ Verified": "✓ Verified", "Waiting for admin to verify": "Admin ke verify karne ka intezaar", "You can use the app while you wait. Send the admin a screenshot of your ICAI student ID page (without your password) to get verified faster.": "Intezaar me bhi app use kar sakte ho. Jaldi verify hone ke liye admin ko apne ICAI student ID page ka screenshot bhejo (password ke bina).", "Change number": "Number badlo", "Registration number": "Registration number", "Name as on your ICAI ID": "ICAI ID par jo naam hai", "One number works for one account only. Never type your ICAI password anywhere in this app. It never asks for it.": "Ek number sirf ek account par chalta hai. Is app me kabhi apna ICAI password mat likhna. App ye kabhi nahi maangta.", "Wrong format. Example: CROXXXXXXX": "Format galat hai. Example: CROXXXXXXX", "Could not save. Has the v11 SQL been run?": "Save nahi hua. Kya v11 SQL chala hai?", "Could not save": "Save nahi hua", "This number is already used by another account. If it is yours, contact the admin.": "Ye number kisi aur account me use ho raha hai. Agar ye tumhara hai to admin se baat karo.", "Your number is already verified. Ask the admin to change it.": "Tumhara number verify ho chuka hai. Badalne ke liye admin se kaho.", "Central region": "Central region", "Eastern region": "Eastern region", "Northern region": "Northern region", "Southern region": "Southern region", "Western region": "Western region", "Add your ICAI registration number": "Apna ICAI registration number daalo", "One number = one account. Needed for Partner, groups and the leaderboard.": "Ek number = ek account. Partner, groups aur leaderboard ke liye zaroori.", "Add it now": "Abhi daalo", "First add your ICAI registration number. One number = one account.": "Pehle apna ICAI registration number daalo. Ek number = ek account.", "Your playlist got the vibe. Studify gets the grades.": "Playlist ne vibe di. Studify grades dilata hai.", "Study with vibe.": "Vibe ke saath padho.", "Past papers library (PDF)": "Purane papers ki library (PDF)", "Sign in (Settings → Cloud account) to see past papers, MTPs and RTPs.": "Purane papers, MTP aur RTP dekhne ke liye sign in karo (Settings → Cloud account).", "Only for students with a verified ICAI number. Add your number in Settings. The admin verifies it.": "Sirf verified ICAI number wale students ke liye. Settings me apna number daalo. Admin use verify karega.", "Question papers (PYQ), MTPs and RTPs collected from ICAI. Source: ICAI. Check the latest on icai.org.": "Question papers (PYQ), MTP aur RTP jo ICAI se liye gaye hain. Source: ICAI. Latest icai.org par check karo.", "All types": "Saare types", "Download": "Download", "No files here yet. More are added regularly.": "Yahan abhi koi file nahi hai. Aur files regular add hoti hain.", "Could not open the file": "File khul nahi saki", "Email support": "Support ko email karo", "About": "App ke baare me", "Privacy and your data": "Privacy aur tumhara data", "What we keep: your study plan and progress stay on your device. If you sign in, a copy is saved in your cloud account so it syncs between your devices.": "Hum kya rakhte hain: tumhara study plan aur progress tumhare device par rehta hai. Sign in karoge to ek copy cloud account me save hoti hai taaki devices me sync ho.", "Your ICAI registration number, name and email are seen only by the admins, to verify you. Partners and group members see only what you switch on. We do not sell your data and show no ads.": "Tumhara ICAI registration number, naam aur email sirf admins dekhte hain, verify karne ke liye. Partner aur group members wahi dekhte hain jo tum on karte ho. Hum data bechte nahi aur koi ads nahi dikhate.", "We never ask for your ICAI password. This app is free, is not an ICAI product, and is provided as it is. Dates, chapter lists and papers can be wrong, so confirm on icai.org.": "Hum tumhara ICAI password kabhi nahi maangte. Ye app free hai, ICAI ka product nahi hai aur jaisa hai waisa diya gaya hai. Dates, chapter lists aur papers galat ho sakte hain, isliye icai.org par confirm karo.", "Delete my account and cloud data": "Mera account aur cloud data delete karo", "This removes your account, your ICAI number, your partner links, your groups and everything saved in the cloud. It cannot be undone. Your data on this device stays until you delete it below.": "Isse tumhara account, ICAI number, partner links, groups aur cloud me saved sab kuch hat jata hai. Ye wapas nahi ho sakta. Is device ka data tab tak rehta hai jab tak tum neeche se delete na karo.", "Type DELETE to confirm": "Confirm karne ke liye DELETE likho", "Delete my account": "Mera account delete karo", "Type DELETE in capital letters to confirm.": "Confirm karne ke liye capital letters me DELETE likho.", "Could not delete. Has the v1 SQL been run?": "Delete nahi hua. Kya v1 SQL chala hai?", "Could not delete": "Delete nahi hua", "Could not delete. Try again.": "Delete nahi hua. Dobara try karo.", "The owner account cannot be deleted here. Move ownership to another admin first.": "Owner account yahan se delete nahi ho sakta. Pehle ownership kisi aur admin ko do.", "Delete data on this device": "Is device ka data delete karo", "Removes all profiles and progress saved in this browser. Export a backup first if you want to keep it.": "Is browser me saved saare profiles aur progress hat jate hain. Rakhna ho to pehle backup export karo.", "Your account and cloud data were deleted": "Tumhara account aur cloud data delete ho gaya", "Deleted from this device": "Is device se delete ho gaya", "Feedback and problems": "Feedback aur problems", "Found a bug or have an idea? Tell us. We read every message.": "Koi bug mila ya idea hai? Batao. Hum har message padhte hain.", "What is it about?": "Ye kis baare me hai?", "Something is not working": "Kuch kaam nahi kar raha", "An idea or a feature I want": "Koi idea ya feature jo chahiye", "Something else": "Kuch aur", "Your message": "Tumhara message", "PH:Write here (max 1000 characters)": "PH:Yahan likho (max 1000 characters)", "Send feedback": "Feedback bhejo", "Sending...": "Bhej raha hai...", "Sign in (Settings → Cloud account) to send feedback from inside the app. You can also email us below.": "App ke andar se feedback bhejne ke liye sign in karo (Settings → Cloud account). Neeche email bhi kar sakte ho.", "Write a few words first": "Pehle kuch shabd likho", "Thank you! We read every message.": "Shukriya! Hum har message padhte hain.", "Could not send. Has the v1 SQL been run?": "Bhej nahi paye. Kya v1 SQL chala hai?", "Could not send": "Bhej nahi paye", "Write a few words (5 to 1000 characters)": "Kuch shabd likho (5 se 1000 characters)", "You sent a lot of feedback today. Please try again tomorrow.": "Aaj tumne bahut feedback bheja. Kal dobara try karo."}, "hi": {"Today": "आज", "Papers": "पेपर", "Results": "रिज़ल्ट", "Plan": "योजना", "Log": "लॉग", "AI": "AI", "Partner": "पार्टनर", "Settings": "सेटिंग्स", "Save": "सेव करें", "Cancel": "रद्द करें", "Delete": "हटाएँ", "Edit": "बदलें", "Done": "हो गया", "✓ Done": "✓ हो गया", "Start": "शुरू करें", "Add": "जोड़ें", "Choose": "चुनें", "Resume": "फिर शुरू करें", "Discard": "हटाएँ", "Stop and log": "रोकें और लॉग करें", "Today’s plan": "आज की योजना", "Name": "नाम", "Your name": "आपका नाम", "Level": "स्तर", "Paper": "पेपर", "Attempt": "अटेम्प्ट", "Dates": "तारीखें", "Phase": "चरण", "Hrs": "घंटे", "Wk": "सप्ताह", "Monday": "सोमवार", "Tuesday": "मंगलवार", "Wednesday": "बुधवार", "Thursday": "गुरुवार", "Friday": "शुक्रवार", "Saturday": "शनिवार", "Sunday": "रविवार", "learn": "पढ़ाई", "revise": "दोहराई", "mock": "मॉक", "Learning phase": "पढ़ाई का चरण", "CA Foundation": "CA फ़ाउंडेशन", "CA Intermediate": "CA इंटरमीडिएट", "CA Final": "CA फ़ाइनल", "Foundation": "फ़ाउंडेशन", "Intermediate": "इंटरमीडिएट", "Final": "फ़ाइनल", "Group 1": "ग्रुप 1", "Group 2": "ग्रुप 2", "Create your plan": "अपनी योजना बनाएँ", "Create my plan": "मेरी योजना बनाएँ", "Everything is saved only in this browser on this device. Your partner can open the same link on her own phone or laptop and make her own profile.": "सब कुछ सिर्फ़ इसी डिवाइस के ब्राउज़र में सेव होता है। आपका पार्टनर वही लिंक अपने फ़ोन या लैपटॉप पर खोलकर अपना प्रोफ़ाइल बना सकता है।", "Which group(s) are you preparing for?": "आप किस ग्रुप की तैयारी कर रहे हैं?", "Exam attempt you are preparing for": "किस अटेम्प्ट की तैयारी कर रहे हैं", "Exam start date": "परीक्षा शुरू होने की तारीख", "Study hours per day you can really give": "रोज़ कितने घंटे सच में दे सकते हैं", "Weekly rest day": "साप्ताहिक छुट्टी का दिन", "No rest day": "कोई छुट्टी नहीं", "How are you joining Intermediate?": "इंटरमीडिएट में कैसे आ रहे हैं?", "I passed Foundation": "मैंने फ़ाउंडेशन पास किया", "Direct entry (graduate)": "डायरेक्ट एंट्री (ग्रेजुएट)", "Your graduation": "आपकी ग्रेजुएशन", "Commerce graduate / PG": "कॉमर्स ग्रेजुएट / PG", "Other graduate / PG": "अन्य ग्रेजुएट / PG", "CS / CMA qualified": "CS / CMA उत्तीर्ण", "Not a graduate": "ग्रेजुएट नहीं हूँ", "Graduation (for direct entry)": "ग्रेजुएशन (डायरेक्ट एंट्री के लिए)", "PH:Graduation marks %": "PH:ग्रेजुएशन के अंक %", "PH:Marks %": "PH:अंक %", "PH:Name": "PH:नाम", "PH:Score": "PH:स्कोर", "I have passed both groups of Intermediate": "मैंने इंटरमीडिएट के दोनों ग्रुप पास किए हैं", "Intermediate opens after you pass Foundation. Add your Foundation attempt marks below, or choose Direct entry if you are a graduate.": "फ़ाउंडेशन पास करने के बाद इंटरमीडिएट खुलेगा। नीचे अपने फ़ाउंडेशन अटेम्प्ट के अंक डालें, या ग्रेजुएट हों तो डायरेक्ट एंट्री चुनें।", "Final opens after you pass both Intermediate groups. Add your Intermediate marks below or tick the box.": "फ़ाइनल तब खुलेगा जब इंटरमीडिएट के दोनों ग्रुप पास हों। नीचे इंटरमीडिएट के अंक डालें या बॉक्स टिक करें।", "Already attempted an exam? Create the plan first, then enter your marks in": "पहले परीक्षा दे चुके हैं? पहले योजना बनाएँ, फिर अपने अंक यहाँ डालें:", "1. Enter your past marks in": "1. अपने पिछले अंक यहाँ डालें:", ". The app will adjust the plan.": ". ऐप योजना को अपने आप ठीक कर देगा।", "Add an attempt": "एक अटेम्प्ट जोड़ें", "Add this attempt": "यह अटेम्प्ट जोड़ें", "None added yet.": "अभी कोई नहीं जोड़ा गया।", "CA Foundation attempts you already gave (add every attempt, passed or failed)": "CA फ़ाउंडेशन के जो अटेम्प्ट दे चुके हैं (हर अटेम्प्ट जोड़ें, पास या फ़ेल)", "CA Intermediate attempts you already gave (add every attempt, passed or failed)": "CA इंटरमीडिएट के जो अटेम्प्ट दे चुके हैं (हर अटेम्प्ट जोड़ें, पास या फ़ेल)", "Hi Student": "नमस्ते", "Study streak": "अध्ययन स्ट्रीक", "Streak": "स्ट्रीक", "This week": "इस सप्ताह", "Last week": "पिछला सप्ताह", "Study timer": "स्टडी टाइमर", "Any chapter": "कोई भी चapter", "Stop starting new things. Revise, practise and fix mistakes.": "नई चीज़ें शुरू करना बंद करें। दोहराएँ, अभ्यास करें और गलतियाँ सुधारें।", "Revisions due today": "आज के रिवीज़न", "Mock tests in the last 14 days": "पिछले 14 दिनों के मॉक टेस्ट", "Mistakes waiting for retest": "रीटेस्ट के लिए रुकी गलतियाँ", "Check: admit card, exam centre address, ID, pens, travel plan. Sleep matters more than one extra hour.": "जाँचें: एडमिट कार्ड, परीक्षा केंद्र का पता, ID, पेन, यात्रा योजना। एक अतिरिक्त घंटे से ज़्यादा नींद ज़रूरी है।", "Get back on track": "वापस पटरी पर आएँ", "See attempt options": "अटेम्प्ट के विकल्प देखें", "The plan already rebalances every day from what you have really logged.": "योजना रोज़ आपके असली लॉग के हिसाब से खुद संतुलित होती है।", "Retest these mistakes": "इन गलतियों का रीटेस्ट करें", "Solve each again without looking at the answer.": "हर एक को जवाब देखे बिना फिर से हल करें।", "Got it right": "सही किया", "Wrong again": "फिर गलत", "Which attempt should you give?": "कौन सा अटेम्प्ट देना चाहिए?", "This is only a suggestion from your syllabus left, daily hours and ICAI dates. You choose.": "यह सिर्फ़ एक सुझाव है (बचे सिलेबस, रोज़ के घंटों और ICAI तारीखों के आधार पर)। चुनाव आपका है।", "Realistic": "संभव", "Tight": "कसा हुआ", "Not enough time": "समय कम है", "Form closed": "फ़ॉर्म बंद", "Suggested": "सुझाया गया", "Your choice": "आपकी पसंद", "Behind": "पीछे", "On track": "सही रास्ते पर", "Tick what you finished": "जो पूरा किया उसे टिक करें", "and tick what you finished.": "और जो पूरा किया उसे टिक करें।", "Focus broken.": "फ़ोकस टूटा।", "You left the app, so the timer is paused. Tap Resume when you are back to studying.": "आप ऐप से बाहर चले गए, इसलिए टाइमर रुक गया। पढ़ाई पर लौटें तो फिर शुरू करें दबाएँ।", "Nothing due. When you mark a chapter Done in Papers, revisions are scheduled automatically.": "अभी कुछ बाकी नहीं। पेपर में अध्याय पूरा करते ही रिवीज़न अपने आप लग जाएँगे।", "Revision strategy by paper": "पेपर के अनुसार रिवीज़न रणनीति", "Exempt (60+ earlier). You do not appear for it. Revise it only if exemption will expire.": "छूट (पहले 60+ आए)। इस पेपर की परीक्षा नहीं देनी। छूट खत्म हो रही हो तभी दोहराएँ।", "Milestones": "मील के पत्थर", "Week by week": "सप्ताह के अनुसार", "Where the time goes": "समय कहाँ जाता है", "Learning phase ends / revision starts": "पढ़ाई खत्म / रिवीज़न शुरू", "Mock and practice phase starts": "मॉक और अभ्यास शुरू", "Exam starts": "परीक्षा शुरू", "Syllabus completion (at your pace)": "सिलेबस पूरा होने की तारीख (आपकी गति से)", "not before the exam": "परीक्षा से पहले नहीं", "The plan is recalculated from your logged hours every time you open the app, so missed days and early finishes automatically rebalance the weeks ahead. Weak papers (low last score) and Focus papers get more time.": "योजना हर बार ऐप खोलने पर आपके लॉग किए घंटों से दोबारा बनती है, इसलिए छूटे या जल्दी पूरे हुए दिन आगे के हफ़्तों में अपने आप संतुलित हो जाते हैं। कमज़ोर पेपर (कम पिछला स्कोर) और फ़ोकस पेपर को ज़्यादा समय मिलता है।", "You are behind. Options: raise daily hours, use your rest day, or lower the hours for a paper you already know well (Papers tab).": "आप पीछे हैं। विकल्प: रोज़ के घंटे बढ़ाएँ, छुट्टी का दिन इस्तेमाल करें, या जो पेपर अच्छे से आता है उसके घंटे घटाएँ (पेपर टैब)।", "What you need next": "आगे क्या चाहिए", "Plan next attempt": "अगला अटेम्प्ट प्लान करें", "Add attempt result": "अटेम्प्ट का रिज़ल्ट जोड़ें", "Attempt history": "अटेम्प्ट इतिहास", "Save result": "रिज़ल्ट सेव करें", "Marks out of 100 (leave blank if absent)": "अंक (100 में से, अनुपस्थित हों तो खाली छोड़ें)", "Not passed": "पास नहीं", "Passed": "पास", "Rule used: 40 marks in every paper and 50% in the group total. A paper with 60+ in an attempt where you sat every paper of that group but failed the group is exempt for the next 3 attempts. Exempted marks are counted as scored. Confirm with ICAI before relying on exact numbers.": "नियम: हर पेपर में 40 अंक और ग्रुप कुल में 50%। जिस अटेम्प्ट में ग्रुप के सभी पेपर दिए पर ग्रुप फ़ेल हुआ, उसमें जिस पेपर में 60+ आए वह अगले 3 अटेम्प्ट के लिए मुक्त। मुक्त अंक प्राप्त माने जाते हैं। सटीक संख्या पर भरोसा करने से पहले ICAI से पुष्टि करें।", "Log a study session": "पढ़ाई का सेशन लॉग करें", "Add mock / test score": "मॉक / टेस्ट स्कोर जोड़ें", "Pending work": "बाकी काम", "Mistake notebook": "गलतियों की कॉपी", "Recent sessions": "हाल के सेशन", "Save mistake": "गलती सेव करें", "PH:What went wrong and what is the right way?": "PH:क्या गलत हुआ और सही तरीका क्या है?", "Concept not clear": "कॉन्सेप्ट साफ़ नहीं", "Calculation error": "गणना की गलती", "Silly mistake": "लापरवाही की गलती", "Ran out of time": "समय खत्म हो गया", "Forgot formula / section": "सूत्र / धारा भूल गया", "Mistakes you note appear here. Each one comes back for a retest after 3, 7 and 21 days.": "जो गलतियाँ लिखेंगे यहाँ दिखेंगी। हर एक 3, 7 और 21 दिन बाद रीटेस्ट के लिए लौटेगी।", "Practice tracker (past papers, MTP, RTP)": "अभ्यास ट्रैकर (पिछले पेपर, MTP, RTP)", "Past papers": "पुराने पेपर", "MTP": "MTP", "RTP": "RTP", "Count each paper you solve fully. Download them from icai.org.": "जो पेपर पूरा हल करें उसकी गिनती बढ़ाएँ। पेपर icai.org से डाउनलोड करें।", "Session review": "सेशन समीक्षा", "Chapter (optional)": "अध्याय (वैकल्पिक)", "Minutes actually studied": "असल में कितने मिनट पढ़ा", "How well did you understand? (optional)": "कितना समझ आया? (वैकल्पिक)", "Mistakes or confusing points (optional)": "गलतियाँ या उलझन वाली बातें (वैकल्पिक)", "Pending work left (optional)": "बाकी काम (वैकल्पिक)", "I finished this chapter (schedule revisions)": "मैंने यह अध्याय पूरा किया (रिवीज़न लगाएँ)", "Save session": "सेशन सेव करें", "Profile settings": "प्रोफ़ाइल सेटिंग्स", "Save settings": "सेटिंग्स सेव करें", "Study hours per day": "रोज़ के पढ़ाई के घंटे", "Weekly goal (hours)": "साप्ताहिक लक्ष्य (घंटे)", "Target marks per paper (used to find weak papers)": "हर पेपर का लक्ष्य अंक (कमज़ोर पेपर पहचानने के लिए)", "Groups you are preparing for": "जिन ग्रुप की तैयारी कर रहे हैं", "A chapter can be ticked only after studying it with the timer": "अध्याय तभी टिक होगा जब टाइमर के साथ पढ़ा हो", "Level: CA Intermediate (when you pass it, the next level opens by itself on the Today tab)": "स्तर: CA इंटरमीडिएट (पास करते ही अगला स्तर आज टैब पर अपने आप खुलेगा)", "Language": "भाषा", "Daily reminder": "रोज़ का रिमाइंडर", "Download reminder": "रिमाइंडर डाउनलोड करें", "Adds a repeating study reminder to your phone calendar. Open the downloaded file and choose your calendar app.": "फ़ोन कैलेंडर में रोज़ दोहराने वाला पढ़ाई का रिमाइंडर जोड़ता है। डाउनलोड हुई फ़ाइल खोलें और अपना कैलेंडर ऐप चुनें।", "Share this app": "यह ऐप शेयर करें", "Share app link": "ऐप लिंक शेयर करें", "Send the link to friends. Each person signs up with their own email and gets their own plan.": "लिंक दोस्तों को भेजें। हर कोई अपने ईमेल से साइन अप करके अपनी योजना पाता है।", "Backup": "बैकअप", "Export backup": "बैकअप निर्यात करें", "Import backup": "बैकअप आयात करें", "Your data lives only in this browser. Export a backup file regularly and keep it safe. Importing adds profiles; it never overwrites existing ones.": "आपका डेटा सिर्फ़ इसी ब्राउज़र में है। बैकअप फ़ाइल नियमित निर्यात करके सुरक्षित रखें। आयात से प्रोफ़ाइल जुड़ते हैं, पुराने नहीं बदलते।", "Danger zone": "खतरे का क्षेत्र", "Delete this profile": "यह प्रोफ़ाइल हटाएँ", "Cloud account (sync + Partner)": "क्लाउड अकाउंट (सिंक + पार्टनर)", "Sync now": "अभी सिंक करें", "Sign out": "साइन आउट", "Disconnect": "डिस्कनेक्ट", "ICAI dates": "ICAI की तारीखें", "ICAI dates (admin)": "ICAI तारीखें (एडमिन)", "Check ICAI now": "अभी ICAI जाँचें", "Read dates from this text": "इस टेक्स्ट से तारीखें पढ़ें", "No dates waiting for approval.": "अनुमोदन के लिए कोई तारीख नहीं रुकी।", "Following the ICAI schedule automatically.": "ICAI कार्यक्रम अपने आप फ़ॉलो हो रहा है।", "Exam form:": "परीक्षा फ़ॉर्म:", "Always confirm on icai.org before acting.": "कुछ करने से पहले icai.org पर पुष्टि ज़रूर करें।", "Set from the ICAI schedule (first paper of your group). It will update by itself if ICAI changes it.": "ICAI कार्यक्रम से तय (आपके ग्रुप का पहला पेपर)। ICAI बदले तो अपने आप अपडेट होगा।", "ICAI has not announced this attempt yet, so this is an estimate. The app will fix it by itself when the date is published.": "ICAI ने यह अटेम्प्ट अभी घोषित नहीं किया, इसलिए यह अनुमान है। तारीख आते ही ऐप खुद ठीक कर देगा।", "ICAI has not published the Sep 2026 schedule in this app yet. Your exam date is an estimate and will be corrected automatically when it is added.": "ICAI का Sep 2026 कार्यक्रम अभी इस ऐप में नहीं है। परीक्षा तारीख अनुमान है, जुड़ते ही अपने आप सही हो जाएगी।", "Sign in to your cloud account first (Settings → Cloud account). The AI runs on your own Supabase project, so no key is ever kept in this page.": "पहले क्लाउड अकाउंट में साइन इन करें (सेटिंग्स → क्लाउड अकाउंट)। AI आपके अपने Supabase प्रोजेक्ट पर चलता है, इसलिए इस पेज में कोई कुंजी नहीं रखी जाती।", "Go to Settings": "सेटिंग्स पर जाएँ", "My CA journey": "मेरी CA यात्रा", "You are here": "आप यहाँ हैं", "Skipped (direct entry)": "छोड़ा (डायरेक्ट एंट्री)", "Locked until both Intermediate groups are passed": "इंटरमीडिएट के दोनों ग्रुप पास होने तक बंद", "Open": "खोलें", "Not on this level? Tap ＋ at the top and choose your level. Intermediate opens only after Foundation is passed, or by direct entry for graduates. Final opens after both Intermediate groups.": "इस स्तर पर नहीं हैं? ऊपर ＋ दबाएँ और अपना स्तर चुनें। इंटरमीडिएट फ़ाउंडेशन पास होने के बाद ही खुलता है, या ग्रेजुएट के लिए डायरेक्ट एंट्री से। फ़ाइनल दोनों इंटरमीडिएट ग्रुप के बाद।", "Earlier-level marks help the plan: related subjects you scored low in get more hours.": "पिछले स्तर के अंक योजना में मदद करते हैं: जिन संबंधित विषयों में कम अंक आए उन्हें ज़्यादा घंटे मिलते हैं।", "Show chapters": "अध्याय दिखाएँ", "Focus paper": "फ़ोकस पेपर", "Hours needed": "ज़रूरी घंटे", "Each unit or accounting standard is ticked on its own. Ticking schedules its revisions.": "हर यूनिट या अकाउंटिंग स्टैंडर्ड अलग से टिक होता है। टिक करते ही उसके रिवीज़न लग जाते हैं।", "Default hours are rough estimates: edit them to match your lecture hours. Starter chapter list compiled in Oct 2026 from public sources (Physics Wallah, Careers360, CA Test Series). It is not an official ICAI document. Check it against the ICAI syllabus and your study material. Final Paper 6 (Integrated Business Solutions) is a case-study paper with no fixed chapter list.": "डिफ़ॉल्ट घंटे मोटे अनुमान हैं: अपने लेक्चर घंटों के अनुसार बदलें। अध्याय सूची Oct 2026 में सार्वजनिक स्रोतों से बनी है (Physics Wallah, Careers360, CA Test Series)। यह ICAI का आधिकारिक दस्तावेज़ नहीं है। इसे ICAI सिलेबस और अपनी पढ़ाई सामग्री से मिलाएँ। फ़ाइनल पेपर 6 (इंटीग्रेटेड बिज़नेस सॉल्यूशंस) केस-स्टडी पेपर है, इसकी कोई तय अध्याय सूची नहीं।", "AI tutor": "AI ट्यूटर", "What do you want?": "आप क्या चाहते हैं?", "Answer my doubt": "मेरी शंका का जवाब दें", "Explain a topic": "एक विषय समझाएँ", "Give me practice questions": "अभ्यास प्रश्न दें", "Suggest how to study this week": "इस सप्ताह कैसे पढ़ें बताएँ", "Answer only from text I paste (from my material)": "सिर्फ़ मेरे पेस्ट किए टेक्स्ट से जवाब दें (मेरी सामग्री से)", "Your question or topic": "आपका प्रश्न या विषय", "Ask a doubt, get a topic explained, or get 5 practice questions. Up to 30 a day. Answers can be wrong: check important points in ICAI material.": "शंका पूछें, विषय समझाएँ, या 5 अभ्यास प्रश्न लें। रोज़ 30 तक। जवाब गलत हो सकते हैं: ज़रूरी बातें ICAI सामग्री से जाँचें।", "Paste text from your study material (up to 6000 characters)": "अपनी पढ़ाई सामग्री से टेक्स्ट पेस्ट करें (6000 अक्षर तक)", "The AI will use only this text. If the answer is not in it, it will say so.": "AI सिर्फ़ इसी टेक्स्ट का उपयोग करेगा। जवाब इसमें न हो तो वह बता देगा।", "Ask": "पूछें", "Sign in": "साइन इन", "Create account": "अकाउंट बनाएँ", "Signed in as": "साइन इन:", "Signed in": "साइन इन हो गया", "Password (min 6 characters)": "पासवर्ड (कम से कम 6 अक्षर)", "Not admin": "एडमिन नहीं", "You are the admin": "आप एडमिन हैं", "Changes sync automatically a few seconds after you make them. If you are offline, they are kept and sent later.": "बदलाव कुछ सेकंड बाद अपने आप सिंक हो जाते हैं। ऑफ़लाइन हों तो सेव रहते हैं और बाद में भेज दिए जाते हैं।", "Partner features need the free cloud account. Setting it up takes about 10 minutes, once.": "पार्टनर सुविधाओं के लिए मुफ़्त क्लाउड अकाउंट चाहिए। सेटअप में एक बार लगभग 10 मिनट लगते हैं।", "Open cloud setup": "क्लाउड सेटअप खोलें", "Invite a partner or friend": "पार्टनर या दोस्त को आमंत्रित करें", "Send invite": "आमंत्रण भेजें", "Invitation sent, waiting for a reply": "आमंत्रण भेज दिया, जवाब का इंतज़ार", "They need their own account (same app link). The invite shows up in their Partner tab.": "उनका अपना अकाउंट चाहिए (वही ऐप लिंक)। आमंत्रण उनके पार्टनर टैब में दिखेगा।", "If you accept, you can each choose what to share. Nothing is shared until you switch it on.": "स्वीकार करने पर दोनों चुन सकते हैं क्या साझा करना है। जब तक चालू न करें कुछ साझा नहीं होता।", "Your partner": "आपका पार्टनर", "Open Partner": "पार्टनर खोलें", "Leaderboard (last 7 days)": "लीडरबोर्ड (पिछले 7 दिन)", "Shared goals": "साझा लक्ष्य", "New shared goal": "नया साझा लक्ष्य", "No shared goals yet.": "अभी कोई साझा लक्ष्य नहीं।", "No connections yet.": "अभी कोई कनेक्शन नहीं।", "Profile you share with your partner": "जो प्रोफ़ाइल पार्टनर के साथ साझा करते हैं", "What you share with them": "आप उनके साथ क्या साझा करते हैं", "Sharing on": "साझा करना चालू", "Sharing off": "साझा करना बंद", "Overall progress": "कुल प्रगति", "Subject-wise progress": "विषय के अनुसार प्रगति", "Chapter completion": "अध्याय पूर्णता", "Study goals": "पढ़ाई के लक्ष्य", "Study time and streaks": "पढ़ाई का समय और स्ट्रीक", "Test and attempt results": "टेस्ट और अटेम्प्ट के परिणाम", "Revision status": "रिवीज़न स्थिति", "Shown automatically. Notes, mistakes and pending work are never shared.": "अपने आप दिखता है। नोट्स, गलतियाँ और बाकी काम कभी साझा नहीं होते।", "Your partner only sees what you switch on for her below. Notes, mistakes, pending work and anything private are never shared.": "पार्टनर सिर्फ़ वही देखता है जो आप नीचे चालू करते हैं। नोट्स, गलतियाँ, बाकी काम और निजी चीज़ें कभी साझा नहीं होतीं।", "You are not sharing anything right now, so they cannot see your progress.": "अभी आप कुछ साझा नहीं कर रहे, इसलिए वे आपकी प्रगति नहीं देख सकते।", "Nothing is shared yet. Ask them to open the app once so it syncs.": "अभी कुछ साझा नहीं हुआ। उनसे कहें ऐप एक बार खोलें ताकि सिंक हो।", "Compares study hours with everyone connected to you who has switched on “Study time and streaks”.": "उन सबके साथ पढ़ाई के घंटों की तुलना करता है जो आपसे जुड़े हैं और जिन्होंने “पढ़ाई का समय और स्ट्रीक” चालू किया है।", "Study hours (automatic)": "पढ़ाई के घंटे (अपने आप)", "Chapters completed (automatic)": "पूरे अध्याय (अपने आप)", "Chapters completed": "पूरे अध्याय", "Your number updates automatically from your logged": "आपकी संख्या आपके लॉग किए से अपने आप अपडेट होती है", "Most time on:": "सबसे ज़्यादा समय:", "Study this week:": "इस सप्ताह पढ़ाई:", "Share this report": "यह रिपोर्ट शेयर करें", "Weekly report": "साप्ताहिक रिपोर्ट", "Study time": "पढ़ाई का समय", "Mock tests": "मॉक टेस्ट", "Mock tests:": "मॉक टेस्ट:", "Chapters / units finished": "खत्म अध्याय / यूनिट", "Chapters/units finished:": "खत्म अध्याय/यूनिट:", "Last 6 weeks (hours logged vs weekly goal)": "पिछले 6 सप्ताह (लॉग घंटे बनाम साप्ताहिक लक्ष्य)", "Study streak:": "अध्ययन स्ट्रीक:", "Syllabus hours covered": "पूरे हुए सिलेबस घंटे", "Syllabus hours covered:": "पूरे हुए सिलेबस घंटे:", "Fix these first": "पहले इन्हें ठीक करें", "Based on your confidence ratings and the mistakes you note after sessions.": "आपकी कॉन्फ़िडेंस रेटिंग और सेशन के बाद लिखी गलतियों के आधार पर।", "Weak chapters:": "कमज़ोर अध्याय:", "Weakest now:": "अभी सबसे कमज़ोर:", "Getting started": "शुरुआत", "Got it, hide this": "समझ गया, इसे छिपाएँ", "2. Check chapters in": "2. अध्याय देखें:", "3. Each day open": "3. रोज़ खोलें:", "4. Add mock scores in": "4. मॉक स्कोर जोड़ें:", "5. Install the app: browser menu → Install app.": "5. ऐप इंस्टॉल करें: ब्राउज़र मेनू → Install app।", "Show all": "सब दिखाएँ", "Show fewer weeks": "कम सप्ताह दिखाएँ", "Hide chapters": "अध्याय छिपाएँ", "Add your own chapters (one per line)": "अपने अध्याय जोड़ें (हर पंक्ति में एक)", "No chapter list for this paper. Add your own below.": "इस पेपर की अध्याय सूची नहीं है। नीचे अपने जोड़ें।", "This is a case-study paper with no fixed chapter list. Add your own practice sets if you want to track them.": "यह केस-स्टडी पेपर है, इसकी कोई तय अध्याय सूची नहीं। ट्रैक करना हो तो अपने अभ्यास सेट जोड़ें।", "No study blocks today.": "आज कोई पढ़ाई ब्लॉक नहीं।", "Today is your rest day. Optional: 20 minutes of light revision.": "आज आपकी छुट्टी का दिन है। चाहें तो 20 मिनट हल्का रिवीज़न करें।", "Nothing left to study for the selected group(s): they are passed or fully exempt. Change groups in Settings if you start another group.": "चुने गए ग्रुप में पढ़ने को कुछ नहीं बचा: पास हैं या पूरी छूट है। दूसरा ग्रुप शुरू करें तो सेटिंग्स में ग्रुप बदलें।", "This group is passed. No need to study it again.": "यह ग्रुप पास हो चुका है। दोबारा पढ़ने की ज़रूरत नहीं।", "Timed mock / PYQ paper": "समयबद्ध मॉक / PYQ पेपर", "Revise + practice": "दोहराएँ + अभ्यास", "Practice / PYQs": "अभ्यास / PYQ", "Revision only": "सिर्फ़ रिवीज़न", "Study": "पढ़ाई", "Revision": "रिवीज़न", "Course finished: revise and solve PYQs": "कोर्स पूरा: दोहराएँ और PYQ हल करें", "Write under exam conditions, then review every mistake": "परीक्षा जैसी स्थिति में लिखें, फिर हर गलती देखें", "Maintenance (course finished, scored 60+)": "रखरखाव (कोर्स पूरा, 60+ आए)", "Revision only (course finished)": "सिर्फ़ रिवीज़न (कोर्स पूरा)", "One light revision pass a week and a few PYQs.": "हफ़्ते में एक हल्का रिवीज़न और कुछ PYQ।", "Two revision passes, then PYQs and a timed paper.": "दो रिवीज़न, फिर PYQ और एक समयबद्ध पेपर।", "Finish the syllabus first, then revise.": "पहले सिलेबस पूरा करें, फिर दोहराएँ।", "Syllabus update available": "सिलेबस अपडेट उपलब्ध", "Apply update": "अपडेट लगाएँ", "Your ticks and progress are kept. Chapters you already started are never deleted.": "आपके टिक और प्रगति सुरक्षित रहते हैं। जो अध्याय शुरू कर चुके हैं वे कभी नहीं हटते।", "Removed by ICAI": "ICAI ने हटाया", "Exam form last date:": "परीक्षा फ़ॉर्म की अंतिम तारीख:", "Confirm on icai.org before registering.": "पंजीकरण से पहले icai.org पर पुष्टि करें।", "Check these on icai.org before approving.": "स्वीकृत करने से पहले इन्हें icai.org पर जाँचें।", "Use ICAI date": "ICAI तारीख इस्तेमाल करें", "ICAI date is": "ICAI तारीख है", "Set by you.": "आपने तय की।", "You chose this date yourself, so it will not change automatically.": "यह तारीख आपने खुद चुनी, इसलिए अपने आप नहीं बदलेगी।", "Estimate. Will be corrected automatically when ICAI publishes the date.": "अनुमान। ICAI तारीख प्रकाशित करते ही अपने आप सही हो जाएगी।", "Your browser is blocking saving. Data will be lost when you close this page. Use Settings → Export backup often.": "आपका ब्राउज़र सेविंग रोक रहा है। पेज बंद करते ही डेटा चला जाएगा। सेटिंग्स → बैकअप निर्यात बार-बार करें।", "It is tight but possible. Missing days will push you behind, so protect your study time.": "कसा हुआ है पर संभव है। दिन छूटने से पीछे हो जाएँगे, इसलिए पढ़ाई का समय बचाएँ।", "Focus on revision, past papers and your weak chapters. Do not start big new topics now.": "रिवीज़न, पुराने पेपर और कमज़ोर अध्यायों पर ध्यान दें। अब बड़े नए विषय शुरू न करें।", "Foundation: this app does not apply any paper exemption. You pass with 40% in every paper and 50% overall. Check the latest ICAI rules.": "फ़ाउंडेशन में यह ऐप कोई पेपर छूट नहीं लगाता। हर पेपर में 40% और कुल 50% पर पास। नवीनतम ICAI नियम जाँचें।", "Congratulations. You have passed both groups of CA Final.": "बधाई हो। आपने CA फ़ाइनल के दोनों ग्रुप पास कर लिए।", "CA Final cleared": "CA फ़ाइनल पास", "Final is open.": "फ़ाइनल खुल गया।", "Not recorded": "दर्ज नहीं", "Locked until Foundation is passed": "फ़ाउंडेशन पास होने तक बंद", "Qualified CA/CS/CMA: eligible for direct entry.": "CA/CS/CMA उत्तीर्ण: डायरेक्ट एंट्री के योग्य।", "Commerce graduates need at least 55%. Foundation route is the way.": "कॉमर्स ग्रेजुएट को कम से कम 55% चाहिए। फ़ाउंडेशन का रास्ता लें।", "Other graduates need at least 60%. Foundation route is the way.": "अन्य ग्रेजुएट को कम से कम 60% चाहिए। फ़ाउंडेशन का रास्ता लें।", "Direct entry needs a graduation/PG degree (or CS/CMA). Otherwise start with Foundation.": "डायरेक्ट एंट्री के लिए ग्रेजुएशन/PG डिग्री (या CS/CMA) चाहिए। नहीं तो फ़ाउंडेशन से शुरू करें।", "Not now": "अभी नहीं", "Save and connect": "सेव करें और कनेक्ट करें", "Project URL": "प्रोजेक्ट URL", "Anon / publishable key": "Anon / publishable कुंजी", "Plan created": "योजना बन गई", "Settings saved": "सेटिंग्स सेव हो गईं", "Session saved": "सेशन सेव हो गया", "Result saved": "रिज़ल्ट सेव हो गया", "Score added": "स्कोर जुड़ गया", "Saved": "सेव हो गया", "Revision done": "रिवीज़न हो गया", "Moved to tomorrow, confidence lowered": "कल पर टला, कॉन्फ़िडेंस घटाया", "Revisions scheduled automatically": "रिवीज़न अपने आप लग गए", "Pick at least one group": "कम से कम एक ग्रुप चुनें", "Choose the exam date": "परीक्षा की तारीख चुनें", "Daily hours must be between 1 and 14": "रोज़ के घंटे 1 से 14 के बीच होने चाहिए", "Marks must be between 0 and 100": "अंक 0 से 100 के बीच होने चाहिए", "Enter marks for at least one paper": "कम से कम एक पेपर के अंक डालें", "Enter at least one paper mark": "कम से कम एक पेपर का अंक डालें", "Enter minutes between 5 and 720": "5 से 720 के बीच मिनट डालें", "Write the mistake first": "पहले गलती लिखें", "Type your question first": "पहले अपना प्रश्न लिखें", "Paste the text from your material first": "पहले अपनी सामग्री का टेक्स्ट पेस्ट करें", "Paste the ICAI notice text first": "पहले ICAI नोटिस का टेक्स्ट पेस्ट करें", "Enter your email and password": "ईमेल और पासवर्ड डालें", "Password must be at least 6 characters": "पासवर्ड कम से कम 6 अक्षर का हो", "Please sign in first": "पहले साइन इन करें", "Sign in first (Settings → Cloud account).": "पहले साइन इन करें (सेटिंग → क्लाउड अकाउंट)।", "Something went wrong": "कुछ गड़बड़ हो गई", "No answer came back.": "कोई जवाब नहीं आया।", "Signed out. Your data stays on this device.": "साइन आउट हो गया। डेटा इसी डिवाइस पर रहेगा।", "Goal created": "लक्ष्य बन गया", "ICAI date set": "ICAI तारीख तय हो गई", "Reminder file downloaded. Open it to add to your calendar.": "रिमाइंडर फ़ाइल डाउनलोड हुई। कैलेंडर में जोड़ने के लिए खोलें।", "Backup downloaded": "बैकअप डाउनलोड हुआ", "Copied. Paste it in WhatsApp.": "कॉपी हो गया। WhatsApp में पेस्ट करें।", "Sharing updated": "साझा करना अपडेट हुआ", "Study this chapter with the timer first.": "पहले इस अध्याय को टाइमर के साथ पढ़ें।", "Cancel edit": "बदलाव रद्द करें", "Exam date has passed": "परीक्षा की तारीख निकल चुकी है", "Next suggested paper:": "अगला सुझाया पेपर:", "Due now:": "अभी देय:", "Revisions due": "देय रिवीज़न", "TI:Add profile": "TI:प्रोफ़ाइल जोड़ें", "TI:Theme": "TI:थीम", "TI:Language": "TI:भाषा", "Where you lose marks:": "अंक कहाँ जाते हैं:", "Goals": "लक्ष्य", "The cloud library could not load. Check your internet and reload the page.": "क्लाउड लाइब्रेरी लोड नहीं हुई। इंटरनेट जाँचें और पेज रीलोड करें।", "☁ cloud library not loaded": "☁ क्लाउड लाइब्रेरी लोड नहीं हुई", "Mock test analysis": "मॉक टेस्ट विश्लेषण", "Analyse": "विश्लेषण करें", "Analyse this mock": "इस मॉक का विश्लेषण करें", "Save analysis": "विश्लेषण सेव करें", "Close": "बंद करें", "Minutes taken": "कितने मिनट लगे", "Tap Analyse on a mock above and enter where you lost marks. The app will show your biggest leak.": "ऊपर किसी मॉक पर विश्लेषण दबाएँ और बताएँ अंक कहाँ गए। ऐप आपकी सबसे बड़ी कमी दिखाएगा।", "Re-learn the concept from your book, then solve 5 questions on it.": "कॉन्सेप्ट किताब से दोबारा पढ़ें, फिर उस पर 5 प्रश्न हल करें।", "Do 10 calculation-only questions daily and check each step.": "रोज़ 10 सिर्फ़ गणना वाले प्रश्न करें और हर चरण जाँचें।", "Re-read the question twice and underline what is asked before you answer.": "जवाब से पहले प्रश्न दो बार पढ़ें और जो पूछा है उसे रेखांकित करें।", "Practise with a timer: set a time limit for every question.": "टाइमर के साथ अभ्यास करें: हर प्रश्न की समय सीमा रखें।", "Make formula and section cards (Log tab) and revise them daily.": "सूत्र और धारा कार्ड बनाएँ (लॉग टैब) और रोज़ दोहराएँ।", "Badges": "बैज", "First step": "पहला कदम", "Log your first study session": "अपना पहला पढ़ाई सेशन लॉग करें", "7-day streak": "7 दिन की स्ट्रीक", "Study 7 days in a row": "लगातार 7 दिन पढ़ें", "30-day streak": "30 दिन की स्ट्रीक", "Study 30 days in a row": "लगातार 30 दिन पढ़ें", "50 hours": "50 घंटे", "Log 50 hours": "50 घंटे लॉग करें", "100 hours": "100 घंटे", "Log 100 hours": "100 घंटे लॉग करें", "250 hours": "250 घंटे", "Log 250 hours": "250 घंटे लॉग करें", "First chapter": "पहला अध्याय", "Finish one chapter or unit": "एक अध्याय या यूनिट पूरी करें", "25 chapters": "25 अध्याय", "Finish 25 chapters or units": "25 अध्याय या यूनिट पूरी करें", "100 chapters": "100 अध्याय", "Finish 100 chapters or units": "100 अध्याय या यूनिट पूरी करें", "Mock starter": "मॉक शुरुआत", "Add your first mock score": "अपना पहला मॉक स्कोर जोड़ें", "Mock regular": "मॉक नियमित", "Add 5 mock scores": "5 मॉक स्कोर जोड़ें", "Mistake fixer": "गलती सुधारक", "Fix 10 mistakes for good": "10 गलतियाँ हमेशा के लिए ठीक करें", "Card maker": "कार्ड निर्माता", "Make 20 flash cards": "20 फ़्लैश कार्ड बनाएँ", "Today’s study goal": "आज का पढ़ाई लक्ष्य", "Daily goal done. Well done.": "दैनिक लक्ष्य पूरा। शाबाश।", "Take care of yourself": "अपना ख्याल रखें", "Rest and sleep are part of the plan. A lighter day today will help you study better tomorrow.": "आराम और नींद योजना का हिस्सा हैं। आज का हल्का दिन कल की पढ़ाई बेहतर करेगा।", "Make today a light day": "आज को हल्का दिन बनाएँ", "I am fine": "मैं ठीक हूँ", "Light day set: half the hours today": "हल्का दिन तय: आज आधे घंटे", "Study material links": "पढ़ाई सामग्री के लिंक", "Save link": "लिंक सेव करें", "Save your lecture, PDF or notes links here. They also show on the timer while you study that paper.": "अपने लेक्चर, PDF या नोट्स के लिंक यहाँ सेव करें। उस पेपर को पढ़ते समय टाइमर पर भी दिखेंगे।", "PH:Title (example: AS 10 lecture)": "PH:शीर्षक (जैसे: AS 10 लेक्चर)", "Link saved": "लिंक सेव हो गया", "Enter a link that starts with https://": "https:// से शुरू होने वाला लिंक डालें", "Flash cards due:": "फ़्लैश कार्ड देय:", "Show answer": "जवाब दिखाएँ", "I knew it": "मुझे आता था", "Did not know": "नहीं आता था", "Formula and section cards": "सूत्र और धारा कार्ड", "Save card": "कार्ड सेव करें", "Make 5 cards with AI": "AI से 5 कार्ड बनाएँ", "Make cards with AI (needs your cloud account)": "AI से कार्ड बनाएँ (क्लाउड अकाउंट चाहिए)", "PH:Front (question or term)": "PH:आगे (प्रश्न या शब्द)", "PH:Back (answer, formula or section)": "PH:पीछे (जवाब, सूत्र या धारा)", "PH:Topic, example: AS 10 recognition and measurement": "PH:विषय, जैसे: AS 10 मान्यता और माप", "Card saved": "कार्ड सेव हो गया", "Fill both the front and the back": "आगे और पीछे दोनों भरें", "Type a topic first": "पहले विषय लिखें", "The AI answer could not be read. Add the cards by hand.": "AI का जवाब पढ़ा नहीं जा सका। कार्ड हाथ से जोड़ें।", "Remembered": "याद था", "Half": "आधा", "Forgot": "भूल गया", "Revision done, you remember about half": "रिवीज़न हो गया, आधा याद है", "Your material:": "आपकी सामग्री:", "Average by paper:": "पेपर के अनुसार औसत:", "Biggest leak:": "सबसे बड़ी कमी:", "Mock and practice phase": "मॉक और अभ्यास चरण", "Revision phase": "रिवीज़न चरण", "Most time": "सबसे ज़्यादा समय", "Nothing pending.": "कुछ बाकी नहीं।", "Practice tracker": "अभ्यास ट्रैकर", "Notifications": "सूचनाएँ", "Sign in to your cloud account to use notifications.": "सूचनाओं के लिए अपने क्लाउड अकाउंट में साइन इन करें।", "This browser cannot show notifications. On iPhone, first add the app to your Home Screen (Share, then Add to Home Screen) and open it from there.": "यह ब्राउज़र सूचनाएँ नहीं दिखा सकता। iPhone पर पहले ऐप को होम स्क्रीन पर जोड़ें (Share, फिर Add to Home Screen) और वहीं से खोलें।", "Notifications are blocked for this app. Allow them in your browser or phone settings, then come back.": "इस ऐप के लिए सूचनाएँ बंद हैं। ब्राउज़र या फ़ोन सेटिंग में अनुमति दें, फिर वापस आएँ।", "Get a daily study reminder and partner nudges, even when the app is closed.": "रोज़ पढ़ाई का रिमाइंडर और पार्टनर नज पाएँ, ऐप बंद हो तब भी।", "Turn on notifications": "सूचनाएँ चालू करें", "Daily study reminder": "रोज़ का पढ़ाई रिमाइंडर", "Show partner nudges as notifications": "पार्टनर नज सूचना के रूप में दिखाएँ", "Send test": "टेस्ट भेजें", "Turn off": "बंद करें", "Let my connected partners send me nudges": "मेरे जुड़े पार्टनर्स को मुझे नज भेजने दें", "Nudges": "नज", "Got it": "समझ गया", "Send nudge": "नज भेजें", "Study time? Let's go.": "पढ़ाई का समय? चलो शुरू करें।", "Did you study today?": "क्या आज पढ़ाई की?", "Proud of you. Keep going.": "तुम पर गर्व है। लगे रहो।", "Let's do a study session together.": "चलो साथ में एक पढ़ाई सेशन करें।", "Study groups": "स्टडी ग्रुप", "Members of a group see only your name, last-7-day hours, streak and whether you studied today. Nothing else. Up to 12 people, and you can be in 3 groups.": "ग्रुप के सदस्य सिर्फ़ आपका नाम, पिछले 7 दिन के घंटे, स्ट्रीक और आज पढ़ा या नहीं, यह देखते हैं। और कुछ नहीं। 12 लोगों तक, और आप 3 ग्रुप में हो सकते हैं।", "PH:New group name": "PH:नए ग्रुप का नाम", "Create group": "ग्रुप बनाएँ", "PH:Group code": "PH:ग्रुप कोड", "Join group": "ग्रुप जॉइन करें", "Copy code": "कोड कॉपी करें", "Leave": "छोड़ें", "Loading…": "लोड हो रहा है…", "7 days": "7 दिन", " (you)": " (आप)", "Notifications on": "सूचनाएँ चालू", "Notifications off": "सूचनाएँ बंद", "Sent": "भेज दिया", "Code copied": "कोड कॉपी हो गया", "Type a group name": "ग्रुप का नाम लिखें", "Type the group code": "ग्रुप कोड लिखें", "Leave this group?": "यह ग्रुप छोड़ना है?", "This browser cannot show notifications.": "यह ब्राउज़र सूचनाएँ नहीं दिखा सकता।", "Notifications are blocked. Allow them in your browser or phone settings for this app.": "सूचनाएँ बंद हैं। इस ऐप के लिए ब्राउज़र या फ़ोन सेटिंग में अनुमति दें।", "Notification keys are not set up yet. Follow SETUP_BATCH3 first.": "सूचना कुंजियाँ अभी सेट नहीं हैं। पहले SETUP_BATCH3 देखें।", "The notification function is not reachable. Deploy send-push first.": "सूचना फ़ंक्शन नहीं मिल रहा। पहले send-push डिप्लॉय करें।", "Just these 3 today": "आज सिर्फ़ ये 3 काम", "Show the full day": "पूरा दिन दिखाएँ", "Hide the rest": "बाकी छुपाएँ", "Start timer": "टाइमर शुरू करें", "Retest old mistakes": "पुरानी गलतियों का रीटेस्ट", "Revise due chapters": "देय अध्याय दोहराएँ", "Log tab, Mistake notebook": "लॉग टैब, गलती नोटबुक", "Revisions due, below": "देय रिवीज़न, नीचे देखें", "Finish these and today is a good day.": "ये हो गए तो आज का दिन अच्छा है।", "A timer is already running": "टाइमर पहले से चल रहा है", "Average mock score": "औसत मॉक स्कोर", "Next week: one thing to fix": "अगले हफ़्ते एक चीज़ ठीक करनी है", "Log your first study session today.": "आज अपना पहला पढ़ाई सेशन लॉग करें।", "Add 30 minutes on each study day next week, or lower the weekly goal to a number you can keep.": "अगले हफ़्ते हर पढ़ाई के दिन 30 मिनट बढ़ाएँ, या साप्ताहिक लक्ष्य उतना रखें जो निभा सकें।", "Write one timed paper next week and analyse it.": "अगले हफ़्ते एक समय-सीमा वाला पेपर लिखें और उसका विश्लेषण करें।", "Keep the same pace.": "यही रफ़्तार रखें।", "Your weekly report is ready": "आपकी साप्ताहिक रिपोर्ट तैयार है", "See how the week went and the one thing to fix next week.": "देखें हफ़्ता कैसा गया और अगले हफ़्ते क्या ठीक करना है।", "Open report": "रिपोर्ट खोलें", "Important chapters (from past papers)": "महत्वपूर्ण अध्याय (पुराने पेपरों से)", "Open an old ICAI paper, count the marks each chapter carried and add them here. Add every paper you check. Chapters with the most marks get a star and come first in your tick list.": "पुराना ICAI पेपर खोलें, देखें हर अध्याय के कितने अंक थे और यहाँ जोड़ें। जितने पेपर देखें सब जोड़ें। सबसे ज़्यादा अंक वाले अध्यायों पर स्टार लगता है और टिक सूची में पहले आते हैं।", "Chapter": "अध्याय", "Marks asked": "पूछे गए अंक", "Share": "हिस्सा", "Most important:": "सबसे ज़रूरी:", "Paper writing practice": "पेपर लिखने का अभ्यास", "Paper finished": "पेपर पूरा", "Enter the marks you would give yourself, or leave it empty.": "अपने आप को जितने अंक दोगे वह डालें, या खाली छोड़ें।", "Save paper": "पेपर सेव करें", "Paper time left": "पेपर का समय बचा", "Next question": "अगला प्रश्न", "Last question done": "आख़िरी प्रश्न हो गया", "Finish paper": "पेपर पूरा करें", "Each question gets time in proportion to its marks. The clock turns red when you cross it.": "हर प्रश्न को उसके अंकों के अनुसार समय मिलता है। समय पार करते ही घड़ी लाल हो जाती है।", "Write a full paper against the clock. The app gives every question its share of the time and tells you where you ran over.": "पूरा पेपर घड़ी के साथ लिखें। ऐप हर प्रश्न को उसका समय देता है और बताता है कहाँ समय ज़्यादा लगा।", "Total minutes": "कुल मिनट", "Marks of each question, separated by commas": "हर प्रश्न के अंक, कॉमा से अलग करके", "Start timed paper": "समय वाला पेपर शुरू करें", "On time": "समय पर", "Paper practice is running": "पेपर अभ्यास चल रहा है", "Your timed paper is still on.": "आपका समय वाला पेपर अभी चल रहा है।", "Open paper practice": "पेपर अभ्यास खोलें", "Time for this question is over. Move on.": "इस प्रश्न का समय खत्म। आगे बढ़ें।", "Check the paper, the minutes (20 to 300) and the marks list": "पेपर, मिनट (20 से 300) और अंकों की सूची जाँचें", "Discard this paper?": "यह पेपर हटाएँ?", "Paper saved": "पेपर सेव हो गया", "You kept time on every question.": "आपने हर प्रश्न पर समय रखा।", "Exam checklist": "परीक्षा चेकलिस्ट", "Exam form filled and fee paid": "परीक्षा फ़ॉर्म भरा और फ़ीस दी", "Admit card downloaded and printed": "एडमिट कार्ड डाउनलोड और प्रिंट", "ID proof ready": "पहचान पत्र तैयार", "Exam centre address and route checked": "परीक्षा केंद्र का पता और रास्ता देख लिया", "Pens, pencil and ruler packed": "पेन, पेंसिल और स्केल रख लिए", "Water and a light snack packed": "पानी और हल्का नाश्ता रख लिया", "Plan to sleep well the night before": "पिछली रात अच्छी नींद की योजना", "Sleep matters more than one extra hour.": "नींद एक अतिरिक्त घंटे से ज़्यादा ज़रूरी है।", "You are offline. Everything is saved on this device and will sync when the internet is back.": "आप ऑफ़लाइन हैं। सब कुछ इस डिवाइस पर सेव है और इंटरनेट आते ही सिंक हो जाएगा।", "Back up your data": "अपना डेटा बैकअप करें", "You have never made a backup.": "आपने कभी बैकअप नहीं बनाया।", "Your data lives only in this browser. One tap saves it to a file you can keep on WhatsApp or Drive.": "आपका डेटा सिर्फ़ इस ब्राउज़र में है। एक टैप में फ़ाइल बन जाती है जिसे WhatsApp या Drive में रख सकते हैं।", "Back up now": "अभी बैकअप करें", "Later": "बाद में", "Back up and share": "बैकअप करें और शेयर करें", "Shared goal for today": "आज का साझा लक्ष्य", "You": "आप", "Set the goal for tomorrow": "कल का लक्ष्य तय करें", "Pick one hours goal together tonight. In the morning you both see how it is going.": "आज रात साथ में घंटों का एक लक्ष्य चुनें। सुबह दोनों देखेंगे कैसा चल रहा है।", "Open Partner tab": "पार्टनर टैब खोलें", "The goal for tomorrow is set. You will both see it on the Today tab.": "कल का लक्ष्य तय है। दोनों को आज टैब पर दिखेगा।", "Goal for tomorrow (hours each)": "कल का लक्ष्य (हर एक के घंटे)", "Set goal": "लक्ष्य तय करें", "Choose 1 to 16 hours": "1 से 16 घंटे चुनें", "Goal set for tomorrow": "कल का लक्ष्य तय हो गया", "Help": "मदद", "How is my daily plan made?": "मेरा दैनिक प्लान कैसे बनता है?", "The app looks at your exam date, the hours you can give, your past marks, mock scores and how much of each paper is left. Weak papers get more time. Change the hours any time in Settings.": "ऐप आपकी परीक्षा तारीख, आपके घंटे, पुराने अंक, मॉक स्कोर और हर पेपर में कितना बचा है यह देखता है। कमज़ोर पेपरों को ज़्यादा समय मिलता है। घंटे सेटिंग में कभी भी बदल सकते हैं।", "Why can I not tick a chapter?": "अध्याय टिक क्यों नहीं हो रहा?", "A chapter is ticked only after you study it with the timer for enough minutes. This keeps your progress honest. You can switch this off in Settings.": "अध्याय तभी टिक होता है जब आप टाइमर के साथ काफ़ी मिनट पढ़ लें। इससे प्रगति सच्ची रहती है। सेटिंग में इसे बंद कर सकते हैं।", "What does the timer do?": "टाइमर क्या करता है?", "It counts only the time you really study. If you leave the app for more than 10 seconds it pauses and says Focus broken.": "यह सिर्फ़ असली पढ़ाई का समय गिनता है। ऐप 10 सेकंड से ज़्यादा छोड़ेंगे तो रुक जाता है और Focus broken लिखता है।", "What can my partner see?": "मेरा पार्टनर क्या देख सकता है?", "Only what you switch on in the Partner tab. All switches start OFF. Notes, mistakes and anything private are never shared.": "सिर्फ़ वही जो आप पार्टनर टैब में चालू करें। सभी स्विच पहले बंद होते हैं। नोट्स, गलतियाँ और निजी चीज़ें कभी शेयर नहीं होतीं।", "Where is my data kept?": "मेरा डेटा कहाँ रहता है?", "On this phone or browser. If you sign in to the cloud account, a copy is also saved there so you can use another device. Back up regularly.": "इसी फ़ोन या ब्राउज़र में। क्लाउड अकाउंट में साइन इन करें तो एक कॉपी वहाँ भी सेव होती है ताकि दूसरे डिवाइस पर चला सकें। नियमित बैकअप लें।", "How do I get reminders?": "रिमाइंडर कैसे आएँगे?", "Settings, then Notifications, then turn them on. On iPhone, first add the app to your Home Screen.": "सेटिंग में सूचनाएँ खोलकर चालू करें। iPhone पर पहले ऐप को होम स्क्रीन पर जोड़ें।", "About and privacy": "ऐप के बारे में और गोपनीयता", "Studify CA is a free study planner for CA Foundation, Intermediate and Final. It is not an ICAI product. Chapter lists and exam dates can be wrong, so always confirm on icai.org.": "Studify CA, CA फ़ाउंडेशन, इंटरमीडिएट और फ़ाइनल के लिए मुफ़्त स्टडी प्लानर है। यह ICAI का उत्पाद नहीं है। अध्याय सूची और परीक्षा तारीखें गलत हो सकती हैं, इसलिए icai.org पर पुष्टि करें।", "We do not sell or show your data to anyone. Your study data stays on your device unless you sign in. If you share with a partner or a group, only the items you switch on are visible.": "हम आपका डेटा किसी को बेचते या दिखाते नहीं। साइन इन न करें तो पढ़ाई का डेटा आपके डिवाइस पर ही रहता है। पार्टनर या ग्रुप के साथ शेयर करें तो सिर्फ़ वही चीज़ें दिखती हैं जो आप चालू करें।", "Report a problem": "समस्या बताएँ", "Something not working? Copy a short report and send it to the person who gave you this app.": "कुछ काम नहीं कर रहा? एक छोटी रिपोर्ट कॉपी करें और जिसने यह ऐप दिया उसे भेज दें।", "Copy problem report": "समस्या रिपोर्ट कॉपी करें", "Copied. Send it with a screenshot.": "कॉपी हो गया। स्क्रीनशॉट के साथ भेजें।", "Install the app": "ऐप इंस्टॉल करें", "Opens like a normal app, works offline and can send reminders.": "सामान्य ऐप की तरह खुलता है, ऑफ़लाइन चलता है और रिमाइंडर भेज सकता है।", "Install": "इंस्टॉल करें", "Text size": "अक्षरों का आकार", "Normal": "सामान्य", "Large": "बड़ा", "ICAI updates": "ICAI अपडेट", "For your level and the levels just below and above it.": "आपके स्तर और उससे एक नीचे-ऊपर के स्तरों के लिए।", "CA Foundation September 2026 result": "CA फ़ाउंडेशन सितंबर 2026 का रिज़ल्ट", "Reported date: 6 Nov 2026. Check caresults.icai.org on the day.": "बताई गई तारीख: 6 नवंबर 2026। उस दिन caresults.icai.org पर देखें।", "CA Intermediate September 2026 result declared": "CA इंटरमीडिएट सितंबर 2026 का रिज़ल्ट आ गया", "Reported as declared on 22 Oct 2026.": "22 अक्टूबर 2026 को आया बताया गया।", "Taken from news sites and the ICAI schedule saved in this app, so it can be late or wrong. Always confirm on icai.org.": "यह समाचार साइटों और ऐप में सेव ICAI शेड्यूल से लिया गया है, इसलिए देर से या गलत हो सकता है। हमेशा icai.org पर पुष्टि करें।", "Fill automatically with AI": "AI से अपने आप भरें", "Copy the text of one old ICAI question paper from the PDF and paste it here. The AI reads each question, picks the chapter and counts the marks. You check the result before it is saved. Needs sign in. Use one paper at a time.": "एक पुराने ICAI प्रश्न पत्र का टेक्स्ट PDF से कॉपी करके यहाँ पेस्ट करें। AI हर प्रश्न पढ़कर अध्याय चुनता है और अंक गिनता है। सेव होने से पहले आप नतीजा जाँचेंगे। साइन इन चाहिए। एक बार में एक ही पेपर।", "PH:Paste the question paper text here": "PH:प्रश्न पत्र का टेक्स्ट यहाँ पेस्ट करें", "Read the paper": "पेपर पढ़ो", "Reading the paper...": "पेपर पढ़ रहा है...", "Check this before you add it": "जोड़ने से पहले इसे जाँचें", "The AI can make mistakes. If the numbers look wrong, discard them and add the marks by hand.": "AI गलती कर सकता है। संख्याएँ गलत लगें तो हटा दें और अंक हाथ से डालें।", "Add these marks": "ये अंक जोड़ें", "Paste the full text of the question paper": "प्रश्न पत्र का पूरा टेक्स्ट पेस्ट करें", "Marks added": "अंक जुड़ गए", "The AI function is not reachable. Has it been deployed?": "AI फ़ंक्शन नहीं मिल रहा। क्या डिप्लॉय हुआ है?", "The AI answer could not be read. Try again, or add the marks by hand.": "AI का जवाब पढ़ा नहीं जा सका। दोबारा कोशिश करें या अंक हाथ से डालें।", "Latest news from news sites": "समाचार साइटों की ताज़ा खबरें", "Headlines from news sites, not from ICAI. Open the link and confirm on icai.org.": "ये समाचार साइटों की सुर्खियाँ हैं, ICAI की नहीं। लिंक खोलें और icai.org पर पुष्टि करें।", "Dates are taken from news sites and the ICAI schedule saved in this app, so they can be late or wrong. Always confirm on icai.org.": "तारीखें समाचार साइटों और ऐप में सेव ICAI शेड्यूल से ली गई हैं, इसलिए देर से या गलत हो सकती हैं। हमेशा icai.org पर पुष्टि करें।", "Upload the paper (PDF or photo/scan)": "पेपर अपलोड करें (PDF या फोटो/स्कैन)", "One old ICAI paper. PDF or clear photos of each page. Max about 4 MB in total.": "एक पुराना ICAI पेपर। PDF या हर पेज की साफ फोटो। कुल अधिकतम लगभग 4 MB।", "Read the file": "फाइल पढ़ो", "Or copy the text of one old ICAI question paper from the PDF and paste it here. The AI reads each question, picks the chapter and counts the marks. You check the result before it is saved. Needs sign in. Use one paper at a time.": "या PDF से एक पुराने ICAI पेपर का टेक्स्ट कॉपी करके यहाँ पेस्ट करें। AI हर प्रश्न पढ़कर चैप्टर चुनता है और अंक गिनता है। सेव होने से पहले आप नतीजा जाँचते हैं। साइन इन ज़रूरी। एक बार में एक पेपर।", "Choose a PDF or photo first": "पहले PDF या फोटो चुनें", "Choose at most 6 files": "अधिकतम 6 फाइलें चुनें", "Only PDF, JPG, PNG or WEBP files": "केवल PDF, JPG, PNG या WEBP फाइलें", "Files are too big (max about 4 MB in total). Use fewer pages or a smaller PDF.": "फाइलें बहुत बड़ी हैं (कुल अधिकतम लगभग 4 MB)। कम पेज या छोटा PDF इस्तेमाल करें।", "The file reader is not reachable. Has paper-read been deployed?": "फाइल रीडर नहीं मिल रहा। क्या paper-read डिप्लॉय हुआ है?", "The file could not be read properly. Try a clearer file, or paste the text.": "फाइल ठीक से पढ़ी नहीं गई। साफ फाइल आज़माएँ या टेक्स्ट पेस्ट करें।", "A file could not be read": "एक फाइल पढ़ी नहीं जा सकी", "🔒 AI tutor (locked for now)": "🔒 AI ट्यूटर (अभी लॉक)", "The AI tutor will open for everyone when we cross 500 users. Until then you can use everything else in the app: plan, timer, revision, papers, partner.": "AI ट्यूटर सबके लिए तब खुलेगा जब हम 500 यूज़र्स पार करेंगे। तब तक ऐप का बाकी सब इस्तेमाल करें: प्लान, टाइमर, रिवीज़न, पेपर, पार्टनर।", "Users so far: ": "अब तक यूज़र्स: ", "Share the app with your friends to open it sooner.": "ऐप दोस्तों को शेयर करें, जल्दी खुलेगा।", "No checked papers for this subject yet. They are added by the admin. You can also add marks yourself below.": "इस विषय के अभी कोई जाँचे हुए पेपर नहीं हैं। एडमिन उन्हें जोड़ता है। नीचे आप खुद भी अंक जोड़ सकते हैं।", "Your extra marks": "आपके अतिरिक्त अंक", "ICAI registration number": "ICAI रजिस्ट्रेशन नंबर", "Not available right now. Try again later.": "अभी उपलब्ध नहीं है। बाद में कोशिश करें।", "✓ Verified": "✓ सत्यापित", "Waiting for admin to verify": "एडमिन के सत्यापन का इंतज़ार", "You can use the app while you wait. Send the admin a screenshot of your ICAI student ID page (without your password) to get verified faster.": "इंतज़ार में भी ऐप इस्तेमाल कर सकते हैं। जल्दी सत्यापन के लिए एडमिन को अपने ICAI स्टूडेंट ID पेज का स्क्रीनशॉट भेजें (पासवर्ड के बिना)।", "Change number": "नंबर बदलें", "Registration number": "रजिस्ट्रेशन नंबर", "Name as on your ICAI ID": "ICAI ID पर लिखा नाम", "One number works for one account only. Never type your ICAI password anywhere in this app. It never asks for it.": "एक नंबर सिर्फ एक अकाउंट पर चलता है। इस ऐप में कभी अपना ICAI पासवर्ड न लिखें। ऐप इसे कभी नहीं मांगता।", "Wrong format. Example: CROXXXXXXX": "फ़ॉर्मेट गलत है। उदाहरण: CROXXXXXXX", "Could not save. Has the v11 SQL been run?": "सेव नहीं हुआ। क्या v11 SQL चला है?", "Could not save": "सेव नहीं हुआ", "This number is already used by another account. If it is yours, contact the admin.": "यह नंबर किसी और अकाउंट में इस्तेमाल हो रहा है। अगर यह आपका है तो एडमिन से संपर्क करें।", "Your number is already verified. Ask the admin to change it.": "आपका नंबर सत्यापित हो चुका है। बदलने के लिए एडमिन से कहें।", "Central region": "सेंट्रल रीजन", "Eastern region": "ईस्टर्न रीजन", "Northern region": "नॉर्दर्न रीजन", "Southern region": "साउदर्न रीजन", "Western region": "वेस्टर्न रीजन", "Add your ICAI registration number": "अपना ICAI रजिस्ट्रेशन नंबर डालें", "One number = one account. Needed for Partner, groups and the leaderboard.": "एक नंबर = एक अकाउंट। पार्टनर, ग्रुप और लीडरबोर्ड के लिए ज़रूरी।", "Add it now": "अभी डालें", "First add your ICAI registration number. One number = one account.": "पहले अपना ICAI रजिस्ट्रेशन नंबर डालें। एक नंबर = एक अकाउंट।", "Your playlist got the vibe. Studify gets the grades.": "प्लेलिस्ट ने वाइब दी। Studify ग्रेड दिलाता है।", "Study with vibe.": "वाइब के साथ पढ़ो।", "Past papers library (PDF)": "पुराने पेपर की लाइब्रेरी (PDF)", "Sign in (Settings → Cloud account) to see past papers, MTPs and RTPs.": "पुराने पेपर, MTP और RTP देखने के लिए साइन इन करें (Settings → Cloud account)।", "Only for students with a verified ICAI number. Add your number in Settings. The admin verifies it.": "सिर्फ सत्यापित ICAI नंबर वाले छात्रों के लिए। Settings में अपना नंबर डालें। एडमिन उसे सत्यापित करेगा।", "Question papers (PYQ), MTPs and RTPs collected from ICAI. Source: ICAI. Check the latest on icai.org.": "प्रश्न पत्र (PYQ), MTP और RTP जो ICAI से लिए गए हैं। स्रोत: ICAI। ताज़ा icai.org पर जाँचें।", "All types": "सभी प्रकार", "Download": "डाउनलोड", "No files here yet. More are added regularly.": "यहाँ अभी कोई फाइल नहीं है। और फाइलें नियमित जुड़ती हैं।", "Could not open the file": "फाइल खुल नहीं सकी", "Email support": "सपोर्ट को ईमेल करें", "About": "ऐप के बारे में", "Privacy and your data": "प्राइवेसी और आपका डेटा", "What we keep: your study plan and progress stay on your device. If you sign in, a copy is saved in your cloud account so it syncs between your devices.": "हम क्या रखते हैं: आपका स्टडी प्लान और प्रोग्रेस आपके डिवाइस पर रहता है। साइन इन करने पर एक कॉपी क्लाउड अकाउंट में सेव होती है ताकि डिवाइसों में सिंक हो।", "Your ICAI registration number, name and email are seen only by the admins, to verify you. Partners and group members see only what you switch on. We do not sell your data and show no ads.": "आपका ICAI रजिस्ट्रेशन नंबर, नाम और ईमेल सिर्फ एडमिन देखते हैं, सत्यापन के लिए। पार्टनर और ग्रुप सदस्य वही देखते हैं जो आप चालू करते हैं। हम डेटा नहीं बेचते और कोई विज्ञापन नहीं दिखाते।", "We never ask for your ICAI password. This app is free, is not an ICAI product, and is provided as it is. Dates, chapter lists and papers can be wrong, so confirm on icai.org.": "हम आपका ICAI पासवर्ड कभी नहीं मांगते। यह ऐप मुफ़्त है, ICAI का प्रोडक्ट नहीं है और जैसा है वैसा दिया गया है। तारीखें, चैप्टर लिस्ट और पेपर गलत हो सकते हैं, इसलिए icai.org पर पुष्टि करें।", "Delete my account and cloud data": "मेरा अकाउंट और क्लाउड डेटा हटाएँ", "This removes your account, your ICAI number, your partner links, your groups and everything saved in the cloud. It cannot be undone. Your data on this device stays until you delete it below.": "इससे आपका अकाउंट, ICAI नंबर, पार्टनर लिंक, ग्रुप और क्लाउड में सेव सब कुछ हट जाता है। इसे वापस नहीं किया जा सकता। इस डिवाइस का डेटा तब तक रहता है जब तक आप नीचे से न हटाएँ।", "Type DELETE to confirm": "पुष्टि के लिए DELETE लिखें", "Delete my account": "मेरा अकाउंट हटाएँ", "Type DELETE in capital letters to confirm.": "पुष्टि के लिए बड़े अक्षरों में DELETE लिखें।", "Could not delete. Has the v1 SQL been run?": "हट नहीं सका। क्या v1 SQL चला है?", "Could not delete": "हट नहीं सका", "Could not delete. Try again.": "हट नहीं सका। फिर कोशिश करें।", "The owner account cannot be deleted here. Move ownership to another admin first.": "ओनर अकाउंट यहाँ से नहीं हट सकता। पहले ओनरशिप किसी और एडमिन को दें।", "Delete data on this device": "इस डिवाइस का डेटा हटाएँ", "Removes all profiles and progress saved in this browser. Export a backup first if you want to keep it.": "इस ब्राउज़र में सेव सभी प्रोफाइल और प्रोग्रेस हट जाते हैं। रखना हो तो पहले बैकअप एक्सपोर्ट करें।", "Your account and cloud data were deleted": "आपका अकाउंट और क्लाउड डेटा हट गया", "Deleted from this device": "इस डिवाइस से हट गया", "Feedback and problems": "फीडबैक और समस्याएँ", "Found a bug or have an idea? Tell us. We read every message.": "कोई बग मिला या आइडिया है? बताइए। हम हर संदेश पढ़ते हैं।", "What is it about?": "यह किस बारे में है?", "Something is not working": "कुछ काम नहीं कर रहा", "An idea or a feature I want": "कोई आइडिया या फीचर जो चाहिए", "Something else": "कुछ और", "Your message": "आपका संदेश", "PH:Write here (max 1000 characters)": "PH:यहाँ लिखें (अधिकतम 1000 अक्षर)", "Send feedback": "फीडबैक भेजें", "Sending...": "भेज रहा है...", "Sign in (Settings → Cloud account) to send feedback from inside the app. You can also email us below.": "ऐप के अंदर से फीडबैक भेजने के लिए साइन इन करें (Settings → Cloud account)। नीचे ईमेल भी कर सकते हैं।", "Write a few words first": "पहले कुछ शब्द लिखें", "Thank you! We read every message.": "धन्यवाद! हम हर संदेश पढ़ते हैं।", "Could not send. Has the v1 SQL been run?": "भेज नहीं सके। क्या v1 SQL चला है?", "Could not send": "भेज नहीं सके", "Write a few words (5 to 1000 characters)": "कुछ शब्द लिखें (5 से 1000 अक्षर)", "You sent a lot of feedback today. Please try again tomorrow.": "आज आपने बहुत फीडबैक भेजा। कल फिर कोशिश करें।"}, "pat": [["^Exam mode: (\\d+) days left$", "Exam mode: $1 din bache", "परीक्षा मोड: $1 दिन बचे"], ["^(\\d+) more waiting in the Log tab\\.$", "$1 aur Log tab me ruke hain.", "$1 और लॉग टैब में रुके हैं।"], ["^Chapters: (\\d+) / (\\d+) done$", "Chapters: $1 / $2 ho gaye", "अध्याय: $1 / $2 पूरे"], ["^Set daily hours to (.+)$", "Roz ke ghante $1 karo", "रोज़ के घंटे $1 करें"], ["^Daily hours set to (.+)$", "Roz ke ghante $1 set ho gaye", "रोज़ के घंटे $1 तय हुए"], ["^Studying: (.+)$", "Padh rahe ho: $1", "पढ़ रहे हैं: $1"], ["^Exam form last date: (\\d+) days left$", "Exam form ki last date: $1 din bache", "परीक्षा फ़ॉर्म की अंतिम तारीख: $1 दिन बचे"], ["^Exam form last date: passed$", "Exam form ki last date nikal gayi", "परीक्षा फ़ॉर्म की अंतिम तारीख निकल गई"], ["^last score (\\d+)/100$", "last score $1/100", "पिछला स्कोर $1/100"], ["^(\\d+) hrs of syllabus left$", "$1 ghante syllabus baki", "$1 घंटे सिलेबस बाकी"], ["^Learning \\((\\d+) h left\\)$", "Padhai chal rahi ($1 ghante baki)", "पढ़ाई जारी ($1 घंटे बाकी)"], ["^(\\d+) days?$", "$1 din", "$1 दिन"], ["^(\\d+) d$", "$1 din", "$1 दिन"], ["^next retest (.+)$", "agla retest $1", "अगला रीटेस्ट $1"], ["^understanding (\\d)/5$", "samajh $1/5", "समझ $1/5"], ["^needs about (.+) h/day \\(you plan (.+)\\)$", "$1 ghante/din chahiye (aap $2 plan karte ho)", "$1 घंटे/दिन चाहिए (आप $2 की योजना रखते हैं)"], ["^(.+?) \\(estimate\\)$", "$1 (anumaan)", "$1 (अनुमान)"], ["^Exempt till (.+)$", "Exempt $1 tak", "छूट $1 तक"], ["^(\\d+) days to your (.+) exam \\((.+)\\)$", "$2 exam me $1 din bache ($3)", "$2 परीक्षा में $1 दिन बचे ($3)"], ["^(\\d+) days to go$", "$1 din bache", "$1 दिन बचे"], ["^No study logged for (\\d+) days\\. To finish on time you need about (.+) h/day \\(you plan (.+)\\)\\.$", "$1 din se padhai log nahi hui. Time par khatam karne ke liye lagbhag $2 ghante/din chahiye (aap $3 plan karte ho).", "$1 दिन से पढ़ाई लॉग नहीं हुई। समय पर पूरा करने के लिए लगभग $2 घंटे/दिन चाहिए (आप $3 रखते हैं)।"], ["^No study logged for (\\d+) days\\. You are still on track at (.+) h/day\\. Start today\\.$", "$1 din se padhai log nahi hui. Aap abhi bhi $2 ghante/din par track par ho. Aaj shuru karo.", "$1 दिन से पढ़ाई लॉग नहीं हुई। आप अभी भी $2 घंटे/दिन पर सही रास्ते पर हैं। आज शुरू करें।"], ["^To finish on time you need about (.+) h/day \\(you plan (.+)\\)\\.$", "Time par khatam karne ke liye lagbhag $1 ghante/din chahiye (aap $2 plan karte ho).", "समय पर पूरा करने के लिए लगभग $1 घंटे/दिन चाहिए (आप $2 रखते हैं)।"], ["^You are still on track at (.+) h/day\\. Start today\\.$", "Aap $1 ghante/din par track par ho. Aaj shuru karo.", "आप $1 घंटे/दिन पर सही रास्ते पर हैं। आज शुरू करें।"], ["^At (.+) h/day the syllabus will not finish in time\\. You need about (.+) h/day, or reduce hours on papers you know well\\.$", "$1 ghante/din par syllabus time par khatam nahi hoga. Lagbhag $2 ghante/din chahiye, ya jo paper achhe aate hain unke ghante kam karo.", "$1 घंटे/दिन पर सिलेबस समय पर पूरा नहीं होगा। लगभग $2 घंटे/दिन चाहिए, या जो पेपर अच्छे आते हैं उनके घंटे घटाएँ।"], ["^Exam attempt set to (.+)$", "Exam attempt $1 set ho gaya", "परीक्षा अटेम्प्ट $1 तय हुआ"], ["^Saved\\. First retest in (\\d+) days$", "Save ho gaya. Pehla retest $1 din baad", "सेव हुआ। पहला रीटेस्ट $1 दिन बाद"], ["^Ticked: (.+)$", "Tick ho gaya: $1", "टिक हुआ: $1"], ["^Study this chapter with the timer first\\. (\\d+) more minutes of timer study needed to tick it\\.$", "Pehle is chapter ko timer ke saath padho. Tick karne ke liye timer se $1 minute aur padhna hoga.", "पहले इस अध्याय को टाइमर के साथ पढ़ें। टिक करने के लिए टाइमर से $1 मिनट और पढ़ना होगा।"], ["^(\\d+) items added$", "$1 items add hue", "$1 आइटम जुड़े"], ["^Hi (.+)$", "Hi $1", "नमस्ते $1"], ["^Student • (.+)$", "Student • $1", "विद्यार्थी • $1"], ["^(\\d+) mistake\\(s\\) fixed for good\\.$", "$1 galtiyan hamesha ke liye theek.", "$1 गलतियाँ हमेशा के लिए ठीक।"], ["^Foundation passed \\((.+)\\)\\. Intermediate is open\\.$", "Foundation pass ($1). Intermediate khul gaya.", "फ़ाउंडेशन पास ($1)। इंटरमीडिएट खुल गया।"], ["^Commerce graduate/PG with (\\d+)%: eligible \\(needs 55%\\)\\.$", "Commerce graduate/PG, $1%: yogya (55% chahiye).", "कॉमर्स ग्रेजुएट/PG, $1%: योग्य (55% चाहिए)।"], ["^Non-commerce graduate/PG with (\\d+)%: eligible \\(needs 60%\\)\\.$", "Non-commerce graduate/PG, $1%: yogya (60% chahiye).", "गैर-कॉमर्स ग्रेजुएट/PG, $1%: योग्य (60% चाहिए)।"], ["^Focus broke (\\d+) time\\(s\\) in this session\\.$", "Is session me focus $1 baar toota.", "इस सेशन में फ़ोकस $1 बार टूटा।"], ["^Passed (.+)$", "Pass $1", "पास $1"], ["^(.+) passed$", "$1 pass", "$1 पास"], ["^ICAI schedule: (.+)$", "ICAI schedule: $1", "ICAI कार्यक्रम: $1"], ["^Result: (.+)$", "Result: $1", "परिणाम: $1"], ["^, use the timer, then tick units\\.$", ", timer se padho, phir units tick karo.", ", टाइमर से पढ़ें, फिर यूनिट टिक करें।"], ["^\\. Weak chapters show up automatically\\.$", ". Weak chapters apne aap dikhte hain.", "। कमज़ोर अध्याय अपने आप दिखते हैं।"], ["^/ goal (.+) h$", "/ goal $1 ghante", "/ लक्ष्य $1 घंटे"], ["^(\\d+) / (\\d+) h done since plan start$", "$1 / $2 ghante plan shuru se ho gaye", "$1 / $2 घंटे योजना शुरू होने से पूरे"], ["^(\\d+) day\\(s\\)$", "$1 din", "$1 दिन"], ["^40 in each$", "har paper me 40", "हर पेपर में 40"], ["^(\\d+) marks in total$", "kul $1 marks", "कुल $1 अंक"], ["^(.+) h/day$", "$1 ghante/din", "$1 घंटे/दिन"], ["^New content needs about$", "Naye content ke liye lagbhag", "नई सामग्री के लिए लगभग"], ["^Exempt with (\\d+) marks \\(earned in (.+)\\)\\. No study needed for this attempt\\.$", "$1 marks par exempt ($2 me mile). Is attempt ke liye padhna nahi.", "$1 अंक पर छूट ($2 में मिले)। इस अटेम्प्ट के लिए पढ़ना नहीं।"], ["^Exemption earned: (.+) \\(till (.+)\\)$", "Exemption mili: $1 ($2 tak)", "छूट मिली: $1 ($2 तक)"], ["^below 40 in (.+)$", "$1 me 40 se kam", "$1 में 40 से कम"], ["^Group (\\d): (\\d+)/(\\d+)$", "Group $1: $2/$3", "ग्रुप $1: $2/$3"], ["^(P\\d): last (\\d+), needs about (\\d+) more marks to reach the average target$", "$1: last $2, average target tak pahunchne ke liye lagbhag $3 marks aur chahiye", "$1: पिछला $2, औसत लक्ष्य तक पहुँचने के लिए लगभग $3 अंक और चाहिए"], ["^Last score: (\\d+)/100 \\(below 40, needs priority\\)$", "Last score: $1/100 (40 se kam, pehle isse karo)", "पिछला स्कोर: $1/100 (40 से कम, पहले इसे करें)"], ["^Last score: (\\d+)/100$", "Last score: $1/100", "पिछला स्कोर: $1/100"], ["^Where you lose marks: (.*)$", "Marks kahan jate hain: $1", "अंक कहाँ जाते हैं: $1"], ["^Last week you logged (.+) h against a goal of (.+) h\\. Recovery: .*$", "Pichle hafte aapne $1 ghante log kiye, goal $2 ghante ka tha. Sudhaar: is hafte roz ek extra block jodo, ek lamba catch-up din nahi, ya goal itna rakho jo nibha sako.", "पिछले सप्ताह आपने $1 घंटे लॉग किए, लक्ष्य $2 घंटे था। सुधार: इस सप्ताह रोज़ एक अतिरिक्त ब्लॉक जोड़ें, एक लंबा भरपाई वाला दिन नहीं, या लक्ष्य उतना रखें जितना निभा सकें।"], ["^across them \\(about (.+) per paper\\)\\.$", "in sab me (lagbhag $1 per paper).", "इन सबमें (लगभग $1 प्रति पेपर)।"], ["^of (.+) and$", "$1 aur", "$1 और"], ["^for (.+): exempt in (.+) \\((\\d+) marks, valid till (.+)\\)\\. You must score at least$", "$1 ke liye: $2 me exempt ($3 marks, $4 tak valid). Aapko kam se kam ye lane honge:", "$1 के लिए: $2 में छूट ($3 अंक, $4 तक मान्य)। आपको कम से कम ये लाने होंगे:"], ["^last date (.+) \\((\\d+) days left\\)\\. With late fee (.+) till (.+)$", "last date $1 ($2 din bache). Late fee $3 ke saath $4 tak", "अंतिम तारीख $1 ($2 दिन बचे)। विलंब शुल्क $3 के साथ $4 तक"], ["^until (.+) \\(then revision starts\\)\\. You plan$", "$1 tak (phir revision shuru). Aap plan karte ho", "$1 तक (फिर रिवीज़न शुरू)। आप रखते हैं"], ["^Last (\\d+) mocks?$", "Pichle $1 mocks", "पिछले $1 मॉक"], ["^Where your marks went \\((\\d+) analysed mocks?\\)$", "Marks kahan gaye ($1 analysed mock)", "अंक कहाँ गए ($1 विश्लेषित मॉक)"], ["^(.+) marks \\((\\d+)%\\)$", "$1 marks ($2%)", "$1 अंक ($2%)"], ["^Marks lost because of each reason \\(total should be about (.+)\\)\\.$", "Har wajah se kitne marks gaye (total lagbhag $1 hona chahiye).", "हर कारण से कितने अंक गए (कुल लगभग $1 होना चाहिए)।"], ["^(\\d+) of (\\d+) earned\\. Tap and hold a badge to see how to earn it\\.$", "$2 me se $1 mil gaye. Badge dabaye rakho to pata chalega kaise milega.", "$2 में से $1 मिले। बैज दबाए रखें तो पता चलेगा कैसे मिलेगा।"], ["^Flash cards due: (\\d+)$", "Flash cards due: $1", "फ़्लैश कार्ड देय: $1"], ["^(\\d+) card\\(s\\)\\. Each comes back after 1, 3, 7 and 21 days\\.$", "$1 card. Har ek 1, 3, 7 aur 21 din baad wapas aata hai.", "$1 कार्ड। हर एक 1, 3, 7 और 21 दिन बाद लौटता है।"], ["^(\\d+) cards added$", "$1 cards add hue", "$1 कार्ड जुड़े"], ["^Badge earned: (.+)$", "Badge mila: $1", "बैज मिला: $1"], ["^You studied 12\\+ hours on (\\d+) of the last 7 days\\.$", "Pichle 7 me se $1 din aapne 12+ ghante padha.", "पिछले 7 में से $1 दिन आपने 12+ घंटे पढ़ा।"], ["^Last 7 days: (.+) h, far above your goal of (.+) h\\.$", "Pichle 7 din: $1 ghante, aapke $2 ghante ke goal se bahut zyada.", "पिछले 7 दिन: $1 घंटे, आपके $2 घंटे के लक्ष्य से बहुत ज़्यादा।"], ["^(\\d+) days in a row with no rest day\\.$", "Lagatar $1 din bina rest day ke.", "लगातार $1 दिन बिना छुट्टी के।"], ["^Your last (\\d+) sessions were rated (.+)/5 for understanding\\. Tired brains learn slowly\\.$", "Aapke pichle $1 sessions ki samajh rating $2/5 rahi. Thaka dimaag dheere seekhta hai.", "आपके पिछले $1 सेशन की समझ रेटिंग $2/5 रही। थका दिमाग धीरे सीखता है।"], ["^(\\d+) ★?$", "$1", "$1"], ["^(\\d+) chapter\\(s\\) due for spaced revision$", "$1 chapter(s) spaced revision ke liye due", "$1 अध्याय स्पेस्ड रिवीज़न के लिए देय"], ["^(\\d+) chapter\\(s\\) split into units$", "$1 chapter(s) units me bante", "$1 अध्याय यूनिट में बँटे"], ["^Group created\\. Code: (.+)$", "Group ban gaya. Code: $1", "ग्रुप बन गया। कोड: $1"], ["^Copy this: (.+)$", "Ye copy karo: $1", "यह कॉपी करें: $1"], ["^Code (.+) • (\\d+) members$", "Code $1 • $2 members", "कोड $1 • $2 सदस्य"], ["^Next: (.+)$", "Agla: $1", "अगला: $1"], ["^Fix this chapter first: (.+)$", "Pehle ye chapter theek karo: $1", "पहले यह अध्याय ठीक करें: $1"], ["^(\\d+)% \\(last week (\\d+)%\\)$", "$1% (pichle hafte $2%)", "$1% (पिछले हफ़्ते $2%)"], ["^Question (\\d+) of (\\d+) \\((\\d+) marks\\)$", "Sawal $1 / $2 ($3 marks)", "प्रश्न $1 / $2 ($3 अंक)"], ["^Over time: (.+)$", "Time zyada laga: $1", "समय ज़्यादा लगा: $1"], ["^Over time on question\\(s\\): (.+)\\. Practise these with a limit\\.$", "In sawalon me time zyada laga: $1. Inhe time limit ke saath practice karo.", "इन प्रश्नों में समय ज़्यादा लगा: $1। इन्हें समय सीमा के साथ अभ्यास करें।"], ["^Last backup was (\\d+) days ago\\.$", "Pichla backup $1 din pehle tha.", "पिछला बैकअप $1 दिन पहले था।"], ["^Last backup: (.+)$", "Pichla backup: $1", "पिछला बैकअप: $1"], ["^(.+) h each$", "Har ek ke $1 ghante", "हर एक के $1 घंटे"], ["^Exam form opens \\((.+)\\)$", "Exam form khulta hai ($1)", "परीक्षा फ़ॉर्म खुलता है ($1)"], ["^Last date for exam form without late fee \\((.+)\\)$", "Exam form ki last date bina late fee ke ($1)", "बिना लेट फ़ीस परीक्षा फ़ॉर्म की अंतिम तारीख ($1)"], ["^Last date for exam form with late fee \\((.+)\\)$", "Exam form ki last date late fee ke saath ($1)", "लेट फ़ीस के साथ परीक्षा फ़ॉर्म की अंतिम तारीख ($1)"], ["^Form correction window ends \\((.+)\\)$", "Form correction ki last date ($1)", "फ़ॉर्म सुधार की अंतिम तारीख ($1)"], ["^Late fee (.+)$", "Late fee $1", "लेट फ़ीस $1"], ["^in (\\d+) days$", "$1 din me", "$1 दिन में"], ["^(\\d+) days ago$", "$1 din pehle", "$1 दिन पहले"], ["^([\\d.]+) marks$", "$1 marks", "$1 अंक"], ["^Updated: (.+)$", "Update hua: $1", "अपडेट हुआ: $1"], ["^Stars come from (\\d+) past paper\\(s\\) \\(PYQ, MTP, RTP\\) checked for you\\. Chapters with the most marks get a star and come first in your tick list\\.$", "Stars $1 purane paper(s) (PYQ, MTP, RTP) se aaye hain jo tumhare liye check kiye gaye. Sabse zyada marks wale chapters ko star milta hai aur wo tick list me pehle aate hain.", "तारे $1 पुराने पेपर (PYQ, MTP, RTP) से आए हैं जो आपके लिए जाँचे गए। सबसे ज़्यादा अंक वाले चैप्टर को तारा मिलता है और वे टिक लिस्ट में पहले आते हैं।"], ["^Questions about your data: (.+)$", "Data ke sawal: $1", "डेटा के सवाल: $1"]]};
var LANGK='ca_studyos_lang',PATC=null;
function getLang(){try{var l=localStorage.getItem(LANGK);return l==='hg'||l==='hi'?l:'en';}catch(e){return 'en';}}
function trCore(c,L){
  var D=I18N[L];
  if(Object.prototype.hasOwnProperty.call(D,c))return D[c];
  if(!PATC)PATC=I18N.pat.map(function(p){return [new RegExp(p[0]),p[1],p[2]];});
  for(var i=0;i<PATC.length;i++){
    var m=c.match(PATC[i][0]);
    if(m){var t=L==='hg'?PATC[i][1]:PATC[i][2];return t.replace(/\$(\d)/g,function(x,n){return m[n]===undefined?'':m[n];});}
  }
  if(c.indexOf(' • ')>0){
    var ps=c.split(' • '),ch=false,o=ps.map(function(p){var r=trCore(p,L);if(r!==p)ch=true;return r;});
    if(ch)return o.join(' • ');
  }
  if(/^[.,;] /.test(c)){var rr=trCore(c.slice(2),L);if(rr!==c.slice(2))return c.slice(0,2)+rr;}
  var ks=Object.keys(D);
  for(var j=0;j<ks.length;j++){var k=ks[j];if(k.length>=10&&c.length>k.length&&c.indexOf(k)===0&&(c.charAt(k.length)===' '||c.charAt(k.length)===':'))return D[k]+' '+trCore(c.slice(k.length).replace(/^ /,''),L);}
  return c;
}
function tr(s){
  var L=getLang();if(L==='en'||!s)return s;
  var m=String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return s;
  var r=trCore(m[2],L);return r===m[2]?s:m[1]+r+m[3];
}
function applyLang(root){
  if(getLang()==='en'||!root)return;
  try{
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
    while((n=w.nextNode()))list.push(n);
    list.forEach(function(nd){var p=nd.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return;var r=tr(nd.nodeValue);if(r!==nd.nodeValue)nd.nodeValue=r;});
    root.querySelectorAll('[placeholder]').forEach(function(e){var v='PH:'+e.getAttribute('placeholder'),r=tr(v);if(r!==v)e.setAttribute('placeholder',r.replace(/^PH:/,''));});
    root.querySelectorAll('[title]').forEach(function(e){var raw=e.getAttribute('title'),r=tr(raw);if(r===raw){var v='TI:'+raw;r=tr(v);if(r===v)return;r=r.replace(/^TI:/,'');}e.setAttribute('title',r);});
  }catch(e){}
}
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var KEY='ca_studyos_v1',TKEY='ca_studyos_theme';

/* ---------- helpers ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function uid(){return Math.random().toString(36).slice(2,9);}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function r1(x){return Math.round(x*10)/10;}
function pad(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function parse(s){var a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2],12,0,0);}
function today(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate(),12,0,0);}
function addDays(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x;}
function diff(a,b){return Math.round((b-a)/864e5);}
function fmt(d){return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear();}
function fmtMin(m){var h=Math.floor(m/60),x=m%60;return (h?h+'h ':'')+(x||!h?x+'m':'');}
function slot(m){return m<=2?0:(m<=6?1:2);}
function aIdx(d){return d.getFullYear()*3+slot(d.getMonth());}
function aLabel(i){return ['Jan','May','Sep'][i%3]+' '+Math.floor(i/3);}
function aDate(i){return new Date(Math.floor(i/3),[0,4,8][i%3],15,12,0,0);}
function courseOf(p){if(!p||!p.level)return COURSES.ca;var l=LEVELS[p.level];return(l&&l.course&&COURSES[l.course])?COURSES[l.course]:COURSES.ca;}
function plab(k){if(!k)return '';if(PAPERS[k]&&PAPERS[k].short)return PAPERS[k].short;var m=k.match(/\d+$/);return m?'P'+m[0]:k;}
function pfull(k){return PAPERS[k]?(plab(k)+' '+PAPERS[k].n):k;}
function weekStart(d){return addDays(d,-((d.getDay()+6)%7));}

/* ---------- storage ---------- */
var storageOK=true;
function load(){
  try{var r=localStorage.getItem(KEY);if(r){var o=JSON.parse(r);if(o&&o.profiles)return o;}}catch(e){storageOK=false;}
  return {v:1,active:null,profiles:[]};
}
var S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){storageOK=false;}}
function theme(){
  var t=null;try{t=localStorage.getItem(TKEY);}catch(e){}
  if(t)return t;
  return (window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
}
function cur(){for(var i=0;i<S.profiles.length;i++)if(S.profiles[i].id===S.active)return S.profiles[i];return S.profiles[0]||null;}

/* ---------- profile ---------- */

var SUB={
'Presentation & Disclosures Based Accounting Standards':['AS 1 Disclosure of Accounting Policies','AS 3 Cash Flow Statements','AS 17 Segment Reporting','AS 18 Related Party Disclosures','AS 24 Discontinuing Operations'],
'Assets Based Accounting Standards':['AS 2 Valuation of Inventories','AS 10 Property, Plant and Equipment','AS 13 Accounting for Investments','AS 16 Borrowing Costs','AS 19 Leases','AS 26 Intangible Assets'],
'Liabilities Based Accounting Standards':['AS 15 Employee Benefits','AS 29 Provisions, Contingent Liabilities and Contingent Assets'],
'Accounting Standards Based on Items Impacting Financial Statements':['AS 4 Contingencies and Events after the Balance Sheet Date','AS 5 Net Profit or Loss, Prior Period Items and Changes in Accounting Policies','AS 11 Effects of Changes in Foreign Exchange Rates','AS 12 Government Grants','AS 14 Accounting for Amalgamations','AS 20 Earnings Per Share','AS 22 Taxes on Income'],
'Business Laws – The Indian Contract Act, 1872':['Unit 1 Nature of Contract and its Essentials','Unit 2 Consideration','Unit 3 Other Essential Elements of a Valid Contract','Unit 4 Performance of Contract','Unit 5 Breach of Contract and its Remedies','Unit 6 Contingent and Quasi Contracts','Unit 7 Contract of Indemnity and Guarantee','Unit 8 Contract of Bailment and Pledge','Unit 9 Contract of Agency'],
'Business Laws – The Sale of Goods Act, 1930':['Unit 1 Formation of the Contract of Sale','Unit 2 Conditions and Warranties','Unit 3 Transfer of Property','Unit 4 Performance of the Contract of Sale','Unit 5 Rights of an Unpaid Seller','Unit 6 Remedies for Breach'],
'Business Laws – The Indian Partnership Act, 1932':['Unit 1 Nature of Partnership','Unit 2 Relations of Partners to One Another','Unit 3 Relations of Partners with Third Parties','Unit 4 Admission, Retirement and Expulsion','Unit 5 Dissolution of Firm','Unit 6 Registration of Firms']
};
function mkCh(grp,unit,status){return {id:uid(),name:grp+' › '+unit,grp:grp,unit:unit,status:status||'todo',conf:3,revs:[]};}
function expandStd(nm){return SUB[nm]?SUB[nm].map(function(u){return mkCh(nm,u);}):[{id:uid(),name:nm,status:'todo',conf:3,revs:[]}];}
function grpOf(c){if(c.grp)return c.grp;var i=c.name.indexOf(' – ');return i>0?c.name.slice(0,i):'';}
function lblOf(c){if(c.unit)return c.unit;var i=c.name.indexOf(' – ');return i>0?c.name.slice(i+3):c.name;}
function starter(k){var o=[];(SYL[k]||[]).forEach(function(n){o=o.concat(expandStd(n));});return o;}

/* ---------- ICAI calendar + syllabus version (can be updated from the cloud without re-uploading this file) ---------- */
var CAL={version:'2026-10-25',attempts:{'Jan 2027':{
  papers:{FD1:'2027-01-03',FD2:'2027-01-05',FD3:'2027-01-07',FD4:'2027-01-09',IN1:'2027-01-02',IN2:'2027-01-04',IN3:'2027-01-06',IN4:'2027-01-08',IN5:'2027-01-10',IN6:'2027-01-12'},
  form:{open:'2026-11-03',last:'2026-11-16',late:'2026-11-19',fee:'Rs 600',correct:'2026-11-22'},
  result:'First week of March 2027 (expected, exact date not announced yet)'}}};
var AIOPEN=false,UCOUNT=null,ANNC=null;
var SLIB=[];
var SBASE='papers/';
(function(){function ld(b){return fetch(b+'library.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){if(!Array.isArray(j))throw 0;SBASE=b;return j;});}
try{ld('papers/').catch(function(){return ld('');}).then(function(j){SLIB=j.filter(function(x){return x&&/^[A-Za-z0-9_\/.-]+\.pdf$/.test(x.file||'');});try{renderKeep();}catch(e){}sProbe();}).catch(function(){});}catch(e){}})();
var SFLAT=false;
function sUrl(f){var r=String(f).replace(/^papers\//,'');return SBASE+(SFLAT?r.split('/').pop():r);}
function sProbe(){if(!SLIB.length)return;var r=String(SLIB[0].file).replace(/^papers\//,'');
  fetch(SBASE+r,{method:'HEAD',cache:'no-cache'}).then(function(a){if(a.ok)return;return fetch(SBASE+r.split('/').pop(),{method:'HEAD',cache:'no-cache'}).then(function(b){if(b.ok){SFLAT=true;try{renderKeep();}catch(e){}}});}).catch(function(){});}
var ATTRANK=['May 2026','Jan 2026','May-Sep 2025','Sep 2025','May 2025','Jan 2025','Sep 2024','Jun 2024','Dec 2023','Nov 2023'];

function applyRemote(r){
  if(!r)return;
  if(r.pyw_global&&typeof r.pyw_global==='object'){var g0={};Object.keys(r.pyw_global).slice(0,40).forEach(function(k){var v=r.pyw_global[k];if(PAPERS[k]&&v&&typeof v.m==='object'){var m0={};Object.keys(v.m).slice(0,200).forEach(function(n){var x=Number(v.m[n]);if(x>0&&x<100000)m0[n]=x;});g0[k]={n:Math.min(9999,Number(v.n)||0),m:m0};}});Object.keys(g0).forEach(function(k){if(Object.keys(g0[k].m).length)GPW[k]=g0[k];});}
  if('ai_open' in r)AIOPEN=r.ai_open===true;
  ANNC=(r.announce&&r.announce.text)?{id:String(r.announce.id||''),text:String(r.announce.text).slice(0,400)}:null;
  if(r.courses_enabled&&typeof r.courses_enabled==='object'){try{localStorage.setItem('ca_studyos_courses_enabled',JSON.stringify(r.courses_enabled));}catch(e){}}
  if(r.calendar&&r.calendar.attempts){CAL.attempts=Object.assign({},CAL.attempts,r.calendar.attempts);if(r.calendar.version)CAL.version=r.calendar.version>CAL.version?r.calendar.version:CAL.version;}
  if(r.icai_news&&Array.isArray(r.icai_news.items))NEWSR=r.icai_news.items.filter(newsOk).slice(0,60);
  if(r.icai_news_feed&&Array.isArray(r.icai_news_feed.items)){NEWSF=r.icai_news_feed.items.filter(feedOk).slice(0,30);NEWSFU=String(r.icai_news_feed.updated||'').slice(0,40);}
  if(r.icai_docs&&Array.isArray(r.icai_docs.items)){DOCS=r.icai_docs.items.filter(docOk).slice(0,500);DOCSU=String(r.icai_docs.updated||'').slice(0,40);}
  var y=r.syllabus;
  if(y&&y.version&&y.version>SYLVER){
    SYLVER=y.version;SYLINFO=y.note||'';
    if(y.SYL)SYL=Object.assign({},SYL,y.SYL);
    if(y.SUB)SUB=Object.assign({},SUB,y.SUB);
    SYLREM=y.remove||{};
  }
}
try{applyRemote(JSON.parse(localStorage.getItem(RCK)||'null'));}catch(e){}
function icaiStart(level,groups,label){
  var e=CAL.attempts[label];if(!e||!LEVELS[level])return null;
  var L=LEVELS[level],ks=[];
  (groups||[]).forEach(function(g){if(L.groups[g])ks=ks.concat(L.groups[g].p);});
  var ds=ks.map(function(k){return e.papers[k];}).filter(Boolean).sort();
  return ds[0]||null;
}
function normP(P){
  var ch=false;
  if(P&&P.level&&LEVELS[P.level]){
    var L=LEVELS[P.level];
    Object.keys(L.groups||{}).forEach(function(g){
      (L.groups[g].p||[]).forEach(function(k){
        if(!P.papers[k]&&PAPERS[k]){
          P.papers[k]={h:PAPERS[k].h,focus:false,conf:3,ch:starter(k)};
          ch=true;
        }
      });
    });
  }
  if(P.dateAuto===undefined){var lab0=aLabel(aIdx(parse(P.examDate)));P.dateAuto=(P.examDate===iso(aDate(aIdx(parse(P.examDate)))))||(P.examDate===icaiStart(P.level,P.groups,lab0));}
  if(P.dateAuto){
    var d=icaiStart(P.level,P.groups,aLabel(aIdx(parse(P.examDate))));
    if(d&&d!==P.examDate){P.examDate=d;ch=true;}
  }
  if(!P.misMig){P.misMig=true;P.mis=P.mis||[];P.sessions.forEach(function(x){if(x.mistakes)P.mis.push({id:uid(),k:x.paper,ch:x.chapter||'',text:x.mistakes,cause:'concept',date:x.date,due:(iso(addDays(parse(x.date),3))<iso(today())?iso(today()):iso(addDays(parse(x.date),3))),step:0,done:false});});ch=true;}
  if(P.sylVer===undefined)P.sylVer='0';
  if(P.sylVer<SYLVER){var df=sylDiff(P);if(df.add+df.rem+df.mig===0){P.sylVer=SYLVER;ch=true;}}
  if(ch){P.dirty=true;save();schedSync();}
}
function sylDiff(P){
  var add=0,rem=0,mig=0;
  Object.keys(P.papers).forEach(function(k){
    var have={};P.papers[k].ch.forEach(function(x){have[x.name.toLowerCase()]=1;});
    (SYL[k]||[]).forEach(function(nm){
      if(SUB[nm]){if(have[nm.toLowerCase()])mig++;SUB[nm].forEach(function(u){if(!have[(nm+' › '+u).toLowerCase()])add++;});}
      else if(!have[nm.toLowerCase()])add++;
    });
    (SYLREM[k]||[]).forEach(function(nm){P.papers[k].ch.forEach(function(x){if((x.name.toLowerCase()===nm.toLowerCase()||(x.grp||'').toLowerCase()===nm.toLowerCase())&&!x.removed)rem++;});});
  });
  return {add:add,rem:rem,mig:mig};
}
function applySyl(P){
  var added=0,removed=0,flagged=0;
  Object.keys(P.papers).forEach(function(k){
    var Lc=P.papers[k].ch,have={};Lc.forEach(function(x){have[x.name.toLowerCase()]=1;});
    (SYL[k]||[]).forEach(function(nm){
      if(SUB[nm]){
        var idx=-1;Lc.forEach(function(x,i){if(x.name===nm)idx=i;});
        var st='todo',old=null;
        if(idx>=0){old=Lc[idx];st=old.status;Lc.splice(idx,1);}
        var items=SUB[nm].filter(function(u){return !have[(nm+' › '+u).toLowerCase()];}).map(function(u){var c=mkCh(nm,u,st);if(old&&st==='done'){c.doneOn=old.doneOn;c.revs=old.revs||[];c.conf=old.conf||3;}return c;});
        Array.prototype.splice.apply(Lc,[idx>=0?idx:Lc.length,0].concat(items));added+=items.length;
      }else if(!have[nm.toLowerCase()]){Lc.push({id:uid(),name:nm,status:'todo',conf:3,revs:[]});added++;}
    });
    (SYLREM[k]||[]).forEach(function(nm){
      for(var i=Lc.length-1;i>=0;i--){
        var x=Lc[i];
        if(x.name.toLowerCase()===nm.toLowerCase()||(x.grp||'').toLowerCase()===nm.toLowerCase()){
          if(x.status==='todo'){Lc.splice(i,1);removed++;}else if(!x.removed){x.removed=true;flagged++;}
        }
      }
    });
  });
  P.sylVer=SYLVER;
  return {added:added,removed:removed,flagged:flagged};
}
var CFGTS={};try{CFGTS=JSON.parse(localStorage.getItem('ca_studyos_remote_ts')||'{}')||{};}catch(e){}
function cfgTsSave(){try{localStorage.setItem('ca_studyos_remote_ts',JSON.stringify(CFGTS));}catch(e){}}
async function fetchRemote(){
  try{
    if(!cloud.client)return false;
    var r=await cloud.client.from('app_config').select('key,value,updated_at');
    if(r.error||!r.data)return false;
    var o={};r.data.forEach(function(x){o[x.key]=x.value;if(x.updated_at)CFGTS['u_'+x.key]=x.updated_at;});
    CFGTS.checked=new Date().toISOString();cfgTsSave();
    if(!o.calendar&&!o.syllabus&&!o.icai_news&&!o.icai_news_feed&&!o.pyw_global&&!('ai_open' in o)&&!o.announce&&!o.courses_enabled)return true;
    try{localStorage.setItem(RCK,JSON.stringify(o));}catch(e){}
    applyRemote(o);renderKeep();return true;
  }catch(e){return false;}
}
async function masterSync(){
  if(!(cloud.isAdmin||cloud.isOwner)){toast('Admin only');return;}
  if(ui.msync&&ui.msync.run)return;
  var L=[];ui.msync={run:true,L:L};renderKeep();
  async function step(n,fn){var o={n:n,ok:true,m:'',t:Date.now()};try{o.m=String((await fn())||'OK');}catch(e){o.ok=false;o.m=String(e&&e.message||e||'failed').slice(0,90);}o.t=Date.now();L.push(o);renderKeep();}
  function jget(u){return fetch(u+(u.indexOf('?')<0?'?':'&')+'v='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();});}
  await step('Cloud config (calendar, syllabus, news)',async function(){var ok=await fetchRemote();if(!ok)throw new Error('could not read cloud');return 'calendar '+CAL.version+' • syllabus '+SYLVER;});
  await step('My profile (cloud sync)',async function(){cloud.busy=false;await syncAll();return cloud.syncMsg||'done';});
  await step('Partner progress',async function(){await refreshPartner();return 'done';});
  await step('Admin data (users, orders, queues)',async function(){await loadAdmin();return 'done';});
  await step('Study library (papers)',async function(){var j=await jget(SBASE+'library.json');return (Array.isArray(j)?j.length:0)+' PDFs listed';});
  await step('NCERT / school PDFs',async function(){var j=await jget('school-pdfs.json');ui.schoolPdfs=j||{};var n=0;Object.keys(j||{}).forEach(function(k){if(Array.isArray(j[k]))n+=j[k].length;});if(!n)throw new Error('file is empty: run Studify data sync on GitHub');return n+' links';});
  await step('Board news + PYQ',async function(){var j=await jget('board-data.json');ui.boardData=j||{};CFGTS.board=j.updated||'';cfgTsSave();return (j.pyq||[]).length+' PYQ • updated '+(j.updated||'?');});
  await step('CS / CMA / NEET-JEE / Govt / College',async function(){var j=await jget('hub-data.json');ui.hubData=j||{};CFGTS.hub=j.updated||'';cfgTsSave();return 'updated '+(j.updated||'?');});
  await step('ICAI documents list',async function(){HLOAD=0;var j=await jget('icai-docs/index.json');hdocLoad();return ((j&&j.items)||[]).length+' items';});
  await step('App files (service worker)',async function(){if(!('serviceWorker' in navigator))return 'no service worker';var reg=await navigator.serviceWorker.getRegistration();if(!reg)return 'not installed';await reg.update();return reg.waiting?'new version ready: close and reopen the app':'latest version';});
  CFGTS.master=new Date().toISOString();cfgTsSave();
  ui.msync={run:false,L:L};renderKeep();
  var bad=L.filter(function(x){return !x.ok;}).length;toast(bad?bad+' item(s) failed':'Everything synced');
}
function masterCard(){
  if(!(cloud.isAdmin||cloud.isOwner))return '';
  var m=ui.msync,h='<div class="card" style="border-color:var(--ac)"><h3>Master sync (admin)</h3><div class="mut">Refreshes everything: cloud config, your profile, partners, admin data, all study data files and the app version.'+(CFGTS.master?' Last full sync: <b>'+esc(fmtTs(CFGTS.master))+'</b>':'')+'</div>'+
    '<div class="row" style="margin-top:8px"><button class="btn" data-act="msync"'+(m&&m.run?' disabled':'')+'>'+(m&&m.run?'Syncing\u2026':'Sync everything now')+'</button></div>';
  if(m&&m.L.length){h+='<div style="margin-top:8px">';m.L.forEach(function(x){h+='<div class="mut" style="white-space:normal">'+(x.ok?'\u2705 ':'\u274C ')+'<b>'+esc(x.n)+'</b> \u2022 '+esc(fmtTs(new Date(x.t).toISOString()))+'<br>'+esc(x.m)+'</div>';});h+='</div>';}
  return h+'</div>';
}

/* ---------- timer, weak chapters, streak, weekly report, reminder ---------- */
var TMK='ca_studyos_timer';
function tmGet(){try{return JSON.parse(localStorage.getItem(TMK)||'null');}catch(e){return null;}}
function tmSet(v){try{if(v)localStorage.setItem(TMK,JSON.stringify(v));else localStorage.removeItem(TMK);}catch(e){}}
function p2(n){return (n<10?'0':'')+n;}
function tmMs(t){return (t.acc||0)+(t.t0?Date.now()-t.t0:0);}
var TOK='ca_studyos_tmopts',TRK='ca_studyos_trev';
function tmOpts(){var o=null;try{o=JSON.parse(localStorage.getItem(TOK)||'null');}catch(e){}o=o||{};return {strict:o.strict===true,brk:o.brk!==false,every:[30,45,60,90].indexOf(Number(o.every))>=0?Number(o.every):60,lock:typeof o.lock==='string'?o.lock:''};}
function tmOptSave(o){try{localStorage.setItem(TOK,JSON.stringify(o));}catch(e){}}
function tmRev(){try{return Number(localStorage.getItem(TRK))||0;}catch(e){return 0;}}
function tmSetRev(r){try{localStorage.setItem(TRK,String(r));}catch(e){}}
var tmPushT=null;
function tmPush(){
  if(!cloud.client||!cloud.user)return;
  var rev=Math.max(Date.now(),tmRev()+1);tmSetRev(rev);
  var t=tmGet(),st=null;
  if(t){st={sid:t.sid||'',pid:t.pid,k:t.k,ch:t.ch||'',t0:t.t0||0,acc:Math.round(t.acc||0),paused:!!t.paused,manual:!!t.manual,rest:t.rest||0,brk:t.brk||0,broke:t.broke||0};}
  var o=tmOpts();
  clearTimeout(tmPushT);
  tmPushT=setTimeout(function(){rpc('timer_put',{p_state:st,p_rev:rev,p_every:o.brk?o.every:0}).catch(function(){});},150);
}
function tmSave(v){tmSet(v);tmPush();}

/* ---------- Windows desktop app bridge (active only inside the Studify CA Windows app) ---------- */
var DSK=window.studifyDesktop||null,dsk={away:0,awayStart:0,dis:0,sid:'',ldT:0,fg:null,warned:false};
var DAK='ca_studyos_dskallow';
function dskAllowed(){try{var a=JSON.parse(localStorage.getItem(DAK)||'[]');return a instanceof Array?a:[];}catch(e){return [];}}
function dskSetAllowed(a){try{localStorage.setItem(DAK,JSON.stringify(a));}catch(e){}}
var DN={chrome:'Google Chrome',msedge:'Microsoft Edge',firefox:'Firefox',brave:'Brave',opera:'Opera',winword:'Word',excel:'Excel',powerpnt:'PowerPoint',acrord32:'Adobe Reader',acrobat:'Adobe Acrobat',notepad:'Notepad',code:'VS Code',whatsapp:'WhatsApp',telegram:'Telegram',spotify:'Spotify',vlc:'VLC',explorer:'File Explorer',discord:'Discord',applicationframehost:'Windows apps (Photos, Calculator...)','studify ca':'Studify CA',electron:'Studify CA'};
function dskName(p){return DN[p]||p;}
function dskMin(m){return (m>=60?Math.floor(m/60)+'h ':'')+(m%60)+'m';}
function dskOnActive(a){
  if(!a)return;
  dsk.fg=a;
  var t=tmGet(),run=!!(t&&t.t0&&!t.paused&&!t.rest);
  if(t&&t.sid!==dsk.sid){dsk.sid=t.sid;dsk.dis=0;dsk.away=0;dsk.awayStart=0;dsk.warned=false;}
  var ok=a.self||a.idle>300||dskAllowed().indexOf(a.proc)>=0;
  if(!run||ok){
    var back=run&&dsk.away>=5;
    dsk.away=0;dsk.awayStart=0;dsk.warned=false;
    if(back)renderKeep();
    return;
  }
  var dt=a.dt||2;
  if(!dsk.awayStart)dsk.awayStart=Date.now()-dt*1000;
  dsk.away+=dt;dsk.dis+=dt;
  if(dsk.away>=10){
    if(tmOpts().strict){
      t.acc=(t.acc||0)+Math.max(0,dsk.awayStart-t.t0);t.t0=0;t.paused=true;delete t.manual;t.broke=(t.broke||0)+1;
      dsk.away=0;dsk.awayStart=0;dsk.warned=false;
      tmSave(t);render();
      try{DSK.notify('Focus broken','Timer paused: you switched to '+dskName(a.proc)+'. Come back to Studify CA and tap Resume.');}catch(e){}
    }else if(!dsk.warned){
      dsk.warned=true;
      try{DSK.notify('Back to studying','You are in '+dskName(a.proc)+' while your study timer is running.');}catch(e){}
    }
  }
}
function dskLoad(){
  if(!DSK||Date.now()-dsk.ldT<15000)return;
  dsk.ldT=Date.now();
  try{DSK.getUsage().then(function(u){ui.dskU=u;renderKeep();}).catch(function(){});}catch(e){}
}
function natApps(){return ui.natApps||null;}
function natAuto(){try{return localStorage.getItem('studify_nat_auto')!=='0';}catch(e){return true;}}
function natSync(){
  var N=window.StudifyAndroid;if(!N||!N.setSession)return;
  var t=tmGet(),act=!!(t&&!t.rest&&(t.t0||t.paused));
  try{
    if(!ui.natDefInit){ui.natDefInit=true;var done=localStorage.getItem('studify_nat_defs2');if(!done){var cur0=JSON.parse(N.getAllowed());if(!cur0.length)N.setAllowed(N.defaultAllowed());localStorage.setItem('studify_nat_defs2','1');}}
    if(act!==ui.natSess){ui.natSess=act;N.setSession(act);}
    if(act&&natAuto()&&!N.isBlocking()){if(N.hasUsageAccess()&&N.hasOverlay()){N.startBlock();ui.natAutoOn=true;}}
    if(!act&&ui.natAutoOn&&N.isBlocking()){N.stopBlock();ui.natAutoOn=false;}
  }catch(e){}
}
function natUsageHtml(N){
  var u=[];try{u=JSON.parse(N.sessionUsage()||'[]');}catch(e){}
  if(!u.length)return '<div class="mut" style="margin-top:6px">Apps used during your study session will show here.</div>';
  var h='<div style="margin-top:8px"><b>Apps used this study session</b>';
  u.slice(0,8).forEach(function(x){var m=Math.round(x.secs/60);h+='<div class="row" style="justify-content:space-between"><span>'+esc(x.name)+'</span><span class="mut">'+(m>=1?m+' min':x.secs+' sec')+'</span></div>';});
  return h+'</div>';
}
function natReport(){
  try{
    var N=window.StudifyAndroid;if(!N||!N.takeDistractions||!cloud.client||!cloud.user)return;
    var q=JSON.parse(N.takeDistractions()||'[]'),seen={},u=[];
    q.forEach(function(x){if(!seen[x]){seen[x]=1;u.push(x);}});
    u.slice(0,3).forEach(function(app){rpc('report_distraction',{p_app:app}).catch(function(){});});
  }catch(e){}
}
window.addEventListener('studify-native-resume',function(){setTimeout(natReport,1500);});
function natCard(){
  var N=window.StudifyAndroid;if(!N)return '';
  var on=false,uOk=false,oOk=false,blocked=[];
  try{on=N.isBlocking();uOk=N.hasUsageAccess();oOk=N.hasOverlay();blocked=JSON.parse(N.getAllowed());}catch(e){}
  var h='<div class="card"><h3>Android app: notifications and focus</h3>';
  h+='<div class="mut">Notifications: '+(N.notificationsAllowed()?'allowed':'<b>blocked</b>')+'</div>';
  h+='<div class="row" style="margin-top:8px"><button class="btn" data-act="antest">Send test notification</button>'+(N.notificationsAllowed()?'':'<button class="btn sec" data-act="annotif">Allow notifications</button>')+'</div>';
  h+='<h4 style="margin:14px 0 4px">App blocker</h4><div class="mut">While focus is ON, only the apps you tick as ALLOWED can open. Every other app is blocked. Phone, keyboard and Settings always work. You must allow two permissions once.</div>';
  h+='<div class="row" style="margin-top:8px">'+(uOk?'<span class="chip ok">Usage access: on</span>':'<button class="btn sec sm" data-act="anusage">1. Allow usage access</button>')+(oOk?'<span class="chip ok">Display over apps: on</span>':'<button class="btn sec sm" data-act="anoverlay">2. Allow display over apps</button>')+'</div>';
  h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" data-chg="nat_auto"'+(natAuto()?' checked':'')+'> Turn focus on automatically when I start the study timer</label>';
  h+='<div class="mut" style="margin-top:8px">Allowed apps: '+blocked.length+'</div>';
  var dis=0;try{dis=N.distractionsToday();}catch(e){}
  h+='<div class="mut">Distractions caught today: <b>'+dis+'</b></div>';
  h+='<div class="row" style="margin-top:6px"><button class="btn sec sm" data-act="anapps">'+(natApps()?'Refresh app list':'Choose allowed apps')+'</button></div>';
  var L=natApps();
  if(L){h+='<div style="max-height:260px;overflow:auto;margin-top:8px">';L.forEach(function(x){h+='<label style="display:flex;gap:8px;align-items:center;padding:6px 0;color:var(--tx)"><input type="checkbox" data-act="antog" data-p="'+esc(x.pkg)+'"'+(blocked.indexOf(x.pkg)>=0?' checked':'')+'> '+esc(x.name)+'</label>';});h+='</div>';}
  if(cloud.user)h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" data-chg="alertpartner"'+(cloud.alertPartner===false?'':' checked')+'> Tell my partner when I open a blocked app</label>';
  h+=natUsageHtml(N);
  h+='<div class="row" style="margin-top:8px"><button class="btn sec sm" data-act="anbattery">Allow background running</button></div><div class="mut">If alerts stop coming, tap this and choose Allow. Some phones also need Studify CA set to "No restrictions" in battery settings.</div>';
  h+='<div class="row" style="margin-top:10px">'+(on?'<button class="btn danger" data-act="anstop">Turn focus OFF</button>':'<button class="btn" data-act="anstart">Turn focus ON</button>')+'</div></div>';
  return h;
}
function dskNotifCard(){
  return '<div class="card"><h3>Notifications (Windows)</h3><div class="mut">Break reminders and focus alerts show as Windows notifications. Tap the button to check they work. If nothing appears, open Windows Settings → System → Notifications and turn on Studify CA (and switch off Focus assist / Do not disturb).</div><div style="margin-top:8px"><button class="btn" data-act="dsktest">Send test notification</button></div></div>';
}
function dskCard(){
  if(!DSK)return '';
  dskLoad();
  var u=ui.dskU,al=dskAllowed(),rows='',auto='0';
  try{auto=localStorage.getItem('ca_studyos_dskauto')||'0';}catch(e){}
  if(u&&u.apps){
    var ks=Object.keys(u.apps).filter(function(k){return u.apps[k]>=60;}).sort(function(a,b){return u.apps[b]-u.apps[a];}).slice(0,12);
    rows=ks.map(function(k){
      var m=Math.round(u.apps[k]/60),me=(k==='studify ca'||k==='electron');
      return '<label style="display:flex;gap:8px;align-items:center;color:var(--tx);padding:3px 0"><input type="checkbox" data-chg="dskallow" data-o="'+esc(k)+'"'+((me||al.indexOf(k)>=0)?' checked':'')+(me?' disabled':'')+'><span style="flex:1">'+esc(dskName(k))+'</span><span class="mut">'+dskMin(m)+'</span></label>';
    }).join('');
  }
  return '<div class="card"><h3>Windows app: focus tracking</h3>'+
    '<div class="mut">While your study timer runs, this app notices which Windows app is in front. Apps you tick below count as study apps (PDF reader, Word and so on). Studify CA itself is always allowed. If you are idle for 5 minutes it is not counted.</div>'+
    '<div style="margin-top:8px"><b>Today on this laptop</b></div>'+
    (rows||'<div class="mut">Your app usage appears here after a few minutes.</div>')+
    '<div class="mut" style="margin-top:6px">Websites show only as the browser (for example Google Chrome). Tick your browser only if you study from websites. This list stays on this laptop and is never uploaded.</div>'+
    '<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" data-chg="dskauto"'+(auto==='1'?' checked':'')+'> Start Studify CA when Windows starts</label>'+
    '<div class="mut" style="margin:4px 0 0 24px">Closing the window keeps it running in the tray so tracking continues. Right-click the tray icon to quit.</div></div>';
}
async function tmPull(){
  if(!cloud.client||!cloud.user)return;
  var r=null;try{r=await rpc('timer_get',{});}catch(e){return;}
  if(!r||typeof r.rev!=='number'||r.rev<=tmRev())return;
  var cur0=tmGet(),before=JSON.stringify(cur0),nt=r.state&&typeof r.state==='object'?r.state:null;
  if(nt){
    var pr=null;S.profiles.forEach(function(p){if(p.id===nt.pid)pr=p;});
    if(!pr){var cp=cur();if(cp)nt.pid=cp.id;}
    if(!nt.sid)nt.sid='x'+r.rev;
  }
  tmSetRev(r.rev);
  if(JSON.stringify(nt)===before)return;
  tmSet(nt);
  if(nt&&!cur0)toast('Your timer is running (started on another device)');
  if(!nt&&cur0)toast('Timer was stopped on another device');
  if(ui.modal&&ui.modal.type==='session'&&ui.modal.timer)return;
  renderKeep();
}
function tmText(t){var s=Math.max(0,Math.floor(tmMs(t)/1000));return p2(Math.floor(s/3600))+':'+p2(Math.floor(s/60)%60)+':'+p2(s%60);}
function streakDays(P){
  var t=today(),days={};P.sessions.forEach(function(s){days[s.date]=(days[s.date]||0)+s.min;});
  var n=0,d=t;if(!days[iso(d)])d=addDays(d,-1);
  while(days[iso(d)]>0){n++;d=addDays(d,-1);}
  return n;
}
function weakChapters(P,study,n){
  var out=[];
  study.forEach(function(k){
    P.papers[k].ch.forEach(function(ch){
      if(ch.removed)return;
      var sc=0,why=[];
      if(ch.status!=='todo'&&ch.conf<=2){sc+=3-ch.conf;why.push('low confidence');}
      var mis=0,low=0;
      P.sessions.forEach(function(s){if(s.paper===k&&s.chapter===ch.name){if(s.mistakes)mis++;if(s.rating&&s.rating<=2)low++;}});
      if(mis){sc+=mis;why.push(mis+' mistake note'+(mis>1?'s':''));}
      if(low){sc+=low;why.push('understood poorly');}
      if(sc>0)out.push({k:k,ch:ch,sc:sc,why:why.join(', ')});
    });
  });
  return out.sort(function(a,b){return b.sc-a.sc;}).slice(0,n||5);
}
function weekReport(P){
  var t=today(),ws=weekStart(t),pw=addDays(ws,-7);
  var th=sessMins(P,ws,addDays(ws,6))/60,lh=sessMins(P,pw,addDays(pw,-1+7))/60;
  var a=iso(ws),b=iso(addDays(ws,6)),chD=0;
  var per={};
  P.sessions.forEach(function(s){if(s.date>=a&&s.date<=b)per[s.paper]=(per[s.paper]||0)+s.min;});
  Object.keys(P.papers).forEach(function(k){P.papers[k].ch.forEach(function(c){if(c.status==='done'&&c.doneOn&&c.doneOn>=a&&c.doneOn<=b)chD++;});});
  var top=Object.keys(per).sort(function(x,y){return per[y]-per[x];})[0];
  var mk=P.mocks.filter(function(m){return m.date>=a&&m.date<=b;}).length;
  return {th:r1(th),lh:r1(lh),ch:chD,top:top?pfull(top):'',topH:top?r1(per[top]/60):0,mocks:mk,streak:streakDays(P),days:t,goal:P.weeklyGoal};
}
function weekText(P){
  var w=weekReport(P);
  return 'Studify CA weekly report ('+P.name+')\n'+'Study this week: '+w.th+' h (goal '+w.goal+' h, last week '+w.lh+' h)\n'+'Chapters/units finished: '+w.ch+'\n'+'Mock tests: '+w.mocks+'\n'+(w.top?'Most time on: '+w.top+' ('+w.topH+' h)\n':'')+'Study streak: '+w.streak+' day(s)\nNext week: '+weekFix(P,w);
}
function icsText(hhmm,url){
  var t=new Date(),y=t.getUTCFullYear(),stamp=''+y+p2(t.getUTCMonth()+1)+p2(t.getUTCDate())+'T'+p2(t.getUTCHours())+p2(t.getUTCMinutes())+'00Z';
  var n=new Date(),day=''+n.getFullYear()+p2(n.getMonth()+1)+p2(n.getDate()),hm=String(hhmm||'06:30').replace(':','');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Studify CA//EN','BEGIN:VEVENT','UID:studyos-daily@studyos','DTSTAMP:'+stamp,'DTSTART:'+day+'T'+hm+'00','DURATION:PT30M','RRULE:FREQ=DAILY','SUMMARY:Studify CA: open today\'s plan','DESCRIPTION:'+url,'URL:'+url,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Study time','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
}
function streamTargetOptions(cid, lvl, curDate){
  var dNow=new Date();
  var yr=dNow.getFullYear();
  if(cid==='school'){
    return {
      secTitle:'3. Exam target & date sheet',
      label:'Target School Exam',
      hint:'Select your school or board exam date from your date sheet.',
      options:[
        {label:'Annual Board / Final Exam (Feb - Mar '+(yr+1)+')',date:(yr+1)+'-02-15'},
        {label:'Pre-Board Exam (Dec '+yr+' - Jan '+(yr+1)+')',date:yr+'-12-15'},
        {label:'Half-Yearly / Mid-Term Exam (Sep '+(yr+1)+')',date:(yr+1)+'-09-15'},
        {label:'Annual Board Exam (Feb - Mar '+(yr+2)+')',date:(yr+2)+'-02-15'},
        {label:'Custom Date from Date Sheet',date:curDate||((yr+1)+'-03-01')}
      ]
    };
  }
  if(cid==='college'){
    return {
      secTitle:'3. Exam term & semester timetable',
      label:'Exam Session / Semester',
      hint:'Adjust this date to match your university semester / annual exam timetable.',
      options:[
        {label:'Even Semester Exams (May - June '+(yr+1)+')',date:(yr+1)+'-05-15'},
        {label:'Odd Semester Exams (Nov - Dec '+yr+')',date:yr+'-12-01'},
        {label:'Annual University Exam (April - May '+(yr+1)+')',date:(yr+1)+'-05-01'},
        {label:'Odd Semester Exams (Nov - Dec '+(yr+1)+')',date:(yr+1)+'-12-01'},
        {label:'Custom Date from College Timetable',date:curDate||((yr+1)+'-05-15')}
      ]
    };
  }
  if(cid==='gov'){
    var opts=[];
    if(lvl==='upsc'){
      opts.push({label:'UPSC Civil Services Prelims (May '+(yr+1)+')',date:(yr+1)+'-05-23'});
      opts.push({label:'UPSC Civil Services Mains (Sep '+(yr+1)+')',date:(yr+1)+'-09-18'});
    }else if(lvl==='ras'){
      opts.push({label:'RAS Prelims Exam ('+(yr+1)+')',date:(yr+1)+'-10-15'});
      opts.push({label:'RAS Mains Examination ('+(yr+1)+')',date:(yr+1)+'-06-20'});
    }else if(lvl==='cds'){
      opts.push({label:'CDS Exam 1 (April '+(yr+1)+')',date:(yr+1)+'-04-18'});
      opts.push({label:'CDS Exam 2 (September '+(yr+1)+')',date:(yr+1)+'-09-05'});
    }else if(lvl==='nda'){
      opts.push({label:'NDA Exam 1 (April '+(yr+1)+')',date:(yr+1)+'-04-18'});
      opts.push({label:'NDA Exam 2 (September '+(yr+1)+')',date:(yr+1)+'-09-05'});
    }else if(lvl==='reet'){
      opts.push({label:'REET Examination Cycle ('+(yr+1)+')',date:(yr+1)+'-07-25'});
    }else if(lvl==='ssc_cgl'){
      opts.push({label:'SSC CGL Tier-1 Exam ('+(yr+1)+')',date:(yr+1)+'-09-15'});
    }else{
      opts.push({label:'Bank PO / Clerk Prelims ('+(yr+1)+')',date:(yr+1)+'-08-20'});
    }
    opts.push({label:'Custom Date from Notification',date:curDate||((yr+1)+'-05-20')});
    return {
      secTitle:'3. Target exam & notification schedule',
      label:'Target Exam Cycle',
      hint:'Set your exam date as per official recruitment notification.',
      options:opts
    };
  }
  if(cid==='med_eng'){
    var opts=[];
    if(lvl==='neet'){
      opts.push({label:'NEET UG Exam (First Sunday of May '+(yr+1)+')',date:(yr+1)+'-05-02'});
      opts.push({label:'NEET UG Exam (May '+(yr+2)+')',date:(yr+2)+'-05-07'});
    }else{
      opts.push({label:'JEE Main Session 1 (January '+(yr+1)+')',date:(yr+1)+'-01-24'});
      opts.push({label:'JEE Main Session 2 (April '+(yr+1)+')',date:(yr+1)+'-04-06'});
      opts.push({label:'JEE Advanced (May/June '+(yr+1)+')',date:(yr+1)+'-05-28'});
    }
    opts.push({label:'Custom Date from NTA Schedule',date:curDate||((yr+1)+'-05-02')});
    return {
      secTitle:'3. Target entrance & test session',
      label:'Target Entrance Session',
      hint:'Set your scheduled exam date from NTA announcement.',
      options:opts
    };
  }
  if(cid==='cs'){
    return {
      secTitle:'3. ICSI exam session & schedule',
      label:'ICSI Exam Session',
      hint:'Set as per ICSI official June / December exam schedule.',
      options:[
        {label:'June '+(yr+1)+' Session',date:(yr+1)+'-06-01'},
        {label:'December '+(yr+1)+' Session',date:(yr+1)+'-12-21'},
        {label:'June '+(yr+2)+' Session',date:(yr+2)+'-06-01'},
        {label:'Custom Exam Date',date:curDate||((yr+1)+'-06-01')}
      ]
    };
  }
  if(cid==='cma'){
    return {
      secTitle:'3. ICMAI exam term & schedule',
      label:'ICMAI Exam Term',
      hint:'Set as per ICMAI official June / December term schedule.',
      options:[
        {label:'June '+(yr+1)+' Term',date:(yr+1)+'-06-11'},
        {label:'December '+(yr+1)+' Term',date:(yr+1)+'-12-10'},
        {label:'June '+(yr+2)+' Term',date:(yr+2)+'-06-11'},
        {label:'Custom Exam Date',date:curDate||((yr+1)+'-06-11')}
      ]
    };
  }
  return null;
}

function onbDate(o){
  var c=(o&&o.course)||(o&&o.level&&LEVELS[o.level]&&LEVELS[o.level].course)||'ca';
  if(c==='ca'){
    var gs=o.level==='foundation'?['ALL']:[o.g1?'G1':null,o.g2?'G2':null].filter(Boolean);
    var d=icaiStart(o.level,gs,aLabel(o.idx));
    o.date=d||iso(aDate(o.idx));o.auto=true;o.hasIcai=!!d;
    return;
  }
  var stTarget=streamTargetOptions(c, o.level, o.date);
  if(stTarget&&stTarget.options&&stTarget.options.length){
    var sIdx=(typeof o.sessionIdx==='number'&&o.sessionIdx>=0&&o.sessionIdx<stTarget.options.length)?o.sessionIdx:0;
    o.sessionIdx=sIdx;
    if(!o.date||o.auto){
      o.date=stTarget.options[sIdx].date;
      o.auto=true;
    }
  }
  o.hasIcai=false;
}
function newProfile(o){
  var L=LEVELS[o.level],papers={};
  Object.keys(L.groups).forEach(function(g){L.groups[g].p.forEach(function(k){papers[k]={h:PAPERS[k].h,focus:false,conf:3,ch:starter(k)};});});
  return {id:uid(),name:o.name||'Student',level:o.level,groups:o.groups,examDate:o.examDate,dailyHours:o.dailyHours,
    weeklyGoal:Math.round(o.dailyHours*6),target:50,rest:o.rest,planStart:iso(today()),papers:papers,attempts:[],sessions:[],mocks:[],created:iso(today()),dateAuto:!!o.dateAuto,sylVer:SYLVER};
}

/* ---------- stream-specific pass criteria & results analysis ---------- */
function passCriteriaOf(P){
  var L=(P&&LEVELS[P.level])||{}, c=L.course||'ca';
  if(c==='school') return {minSub:33, minAgg:0.33, hasExempt:false, label:'33% per subject (Board standard)'};
  if(c==='gov') return {minSub:33, minAgg:0.50, hasExempt:false, label:'Cut-off target: 33% min / 50%+ qualifying aggregate'};
  if(c==='med_eng') return {minSub:40, minAgg:0.50, hasExempt:false, label:'Percentile target: 40% min / 50%+ qualifying aggregate'};
  if(c==='college'){
    if(P&&P.level&&['bcom','bcom_h','baf','bbi','bfm','btech_cs','btech_ai','bca','bsc','bsc_bio','bsc_cs','ba','ba_eng','ba_soc','llb','bba'].indexOf(P.level)>=0)
      return {minSub:35, minAgg:0.40, hasExempt:false, label:'35% min / 40% aggregate (UGC/AICTE standard)'};
    return {minSub:40, minAgg:0.50, hasExempt:false, label:'40% min / 50% aggregate (Master/Postgrad standard)'};
  }
  return {minSub:40, minAgg:0.50, hasExempt:!!L.exempt, label:'40% min / 50% aggregate (Exemption on 60+)'};
}
function analyse(P){
  var L=LEVELS[P.level];
  var crit=passCriteriaOf(P);
  var att=P.attempts.slice().sort(function(a,b){return a.date<b.date?-1:(a.date>b.date?1:0);});
  var ex={},passed={},rows=[];
  att.forEach(function(a){
    var idx=aIdx(parse(a.date)),row={a:a,groups:[]};
    Object.keys(L.groups).forEach(function(g){
      if(passed[g])return;
      var G=L.groups[g],eff={},real=0,miss=[];
      G.p.forEach(function(k){
        var m=a.marks[k];
        if(typeof m==='number'&&!isNaN(m)){eff[k]=m;real++;}
        else if(ex[k]&&ex[k].exp>=idx){eff[k]=ex[k].mark;}
        else miss.push(k);
      });
      if(!real)return;
      var sum=0,low=[];
      G.p.forEach(function(k){if(eff[k]!==undefined){sum+=eff[k];if(eff[k]<crit.minSub)low.push(k);}});
      var max=G.p.length*100;
      var pass=miss.length===0&&low.length===0&&sum>=max*crit.minAgg;
      var gr={g:g,n:G.n,pass:pass,sum:sum,max:max,miss:miss,low:low,aggFail:miss.length===0&&sum<max*crit.minAgg,newEx:[]};
      if(pass){passed[g]={label:a.label,idx:idx};}
      else if(miss.length===0&&crit.hasExempt){
        G.p.forEach(function(k){
          var m=a.marks[k];
          if(typeof m==='number'&&m>=60&&!(ex[k]&&ex[k].exp>=idx)){ex[k]={mark:m,exp:idx+3,from:a.label};gr.newEx.push(k);}
        });
      }
      row.groups.push(gr);
    });
    rows.push(row);
  });
  return {rows:rows,ex:ex,passed:passed};
}
function activeInfo(P,A){
  var L=LEVELS[P.level],tIdx=aIdx(parse(P.examDate)),groups=[],study=[],exempt=[];
  var crit=passCriteriaOf(P);
  P.groups.forEach(function(g){
    var G=L.groups[g];if(!G)return;
    if(A.passed[g]){groups.push({g:g,n:G.n,p:G.p,passed:A.passed[g].label});return;}
    var exs=G.p.filter(function(k){return A.ex[k]&&A.ex[k].exp>=tIdx;});
    var rest=G.p.filter(function(k){return exs.indexOf(k)<0;});
    var sumEx=exs.reduce(function(s,k){return s+A.ex[k].mark;},0);
    var need=Math.max(rest.length*crit.minSub, Math.round(G.p.length*100*crit.minAgg - sumEx));
    groups.push({g:g,n:G.n,p:G.p,exs:exs,rest:rest,need:need,avg:rest.length?need/rest.length:0});
    exempt=exempt.concat(exs);study=study.concat(rest);
  });
  return {groups:groups,study:study,exempt:exempt,tIdx:tIdx};
}


/* ---------- journey: earlier-level marks, route, unlock ---------- */
var PRIOR={IN1:['FD1'],IN2:['FD2'],IN6:['FD3'],FN1:['IN1'],FN2:['IN6'],FN3:['IN5'],FN4:['IN3'],FN5:['IN3']};
function histLevel(P){return P.level==='inter'?'foundation':(P.level==='final'?'inter':null);}
function priorScore(P,k){
  var src=PRIOR[k],best=null;if(!src||!P.hist)return null;
  src.forEach(function(sk){var lv=sk.slice(0,2)==='FD'?'foundation':'inter';(P.hist[lv]||[]).forEach(function(a){var m=a.marks&&a.marks[sk];if(typeof m==='number'&&(!best||a.date>=best.d))best={d:a.date,v:m};});});
  return best?best.v:null;
}
function histA(hist,lvl){return analyse({level:lvl,attempts:(hist&&hist[lvl])||[]});}
function directOK(type,pct){
  var p=Number(pct);
  if(type==='prof')return {ok:true,msg:'Qualified CA/CS/CMA: eligible for direct entry.'};
  if(type==='commerce')return p>=55?{ok:true,msg:'Commerce graduate/PG with '+p+'%: eligible (needs 55%).'}:{ok:false,msg:'Commerce graduates need at least 55%. Foundation route is the way.'};
  if(type==='other')return p>=60?{ok:true,msg:'Non-commerce graduate/PG with '+p+'%: eligible (needs 60%).'}:{ok:false,msg:'Other graduates need at least 60%. Foundation route is the way.'};
  return {ok:false,msg:'Direct entry needs a graduation/PG degree (or CS/CMA). Otherwise start with Foundation.'};
}
function canStart(o){
  if(!o||!o.level)return {ok:true,msg:''};
  // Admin / Team / Owner / Local test mode ALWAYS has unrestricted access
  if(cloud.isAdmin||cloud.isTeam||cloud.isOwner||(typeof window!=='undefined'&&window.__st_adm))return {ok:true,msg:''};

  if(o.level==='foundation'||o.level==='cseet'||o.level==='cmafound'||
     o.level==='bcom'||o.level==='bcom_h'||o.level==='baf'||o.level==='bbi'||o.level==='bfm'||
     o.level==='btech_cs'||o.level==='btech_ai'||o.level==='bba'||o.level==='bca'||o.level==='mca'||
     o.level==='bsc'||o.level==='bsc_bio'||o.level==='bsc_cs'||o.level==='ba'||o.level==='ba_eng'||o.level==='ba_soc'||o.level==='llb'||o.level==='mba'||o.level==='mcom'||
     o.level==='c5'||o.level==='c8'||o.level==='c9'||o.level==='c10'||o.level==='c11'||o.level==='c12'||o.level==='c11s'||o.level==='c11a'||o.level==='c12s'||o.level==='c12a'||o.level==='cuet'||
     o.level==='upsc'||o.level==='ras'||o.level==='cds'||o.level==='nda'||o.level==='reet'||o.level==='ssc_cgl'||o.level==='ibps_po'||
     o.level==='neet'||o.level==='jee')return {ok:true,msg:''};
  
  if(o.level==='inter'){
    if(o.route==='direct'){var d=directOK(o.gtype,o.gpct);return {ok:d.ok,msg:d.msg+(d.ok?' Confirm on icai.org before registering.':'')};}
    if(o.passedFoundation)return {ok:true,msg:'Foundation cleared. CA Intermediate plan unlocked.'};
    if(S.profiles&&S.profiles.some(function(p){if(p.level==='foundation'){var pA=histA(p.hist,'foundation');return pA.passed.ALL||p.passed;}return false;}))return {ok:true,msg:''};
    var A=histA(o.hist,'foundation');
    if(A.passed.ALL)return {ok:true,msg:'Foundation passed ('+A.passed.ALL.label+'). Intermediate is open.'};
    var hasMarks=Object.keys(o.hist||{}).some(function(k){return o.hist[k]&&Object.keys(o.hist[k].marks||{}).length>0;});
    if(!hasMarks)return {ok:false,msg:'Add at least one Foundation attempt with marks, or choose Direct entry (graduate / PG).'};
    return {ok:false,msg:'Marks entered do not meet Foundation pass criteria (40% per paper, 50% aggregate). Check marks or choose Direct study.'};
  }
  if(o.level==='final'){
    if(o.passedInter)return {ok:true,msg:'Intermediate cleared. CA Final plan unlocked.'};
    if(S.profiles&&S.profiles.some(function(p){if(p.level==='inter'){var pB=histA(p.hist,'inter');return (pB.passed.G1&&pB.passed.G2)||p.passed;}return false;}))return {ok:true,msg:''};
    var B=histA(o.hist,'inter');
    if(B.passed.G1&&B.passed.G2)return {ok:true,msg:'Both groups passed. Final is open.'};
    var hasBMarks=Object.keys(o.hist||{}).some(function(k){return o.hist[k]&&Object.keys(o.hist[k].marks||{}).length>0;});
    if(!hasBMarks)return {ok:false,msg:'Add at least one Intermediate attempt with marks (both groups), or choose Direct study.'};
    return {ok:false,msg:'Final opens after both Intermediate groups are passed. Check marks or choose Direct study.'};
  }
  return {ok:true,msg:''};
}

/* ---------- scores, hours, weakness ---------- */
function lastScore(P,k){
  var best=null;
  P.attempts.forEach(function(a){var m=a.marks[k];if(typeof m==='number'&&(!best||a.date>=best.d))best={d:a.date,v:m};});
  P.mocks.forEach(function(m){if(m.paper===k&&m.max>0){var v=m.score/m.max*100;if(!best||m.date>=best.d)best={d:m.date,v:v};}});
  return best?best.v:null;
}
function weak(P,k){var v=lastScore(P,k);if(v===null){var pv=priorScore(P,k);if(pv===null)return 0.3;return clamp((P.target-(pv-5))/P.target,0,1);}return clamp((P.target-v)/P.target,0,1);}
function hoursDone(P,k){return P.sessions.filter(function(s){return s.paper===k&&s.date>=P.planStart;}).reduce(function(t,s){return t+s.min;},0)/60;}
function remH(P,k){return Math.max(0,P.papers[k].h-hoursDone(P,k));}

/* ---------- plan engine ---------- */
function planInfo(P,A,X){
  var t=today(),ex=parse(P.examDate),days=diff(t,ex);
  var dd=Math.max(days,0);
  var revDays=dd>45?Math.max(20,Math.round(dd*0.25)):Math.round(dd*0.4);
  var mockDays=Math.min(15,Math.round(dd*0.15));
  var phase=days<0?'over':(days<=mockDays?'mock':(days<=revDays?'revise':'learn'));
  var learnLeft=Math.max(0,days-revDays);
  var rem=X.study.reduce(function(s,k){return s+remH(P,k);},0);
  var avail=learnLeft*(P.rest>=0?6/7:1);
  var need=avail>0?rem/avail:(rem>0?Infinity:0);
  var status=rem===0?'done':(need<=P.dailyHours*0.95?'ontrack':(need<=P.dailyHours*1.2?'tight':'behind'));
  return {t:t,ex:ex,days:days,revDays:revDays,mockDays:mockDays,phase:phase,learnLeft:learnLeft,rem:rem,need:need,status:status};
}
function weights(P,X,phase,remMap){
  var w={};
  X.study.forEach(function(k){
    var wk=weak(P,k),f=P.papers[k].focus,r=remMap?remMap[k]:remH(P,k);
    if(phase==='learn')w[k]=r>0?r*(1+wk*0.6+(f?0.5:0)):0;
    else w[k]=(1+wk*1.5+(f?0.4:0))*(1+(r/Math.max(1,P.papers[k].h))*0.5);
  });
  return w;
}
function allocate(total,w){
  var ks=Object.keys(w).filter(function(k){return w[k]>0;});
  if(!ks.length||total<=0)return {};
  var sum=ks.reduce(function(s,k){return s+w[k];},0),out={},used=0;
  ks.forEach(function(k){out[k]=Math.floor(total*w[k]/sum/15)*15;used+=out[k];});
  var left=total-used,order=ks.slice().sort(function(a,b){return w[b]-w[a];}),i=0;
  while(left>=15){out[order[i%order.length]]+=15;left-=15;i++;}
  ks.forEach(function(k){if(k!==order[0]&&out[k]>0&&out[k]<30){out[order[0]]+=out[k];out[k]=0;}});
  return out;
}
function why(P,k,phase){
  var r=[],lv=lastScore(P,k);
  if(lv!==null)r.push('last score '+Math.round(lv)+'/100');
  else{var pv=priorScore(P,k);if(pv!==null)r.push('earlier level, related subject: '+Math.round(pv)+'/100');}
  if(P.papers[k].focus)r.push('focus paper');
  if(phase==='learn')r.push(Math.round(remH(P,k))+' hrs of syllabus left');
  else r.push(phase==='mock'?'exam is close: practice and fix mistakes':'revision phase');
  return r.join(' \u2022 ');
}
function revDue(P,t){
  var out=[],ts=iso(t);
  Object.keys(P.papers).forEach(function(k){P.papers[k].ch.forEach(function(c){(c.revs||[]).forEach(function(r){if(!r.done&&r.due<=ts)out.push({k:k,c:c,r:r});});});});
  return out.sort(function(a,b){return a.r.due<b.r.due?-1:(a.r.due>b.r.due?1:0);});
}
function todayPlan(c){
  var P=c.P,X=c.X,I=c.I,t=I.t,rv=revDue(P,t),blocks=[];
  if(P.rest>=0&&t.getDay()===P.rest)return {rest:true,blocks:[],rv:rv};
  var mins=Math.round(P.dailyHours*60*(P.lightDay===iso(t)?0.5:1));
  if(!X.study.length||I.phase==='over')return {rest:false,blocks:[],rv:rv};
  var revMin=Math.min(rv.length*20,Math.round(mins*0.35/5)*5);
  if(rv.length&&revMin>0){
    var by={};rv.forEach(function(x){by[x.k]=(by[x.k]||0)+1;});
    var scale=revMin/(rv.length*20);
    Object.keys(by).forEach(function(k){
      var m=Math.max(10,Math.round(by[k]*20*scale/5)*5);
      blocks.push({k:k,type:'Revision',min:m,reason:by[k]+' chapter(s) due for spaced revision'});
    });
  }
  var left=mins-blocks.reduce(function(s,b){return s+b.min;},0);
  var w=weights(P,X,I.phase,null),phase=I.phase;
  if(phase==='mock'&&left>=120&&Math.floor(t.getTime()/864e5)%2===0){
    var top=Object.keys(w).sort(function(a,b){return w[b]-w[a];})[0];
    var mm=Math.min(180,Math.round(left*0.6/15)*15);
    blocks.push({k:top,type:'Timed mock / PYQ paper',min:mm,reason:'Write under exam conditions, then review every mistake'});
    left-=mm;
  }
  if(phase==='learn'){
    var dn=X.study.filter(function(k){return remH(P,k)<=0.5;}),lr=X.study.filter(function(k){return remH(P,k)>0.5;});
    if(dn.length&&lr.length){
      var rsv=Math.min(Math.round(left*0.15/15)*15,dn.length*45);
      if(rsv>=15){
        var dw={};dn.forEach(function(k){var lv=lastScore(P,k);dw[k]=(lv!==null&&lv>=60)?0.5:1;});
        var da=allocate(rsv,dw),used=0;
        Object.keys(da).forEach(function(k){if(da[k]>0){used+=da[k];var lv2=lastScore(P,k);blocks.push({k:k,type:'Revision only',min:da[k],reason:'Course finished: revise and solve PYQs'+(lv2!==null&&lv2>=60?' (light, you scored 60+)':'')});}});
        left-=used;
      }
    }
  }
  var al=allocate(left,w);
  Object.keys(al).filter(function(k){return al[k]>0;}).sort(function(a,b){return al[b]-al[a];}).forEach(function(k){
    blocks.push({k:k,type:phase==='learn'?'Study':(phase==='mock'?'Practice / PYQs':'Revise + practice'),min:al[k],reason:why(P,k,phase)});
  });
  return {rest:false,blocks:blocks,rv:rv};
}
function roadmap(c){
  var P=c.P,X=c.X,I=c.I,rem={},rows=[],doneOn=null;
  X.study.forEach(function(k){rem[k]=remH(P,k);});
  var d=I.t,wk=0;
  while(diff(d,I.ex)>=0&&wk<90){
    var end=addDays(d,6);if(end>I.ex)end=I.ex;
    var pc={},sd=0;
    for(var x=d;x<=end;x=addDays(x,1)){
      var dl=diff(x,I.ex),ph=dl<=I.mockDays?'mock':(dl<=I.revDays?'revise':'learn');
      pc[ph]=(pc[ph]||0)+1;
      if(!(P.rest>=0&&x.getDay()===P.rest))sd++;
    }
    var ph2=Object.keys(pc).sort(function(a,b){return pc[b]-pc[a];})[0];
    var hrs=sd*P.dailyHours,w=weights(P,X,ph2,rem),al=allocate(Math.round(hrs*60),w),out={};
    Object.keys(al).forEach(function(k){
      var m=ph2==='learn'?Math.min(al[k],Math.round(rem[k]*60)):al[k];
      if(m>0){out[k]=m;rem[k]=Math.max(0,rem[k]-m/60);}
    });
    var tot=Object.keys(rem).reduce(function(s,k){return s+rem[k];},0);
    if(doneOn===null&&tot<0.5)doneOn=end;
    rows.push({n:wk+1,start:d,end:end,ph:ph2,hrs:hrs,alloc:out});
    d=addDays(end,1);wk++;
  }
  return {rows:rows,doneOn:doneOn};
}

/* ---------- revisions ---------- */
function makeRevs(conf,from,exam){
  var base=[1,3,7,15,30],f=conf<=2?0.6:(conf>=4?1.3:1),out=[];
  base.forEach(function(b){
    var off=Math.max(1,Math.round(b*f)),dt=addDays(from,off);
    if(diff(dt,exam)>=1)out.push({id:uid(),due:iso(dt),done:false});
  });
  return out;
}

/* ---------- cloud (Supabase): login, sync, partner ---------- */
var CKEY='ca_studyos_cloud';
var cloud={cfg:null,client:null,user:null,state:'off',msg:'',msgKind:'',busy:false,syncMsg:'',links:[],prefs:{},goals:[],progress:[],partner:null,lastProg:{},timer:null};
try{cloud.cfg=JSON.parse(localStorage.getItem(CKEY)||'null');}catch(e){}
/* Built-in project (public URL + publishable key only; safe to keep in this file) */
var BUILTIN_CFG={url:'https://tcbjmzbrdgivdjvhrlas.supabase.co',key:'sb_publishable_6CMrQD9KYjYWm5e3ovcvUw_3fI1q7BA'};
if(!cloud.cfg&&BUILTIN_CFG.url)cloud.cfg={url:BUILTIN_CFG.url,key:BUILTIN_CFG.key};
function cmsg(m,kind){cloud.msg=m;cloud.msgKind=kind||'';}
function keyRole(k){
  try{var p=k.split('.');if(p.length===3){var j=JSON.parse(atob(p[1].replace(/-/g,'+').replace(/_/g,'/')));return j.role||'';}}catch(e){}
  return '';
}
function validateCfg(url,key){
  if(!/^https:\/\/[a-z0-9.-]+$/i.test(url))return 'The Project URL must start with https:// (example: https://abcdefgh.supabase.co)';
  if(!key)return 'Paste the anon / publishable key';
  if(/^sb_secret_/.test(key)||keyRole(key)==='service_role')return 'That is a SECRET key. Never put it in this app. Use the anon / publishable (public) key instead.';
  return '';
}
function initCloud(){
  cloud.client=null;cloud.user=null;
  if(!cloud.cfg){cloud.state='off';return;}
  if(!window.supabase||!window.supabase.createClient){cloud.state='nolib';return;}
  try{
    cloud.client=window.supabase.createClient(cloud.cfg.url,cloud.cfg.key);
    cloud.state='out';cloud.sessChecked=false;cloud.syncDone=false;
    fetchRemote();
    cloud.client.auth.getSession().then(function(r){
      var s=r&&r.data&&r.data.session;
      cloud.sessChecked=true;
      if(s&&!cloud.user){cloud.user=s.user;cloud.state='on';onSignedIn();}
      render();
    });
    cloud.client.auth.onAuthStateChange(function(ev,session){
      if(ev==='PASSWORD_RECOVERY')ui.recovery=true;
      var was=cloud.user&&cloud.user.id;
      cloud.user=session?session.user:null;
      if(session){cloud.state='on';if(!was)onSignedIn();}
      else{cloud.state='out';cloud.links=[];cloud.goals=[];cloud.progress=[];cloud.partner=null;cloud.psums={};ui.libTried=false;cloud.isAdmin=false;cloud.isOwner=false;cloud.isTeam=false;cloud.teamRole='student';cloud.pro=null;cloud.proPreview=null;cloud.lib=null;cloud.aAdmins=[];cloud.aTeam=[];cloud.aPros=[];cloud.aProOrders=[];cloud.aBugs=[];cloud.aFb=[];cloud.icai=null;cloud.icaiLoaded=false;cloud.aIds=[];cloud.aStats=null;cloud.aPapers=[];cloud.pending=[];cloud.lb=null;cloud.lastProg={};}
      render();
    });
  }catch(e){cloud.state='off';cmsg('Could not start the cloud: '+e.message,'bad');}
}
function onSignedIn(){syncAll().then(refreshPartner);}
async function doAuth(mode,email,pw){
  if(!cloud.client){cmsg('Loading… please press again in a moment.');window.studifyLoadCloud();render();return;}
  cmsg('Working…');render();
  try{
    var r=mode==='up'?await cloud.client.auth.signUp({email:email,password:pw}):await cloud.client.auth.signInWithPassword({email:email,password:pw});
    if(r.error)throw r.error;
    if(mode==='up'&&!(r.data&&r.data.session))cmsg('Account created. Open the confirmation email, then come back and press Sign in.','ok');
    else cmsg('Signed in','ok');
  }catch(e){cmsg((e&&e.message)||'Something went wrong','bad');}
  render();
}
async function googleSignIn(){
  if(!cloud.client){cmsg('Loading… please press again in a moment.');window.studifyLoadCloud();render();return;}
  var nat=window.StudifyAndroid,opt={redirectTo:nat?'studifyca://auth':location.origin+location.pathname};
  if(nat)opt.skipBrowserRedirect=true;
  try{
    var r=await cloud.client.auth.signInWithOAuth({provider:'google',options:opt});
    if(r.error)throw r.error;
    if(nat&&r.data&&r.data.url)nat.openUrl(r.data.url);
  }catch(e){cmsg((e&&e.message)||'Google sign-in failed. Check the Google setup in Supabase.','bad');render();}
}
async function rpc(name,args){
  if(!cloud.client||!cloud.user)throw new Error('Please sign in first');
  var r=await cloud.client.rpc(name,args);
  if(r.error)throw r.error;
  return r.data;
}
function shareProfile(){
  var id=S.shareId||S.active;
  for(var i=0;i<S.profiles.length;i++)if(S.profiles[i].id===id)return S.profiles[i];
  return cur();
}
function stripP(P){var o=JSON.parse(JSON.stringify(P));delete o.dirty;delete o.syncedAt;return o;}
function schedSync(){
  if(!cloud.client||!cloud.user)return;
  clearTimeout(cloud.timer);
  cloud.timer=setTimeout(function(){syncAll();},3000);
}
async function syncAll(){
  if(!cloud.client||!cloud.user||cloud.busy)return;
  cloud.busy=true;cloud.syncMsg='Syncing…';render();
  try{
    var r=await cloud.client.from('study_profiles').select('profile_id,data,updated_at');
    if(r.error)throw r.error;
    var remote={};
    (r.data||[]).forEach(function(rr){
      remote[rr.profile_id]=rr;
      var loc=null;
      for(var i=0;i<S.profiles.length;i++)if(S.profiles[i].id===rr.profile_id)loc=S.profiles[i];
      var take=function(){
        var d=rr.data;d.id=rr.profile_id;d.syncedAt=rr.updated_at;d.dirty=false;
        if(loc)S.profiles[S.profiles.indexOf(loc)]=d;else S.profiles.push(d);
      };
      if(!loc){take();return;}
      if(loc.syncedAt===rr.updated_at)return;
      if(!loc.dirty){take();return;}
      if(window.confirm('"'+loc.name+'" was changed on another device and also here.\n\nOK = use the cloud version\nCancel = keep this device\'s version (replaces the cloud copy)'))take();
      else loc.syncedAt=rr.updated_at;
    });
    if(!S.active&&S.profiles[0])S.active=S.profiles[0].id;
    for(var j=0;j<S.profiles.length;j++){
      var P=S.profiles[j];
      if(remote[P.id]&&!P.dirty&&P.syncedAt===remote[P.id].updated_at)continue;
      if(remote[P.id]&&!P.dirty)continue;
      var before=JSON.stringify(stripP(P));
      var u=await cloud.client.from('study_profiles').upsert({user_id:cloud.user.id,profile_id:P.id,data:stripP(P)},{onConflict:'user_id,profile_id'}).select('updated_at').single();
      if(u.error)throw u.error;
      P.syncedAt=u.data.updated_at;
      if(JSON.stringify(stripP(P))===before)P.dirty=false;
    }
    save();
    var stamp=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),warn='';
    try{await pushSummary();await updateMyProgress();}
    catch(e2){warn=' (partner summary not updated: '+((e2&&e2.message)||'error')+')';}
    cloud.syncMsg='Synced '+stamp+warn;
  }catch(e){cloud.syncMsg='Not synced: '+((e&&e.message)?e.message:'offline')+' (will retry)';}
  cloud.busy=false;cloud.syncDone=true;render();
}
async function pushSummary(){
  var P=shareProfile();if(!P||!cloud.client||!cloud.user)return;
  var res=await cloud.client.from('my_summary').upsert({user_id:cloud.user.id,data:buildSummary(P)},{onConflict:'user_id'});
  if(res.error)throw res.error;
}
function myGoalValue(P,g){
  if(g.kind==='hours'){
    var m=P.sessions.filter(function(s){return s.date>=g.start_date&&s.date<=g.end_date;}).reduce(function(t,s){return t+s.min;},0);
    return r1(m/60);
  }
  if(g.kind==='chapters'){
    var n=0;
    Object.keys(P.papers).forEach(function(k){P.papers[k].ch.forEach(function(c){if(c.status==='done'&&c.doneOn&&c.doneOn>=g.start_date&&c.doneOn<=g.end_date)n++;});});
    return n;
  }
  return null;
}
async function updateMyProgress(){
  var P=shareProfile();if(!P||!cloud.client||!cloud.user)return;
  var gr=await cloud.client.from('shared_goals').select('*').eq('status','active');
  if(gr.error)return;
  var gs=gr.data||[];
  for(var i=0;i<gs.length;i++){
    var g=gs[i],v=myGoalValue(P,g);
    if(v===null||cloud.lastProg[g.id]===v)continue;
    var u=await cloud.client.from('goal_progress').upsert({goal_id:g.id,user_id:cloud.user.id,value:v},{onConflict:'goal_id,user_id'});
    if(!u.error)cloud.lastProg[g.id]=v;
  }
}

/* re-render without wiping what the user is typing (used by background refreshes) */
function renderKeep(){
  var snap={},fid=document.activeElement&&document.activeElement.id,selS=null;
  document.querySelectorAll('#app input[id],#app textarea[id],#app select[id]').forEach(function(e){
    if(e.type==='checkbox'||e.type==='radio')snap[e.id]={c:e.checked};else snap[e.id]={v:e.value};
  });
  try{if(fid&&document.activeElement.setSelectionRange)selS=[document.activeElement.selectionStart,document.activeElement.selectionEnd];}catch(e){}
  render();
  Object.keys(snap).forEach(function(id){
    var e=document.getElementById(id);if(!e)return;
    if(snap[id].c!==undefined)e.checked=snap[id].c;else if(snap[id].v!==undefined&&snap[id].v!==''&&e.value!==snap[id].v)e.value=snap[id].v;
  });
  if(fid){var f=document.getElementById(fid);if(f){f.focus();try{if(selS&&f.setSelectionRange)f.setSelectionRange(selS[0],selS[1]);}catch(e){}}}
}
async function refreshPartner(){
  if(!cloud.client||!cloud.user)return;
  try{
    var l=await cloud.client.from('partner_links').select('*').order('created_at',{ascending:false});
    if(l.error)throw l.error;
    cloud.links=l.data||[];
    var pr=await cloud.client.from('share_prefs').select('*');cloud.prefs={};
    (pr.data||[]).forEach(function(x){cloud.prefs[x.link_id]=x;});
    var g=await cloud.client.from('shared_goals').select('*').eq('status','active').order('created_at',{ascending:false});
    cloud.goals=g.data||[];
    var gp=await cloud.client.from('goal_progress').select('*');
    cloud.progress=gp.data||[];
    cloud.psums=cloud.psums||{};
    var live={};
    var mineS=null;try{var sp0=shareProfile();if(sp0)mineS=buildSummary(sp0);}catch(e){}
    for(var i=0;i<cloud.links.length;i++){
      var lk=cloud.links[i];if(lk.status!=='accepted')continue;live[lk.id]=1;
      try{var sm=await cloud.client.rpc('get_partner_summary',{p_link:lk.id});if(!sm.error)cloud.psums[lk.id]={data:sm.data,mine:mineS};}catch(e){}
    }
    Object.keys(cloud.psums).forEach(function(id){if(!live[id])delete cloud.psums[id];});
    await loadGroups();await loadNudges();
    if(pushPrefs().on&&pushSupported()&&!ui.pushSynced){ui.pushSynced=1;pushUpdate().catch(function(){});}
    try{var ia=await cloud.client.rpc('is_admin');cloud.isAdmin=!ia.error&&ia.data===true;}catch(e){cloud.isAdmin=false;}
    try{var io=await cloud.client.rpc('is_owner');cloud.isOwner=!io.error&&io.data===true;}catch(e){cloud.isOwner=false;}
    try{var trr=await cloud.client.rpc('my_team_role');cloud.teamRole=(!trr.error&&trr.data)?trr.data:(cloud.isOwner?'owner':(cloud.isAdmin?'admin':'student'));}catch(e){cloud.teamRole=cloud.isOwner?'owner':(cloud.isAdmin?'admin':'student');}
    cloud.isTeam=['owner','admin','coadmin','qa_tester','bug_checker','support'].indexOf(cloud.teamRole)>=0;
    if(cloud.teamRole==='owner')cloud.isOwner=true;
    if(cloud.teamRole==='owner'||cloud.teamRole==='coadmin'||cloud.teamRole==='admin')cloud.isAdmin=true;
    try{var pr=await cloud.client.rpc('my_pro_status');cloud.pro=(!pr.error&&pr.data)?pr.data:null;}catch(e){cloud.pro=null;}
    await loadIcai();
    lbSync();
    if(cloud.isAdmin||cloud.isTeam){await loadAdmin();try{if(cloud.isAdmin){var pd=await cloud.client.from('calendar_pending').select('*').eq('status','pending').order('created_at',{ascending:false});cloud.pending=(pd&&pd.data)||[];}}catch(e){cloud.pending=[];}}
  }catch(e){toast((e&&e.message)||'Could not load partner data');}
  renderKeep();
}

/* what a partner MAY see (the database filters it again by your switches). Notes, mistakes, pending work are never included. */
function buildSummary(P){
  var A=analyse(P),X=activeInfo(P,A),I=planInfo(P,A,X),t=today(),ts=iso(t);
  var papers=[];X.groups.forEach(function(g){if(!g.passed)papers=papers.concat(g.p);});
  var subj=[],chap=[],hd=0,hn=0,cd=0,ct=0;
  papers.forEach(function(k){
    var p=P.papers[k],h=hoursDone(P,k),done=p.ch.filter(function(x){return x.status==='done';});
    subj.push({paper:plab(k),name:PAPERS[k].n,hoursDone:r1(h),hoursNeeded:p.h,chaptersDone:done.length,chaptersTotal:p.ch.length});
    chap.push({paper:plab(k),name:PAPERS[k].n,total:p.ch.length,learning:p.ch.filter(function(x){return x.status==='learning';}).length,done:done.map(function(x){return x.name;})});
    hd+=Math.min(h,p.h);hn+=p.h;cd+=done.length;ct+=p.ch.length;
  });
  var mins=function(from,to){return sessMins(P,from,to);};
  var ws=weekStart(t),days={};
  P.sessions.forEach(function(s){days[s.date]=(days[s.date]||0)+s.min;});
  var streak=0,d=t;if(!days[iso(d)])d=addDays(d,-1);
  while(days[iso(d)]>0){streak++;d=addDays(d,-1);}
  var l7=0,ds=0;for(var i=0;i<7;i++){var m=days[iso(addDays(t,-i))]||0;l7+=m;if(m>0)ds++;}
  var tot=P.sessions.reduce(function(a,s){return a+s.min;},0);
  var due=revDue(P,t).length,comp=0,sched=0,lim=iso(addDays(t,7)),from7=iso(addDays(t,-6));
  Object.keys(P.papers).forEach(function(k){P.papers[k].ch.forEach(function(c){(c.revs||[]).forEach(function(r){
    if(r.done&&r.doneOn&&r.doneOn>=from7)comp++;
    if(!r.done&&r.due>ts&&r.due<=lim)sched++;
  });});});
  return {
    name:P.name,
    overall:{level:LEVELS[P.level].name,exam:aLabel(aIdx(I.ex)),daysLeft:I.days,phase:I.phase,syllabusHoursPct:hn?Math.round(hd/hn*100):0,chaptersDone:cd,chaptersTotal:ct},
    subjects:subj,
    chapters:chap,
    goals:{dailyGoalH:P.dailyHours,weeklyGoalH:P.weeklyGoal,todayHours:r1(mins(t,t)/60),weekHours:r1(mins(ws,addDays(ws,6))/60),targetMark:P.target},
    study_time:{last7Hours:r1(l7/60),daysStudiedLast7:ds,streakDays:streak,totalHours:r1(tot/60),todayMin:days[ts]||0},
    tests:{attempts:P.attempts.map(function(a){var m={};Object.keys(a.marks).forEach(function(k){m[plab(k)]=a.marks[k];});return {label:a.label,marks:m};}),
           mocks:P.mocks.slice(-10).map(function(x){return {paper:plab(x.paper),pct:x.max>0?Math.round(x.score/x.max*100):0,date:x.date};})},
    revisions:{dueNow:due,completedLast7:comp,scheduledNext7:sched},
    homework:hwSummary(P),
    activity:actSummary(P)
  };
}
function hwSummary(P){
  var t=today(),hs=hwS(P),from=iso(addDays(t,-13)),days=[];
  Object.keys(hs.days).sort().reverse().forEach(function(d){if(d<from)return;var its=hs.days[d].items,arr=[];Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.id)return;arr.push({s:plab(k),t:x.t,c:x.c||'',done:!!x.done,sc:x.sc==null?null:x.sc,mx:x.mx||null,at:x.at||null});});if(arr.length)days.push({date:d,items:arr});});
  var pt=(P.pt||[]).slice(0,10).map(function(x){return {t:x.t,s:plab(x.k),ch:x.ch,sc:x.sc,tot:x.tot,secs:x.secs};});
  var rl=[],tot=0;Object.keys(P.rp||{}).forEach(function(id){var e=P.rp[id];tot+=e.n||0;(e.log||[]).forEach(function(l){if(l.type==='done')rl.push({t:l.t,s:plab(id.split('-')[0])});});});
  rl.sort(function(a,b){return b.t-a.t;});
  return {days:days,practice:pt,repeated:{totalSolves:tot,recent:rl.slice(0,15)}};
}
function actSummary(P){
  var from=iso(addDays(today(),-13));
  return {sessions:P.sessions.filter(function(s){return s.date>=from;}).slice(-40).reverse().map(function(s){return {date:s.date,paper:plab(s.paper),min:s.min,t0:s.t0||null,t1:s.t1||null,chapter:s.chapter||''};})};
}
function fmtTs(s){try{return new Date(s).toLocaleString([],{dateStyle:'medium',timeStyle:'short'});}catch(e){return '';}}

/* ---------- UI state ---------- */
var ui={open:{},tab:'today',modal:null,onb:null,res:null,toast:'',showAll:false};
var tabs=[['qr','\u26a1','Quick revision'],['today','\u2600','Today'],['papers','\ud83d\udcda','Papers'],['results','\ud83c\udfaf','Results'],['plan','\ud83d\uddfa','Plan'],['hw','\ud83d\udcd3','Homework'],['pt','\ud83e\uddea','Practice'],['star','\u2b50','Starred'],['rep','\ud83d\udd01','Repeat'],['guide','\ud83d\udcd8','Exam guide'],['icai','\ud83d\udcda','ICAI material'],['calc','\ud83e\uddee','Calculator'],['nt','\ud83e\udde0','Study notes'],['yt','\ud83c\udfac','Video notes'],['log','\ud83d\udcdd','Log'],['ai','\u2728','AI'],['partner','\ud83e\udd1d','Partner'],['settings','\u2699','Settings']];

function toast(m){
  ui.toast=m;var old=document.querySelector('.toast');if(old)old.remove();
  var d=document.createElement('div');d.className='toast';d.textContent=tr(m);document.body.appendChild(d);
  setTimeout(function(){if(d.parentNode)d.remove();},String(m).length>40?5000:2600);
}
function commit(){var P=cur(),nb=[];if(P){P.dirty=true;try{nb=checkBadges(P);}catch(e){}}save();render();schedSync();if(nb.length)setTimeout(function(){toast('Badge earned: '+nb.join(', '));},2700);}

/* ---------- views ---------- */
function head(P){
  var C=courseOf(P);
  var opts=S.profiles.map(function(p){return '<option value="'+p.id+'"'+(P&&p.id===P.id?' selected':'')+'>'+esc(p.name)+' \u2022 '+esc(LEVELS[p.level]?LEVELS[p.level].name:p.level)+(p.archived?' (done)':'')+'</option>';}).join('')+
    '<option disabled>──────────────</option>'+
    '<option value="__switch_course">⇄ Switch Course / Stream...</option>'+
    '<option value="__switch_level">⇄ Switch Level / Stage...</option>'+
    '<option value="__new_prof">＋ Create New Profile...</option>';
  return '<header>'+(S.profiles.length?'<button class="btn sec sm" data-act="msopen" title="Search anything" style="font-size:16px;padding:6px 9px">\ud83d\udd0d</button><button class="btn sec sm" data-act="menu" title="Menu" style="position:relative;font-size:18px;padding:6px 10px">\u2630'+(gcUnread()>0?'<i class="ndot" style="top:2px;left:auto;right:2px"></i>':'')+'</button>':'')+'<img src="icon-192.png" alt="" width="30" height="30" style="border-radius:8px"><h1>'+esc(C.name)+'</h1><button class="chip" data-act="opencourseswitcher" style="cursor:pointer;border:0;font-weight:700;margin-left:2px;background:var(--ac2);color:var(--ac)" title="Switch course">'+esc(C.short)+' ▾</button>'+(S.profiles.length?'<select data-chg="prof">'+opts+'</select>':'')+
    '<button class="btn sec sm" data-act="newprof" title="Add profile">\uff0b</button>'+
    '<button class="btn sec sm hdr-btn-lang" data-act="lang" title="Language">\ud83c\udf10</button><button class="btn sec sm" data-act="theme" title="Theme">\u25d0</button></header>'+
    cloudBadge()+offBanner()+(storageOK?'':'<div class="warnbox">Your browser is blocking saving. Data will be lost when you close this page. Use Settings \u2192 Export backup often.</div>');
}
var navHid=false,navY=0;
(function(){var tick=false;window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;if(window.__noNavHide||!ui.menu)return;var y=window.pageYOffset||0,d=y-navY;var n=document.querySelector('nav');
  if(y<40||d<-8){if(navHid){navHid=false;if(n)n.classList.remove('nvh');}navY=y;}
  else if(d>12){if(!navHid){navHid=true;if(n)n.classList.add('nvh');}navY=y;}
});},{passive:true});})();
function nav(){
  var P=cur();
  if(!P || ui.onb) return '';
  var C=courseOf(P);
  
  // 1. Persistent 5-tab Bottom Navigation Bar
  var bTabs = [
    { t: 'today', icon: '☀️', name: 'Today' },
    { t: (C.id === 'ca' ? 'nt' : 'papers'), icon: '📝', name: (C.id === 'ca' ? 'Notes' : 'Syllabus') },
    { t: (C.id === 'ca' ? 'hw' : 'plan'), icon: '🎯', name: (C.id === 'ca' ? 'Homework' : 'Plan') },
    { t: 'ai', icon: '✨', name: 'AI Tutor' },
    { act: 'menu', icon: '☰', name: 'More', unread: gcUnread() > 0 }
  ];
  
  var bnavHtml = '<nav class="' + (navHid ? 'nvh' : '') + '">' +
    '<div class="nav-inner">' +
    bTabs.map(function(bt){
      if(bt.act === 'menu'){
        var isMenuOn = ui.menu;
        return '<button data-act="menu" class="' + (isMenuOn ? 'on' : '') + '" title="More menu">' +
          '<b style="position:relative">' + bt.icon + (bt.unread ? '<i class="ndot"></i>' : '') + '</b>' +
          '<span>' + bt.name + '</span>' +
        '</button>';
      }
      var on = (ui.tab === bt.t);
      return '<button data-act="tab" data-t="' + bt.t + '" class="' + (on ? 'on' : '') + '" title="' + bt.name + '">' +
        '<b>' + bt.icon + '</b>' +
        '<span>' + bt.name + '</span>' +
      '</button>';
    }).join('') +
    '</div>' +
  '</nav>';
  
  // 2. Side Drawer (when ui.menu is true)
  var drawerHtml = '';
  if(ui.menu){
    var streamTabs = (C.id === 'ca') ? tabs : tabs.filter(function(t){
      return ['today','papers','plan','results','log','ai','partner','settings','icai'].indexOf(t[0]) !== -1;
    });
    drawerHtml = '<div class="dov" data-act="menuoff"></div><aside class="drawer"><div class="dhd"><b>'+esc(C.name)+'</b><button class="btn sec sm" data-act="menuoff" title="Close">✕</button></div>'+
      '<div style="padding:6px 10px 10px;border-bottom:1px solid var(--bd);margin-bottom:6px">'+
        '<button class="btn sm" data-act="opencourseswitcher" style="width:100%;justify-content:center;font-size:13px;background:var(--ac2);color:var(--ac);border-radius:10px">⇄ Switch Course ('+esc(C.short)+')</button>'+
      '</div>'+
      streamTabs.map(function(t){
        var lbl=t[2];
        if(t[0]==='icai'){
          lbl=(C.id==='cs'?'ICSI material':(C.id==='cma'?'ICMAI portal':(C.id==='gov'?'Gov & Defense Hub':(C.id==='med_eng'?'Med & Engg Hub':(C.id==='school'?'Study material & PYQ':(C.id==='college'?'College resources & PYQ':'ICAI material'))))));
        } else if(t[0]==='papers' && C.id!=='ca'){
          lbl='Subjects & Syllabus';
        } else if(t[0]==='results' && C.id!=='ca'){
          lbl='Academic Tracker';
        } else if(t[0]==='plan' && C.id!=='ca'){
          lbl='Study Plan';
        }
        return '<button class="'+(ui.tab===t[0]?'on':'')+'" data-act="tab" data-t="'+t[0]+'"><b>'+t[1]+'</b><span>'+lbl+'</span>'+(t[0]==='partner'&&gcUnread()>0?'<i class="ndot" style="position:static;margin-left:auto"></i>':'')+'</button>';
      }).join('')+
    '</aside>';
  }
  
  return bnavHtml + drawerHtml;
}
(function(){var x0=null,y0=0;document.addEventListener('touchstart',function(e){var t=e.touches[0];x0=t.clientX<24?t.clientX:null;y0=t.clientY;},{passive:true});document.addEventListener('touchmove',function(e){if(x0===null||ui.menu)return;var t=e.touches[0];if(t.clientX-x0>70&&Math.abs(t.clientY-y0)<50){x0=null;ui.menu=true;render();}},{passive:true});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ui.menu){ui.menu=false;render();}});})();
function nextAttemptOptions(sel){
  var base=aIdx(today()),o='';
  for(var i=base;i<=base+8;i++)o+='<option value="'+i+'"'+(i===sel?' selected':'')+'>'+aLabel(i)+'</option>';
  return o;
}
function defaultAttemptIdx(){var i=aIdx(today());while(diff(today(),aDate(i))<30)i++;return i;}

function viewOnboard(){
  var o=ui.onb;
  if(!o){
    var curC=(ui.course||'ca');
    var defL=(COURSES[curC]?COURSES[curC].defLevel:'inter');
    var idx=defaultAttemptIdx();
    o=ui.onb={course:curC,name:'',level:defL,route:'foundation',gtype:'commerce',gpct:'',hist:{},g1:true,g2:false,idx:idx,date:iso(aDate(idx)),hours:6,rest:0,ptime:'evening'};
    onbDate(o);
  }
  if(!o.course)o.course=(LEVELS[o.level]?LEVELS[o.level].course:'ca')||'ca';
  var curCourse=COURSES[o.course]||COURSES.ca;
  var L=LEVELS[o.level]||LEVELS[curCourse.defLevel];

  var visibleCourses = Object.keys(COURSES).filter(function(cid){ return isCourseOpenForUser(cid, null); });
  if(visibleCourses.indexOf(o.course)===-1){ o.course=visibleCourses[0]||'ca'; o.level=COURSES[o.course].defLevel; }
  var courseTabsHtml = '<label style="font-weight:700;font-size:13.5px;margin-bottom:8px">1. Select Your Course / Stream</label>'+
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin-bottom:14px;width:100%">'+
    visibleCourses.map(function(cid){
      var c=COURSES[cid],sel=(o.course===cid);
      return '<div class="course-pick-card '+(sel?'on':'')+'" data-act="setonbcourse" data-c="'+cid+'">'+
        '<div style="font-size:24px;margin-bottom:4px">'+c.icon+'</div>'+
        '<div style="font-weight:700;font-size:14px;color:'+(sel?'var(--ac)':'var(--tx)')+'">'+esc(c.name)+'</div>'+
        '<div class="mut" style="font-size:11px;margin-top:2px">'+esc(c.short)+' • '+esc(c.title)+'</div>'+
      '</div>';
    }).join('')+'</div>';

  var courseLvls = Object.keys(LEVELS).filter(function(k){ return LEVELS[k].course === o.course; });
  var lv='';
  if(o.course==='college'){
    var curFac=ui.onbFac||'all';
    var degQ=(ui.onbDegQ||'').trim().toLowerCase();
    var FAC_TABS=[
      ['all','All Degrees ('+courseLvls.length+')','🎓'],
      ['health','Medical & Allied Health','🩺'],
      ['engg','Engineering & Tech','⚙️'],
      ['comm','Commerce & Finance','📊'],
      ['mgmt','Management & Hotel','💼'],
      ['it','Computer & IT','💻'],
      ['sci','Sciences & Agriculture','🔬'],
      ['arts','Arts, Media & Design','🎨'],
      ['law','Law & Legal Studies','⚖️'],
      ['edu','Education & Teaching','📚']
    ];
    var facHtml='<div style="margin-bottom:14px;width:100%">'+
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;width:100%">'+
      FAC_TABS.map(function(ft){
        var on=(curFac===ft[0]);
        return '<button class="pill-btn '+(on?'on':'')+'" data-act="setonbfac" data-f="'+ft[0]+'" style="cursor:pointer;padding:7px 14px;border-radius:99px;font-size:12.5px;display:inline-flex;align-items:center;gap:6px;transition:all .15s ease;'+(on?'background:var(--ac);color:#fff;border-color:var(--ac);font-weight:700;box-shadow:none;':'background:var(--card);color:var(--tx);border:1px solid var(--bd);font-weight:500;')+'">'+
          '<span>'+ft[2]+'</span> <span>'+esc(ft[1])+'</span>'+
        '</button>';
      }).join('')+
      '</div>'+
      '<input type="text" data-chg="onbdegq" placeholder="🔍 Search degree (e.g. BPT, B.Pharm, B.Tech, B.Com, Nursing, Law, Civil, Agri)..." value="'+esc(ui.onbDegQ||'')+'" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:13.5px">'+
      '</div>';
    
    var filtered=courseLvls.filter(function(k){
      var l=LEVELS[k];
      if(curFac!=='all'&&l.faculty!==curFac)return false;
      if(degQ){
        var n=l.name.toLowerCase();
        return n.indexOf(degQ)!==-1||k.indexOf(degQ)!==-1;
      }
      return true;
    });

    if(!filtered.length){
      lv=facHtml+'<div class="card mut" style="text-align:center;padding:16px;width:100%">No degrees found matching "'+esc(degQ)+'". Try searching BPT, B.Tech, B.Com, Law, etc.</div>';
    } else {
      lv=facHtml+'<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;width:100%">'+
        filtered.map(function(k){
          var l=LEVELS[k],sel=(o.level===k);
          return '<label class="card" style="margin:0;padding:10px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;border-color:'+(sel?'var(--ac)':'var(--bd)')+';background:'+(sel?'var(--ac2)':'var(--card)')+'">'+
            '<input type="radio" name="lv" data-ob="level" value="'+k+'"'+(sel?' checked':'')+' style="margin:0">'+
            '<div style="font-weight:600;font-size:13px;color:'+(sel?'var(--ac)':'var(--tx)')+'">'+esc(l.name)+'</div>'+
          '</label>';
        }).join('')+
      '</div>';
    }
  } else {
    lv='<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;width:100%" data-lv>'+courseLvls.map(function(k){
      var sel=(o.level===k);
      return '<label class="card" style="margin:0;padding:11px 14px;cursor:pointer;display:flex;align-items:center;gap:10px;border-color:'+(sel?'var(--ac)':'var(--bd)')+';background:'+(sel?'var(--ac2)':'var(--card)')+';transition:all .15s ease">'+
        '<input type="radio" name="lv" data-ob="level" value="'+k+'"'+(sel?' checked':'')+' style="margin:0">'+
        '<div style="font-weight:600;font-size:13.5px;color:'+(sel?'var(--ac)':'var(--tx)')+'">'+esc(LEVELS[k].name)+'</div>'+
      '</label>';
    }).join('')+'</div>';
  }

  var gr='';
  if(L&&L.groups&&Object.keys(L.groups).length>1){
    gr='<label>Which group(s) / module(s) are you preparing for?</label><div class="opt">'+
      Object.keys(L.groups).map(function(gk){
        var checked=(gk==='G1'?o.g1:(gk==='G2'?o.g2:true));
        return '<label style="color:var(--tx)"><input type="checkbox" data-ob="'+(gk==='G1'?'g1':'g2')+'"'+(checked?' checked':'')+'> '+L.groups[gk].n+'</label>';
      }).join('')+'</div>';
  }

  var jr='';
  var isAdm=!!(cloud.isAdmin||cloud.isTeam||cloud.isOwner);
  if(o.level==='inter'){
    if(isAdm){
      jr+='<div style="background:var(--ac2);border:1px solid var(--bd);padding:8px 12px;border-radius:10px;margin:8px 0">'+
          '<span class="chip ok" style="font-size:11px">Admin Mode</span> <span style="font-size:12px;color:var(--tx);margin-left:6px">Unrestricted level access active for your account.</span>'+
          '</div>';
    }
    jr+='<label>How are you joining Intermediate?</label><div class="opt"><label style="color:var(--tx)"><input type="radio" name="rt" data-ob="route" value="foundation"'+(o.route!=='direct'?' checked':'')+'> I passed Foundation (enter past marks for exemptions)</label><label style="color:var(--tx)"><input type="radio" name="rt" data-ob="route" value="direct"'+(o.route==='direct'?' checked':'')+'> Direct entry (graduate / PG)</label></div>';
    if(o.route==='direct')jr+='<label>Your graduation</label><select data-ob="gtype"><option value="commerce"'+(o.gtype==='commerce'?' selected':'')+'>Commerce graduate / PG</option><option value="other"'+(o.gtype==='other'?' selected':'')+'>Other graduate / PG</option><option value="prof"'+(o.gtype==='prof'?' selected':'')+'>CS / CMA qualified</option><option value="none"'+(o.gtype==='none'?' selected':'')+'>Not a graduate</option></select><input type="number" min="0" max="100" data-ob="gpct" placeholder="Graduation marks %" value="'+esc(o.gpct||'')+'" style="margin-top:6px">';
    else if(o.route==='foundation')jr+=histEditor('onb','foundation');
  }
  if(o.level==='final'){
    if(isAdm){
      jr+='<div style="background:var(--ac2);border:1px solid var(--bd);padding:8px 12px;border-radius:10px;margin:8px 0">'+
          '<span class="chip ok" style="font-size:11px">Admin Mode</span> <span style="font-size:12px;color:var(--tx);margin-left:6px">Unrestricted level access active for your account.</span>'+
          '</div>';
    }
    jr+=histEditor('onb','inter');
  }
  var gate=canStart(o);
  if(gate.msg)jr+='<div class="'+(gate.ok?'mut':'warnbox')+'" style="margin-top:8px">'+esc(gate.msg)+'</div>';
  var rest='<option value="-1"'+(o.rest==-1?' selected':'')+'>No rest day</option>'+DAYN.map(function(d,i){return '<option value="'+i+'"'+(o.rest==i?' selected':'')+'>'+d+'</option>';}).join('');

  return '<div style="text-align:center"><img src="icon-192.png" alt="Studify" width="112" height="112" style="border-radius:24px"></div>'+
    '<div class="tagline">Your playlist got the vibe. Studify gets the grades.</div>'+
    '<div class="card"><h3>Create your '+esc(curCourse.name)+' plan</h3><div class="mut">Everything is saved in this browser. You can switch between CA, CS, CMA, and School anytime with zero congestion.</div>'+
    courseTabsHtml+
    '<label style="font-weight:700;font-size:13.5px;margin-bottom:6px">2. Your name</label>'+
    '<input type="text" data-ob="name" value="'+esc(o.name)+'" placeholder="Student name">'+
    '<label style="font-weight:700;font-size:13.5px;margin-top:14px;margin-bottom:6px">3. Level / Stage</label>'+
    '<div style="width:100%;margin-bottom:12px" data-lv>'+lv+'</div>'+jr+gr+
    (function(){
      if(curCourse.id==='ca'){
        return '<label style="font-weight:700;font-size:13.5px;margin-top:16px;margin-bottom:6px">4. Exam attempt & schedule</label>'+
          '<label>Exam attempt</label><select data-chg="onattempt">'+nextAttemptOptions(o.idx)+'</select>'+
          '<label>Exam start date</label><input type="date" data-ob="date" value="'+esc(o.date)+'">'+
          '<div class="mut" style="margin-top:4px">'+(o.auto&&o.hasIcai?'Set from official ICAI schedule. It will update by itself if published.':'You can adjust this date to your exam timetable.')+'</div>';
      }
      var stTarget=streamTargetOptions(curCourse.id, o.level, o.date);
      var curSIdx=(typeof o.sessionIdx==='number'&&o.sessionIdx>=0&&o.sessionIdx<stTarget.options.length)?o.sessionIdx:0;
      var optHtml=stTarget.options.map(function(opt, oi){
        return '<option value="'+oi+'"'+(oi===curSIdx?' selected':'')+'>'+esc(opt.label)+'</option>';
      }).join('');
      return '<label style="font-weight:700;font-size:13.5px;margin-top:16px;margin-bottom:6px">'+esc(stTarget.secTitle)+'</label>'+
        '<label>'+esc(stTarget.label)+'</label><select data-chg="onsession">'+optHtml+'</select>'+
        '<label>Exam start date</label><input type="date" data-ob="date" value="'+esc(o.date)+'">'+
        '<div class="mut" style="margin-top:4px">'+esc(stTarget.hint)+'</div>';
    })()+
    '<label>Study hours per day you can really give</label><input type="number" min="1" max="14" step="0.5" data-ob="hours" value="'+esc(o.hours)+'">'+
    '<label>Weekly rest day</label><select data-ob="rest">'+rest+'</select>'+
    '<label>When do you study best?</label><select data-ob="ptime">'+Object.keys(PTIME).map(function(k){return '<option value="'+k+'"'+(o.ptime===k?' selected':'')+'>'+PTIME[k]+'</option>';}).join('')+'</select>'+
    '<div class="row" style="margin-top:16px"><button class="btn" data-act="createprof">Create my '+esc(curCourse.short)+' plan</button>'+(S.profiles.length?'<button class="btn sec" data-act="cancelonb">Cancel</button>':'')+'</div>'+
    '<div class="mut" style="margin-top:10px">Already attempted an exam? Create the plan first, then enter your marks in <b>Results</b>. The app will adjust the plan.</div></div><div class="tagline2">Study with vibe.</div>';
}


function partnerGlance(){
  if(!cloud.user||!cloud.psums)return '';
  var h='';
  (cloud.links||[]).forEach(function(l){
    if(l.status!=='accepted')return;
    var ps=cloud.psums[l.id];if(!ps||!ps.data||!ps.data.shared)return;
    var sh=ps.data.shared,nm=ps.data.name||'Partner',parts=[];
    if(sh.study_time)parts.push(esc(sh.study_time.last7Hours)+' h in 7 days, streak '+esc(sh.study_time.streakDays));
    if(sh.overall)parts.push(esc(sh.overall.chaptersDone)+'/'+esc(sh.overall.chaptersTotal)+' chapters');
    if(parts.length)h+='<div class="row sp" style="margin-top:4px"><span>'+esc(nm)+'</span><span class="mut">'+parts.join(' \u2022 ')+'</span></div>';
  });
  return h?'<div class="card"><h3>Your partner</h3>'+h+'<button class="btn sec sm" style="margin-top:8px" data-act="tab" data-t="partner">Open Partner</button></div>':'';
}

function histOf(where){
  if(where==='onb'){var o=ui.onb;o.hist=o.hist||{};return o.hist;}
  var P=cur();P.hist=P.hist||{};return P.hist;
}
function histEditor(where,lvl){
  var h=histOf(where),arr=h[lvl]=h[lvl]||[],keys=[];
  Object.keys(LEVELS[lvl].groups).forEach(function(g){keys=keys.concat(LEVELS[lvl].groups[g].p);});
  if(!ui.hf||ui.hf.lvl!==lvl)ui.hf={lvl:lvl,idx:aIdx(today())-1,marks:{}};
  var base=aIdx(today()),opts='';
  for(var i=base-12;i<=base;i++)opts+='<option value="'+i+'"'+(i===ui.hf.idx?' selected':'')+'>'+aLabel(i)+'</option>';
  var A=histA(h,lvl),html='<label>'+esc(LEVELS[lvl].name)+' attempts you already gave (add every attempt, passed or failed)</label>';
  if(!arr.length)html+='<div class="mut">None added yet.</div>';
  A.rows.forEach(function(row){
    var a=row.a;
    html+='<div style="border-top:1px solid var(--bd);margin-top:6px;padding-top:6px"><div class="row sp"><b>'+esc(a.label)+'</b><button class="btn danger sm" data-act="hdel" data-where="'+where+'" data-id="'+a.id+'">Delete</button></div>';
    html+='<div class="mut">'+keys.map(function(k){return plab(k)+': '+(a.marks[k]===undefined?'-':a.marks[k]);}).join(' • ')+'</div>';
    row.groups.forEach(function(g){html+='<div>'+groupVerdict(g)+'</div>';});
    html+='</div>';
  });
  html+='<div style="border-top:1px solid var(--bd);margin-top:10px;padding-top:8px"><div class="mut">Add an attempt</div><select data-chg="hfidx">'+opts+'</select><div class="grid">';
  keys.forEach(function(k){html+='<div><div class="mut">'+esc(pfull(k))+'</div><input type="number" min="0" max="100" step="0.5" data-hm="'+k+'" value="'+(ui.hf.marks[k]===undefined?'':ui.hf.marks[k])+'"></div>';});
  html+='</div><div style="margin-top:8px"><button class="btn sec" data-act="hadd" data-where="'+where+'" data-lvl="'+lvl+'">Add this attempt</button></div></div>';
  return html;
}
function nextLevel(l){return l==='foundation'?'inter':(l==='inter'?'final':null);}
function levelDone(P,A){
  if(P.level==='foundation')return !!A.passed.ALL;
  if(P.level==='inter')return !!(A.passed.G1&&A.passed.G2);
  return !!(A.passed.G1&&A.passed.G2);
}
function levelUpCard(P,A){
  if(!levelDone(P,A))return '';
  var nx=nextLevel(P.level);
  if(!nx)return '<div class="card"><h3>CA Final cleared</h3><div>Congratulations. You have passed both groups of CA Final.</div></div>';
  return '<div class="card"><h3>'+esc(LEVELS[P.level].name)+' passed</h3><div>'+esc(LEVELS[nx].name)+' is now open. Your marks and settings carry over, so you do not enter anything again.</div><div style="margin-top:8px"><button class="btn" data-act="levelup">Start '+esc(LEVELS[nx].name)+'</button></div></div>';
}
function journeyCard(P,A){
  if(courseOf(P).id!=='ca')return '';
  var lv=P.level,both=!!(A.passed.G1&&A.passed.G2),hA=histA(P.hist,'foundation');
  var f=lv==='foundation'?'You are here':(P.route==='direct'?'Skipped (direct entry)':(hA.passed.ALL?'Passed '+hA.passed.ALL.label:(lv==='final'?'Passed':'Not recorded')));
  var i=lv==='inter'?'You are here'+(both?' (both groups passed)':''):(lv==='final'?'Passed':(A.passed.ALL?'Open':'Locked until Foundation is passed'));
  var fn=lv==='final'?'You are here':(lv==='inter'&&both?'Open':'Locked until both Intermediate groups are passed');
  var h='<div class="card"><h3>My CA journey</h3><div class="row sp"><span>Foundation</span><span class="mut">'+esc(f)+'</span></div><div class="row sp"><span>Intermediate</span><span class="mut">'+esc(i)+'</span></div><div class="row sp"><span>Final</span><span class="mut">'+esc(fn)+'</span></div>';
  if(lv==='inter'&&P.route==='direct'){
    var g=P.grad||{type:'commerce',pct:''},dv=directOK(g.type,g.pct);
    h+='<label>Graduation (for direct entry)</label><select id="gr-type"><option value="commerce"'+(g.type==='commerce'?' selected':'')+'>Commerce graduate / PG</option><option value="other"'+(g.type==='other'?' selected':'')+'>Other graduate / PG</option><option value="prof"'+(g.type==='prof'?' selected':'')+'>CS / CMA qualified</option></select><input type="number" id="gr-pct" min="0" max="100" placeholder="Marks %" value="'+esc(g.pct)+'" style="margin-top:6px"><div class="mut" style="margin-top:4px">'+esc(dv.msg)+'</div><div style="margin-top:6px"><button class="btn sec sm" data-act="gradsave">Save</button></div>';
  }
  var hl=histLevel(P);
  if(hl&&P.route!=='direct'){h+='<div class="mut" style="margin-top:8px">Earlier-level marks help the plan: related subjects you scored low in get more hours.</div>'+histEditor('prof',hl);}
  h+='<div class="mut" style="margin-top:10px">Not on this level? Tap ＋ at the top and choose your level. Intermediate opens only after Foundation is passed, or by direct entry for graduates. Final opens after both Intermediate groups.</div></div>';
  return h;
}

/* ---------- batch 1: attempt suggester, mistakes, re-plan, exam mode, practice ---------- */
var MIS_STEPS=[3,7,21];
var MIS_CAUSE={concept:'Concept not clear',calc:'Calculation error',silly:'Silly mistake',time:'Ran out of time',forgot:'Forgot formula / section'};
function attemptOptions(P,A,X){
  var t=today(),base=aIdx(t),rem=X.study.reduce(function(s,k){return s+remH(P,k);},0),out=[];
  var started=P.sessions.length>0||Object.keys(P.papers).some(function(k){return P.papers[k].ch.some(function(c){return c.status!=='todo';});});
  var curI=aIdx(parse(P.examDate));
  for(var i=base;i<=base+3;i++){
    var lab=aLabel(i),e=CAL.attempts[lab],ic=icaiStart(P.level,P.groups,lab),ds=ic||iso(aDate(i)),days=diff(t,parse(ds));
    if(days<7)continue;
    var fl=e&&e.form&&e.form.last?parse(e.form.last):null,closed=!!(fl&&diff(t,fl)<0),fdays=fl?diff(t,fl):null;
    var lost=X.exempt.filter(function(k){return A.ex[k]&&A.ex[k].exp<i;});
    var r2=rem+lost.reduce(function(s,k){return s+P.papers[k].h;},0);
    var revD=days>45?Math.max(20,Math.round(days*0.25)):Math.round(days*0.4);
    var avail=Math.max(0,days-revD)*(P.rest>=0?6/7:1);
    var need=avail>0?r2/avail:(r2>0?Infinity:0);
    var st=closed?'closed':(need<=P.dailyHours*0.95?'ready':(need<=P.dailyHours*1.2?'tight':'short'));
    out.push({i:i,lab:lab,ds:ds,est:!ic,days:days,need:need,st:st,fdays:fdays,lost:lost,sel:i===curI});
  }
  var pick=null;
  ['ready','tight'].forEach(function(sx){if(!pick)out.forEach(function(o){if(!pick&&o.st===sx)pick=o;});});
  if(!pick){var open=out.filter(function(o){return o.st!=='closed';});pick=open[open.length-1]||null;}
  if(pick)pick.sug=true;
  return {rows:out,pick:pick,started:started};
}
function attemptCard(P,A,X,compact){
  if(courseOf(P).id!=='ca')return '';
  if(!X.study.length)return '';
  var R=attemptOptions(P,A,X);if(!R.rows.length)return '';
  var sel=R.rows.filter(function(o){return o.sel;})[0];
  if(compact){
    var need=!sel||sel.st!=='ready'||(sel.fdays!==null&&sel.fdays>=0&&sel.fdays<=14);
    if(!need)return '';
  }
  var h='<div class="card"><h3>Which attempt should you give?</h3><div class="mut">This is only a suggestion from your syllabus left, daily hours and ICAI dates. You choose.'+(R.started?'':' You have not started yet, so the full syllabus is counted.')+'</div>';
  R.rows.forEach(function(o){
    var chip={ready:'<span class="chip ok">Realistic</span>',tight:'<span class="chip warn">Tight</span>',short:'<span class="chip bad">Not enough time</span>',closed:'<span class="chip bad">Form closed</span>'}[o.st];
    var line=isFinite(o.need)?'needs about '+r1(o.need)+' h/day (you plan '+P.dailyHours+')':'no time left to learn';
    h+='<div class="blk"><div><b>'+esc(o.lab)+'</b> '+chip+(o.sug?' <span class="chip ok">Suggested</span>':'')+(o.sel?' <span class="chip">Your choice</span>':'')+'<div class="mut">'+esc(fmt(parse(o.ds)))+(o.est?' (estimate)':'')+' • '+o.days+' days • '+esc(line)+'</div>'+(o.fdays!==null?'<div class="mut">Exam form last date: '+(o.fdays>=0?o.fdays+' days left':'passed')+'</div>':'')+(o.lost.length?'<div class="mut">Your exemption in '+o.lost.map(plab).join(', ')+' will expire by then.</div>':'')+'</div><div class="r">'+(o.sel||o.st==='closed'?'':'<button class="btn sm sec" data-act="useatt" data-i="'+o.i+'">Choose</button>')+'</div></div>';
  });
  return h+'</div>';
}
function misDue(P){var t=iso(today());return (P.mis||[]).filter(function(m){return !m.done&&m.due<=t;});}
function retestCard(P){
  var d=misDue(P);if(!d.length)return '';
  var h='<div class="card"><h3>Retest these mistakes</h3><div class="mut">Solve each again without looking at the answer.</div>';
  d.slice(0,5).forEach(function(m){h+='<div class="blk"><div>'+esc(m.text)+'<div class="mut">'+esc(pfull(m.k))+(m.ch?' • '+esc(m.ch):'')+' • '+esc(MIS_CAUSE[m.cause]||'')+'</div></div><div class="r"><button class="btn sm" data-act="misok" data-id="'+m.id+'">Got it right</button><button class="btn danger sm" data-act="miswrong" data-id="'+m.id+'">Wrong again</button></div></div>';});
  if(d.length>5)h+='<div class="mut">'+(d.length-5)+' more waiting in the Log tab.</div>';
  return h+'</div>';
}
function misCard(P){
  var mis=P.mis||[],keys=allKeys(P);
  var po=keys.map(function(k){return '<option value="'+k+'">'+esc(pfull(k))+'</option>';}).join('');
  var co=Object.keys(MIS_CAUSE).map(function(k){return '<option value="'+k+'">'+esc(MIS_CAUSE[k])+'</option>';}).join('');
  var h='<h2>Mistake notebook</h2><div class="card"><div class="row"><select id="ms-k">'+po+'</select><select id="ms-cause">'+co+'</select></div><textarea id="ms-text" placeholder="What went wrong and what is the right way?" style="margin-top:6px"></textarea><div style="margin-top:6px"><button class="btn" data-act="misadd">Save mistake</button></div>';
  var cnt={};mis.forEach(function(m){cnt[m.cause]=(cnt[m.cause]||0)+1;});
  var ck=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];});
  if(ck.length)h+='<div class="mut" style="margin-top:8px">Where you lose marks: '+ck.map(function(k){return esc(MIS_CAUSE[k]||k)+' '+cnt[k];}).join(' • ')+'</div>';
  var open=mis.filter(function(m){return !m.done;}).slice().reverse();
  if(!mis.length)h+='<div class="mut" style="margin-top:8px">Mistakes you note appear here. Each one comes back for a retest after 3, 7 and 21 days.</div>';
  open.slice(0,20).forEach(function(m){h+='<div class="blk"><div>'+esc(m.text)+'<div class="mut">'+esc(pfull(m.k))+(m.ch?' • '+esc(m.ch):'')+' • '+esc(MIS_CAUSE[m.cause]||'')+' • next retest '+esc(fmt(parse(m.due)))+'</div></div><div class="r"><button class="btn danger sm" data-act="misdel" data-id="'+m.id+'">×</button></div></div>';});
  var dn=mis.filter(function(m){return m.done;}).length;
  if(dn)h+='<div class="mut" style="margin-top:6px">'+dn+' mistake(s) fixed for good.</div>';
  return h+'</div>';
}
function replanCard(P,X,I){
  if(I.phase==='over'||!X.study.length)return '';
  var last='';P.sessions.forEach(function(x){if(x.date>last)last=x.date;});
  var gap=last?diff(parse(last),today()):null;
  if(!((gap!==null&&gap>=2)||I.status==='behind'))return '';
  var h='<div class="card"><h3>Get back on track</h3><div>';
  if(gap!==null&&gap>=2)h+='No study logged for '+gap+' days. ';
  if(isFinite(I.need)&&I.need>0){
    var nv=Math.ceil(I.need*2)/2;
    h+=I.status==='ontrack'?'You are still on track at '+P.dailyHours+' h/day. Start today.':'To finish on time you need about '+r1(I.need)+' h/day (you plan '+P.dailyHours+').';
    h+='</div><div class="row" style="margin-top:8px">';
    if(nv>P.dailyHours&&nv<=12)h+='<button class="btn" data-act="setdh" data-v="'+nv+'">Set daily hours to '+nv+'</button>';
  }else h+='</div><div class="row" style="margin-top:8px">';
  return h+'<button class="btn sec" data-act="tab" data-t="plan">See attempt options</button></div><div class="mut" style="margin-top:6px">The plan already rebalances every day from what you have really logged.</div></div>';
}
function examCard(P,X,I){
  if(I.phase==='over'||I.days>30||I.days<0||!X.study.length)return '';
  var rv=revDue(P,I.t).length,wk=weakChapters(P,X.study,3),t14=iso(addDays(I.t,-14)),mk=P.mocks.filter(function(m){return m.date>=t14;}).length;
  var h='<div class="card" style="border-color:var(--ac)"><h3>Exam mode: '+I.days+' days left</h3><div class="mut">Stop starting new things. Revise, practise and fix mistakes.</div>';
  h+='<div class="row sp" style="margin-top:6px"><span>Revisions due today</span><b>'+rv+'</b></div><div class="row sp"><span>Mock tests in the last 14 days</span><b>'+mk+'</b></div><div class="row sp"><span>Mistakes waiting for retest</span><b>'+misDue(P).length+'</b></div>';
  if(wk.length)h+='<div style="margin-top:6px">Weakest now: '+wk.map(function(x){return esc(lblOf(x.ch));}).join(', ')+'</div>';
  h+=chkCard(P)+'<div class="mut" style="margin-top:6px">Sleep matters more than one extra hour.</div></div>';
  return h;
}
function revStrategyCard(P,A,X,I){
  if(I.phase==='over')return '';
  var h='<div class="card"><h3>Revision strategy by paper</h3>',any=false;
  X.study.forEach(function(k){
    var r=remH(P,k),lv=lastScore(P,k),done=r<=0.5;any=true;
    var mode=done?(lv!==null&&lv>=60?'Maintenance (course finished, scored 60+)':'Revision only (course finished)'):'Learning ('+Math.round(r)+' h left)';
    var tip=done?(lv!==null&&lv>=60?'One light revision pass a week and a few PYQs.':'Two revision passes, then PYQs and a timed paper.'):'Finish the syllabus first, then revise.';
    h+='<div class="blk"><div><b>'+esc(pfull(k))+'</b><div class="mut">'+esc(mode)+' • '+esc(tip)+'</div></div></div>';
  });
  X.exempt.forEach(function(k){any=true;h+='<div class="blk"><div><b>'+esc(pfull(k))+'</b><div class="mut">Exempt (60+ earlier). You do not appear for it. Revise it only if exemption will expire.</div></div></div>';});
  return any?h+'</div>':'';
}
function pqCard(P){
  var keys=allKeys(P),h='<h2>Practice tracker (past papers, MTP, RTP)</h2><div class="card scroll"><table><tr><th>Paper</th><th>Past papers</th><th>MTP</th><th>RTP</th></tr>';
  keys.forEach(function(k){
    var q=(P.pq&&P.pq[k])||{};
    h+='<tr><td>'+esc(plab(k))+'</td>'+['pyq','mtp','rtp'].map(function(t){return '<td><button class="btn sec sm" data-act="pq" data-k="'+k+'" data-t="'+t+'" data-n="-1">−</button> <b>'+(q[t]||0)+'</b> <button class="btn sec sm" data-act="pq" data-k="'+k+'" data-t="'+t+'" data-n="1">+</button></td>';}).join('')+'</tr>';
  });
  return h+'</table><div class="mut">Count each paper you solve fully. Download them from icai.org.</div></div>';
}

/* ---------- batch 2: mock analyser, recall, badges, burnout guard, links, flash cards ---------- */
var LOSS_KEYS=['concept','calc','silly','time','forgot'];
var LOSS_TIP={concept:'Re-learn the concept from your book, then solve 5 questions on it.',calc:'Do 10 calculation-only questions daily and check each step.',silly:'Re-read the question twice and underline what is asked before you answer.',time:'Practise with a timer: set a time limit for every question.',forgot:'Make formula and section cards (Log tab) and revise them daily.'};
function mockPct(m){return m.max>0?m.score/m.max*100:0;}
function mockCard(P){
  var ms=P.mocks.slice().sort(function(a,b){return a.date<b.date?-1:1;});
  if(!ms.length)return '';
  var h='<h2>Mock test analysis</h2><div class="card">';
  var last5=ms.slice(-5);
  h+='<div class="mut">Last '+last5.length+' mocks</div><div>'+last5.map(function(m){return plab(m.paper)+' '+Math.round(mockPct(m))+'%';}).join(' • ')+'</div>';
  var tot={},n=0,lostAll=0;
  ms.forEach(function(m){if(m.loss){n++;LOSS_KEYS.forEach(function(k){var v=Number(m.loss[k])||0;tot[k]=(tot[k]||0)+v;lostAll+=v;});}});
  if(n&&lostAll>0){
    var ks=LOSS_KEYS.slice().sort(function(a,b){return (tot[b]||0)-(tot[a]||0);});
    h+='<div style="margin-top:8px"><b>Where your marks went ('+n+' analysed mock'+(n>1?'s':'')+')</b></div>';
    ks.forEach(function(k){var v=tot[k]||0;if(!v)return;var pc=Math.round(v/lostAll*100);h+='<div class="row sp mut" style="margin-top:4px"><span>'+esc(MIS_CAUSE[k])+'</span><span>'+r1(v)+' marks ('+pc+'%)</span></div><div class="bar"><i style="width:'+pc+'%"></i></div>';});
    var top=ks[0];if(tot[top])h+='<div style="margin-top:8px">Biggest leak: <b>'+esc(MIS_CAUSE[top])+'</b>. '+esc(LOSS_TIP[top])+'</div>';
  }else h+='<div class="mut" style="margin-top:8px">Tap Analyse on a mock above and enter where you lost marks. The app will show your biggest leak.</div>';
  var by={};ms.forEach(function(m){(by[m.paper]=by[m.paper]||[]).push(mockPct(m));});
  h+='<div style="margin-top:8px" class="mut">Average by paper: '+Object.keys(by).map(function(k){var a=by[k];return plab(k)+' '+Math.round(a.reduce(function(x,y){return x+y;},0)/a.length)+'%';}).join(' • ')+'</div>';
  return h+'</div>';
}
function mockAnalyseForm(P,m){
  var l=m.loss||{};
  var h='<div class="card" style="border-color:var(--ac)"><h3>Analyse this mock</h3><div class="mut">Marks lost because of each reason (total should be about '+r1(m.max-m.score)+').</div><div class="grid">';
  LOSS_KEYS.forEach(function(k){h+='<div><div class="mut">'+esc(MIS_CAUSE[k])+'</div><input type="number" min="0" step="0.5" id="ml-'+k+'" value="'+(l[k]===undefined?'':l[k])+'"></div>';});
  h+='<div><div class="mut">Minutes taken</div><input type="number" min="0" id="ml-mins" value="'+(m.mins||'')+'"></div></div><div class="row" style="margin-top:8px"><button class="btn" data-act="mksave" data-id="'+m.id+'">Save analysis</button><button class="btn sec" data-act="mkan" data-id="">Close</button></div></div>';
  return h;
}
/* badges */
function totalHours(P){return P.sessions.reduce(function(t,s){return t+s.min;},0)/60;}
function doneCount(P){var n=0;Object.keys(P.papers).forEach(function(k){P.papers[k].ch.forEach(function(c){if(c.status==='done')n++;});});return n;}
function badgeList(P){
  var hrs=totalHours(P),st=streakDays(P),dc=doneCount(P),fixed=(P.mis||[]).filter(function(m){return m.done;}).length,fcn=(P.cards||[]).length;
  return [
    {id:'first',n:'First step',d:'Log your first study session',ok:P.sessions.length>=1},
    {id:'s7',n:'7-day streak',d:'Study 7 days in a row',ok:st>=7},
    {id:'s30',n:'30-day streak',d:'Study 30 days in a row',ok:st>=30},
    {id:'h50',n:'50 hours',d:'Log 50 hours',ok:hrs>=50},
    {id:'h100',n:'100 hours',d:'Log 100 hours',ok:hrs>=100},
    {id:'h250',n:'250 hours',d:'Log 250 hours',ok:hrs>=250},
    {id:'c1',n:'First chapter',d:'Finish one chapter or unit',ok:dc>=1},
    {id:'c25',n:'25 chapters',d:'Finish 25 chapters or units',ok:dc>=25},
    {id:'c100',n:'100 chapters',d:'Finish 100 chapters or units',ok:dc>=100},
    {id:'m1',n:'Mock starter',d:'Add your first mock score',ok:P.mocks.length>=1},
    {id:'m5',n:'Mock regular',d:'Add 5 mock scores',ok:P.mocks.length>=5},
    {id:'f10',n:'Mistake fixer',d:'Fix 10 mistakes for good',ok:fixed>=10},
    {id:'k20',n:'Card maker',d:'Make 20 flash cards',ok:fcn>=20}
  ];
}
function checkBadges(P){
  P.bd=P.bd||[];var nw=[];
  badgeList(P).forEach(function(b){if(b.ok&&P.bd.indexOf(b.id)<0){P.bd.push(b.id);nw.push(b.n);}});
  return nw;
}
function badgeCard(P){
  var L=badgeList(P),h='<h2>Badges</h2><div class="card"><div class="row" style="flex-wrap:wrap;gap:6px">';
  L.forEach(function(b){h+='<span class="chip'+(b.ok?' ok':'')+'" title="'+esc(b.d)+'" style="'+(b.ok?'':'opacity:.55')+'"><span>'+(b.ok?'★':'○')+'</span> '+esc(b.n)+'</span>';});
  return h+'</div><div class="mut" style="margin-top:6px">'+L.filter(function(b){return b.ok;}).length+' of '+L.length+' earned. Tap and hold a badge to see how to earn it.</div></div>';
}
function ringCard(P,I){
  var t=iso(today()),mins=P.sessions.filter(function(s){return s.date===t;}).reduce(function(a,s){return a+s.min;},0);
  var goal=Math.round(P.dailyHours*60*(P.lightDay===t?0.5:1)),pc=goal>0?Math.min(1,mins/goal):0,r=26,C=2*Math.PI*r;
  return '<div class="card"><div class="row" style="align-items:center;gap:14px"><svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Today progress"><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--bd)" stroke-width="7"/><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--ac)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+(C*pc).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 32 32)"/></svg><div><b>'+fmtMin(mins)+' of '+fmtMin(goal)+'</b><div class="mut">'+(pc>=1?'Daily goal done. Well done.':'Today’s study goal')+'</div></div></div></div>';
}
/* burnout guard */
function burnoutInfo(P){
  var t=today(),days={};P.sessions.forEach(function(s){days[s.date]=(days[s.date]||0)+s.min;});
  var big=0,hrs7=0,streak=0;
  for(var i=0;i<7;i++){var m=days[iso(addDays(t,-i))]||0;hrs7+=m;if(m>=12*60)big++;}
  var d=t;if(!days[iso(d)])d=addDays(d,-1);
  while(days[iso(d)]>0){streak++;d=addDays(d,-1);}
  var rs=P.sessions.filter(function(s){return s.rating;}).slice(-5),avg=rs.length>=4?rs.reduce(function(a,s){return a+s.rating;},0)/rs.length:null;
  var out=[];
  if(big>=3)out.push('You studied 12+ hours on '+big+' of the last 7 days.');
  if(hrs7/60>P.weeklyGoal*1.4)out.push('Last 7 days: '+r1(hrs7/60)+' h, far above your goal of '+P.weeklyGoal+' h.');
  if(streak>=10&&P.rest<0)out.push(streak+' days in a row with no rest day.');
  if(avg!==null&&avg<=2)out.push('Your last '+rs.length+' sessions were rated '+r1(avg)+'/5 for understanding. Tired brains learn slowly.');
  return out;
}
function burnoutCard(P){
  var t=iso(today());if(P.lightDay===t||P.burnHide===t)return '';
  var w=burnoutInfo(P);if(!w.length)return '';
  return '<div class="card" style="border-color:var(--wn,#e0a030)"><h3>Take care of yourself</h3>'+w.map(function(x){return '<div>'+esc(x)+'</div>';}).join('')+'<div class="mut" style="margin-top:6px">Rest and sleep are part of the plan. A lighter day today will help you study better tomorrow.</div><div class="row" style="margin-top:8px"><button class="btn" data-act="lightday">Make today a light day</button><button class="btn sec" data-act="burnhide">I am fine</button></div></div>';
}
/* study material links */
function linksCard(P){
  var keys=allKeys(P),po=keys.map(function(k){return '<option value="'+k+'">'+esc(pfull(k))+'</option>';}).join('');
  var h='<h2>Study material links</h2><div class="card"><div class="row"><select id="lk-k">'+po+'</select></div><input type="text" id="lk-t" placeholder="Title (example: AS 10 lecture)" style="margin-top:6px"><input type="url" id="lk-u" placeholder="https://..." style="margin-top:6px"><div style="margin-top:6px"><button class="btn" data-act="lkadd">Save link</button></div>';
  var L=P.links||[];
  if(!L.length)h+='<div class="mut" style="margin-top:8px">Save your lecture, PDF or notes links here. They also show on the timer while you study that paper.</div>';
  L.forEach(function(x){h+='<div class="blk"><div><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a><div class="mut">'+esc(pfull(x.k))+'</div></div><div class="r"><button class="btn danger sm" data-act="lkdel" data-id="'+x.id+'">×</button></div></div>';});
  return h+'</div>';
}
/* flash cards (Leitner boxes) */
var FC_STEPS=[1,3,7,21];
function cardsDue(P){var t=iso(today());return (P.cards||[]).filter(function(c){return c.due<=t;});}
function cardReview(P){
  var d=cardsDue(P);if(!d.length)return '';
  var c=d[0],show=ui.fc&&ui.fc.id===c.id&&ui.fc.show;
  return '<div class="card"><h3>Flash cards due: '+d.length+'</h3><div style="font-size:17px;margin:8px 0"><b>'+esc(c.front)+'</b></div>'+(show?'<div style="margin:8px 0">'+esc(c.back)+'</div><div class="row"><button class="btn" data-act="fcok" data-id="'+c.id+'">I knew it</button><button class="btn danger" data-act="fcno" data-id="'+c.id+'">Did not know</button></div>':'<button class="btn sec" data-act="fcshow" data-id="'+c.id+'">Show answer</button>')+'<div class="mut" style="margin-top:6px">'+esc(c.k?pfull(c.k):'ICAI MCQ')+'</div></div>';
}
function cardsCard(P){
  var keys=allKeys(P),po=keys.map(function(k){return '<option value="'+k+'">'+esc(pfull(k))+'</option>';}).join('');
  var h='<h2>Formula and section cards</h2><div class="card"><div class="row"><select id="fc-k">'+po+'</select></div><input type="text" id="fc-f" placeholder="Front (question or term)" style="margin-top:6px"><textarea id="fc-b" placeholder="Back (answer, formula or section)" style="margin-top:6px"></textarea><div class="row" style="margin-top:6px"><button class="btn" data-act="fcadd">Save card</button></div>';
  h+='<div style="border-top:1px solid var(--bd);margin-top:10px;padding-top:8px"><div class="mut">Make cards with AI (needs your cloud account)</div><input type="text" id="fc-topic" placeholder="Topic, example: AS 10 recognition and measurement" style="margin-top:6px"><div style="margin-top:6px"><button class="btn sec" data-act="fcai">Make 5 cards with AI</button></div></div>';
  h+='<div style="border-top:1px solid var(--bd);margin-top:10px;padding-top:8px"><div class="mut">Paste your notes, one card per line, like: question || answer (no AI needed)</div><textarea id="fc-paste" rows="4" placeholder="What is the useful life of an asset? || The period it is expected to be used\nAS 10 || Property, Plant and Equipment" style="margin-top:6px"></textarea><div style="margin-top:6px"><button class="btn sec" data-act="fcpaste">Make cards from my notes</button></div></div>';
  var L=P.cards||[];
  h+='<div class="mut" style="margin-top:8px">'+L.length+' card(s). Each comes back after 1, 3, 7 and 21 days.</div>';
  L.slice().reverse().slice(0,10).forEach(function(c){h+='<div class="blk"><div>'+esc(c.front)+'<div class="mut">'+esc(c.k?pfull(c.k):'ICAI MCQ')+' • next '+esc(fmt(parse(c.due)))+'</div></div><div class="r"><button class="btn danger sm" data-act="fcdel" data-id="'+c.id+'">×</button></div></div>';});
  return h+'</div>';
}

/* ---------- batch 3: push notifications, nudges, study groups ---------- */
var PKEY='ca_studyos_push';
var NUDGES=["Study time? Let's go.","Did you study today?","Proud of you. Keep going.","Let's do a study session together."];
function natTok(){try{return window.StudifyAndroid&&StudifyAndroid.fcmToken?(StudifyAndroid.fcmToken()||''):'';}catch(e){return '';}}
function pushSupported(){if(window.StudifyAndroid)return true;try{return !!(('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window));}catch(e){return false;}}
function pushPrefs(){var o=null;try{o=JSON.parse(localStorage.getItem(PKEY)||'null');}catch(e){}return o||{on:false,remind:true,time:'06:30',nudge:true};}
function pushSave(o){try{localStorage.setItem(PKEY,JSON.stringify(o));}catch(e){}}
function b64u(x){var p='='.repeat((4-x.length%4)%4),b=(x+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(b),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
async function pushSync(sub){
  var o=pushPrefs(),j=sub.toJSON();
  await rpc('save_push_sub',{p_endpoint:sub.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_tz:-new Date().getTimezoneOffset(),p_remind_on:!!o.remind,p_remind_time:o.time||'06:30',p_nudge_on:!!o.nudge,p_lang:getLang()});
}
async function pushSub(){if(window.StudifyAndroid){var tk=natTok();if(!tk)return null;return {endpoint:'fcm:'+tk,toJSON:function(){return {keys:{p256dh:'fcm',auth:'fcm'}};},unsubscribe:async function(){}};}var reg=await navigator.serviceWorker.ready;return reg.pushManager.getSubscription();}
async function pushEnable(){
  if(!pushSupported())throw new Error('This browser cannot show notifications.');
  if(!cloud.client||!cloud.user)throw new Error('Sign in first (Settings → Cloud account).');
  if(window.StudifyAndroid){
    if(!StudifyAndroid.notificationsAllowed()){StudifyAndroid.requestNotifications();throw new Error('Allow notifications, then press the button again.');}
    var nsub=await pushSub();if(!nsub)throw new Error('Phone token not ready yet. Wait 10 seconds and try again (needs internet).');
    var no=pushPrefs();no.on=true;pushSave(no);await pushSync(nsub);return;
  }
  var perm=await Notification.requestPermission();
  if(perm!=='granted')throw new Error('Notifications are blocked. Allow them in your browser or phone settings for this app.');
  var cfg=await cloud.client.from('app_config').select('value').eq('key','vapid').maybeSingle();
  var pk=cfg&&cfg.data&&cfg.data.value&&cfg.data.value.public;
  if(!pk)throw new Error('Notification keys are not set up yet. Follow SETUP_BATCH3 first.');
  var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(pk)});
  var o=pushPrefs();o.on=true;pushSave(o);await pushSync(sub);
}
async function pushDisable(){
  var sub=await pushSub();
  if(sub){try{await rpc('remove_push_sub',{p_endpoint:sub.endpoint});}catch(e){}try{await sub.unsubscribe();}catch(e){}}
  var o=pushPrefs();o.on=false;pushSave(o);
}
async function pushUpdate(){var sub=await pushSub();if(sub)await pushSync(sub);}
function pushCard(){
  var h='<div class="card"><h3>Notifications</h3>';
  if(!cloud.user)return h+'<div class="mut">Sign in to your cloud account to use notifications.</div></div>';
  if(!pushSupported())return h+'<div class="mut">This browser cannot show notifications. On iPhone, first add the app to your Home Screen (Share, then Add to Home Screen) and open it from there.</div></div>';
  if(!window.StudifyAndroid&&Notification.permission==='denied')return h+'<div class="mut">Notifications are blocked for this app. Allow them in your browser or phone settings, then come back.</div></div>';
  var o=pushPrefs();
  if(!o.on)return h+'<div class="mut">Get a daily study reminder and partner nudges, even when the app is closed.</div><div style="margin-top:8px"><button class="btn" data-act="pushon">Turn on notifications</button></div></div>';
  h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" data-chg="pushremind"'+(o.remind?' checked':'')+'> Daily study reminder</label>';
  h+='<div class="row" style="margin:6px 0">'+timeSel('push-time',o.time||'06:30','pushtime')+'</div>';
  h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" data-chg="pushnudge"'+(o.nudge?' checked':'')+'> Show partner nudges as notifications</label>';
  h+='<div class="row" style="margin-top:10px"><button class="btn sec" data-act="pushtest">Send test</button><button class="btn danger sm" data-act="pushoff">Turn off</button></div>';
  return h+'</div>';
}
function nudgeAllowCard(){
  if(!cloud.user)return '';
  return '<div class="card"><label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" data-chg="allownudge"'+(cloud.allowNudges===false?'':' checked')+'> Let my connected partners send me nudges</label></div>';
}
function anncSeen(){try{return localStorage.getItem('ca_studyos_annc')||'';}catch(e){return '';}}
function announceBanner(){
  if(!ANNC||!ANNC.text||anncSeen()===ANNC.id)return '';
  return '<div class="card" style="border-color:var(--ac)"><h3>\ud83d\udce2 Update from Studify CA</h3><div style="white-space:pre-wrap">'+esc(ANNC.text)+'</div><div style="margin-top:6px"><button class="btn sec sm" data-act="anncok">Got it</button></div></div>';
}
function announceAdmin(){
  if(!cloud.isAdmin)return '';
  return '<div class="card"><h3>Announcement for all users</h3><div class="mut">Shows on every user\'s Today tab until they tap "Got it". Max 400 characters. Leave empty and press Publish to remove it.</div><textarea id="an-text" maxlength="400" rows="3" style="width:100%;margin-top:6px" placeholder="e.g. New update: groups now have chat. Tell us what you want next in Feedback.">'+esc(ANNC?ANNC.text:'')+'</textarea><div class="row" style="margin-top:6px"><button class="btn" data-act="annset">Publish</button></div></div>';
}
function nudgeBanner(){
  var n=cloud.nudges||[];if(!n.length)return '';
  var h='<div class="card" style="border-color:var(--ac)"><h3>Nudges</h3>';
  n.slice(0,3).forEach(function(x){h+='<div class="blk"><div><b>'+esc(x.from)+'</b>: '+esc(x.message)+'</div></div>';});
  return h+'<div style="margin-top:6px"><button class="btn sec sm" data-act="nudgeseen">Got it</button></div></div>';
}
function nudgeRow(l){
  var o=NUDGES.map(function(m){return '<option value="'+esc(m)+'">'+esc(m)+'</option>';}).join('');
  return '<div class="row" style="margin-top:12px"><select id="nd-'+esc(l.id)+'" style="flex:1">'+o+'</select><button class="btn sec sm" data-act="nudgesend" data-l="'+esc(l.id)+'">Send nudge</button></div>';
}
function boardToday(r){
  if(!r||r.today==null||!r.updated)return false;
  var u=new Date(r.updated);return iso(new Date(u.getFullYear(),u.getMonth(),u.getDate(),12))===iso(today())&&Number(r.today)>=30;
}
/* ---------- WhatsApp-style group chat ---------- */
var GC={id:null,msgs:[],sel:'',info:false,busy:false,t:null,draft:{},members:null,board:null,sig:'',err:'',barSig:''};
var MON3=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function gcColor(s){var h=0;s=String(s||'');for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;var c=['#e11d48','#d97706','#16a34a','#0891b2','#7c3aed','#db2777','#2563eb','#ea580c'];return c[Math.abs(h)%c.length];}
function gcAv(name,sz){var ch=Array.from(String(name||'?').trim())[0]||'?';return '<span class="gav" style="width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*0.44)+'px;background:'+gcColor(name)+'">'+esc(ch.toUpperCase())+'</span>';}
function gcGroup(id){var r=null;(cloud.groups||[]).forEach(function(g){if(g.id===id)r=g;});return r;}
function gcUnread(){var n=0;(cloud.groups||[]).forEach(function(g){n+=Number(g.unread)||0;});return n;}
function gcClock(t){var d=new Date(t);if(isNaN(d))return '';var h=d.getHours(),m=d.getMinutes();return (h%12||12)+':'+(m<10?'0':'')+m+' '+(h>=12?'pm':'am');}
function gcDay(t){var d=new Date(t);if(isNaN(d))return '';var n=new Date(),a=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),b=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),df=Math.round((b-a)/86400000);if(df===0)return 'Today';if(df===1)return 'Yesterday';return d.getDate()+' '+MON3[d.getMonth()]+' '+d.getFullYear();}
function gcListTime(t){var d=new Date(t);if(isNaN(d))return '';var l=gcDay(t);return l==='Today'?gcClock(t):(l==='Yesterday'?'Yesterday':d.getDate()+'/'+(d.getMonth()+1)+'/'+String(d.getFullYear()).slice(2));}
function gcText(s){return esc(s).replace(/https:\/\/[^\s<]+/g,function(u){return '<a href="'+u+'" target="_blank" rel="noopener noreferrer" data-act="gcnoop">'+u+'</a>';});}
function gcRole(r){return r==='owner'?'<span class="gcr o">Owner</span>':(r==='admin'?'<span class="gcr a">Admin</span>':'');}
function gcSub(g){return g.members+' member'+(g.members===1?'':'s')+(g.admins_only?' • only admins can send':'');}
function groupCard(){
  if(!cloud.user)return '';
  var h='';
  (cloud.ginv||[]).forEach(function(v){h+='<div class="card" style="border-color:var(--ac)"><div><b>'+esc(v.by)+'</b> invited you to <b>'+esc(v.group)+'</b></div><div class="row" style="margin-top:6px"><button class="btn sm" data-act="ginvok" data-id="'+esc(v.id)+'">Join</button><button class="btn sec sm" data-act="ginvno" data-id="'+esc(v.id)+'">No thanks</button></div></div>';});
  h+='<div class="card"><div class="row sp" style="margin-bottom:4px"><b style="font-size:17px">Group chats</b><span class="row" style="gap:6px"><button class="btn sm" data-act="gformtog" data-f="new">+ New group</button><button class="btn sec sm" data-act="gformtog" data-f="join">Join</button></span></div>';
  if(ui.gform==='new')h+='<div class="row" style="margin:8px 0"><input type="text" id="gp-name" maxlength="40" placeholder="Group name" style="flex:1;min-width:150px"><button class="btn" data-act="gpcreate">Create</button></div><div class="mut">You become the admin of this group. You can make other admins later.</div>';
  if(ui.gform==='join')h+='<div class="row" style="margin:8px 0"><input type="text" id="gp-code" maxlength="6" placeholder="Group code" style="flex:1;min-width:150px;text-transform:uppercase"><button class="btn" data-act="gpjoin">Join</button></div>';
  var gs=cloud.groups||[];
  if(!gs.length)h+='<div class="mut" style="padding:18px 0;text-align:center">No groups yet.<br>Tap <b>+ New group</b> to start one, or <b>Join</b> with a code.</div>';
  gs.forEach(function(g){
    var l=g.last,pv=l?(l.mine?'You: ':esc(l.by)+': ')+esc(l.text):'No messages yet';
    h+='<div class="gl" data-act="gopen" data-id="'+esc(g.id)+'">'+gcAv(g.name,48)+'<div class="glm"><div class="glt"><b class="gpv">'+esc(g.name)+'</b><span class="mut" style="flex:0 0 auto">'+(l?esc(gcListTime(l.at)):'')+'</span></div><div class="glb"><span class="mut gpv">'+pv+'</span>'+(g.unread>0?'<span class="gub">'+(g.unread>=99?'99+':esc(g.unread))+'</span>':'')+'</div></div></div>';
  });
  h+='<div class="mut" style="margin-top:10px">Members see only your name, last-7-day hours, streak and whether you studied today. No member limit. You can be in 3 groups. The Studify CA owner is in every group.</div></div>';
  return h;
}
function gcEl(){return document.getElementById('gchat');}
function gcOpen(id){
  var g=gcGroup(id);if(!g)return;
  var old=gcEl();if(old)old.remove();
  GC.id=id;GC.msgs=[];GC.sel='';GC.info=false;GC.members=null;GC.board=null;GC.sig='';GC.err='';GC.busy=false;
  var el=document.createElement('div');el.id='gchat';el.className='gchat';document.body.appendChild(el);
  document.body.classList.add('gc-open');
  gcShell();gcFit();gcRender(true);gcFetch(true);
  clearInterval(GC.t);GC.t=setInterval(function(){if(!document.hidden&&GC.id&&!GC.info)gcFetch(false);},4000);
  try{history.pushState({gc:1},'');}catch(e){}
}
function gcShell(){
  var el=gcEl(),g=gcGroup(GC.id);if(!el)return;if(!g){gcClose();return;}
  el.innerHTML='<div class="gch"><button class="gcb" data-act="gcclose" aria-label="Back">←</button><div class="gcht" data-act="gcinfo">'+gcAv(g.name,38)+'<div class="gchn"><b id="gc-title">'+esc(g.name)+'</b><div class="mut" id="gc-sub">'+esc(gcSub(g))+'</div></div></div><button class="gcb" data-act="gcinfo" aria-label="Group info">⋮</button></div><div class="gcm" id="gc-msgs"></div><div class="gci" id="gc-bar"></div><div class="gcinfo" id="gc-info" hidden></div>';
  GC.barSig='';gcBar();
}
function gcBar(){
  var b=document.getElementById('gc-bar'),g=gcGroup(GC.id);if(!b||!g)return;
  var can=!(g.admins_only&&g.role==='member');GC.barSig=(can?'1':'0');
  if(!can){b.innerHTML='<div class="gcro">Only admins can send messages in this group</div>';return;}
  b.innerHTML='<textarea id="gc-in" rows="1" maxlength="500" placeholder="Message" aria-label="Message"></textarea><button class="gcs" data-act="gcsend" aria-label="Send"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button>';
  var ta=document.getElementById('gc-in');ta.value=GC.draft[GC.id]||'';gcGrow(ta);
}
function gcGrow(ta){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,120)+'px';}
function gcFit(){
  var el=gcEl();if(!el)return;var v=window.visualViewport,box=document.getElementById('gc-msgs');
  var near=box?(box.scrollHeight-box.scrollTop-box.clientHeight<90):false;
  if(v&&window.innerWidth<900&&v.height<window.innerHeight-40&&v.height>200){el.style.height=v.height+'px';el.style.top=v.offsetTop+'px';}
  else{el.style.height='';el.style.top='';}
  if(box&&near)box.scrollTop=box.scrollHeight;
}
function gcRender(bottom){
  var box=document.getElementById('gc-msgs');if(!box)return;
  var near=box.scrollHeight-box.scrollTop-box.clientHeight<90,h='',pd='',pu='';
  if(GC.err)h='<div class="gce">'+esc(GC.err)+'</div>';
  else if(!GC.msgs.length)h='<div class="gce">No messages yet.<br>Say hi 👋</div>';
  GC.msgs.forEach(function(m){
    var dy=gcDay(m.at);
    if(dy!==pd){h+='<div class="gcd"><span>'+esc(dy)+'</span></div>';pd=dy;pu='';}
    var first=pu!==m.uid;pu=m.uid;
    h+='<div class="gcw'+(m.mine?' me':'')+(first?' f':'')+'"><div class="gcbub" data-act="gcsel" data-id="'+esc(m.id)+'">'+
      (!m.mine&&first?'<div class="gcn" style="color:'+gcColor(m.by)+'">'+esc(m.by)+' '+gcRole(m.role)+'</div>':'')+
      '<div class="gct">'+gcText(m.text)+'</div><div class="gcts">'+(m.pending?'sending…':esc(gcClock(m.at)))+'</div>'+
      (GC.sel===m.id&&m.can_delete&&!m.pending?'<button class="gcdel" data-act="pmdel" data-id="'+esc(m.id)+'">Delete message</button>':'')+'</div></div>';
  });
  box.innerHTML=h;
  if(bottom||near)box.scrollTop=box.scrollHeight;
}
async function gcFetch(first){
  var id=GC.id;if(!id||!cloud.client||GC.busy)return;
  var m;
  try{m=await rpc('group_chat',{p_group:id,p_limit:80});}
  catch(e){if(GC.id===id&&first){GC.err=(e&&e.message)||'Could not load messages';GC.msgs=[];gcRender(true);}return;}
  if(GC.id!==id||GC.busy)return;
  GC.err='';m=Array.isArray(m)?m:[];
  var sig=m.map(function(x){return x.id;}).join(',');
  if(!first&&sig===GC.sig)return;
  var fromOthers=!!(m.length&&sig!==GC.sig&&!m[m.length-1].mine);
  GC.sig=sig;GC.msgs=m;gcRender(first);
  var g=gcGroup(id);
  if(g){g.unread=0;if(m.length){var z=m[m.length-1];g.last={text:z.text.slice(0,100),at:z.at,mine:z.mine,by:z.by};}}
  if(first||fromOthers){try{rpc('mark_group_read',{p_group:id}).catch(function(){});}catch(e){}}
}
async function gcSend(){
  var ta=document.getElementById('gc-in');if(!ta||GC.busy||!GC.id)return;
  var b=ta.value.trim();if(!b)return;
  var id=GC.id,tmp={id:'tmp'+Date.now(),uid:'me',by:'You',mine:true,text:b,at:new Date().toISOString(),pending:true,can_delete:false};
  GC.busy=true;GC.msgs.push(tmp);ta.value='';GC.draft[id]='';gcGrow(ta);gcRender(true);
  try{await rpc('post_message',{p_group:id,p_body:b});}
  catch(e){GC.msgs=GC.msgs.filter(function(x){return x!==tmp;});gcRender(false);var t2=document.getElementById('gc-in');if(t2){t2.value=b;GC.draft[id]=b;gcGrow(t2);}toast((e&&e.message)?e.message:'Could not send');GC.busy=false;return;}
  GC.busy=false;GC.sig='';await gcFetch(true);
  var t3=document.getElementById('gc-in');if(t3&&GC.id===id)t3.focus();
}
function gcClose(){
  clearInterval(GC.t);GC.t=null;
  var ta=document.getElementById('gc-in');if(ta&&GC.id)GC.draft[GC.id]=ta.value;
  var el=gcEl();if(el)el.remove();
  document.body.classList.remove('gc-open');
  GC.id=null;GC.info=false;GC.msgs=[];GC.sig='';GC.sel='';GC.busy=false;
  try{renderKeep();}catch(e){}
}
function gcToggleInfo(){
  var p=document.getElementById('gc-info');if(!p)return;
  GC.info=!GC.info;p.hidden=!GC.info;
  if(GC.info){p.scrollTop=0;gcInfoLoad();}else{GC.sel='';}
}
async function gcInfoLoad(){
  var id=GC.id;if(!id)return;
  gcInfoRender();
  try{
    var r=await Promise.all([rpc('group_members_list',{p_group:id}),rpc('group_board',{p_group:id}),rpc('group_extra',{p_group:id})]);
    if(GC.id!==id)return;
    GC.members=Array.isArray(r[0])?r[0]:[];GC.board=Array.isArray(r[1])?r[1]:null;cloud.gextra=cloud.gextra||{};cloud.gextra[id]=r[2];
  }catch(e){toast((e&&e.message)?e.message:'Could not load group info');}
  gcInfoRender();
}
function gcMemberRow(m,g){
  var admin=g.role==='owner'||g.role==='admin',cre=g.role==='owner'||g.owner===true,act='';
  if(!m.me&&m.role!=='owner'){
    if(cre&&m.role==='admin'&&!m.creator)act+='<button class="btn sec sm" data-act="gmadm" data-u="'+esc(m.uid)+'" data-v="0">Remove admin</button> ';
    if(cre&&m.role==='member')act+='<button class="btn sec sm" data-act="gmadm" data-u="'+esc(m.uid)+'" data-v="1">Make admin</button> ';
    var canRm=admin&&(m.creator?g.role==='owner':(m.role==='admin'?cre:true));
    if(canRm)act+='<button class="btn danger sm" data-act="gmrm" data-u="'+esc(m.uid)+'" data-n="'+esc(m.name)+'">Remove</button>';
  }
  return '<div class="gmr">'+gcAv(m.name,38)+'<div class="gmn"><b>'+esc(m.name)+'</b>'+(m.me?' <span class="mut">(you)</span>':'')+' '+gcRole(m.role)+(m.creator&&m.role!=='owner'?' <span class="gcr c">Creator</span>':'')+'</div>'+(act?'<div class="gma">'+act+'</div>':'')+'</div>';
}
function gcInfoRender(){
  var p=document.getElementById('gc-info');if(!p||!GC.info)return;
  var g=gcGroup(GC.id);if(!g)return;
  var admin=g.role==='owner'||g.role==='admin',cre=g.role==='owner'||g.owner===true,id=esc(g.id);
  var h='<div class="gch"><button class="gcb" data-act="gcinfo" aria-label="Back">←</button><b style="flex:1">Group info</b></div><div class="gcin">';
  h+='<div class="gsec gci0">'+gcAv(g.name,84)+'<div class="gcin-n">'+esc(g.name)+'</div><div class="mut">Group • '+esc(gcSub(g))+'</div><div style="margin-top:8px">Code <b style="letter-spacing:2px">'+esc(g.code)+'</b> <button class="btn sec sm" data-act="gpcopy" data-code="'+esc(g.code)+'">Copy</button></div></div>';
  if(admin){
    h+='<div class="gsec"><b>Admin tools</b>';
    h+='<div class="row" style="margin-top:8px"><input type="text" id="gc-rn" maxlength="40" value="'+esc(g.name)+'" style="flex:1;min-width:140px"><button class="btn sec sm" data-act="grename">Rename</button></div>';
    h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" data-chg="gcmode"'+(g.admins_only?' checked':'')+'> Only admins can send messages</label><div class="mut" style="margin-left:24px">Good for announcements and updates.</div></div>';
  }
  h+='<div class="gsec"><b>Invite</b><div class="row" style="margin-top:8px"><input type="text" id="gi-'+id+'" maxlength="200" placeholder="Email or ICAI number" style="flex:1;min-width:150px"><button class="btn sm" data-act="ginvite" data-id="'+id+'">Invite</button></div></div>';
  h+='<div class="gsec"><b>'+esc(g.members)+' member'+(g.members===1?'':'s')+'</b>';
  if(!GC.members)h+='<div class="mut" style="margin-top:6px">Loading…</div>';
  else GC.members.forEach(function(m){h+=gcMemberRow(m,g);});
  h+='</div>';
  var b=GC.board;
  if(b){h+='<div class="gsec"><b>This week</b><div class="scroll"><table><tr><th>Name</th><th>7 days</th><th>Streak</th><th>Today</th></tr>';
    b.forEach(function(r){h+='<tr><td>'+esc(r.name)+(r.me?' (you)':'')+'</td><td>'+(r.last7==null?'-':esc(r.last7)+' h')+'</td><td>'+(r.streak==null?'-':esc(r.streak))+'</td><td>'+(boardToday(r)?'✓':'-')+'</td></tr>';});
    h+='</table></div>'+(g.members>100?'<div class="mut">Showing the top 100 of '+esc(g.members)+' members.</div>':'')+'</div>';}
  h+='<div class="gsec">'+groupExtraHtml(g)+'</div>';
  h+='<div class="gsec">';
  if(g.role!=='owner')h+='<button class="btn danger" data-act="gpleave" data-id="'+id+'">Leave group</button> ';
  if(cre)h+='<button class="btn danger" data-act="gdelgrp">Delete group</button>';
  if(g.role==='owner')h+='<div class="mut" style="margin-top:6px">You are the Studify CA owner. You stay in every group and are admin everywhere.</div>';
  h+='</div></div>';
  var top=p.scrollTop;p.innerHTML=h;p.scrollTop=top;
}
function gcAfterLoad(){
  if(!GC.id)return;
  var g=gcGroup(GC.id);
  if(!g){toast('You are no longer in this group');gcClose();return;}
  g.unread=0;
  var s=document.getElementById('gc-sub'),t=document.getElementById('gc-title');
  if(s)s.textContent=gcSub(g);if(t)t.textContent=g.name;
  var can=!(g.admins_only&&g.role==='member')?'1':'0';
  if(can!==GC.barSig)gcBar();
  if(GC.info)gcInfoLoad();
}
function gcDot(){
  var b=document.querySelector('nav button[data-t="partner"]');if(!b)return;
  var d=b.querySelector('.ndot');
  if(gcUnread()>0){if(!d){d=document.createElement('i');d.className='ndot';b.appendChild(d);}}else if(d)d.remove();
}
async function gcPoll(){
  if(!cloud.client||!cloud.user||document.hidden||GC.id)return;
  try{
    var c=await rpc('my_chats',{});if(!Array.isArray(c))return;
    var before=gcUnread();
    (cloud.groups||[]).forEach(function(g){c.forEach(function(x){if(x.id===g.id){g.unread=x.unread;g.last=x.last;g.members=x.members;}});});
    gcDot();
    if(ui.tab==='partner'&&(ui.ptab||'ptn')==='grp'&&gcUnread()!==before){var ae=document.activeElement,tg=ae&&ae.tagName;if(!/INPUT|TEXTAREA|SELECT/.test(tg||''))renderKeep();}
  }catch(e){}
}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.id==='gc-in'){GC.draft[GC.id]=t.value;gcGrow(t);}});
document.addEventListener('keydown',function(e){
  var t=e.target;
  if(e.key==='Escape'&&GC.id){if(GC.info)gcToggleInfo();else if(history.state&&history.state.gc)history.back();else gcClose();return;}
  if(t&&t.id==='gc-in'&&e.key==='Enter'&&!e.shiftKey&&window.matchMedia&&window.matchMedia('(pointer:fine)').matches){e.preventDefault();gcSend();}
});
window.addEventListener('popstate',function(){if(GC.id)gcClose();});
if(window.visualViewport){window.visualViewport.addEventListener('resize',gcFit);window.visualViewport.addEventListener('scroll',gcFit);}

function hhmm(t){var d=new Date(t);if(isNaN(d))return '';var m=d.getMinutes();return d.getHours()+':'+(m<10?'0':'')+m;}
function safeUrl(u){u=String(u||'');return /^https:\/\/[^\s"'<>]+$/.test(u)?u:'';}
function groupExtraHtml(g){
  var x=(cloud.gextra||{})[g.id],id=esc(g.id),h='';
  var sub='border-top:1px dashed var(--bd);margin-top:10px;padding-top:8px';
  if(!x)return '<div class="mut" style="margin-top:8px">Loading group extras\u2026</div>';
  // studying now
  h+='<div style="'+sub+'"><b>Studying now</b> <button class="btn sec sm" data-act="gprefresh">Refresh</button>';
  var mine=null;(x.sessions||[]).forEach(function(q){if(q.me)mine=q;});
  if(!(x.sessions||[]).length)h+='<div class="mut">Nobody is in a session right now. Start one and your group can join you.</div>';
  (x.sessions||[]).forEach(function(q){h+='<div>\u25CF <b>'+esc(q.name)+(q.me?' (you)':'')+'</b>: '+esc(q.topic)+' <span class="mut">until '+esc(hhmm(q.ends))+'</span></div>';});
  if(mine)h+='<div style="margin-top:6px"><button class="btn danger sm" data-act="ssend" data-id="'+id+'">End my session</button></div>';
  else h+='<div class="row" style="margin-top:6px"><input type="text" id="ss-t-'+id+'" maxlength="60" placeholder="What are you studying? e.g. Audit ch 3" style="flex:1;min-width:150px"><select id="ss-m-'+id+'"><option value="30">30 min</option><option value="60" selected>1 hour</option><option value="90">90 min</option><option value="120">2 hours</option></select><button class="btn sm" data-act="ssstart" data-id="'+id+'">Start</button></div>';
  h+='</div>';
  // challenge
  var c=x.challenge;
  h+='<div style="'+sub+'"><b>Group challenge</b>';
  if(c){
    h+='<div>'+esc(c.title)+' \u2022 target '+esc(c.target)+' h each \u2022 '+esc(c.start)+' to '+esc(c.end)+(c.running?'':' <span class="mut">(finished)</span>')+'</div>';
    h+='<div class="scroll"><table><tr><th>Name</th><th>Hours</th><th>Progress</th></tr>';
    (c.board||[]).forEach(function(r){var pc=Math.min(100,Math.round(Number(r.hours||0)/Number(c.target||1)*100));h+='<tr><td>'+esc(r.name)+(r.me?' (you)':'')+'</td><td>'+esc(r.hours)+' h</td><td>'+pc+'%'+(pc>=100?' \u2713':'')+'</td></tr>';});
    h+='</table></div><div class="mut">Hours come from the sessions each person logs in the app (updated when they open it).</div>';
    if(c.can_delete)h+='<button class="btn danger sm" data-act="chdel" data-id="'+esc(c.id)+'" style="margin-top:6px">Remove challenge</button>';
  }
  if(!c||!c.running){
    h+='<div class="row" style="margin-top:6px"><input type="text" id="ch-t-'+id+'" maxlength="60" placeholder="Challenge name e.g. 20 hours this week" style="flex:1;min-width:150px"><input type="number" id="ch-h-'+id+'" min="1" max="500" placeholder="Hours each" style="width:110px"><select id="ch-d-'+id+'"><option value="3">3 days</option><option value="7" selected>7 days</option><option value="14">14 days</option><option value="30">30 days</option></select><button class="btn sm" data-act="chcreate" data-id="'+id+'">Start</button></div>';
  }
  h+='</div>';
  // resources
  h+='<div style="'+sub+'"><b>Shared resources</b><div class="mut">Share useful links (https only). Anyone in this group can open them.</div>';
  if(!(x.resources||[]).length)h+='<div class="mut">No links yet.</div>';
  (x.resources||[]).forEach(function(r){
    var u=safeUrl(r.url);
    h+='<div style="margin-top:6px">'+(u?'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>':esc(r.title))+' <span class="mut">by '+esc(r.mine?'you':r.by)+'</span>'+(r.note?'<div class="mut">'+esc(r.note)+'</div>':'')+(r.can_delete?' <button class="btn danger sm" data-act="rsdel" data-id="'+esc(r.id)+'">Remove</button>':'')+'</div>';
  });
  h+='<div class="row" style="margin-top:8px"><input type="text" id="rs-t-'+id+'" maxlength="80" placeholder="Title" style="flex:1;min-width:120px"><input type="text" id="rs-u-'+id+'" maxlength="500" placeholder="https://link" style="flex:2;min-width:160px"></div>';
  h+='<div class="row" style="margin-top:6px"><input type="text" id="rs-n-'+id+'" maxlength="200" placeholder="Note (optional)" style="flex:1;min-width:160px"><button class="btn sm" data-act="rsadd" data-id="'+id+'">Add link</button></div></div>';
  return h;
}
async function reportChallenge(c){
  if(!c||!c.id)return;
  var P=shareProfile();if(!P||!P.sessions)return;
  var days={},n=0;
  P.sessions.forEach(function(q){if(q.date>=c.start&&q.date<=c.end){days[q.date]=(days[q.date]||0)+(Number(q.min)||0);}});
  Object.keys(days).forEach(function(k){if(days[k]>1440)days[k]=1440;n++;});
  if(!n)return;
  try{await rpc('report_challenge',{p_id:c.id,p_days:days});}catch(e){}
}
async function loadGroups(){
  if(!cloud.client||!cloud.user)return;
  try{
    try{var cg=await rpc('my_chats',{});if(!Array.isArray(cg))throw new Error('x');cloud.groups=cg;}catch(e0){var cg2=await rpc('my_groups',{});cloud.groups=Array.isArray(cg2)?cg2:[];}cloud.gboards=cloud.gboards||{};
    try{var gi=await rpc('my_group_invites',{});cloud.ginv=Array.isArray(gi)?gi:[];}catch(e){cloud.ginv=[];}
    var live={};
    for(var i=0;i<cloud.groups.length;i++){var g=cloud.groups[i];live[g.id]=1;try{cloud.gboards[g.id]=await rpc('group_board',{p_group:g.id});}catch(e){}
      try{cloud.gextra=cloud.gextra||{};var ex=await rpc('group_extra',{p_group:g.id});cloud.gextra[g.id]=ex;await reportChallenge(ex&&ex.challenge);if(ex&&ex.challenge&&ex.challenge.running){try{cloud.gextra[g.id]=await rpc('group_extra',{p_group:g.id});}catch(e2){}}}catch(e){}}
    Object.keys(cloud.gboards).forEach(function(id){if(!live[id]){delete cloud.gboards[id];if(cloud.gextra)delete cloud.gextra[id];}});
    try{gcAfterLoad();gcDot();}catch(e1){}
  }catch(e){cloud.groups=cloud.groups||[];}
}
async function loadNudges(){
  if(!cloud.client||!cloud.user)return;
  try{cloud.nudges=await rpc('my_nudges',{})||[];}catch(e){cloud.nudges=[];}
  try{cloud.allowNudges=await rpc('get_allow_nudges',{});}catch(e){}
  try{cloud.alertPartner=await rpc('get_alert_partner',{});}catch(e){}
  try{await blSync();}catch(e){}
}

/* ---------- v8: top 3, weekly report, past-paper weightage, paper practice, exam checklist, offline, backup, tomorrow goal, help ---------- */
var FSK='ca_studyos_fs',ERRK='ca_studyos_err';
function fsGet(){try{return localStorage.getItem(FSK)==='L'?'L':'N';}catch(e){return 'N';}}
function applyFs(){try{document.documentElement.style.setProperty('--fs',fsGet()==='L'?'17px':'15px');}catch(e){}}
function logErr(m){try{var a=JSON.parse(localStorage.getItem(ERRK)||'[]');a.push(String(m).slice(0,160));localStorage.setItem(ERRK,JSON.stringify(a.slice(-5)));}catch(e){}}
function mmss(sec){sec=Math.max(0,Math.floor(sec));return p2(Math.floor(sec/60))+':'+p2(sec%60);}

/* past paper weightage */
function pywOf(P,k){return (P.pyw&&P.pyw[k])||{};}
function pwAll(P,k){
  var o={},w=pywOf(P,k),g=(GPW[k]&&GPW[k].m)||{};
  var chs0=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}),cnt={};
  chs0.forEach(function(x){var i=x.name.indexOf(' \u203a ');if(i>0){var gp=x.name.slice(0,i);cnt[gp]=(cnt[gp]||0)+1;}});
  chs0.forEach(function(x){var gv=Number(g[x.name])||0;if(!gv){var i=x.name.indexOf(' \u203a ');if(i>0){var gp=x.name.slice(0,i);if(g[gp])gv=g[gp]/(cnt[gp]||1);}}var v=(Number(w[x.id])||0)+gv;if(v>0)o[x.id]=Math.round(v*10)/10;});
  return o;
}
function hyIds(P,k){
  var w=pwAll(P,k),ids=Object.keys(w).filter(function(i){return Number(w[i])>0;}).sort(function(a,b){return w[b]-w[a];});
  var n=Math.max(1,Math.ceil(ids.length*0.3)),o={};ids.slice(0,n).forEach(function(i){o[i]=true;});return o;
}
function pywCard(P){
  var keys=allKeys(P);if(!keys.length)return '';
  var k=(ui.pyk&&keys.indexOf(ui.pyk)>=0)?ui.pyk:keys[0];
  var chs=P.papers[k].ch.filter(function(x){return !x.removed;}),w=pywOf(P,k),pa=pwAll(P,k),tot=0,hy=hyIds(P,k),n=(GPW[k]&&GPW[k].n)||0;
  chs.forEach(function(x){tot+=Number(pa[x.id])||0;});
  var h='<h2>Important chapters (from past papers)</h2><div class="card"><div class="mut">'+(n?'Stars come from '+n+' past paper(s) (PYQ, MTP, RTP) checked for you. Chapters with the most marks get a star and come first in your tick list.':'No checked papers for this subject yet. They are added by the admin. You can also add marks yourself below.')+'</div>';
  h+='<div class="row" style="margin-top:8px"><select data-chg="pyk">'+keys.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('')+'</select></div>';
  h+='<div class="scroll" style="margin-top:8px"><table><tr><th>Chapter</th><th>Share</th><th>Your extra marks</th></tr>';
  chs.forEach(function(x){var v=Number(w[x.id])||0,t=Number(pa[x.id])||0;h+='<tr><td>'+(hy[x.id]?'\u2605 ':'')+esc(lblOf(x))+'</td><td>'+(tot?Math.round(t/tot*100)+'%':'-')+'</td><td><input type="number" min="0" step="1" value="'+(v||'')+'" data-chg="pyw" data-k="'+k+'" data-c="'+x.id+'"></td></tr>';});
  h+='</table></div>';
  var top=chs.filter(function(x){return hy[x.id];}).map(function(x){return esc(lblOf(x));});
  if(top.length)h+='<div style="margin-top:8px"><b>Most important:</b> '+top.join(', ')+'</div>';
  return h+'</div>';
}

/* just these 3 */
function focus3(c,T){
  var P=c.P,X=c.X,I=c.I;
  if(I.phase==='over'||!X.study.length||T.rest)return [];
  var bl=T.blocks.filter(function(b){return b.type!=='Revision';}).slice().sort(function(a,b){return b.min-a.min;});
  function blkItem(b){
    var it={kind:'blk',k:b.k,t:pfull(b.k),r:fmtMin(b.min),s:b.type};
    if(b.type==='Study'){
      var pw=pwAll(P,b.k),cs=P.papers[b.k].ch.filter(function(x){return x.status!=='done'&&!x.removed;});
      cs.sort(function(a,b2){return (Number(pw[b2.id])||0)-(Number(pw[a.id])||0);});
      if(cs.length){it.c=cs[0].id;it.s='Next: '+lblOf(cs[0]);}
    }
    return it;
  }
  var o=[];
  if(bl.length)o.push(blkItem(bl[0]));
  var mr=misDue(P).length;
  if(mr)o.push({kind:'mis',t:'Retest old mistakes',r:String(mr),s:'Log tab, Mistake notebook'});
  var rvn=(T.rv||[]).length;
  if(rvn)o.push({kind:'rev',t:'Revise due chapters',r:String(rvn),s:'Revisions due, below'});
  for(var i=1;i<bl.length;i++)o.push(blkItem(bl[i]));
  return o.slice(0,3);
}
function focusCard(c,T){
  var it=focus3(c,T);if(!it.length)return '';
  var h='<div class="card" style="border-color:var(--ac)"><div class="row sp"><h3>Just these 3 today</h3><button class="btn sec sm" data-act="compact">'+(S.compact?'Show the full day':'Hide the rest')+'</button></div>';
  it.forEach(function(x,i){
    var b='';
    if(x.kind==='blk'&&!tmGet())b='<button class="btn sm" data-act="focusstart" data-k="'+x.k+'" data-c="'+esc(x.c||'')+'">Start timer</button>';
    else if(x.kind==='mis')b='<button class="btn sec sm" data-act="tab" data-t="log">Open</button>';
    h+='<div class="blk"><div><span class="chip">'+(i+1)+'</span> <b>'+esc(x.t)+'</b><div class="mut">'+esc(x.s)+'</div></div><div class="r"><b>'+esc(x.r)+'</b>'+b+'</div></div>';
  });
  return h+'<div class="mut" style="margin-top:6px">Finish these and today is a good day.</div></div>';
}

/* weekly report extras */
function mockAvg(P,a,b){var l=P.mocks.filter(function(m){return m.date>=a&&m.date<=b;});return l.length?Math.round(l.reduce(function(t,m){return t+mockPct(m);},0)/l.length):null;}
function weekFix(P,w){
  if(!P.sessions.length)return 'Log your first study session today.';
  var basis=(today().getDay()===1||today().getDay()===2)?w.lh:w.th;
  if(w.goal&&basis<w.goal*0.8)return 'Add 30 minutes on each study day next week, or lower the weekly goal to a number you can keep.';
  if(!w.mocks)return 'Write one timed paper next week and analyse it.';
  var X=activeInfo(P,analyse(P)),wk=weakChapters(P,X.study,1);
  if(wk.length)return 'Fix this chapter first: '+lblOf(wk[0].ch);
  return 'Keep the same pace.';
}
function weekPlus(P){
  var w=weekReport(P),ws=weekStart(today()),pw=addDays(ws,-7);
  var a1=mockAvg(P,iso(ws),iso(addDays(ws,6))),a0=mockAvg(P,iso(pw),iso(addDays(pw,6)));
  var h='';
  if(a1!==null||a0!==null)h+='<div class="row sp mut"><span>Average mock score</span><span>'+(a1===null?'-':a1+'%')+(a0!==null?' (last week '+a0+'%)':'')+'</span></div>';
  h+='<div class="row sp mut"><span>Mistakes waiting for retest</span><span>'+misDue(P).length+'</span></div>';
  h+='<div style="margin-top:8px"><b>Next week: one thing to fix</b></div><div>'+esc(weekFix(P,w))+'</div>';
  return h;
}
function wkBanner(P){
  var t=today();if(t.getDay()!==0)return '';
  if(!P.sessions.length||P.wkSeen===iso(weekStart(t)))return '';
  return '<div class="card" style="border-color:var(--ac)"><h3>Your weekly report is ready</h3><div class="mut">See how the week went and the one thing to fix next week.</div><div style="margin-top:8px"><button class="btn" data-act="wkopen">Open report</button></div></div>';
}

/* paper writing practice */
function simBudgets(s){var tot=s.qs.reduce(function(a,q){return a+q.m;},0)||1;return s.qs.map(function(q){return Math.round(s.dur*60*q.m/tot);});}
function simParse(txt){return String(txt||'').split(/[ ,]+/).map(Number).filter(function(x){return x>0&&x<=100;}).slice(0,15);}
function simBanner(P){
  if(!P.sim)return '';
  return '<div class="card" style="border-color:var(--warn)"><h3>Paper practice is running</h3><div class="mut">Your timed paper is still on.</div><div style="margin-top:8px"><button class="btn" data-act="tab" data-t="log">Open paper practice</button></div></div>';
}
function simCard(P){
  var s=P.sim,h='<h2>Paper writing practice</h2><div class="card">';
  if(s&&ui.simFin){
    var tm=s.qs.reduce(function(a,q){return a+q.m;},0);
    return h+'<b>Paper finished</b><div class="mut">Enter the marks you would give yourself, or leave it empty.</div><div class="row" style="margin-top:8px"><input type="number" id="sim-score" min="0" step="0.5" placeholder="Score"> / <input type="number" id="sim-max" min="1" value="'+tm+'"></div><div class="row" style="margin-top:10px"><button class="btn" data-act="simsave">Save paper</button></div></div>';
  }
  if(s){
    h+='<div class="row sp"><div><b>'+esc(pfull(s.k))+'</b><div class="mut">Question '+(s.qi+1)+' of '+s.qs.length+' ('+s.qs[s.qi].m+' marks)</div></div><div id="sim-el" style="font-size:22px;font-variant-numeric:tabular-nums">00:00</div></div>';
    h+='<div class="row sp mut" style="margin-top:6px"><span>Paper time left</span><b id="sim-tot">--</b></div>';
    h+='<div class="row" style="margin-top:10px"><button class="btn" data-act="simnext">'+(s.qi<s.qs.length-1?'Next question':'Last question done')+'</button><button class="btn sec" data-act="simend">Finish paper</button><button class="btn danger sm" data-act="simcancel">Discard</button></div>';
    return h+'<div class="mut" style="margin-top:6px">Each question gets time in proportion to its marks. The clock turns red when you cross it.</div></div>';
  }
  var keys=allKeys(P);
  h+='<div class="mut">Write a full paper against the clock. The app gives every question its share of the time and tells you where you ran over.</div>';
  h+='<label>Paper</label><select id="sim-k">'+keys.map(function(k){return '<option value="'+k+'">'+esc(pfull(k))+'</option>';}).join('')+'</select>';
  h+='<label>Total minutes</label><input type="number" id="sim-dur" min="20" max="300" value="180"><label>Marks of each question, separated by commas</label><input type="text" id="sim-qs" value="20,16,16,16,16,16">';
  h+='<div style="margin-top:10px"><button class="btn" data-act="simstart">Start timed paper</button></div>';
  var hs=(P.sims||[]).slice(-3).reverse();
  hs.forEach(function(x){
    var ov=[];x.qs.forEach(function(q,i){if(q.u>q.b+60)ov.push('Q'+(i+1));});
    h+='<div class="blk"><div>'+esc(pfull(x.k))+'<div class="mut">'+fmt(parse(x.date))+'</div></div><div class="r">'+(ov.length?'<span class="chip warn">Over time: '+ov.join(', ')+'</span>':'<span class="chip ok">On time</span>')+'</div></div>';
  });
  return h+'</div>';
}
function simTick(){
  var P=cur();if(!P||!P.sim||ui.simFin)return;
  var s=P.sim,now=Date.now(),q=(now-s.qt)/1000,b=simBudgets(s)[s.qi],e=document.getElementById('sim-el');
  if(e){e.textContent=mmss(q)+' / '+mmss(b);e.style.color=q>b?'var(--bad)':(q>b*0.8?'var(--warn)':'');}
  var t=document.getElementById('sim-tot');if(t){var left=s.dur*60-(now-s.t0)/1000;t.textContent=(left<0?'-':'')+mmss(Math.abs(left));}
  if(q>b&&!s.w[s.qi]){s.w[s.qi]=1;save();toast('Time for this question is over. Move on.');try{if(navigator.vibrate)navigator.vibrate(200);}catch(e2){}}
}

/* exam checklist */
var CHK=[['form','Exam form filled and fee paid'],['adm','Admit card downloaded and printed'],['id','ID proof ready'],['cen','Exam centre address and route checked'],['pen','Pens, pencil and ruler packed'],['bag','Water and a light snack packed'],['slp','Plan to sleep well the night before']];
function chkCard(P){
  var c=P.chk||{},n=0;CHK.forEach(function(x){if(c[x[0]])n++;});
  var h='<div style="margin-top:10px"><b>Exam checklist</b> <span class="mut">'+n+' / '+CHK.length+'</span>';
  CHK.forEach(function(x){h+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin:4px 0"><input type="checkbox" data-chg="chk" data-i="'+x[0]+'"'+(c[x[0]]?' checked':'')+'> '+x[1]+'</label>';});
  return h+'</div>';
}

/* offline */
function offBanner(){return navigator.onLine===false?'<div class="warnbox">You are offline. Everything is saved on this device and will sync when the internet is back.</div>':'';}
function loadLib(){
  if(window.supabase&&window.supabase.createClient){if(cloud.state==='nolib')initCloud();return;}
  var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  sc.onload=function(){initCloud();renderKeep();};document.head.appendChild(sc);
}

/* backup */
function bakBanner(){
  if(!S.profiles.length)return '';
  var n=0;S.profiles.forEach(function(p){n+=(p.sessions||[]).length;});if(n<3)return '';
  var t=iso(today());if(S.bakSnooze&&S.bakSnooze>t)return '';
  var last=S.lastBackup,dd=last?diff(parse(last),today()):999;if(dd<7)return '';
  return '<div class="card" style="border-color:var(--warn)"><h3>Back up your data</h3><div class="mut">'+(last?'Last backup was '+dd+' days ago.':'You have never made a backup.')+'</div><div class="mut">Your data lives only in this browser. One tap saves it to a file you can keep on WhatsApp or Drive.</div><div class="row" style="margin-top:8px"><button class="btn" data-act="exportshare">Back up now</button><button class="btn sec sm" data-act="baksnooze">Later</button></div></div>';
}

/* tomorrow goal with partner */
function tmrIso(){return iso(addDays(today(),1));}
function kalGoals(){return (cloud.goals||[]).filter(function(g){return g.kind==='hours'&&g.start_date===g.end_date&&/^Daily goal:/.test(g.title||'');});}
function kalBanner(P){
  if(!cloud.user||!(cloud.links||[]).some(function(l){return l.status==='accepted';}))return '';
  var me=cloud.user.id,t=iso(today()),tm=tmrIso(),gs=kalGoals(),h='';
  gs.filter(function(g){return g.start_date===t;}).forEach(function(g){
    var mine=0,oth=0;
    (cloud.progress||[]).filter(function(x){return x.goal_id===g.id;}).forEach(function(x){if(x.user_id===me)mine=Number(x.value)||0;else oth=Number(x.value)||0;});
    var mv=myGoalValue(P,g);if(mv!==null)mine=mv;
    h+='<div class="card" style="border-color:var(--ac)"><h3>Shared goal for today</h3><div class="row sp"><b>'+esc(g.title)+'</b><span class="mut">'+r1(g.target)+' h each</span></div><div class="row sp mut" style="margin-top:6px"><span>You</span><span>'+r1(mine)+' h</span></div>'+bar(g.target?mine/g.target*100:0)+'<div class="row sp mut" style="margin-top:6px"><span>Partner</span><span>'+r1(oth)+' h</span></div>'+bar(g.target?oth/g.target*100:0)+'</div>';
  });
  if(new Date().getHours()>=20&&!gs.some(function(g){return g.start_date===tm;}))h+='<div class="card"><h3>Set the goal for tomorrow</h3><div class="mut">Pick one hours goal together tonight. In the morning you both see how it is going.</div><div style="margin-top:8px"><button class="btn sec" data-act="tab" data-t="partner">Open Partner tab</button></div></div>';
  return h;
}
function kalRow(l){
  var has=kalGoals().some(function(g){return g.link_id===l.id&&g.start_date===tmrIso();});
  if(has)return '<div class="mut" style="margin-top:10px">The goal for tomorrow is set. You will both see it on the Today tab.</div>';
  return '<div class="row" style="margin-top:12px"><span>Goal for tomorrow (hours each)</span><input type="number" min="1" max="16" step="0.5" id="kg-'+esc(l.id)+'" value="6"><button class="btn sec sm" data-act="kalset" data-l="'+esc(l.id)+'">Set goal</button></div>';
}

/* help, privacy, feedback, install, text size */
function helpCard(){
  var q=[
    ['How is my daily plan made?','The app looks at your exam date, the hours you can give, your past marks, mock scores and how much of each paper is left. Weak papers get more time. Change the hours any time in Settings.'],
    ['Why can I not tick a chapter?','A chapter is ticked only after you study it with the timer for enough minutes. This keeps your progress honest. You can switch this off in Settings.'],
    ['What does the timer do?','It counts only the time you really study. If you leave the app for more than 10 seconds it pauses and says Focus broken.'],
    ['What can my partner see?','Only what you switch on in the Partner tab. All switches start OFF. Notes, mistakes and anything private are never shared.'],
    ['Where is my data kept?','On this phone or browser. If you sign in to the cloud account, a copy is also saved there so you can use another device. Back up regularly.'],
    ['How do I get reminders?','Settings, then Notifications, then turn them on. On iPhone, first add the app to your Home Screen.']
  ];
  var h='<div class="card"><h3>Help</h3>';
  q.forEach(function(x){h+='<details style="margin:6px 0"><summary style="cursor:pointer;font-weight:600">'+x[0]+'</summary><div class="mut" style="margin-top:4px">'+x[1]+'</div></details>';});
  return h+'</div>';
}
var SUPPORT_EMAIL='studifyca.support@gmail.com',OFFICIAL_EMAIL='studifyca.official@gmail.com',SUPPORT_WA='919509707043',PAY_UPI='9509707043@fam';
function studifyQR(text){
  var ECC=[10,16,26,18,24,16,18,22,22,26],BLK=[1,1,1,2,2,4,4,4,5,5];
  var bytes=[];var u=unescape(encodeURIComponent(text));for(var i=0;i<u.length;i++)bytes.push(u.charCodeAt(i));
  function raw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
  var ver=0;for(var v=1;v<=10;v++){var cap=Math.floor(raw(v)/8)-ECC[v-1]*BLK[v-1],need=Math.ceil((4+(v<10?8:16)+8*bytes.length)/8);if(need<=cap){ver=v;break;}}
  if(!ver)return '';
  var size=ver*4+17,dcw=Math.floor(raw(ver)/8)-ECC[ver-1]*BLK[ver-1];
  var bits=[];function put(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1);}
  put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(function(b){put(b,8);});
  var capb=dcw*8;put(0,Math.min(4,capb-bits.length));while(bits.length%8)bits.push(0);
  var data=[];for(var i=0;i<bits.length;i+=8){var x=0;for(var j=0;j<8;j++)x=x<<1|bits[i+j];data.push(x);}
  for(var pad=0xEC;data.length<dcw;pad^=0xEC^0x11)data.push(pad);
  function mul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z;}
  var el=ECC[ver-1],nb=BLK[ver-1],div=[];for(var i=0;i<el-1;i++)div.push(0);div.push(1);
  var root=1;for(var i=0;i<el;i++){for(var j=0;j<div.length;j++){div[j]=mul(div[j],root);if(j+1<div.length)div[j]^=div[j+1];}root=mul(root,2);}
  function rem(d){var r=[];for(var i=0;i<el;i++)r.push(0);d.forEach(function(b){var f=b^r.shift();r.push(0);div.forEach(function(c,i){r[i]^=mul(c,f);});});return r;}
  var rc=Math.floor(raw(ver)/8),ns=nb-rc%nb,sl=Math.floor(rc/nb),blocks=[],k=0;
  for(var i=0;i<nb;i++){var d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;var e=rem(d);if(i<ns)d.push(0);blocks.push(d.concat(e));}
  var all=[];for(var i=0;i<blocks[0].length;i++)for(var j=0;j<nb;j++)if(i!=sl-el||j>=ns)all.push(blocks[j][i]);
  var m=[],fn=[];for(var y=0;y<size;y++){m.push(new Array(size).fill(0));fn.push(new Array(size).fill(0));}
  function setf(x,y,c){if(x>=0&&y>=0&&x<size&&y<size){m[y][x]=c?1:0;fn[y][x]=1;}}
  for(var i=0;i<size;i++){setf(6,i,i%2==0);setf(i,6,i%2==0);}
  [[3,3],[size-4,3],[3,size-4]].forEach(function(p){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy));setf(p[0]+dx,p[1]+dy,d!=2&&d!=4);}});
  var ap=[];if(ver>1){var na=Math.floor(ver/7)+2,st=Math.ceil((ver*4+4)/(na*2-2))*2;ap=[6];for(var pos=size-7;ap.length<na;pos-=st)ap.splice(1,0,pos);}
  for(var a=0;a<ap.length;a++)for(var b=0;b<ap.length;b++){if((a==0&&b==0)||(a==0&&b==ap.length-1)||(a==ap.length-1&&b==0))continue;for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)setf(ap[a]+dx,ap[b]+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1);}
  function fmt(mask){var d=(0<<3)|mask,r=d;for(var i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);var bb=((d<<10)|r)^0x5412;function g(i){return ((bb>>>i)&1)!=0;}
    for(var i=0;i<=5;i++)setf(8,i,g(i));setf(8,7,g(6));setf(8,8,g(7));setf(7,8,g(8));for(var i=9;i<15;i++)setf(14-i,8,g(i));
    for(var i=0;i<8;i++)setf(size-1-i,8,g(i));for(var i=8;i<15;i++)setf(8,size-15+i,g(i));setf(8,size-8,true);}
  fmt(0);
  if(ver>=7){var r2=ver;for(var i=0;i<12;i++)r2=(r2<<1)^((r2>>>11)*0x1F25);var vb=ver<<12|r2;for(var i=0;i<18;i++){var c=((vb>>>i)&1)!=0,a2=size-11+i%3,b2=Math.floor(i/3);setf(a2,b2,c);setf(b2,a2,c);}}
  var idx=0;for(var right=size-1;right>=1;right-=2){if(right==6)right=5;for(var vert=0;vert<size;vert++)for(var j=0;j<2;j++){var x=right-j,up=((right+1)&2)==0,y=up?size-1-vert:vert;if(!fn[y][x]&&idx<all.length*8){m[y][x]=(all[idx>>>3]>>>(7-(idx&7)))&1;idx++;}}}
  for(var y=0;y<size;y++)for(var x=0;x<size;x++)if(!fn[y][x]&&((x+y)%2==0))m[y][x]^=1;
  return {size:size,m:m};
}
function studifyQRSvg(text,px){
  var q=studifyQR(text);if(!q)return '';var s=q.size+8,d='';
  for(var y=0;y<q.size;y++)for(var x=0;x<q.size;x++)if(q.m[y][x])d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+s+' '+s+'" width="'+(px||200)+'" height="'+(px||200)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#000" d="'+d+'"/></svg>';
}

function aboutCard(){
  return '<div class="card"><h3>About</h3><div style="text-align:center"><img src="icon-192.png" alt="Studify CA" width="110" height="110" style="border-radius:20px"></div><div class="tagline" style="margin-top:6px">Your playlist got the vibe. Studify gets the grades.</div><div class="tagline2">Study with vibe.</div><div class="mut">Studify CA is a smart study planner for CA Foundation, Intermediate and Final. It is not an ICAI product. Chapter lists and exam dates can be wrong, so always confirm on icai.org.</div><div class="mut" style="margin-top:6px">We do not sell or show your data to anyone. Your study data stays on your device unless you sign in. If you share with a partner or a group, only the items you switch on are visible.</div></div>';
}
function privacyCard(){
  var h='<div class="card"><h3>Privacy and your data</h3>';
  h+='<div class="mut">What we keep: your study plan and progress stay on your device. If you sign in, a copy is saved in your cloud account so it syncs between your devices.</div>';
  h+='<div class="mut" style="margin-top:6px">Your ICAI registration number, name and email are seen only by the admins, to verify you. Partners and group members see only what you switch on. We do not sell your data and show no ads.</div>';
  h+='<div class="mut" style="margin-top:6px">We never ask for your ICAI password. This app is not an ICAI product, and is provided as it is. Dates, chapter lists and papers can be wrong, so confirm on icai.org.</div>';
  h+='<div class="mut" style="margin-top:6px">Official & Data Support: '+OFFICIAL_EMAIL+' • '+SUPPORT_EMAIL+' • WhatsApp +91 95097 07043</div>';
  if(cloud.user){
    h+='<div style="border-top:1px solid var(--bd);margin-top:12px;padding-top:10px"><b>Delete my account and cloud data</b><div class="mut">This removes your account, your ICAI number, your partner links, your groups and everything saved in the cloud. It cannot be undone. Your data on this device stays until you delete it below.</div>';
    h+='<label>Type DELETE to confirm</label><input type="text" id="del-confirm" autocomplete="off" placeholder="DELETE">'+(ui.delMsg?'<div class="warnbox" style="margin-top:8px">'+esc(ui.delMsg)+'</div>':'')+'<div style="margin-top:8px"><button class="btn danger" data-act="delacct">Delete my account</button></div></div>';
  }
  h+='<div style="border-top:1px solid var(--bd);margin-top:12px;padding-top:10px"><b>Delete data on this device</b><div class="mut">Removes all profiles and progress saved in this browser. Export a backup first if you want to keep it.</div><div style="margin-top:8px"><button class="btn danger sm" data-act="dellocal">Delete data on this device</button></div></div>';
  return h+'</div>';
}
function feedbackCard(){
  var h='<div class="card"><h3>Feedback and problems</h3><div class="mut">Found a bug or have an idea? Tell us. We read every message.</div>';
  if(cloud.user){
    var k=ui.fbKind||'bug';
    h+='<label>What is it about?</label><select id="fb-kind">'+[['bug','Something is not working'],['idea','An idea or a feature I want'],['other','Something else']].map(function(x){return '<option value="'+x[0]+'"'+(x[0]===k?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select>';
    h+='<label>Your message</label><textarea id="fb-msg" maxlength="1000" placeholder="Write here (max 1000 characters)">'+esc(ui.fbMsg||'')+'</textarea>';
    h+='<div style="margin-top:8px"><button class="btn"'+(ui.fbBusy?' disabled':'')+' data-act="fbsend">'+(ui.fbBusy?'Sending...':'Send feedback')+'</button></div>';
  }else{
    h+='<div class="mut" style="margin-top:6px">Sign in (Settings \u2192 Cloud account) to send feedback from inside the app. You can also email or WhatsApp us below.</div>';
  }
  h+='<div style="margin-top:10px"><button class="btn sec" data-act="bugcopy">Copy problem report</button> <a class="btn sec" href="mailto:'+OFFICIAL_EMAIL+'?subject=Studify%20CA%20support" style="text-decoration:none">Email Official</a> <a class="btn sec" href="https://wa.me/'+SUPPORT_WA+'" target="_blank" style="text-decoration:none">WhatsApp +91 95097 07043</a></div><div class="mut" style="margin-top:6px">Official: '+OFFICIAL_EMAIL+' • Support: '+SUPPORT_EMAIL+'</div></div>';
  return h;
}
function instCard(){
  return ui.inst?'<div class="card"><h3>Install the app</h3><div class="mut">Opens like a normal app, works offline and can send reminders.</div><div style="margin-top:8px"><button class="btn" data-act="installapp">Install</button></div></div>':'';
}
var DL_PAGE='https://studify.studifyca-official.workers.dev/download.html';
var DL_EXE='https://github.com/StudifyCA/studify-desktop/releases/latest/download/Studify-CA-Setup.exe';
var DL_APK='https://github.com/StudifyCA/studify-desktop/releases/download/android-v1/Studify.CA.apk';
function isInApp(){try{return !!DSK||!!window.StudifyAndroid||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true||(document.referrer||'').indexOf('android-app://')===0;}catch(e){return false;}}
function dlPlat(){var u=navigator.userAgent||'';return /Android/i.test(u)?'android':(/Windows/i.test(u)?'windows':'');}
function dlHidden(){try{return localStorage.getItem('ca_studyos_dlhide')==='1';}catch(e){return false;}}
function dlCard(full){
  var pl=dlPlat();
  if(isInApp())return '';
  if(!full&&(!pl||dlHidden()))return '';
  var h='<div class="card" style="border-color:var(--ac)"><h3>Get the app</h3><div class="mut">'+(full?'Download Studify CA for your phone or laptop. It opens like a normal app.':'Use Studify CA as a real app on your '+(pl==='android'?'phone':'laptop')+', without the browser.')+'</div><div class="row" style="margin-top:8px;gap:8px">';
  if(full||pl==='android')h+='<a class="btn" href="'+DL_APK+'" target="_blank" rel="noopener">Android app (APK)</a>';
  if(full||pl==='windows')h+='<a class="btn" href="'+DL_EXE+'" target="_blank" rel="noopener">Windows app (.exe)</a>';
  h+='</div>';
  if(full)h+='<div class="mut" style="margin-top:8px">iPhone or Mac: open in Safari or Chrome, then Share and Add to Home Screen. <a href="'+DL_PAGE+'" target="_blank" rel="noopener" style="color:var(--ac)">All download options and install help</a></div>';
  else h+='<div class="row sp" style="margin-top:8px"><a href="'+DL_PAGE+'" target="_blank" rel="noopener" style="color:var(--ac)">Install help</a><button class="btn sec sm" data-act="dlhide">Not now</button></div>';
  return h+'</div>';
}
function fsCard(){
  var f=fsGet();
  return '<div class="card"><h3>Text size</h3><select data-chg="fs"><option value="N"'+(f==='N'?' selected':'')+'>Normal</option><option value="L"'+(f==='L'?' selected':'')+'>Large</option></select></div>';
}

/* ---------- v9: ICAI updates feed, AI fill of past paper marks ---------- */
var LVORD=['foundation','inter','final'],LVNAME={foundation:'Foundation',inter:'Intermediate',final:'Final'};
var NEWS=[
 {id:'n-fd-res',d:'2026-11-06',lv:['foundation'],t:'CA Foundation September 2026 result',x:'Reported date: 6 Nov 2026. Check caresults.icai.org on the day.'},
 {id:'n-in-res',d:'2026-10-22',lv:['inter'],t:'CA Intermediate September 2026 result declared',x:'Reported as declared on 22 Oct 2026.'}
];
var NEWSR=[],NEWSF=[],NEWSFU='';
function feedOk(x){return x&&typeof x.id==='string'&&x.id.length<=60&&/^\d{4}-\d{2}-\d{2}$/.test(x.d||'')&&typeof x.t==='string'&&x.t.length>0&&x.t.length<=140&&(x.src===undefined||(typeof x.src==='string'&&x.src.length<=40))&&typeof x.url==='string'&&/^https:\/\/[^\s"'<>]{4,480}$/.test(x.url)&&Array.isArray(x.lv)&&x.lv.length>0&&x.lv.every(function(l){return LVORD.indexOf(l)>=0;});}
function newsOk(x){return x&&typeof x.id==='string'&&x.id.length<=60&&/^\d{4}-\d{2}-\d{2}$/.test(x.d||'')&&Array.isArray(x.lv)&&x.lv.length&&x.lv.every(function(l){return LVORD.indexOf(l)>=0;})&&typeof x.t==='string'&&x.t.length>0&&x.t.length<=140&&(x.x===undefined||(typeof x.x==='string'&&x.x.length<=300));}
function calNews(){
  var o=[];
  Object.keys(CAL.attempts).forEach(function(lab){
    var e=CAL.attempts[lab];if(!e||!e.form)return;
    var lv=[];Object.keys(e.papers||{}).forEach(function(k){var l=k.indexOf('FD')===0?'foundation':(k.indexOf('IN')===0?'inter':'final');if(lv.indexOf(l)<0)lv.push(l);});
    if(!lv.length)lv=LVORD.slice();
    var f=e.form;
    if(f.open)o.push({id:'f-'+lab+'-open',d:f.open,lv:lv,t:'Exam form opens ('+lab+')',x:''});
    if(f.last)o.push({id:'f-'+lab+'-last',d:f.last,lv:lv,t:'Last date for exam form without late fee ('+lab+')',x:''});
    if(f.late)o.push({id:'f-'+lab+'-late',d:f.late,lv:lv,t:'Last date for exam form with late fee ('+lab+')',x:f.fee?'Late fee '+f.fee:''});
    if(f.correct)o.push({id:'f-'+lab+'-corr',d:f.correct,lv:lv,t:'Form correction window ends ('+lab+')',x:''});
  });
  return o;
}
function newsShow(P){var i=LVORD.indexOf(P.level);return LVORD.filter(function(l,j){return Math.abs(j-i)<=1;});}
function newsFeed(P){
  var show=newsShow(P),t=today();
  return NEWSF.filter(function(x){return x.lv.some(function(l){return show.indexOf(l)>=0;});}).filter(function(x){var n=diff(parse(x.d),t);return n>=-2&&n<=21;}).sort(function(a,b){return a.d<b.d?1:-1;}).slice(0,6);
}
function newsList(P){
  var show=newsShow(P),m={};
  NEWS.concat(calNews()).concat(NEWSR).forEach(function(x){m[x.id]=x;});
  var t=today(),all=Object.keys(m).map(function(k){return m[k];}).filter(function(x){return x.lv.some(function(l){return show.indexOf(l)>=0;});});
  all.forEach(function(x){x.n=diff(t,parse(x.d));});
  var up=all.filter(function(x){return x.n>=0&&x.n<=120;}).sort(function(a,b){return a.n-b.n;});
  var past=all.filter(function(x){return x.n<0&&x.n>=-14;}).sort(function(a,b){return b.n-a.n;}).slice(0,3);
  return up.concat(past).slice(0,9);
}
function newsCard(P){
  if(courseOf(P).id!=='ca')return '';
  var l=newsList(P),fd=newsFeed(P);if(!l.length&&!fd.length)return '';
  var h='<div class="card"><h3>ICAI updates</h3><div class="mut">For your level and the levels just below and above it.</div>';
  l.forEach(function(x){
    var when=x.n===0?'Today':(x.n>0?'in '+x.n+' days':(-x.n)+' days ago');
    var mine=x.lv.indexOf(P.level)>=0;
    h+='<div class="blk"><div><b>'+esc(x.t)+'</b>'+(x.x?'<div class="mut">'+esc(x.x)+'</div>':'')+'<div style="margin-top:4px">'+x.lv.map(function(v){return '<span class="chip'+(v===P.level?' ok':'')+'">'+LVNAME[v]+'</span>';}).join(' ')+'</div></div><div class="r" style="flex-direction:column;align-items:flex-end"><b>'+esc(when)+'</b><span class="mut">'+esc(fmt(parse(x.d)))+'</span></div></div>';
  });
  if(fd.length){
    h+='<h3 style="margin-top:14px">Latest news from news sites</h3>';
    fd.forEach(function(x){h+='<div class="blk"><div><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.t)+'</a><div class="mut">'+esc((x.src?x.src+' \u2022 ':'')+fmt(parse(x.d)))+'</div></div></div>';});
    h+='<div class="mut">Headlines from news sites, not from ICAI. Open the link and confirm on icai.org.</div>'+(NEWSFU?'<div class="mut">Updated: '+esc(fmtTs(NEWSFU))+'</div>':'');
  }
  return h+'<div class="mut" style="margin-top:6px">Dates are taken from news sites and the ICAI schedule saved in this app, so they can be late or wrong. Always confirm on icai.org.</div></div>';
}
function pywParse(ans,n){
  var m={},tot=0;
  String(ans||'').split(/\r?\n/).forEach(function(ln){
    var r=/^\s*(?:[-*]\s*)?(\d{1,3})\s*[|:=–-]\s*(\d{1,3}(?:\.\d+)?)\s*(?:marks?)?\s*$/i.exec(ln);if(!r)return;
    var i=Number(r[1]),v=Number(r[2]);if(i<1||i>n||!(v>0)||v>100)return;
    m[i]=(m[i]||0)+v;tot+=v;
  });
  if(!Object.keys(m).length||tot>150)return null;
  return m;
}
var PYW_MIME=['application/pdf','image/jpeg','image/png','image/webp'];
function pywFilesOk(fl){
  if(!fl||!fl.length)return 'Choose a PDF or photo first';
  if(fl.length>6)return 'Choose at most 6 files';
  var t=0;
  for(var i=0;i<fl.length;i++){
    if(PYW_MIME.indexOf(fl[i].type)<0)return 'Only PDF, JPG, PNG or WEBP files';
    t+=fl[i].size||0;
  }
  if(t>4194304)return 'Files are too big (max about 4 MB in total). Use fewer pages or a smaller PDF.';
  return '';
}
function pywB64(f){
  return new Promise(function(res,rej){
    var fr=new FileReader();
    fr.onload=function(){var d=String(fr.result||''),i=d.indexOf(',');res({mime:f.type,data:i>=0?d.slice(i+1):''});};
    fr.onerror=function(){rej(new Error('A file could not be read'));};
    fr.readAsDataURL(f);
  });
}
function sylBanner(P){
  if(!(P.sylVer<SYLVER))return '';
  var d=sylDiff(P);if(d.add+d.rem+d.mig===0)return '';
  var parts=[];
  if(d.mig)parts.push(d.mig+' chapter(s) split into units');
  if(d.add)parts.push(d.add+' new');
  if(d.rem)parts.push(d.rem+' removed');
  return '<div class="card"><h3>Syllabus update available</h3><div>'+esc(parts.join(', '))+'.'+(SYLINFO?' '+esc(SYLINFO):'')+'</div><div class="mut" style="margin-top:4px">Your ticks and progress are kept. Chapters you already started are never deleted.</div><div class="row" style="margin-top:8px"><button class="btn" data-act="applysyl">Apply update</button><button class="btn sec" data-act="skipsyl">Not now</button></div></div>';
}
function icaiCard(P,X){
  if(courseOf(P).id!=='ca')return '';
  var lab=aLabel(aIdx(parse(P.examDate))),e=CAL.attempts[lab],t=today();
  if(!e)return '<div class="card"><h3>ICAI dates</h3><div class="mut">ICAI has not published the '+esc(lab)+' schedule in this app yet. Your exam date is an estimate and will be corrected automatically when it is added.</div></div>';
  var h='<div class="card"><h3>ICAI schedule: '+esc(lab)+'</h3>';
  var ks=[];Object.keys(LEVELS[P.level].groups).forEach(function(g){if(P.groups.indexOf(g)>=0)ks=ks.concat(LEVELS[P.level].groups[g].p);});
  ks.forEach(function(k){var d=e.papers[k];if(!d)return;var n=diff(t,parse(d));h+='<div class="row sp" style="margin-top:4px"><span>'+esc(pfull(k))+'</span><span class="mut">'+esc(fmt(parse(d)))+(n>=0?' • '+n+' d':'')+'</span></div>';});
  var f=e.form;
  if(f&&f.last){
    var nl=diff(t,parse(f.last));
    h+='<div style="margin-top:8px"><b>Exam form:</b> '+(nl>=0?'last date '+esc(fmt(parse(f.last)))+' ('+nl+' days left)':'closed '+esc(fmt(parse(f.last))))+(f.late?'. With late fee '+(f.fee?esc(f.fee)+' ':'')+'till '+esc(fmt(parse(f.late))):'')+'</div>';
  }
  if(e.result)h+='<div class="mut" style="margin-top:4px">Result: '+esc(e.result)+'</div>';
  return h+'<div class="mut" style="margin-top:6px">Always confirm on icai.org before acting.</div></div>';
}
function tmBar(){
  var t=tmGet();if(!t)return '';
  if(t.rest){
    var left=Math.max(0,Math.ceil((t.rest-Date.now())/1000));
    return '<div class="card" style="border-color:var(--ac)"><h3>\ud83d\udc40 Eye rest and water \ud83d\udca7</h3><div>Close your eyes or look far away for 2 minutes, and drink some water. Your timer is paused and continues by itself.</div><div style="font-size:28px;margin:6px 0;font-variant-numeric:tabular-nums" id="tm-rest">'+p2(Math.floor(left/60))+':'+p2(left%60)+'</div><button class="btn" data-act="tmresume">Back to studying now</button></div>';
  }
  if(t.prompt){
    return '<div class="card" style="border-color:var(--ac)"><h3>Time for a short break</h3><div>You have studied for '+Math.floor(tmMs(t)/60000)+' minutes. Take 2 minutes: rest your eyes \ud83d\udc40 and drink some water \ud83d\udca7.</div><div class="row" style="margin-top:8px"><button class="btn" data-act="brkstart">Start 2-minute break</button><button class="btn sec" data-act="brkskip">Skip</button></div></div>';
  }
  return '';
}
function timerOptsCard(){
  var o=tmOpts();
  var ev=[30,45,60,90].map(function(m){return '<option value="'+m+'"'+(m===o.every?' selected':'')+'>'+m+' min</option>';}).join('');
  return '<div class="card"><h3>Study timer</h3>'+
    '<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" data-chg="tmopt" data-o="brk"'+(o.brk?' checked':'')+'> Break reminder (2 min eye rest and water)</label>'+
    '<div class="row" style="margin:6px 0 0 24px;align-items:center"><span class="mut">Remind me every</span><select data-chg="tmopt" data-o="every">'+ev+'</select><span class="mut">of study</span></div>'+
    '<div class="mut" style="margin:4px 0 8px 24px">Shows on screen, and as a notification if the app is closed (turn on Notifications above). You can tap Skip any time.</div>'+
    '<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" data-chg="tmopt" data-o="strict"'+(o.strict?' checked':'')+'> Strict focus (pause the timer if I leave the app)</label>'+
    '<div class="mut" style="margin:4px 0 0 24px">Off by default. '+(DSK?'In the Windows app this pauses the timer if you stay in an app that is not ticked as a study app for 10 seconds (see Windows app: focus tracking below).':'The timer keeps running when the screen is off or you use another app. The app cannot see which other apps or sites you use.')+'</div>'+(cloud.user?'<div class="mut" style="margin-top:10px">🔒 Buddy Lock (a friend holds the code to your Strict focus) is now in the <b>Partner</b> tab.</div>':'')+'</div>';
}
function tmTick(){
  try{natSync();}catch(e){}
  var t=tmGet();if(!t)return;
  var now=Date.now();
  if(t.rest){
    var left=Math.ceil((t.rest-now)/1000);
    if(left<=0){t.t0=now;t.paused=false;delete t.manual;delete t.rest;tmSave(t);try{if(navigator.vibrate)navigator.vibrate([300,150,300]);}catch(e){}toast('Break over. Timer is running again.');renderKeep();return;}
    var el=document.getElementById('tm-rest');if(el)el.textContent=p2(Math.floor(left/60))+':'+p2(left%60);
    return;
  }
  var o=tmOpts();
  if(t.t0&&o.brk&&!t.prompt){
    var due=Math.floor(tmMs(t)/(o.every*60000));
    if(due>=1&&due>(t.brk||0)){t.prompt=due;tmSet(t);try{if(navigator.vibrate)navigator.vibrate([200,100,200]);}catch(e){}try{if(window.StudifyAndroid)StudifyAndroid.notify('Time for a short break','Rest your eyes and drink some water.');}catch(e){}try{if(DSK)DSK.notify('Time for a short break','Rest your eyes and drink some water. Open Studify CA to start the 2-minute break.');}catch(e){}renderKeep();}
  }
}
function timerCard(P,X){
  var t=tmGet();
  if(t&&t.pid===P.id){
    var chn='';if(t.ch){var cc=getCh(P,t.k,t.ch);if(cc)chn=lblOf(cc);}
    var lk=(P.links||[]).filter(function(x){return x.k===t.k;}).slice(0,3).map(function(x){return '<a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a>';}).join(' \u2022 ');
    var fb=t.paused&&!t.manual?'<div class="warnbox" style="margin-bottom:8px"><b>Focus broken.</b> You left the app, so the timer is paused (Strict focus is on). Tap Resume when you are back to studying.</div>':(t.paused?'<div class="mut" style="margin-bottom:8px">'+(t.rest?'On a break. The timer continues by itself.':'Paused. Tap Resume when you are ready.')+'</div>':'');
    var dn=(DSK&&dsk.sid===t.sid&&dsk.dis>=10)?'<div class="mut" style="margin-bottom:8px">Time in other apps while the timer ran: '+Math.floor(dsk.dis/60)+'m '+Math.round(dsk.dis%60)+'s</div>':'';
    return '<div class="card">'+fb+dn+'<div class="row sp"><div><b>Studying: '+esc(pfull(t.k))+'</b><div class="mut">'+esc(chn)+'</div></div><div id="tm-el" style="font-size:26px;font-variant-numeric:tabular-nums">'+tmText(t)+'</div></div><div class="row" style="margin-top:8px">'+(t.paused?'<button class="btn" data-act="tmresume">Resume</button>':'<button class="btn sec" data-act="tmpause">Pause</button>')+'<button class="btn" data-act="tmstop">Stop and log</button><button class="btn sec sm" data-act="tmcancel">Discard</button></div>'+(lk?'<div class="mut" style="margin-top:8px">Your material: '+lk+'</div>':'')+(cloud.user?'<div class="mut" style="margin-top:6px">Synced: this timer also shows on your other devices.</div>':'')+'</div>';
  }
  if(!X.study.length)return '';
  ui.tm=ui.tm||{};var k=ui.tm.k&&X.study.indexOf(ui.tm.k)>=0?ui.tm.k:X.study[0];ui.tm.k=k;
  var po=X.study.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('');
  var co='<option value="">Any chapter</option>'+P.papers[k].ch.filter(function(x){return x.status!=='done'&&!x.removed;}).map(function(x){return '<option value="'+x.id+'">'+esc(lblOf(x))+'</option>';}).join('');
  return '<div class="card"><h3>Study timer</h3>'+fhint(P)+'<div class="row"><select id="tm-k" data-chg="tmpaper">'+po+'</select><select id="tm-ch">'+co+'</select><button class="btn" data-act="tmstart">Start</button></div></div>';
}
function weakCard(P,X){
  var w=weakChapters(P,X.study,5);if(!w.length)return '';
  var h='<h2>Fix these first</h2><div class="card">';
  w.forEach(function(x){h+='<div class="blk"><div>'+esc(lblOf(x.ch))+'<div class="mut">'+esc(pfull(x.k))+' • '+esc(x.why)+'</div></div></div>';});
  return h+'<div class="mut" style="margin-top:6px">Based on your confidence ratings and the mistakes you note after sessions.</div></div>';
}
function weekCard(P){
  var w=weekReport(P);
  return '<div class="card"><h3>This week</h3><div class="row sp"><span>Study time</span><b>'+w.th+' h <span class="mut">/ goal '+w.goal+' h</span></b></div>'+bar(w.goal?w.th/w.goal*100:0)+
    '<div class="row sp mut" style="margin-top:6px"><span>Last week</span><span>'+w.lh+' h</span></div><div class="row sp mut"><span>Chapters / units finished</span><span>'+w.ch+'</span></div><div class="row sp mut"><span>Mock tests</span><span>'+w.mocks+'</span></div>'+(w.top?'<div class="row sp mut"><span>Most time</span><span>'+esc(w.top)+' ('+w.topH+' h)</span></div>':'')+'<div class="row sp mut"><span>Streak</span><span>'+w.streak+' day(s)</span></div>'+
    weekPlus(P)+'<div style="margin-top:8px"><button class="btn sec sm" data-act="wkshare">Share this report</button> <button class="btn sec sm" data-act="wkproof">Proof card (image)</button></div></div>';
}
function tipsCard(){
  if(S.tipsOff)return '';
  return '<div class="card"><h3>Getting started</h3><div style="line-height:1.6">1. Enter your past marks in <b>Results</b>.<br>2. Check chapters in <b>Papers</b> and tick what you finished.<br>3. Each day open <b>Today</b>, use the timer, then tick units.<br>4. Add mock scores in <b>Log</b>. Weak chapters show up automatically.<br>5. Install the app: browser menu → Install app.</div><div style="margin-top:8px"><button class="btn sec sm" data-act="tipsoff">Got it, hide this</button></div></div>';
}
function viewToday(c){
  var P=c.P,X=c.X,I=c.I,T=todayPlan(c);
  var stl={ontrack:['On track','ok'],tight:['Tight','warn'],behind:['Behind','bad'],done:['Syllabus hours covered','ok']}[I.status]||['In progress','ok'];
  var phl={learn:'Learning phase',revise:'Revision phase',mock:'Mock and practice phase',over:'Exam date has passed'}[I.phase]||'Learning';

  var tm=tmGet(),tmActive=tm&&tm.pid===P.id;
  var heroBtn=tmActive?'<button class="hbtn timer-pulse" data-act="viewtimer">⏱ Active Focus: '+esc(pfull(tm.k))+' ('+tmText(tm)+')</button>':'<button class="hbtn" data-act="startstudy">▶ Start Study</button>';
  var C=courseOf(P);
  var lvName=(LEVELS[P.level]?LEVELS[P.level].name:P.level);
  var exLabel=(C.id==='ca'?(aLabel(aIdx(I.ex))+' exam'):'Target Exam');

  var t0=iso(today()), tmLogged=0;
  P.sessions.forEach(function(x){ if(x.date===t0) tmLogged += (x.min||0); });
  var goalMin = Math.round((P.dailyHours||4)*60);
  var goalPct = goalMin ? Math.min(100, Math.round(tmLogged/goalMin*100)) : 0;

  var bento = '<div class="bento-dashboard">' +
    // Bento Hero: Daily Focus & Pomodoro
    '<div class="bento-card bento-hero bento-col-8">' +
      '<div class="row sp">' +
        '<span class="chip" style="background:rgba(255,255,255,.16);color:#fff;border:0">'+(lvName.toLowerCase().indexOf(C.short.toLowerCase())===0?esc(lvName):esc(C.short)+' '+esc(lvName))+'</span>' +
        '<span class="chip" style="background:rgba(255,255,255,.2);color:#fff;border:0">🔥 '+streakDays(P)+' day streak</span>' +
      '</div>' +
      '<div style="margin-top:14px">' +
        '<h3>Ready to focus, '+esc(P.name)+'?</h3>' +
        '<div class="hsub">Target: <b>'+P.dailyHours+'h</b> • '+(I.days>=0?I.days+' days left for '+exLabel+' ('+fmt(I.ex)+')':'Exam period')+'</div>' +
      '</div>' +
      '<div class="row sp" style="margin-top:16px;align-items:center;flex-wrap:wrap;gap:10px">' +
        heroBtn +
        '<div style="font-size:13px;opacity:.92">Today: <b>'+fmtMin(tmLogged)+'</b> / '+fmtMin(goalMin)+' ('+goalPct+'%)</div>' +
      '</div>' +
      '<div style="margin-top:12px;background:rgba(255,255,255,.2);border-radius:99px;height:7px;overflow:hidden">' +
        '<div style="width:'+goalPct+'%;background:#4ade80;height:100%;border-radius:99px;transition:width .4s ease"></div>' +
      '</div>' +
      '<div class="row" style="margin-top:12px;gap:8px">' +
        '<span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border:0">'+phl+'</span>' +
        (I.phase!=='over'&&X.study.length?'<span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border:0">Plan: '+stl[0]+'</span>':'') +
      '</div>' +
    '</div>' +

    // Bento Stat: Daily Momentum & Consistency
    '<div class="bento-card bento-col-4">' +
      '<div class="bento-tag">🎯 DAILY MOMENTUM</div>' +
      '<div class="bento-val">'+goalPct+'%</div>' +
      '<div class="bento-sub">Daily target achieved ('+fmtMin(tmLogged)+' of '+fmtMin(goalMin)+')</div>' +
      '<div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--bd)">' +
        '<div class="row sp" style="font-size:12.5px"><span class="mut">Streak</span><b>🔥 '+streakDays(P)+' days</b></div>' +
        '<div class="row sp" style="font-size:12.5px;margin-top:4px"><span class="mut">Weekly Goal</span><b>'+P.weeklyGoal+'h</b></div>' +
      '</div>' +
    '</div>' +

    // Bento 3: Spaced Revisions Radar
    '<div class="bento-card bento-col-6">' +
      '<div class="bento-tag">🔁 1-2-7 SPACED REVISION</div>' +
      '<div class="bento-title">'+(T.rv.length?T.rv.length+' Revisions Due Today':'Retention Radar Active')+'</div>' +
      (T.rv.length ?
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:6px">' +
          T.rv.slice(0, 2).map(function(rx){
            return '<div class="row sp" style="padding:8px 10px;background:var(--bg);border:1px solid var(--bd);border-radius:12px">' +
              '<div style="min-width:0;flex:1"><b style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(rx.c.name)+'</b><span class="mut" style="font-size:11px">'+esc(pfull(rx.k))+'</span></div>' +
              '<button class="btn sm" data-act="revdone" data-k="'+rx.k+'" data-c="'+rx.c.id+'" data-r="'+rx.r.id+'" style="flex-shrink:0;padding:4px 10px;font-size:12px">Remembered</button>' +
            '</div>';
          }).join('') +
          (T.rv.length > 2 ? '<div class="mut" style="font-size:11.5px">+ '+(T.rv.length-2)+' more revisions listed below</div>' : '') +
        '</div>' :
        '<div class="mut" style="font-size:13px;line-height:1.5;margin-top:4px">🎉 <b>All caught up!</b> No pending revisions today. Ticking finished chapters automatically schedules 1-2-7 day spaced repetitions here.</div>'
      ) +
    '</div>' +

    // Bento 4: Up Next High-Weightage Chapter
    '<div class="bento-card bento-col-6">' +
      '<div class="bento-tag">★ UP NEXT (HIGH WEIGHTAGE)</div>' +
      (function(){
        var topCh = null, topK = null;
        if(I.phase!=='over'&&!T.rest){
          for(var bi=0; bi<T.blocks.length; bi++){
            var bk = T.blocks[bi];
            if(bk.type==='Study' && P.papers[bk.k]){
              var unfin = P.papers[bk.k].ch.filter(function(x){ return x.status!=='done' && !x.removed; });
              if(unfin.length){ topCh = unfin[0]; topK = bk.k; break; }
            }
          }
        }
        if(topCh && topK){
          return '<div class="bento-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(lblOf(topCh))+'</div>' +
            '<div class="bento-sub">'+esc(pfull(topK))+' • Priority scoring chapter</div>' +
            '<div style="margin-top:auto;padding-top:10px">' +
              '<button class="btn sm" data-act="tick" data-k="'+topK+'" data-c="'+topCh.id+'" style="width:100%;justify-content:center">✓ Mark Chapter Done</button>' +
            '</div>';
        }
        return '<div class="bento-title">Target On Schedule</div>' +
          '<div class="mut" style="font-size:13px;line-height:1.5;margin-top:4px">Follow your daily study blocks below or practice quick MCQs in the toolkit.</div>';
      })() +
    '</div>' +
  '</div>';

  var toolkit='';
  if(C.id==='ca'){
    toolkit='<div class="toolkit-grid">'+
      '<div class="toolkit-item" data-act="tab" data-t="nt"><div class="t-icon">📝</div><div class="t-tit">Study Notes</div><div class="t-sub">Quick revision & mindmaps</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="hw"><div class="t-icon">🎯</div><div class="t-tit">Daily Homework</div><div class="t-sub">Subject-wise daily practice</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="pt"><div class="t-icon">⚡</div><div class="t-tit">MCQ Practice</div><div class="t-sub">Timed past papers & MTPs</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="guide"><div class="t-icon">📊</div><div class="t-tit">Exam Trends</div><div class="t-sub">Chapter weightage & trends</div></div>'+
    '</div>';
  }else{
    var pLbl=C.id==='school'?'School Portal':(C.id==='college'?'College Hub':(C.id==='gov'?'Gov Hub':(C.id==='med_eng'?'Prep Hub':(C.id==='cs'?'ICSI Portal':'ICMAI Portal'))));
    var pSub=C.id==='school'?'Chapter PDFs & PYQ':(C.id==='college'?'Past university papers':(C.id==='gov'?'Past papers & syllabus':(C.id==='med_eng'?'NTA question papers':'Official study material')));
    toolkit='<div class="toolkit-grid">'+
      '<div class="toolkit-item" data-act="tab" data-t="papers"><div class="t-icon">📚</div><div class="t-tit">Subjects & Syllabus</div><div class="t-sub">Chapter progress & confidence</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="nt"><div class="t-icon">🧠</div><div class="t-tit">Study Notes</div><div class="t-sub">AI notes, flowcharts & quiz</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="ai"><div class="t-icon">✨</div><div class="t-tit">AI Tutor</div><div class="t-sub">Concept doubt solver</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="icai"><div class="t-icon">🏛️</div><div class="t-tit">'+esc(pLbl)+'</div><div class="t-sub">'+esc(pSub)+'</div></div>'+
      '<div class="toolkit-item" data-act="tab" data-t="plan"><div class="t-icon">🗺️</div><div class="t-tit">Study Plan</div><div class="t-sub">Countdown & roadmap</div></div>'+
    '</div>';
  }

  var html=bento+toolkit;
  if(I.phase==='over'){
    html+='<div class="card"><p>Add your result in <b>Results</b>, then press <b>Plan next attempt</b>.</p><button class="btn" data-act="tab" data-t="results">Go to Results</button></div>';
  }else if(!X.study.length){
    html+='<div class="card"><p>Nothing left to study for the selected group(s): they are passed or fully exempt. Change groups in Settings if you start another group.</p></div>';
  }else if(I.phase==='learn'&&I.status!=='ontrack'){
    html+='<div class="card"><div class="mut">New content needs about <b>'+(isFinite(I.need)?r1(I.need):'\u221e')+' h/day</b> until '+fmt(addDays(I.t,I.learnLeft))+'. You plan <b>'+P.dailyHours+' h/day</b>. '+(I.status==='behind'?'You are behind: consider raising daily hours or adjusting pace.':'It is tight but possible: protect your study time.')+'</div></div>';
  }
  html+=simBanner(P)+focusCard(c,T);
  if(S.compact&&I.phase!=='over'){html+=announceBanner()+nudgeBanner()+kalBanner(P)+idBanner()+bakBanner()+wkBanner(P)+newsCard(P)+instCard()+dlCard()+cardReview(P)+examCard(P,X,I)+timerCard(P,X)+'<div style="margin:10px 0"><button class="btn sec" data-act="compact">Show the full day</button></div>';return html;}
  html+=announceBanner()+nudgeBanner()+kalBanner(P)+idBanner()+bakBanner()+wkBanner(P)+newsCard(P)+icaiBanner()+instCard()+dlCard()+verdictCard(c)+ringCard(P,I)+burnoutCard(P)+cardReview(P)+levelUpCard(P,c.A)+examCard(P,X,I)+replanCard(P,X,I)+retestCard(P)+attemptCard(P,c.A,X,true)+tipsCard()+sylBanner(P)+partnerGlance()+icaiCard(P,X)+timerCard(P,X);
  if(I.phase!=='over'){
    html+='<h2>Today\u2019s plan</h2><div class="card">';
    if(T.rest)html+='<div>Today is your rest day. Optional: 20 minutes of light revision.</div>';
    else if(!T.blocks.length)html+='<div class="mut">No study blocks today.</div>';
    else T.blocks.forEach(function(b){
      html+='<div class="blk"><div><b>'+esc(pfull(b.k))+'</b><div class="mut">'+esc(b.type)+' \u2022 '+esc(b.reason)+'</div></div><div class="r"><b>'+fmtMin(b.min)+'</b><button class="btn sm" data-act="logblock" data-k="'+b.k+'" data-m="'+b.min+'">Done</button></div></div>';
    });
    html+='</div>';
  }
  if(I.phase!=='over'&&!T.rest){
    var tk='',seen={};
    T.blocks.forEach(function(b){
      if(b.type!=='Study'||seen[b.k])return;seen[b.k]=1;
      var pw1=pwAll(P,b.k),hy1=hyIds(P,b.k),all1=P.papers[b.k].ch.filter(function(x){return x.status!=='done'&&!x.removed;});if(Object.keys(pw1).length)all1=all1.slice().sort(function(a1,b1){return (Number(pw1[b1.id])||0)-(Number(pw1[a1.id])||0);});var nxt=all1.slice(0,4);
      if(!nxt.length)return;
      tk+='<div class="mut" style="margin-top:8px">'+esc(pfull(b.k))+'</div>';
      nxt.forEach(function(x){var g=grpOf(x);tk+='<div class="blk"><div>'+(hy1[x.id]?'\u2605 ':'')+esc(lblOf(x))+(g&&x.unit?'<div class="mut" style="font-size:12px">'+esc(g)+'</div>':'')+'</div><div class="r"><button class="btn sm" data-act="tick" data-k="'+b.k+'" data-c="'+x.id+'">\u2713 Done</button></div></div>';});
    });
    if(tk)html+='<h2>Tick what you finished</h2><div class="card">'+tk+'<div class="mut" style="margin-top:8px">Each unit or accounting standard is ticked on its own. Ticking schedules its revisions.</div></div>';
  }
  html+='<h2>Revisions due</h2><div class="card">';
  if(!T.rv.length)html+='<div class="mut">Nothing due. When you mark a chapter Done in Papers, revisions are scheduled automatically.</div>';
  T.rv.slice(0,12).forEach(function(x){
    html+='<div class="blk"><div><b>'+esc(x.c.name)+'</b><div class="mut">'+esc(pfull(x.k))+' \u2022 due '+fmt(parse(x.r.due))+'</div></div><div class="r"><button class="btn sm" data-act="revdone" data-k="'+x.k+'" data-c="'+x.c.id+'" data-r="'+x.r.id+'">Remembered</button><button class="btn sec sm" data-act="revhalf" data-k="'+x.k+'" data-c="'+x.c.id+'" data-r="'+x.r.id+'">Half</button><button class="btn sec sm" data-act="revhard" data-k="'+x.k+'" data-c="'+x.c.id+'" data-r="'+x.r.id+'">Forgot</button></div></div>';
  });
  if(T.rv.length>12)html+='<div class="mut">+ '+(T.rv.length-12)+' more due</div>';
  html+='</div>';
  html+=weakCard(P,X);
  html+=goalsCard(P);
  return html;
}
function sessMins(P,from,to){return P.sessions.filter(function(s){return s.date>=iso(from)&&s.date<=iso(to);}).reduce(function(t,s){return t+s.min;},0);}
function goalsCard(P){
  var t=today(),ws=weekStart(t),td=sessMins(P,t,t),wk=sessMins(P,ws,addDays(ws,6));
  var dg=P.dailyHours*60,wg=P.weeklyGoal*60;
  var h='<h2>Goals</h2><div class="card"><div class="mut" style="margin-bottom:6px">Study streak: '+streakDays(P)+' day(s)</div><div class="row sp"><span>Today</span><span>'+fmtMin(td)+' / '+fmtMin(Math.round(dg))+'</span></div><div class="bar"><i style="width:'+clamp(td/dg*100,0,100)+'%"></i></div>'+
    '<div class="row sp" style="margin-top:10px"><span>This week</span><span>'+fmtMin(wk)+' / '+fmtMin(Math.round(wg))+'</span></div><div class="bar"><i style="width:'+clamp(wk/wg*100,0,100)+'%"></i></div>';
  var hist='';
  for(var i=1;i<=6;i++){
    var s=addDays(ws,-7*i),m=sessMins(P,s,addDays(s,6));
    hist='<div style="text-align:center;flex:1"><div class="bar" style="height:44px;display:flex;align-items:flex-end;background:var(--bd)"><i style="width:100%;height:'+clamp(m/wg*100,0,100)+'%"></i></div><div class="mut" style="font-size:11px">'+(s.getDate())+' '+MON[s.getMonth()]+'<br>'+r1(m/60)+'h</div></div>'+hist;
  }
  h+='<div class="mut" style="margin:12px 0 4px">Last 6 weeks (hours logged vs weekly goal)</div><div class="row" style="flex-wrap:nowrap;align-items:flex-end">'+hist+'</div>';
  var lw=sessMins(P,addDays(ws,-7),addDays(ws,-1));
  if(P.sessions.length&&lw<wg*0.8)h+='<p class="mut" style="margin-bottom:0">Last week you logged '+r1(lw/60)+' h against a goal of '+P.weeklyGoal+' h. Recovery: add one extra block per day this week instead of one long catch-up day, or lower the goal to a number you can keep.</p>';
  return h+'</div>';
}

var LVPFX={foundation:'FD',inter:'IN',final:'FN',cseet:'CS_ET',csexec:'CS_EX',csprof:'CS_PR',cmafound:'CM_FD',cmainter:'CM_IN',cmafinal:'CM_FN',c5:'SC_M5',c8:'SC_M8',c9:'SC_M9',c10:'SC_M10',c11:'SC_AC11',c12:'SC_AC12',c11s:'SC_PH11',c11a:'SC_HS11',c12s:'SC_PH12',c12a:'SC_HS12',cuet:'CU_AC'};
async function loadPdfs(){
  if(!cloud.client||!cloud.user)return;
  try{var r=await cloud.client.rpc('library_list');if(r.error){cloud.lib=null;return;}cloud.lib=r.data&&typeof r.data==='object'?r.data:null;}catch(e){cloud.lib=null;}
}
function fmtSize(n){n=Number(n)||0;return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';}
function libCard(P){
  if(courseOf(P).id!=='ca')return '';
  var h='<h2>Past papers library (PDF)</h2><div class="card">';
  var cl=(cloud.lib&&cloud.lib.ok)?(cloud.lib.items||[]):[];
  if(!SLIB.length&&!cl.length){
    if(!cloud.cfg||cloud.state==='off'||!cloud.user)return h+'<div class="mut">Loading papers... If this stays empty, check your internet.</div></div>';
    if(cloud.lib&&!cloud.lib.ok)return h+'<div class="mut">Only for students with a verified ICAI number. Add your number in Settings. The admin verifies it.</div></div>';
    return h+'<div class="mut">No files here yet. More are added regularly.</div></div>';
  }
  var lv=ui.libLv&&LVPFX[ui.libLv]?ui.libLv:P.level,pf=LVPFX[lv],kd=ui.libKind||'',q=(ui.libQ||'').toLowerCase().trim();
  h+='<div class="mut">Question papers (PYQ), MTPs and RTPs collected from ICAI. Source: ICAI. Check the latest on icai.org.</div>';
  h+='<div class="row" style="margin-top:8px"><select data-chg="liblv">'+Object.keys(LVPFX).map(function(x){return '<option value="'+x+'"'+(x===lv?' selected':'')+'>'+esc(LEVELS[x].name)+'</option>';}).join('')+'</select><select data-chg="libkind"><option value="">All types</option>'+['PYQ','MTP','RTP'].map(function(x){return '<option'+(x===kd?' selected':'')+'>'+x+'</option>';}).join('')+'</select><input type="text" data-chg="libq" placeholder="Search (e.g. Sep 2025, answers)" value="'+esc(ui.libQ||'')+'" style="flex:1;min-width:140px"></div>';
  var all=cl.concat(SLIB);
  var items=all.filter(function(x){return x.key.slice(0,2)===pf&&(!kd||x.kind===kd)&&(!q||(x.kind+' '+x.attempt+' '+(x.title||'')).toLowerCase().indexOf(q)>=0);}),shown=0;
  function rk(a){var n=ATTRANK.indexOf(a);return n<0?99:n;}
  Object.keys(PAPERS).filter(function(k){return k.slice(0,2)===pf;}).forEach(function(k){
    var l=items.filter(function(x){return x.key===k;}).sort(function(a,b){return rk(a.attempt)-rk(b.attempt)||String(a.kind).localeCompare(b.kind)||String(a.title||'').localeCompare(b.title||'');});if(!l.length)return;shown+=l.length;
    h+='<details style="margin-top:8px"><summary style="cursor:pointer"><b>'+esc(pfull(k))+'</b> <span class="mut">('+l.length+')</span></summary>';
    l.forEach(function(x){
      var btn=x.file?'<a class="btn sm" href="'+esc(sUrl(x.file))+'" target="_blank" rel="noopener">Open</a>':'<button class="btn sm" data-act="pdfdl" data-p="'+esc(x.path)+'" data-n="'+esc(x.key+'-'+x.kind+'-'+x.attempt)+'">Download</button>';
      h+='<div class="row sp" style="margin-top:6px"><span>'+esc(x.kind)+' \u2022 '+esc(x.attempt)+(x.title?' \u2022 '+esc(x.title):'')+' <span class="mut">'+esc(fmtSize(x.size))+'</span></span>'+btn+'</div>';
    });
    h+='</details>';
  });
  if(!shown)h+='<div class="mut" style="margin-top:8px">No files here yet. More are added regularly.</div>';
  return h+'</div>';
}
function viewPapers(c){
  var P=c.P,X=c.X,A=c.A,html=sylBanner(P)+libCard(P);
  X.groups.forEach(function(G){
    html+='<h2>'+esc(LEVELS[P.level].name)+' \u2022 '+esc(G.n)+(G.passed?' <span class="chip ok">Passed '+esc(G.passed)+'</span>':'')+'</h2>';
    if(G.passed){html+='<div class="card mut">This group is passed. No need to study it again.</div>';return;}
    G.p.forEach(function(k){
      var p=P.papers[k],hd=hoursDone(P,k),pct=clamp(hd/Math.max(1,p.h)*100,0,100),exm=G.exs.indexOf(k)>=0;
      var done=p.ch.filter(function(x){return x.status==='done';}).length;
      html+='<div class="card"><div class="row sp"><h3>'+esc(pfull(k))+'</h3><span>'+(exm?'<span class="chip ok">Exempt till '+aLabel(A.ex[k].exp)+'</span>':'')+(p.focus?' <span class="chip">Focus</span>':'')+'</span></div>';
      if(exm){html+='<div class="mut">Exempt with '+A.ex[k].mark+' marks (earned in '+esc(A.ex[k].from)+'). No study needed for this attempt.</div></div>';return;}
      html+='<div class="row sp mut"><span>'+r1(hd)+' / '+p.h+' h done since plan start</span><span>'+Math.round(pct)+'%</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>'+
        '<div class="row" style="margin-top:10px"><span class="mut">Hours needed</span><input type="number" min="1" step="1" data-chg="hours" data-k="'+k+'" value="'+p.h+'">'+
        '<label style="margin:0;display:flex;gap:6px;align-items:center;color:var(--tx)"><input type="checkbox" data-chg="focus" data-k="'+k+'"'+(p.focus?' checked':'')+'> Focus paper</label></div>';
      var lv=lastScore(P,k);
      if(lv!==null)html+='<div class="mut" style="margin-top:6px">Last score: '+Math.round(lv)+'/100'+(lv<40?' (below 40, needs priority)':'')+'</div>';
      var isOpen=!!ui.open[k];
      html+='<div class="row sp" style="margin-top:10px"><span class="mut">Chapters: '+done+' / '+p.ch.length+' done</span><button class="btn sec sm" data-act="tgl" data-k="'+k+'">'+(isOpen?'Hide chapters':'Show chapters')+'</button></div>';
      if(p.ch.length)html+='<div class="bar" style="margin-top:6px"><i style="width:'+(done/p.ch.length*100)+'%"></i></div>';
      if(isOpen){
        var lastG=null,gc={};
        p.ch.forEach(function(x){var g=grpOf(x);if(!gc[g])gc[g]={n:0,d:0};gc[g].n++;if(x.status==='done')gc[g].d++;});
        p.ch.forEach(function(ch){
          var g=grpOf(ch);
          if(g&&g!==lastG&&gc[g].n>1)html+='<div class="row sp" style="margin-top:12px"><b>'+esc(g)+'</b><span class="mut">'+gc[g].d+' / '+gc[g].n+' done</span></div>';
          lastG=g;
          var nx=(ch.revs||[]).filter(function(r){return !r.done;}).sort(function(a,b){return a.due<b.due?-1:1;})[0];
          html+='<div class="ch" style="'+(g&&gc[g].n>1?'margin-left:10px':'')+'"><span class="nm">'+esc(gc[g]&&gc[g].n>1?lblOf(ch):ch.name)+(ch.removed?' <span class="chip warn">'+(courseOf(P).id==='ca'?'Removed by ICAI':(courseOf(P).id==='school'?'Rationalised / Deleted':'Removed'))+'</span>':'')+(nx?'<div class="mut" style="font-size:12px">next revision '+fmt(parse(nx.due))+'</div>':'')+'</span>'+
            '<select data-chg="chstatus" data-k="'+k+'" data-c="'+ch.id+'"><option value="todo"'+(ch.status==='todo'?' selected':'')+'>To do</option><option value="learning"'+(ch.status==='learning'?' selected':'')+'>Learning</option><option value="done"'+(ch.status==='done'?' selected':'')+'>Done</option></select>'+
            '<select data-chg="chconf" data-k="'+k+'" data-c="'+ch.id+'" title="Confidence">'+[1,2,3,4,5].map(function(n){return '<option value="'+n+'"'+(ch.conf===n?' selected':'')+'>Conf '+n+'</option>';}).join('')+'</select>'+
            (ch.unit?'':'<button class="btn sec sm" data-act="splitch" data-k="'+k+'" data-c="'+ch.id+'" title="Split this chapter into units">Units</button>')+
            '<button class="btn danger sm" data-act="delch" data-k="'+k+'" data-c="'+ch.id+'">\u00d7</button></div>';
        });
        html+='<div class="row" style="margin-top:10px"><button class="btn sec sm" data-act="loadch" data-k="'+k+'">Load starter chapters</button></div>';
        html+='<label>Add your own chapters (one per line)</label><textarea id="addch-'+k+'" placeholder="Chapter name"></textarea><div style="margin-top:6px"><button class="btn sec sm" data-act="addch" data-k="'+k+'">Add chapters</button></div>';
      }
      if(!p.ch.length&&!(SYL[k]||[]).length)html+='<div class="mut" style="margin-top:6px">This is a case-study paper with no fixed chapter list. Add your own practice sets if you want to track them.</div>';
      html+='</div>';
    });
  });
  html+='<div class="mut">Default hours are rough estimates: edit them to match your lecture hours. '+esc(SYL_NOTE)+' Final Paper 6 (Integrated Business Solutions) is a case-study paper with no fixed chapter list.</div>';
  return html;
}

function groupVerdict(g){
  if(g.pass)return '<span class="chip ok">Passed</span> '+g.n+': '+r1(g.sum)+'/'+g.max;
  var why=[];
  if(g.miss.length)why.push('absent in '+g.miss.map(plab).join(', ')+' (no exemption possible)');
  if(g.low.length)why.push('below 40 in '+g.low.map(plab).join(', '));
  if(g.aggFail)why.push('aggregate below 50%');
  return '<span class="chip bad">Not passed</span> '+g.n+': '+r1(g.sum)+'/'+g.max+(why.length?' \u2022 '+why.join('; '):'');
}
function viewStreamResults(c){
  var P=c.P, C=courseOf(P), L=LEVELS[P.level];
  var ks=Object.keys(P.papers||{});
  var passMin=(C.id==='school'?33:(C.id==='college'?40:50));
  if(!ui.stRes)ui.stRes={exam:'Term 1 Exam',marks:{}};
  var r=ui.stRes;
  var termOpts=(C.id==='school'?['Periodic Test 1','Mid-Term / Half-Yearly','Periodic Test 2','Pre-Board Exam','Final Annual Board Exam']:(C.id==='college'?['Mid-Semester Test','Internal Assessment','End-Semester University Exam']:(C.id==='gov'?['Prelims Mock 1','Prelims Mock 2','Full Length Test','Mains Answer Drill']:['NTA Mock Test 1','NTA Mock Test 2','Chapterwise Test','Full Syllabus Mock'])));
  var html='<h2>'+esc(C.name)+' • Academic Tracker</h2><div class="card">';
  html+='<div class="mut">Target passing standard for '+esc(L.name)+': <b>'+passMin+'%</b> minimum per subject. Record your test scores to identify weak areas.</div>';
  html+='<div class="row sp" style="margin-top:10px"><b>Log Exam / Test Score</b><select id="st-res-term" data-chg="stresterm">'+termOpts.map(function(t){return '<option value="'+esc(t)+'"'+(r.exam===t?' selected':'')+'>'+esc(t)+'</option>';}).join('')+'</select></div>';
  html+='<label style="margin-top:10px">Subject marks out of 100</label><div class="grid">';
  ks.forEach(function(k){
    html+='<div><div class="mut" style="font-size:12px">'+esc(pfull(k))+'</div><input type="number" min="0" max="100" step="0.5" data-stmk="'+k+'" value="'+(r.marks[k]===undefined?'':r.marks[k])+'" placeholder="Marks"></div>';
  });
  html+='</div><div class="row" style="margin-top:12px"><button class="btn" data-act="savestres">Save Test Result</button></div></div>';

  html+='<h2>Recorded Results</h2>';
  P.streamResults = P.streamResults || [];
  if(!P.streamResults.length) html+='<div class="card mut">No exam or test marks logged yet. Record your first test above.</div>';
  else {
    P.streamResults.slice().reverse().forEach(function(rec, rIdx){
      var realIdx = P.streamResults.length - 1 - rIdx;
      var tot=0, maxTot=0, passAll=true;
      ks.forEach(function(k){
        var m=Number(rec.marks[k]);
        if(!isNaN(m)){ tot+=m; maxTot+=100; if(m<passMin) passAll=false; }
      });
      var pct = maxTot>0?Math.round((tot/maxTot)*100):0;
      var statusBadge = passAll?'<span class="chip ok">✓ Passed ('+pct+'%)</span>':'<span class="chip warn">Needs Revision ('+pct+'%)</span>';
      html+='<div class="card"><div class="row sp"><h3>'+esc(rec.exam)+'</h3><span>'+statusBadge+' <button class="btn danger sm" data-act="delstres" data-idx="'+realIdx+'">Delete</button></span></div>';
      html+='<div class="mut" style="font-size:12px;margin-bottom:8px">Logged on '+esc(rec.date)+' • Total: '+tot+' / '+maxTot+' ('+pct+'%)</div>';
      html+='<div class="scroll"><table>';
      ks.forEach(function(k){
        var m=rec.marks[k];
        if(m===undefined||m==='')return;
        var numM=Number(m);
        html+='<tr><td>'+esc(pfull(k))+'</td><td><b>'+m+'</b> / 100</td><td>'+(numM>=passMin?'<span class="chip ok">✓ Pass</span>':'<span class="chip bad">&lt;'+passMin+' Priority</span>')+'</td></tr>';
      });
      html+='</table></div></div>';
    });
  }
  return html;
}

function viewResults(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return viewStreamResults(c);
  var A=c.A,X=c.X,L=LEVELS[P.level],keys=[];
  Object.keys(L.groups).forEach(function(g){keys=keys.concat(L.groups[g].p);});
  if(!ui.res)ui.res={id:null,idx:aIdx(today()),marks:{}};
  var r=ui.res,base=aIdx(today()),opts='';
  for(var i=base-8;i<=base+2;i++)opts+='<option value="'+i+'"'+(i===r.idx?' selected':'')+'>'+aLabel(i)+'</option>';
  var html='<h2>What you need next</h2><div class="card">';
  X.groups.forEach(function(G){
    if(G.passed){html+='<div style="margin-bottom:8px"><span class="chip ok">Passed</span> '+esc(G.n)+' in '+esc(G.passed)+'. No need to appear again.</div>';return;}
    html+='<div style="margin-bottom:10px"><b>'+esc(G.n)+'</b> for '+aLabel(X.tIdx)+': ';
    if(G.exs.length)html+='exempt in '+G.exs.map(function(k){return plab(k)+' ('+A.ex[k].mark+' marks, valid till '+aLabel(A.ex[k].exp)+')';}).join(', ')+'. ';
    html+='You must score at least <b>40 in each</b> of '+G.rest.map(plab).join(', ')+' and <b>'+Math.ceil(G.need)+' marks in total</b> across them (about '+r1(G.avg)+' per paper).';
    G.rest.forEach(function(k){var lv=lastScore(P,k);if(lv!==null)html+='<div class="mut">'+plab(k)+': last '+Math.round(lv)+', needs about '+Math.max(0,Math.ceil(G.avg-lv))+' more marks to reach the average target</div>';});
    html+='</div>';
  });
  if(!L.exempt)html+='<div class="mut">Foundation: this app does not apply any paper exemption. You pass with 40% in every paper and 50% overall. Check the latest ICAI rules.</div>';
  else html+='<div class="mut">Rule used: 40 marks in every paper and 50% in the group total. A paper with 60+ in an attempt where you sat every paper of that group but failed the group is exempt for the next 3 attempts. Exempted marks are counted as scored. Confirm with ICAI before relying on exact numbers.</div>';
  if(P.attempts.length)html+='<div style="margin-top:10px"><button class="btn" data-act="plannext">Plan next attempt</button></div>';
  html+='</div>';
  html+='<h2>'+(r.id?'Edit':'Add')+' attempt result</h2><div class="card"><label>Attempt</label><select data-chg="residx">'+opts+'</select><label>Marks out of 100 (leave blank if absent)</label><div class="grid">';
  keys.forEach(function(k){html+='<div><div class="mut">'+esc(pfull(k))+'</div><input type="number" min="0" max="100" step="0.5" data-mk="'+k+'" value="'+(r.marks[k]===undefined?'':r.marks[k])+'"></div>';});
  html+='</div><div class="row" style="margin-top:12px"><button class="btn" data-act="saveres">Save result</button>'+(r.id?'<button class="btn sec" data-act="cancelres">Cancel edit</button>':'')+'</div></div>';
  html+='<h2>Attempt history</h2>';
  if(!P.attempts.length)html+='<div class="card mut">No results yet.</div>';
  A.rows.slice().reverse().forEach(function(row){
    var a=row.a;
    html+='<div class="card"><div class="row sp"><h3>'+esc(a.label)+'</h3><span><button class="btn sec sm" data-act="editres" data-id="'+a.id+'">Edit</button> <button class="btn danger sm" data-act="delres" data-id="'+a.id+'">Delete</button></span></div><div class="scroll"><table>';
    keys.forEach(function(k){var m=a.marks[k];if(m===undefined)return;html+='<tr><td>'+esc(pfull(k))+'</td><td><b>'+m+'</b></td><td>'+(m>=60?'<span class="chip ok">60+</span>':(m<40?'<span class="chip bad">&lt;40</span>':''))+'</td></tr>';});
    html+='</table></div>';
    row.groups.forEach(function(g){
      html+='<div style="margin-top:8px">'+groupVerdict(g)+'</div>';
      if(g.newEx.length)html+='<div class="mut">Exemption earned: '+g.newEx.map(function(k){return plab(k)+' (till '+aLabel(aIdx(parse(a.date))+3)+')';}).join(', ')+'</div>';
    });
    html+='</div>';
  });
  return html;
}

function viewPlan(c){
  var P=c.P,X=c.X,I=c.I;
  if(I.phase==='over'||!X.study.length)return attemptCard(P,c.A,X,false)+'<div class="card">No active plan. Add results in Results or change groups and exam date in Settings.</div>';
  var R=roadmap(c),ms=[];
  ms.push(['Learning phase ends / revision starts',addDays(I.ex,-I.revDays)]);
  ms.push(['Mock and practice phase starts',addDays(I.ex,-I.mockDays)]);
  ms.push(['Exam starts',I.ex]);
  var html=attemptCard(P,c.A,X,false)+revStrategyCard(P,c.A,X,I)+revMatrixCard(P)+'<h2>Milestones</h2><div class="card">';
  html+='<div class="row sp"><span>Syllabus completion (at your pace)</span><b>'+(R.doneOn?fmt(R.doneOn):'not before the exam')+'</b></div>';
  ms.forEach(function(m){html+='<div class="row sp" style="margin-top:6px"><span>'+m[0]+'</span><b>'+fmt(m[1])+'</b></div>';});
  if(!R.doneOn)html+='<p class="mut" style="margin-bottom:0">At '+P.dailyHours+' h/day the syllabus will not finish in time. You need about '+(isFinite(I.need)?r1(I.need):'more')+' h/day, or reduce hours on papers you know well.</p>';
  html+='</div><h2>Week by week</h2><div class="card scroll"><table><tr><th>Wk</th><th>Dates</th><th>Phase</th><th>Hrs</th><th>Where the time goes</th></tr>';
  var rows=ui.showAll?R.rows:R.rows.slice(0,16);
  rows.forEach(function(w){
    html+='<tr><td>'+w.n+'</td><td>'+w.start.getDate()+' '+MON[w.start.getMonth()]+' \u2013 '+w.end.getDate()+' '+MON[w.end.getMonth()]+'</td><td>'+w.ph+'</td><td>'+r1(w.hrs)+'</td><td>'+Object.keys(w.alloc).map(function(k){return plab(k)+' '+r1(w.alloc[k]/60)+'h';}).join(' \u2022 ')+'</td></tr>';
  });
  html+='</table>'+(R.rows.length>16?'<div style="margin-top:8px"><button class="btn sec sm" data-act="showall">'+(ui.showAll?'Show fewer weeks':'Show all '+R.rows.length+' weeks')+'</button></div>':'')+'</div>';
  html+='<div class="mut">The plan is recalculated from your logged hours every time you open the app, so missed days and early finishes automatically rebalance the weeks ahead. Weak papers (low last score) and Focus papers get more time.</div>';
  return html;
}

function viewLog(c){
  var P=c.P,L=LEVELS[P.level],keys=[];
  Object.keys(L.groups).forEach(function(g){keys=keys.concat(L.groups[g].p);});
  var po=keys.map(function(k){return '<option value="'+k+'">'+esc(pfull(k))+'</option>';}).join('');
  var html='<div class="row" style="margin-bottom:12px"><button class="btn" data-act="logsession">Log a study session</button></div>'+weekCard(P)+hoursSplitCard(P);
  html+='<div class="card"><h3>Add mock / test score</h3><div class="row"><select id="mk-paper">'+po+'</select><input type="date" id="mk-date" value="'+iso(today())+'" style="width:auto"><input type="number" id="mk-score" min="0" step="0.5" placeholder="Score"> / <input type="number" id="mk-max" min="1" value="100"></div><div style="margin-top:8px"><button class="btn sec sm" data-act="addmock">Add</button></div>';
  P.mocks.slice().sort(function(a,b){return a.date<b.date?1:-1;}).slice(0,8).forEach(function(m){
    html+='<div class="blk"><div>'+esc(pfull(m.paper))+'<div class="mut">'+fmt(parse(m.date))+'</div></div><div class="r"><b>'+m.score+'/'+m.max+'</b><button class="btn sec sm" data-act="mkan" data-id="'+m.id+'">Analyse</button><button class="btn danger sm" data-act="delmock" data-id="'+m.id+'">\u00d7</button></div></div>'+(ui.ma===m.id?mockAnalyseForm(P,m):'');
  });
  html+='</div>';
  var pend=P.sessions.filter(function(s){return s.pending&&!s.pdone;});
  html+='<h2>Pending work</h2><div class="card">';
  if(!pend.length)html+='<div class="mut">Nothing pending.</div>';
  pend.slice().reverse().forEach(function(s){html+='<div class="blk"><div>'+esc(s.pending)+'<div class="mut">'+esc(pfull(s.paper))+' \u2022 '+fmt(parse(s.date))+'</div></div><div class="r"><button class="btn sm" data-act="pdone" data-id="'+s.id+'">Done</button></div></div>';});
  html+='</div>'+mockCard(P)+misCard(P)+cardsCard(P)+linksCard(P)+pqCard(P)+pywCard(P)+simCard(P)+badgeCard(P);
  html+='<h2>Recent sessions</h2><div class="card">';
  if(!P.sessions.length)html+='<div class="mut">No sessions logged yet.</div>';
  P.sessions.slice().reverse().slice(0,15).forEach(function(s){
    html+='<div class="blk"><div>'+esc(pfull(s.paper))+(s.chapter?'<div class="mut">'+esc(s.chapter)+'</div>':'')+'<div class="mut">'+fmt(parse(s.date))+(s.rating?' \u2022 understanding '+s.rating+'/5':'')+'</div></div><div class="r"><b>'+fmtMin(s.min)+'</b><button class="btn danger sm" data-act="delsess" data-id="'+s.id+'">\u00d7</button></div></div>';
  });
  return html+'</div>';
}

function cloudBadge(){
  if(!cloud.cfg)return '';
  var isOk = cloud.state === 'on';
  var t = isOk ? (cloud.syncMsg || 'Cloud Synced') : (cloud.state === 'nolib' ? 'Cloud Offline' : 'Local Storage Mode');
  return '<div style="display:flex;justify-content:flex-end;align-items:center;margin:-2px 0 10px;font-size:12px;color:var(--mut)">' +
    '<div style="display:inline-flex;align-items:center;gap:6px;background:var(--card);border:1px solid var(--bd);padding:3px 10px;border-radius:99px;box-shadow:var(--shadow-sm)">' +
      '<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:' + (isOk ? 'var(--ok)' : 'var(--warn)') + ';box-shadow:0 0 6px ' + (isOk ? 'var(--ok)' : 'var(--warn)') + '"></span>' +
      '<span style="font-weight:600;font-size:11.5px;color:var(--tx)">' + esc(t) + '</span>' +
    '</div>' +
  '</div>';
}
function cloudCard(){
  var h='<div class="card"><h3>Cloud account (sync + Partner)</h3>';
  var mk=cloud.msg?'<div class="chip '+(cloud.msgKind||'')+'" style="margin:8px 0;white-space:normal">'+esc(cloud.msg)+'</div>':'';
  if(!cloud.cfg){
    h+='<div class="mut">Optional. Lets you sign in, sync between devices and use Partner features. Follow the setup guide, then paste your Supabase <b>Project URL</b> and the <b>anon / publishable</b> key (the public one, never the secret one).</div>'+mk+
      '<label>Project URL</label><input type="text" id="cl-url" placeholder="https://abcdefgh.supabase.co">'+
      '<label>Anon / publishable key</label><input type="text" id="cl-key" placeholder="eyJ... or sb_publishable_...">'+
      '<div style="margin-top:10px"><button class="btn" data-act="cloudsave">Save and connect</button></div>';
  }else if(cloud.state==='nolib'){
    h+='<div class="mut">Connected to '+esc(cloud.cfg.url)+', but the cloud library could not load. Check your internet and reload.</div>'+mk+'<div style="margin-top:10px"><button class="btn danger sm" data-act="cloudclear">Disconnect</button></div>';
  }else if(!cloud.user){
    h+='<div class="mut">Project: '+esc(cloud.cfg.url)+'</div>'+mk+
      '<label>Email</label><input type="text" id="cl-email" autocomplete="email">'+
      '<label>Password (min 6 characters)</label><input type="password" id="cl-pw" autocomplete="current-password">'+
      '<div class="row" style="margin-top:10px"><button class="btn" data-act="signin">Sign in</button><button class="btn sec" data-act="signup">Create account</button><button class="btn sec" data-act="google">Continue with Google</button><button class="btn danger sm" data-act="cloudclear">Disconnect</button></div>';
  }else{
    h+='<div>Signed in as <b>'+esc(cloud.user.email||'')+'</b></div><div class="mut">'+esc(cloud.syncMsg||'')+'</div>'+mk+
      '<div class="row" style="margin-top:10px"><button class="btn" data-act="syncnow">Sync now</button><button class="btn sec" data-act="signout">Sign out</button><button class="btn sec" data-act="mypwreset">Change password</button></div>'+
      '<div class="mut" style="margin-top:8px">Changes sync automatically a few seconds after you make them. If you are offline, they are kept and sent later.</div>';
  }
  return h+'</div>';
}
var PREFS=[['overall','Overall progress'],['subjects','Subject-wise progress'],['chapters','Chapter completion'],['goals','Study goals'],['study_time','Study time and streaks'],['tests','Test and attempt results'],['revisions','Revision status'],['homework','Homework, practice and repeated questions (with date and time)'],['activity','Study sessions with start and stop time']];
function bar(p){return '<div class="bar"><i style="width:'+clamp(Number(p)||0,0,100)+'%"></i></div>';}
function renderSummary(pd,mine){
  var d=pd||{},sh=d.shared||{},keys=Object.keys(sh);
  var h='<div class="card" style="border-color:var(--ac)"><div class="row sp"><h3>'+esc(d.name||'Partner')+'’s shared progress</h3></div><div class="mut">Shown automatically. Notes, mistakes and pending work are never shared.'+(d.updated_at?' Updated '+esc(fmtTs(d.updated_at))+'.':'')+'</div>';
  if(!keys.length)h+='<p>'+esc(d.note||'Nothing is shared yet. Ask them to open the app once so it syncs.')+'</p>';
  if(sh.overall){var o=sh.overall;h+='<h3 style="margin-top:12px">Overall</h3><div>'+esc(o.level)+' • '+esc(o.exam)+' exam • '+esc(o.daysLeft)+' days left</div><div class="mut">Syllabus hours covered: '+esc(o.syllabusHoursPct)+'% • Chapters: '+esc(o.chaptersDone)+' / '+esc(o.chaptersTotal)+'</div>'+bar(o.syllabusHoursPct);}
  if(sh.subjects&&sh.subjects.length){h+='<h3 style="margin-top:12px">Subjects</h3>';sh.subjects.forEach(function(s){var p=s.hoursNeeded?s.hoursDone/s.hoursNeeded*100:0;h+='<div style="margin-top:6px"><div class="row sp"><span>'+esc(s.paper)+' '+esc(s.name)+'</span><span class="mut">'+esc(s.hoursDone)+' / '+esc(s.hoursNeeded)+' h • '+esc(s.chaptersDone)+'/'+esc(s.chaptersTotal)+' ch</span></div>'+bar(p)+'</div>';});}
  if(sh.chapters&&sh.chapters.length){h+='<h3 style="margin-top:12px">Chapters completed</h3>';sh.chapters.forEach(function(c){h+='<div style="margin-top:6px"><b>'+esc(c.paper)+'</b> <span class="mut">'+esc((c.done||[]).length)+' / '+esc(c.total)+' done, '+esc(c.learning)+' in progress</span>'+((c.done||[]).length?'<div class="mut" style="font-size:12px">'+(c.done||[]).map(esc).join(' • ')+'</div>':'')+'</div>';});}
  if(sh.goals){var g=sh.goals;h+='<h3 style="margin-top:12px">Goals</h3><div>Today '+esc(g.todayHours)+' / '+esc(g.dailyGoalH)+' h • This week '+esc(g.weekHours)+' / '+esc(g.weeklyGoalH)+' h</div>'+bar(g.weeklyGoalH?g.weekHours/g.weeklyGoalH*100:0);}
  if(sh.study_time){var s=sh.study_time;h+='<h3 style="margin-top:12px">Study time</h3><div>Last 7 days: <b>'+esc(s.last7Hours)+' h</b> on '+esc(s.daysStudiedLast7)+' days • Streak: '+esc(s.streakDays)+' days • Total: '+esc(s.totalHours)+' h</div>';
    if(mine&&mine.study_time)h+='<div class="mut">You: '+esc(mine.study_time.last7Hours)+' h in the last 7 days, streak '+esc(mine.study_time.streakDays)+' days</div>';}
  if(sh.tests){var t=sh.tests;h+='<h3 style="margin-top:12px">Tests</h3>';(t.attempts||[]).forEach(function(a){h+='<div>'+esc(a.label)+': '+Object.keys(a.marks||{}).map(function(k){return esc(k)+' '+esc(a.marks[k]);}).join(', ')+'</div>';});(t.mocks||[]).forEach(function(m){h+='<div class="mut">Mock '+esc(m.paper)+': '+esc(m.pct)+'% ('+esc(m.date)+')</div>';});if(!(t.attempts||[]).length&&!(t.mocks||[]).length)h+='<div class="mut">No results yet.</div>';}
  if(sh.revisions){var r=sh.revisions;h+='<h3 style="margin-top:12px">Revisions</h3><div>Due now: '+esc(r.dueNow)+' • Done in last 7 days: '+esc(r.completedLast7)+' • Coming in next 7 days: '+esc(r.scheduledNext7)+'</div>';}
  if(sh.homework){var w=sh.homework;h+='<h3 style="margin-top:12px">Daily homework</h3>';
    if(!(w.days||[]).length)h+='<div class="mut">No homework yet.</div>';
    (w.days||[]).forEach(function(dy){h+='<div style="margin-top:8px"><b>'+esc(dy.date)+'</b></div>';dy.items.forEach(function(x){h+='<div class="row sp" style="margin-top:3px"><span>'+esc(x.s)+' \u2022 '+(x.t==='m'?'MCQ':'Descriptive')+(x.c?' \u2022 <span class="mut">'+esc(String(x.c).split(' \u203a ').pop())+'</span>':'')+'</span><span>'+(x.done?'<span class="chip ok">Submitted '+esc(fdt(x.at))+(x.mx?' \u2022 '+esc(x.sc)+'/'+esc(x.mx):'')+'</span>':'<span class="chip warn">Pending</span>')+'</span></div>';});});
    if((w.practice||[]).length){h+='<h3 style="margin-top:12px">Practice tests</h3>';w.practice.forEach(function(x){h+='<div>'+esc(fdt(x.t))+' \u2022 '+esc(x.s)+': <b>'+esc(x.sc)+'/'+esc(x.tot)+'</b> <span class="mut">('+Math.round((x.secs||0)/60)+' min)</span></div>';});}
    var rr=w.repeated||{};h+='<h3 style="margin-top:12px">Repeated questions</h3><div>Total solves: <b>'+esc(rr.totalSolves||0)+'</b></div>';(rr.recent||[]).forEach(function(x){h+='<div class="mut">'+esc(x.s)+' solved '+esc(fdt(x.t))+'</div>';});}
  if(sh.activity){h+='<h3 style="margin-top:12px">Study sessions</h3>';var ss=(sh.activity.sessions||[]);if(!ss.length)h+='<div class="mut">No sessions in the last 14 days.</div>';ss.forEach(function(x){var tm=x.t0&&x.t1?new Date(x.t0).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+' to '+new Date(x.t1).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'';h+='<div class="row sp" style="margin-top:3px"><span>'+esc(x.date)+(tm?' \u2022 '+tm:'')+'</span><span>'+esc(x.paper)+' \u2022 '+esc(x.min)+' min'+(x.chapter?' \u2022 <span class="mut">'+esc(x.chapter)+'</span>':'')+'</span></div>';});}
  return h+'</div>';
}

/* ---------- AI tutor (key stays on the server, in a Supabase Edge Function) ---------- */
ui.ai={q:'',mode:'ask',ctx:true,busy:false,ans:'',err:''};
function aiContext(P){
  var A=analyse(P),X=activeInfo(P,A),out=[LEVELS[P.level].name+', exam '+P.examDate];
  X.study.forEach(function(k){
    var lv=lastScore(P,k),nx=P.papers[k].ch.filter(function(x){return x.status!=='done';}).slice(0,3).map(function(x){return lblOf(x);});
    out.push(pfull(k)+(lv!==null?' last score '+Math.round(lv):'')+(nx.length?'; next: '+nx.join(', '):''));
  });
  var wk=weakChapters(P,X.study,5).map(function(x){return lblOf(x.ch)+' ('+x.why+')';});
  if(wk.length)out.push('Weak chapters: '+wk.join('; '));
  return out.join('\n').slice(0,1400);
}
var UC_GOAL=500;
function loadUc(){
  if(UCOUNT!==null||ui.ucBusy||!cloud.client)return;
  ui.ucBusy=true;
  cloud.client.rpc('user_count').then(function(r){var n=Number(r&&r.data);if(!r.error&&isFinite(n)&&n>=0){UCOUNT=n;renderKeep();}}).catch(function(){}).then(function(){ui.ucBusy=false;});
}
function isProUser(){
  return !!(AIOPEN||(cloud.user&&(cloud.isAdmin||cloud.isTeam||(cloud.pro&&cloud.pro.pro))));
}
function proPlanMeta(plan){
  if(plan==='attempt')return {k:'attempt',n:'Attempt Pass (6 Months)',p:249};
  if(plan==='annual')return {k:'annual',n:'Annual Master Pass (12 Months)',p:449};
  return {k:'monthly',n:'Pro Monthly',p:49};
}
function proCard(){
  if(!cloud.user)return '';
  var p=cloud.pro,h='<div class="card"><h3>\u2726 Studify Pro Pass</h3>';
  if(p&&p.pro){
    var expTxt=p.expires_at?('Valid till '+new Date(p.expires_at).toLocaleDateString('en-IN')):'Lifetime Free Access';
    h+='<div class="row sp"><div><span class="chip ok">\u2713 PRO ACTIVE</span> <b>'+esc(p.free_reason||proPlanMeta(p.plan).n)+'</b><div class="mut" style="margin-top:4px">'+esc(expTxt)+(p.note?' \u2022 '+esc(p.note):'')+'</div></div></div>';
    return h+'</div>';
  }
  var sel=ui.proPlan||'monthly',code=(ui.proCode!==undefined?ui.proCode:'');
  if(!code){try{code=localStorage.getItem('studify_ref')||'';}catch(e){}}
  var pm=proPlanMeta(sel),px=cloud.proPreview;
  if(!px||px.plan!==sel||px._code!==code){
    var dc=0,lbl='',uc=String(code||'').trim().toUpperCase();
    if(uc==='RANKER50'){dc=Math.round(pm.p*0.5);lbl='50% scholarship discount';}
    else if(uc==='FOUNDATION'){dc=10;lbl='Flat ₹10 OFF';}
    else if(/^[A-Z0-9]{4,10}$/.test(uc)){dc=Math.round(pm.p*0.2);lbl='20% Referral / Launch OFF (+7 days to friend)';}
    px={plan:sel,list_price:pm.p,discount:dc,final_price:Math.max(1,pm.p-dc),label:lbl,_code:uc};
  }
  h+='<div class="mut">Unlock AI Tutor (grounded in ICAI papers), Photo Homework Audit, Chapter Weightage Analytics & Priority PDF Vault. Admins & Special Category VIPs get this free.</div>';
  h+='<label>Choose Plan</label><select id="pro-plan" data-chg="proplan"><option value="monthly"'+(sel==='monthly'?' selected':'')+'>Pro Monthly — ₹49</option><option value="attempt"'+(sel==='attempt'?' selected':'')+'>Attempt Pass (6 Months) — ₹249</option><option value="annual"'+(sel==='annual'?' selected':'')+'>Annual Pass (12 Months) — ₹449</option></select>';
  h+='<label>Referral or Coupon Code (try CA20 or friend code for 20% OFF)</label><div class="row"><input type="text" id="pro-code" maxlength="10" value="'+esc(code)+'" placeholder="CODE" style="flex:1;text-transform:uppercase"><button class="btn sec sm" data-act="propreview">Apply Code</button></div>';
  if(px.discount>0)h+='<div class="chip ok" style="margin-top:6px">\u2713 '+esc(px.label)+' • Save ₹'+esc(px.discount)+'</div>';
  var upiLink='upi://pay?pa='+PAY_UPI+'&pn=Studify%20CA&am='+px.final_price+'&cu=INR&tn=Studify%20Pro';
  var qrs='';try{qrs=studifyQRSvg(upiLink,190);}catch(e){}
  h+='<div style="margin-top:10px;padding:10px;border:1px solid var(--bd);border-radius:10px;background:var(--bg)"><b>Pay ₹'+esc(px.final_price)+' via UPI</b>'+
    (qrs?'<div style="margin:10px 0;text-align:center"><div style="display:inline-block;background:#fff;padding:6px;border-radius:10px">'+qrs+'</div><div class="mut">Scan this QR with any UPI app (GPay, PhonePe, Paytm, FamPay, BHIM)</div></div>':'')+
    '<div class="mut">UPI ID: <b>'+PAY_UPI+'</b> • Amount: <b>₹'+esc(px.final_price)+'</b></div>'+
    '<div class="row" style="margin-top:6px"><button class="btn sec sm" data-act="copyupi">Copy UPI ID</button><a class="btn sec sm" href="'+upiLink+'" style="text-decoration:none">Open UPI App (phone)</a></div>'+
    '<div class="mut" style="margin-top:6px">On a laptop, "Open UPI App" does not work: scan the QR from your phone. If the app blocks the amount, copy the UPI ID and pay manually. Or WhatsApp +91 95097 07043.</div></div>';
  h+='<label>Enter 12-digit UPI Ref / UTR after payment</label><div class="row"><input type="text" id="pro-utr" maxlength="32" placeholder="UPI UTR / Transaction ID" style="flex:1"><button class="btn" data-act="proorder">Submit & Unlock</button></div>';
  return h+'</div>';
}
function viewAI(c){
  if(isProUser())return viewAIOpen(c);
  setTimeout(loadUc,0);
  var n=UCOUNT,h='<div class="card"><h3>\ud83d\udd12 AI tutor</h3><p>Unlock instantly with <b>Studify Pro</b> (from <b>₹49/mo</b> — ₹39 with Referral Code!) or wait until community free unlock crosses '+UC_GOAL+' users.</p>';
  if(n!==null){var pc=Math.min(100,Math.round(n/UC_GOAL*100));h+='<div class="mut">Community free unlock progress: <b>'+n+' / '+UC_GOAL+'</b></div><div style="height:10px;background:var(--bd);border-radius:6px;margin-top:6px;overflow:hidden"><div style="height:10px;width:'+pc+'%;background:var(--ac)"></div></div>';}
  h+='<div class="mut" style="margin-top:8px">Share with friends using your Referral Code for 20% discount + 7 bonus Pro days.</div></div>'+proCard();
  return h;
}
function viewAIOpen(c){
  if(!cloud.cfg||cloud.state==='off'||cloud.state==='nolib'||!cloud.user)return '<div class="card"><h3>AI tutor</h3><p>Sign in to your cloud account first (Settings → Cloud account). The AI runs on your own Supabase project, so no key is ever kept in this page.</p><button class="btn" data-act="tab" data-t="settings" data-s="acct">Go to Settings</button></div>';
  var a=ui.ai;
  var h='<div class="card"><h3>AI tutor</h3>'+(AIOPEN?'':'<div class="mut" style="color:var(--ac)">Admin preview: locked for other users until we cross '+UC_GOAL+'.</div>')+'<div class="mut">Ask a doubt, get a topic explained, or get 5 practice questions. Up to 30 a day. Answers can be wrong: check important points in ICAI material.</div>'+
   '<label>What do you want?</label><select id="ai-mode" data-chg="aimode"><option value="ask"'+(a.mode==='ask'?' selected':'')+'>Answer my doubt</option><option value="explain"'+(a.mode==='explain'?' selected':'')+'>Explain a topic</option><option value="quiz"'+(a.mode==='quiz'?' selected':'')+'>Give me practice questions</option><option value="plan"'+(a.mode==='plan'?' selected':'')+'>Suggest how to study this week</option><option value="papers"'+(a.mode==='papers'?' selected':'')+'>Answer from the past papers library (PYQ, MTP, RTP)</option><option value="material"'+(a.mode==='material'?' selected':'')+'>Answer only from text I paste (from my material)</option></select>'+
   (a.mode==='papers'?'<label>Subject</label><select data-chg="aisub">'+['FD1','FD2','FD3','FD4','IN1','IN2','IN3','IN4','IN5','IN6','FN1','FN2','FN3','FN4','FN5','FN6'].map(function(k){return '<option value="'+k+'"'+((a.sub||'FD1')===k?' selected':'')+'>'+esc(pfull(k))+'</option>';}).join('')+'</select><div class="mut">The AI reads the best matching parts of the papers (questions and answers) and answers only from them. Foundation and Inter.</div>':'')+
   (a.mode==='material'?'<label>Paste text from your study material (up to 6000 characters)</label><textarea id="ai-mat" maxlength="6000" style="min-height:140px" placeholder="Paste the paragraph / page from your book here">'+esc(a.mat||'')+'</textarea><div class="mut">The AI will use only this text. If the answer is not in it, it will say so.</div>':'')+
   '<label>Your question or topic</label><textarea id="ai-q" maxlength="2000" placeholder="Example: Explain AS 10 with a simple example">'+esc(a.q)+'</textarea>'+
   '<label style="display:flex;gap:6px;align-items:center;color:var(--tx)"><input type="checkbox" id="ai-ctx"'+(a.ctx?' checked':'')+'> Share my papers, last scores and next chapters with the AI (nothing else)</label>'+
   '<div style="margin-top:8px"><button class="btn" data-act="aiask"'+(a.busy?' disabled':'')+'>'+(a.busy?'Thinking…':'Ask')+'</button></div></div>';
  if(a.err)h+='<div class="card"><span class="chip bad">'+esc(a.err)+'</span></div>';
  if(a.ans)h+='<div class="card"><div style="white-space:pre-wrap;line-height:1.5">'+esc(a.ans)+'</div>'+(a.src&&a.src.length?'<div class="mut" style="margin-top:8px">Papers used: '+a.src.map(esc).join(' \u2022 ')+'</div>':'')+'</div>';
  return h;
}
var PIDX={};
var STOPW='the,and,for,are,was,were that,this,with from have has had not but you your what which when where who whom why how can could would should will shall may might into any all one two per its their them they then than also such these those been being does did done use used using explain give tell about between under over each other more most some very our out off own same too just only'.replace(/ /g,',').split(',');
function pTok(t){return String(t||'').toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g,' ').split(' ').filter(function(w){return w.length>2&&STOPW.indexOf(w)<0;});}
async function pLoad(k){
  if(PIDX[k])return PIDX[k];
  var r=await fetch(SBASE+'search/'+k+'.json',{cache:'no-cache'});if(!r.ok)throw new Error('Paper index not found. Upload search/'+k+'.json next to library.json.');
  var docs=await r.json(),chunks=[],df={};
  docs.forEach(function(d){d.c.forEach(function(c){var tk=pTok(c),seen={},tf={};tk.forEach(function(w){tf[w]=(tf[w]||0)+1;if(!seen[w]){seen[w]=1;df[w]=(df[w]||0)+1;}});chunks.push({t:d.t,c:c,tf:tf,low:c.toLowerCase()});});});
  PIDX[k]={chunks:chunks,df:df,n:chunks.length};return PIDX[k];
}
function pSearch(ix,q,max){
  var qt=pTok(q),qs=[];qt.forEach(function(w){if(qs.indexOf(w)<0)qs.push(w);});
  var bg=[];for(var i=0;i+1<qt.length;i++)bg.push(qt[i]+' '+qt[i+1]);
  var sc=ix.chunks.map(function(ch){
    var s=0;qs.forEach(function(w){var f=ch.tf[w];if(f)s+=Math.log(1+ix.n/(1+(ix.df[w]||0)))*(1+Math.log(f));});
    bg.forEach(function(b){if(ch.low.indexOf(b)>=0)s+=2.5;});
    return {ch:ch,s:s};
  }).filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s;});
  var out=[],per={};
  sc.forEach(function(x){if(out.length>=max)return;var n=per[x.ch.t]||0;if(n>=3)return;per[x.ch.t]=n+1;out.push(x.ch);});
  return out;
}
async function aiAsk(P){
  var a=ui.ai;a.mode=readv('ai-mode')||a.mode;a.q=readv('ai-q').trim();if(a.mode==='material')a.mat=readv('ai-mat');var cx=document.getElementById('ai-ctx');a.ctx=cx?cx.checked:a.ctx;
  if(!a.q){a.err='Type your question first';a.ans='';render();return;}
  if(a.mode==='material'&&!String(a.mat||'').trim()){a.err='Paste the text from your material first';a.ans='';render();return;}
  a.busy=true;a.err='';a.ans='';a.src=null;render();
  try{
    if(a.mode==='papers'){
      var ix=await pLoad(a.sub||'FD1'),hits=pSearch(ix,a.q,8);
      if(!hits.length)throw new Error('No matching part found in the papers. Try different words.');
      var mt='';hits.forEach(function(h){mt+='[Source: '+h.t+']\n'+h.c+'\n\n';});
      var rp=await cloud.client.functions.invoke('ai-tutor',{body:{lang:getLang(),mode:'material',question:a.q+'\n(Answer using only the paper extracts. Name the paper (the Source) for each point. The extracts may be questions, suggested answers or RTP/MTP text.)',context:'',material:mt.slice(0,9000)}});
      if(rp.error){var m2='The AI function is not reachable. Has it been deployed?';try{if(rp.error.context&&rp.error.context.json){var j2=await rp.error.context.json();if(j2&&j2.error)m2=j2.error;}}catch(e){}throw new Error(m2);}
      if(rp.data&&rp.data.error)throw new Error(rp.data.error);
      a.ans=(rp.data&&rp.data.answer)||'No answer came back.';
      var sn=[];hits.forEach(function(h){if(sn.indexOf(h.t)<0)sn.push(h.t);});a.src=sn;
      a.busy=false;render();return;
    }
    var r=await cloud.client.functions.invoke('ai-tutor',{body:{lang:getLang(),mode:a.mode,question:a.q,context:a.mode==='material'?'':(a.ctx?aiContext(P):''),material:a.mode==='material'?String(a.mat||'').slice(0,6000):''}});
    if(r.error){
      var msg='The AI function is not reachable. Has it been deployed? (see the setup guide)';
      try{var cx=r.error.context;if(cx){var st=cx.status;var tx=await cx.text();var j=null;try{j=JSON.parse(tx)}catch(e){}if(j&&j.error)msg=j.error;else msg='AI function error '+(st||'')+': '+String(tx||r.error.message||'').slice(0,200);}else if(r.error.message)msg+=' ['+r.error.message+']';}catch(e){msg='Could not reach the AI function (network or CORS). Detail: '+String((r.error&&(r.error.name+' '+r.error.message))||e).slice(0,120);}
      throw new Error(msg);
    }
    if(r.data&&r.data.error)throw new Error(r.data.error);
    a.ans=(r.data&&r.data.answer)||'No answer came back.';
  }catch(e){a.err=(e&&e.message)||'Something went wrong';}
  a.busy=false;render();
}

async function loadLB(){
  if(!cloud.client||!cloud.user)return;
  var rows=[],mp=shareProfile();
  if(mp){var ms=buildSummary(mp);rows.push({name:'You',h:ms.study_time.last7Hours,streak:ms.study_time.streakDays,me:true});}
  var acc=(cloud.links||[]).filter(function(l){return l.status==='accepted';}),me=cloud.user.id;
  for(var i=0;i<acc.length;i++){
    var l=acc[i],other=l.requester===me?l.invitee_email:l.requester_email;
    try{var r=await rpc('get_partner_summary',{p_link:l.id});var st=r&&r.shared&&r.shared.study_time;rows.push({name:(r&&r.name)||other,h:st?st.last7Hours:null,streak:st?st.streakDays:null});}
    catch(e){rows.push({name:other,h:null,streak:null});}
  }
  rows.sort(function(a,b){return (b.h===null?-1:b.h)-(a.h===null?-1:a.h);});
  cloud.lb=rows;render();
}
var REGIONS={CRO:'Central',ERO:'Eastern',NRO:'Northern',SRO:'Southern',WRO:'Western'};
function regNorm(x){return String(x||'').toUpperCase().replace(/\s+/g,'');}
function idConfig(cid){
  if(cid==='gov') return {
    org:'Exam Authority / Commission',label:'Gov Exam Roll / Application Number',placeholder:'UPSC20248192',nameLabel:'Name as on Admit Card / Application',
    hint:'Enter your official Roll Number or Application Number for UPSC, RAS, CDS, NDA, REET, SSC or Banking.',
    validate:function(x){return /^[A-Z0-9\-\/]{4,20}$/.test(regNorm(x));},
    formatHint:'Enter 4-20 character Roll / Application Number (e.g. UPSC20248192)'
  };
  if(cid==='med_eng') return {
    org:'NTA / Exam Authority',label:'NEET / JEE Application / Roll Number',placeholder:'240410842910',nameLabel:'Name as on NTA Admit Card',
    hint:'Enter your 10-14 digit NEET or JEE application number or roll number.',
    validate:function(x){return /^[A-Z0-9\-\/]{6,16}$/.test(regNorm(x));},
    formatHint:'Enter 6-16 character Application / Roll Number'
  };
  if(cid==='cs') return {
    org:'ICSI',label:'ICSI Registration Number',placeholder:'110058291',nameLabel:'Name as on ICSI Admit Card / ID',
    hint:'Enter your 7-14 character ICSI student registration number.',
    validate:function(x){return /^[A-Z0-9]{7,14}$/.test(regNorm(x));},
    formatHint:'Wrong format. Enter 7-14 digit/alphanumeric ICSI Reg No (e.g. 110058291)'
  };
  if(cid==='cma') return {
    org:'ICMAI',label:'ICMAI Registration Number',placeholder:'02192004561',nameLabel:'Name as on ICMAI Admit Card / ID',
    hint:'Enter your 7-14 character ICMAI student registration number.',
    validate:function(x){return /^[A-Z0-9]{7,14}$/.test(regNorm(x));},
    formatHint:'Wrong format. Enter 7-14 digit/alphanumeric ICMAI Reg No (e.g. 02192004561)'
  };
  if(cid==='school') return {
    org:'School / Board',label:'School / Board Roll Number',placeholder:'RBSE24',nameLabel:'Student name as on School / Board Record',
    hint:'Write your board or school short name, then your roll number, with no space. RBSE + roll = RBSE24. CBSE + roll = CBSE24. ICSE + roll = ICSE24. School without a board: school letters + roll.',
    validate:function(x){return /^[A-Z0-9\-\/\.]{1,25}$/.test(regNorm(x));},
    formatHint:'Write board letters + roll number, no space. Example: RBSE24 or CBSE24.'
  };
  if(cid==='college') return {
    org:'University / College',label:'University Roll / Enrollment Number',placeholder:'RUCC24',nameLabel:'Name as on College / University ID',
    hint:'Write university letters + college letters + roll number, no space. Rajasthan University Commerce College = RUCC, so RUCC24.',
    validate:function(x){return /^[A-Z0-9\-\/\.]{1,25}$/.test(regNorm(x));},
    formatHint:'Write university letters + college letters + roll number. Example: RUCC24.'
  };
  return {
    org:'ICAI',label:'ICAI Registration Number',placeholder:'CROXXXXXXX',nameLabel:'Name as on your ICAI ID',
    hint:'Start with your region: CRO = Central, ERO = Eastern, NRO = Northern, SRO = Southern, WRO = Western. Then your digits. Example: SROXXXXXXX. Never type your ICAI password anywhere in this app.',
    validate:function(x){return /^[A-Z]{3}[0-9]{6,8}$/.test(regNorm(x));},
    formatHint:'Wrong format. Region letters + digits. CRO = Central, ERO = Eastern, NRO = Northern, SRO = Southern, WRO = Western. Example: CROXXXXXXX'
  };
}
function activeIdConfig(){
  var P0=cur();var cid=P0?(courseOf(P0)||{}).id:(ui.course||'ca');
  return idConfig(cid);
}
function regOk(x,cid){
  var cfg=cid?idConfig(cid):activeIdConfig();
  return cfg.validate(x);
}
function siteUrl(){return 'https://studify.studifyca-official.workers.dev/';}
function copyOut(tx,okMsg){
  var fb=function(){try{var ta=document.createElement('textarea');ta.value=tx;ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.focus();ta.select();var ok=document.execCommand('copy');ta.remove();if(ok){toast(okMsg);return;}}catch(e){}
    try{window.open('https://wa.me/?text='+encodeURIComponent(tx),'_blank');}catch(e){}toast('Open WhatsApp and send');};
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(tx).then(function(){toast(okMsg);},fb);return;}}catch(e){}
  fb();
}
function shareOut(tx,okMsg){
  okMsg=okMsg||'Link copied. Paste it in WhatsApp.';
  if(navigator.share&&/Android|iPhone|iPad/i.test(navigator.userAgent)){navigator.share({title:'Studify CA',text:tx}).catch(function(e){if(!e||e.name!=='AbortError'){ui.shareSheet={tx:tx,ok:okMsg};render();}});return;}
  ui.shareSheet={tx:tx,ok:okMsg};render();
}
var MS_IDX=[
 ['Today / Dashboard','home today streak momentum start study timer','today',''],
 ['Study notes (AI)','notes ai notes chapter flowchart quiz learn','nt',''],
 ['Subjects & Syllabus','papers syllabus subjects chapter progress confidence','papers',''],
 ['Study plan','plan roadmap countdown schedule','plan',''],
 ['Results','results marks exam result attempt','results',''],
 ['Daily homework','homework hw daily practice','hw','',1],
 ['MCQ practice / Past papers','practice mcq mtp rtp past papers test pt','pt','',1],
 ['Quick revision','quick revision qr revise','qr','',1],
 ['Starred questions','star starred bookmarks','star','',1],
 ['Repeat / revision list','repeat revision spaced 1-2-7','rep','',1],
 ['Exam guide / trends','exam guide trends weightage','guide','',1],
 ['Calculator','calculator calc','calc','',1],
 ['Video notes','video youtube notes yt','yt','',1],
 ['Official material / portal','icai material portal hub official study material','icai',''],
 ['AI Tutor','ai tutor doubt solver chat ask','ai',''],
 ['Study log','log history sessions','log',''],
 ['Partner','partner study buddy friend group leaderboard','partner',''],
 ['Buddy Lock','buddy lock partner code block phone lock','partner',''],
 ['Settings: Profile','settings profile name level exam date daily hours groups','settings','gen'],
 ['Settings: Reminders','reminder notification alarm calendar daily reminder','settings','rem'],
 ['Settings: Account / sign in','account login sign in google password reset email roll number registration id logout','settings','acct'],
 ['Help & feedback','help support report bug feedback faq','settings','help'],
 ['Upgrade to Pro / UPI payment','pro upgrade pay upi qr premium price subscription','settings','acct'],
 ['Share the app','share app link invite whatsapp','settings','gen'],
 ['Switch course / stream','switch course stream ca cs cma neet jee school college','act:opencourseswitcher',''],
 ['Switch level / stage','switch level stage foundation inter final class','act:openlevelmodal',''],
 ['Bugs & QA (admin)','bugs qa admin errors reports','settings','bugs'],
 ['Master sync (admin)','master sync update cloud config','settings','gen']
];
function msResults(q,P){
  var ws=String(q||'').toLowerCase().split(/\s+/).filter(Boolean);if(!ws.length)return [];
  var ca=courseOf(P).id==='ca',out=[];
  MS_IDX.forEach(function(x){if(x[4]&&!ca)return;var hay=(x[0]+' '+x[1]).toLowerCase();
    if(ws.every(function(w){return hay.indexOf(w)>=0;}))out.push({l:x[0],t:x[2],s:x[3],i:'\ud83d\udd0e'});});
  var n=ntSt();ntLoad();
  (n.idx||[]).forEach(function(x){if(out.length>=14||!ntMine(P,x))return;var hay=(x.paper+' '+x.chapter+' '+x.unit).toLowerCase();
    if(ws.every(function(w){return hay.indexOf(w)>=0;}))out.push({l:'Notes: '+x.unit,sub:x.paper,nid:x.id,i:'\ud83e\udde0'});});
  return out.slice(0,14);
}
function msList(q,P){
  var r=msResults(q,P);ui.msearch.r=r;
  if(!String(q||'').trim())return '<div class="mut" style="padding:8px 2px">Type a feature, tab, setting or chapter name. Example: reminder, upi, buddy lock, share, notes.</div>';
  if(!r.length)return '<div class="mut" style="padding:8px 2px">Nothing found. Try another word.</div>';
  return r.map(function(x,i){return '<button class="btn sec" data-act="msgo" data-i="'+i+'" style="width:100%;text-align:left;margin-bottom:6px">'+x.i+' '+esc(x.l)+(x.sub?'<div class="mut">'+esc(x.sub)+'</div>':'')+'</button>';}).join('');
}
function msModal(P){
  return '<div class="ov" onclick="if(event.target===this)act(\'msclose\')"><div class="modal" style="max-width:460px;border-radius:20px;padding:16px 18px;background:var(--card);color:var(--fg,inherit)">'+
   '<div class="row sp" style="margin-bottom:8px"><b style="font-size:17px">\ud83d\udd0d Search Studify</b><button class="btn sec sm" data-act="msclose">\u2715</button></div>'+
   '<input type="text" id="ms-q" placeholder="Search feature, setting or chapter..." autocomplete="off" value="'+esc(ui.msearch.q||'')+'">'+
   '<div id="ms-res" style="margin-top:10px;max-height:55vh;overflow:auto">'+msList(ui.msearch.q,P)+'</div></div></div>';
}
function shareSheetModal(){
  var sh=ui.shareSheet,t=encodeURIComponent(sh.tx),u=encodeURIComponent(siteUrl());
  var apps=[['WhatsApp','#25D366','https://wa.me/?text='+t],['Telegram','#2AABEE','https://t.me/share/url?url='+u+'&text='+encodeURIComponent(sh.tx.replace(siteUrl(),'').trim())],['Email','#6b7280','mailto:?subject='+encodeURIComponent('Studify: free study planner')+'&body='+t],['SMS','#16a34a','sms:?body='+t],['X / Twitter','#111827','https://twitter.com/intent/tweet?text='+t],['Facebook','#1877F2','https://www.facebook.com/sharer/sharer.php?u='+u]];
  var g=apps.map(function(x){return '<a href="'+esc(x[2])+'" target="_blank" rel="noopener" data-act="sharedone" style="text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:12px;color:var(--tx)"><span style="width:46px;height:46px;border-radius:50%;background:'+x[1]+';display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px">'+esc(x[0].charAt(0))+'</span><span style="font-size:12px">'+esc(x[0])+'</span></a>';}).join('');
  g+='<button type="button" data-act="sharecopy" style="background:none;border:0;cursor:pointer;font:inherit;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:12px;color:var(--tx)"><span style="width:46px;height:46px;border-radius:50%;background:var(--ac);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px">\u2398</span><span style="font-size:12px">Copy</span></button>';
  return '<div class="ov" onclick="if(event.target===this)act(\'sharedone\')"><div class="modal" style="max-width:440px;border-radius:20px;padding:18px 20px;background:var(--card);color:var(--tx)">'+
    '<div class="row sp" style="margin-bottom:10px"><b style="font-size:18px">Share Studify</b><button class="btn sec sm" data-act="sharedone">\u2715</button></div>'+
    '<div class="mut" style="white-space:pre-wrap;margin-bottom:10px;max-height:110px;overflow:auto">'+esc(sh.tx)+'</div>'+
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">'+g+'</div></div></div>';
}
function regRegion(x){var r=REGIONS[regNorm(x).slice(0,3)];return r?r+' region':'';}
async function loadIcai(){
  try{var r=await cloud.client.rpc('my_icai_id');if(r.error){cloud.icaiLoaded=false;return;}cloud.icai=r.data||null;cloud.icaiLoaded=true;}catch(e){cloud.icaiLoaded=false;}
}
async function loadAdmin(){
  if(!cloud.client||(!cloud.isAdmin&&!cloud.isTeam))return;
  try{
    if(cloud.isAdmin){
      var a=await cloud.client.rpc('admin_ids',{p_status:'pending'});cloud.aIds=(a&&a.data)||[];
      var t=await cloud.client.rpc('admin_stats');cloud.aStats=(t&&t.data&&t.data.users!==undefined)?t.data:null;
      var p=await cloud.client.rpc('admin_papers');cloud.aPapers=(p&&p.data)||[];
      var al=await cloud.client.rpc('admin_list');cloud.aAdmins=(al&&al.data)||[];
      var fb=await cloud.client.rpc('admin_feedback',{p_status:'new'});cloud.aFb=Array.isArray(fb&&fb.data)?fb.data:[];
      try{var pl=await cloud.client.rpc('admin_pro_list');cloud.aPros=Array.isArray(pl&&pl.data)?pl.data:[];}catch(e){cloud.aPros=[];}
      try{var po=await cloud.client.rpc('admin_pro_orders');cloud.aProOrders=Array.isArray(po&&po.data)?po.data:[];}catch(e){cloud.aProOrders=[];}
      await loadPdfs();
    }
    try{var tl=await cloud.client.rpc('team_list');cloud.aTeam=Array.isArray(tl&&tl.data)?tl.data:[];}catch(e){cloud.aTeam=[];}
    try{var bl=await cloud.client.rpc('admin_bug_list');cloud.aBugs=Array.isArray(bl&&bl.data)?bl.data:[];}catch(e){cloud.aBugs=[];}
  }catch(e){}
}
function idBanner(){
  if(!cloud.user||!cloud.icaiLoaded||cloud.icai)return '';
  var cfg=activeIdConfig();
  return '<div class="card" style="border-color:var(--ac)"><b>Add your '+esc(cfg.label)+'</b><div class="mut">One number = one account. Needed for Partner, groups and the leaderboard.</div><div style="margin-top:8px"><button class="btn sm" data-act="tab" data-t="settings" data-s="acct">Add it now</button></div></div>';
}
function idCard(){
  if(!cloud.user)return '';
  var cfg=activeIdConfig();
  var i=cloud.icai,h='<div class="card"><h3>'+esc(cfg.label)+'</h3>';
  if(!cloud.icaiLoaded)return h+'<div class="mut">Not available right now. Try again later.</div></div>';
  if(i){
    var rg=regRegion(i.reg_no);
    h+='<div><b>'+esc(i.reg_no)+'</b>'+(rg?' <span class="mut">'+esc(rg)+'</span>':'')+' '+(i.status==='verified'?'<span class="chip ok">\u2713 Verified</span>':'<span class="chip">Waiting for admin to verify</span>')+'</div>';
    if(i.name)h+='<div class="mut">'+esc(i.name)+'</div>';
    if(i.status!=='verified')h+='<div class="mut" style="margin-top:6px">You can use the app while you wait. Send the admin a screenshot of your '+esc(cfg.org)+' student ID or admit card (without passwords) to get verified faster.</div>'+(ui.idEdit?'':'<div style="margin-top:8px"><button class="btn sec sm" data-act="idedit">Change number</button></div>');
  }
  if(!i||ui.idEdit){
    h+='<label>'+esc(cfg.label)+'</label><input type="text" id="id-reg" maxlength="25" placeholder="'+esc(cfg.placeholder)+'" value="'+esc(ui.idReg||'')+'" style="text-transform:uppercase">'+
       '<label>'+esc(cfg.nameLabel)+'</label><input type="text" id="id-name" maxlength="80" value="'+esc(ui.idName||'')+'">'+
       (ui.idMsg?'<div class="warnbox" style="margin-top:8px">'+esc(ui.idMsg)+'</div>':'')+
       '<div style="margin-top:8px"><button class="btn" data-act="idsave">Save</button></div>';
  }
  h+='<div class="mut" style="margin-top:8px">One number works for one account only. Never type your passwords anywhere in this app. It never asks for them.</div>';
  return h+'</div>';
}
function lbCard(){
  var h='<div class="card"><div class="row sp"><h3>Partners: last 7 days</h3><button class="btn sec sm" data-act="lb">'+(cloud.lb?'Refresh':'Show')+'</button></div>';
  if(!cloud.lb)return h+'<div class="mut">Compares study hours with everyone connected to you who has switched on “Study time and streaks”.</div></div>';
  cloud.lb.forEach(function(r,i){h+='<div class="row sp" style="margin-top:6px"><span>'+(i+1)+'. '+esc(r.name)+(r.me?' (you)':'')+'</span><span>'+(r.h===null?'<span class="mut">not sharing</span>':'<b>'+esc(r.h)+' h</b> <span class="mut">streak '+esc(r.streak)+'</span>')+'</span></div>';});
  return h+'</div>';
}
/* ===== v1: buddy lock, global leaderboard, referral, first-day hint ===== */
function blHash(c){var q='studify|'+c,h=5381;for(var i=0;i<q.length;i++)h=((h<<5)+h+q.charCodeAt(i))>>>0;return 'b'+h.toString(36);}
function blBlock(o){
  var h='<div><h3>🔒 Buddy Lock</h3>';
  if(!cloud.user)return h+'<div class="mut">Sign in to use Buddy Lock. Your friend sets the lock, so you cannot remove it yourself.</div></div>';
  if(o.lock)h+='<div class="mut">ON. Strict focus cannot be switched off until your buddy'+(ui.blBuddy?' ('+esc(ui.blBuddy)+')':'')+' tells you the 4-digit code. The code is in their Partner tab.</div><div class="row" style="margin-top:6px"><input type="password" inputmode="numeric" id="bl-code" maxlength="4" placeholder="Code from buddy" style="width:150px"><button class="btn sec sm" data-act="blopen">Remove lock</button></div>';
  else h+='<div class="mut">Type your partner’s email. The app makes a secret 4-digit code and shows it only in your partner’s Partner tab. You cannot see it or remove the lock without them.</div><div class="row" style="margin-top:6px"><input type="email" id="bl-mail" placeholder="Partner email" style="width:220px"><button class="btn sm" data-act="blset">Turn on lock</button></div>';
  return h+'</div>';
}
function blSync(){
  if(!cloud.user)return Promise.resolve();
  return rpc('buddy_lock_status',{}).then(function(r){
    var o=tmOpts(),on=!!(r&&r.active);ui.blBuddy=on?r.buddy:'';
    if(on&&!o.lock){o.lock='srv';o.strict=true;tmOptSave(o);}
    else if(!on&&o.lock){o.lock='';tmOptSave(o);}
    return rpc('buddy_lock_codes',{});
  }).then(function(c){ui.blCodes=c||[];}).catch(function(){});
}
function blCodesCard(){
  var L=ui.blCodes||[];if(!L.length)return '';
  var h='<div class="card"><h3>🔒 Buddy Lock codes</h3><div class="mut">These friends asked you to hold their lock. Give the code only when they really need to unlock.</div>';
  L.forEach(function(x){h+='<div class="row" style="margin-top:8px;align-items:center"><div style="flex:1"><b>'+esc(x.owner_email)+'</b><br>Code: <b style="font-size:22px;letter-spacing:4px">'+esc(x.code)+'</b></div><button class="btn sec sm" data-act="blrel" data-e="'+esc(x.owner_email)+'">Release</button></div>';});
  return h+'</div>';
}
var PTIME={morning:'Morning',afternoon:'Afternoon',evening:'Evening',night:'Night'};
function fhint(P){
  if(P.sessions&&P.sessions.length)return '';
  return '<div class="mut" style="margin-bottom:8px">🔥 Day 1: study for 25 minutes to start your streak.'+(P.prefTime&&PTIME[P.prefTime]?' Your best time: '+esc(PTIME[P.prefTime])+'.':'')+'</div>';
}
var LBP=[['day','Today'],['week','This week'],['month','This month'],['all','All time']];
function lbFmt(m){m=Number(m)||0;return Math.floor(m/60)+'h '+('0'+(m%60)).slice(-2)+'m';}
function lbSessDays(){
  var mp=shareProfile(),d={};if(!mp)return [];
  (mp.sessions||[]).forEach(function(x){if(x&&x.date)d[x.date]=(d[x.date]||0)+(Number(x.min)||0);});
  var from=iso(addDays(today(),-400));
  return Object.keys(d).filter(function(k){return k>=from;}).map(function(k){return {d:k,m:Math.round(d[k])};});
}
async function lbSync(){try{if(!cloud.user)return;var a=lbSessDays();if(!a.length)return;await rpc('lb_sync',{p_days:a});}catch(e){}}
async function loadLB2(){
  if(!cloud.client||!cloud.user)return;
  ui.lbp=ui.lbp||'week';ui.lbs=ui.lbs||'global';
  try{await lbSync();var r=await rpc('lb_board',{p_period:ui.lbp,p_scope:ui.lbs});cloud.lb2=r||{joined:false};}
  catch(e){cloud.lb2={joined:false,err:true,msg:String((e&&e.message)||e||'').slice(0,160)};}
  render();
}
function lbCard2(){
  var L=cloud.lb2,h='<div class="card"><div class="row sp"><h3>🏆 Leaderboard</h3>'+(L&&L.joined?'<button class="btn sec sm" data-act="lb2">Refresh</button>':'')+'</div>';
  if(!L)return h+'<div class="mut">See how your study time compares with other students and with your partners.</div><div style="margin-top:8px"><button class="btn" data-act="lb2">Show leaderboard</button></div></div>';
  if(L.err)return h+'<div class="warnbox">Could not load the leaderboard.'+(L.msg?'<br><span class="mut">Reason: '+esc(L.msg)+'</span>':'')+'</div><div style="margin-top:8px"><button class="btn sec sm" data-act="lb2">Try again</button></div></div>';
  if(!L.joined){
    var mp=shareProfile(),nn=ui.lbNick!==undefined?ui.lbNick:String((mp&&mp.name)||'').split(' ')[0];
    return h+'<div class="mut">Join to see your rank. Everyone sees only your <b>nickname</b>, study time and streak. Never your real name, email, chapters or marks. You can leave any time.</div><label>Nickname (2 to 20 characters)</label><input type="text" id="lb-nick" maxlength="20" value="'+esc(nn)+'"><div style="margin-top:8px"><button class="btn" data-act="lbjoin">Join leaderboard</button></div></div>';
  }
  var sc=ui.lbs||'global',pr=ui.lbp||'week';
  h+='<div class="row" style="margin:6px 0">'+[['global','Global'],['friends','Friends']].map(function(x){return '<button class="btn '+(sc===x[0]?'':'sec')+' sm" data-act="lbs" data-ls="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>';
  h+='<div class="row" style="margin:6px 0">'+LBP.map(function(x){return '<button class="btn '+(pr===x[0]?'':'sec')+' sm" data-act="lbp" data-lp="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>';
  var rows=L.rows||[];
  if(!rows.length)h+='<div class="mut" style="margin:10px 0">'+(sc==='friends'?'None of your partners has studied in this period, or they have not joined yet.':'Nobody has logged study time in this period yet. Be the first.')+'</div>';
  else{
    var med=['🥇','🥈','🥉'];
    h+='<div class="row" style="align-items:flex-end;gap:8px;margin:10px 0;flex-wrap:nowrap">'+[1,0,2].filter(function(i){return rows[i];}).map(function(i){var r=rows[i];
      return '<div style="flex:1;min-width:0;text-align:center;padding:'+(i===0?'14px':'8px')+' 4px;border:1px solid '+(r.me?'var(--ac)':'var(--bd)')+';border-radius:12px"><div style="font-size:'+(i===0?28:22)+'px">'+med[i]+'</div><div style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(r.nick)+'</div><div>'+esc(lbFmt(r.m))+'</div><div class="mut">🔥 '+esc(r.s)+'</div></div>';}).join('')+'</div>';
    rows.slice(3).forEach(function(r){h+='<div class="row sp"'+(r.me?' id="lb-me"':'')+' style="margin-top:6px;padding:4px 6px;border-radius:8px'+(r.me?';background:var(--bg2,rgba(99,102,241,.12))':'')+'"><span>'+esc(r.rk)+'. '+esc(r.nick)+(r.me?' (you)':'')+'</span><span><b>'+esc(lbFmt(r.m))+'</b> <span class="mut">🔥 '+esc(r.s)+'</span></span></div>';});
    if(rows.slice(0,3).some(function(r){return r.me;}))h=h.replace('<div class="row" style="align-items:flex-end','<div id="lb-me" class="row" style="align-items:flex-end');
  }
  if(L.me)h+='<div class="card" style="border-color:var(--ac);margin-top:10px"><div class="row sp"><span>Your rank <b>#'+esc(L.me.rk)+'</b> of '+esc(L.me.n)+'</span><span><b>'+esc(lbFmt(L.me.m))+'</b> <span class="mut">🔥 '+esc(L.me.s)+'</span></span></div><button class="btn sec sm" style="margin-top:6px" data-act="lbfind">Find me</button></div>';
  else h+='<div class="mut" style="margin-top:10px">You have no study time in this period yet. Run the study timer to appear here.</div>';
  h+='<div class="mut" style="margin-top:8px">Time comes from your study timer and logged sessions. <button class="btn sec sm" data-act="lbleave">Leave leaderboard</button></div>';
  return h+'</div>';
}
async function loadRef(){try{cloud.ref=await rpc('ref_my');if(!cloud.ref)cloud.ref={err:true};}catch(e){cloud.ref={err:true,msg:String((e&&e.message)||e||'').slice(0,160)};}render();}
function refCard(){
  if(!cloud.user)return '';
  var R=cloud.ref,h='<div class="card"><h3>🎁 Refer a friend</h3>';
  if(!R)return h+'<div class="mut">Share your code with a friend. When they enter it, you both earn 7 days of premium. The days are credited now and used when paid plans start.</div><div style="margin-top:8px"><button class="btn" data-act="refload">Show my code</button></div></div>';
  if(R.err)return h+'<div class="warnbox">Could not load.'+(R.msg?'<br><span class="mut">Reason: '+esc(R.msg)+'</span>':'')+'</div><div style="margin-top:8px"><button class="btn sec sm" data-act="refload">Try again</button></div></div>';
  h+='<div class="row sp"><div><div class="mut">Your code</div><b style="font-size:22px;letter-spacing:3px">'+esc(R.code)+'</b></div><button class="btn sm" data-act="refshare">Share</button></div>';
  h+='<div class="mut" style="margin-top:6px">Friends joined: <b>'+esc(R.count)+'</b> • Premium days earned: <b>'+esc(R.days)+'</b></div>';
  if(!R.used){var pre='';try{pre=localStorage.getItem('studify_ref')||'';}catch(e){}h+='<label>Got a friend’s code?</label><div class="row"><input type="text" id="ref-in" maxlength="8" placeholder="CODE" value="'+esc(pre)+'" style="flex:1;text-transform:uppercase"><button class="btn" data-act="refgo">Apply</button></div>';}
  else h+='<div class="mut" style="margin-top:6px">You already used a friend’s code. Your 7 days are credited.</div>';
  return h+'</div>';
}
/* ===== v1: subject hours split, R1/R2/R3 matrix, rapid-fire MCQ ===== */
function hoursSplitCard(P){
  var t=iso(today()),ws=weekStart(today()),a=iso(ws),b=iso(addDays(ws,6)),day={},wk={},dT=0,wT=0;
  (P.sessions||[]).forEach(function(x){var m=Number(x.min)||0;if(x.date===t){day[x.paper]=(day[x.paper]||0)+m;dT+=m;}if(x.date>=a&&x.date<=b){wk[x.paper]=(wk[x.paper]||0)+m;wT+=m;}});
  function blk(map,tot,lbl){
    var ks=Object.keys(map).sort(function(x,y){return map[y]-map[x];});
    if(!ks.length)return '<div class="mut" style="margin:6px 0">'+lbl+': no study time logged yet.</div>';
    return '<div style="margin-top:8px"><b>'+lbl+'</b> <span class="mut">'+(Math.round(tot/6)/10)+' h</span></div>'+ks.map(function(k){var pc=Math.round(map[k]/tot*100);
      return '<div class="row sp" style="margin-top:4px"><span>'+esc(k==='other'||!k?'Other':pfull(k))+'</span><span><b>'+(Math.round(map[k]/6)/10)+' h</b> <span class="mut">'+pc+'%</span></span></div>'+bar(pc);}).join('');
  }
  return '<div class="card"><h3>Where your time went</h3>'+blk(day,dT,'Today')+blk(wk,wT,'This week')+'</div>';
}
function revMatrixCard(P){
  var rows=[];
  Object.keys(P.papers||{}).forEach(function(k){
    var chs=P.papers[k].ch||[];if(!chs.length)return;
    var done=chs.filter(function(c){return c.status==='done';}).length,r=[0,1,2].map(function(i){
      var tot=0,dn=0;chs.forEach(function(c){var rv=(c.revs||[]).slice().sort(function(x,y){return x.due<y.due?-1:1;});if(rv.length>i){tot++;if(rv[i].done)dn++;}});
      return {t:tot,d:dn,p:tot?Math.round(dn/tot*100):-1};});
    rows.push({k:k,c:Math.round(done/chs.length*100),r:r});
  });
  if(!rows.length)return '';
  var h='<h2>Revision matrix</h2><div class="card scroll"><div class="mut">For every paper: how much of the course is done, and how many of your finished chapters have completed Revision 1, 2 and 3.</div><table style="margin-top:8px"><tr><th>Paper</th><th>Course</th><th>R1</th><th>R2</th><th>R3</th></tr>';
  rows.forEach(function(x){h+='<tr><td>'+esc(pfull(x.k))+'</td><td><b>'+x.c+'%</b>'+bar(x.c)+'</td>'+x.r.map(function(r){return '<td>'+(r.p<0?'<span class="mut">–</span>':'<b>'+r.p+'%</b><div class="mut">'+r.d+'/'+r.t+'</div>'+bar(r.p))+'</td>';}).join('')+'</tr>';});
  return h+'</table></div>';
}
function rfTick(){
  var q=ui.mq;if(!q||!q.rapid||q.done||!q.list||q.i>=q.list.length||ui.tab!=='icai')return;
  var left=60-Math.floor((Date.now()-q.t0)/1000),e=document.getElementById('mq-tm');
  if(e){e.textContent='⏱ '+Math.max(0,left)+' s';e.style.color=left<=10?'var(--bad,#c0392b)':'';}
  if(left<=0){q.done=true;q.sel=-1;q.to=(q.to||0)+1;q.times.push(60);renderKeep();}
}
function viewPartner(c){
  var cfg=activeIdConfig();
  if(cloud.user&&cloud.icaiLoaded&&!cloud.icai)return '<div class="card"><h3>Partner</h3><p>First add your '+esc(cfg.label)+'. One number = one account.</p></div>'+idCard();
  if(!cloud.cfg||cloud.state==='off')return '<div class="card"><h3>Partner</h3><p>Partner features need the free cloud account. Setting it up takes about 10 minutes, once.</p><button class="btn" data-act="tab" data-t="settings" data-s="acct">Open cloud setup</button></div>';
  if(cloud.state==='nolib')return '<div class="card"><h3>Partner</h3><p>The cloud library could not load. Check your internet and reload the page.</p></div>';
  if(!cloud.user)return '<div class="card"><h3>Partner</h3><p>Sign in first (Settings → Cloud account).</p><button class="btn" data-act="tab" data-t="settings" data-s="acct">Go to Settings</button></div>';
  var me=cloud.user.id,myMail=String(cloud.user.email||'').toLowerCase();
  var po=S.profiles.map(function(p){var sel=shareProfile();return '<option value="'+esc(p.id)+'"'+(sel&&sel.id===p.id?' selected':'')+'>'+esc(p.name)+' • '+esc(LEVELS[p.level].name)+'</option>';}).join('');
  var h=blCodesCard()+'<div class="card">'+blBlock(tmOpts())+'</div><div class="card"><h3>Profile you share with your partner</h3><select data-chg="shareprof">'+po+'</select><div class="mut" style="margin-top:6px">Your partner only sees what you switch on for her below. Notes, mistakes, pending work and anything private are never shared.</div></div>';
  var secGrp=groupCard(),secLb=lbCard2()+lbCard();h+=nudgeAllowCard();
  h+='<div class="card"><h3>Invite a partner or friend</h3><div class="row"><input type="text" id="pt-email" placeholder="partner@email.com" style="flex:1;min-width:180px"><button class="btn" data-act="invite">Send invite</button></div><div class="mut" style="margin-top:6px">They need their own account (same app link). The invite shows up in their Partner tab.</div></div>';
  var live=cloud.links.filter(function(l){return l.status==='pending'||l.status==='accepted';});
  if(!live.length)h+='<div class="card mut">No connections yet.</div>';
  live.forEach(function(l){
    var mine=l.requester===me,other=mine?l.invitee_email:l.requester_email;
    if(l.status==='pending'){
      if(mine)h+='<div class="card"><div class="row sp"><div><b>'+esc(other)+'</b><div class="mut">Invitation sent, waiting for a reply</div></div><button class="btn danger sm" data-act="revoke" data-l="'+esc(l.id)+'">Cancel</button></div></div>';
      else h+='<div class="card"><div><b>'+esc(other)+'</b> invited you to connect.</div><div class="mut">If you accept, you can each choose what to share. Nothing is shared until you switch it on.</div><div class="row" style="margin-top:10px"><button class="btn" data-act="respond" data-l="'+esc(l.id)+'" data-ok="1">Accept</button><button class="btn sec" data-act="respond" data-l="'+esc(l.id)+'" data-ok="0">Decline</button></div></div>';
      return;
    }
    var pf=cloud.prefs[l.id]||{};
    h+='<div class="card"><div class="row sp"><div><h3>'+esc(other)+'</h3><span class="chip ok">Connected</span></div><button class="btn danger sm" data-act="revoke" data-l="'+esc(l.id)+'">Disconnect</button></div>';
    h+='<h3 style="margin-top:14px">What you share with them</h3><div class="mut">All switches start OFF. You can change or remove them any time.</div><div class="opt" style="margin-top:8px">'+
      PREFS.map(function(p){return '<label><input type="checkbox" data-chg="pref" data-l="'+esc(l.id)+'" data-f="'+p[0]+'"'+(pf[p[0]]?' checked':'')+'> '+p[1]+'</label>';}).join('')+'</div>';
    var psx=cloud.psums&&cloud.psums[l.id];
    var anyOn=PREFS.some(function(p){return pf[p[0]];});
    h+='<div class="row" style="margin-top:10px">'+(anyOn?'<button class="btn sec sm" data-act="shareall" data-l="'+esc(l.id)+'" data-on="0">Stop sharing everything</button>':'<button class="btn" data-act="shareall" data-l="'+esc(l.id)+'" data-on="1">Share my progress with them</button>')+'<button class="btn sec sm" data-act="viewp" data-l="'+esc(l.id)+'">Refresh</button></div>';
    if(!anyOn)h+='<div class="mut" style="margin-top:6px">You are not sharing anything right now, so they cannot see your progress.</div>';
    h+=psx?renderSummary(psx.data,psx.mine):'<div class="mut" style="margin-top:8px">Loading their progress\u2026</div>';
    h+=nudgeRow(l)+kalRow(l);
    // shared goals
    h+='<h3 style="margin-top:16px">Shared goals</h3>';
    var gs=cloud.goals.filter(function(g){return g.link_id===l.id;});
    if(!gs.length)h+='<div class="mut">No shared goals yet.</div>';
    gs.forEach(function(g){
      var rows=cloud.progress.filter(function(x){return x.goal_id===g.id;}),tot=0;
      var unit=g.kind==='hours'?' h':(g.kind==='chapters'?' chapters':'');
      h+='<div style="margin-top:10px;border-top:1px solid var(--bd);padding-top:8px"><div class="row sp"><b>'+esc(g.title)+'</b><span class="mut">'+esc(g.start_date)+' → '+esc(g.end_date)+'</span></div>';
      var mineRow=null;
      rows.forEach(function(x){tot+=Number(x.value)||0;if(x.user_id===me)mineRow=x;});
      [[me,'You'],[null,other]].forEach(function(pair){
        var row=pair[0]?mineRow:rows.filter(function(x){return x.user_id!==me;})[0],v=row?Number(row.value):0;
        h+='<div class="row sp mut" style="margin-top:4px"><span>'+esc(pair[1])+'</span><span>'+esc(r1(v))+unit+'</span></div>'+bar(g.target?v/g.target*100:0);
      });
      h+='<div class="mut" style="margin-top:4px">Together: '+esc(r1(tot))+' / '+esc(g.target)+unit+' ('+Math.round(g.target?tot/g.target*100:0)+'%) • each person’s numbers are tracked separately</div>';
      if(g.kind==='manual')h+='<div class="row" style="margin-top:6px"><input type="number" min="0" step="1" id="gv-'+esc(g.id)+'" value="'+(mineRow?esc(mineRow.value):0)+'"><button class="btn sec sm" data-act="goalsave" data-g="'+esc(g.id)+'">Save my number</button></div>';
      else h+='<div class="mut">Your number updates automatically from your logged '+(g.kind==='hours'?'study hours':'completed chapters')+'.</div>';
      if(g.created_by===me)h+='<div style="margin-top:6px"><button class="btn danger sm" data-act="goalarch" data-g="'+esc(g.id)+'">Archive goal</button></div>';
      h+='</div>';
    });
    var end=iso(addDays(today(),7));
    h+='<div style="margin-top:14px;border-top:1px solid var(--bd);padding-top:10px"><b>New shared goal</b><label>Title</label><input type="text" id="gt-'+esc(l.id)+'" placeholder="e.g. 20 hours of study this week">'+
      '<div class="row" style="margin-top:8px"><select id="gk-'+esc(l.id)+'"><option value="hours">Study hours (automatic)</option><option value="chapters">Chapters completed (automatic)</option><option value="manual">Manual number</option></select><input type="number" min="1" step="1" id="gn-'+esc(l.id)+'" placeholder="Target"><input type="date" id="ge-'+esc(l.id)+'" value="'+end+'" style="width:auto"></div>'+
      '<div style="margin-top:8px"><button class="btn sec sm" data-act="addgoal" data-l="'+esc(l.id)+'">Create goal</button></div></div>';
    h+='</div>';
  });
  secGrp+='<div class="mut">Open a group to chat. Tap its name at the top for members, study sessions, challenges and shared links.</div>';
  var pt=ui.ptab||'ptn',pT=[['ptn','Partners'],['grp','Groups'],['lb','Leaderboard']];
  var pbar='<div class="stabs" role="tablist">'+pT.map(function(t){return '<button class="chip stab'+(pt===t[0]?' on':'')+'" data-act="pstab" data-s="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div>';
  if(ui.allSec)return h+secGrp+secLb;
  return pbar+(pt==='grp'?secGrp:(pt==='lb'?secLb:h));
}
function timeSel(id,val,k){
  var m=/^([01][0-9]|2[0-3]):([0-5][0-9])$/.exec(val||'')||['','06','30'],H=parseInt(m[1],10),mi=parseInt(m[2],10),pm=H>=12,h12=H%12||12,mr=Math.round(mi/5)*5;if(mr>=60)mr=55;
  var at=k?' data-chg="'+k+'"':'',o='';
  o+='<select id="'+id+'-h"'+at+' aria-label="Hour" style="width:auto">';for(var i=1;i<=12;i++)o+='<option value="'+i+'"'+(i===h12?' selected':'')+'>'+i+'</option>';o+='</select> ';
  o+='<select id="'+id+'-m"'+at+' aria-label="Minute" style="width:auto">';for(var j=0;j<60;j+=5)o+='<option value="'+j+'"'+(j===mr?' selected':'')+'>'+(j<10?'0':'')+j+'</option>';o+='</select> ';
  o+='<select id="'+id+'-p"'+at+' aria-label="AM or PM" style="width:auto"><option value="0"'+(pm?'':' selected')+'>AM</option><option value="1"'+(pm?' selected':'')+'>PM</option></select>';
  return o;
}
function timeVal(id){
  var h=parseInt(readv(id+'-h'),10),m=parseInt(readv(id+'-m'),10),p=parseInt(readv(id+'-p'),10);
  if(!(h>=1&&h<=12)||!(m>=0&&m<60))return '';
  var H=(h%12)+(p?12:0);return (H<10?'0':'')+H+':'+(m<10?'0':'')+m;
}
function readv(id){var e=document.getElementById(id);return e?e.value:'';}
function guard(p){return p.catch(function(e){toast((e&&e.message)?e.message:'Something went wrong');});}
function kbCard(){
  if(!cloud.isAdmin)return '';
  var h='<div class="card"><h3>AI memory</h3><div class="mut">Answers the AI saved (and ICAI-seeded repeated MCQs). Students get these instantly and free. Check them, fix wrong ones, press Verify.</div>';
  h+='<div class="row" style="margin-top:8px;gap:8px"><input type="text" id="kb-s" placeholder="Search question" value="" style="flex:1"><label style="color:var(--tx)"><input type="checkbox" data-chg="kbu"'+(ui.kbU?' checked':'')+'> Not verified only</label><button class="btn sm" data-act="kbload">'+(ui.kb?'Search / Reload':'Load memory')+'</button></div>';
  if(ui.kbMsg)h+='<div class="chip" style="margin:8px 0;white-space:normal">'+esc(ui.kbMsg)+'</div>';
  (ui.kb||[]).forEach(function(r,i){
    h+='<div style="border-top:1px solid var(--bd);margin-top:10px;padding-top:8px"><div style="font-weight:600">'+esc(String(r.question||'').slice(0,300))+'</div>'+
      '<div class="mut">'+esc(r.engine||'')+' \u2022 used '+(r.hits||0)+'x \u2022 '+(r.verified?'\u2705 verified':'not verified')+'</div>'+
      '<textarea id="kb-'+i+'" rows="4" style="width:100%">'+esc(r.answer||'')+'</textarea>'+
      '<div class="row" style="margin-top:6px"><button class="btn sm" data-act="kbsave" data-i="'+i+'">Save + Verify</button><button class="btn danger sm" data-act="kbdel" data-i="'+i+'">Delete</button></div></div>';
  });
  return h+'</div>';
}
function kbAct(a,d){
  if(!cloud.client||!cloud.isAdmin){toast('Admin only');return true;}
  if(a==='kbload'){
    ui.kbMsg='Loading\u2026';render();
    (function(){var qq=cloud.client.from('ai_kb').select('hash,question,answer,engine,hits,verified');var sv=readv('kb-s').trim().replace(/[%,()]/g,' ');if(sv)qq=qq.ilike('question','%'+sv+'%');if(ui.kbU)qq=qq.eq('verified',false);return qq.order('verified',{ascending:true}).order('hits',{ascending:false}).limit(30);})().then(function(r){
      if(r.error){ui.kbMsg='Could not load: '+r.error.message+' (run 14_ai_memory.sql)';}else{ui.kb=r.data||[];ui.kbMsg=ui.kb.length+' items';}
      render();});
    return true;
  }
  var i=Number(d&&d.i),row=ui.kb&&ui.kb[i];if(!row)return true;
  if(a==='kbsave'){
    var t=readv('kb-'+i).trim();if(!t){toast('Answer is empty');return true;}
    cloud.client.from('ai_kb').update({answer:t,verified:true}).eq('hash',row.hash).select('hash').then(function(r){if(r.error)toast(r.error.message);else if(!r.data||!r.data.length)toast('NOT saved: no permission. Run 14_ai_memory.sql in Supabase SQL Editor.');else{row.answer=t;row.verified=true;toast('Saved and verified');}render();});
    return true;
  }
  if(a==='kbdel'){
    if(!window.confirm('Delete this saved answer?'))return true;
    cloud.client.from('ai_kb').delete().eq('hash',row.hash).select('hash').then(function(r){if(r.error)toast(r.error.message);else if(!r.data||!r.data.length)toast('NOT deleted: no permission. Run 14_ai_memory.sql.');else ui.kb.splice(i,1);render();});
    return true;
  }
  return false;
}
function cact(a,d){
  if(a==='kbload'||a==='kbsave'||a==='kbdel')return kbAct(a,d);
  if(a==='propreview'){
    var pc0=readv('pro-code').trim().toUpperCase(),pl0=readv('pro-plan')||ui.proPlan||'monthly';
    ui.proCode=pc0;ui.proPlan=pl0;
    try{if(pc0)localStorage.setItem('studify_ref',pc0);}catch(e){}
    if(cloud.client){
      cloud.client.rpc('preview_pro_price',{p_plan:pl0,p_code:pc0}).then(function(r){
        if(!r.error&&r.data){cloud.proPreview=r.data;cloud.proPreview._code=pc0;if(pc0&&!r.data.valid)toast('Code not valid, regular price applied');else if(r.data.valid)toast('Discount applied!');}
        render();
      }).catch(function(){render();});
    }else render();
    return true;
  }
  if(a==='proorder'){
    var pl1=readv('pro-plan')||ui.proPlan||'monthly',pc1=readv('pro-code').trim().toUpperCase(),utr=readv('pro-utr').trim();
    if(utr.length<6){toast('Enter valid UPI Ref / UTR (min 6 chars)');return true;}
    guard(rpc('submit_pro_order',{p_plan:pl1,p_code:pc1,p_utr:utr}).then(function(r){
      toast('Submitted (₹'+((r&&r.final_price)||'')+')! Admin will approve shortly.');return refreshPartner();
    }));return true;
  }
  if(a==='progrant'){
    var emg=readv('pr-em').trim(),catg=readv('pr-cat')||'special',daysg=parseInt(readv('pr-days'),10)||0,noteg=readv('pr-note').trim();
    if(!emg){toast('Enter student email');return true;}
    guard(rpc('admin_grant_pro',{p_email:emg,p_days:daysg,p_category:catg,p_note:noteg}).then(async function(){toast('Free Pro Pass granted to '+emg);await loadAdmin();render();}));
    return true;
  }
  if(a==='prorevoke'&&d&&d.u){
    guard(rpc('admin_revoke_pro',{p_user:d.u}).then(async function(){toast('Pro access revoked');await loadAdmin();render();}));
    return true;
  }
  if((a==='proordok'||a==='proordno')&&d&&d.id){
    guard(rpc('admin_pro_order_action',{p_id:Number(d.id),p_action:a==='proordok'?'approve':'reject'}).then(async function(){toast(a==='proordok'?'Approved & Pro activated!':'Rejected');await loadAdmin();render();}));
    return true;
  }
  if(a==='teamset'){
    var tem=readv('tm-role-em').trim(),trv=readv('tm-role-val');
    if(!tem){toast('Enter signed-up email');return true;}
    guard(rpc('team_set_role',{p_email:tem,p_role:trv}).then(async function(){toast('Role '+trv+' assigned to '+tem);await loadAdmin();render();}));
    return true;
  }
  if(a==='teamrm'&&d&&d.e){
    if(confirm('Remove platform team role for '+d.e+'?'))
      guard(rpc('team_set_role',{p_email:d.e,p_role:'remove'}).then(async function(){toast('Role removed');await loadAdmin();render();}));
    return true;
  }
  if(a==='ownertr'){
    var oem=readv('own-tr-em').trim();
    if(!oem){toast('Enter new Primary Owner email');return true;}
    if(!confirm('Transfer Primary Ownership to '+oem+'? Your role will change to Co-Admin.'))return true;
    guard(rpc('owner_transfer',{p_target_email:oem}).then(async function(){
      toast('Ownership transferred to '+oem+'! You are now Co-Admin.');await refreshPartner();await loadAdmin();render();
    }));return true;
  }
  if(a==='qabot'||a==='qabottest'){runStudifyQaBot(a==='qabottest');return true;}
  if(a==='qabugshot'){openStudifyBugPrompt();return true;}
  if(a==='bugstat'&&d&&d.id){
    guard(rpc('admin_bug_action',{p_id:Number(d.id),p_status:d.s||'fixed'}).then(async function(){toast('Bug #'+d.id+' -> '+(d.s||'fixed'));await loadAdmin();render();}));
    return true;
  }
  if(a==='bugview'&&d&&d.id){
    var bg=(cloud.aBugs||[]).filter(function(x){return String(x.id)===String(d.id);})[0];
    if(bg&&bg.screenshot_data){
      var ov=document.createElement('div');ov.className='ov';
      ov.innerHTML='<div class="modal"><h3>\ud83d\udcf8 Bug #'+esc(bg.id)+' Screenshot</h3><div class="mut">'+esc(bg.title)+'</div><img src="'+bg.screenshot_data+'" style="width:100%;border-radius:10px;border:1px solid var(--bd);margin:10px 0"><button class="btn" onclick="this.closest(\'.ov\').remove()">Close</button></div>';
      document.body.appendChild(ov);
    }
    return true;
  }
  if(a==='cloudsave'){
    var url=readv('cl-url').trim().replace(/\/(rest|auth|functions|storage)\/v1.*$/i,'').replace(/\/+$/,''),key=readv('cl-key').trim(),err=validateCfg(url,key);
    if(err){cmsg(err,'bad');render();return true;}
    cloud.cfg={url:url,key:key};
    try{localStorage.setItem(CKEY,JSON.stringify(cloud.cfg));}catch(e){}
    cmsg('Saved. Now create an account or sign in.','ok');initCloud();render();return true;
  }
  if(a==='cloudclear'){
    if(confirm('Disconnect the cloud? Your data stays on this device.')){
      if(cloud.client)cloud.client.auth.signOut().catch(function(){});
      cloud.cfg=null;try{localStorage.removeItem(CKEY);}catch(e){}
      cloud.user=null;cloud.client=null;cloud.state='off';cloud.links=[];cloud.partner=null;cloud.psums={};cloud.isAdmin=false;cloud.icai=null;cloud.icaiLoaded=false;cloud.aIds=[];cloud.aStats=null;cloud.aPapers=[];cloud.pending=[];cmsg('');render();
    }
    return true;
  }
  if(a==='skiplogin'){ui.skipLogin=true;render();return true;}
  if(a==='signin'||a==='signup'){
    var em=readv('cl-email').trim(),pw=readv('cl-pw');
    if(!em||!pw){cmsg('Enter your email and password','bad');render();return true;}
    if(a==='signup'&&pw.length<6){cmsg('Password must be at least 6 characters','bad');render();return true;}
    doAuth(a==='signup'?'up':'in',em,pw);return true;
  }
  if(a==='forgotpw'){
    var em=readv('cl-email').trim();
    if(!em){cmsg('Enter your email above first, then click Forgot password','bad');render();return true;}
    if(!cloud.client){cmsg('Cloud service unavailable','bad');render();return true;}
    cmsg('Sending reset link...');render();
    cloud.client.auth.resetPasswordForEmail(em,{redirectTo:window.StudifyAndroid?'studifyca://auth':location.origin+location.pathname}).then(function(r){
      if(r.error)throw r.error;
      cmsg('If this email has an account, a reset link is on its way. Open it on this device, then set a new password. Also check Spam.','ok');render();
    }).catch(function(e){
      var m=(e&&e.message)||'Could not send reset email';
      if(/rate|seconds|too many/i.test(m))m='Please wait a minute before asking again.';
      cmsg(m,'bad');render();
    });
    return true;
  }
  if(a==='setnewpw'){
    var p1=readv('np-1'),p2=readv('np-2');
    if(p1.length<6){cmsg('Password must be at least 6 characters','bad');render();return true;}
    if(p1!==p2){cmsg('The two passwords are not the same','bad');render();return true;}
    cmsg('Saving…');render();
    cloud.client.auth.updateUser({password:p1}).then(function(r){
      if(r.error)throw r.error;
      ui.recovery=false;cmsg('');toast('Password changed. You are signed in.');render();
    }).catch(function(e){cmsg((e&&e.message)||'Could not change password','bad');render();});
    return true;
  }
  if(a==='skiprecovery'){ui.recovery=false;cmsg('');render();return true;}
  if(a==='mypwreset'){
    var me=cloud.user&&cloud.user.email;if(!me||!cloud.client){toast('Sign in first');return true;}
    cloud.client.auth.resetPasswordForEmail(me,{redirectTo:window.StudifyAndroid?'studifyca://auth':location.origin+location.pathname}).then(function(r){
      if(r.error)throw r.error;toast('Reset link sent to '+me);
    }).catch(function(e){toast((e&&e.message)||'Could not send');});
    return true;
  }
  if(a==='signout'){
    if(cloud.client)cloud.client.auth.signOut().then(function(){cmsg('Signed out. Your data stays on this device.','ok');render();});
    return true;
  }
  if(a==='syncnow'){guard(syncAll().then(refreshPartner));return true;}
  if(a==='msync'){guard(masterSync());return true;}
  if(a==='copyupi'){var done=function(){toast('UPI ID copied: '+PAY_UPI);};try{navigator.clipboard.writeText(PAY_UPI).then(done,function(){toast('UPI ID: '+PAY_UPI);});}catch(e){toast('UPI ID: '+PAY_UPI);}return true;}
  if(a==='invite'){
    var e1=readv('pt-email').trim();
    guard(rpc('invite_partner',{p_email:e1}).then(function(m){toast(m);return refreshPartner();}));return true;
  }
  if(a==='respond'){
    guard(rpc('respond_invite',{p_link:d.l,p_accept:d.ok==='1'}).then(function(m){toast(m);return refreshPartner();}));return true;
  }
  if(a==='revoke'){
    if(confirm('Remove this connection? Sharing stops immediately for both of you.')){
      if(cloud.partner&&cloud.partner.link===d.l)cloud.partner=null;
      guard(rpc('revoke_link',{p_link:d.l}).then(function(m){toast(m);return refreshPartner();}));
    }
    return true;
  }
  if(a==='viewp'){
    guard(refreshPartner());return true;
  }
  if(a==='closep'){return true;}
  if(a==='shareall'){
    var on=d.on==='1',row2={link_id:d.l,owner:cloud.user.id};PREFS.forEach(function(p){row2[p[0]]=on;});
    guard(cloud.client.from('share_prefs').upsert(row2,{onConflict:'link_id,owner'}).then(function(r){if(r.error)throw r.error;return pushSummary();}).then(function(){toast(on?'Sharing on':'Sharing off');return refreshPartner();}));
    return true;
  }
  if(a==='calcheck'||a==='calpaste'){
    var cbody={};
    if(a==='calpaste'){var tx=readv('cal-text').trim();if(tx.length<30){toast('Paste the ICAI notice text first');return true;}cbody={text:tx};}
    guard(cloud.client.functions.invoke('icai-check',{body:cbody}).then(async function(r){
      if(r.error){
        var msg='The ICAI check function is not reachable. Check it is deployed with the name icai-check.';
        try{if(r.error.context&&r.error.context.json){var jj=await r.error.context.json();if(jj&&jj.error)msg=jj.error;}}catch(e){}
        throw new Error(msg);
      }
      var m=(r.data&&(r.data.message||r.data.error))||'Done';toast(m);return refreshPartner();
    }));return true;
  }
  if(a==='calok'||a==='calno'){
    guard(rpc(a==='calok'?'approve_calendar':'reject_calendar',{p_id:d.id}).then(function(m){toast(m);return fetchRemote().then(refreshPartner);}));return true;
  }
  if(a==='addgoal'){
    var title=readv('gt-'+d.l).trim(),kind=readv('gk-'+d.l),target=Number(readv('gn-'+d.l)),end=readv('ge-'+d.l);
    if(!title||!(target>0)||!end||end<iso(today())){toast('Enter a title, a target above 0 and an end date that is not in the past');return true;}
    guard(cloud.client.from('shared_goals').insert({link_id:d.l,title:title.slice(0,120),kind:kind,target:target,start_date:iso(today()),end_date:end}).then(function(r){
      if(r.error)throw r.error;toast('Goal created');return updateMyProgress().then(refreshPartner);
    }));return true;
  }
  if(a==='goalsave'){
    var v=Number(readv('gv-'+d.g));
    if(!(v>=0)){toast('Enter a number');return true;}
    guard(cloud.client.from('goal_progress').upsert({goal_id:d.g,user_id:cloud.user.id,value:v},{onConflict:'goal_id,user_id'}).then(function(r){
      if(r.error)throw r.error;toast('Saved');return refreshPartner();
    }));return true;
  }
  if(a==='goalarch'){
    if(confirm('Archive this goal for both of you?')){
      guard(cloud.client.from('shared_goals').update({status:'archived'}).eq('id',d.g).then(function(r){
        if(r.error)throw r.error;return refreshPartner();
      }));
    }
    return true;
  }
  return false;
}
function cchg(k,d,el){
  if(k==='shareprof'){S.shareId=el.value;save();guard(pushSummary().then(updateMyProgress).then(refreshPartner));return true;}
  if(k==='pref'){
    var row={link_id:d.l,owner:cloud.user.id};
    document.querySelectorAll('[data-chg="pref"]').forEach(function(b){if(b.dataset.l===d.l)row[b.dataset.f]=b.checked;});
    guard(cloud.client.from('share_prefs').upsert(row,{onConflict:'link_id,owner'}).then(function(r){
      if(r.error)throw r.error;return pushSummary();
    }).then(function(){toast('Sharing updated');return refreshPartner();}));
    return true;
  }
  return false;
}


var LVN={FD:'Foundation',IN:'Intermediate',FN:'Final'};
function nrm(x){return String(x||'').toLowerCase().replace(/[\u203a>\u2013\u2014\-]+/g,' ').replace(/\s+/g,' ').trim();}
function bulkPrompt(lv){
  var pf=LVPFX[lv];if(!pf)return '';
  var ks=Object.keys(PAPERS).filter(function(k){return k.slice(0,2)===pf;});
  var t='I am building a study app for CA (ICAI, India) students. I will attach several ICAI PDFs for '+LEVELS[lv].name+': question papers (PYQ), MTPs and RTPs. For EACH PDF, work out how many marks every chapter carried, and give me ONE JSON file.\n\nRULES: Do NOT ask me any question and do NOT ask for confirmation. Do not explain. Do not give a plan. Work through ALL attached PDFs in one go and reply with ONLY the final JSON (as a downloadable .json file if you can, otherwise one code block). If something is unclear, make the best decision, use "marks": {} and write the reason in "note".\n\n';
  t+='HOW TO DO IT\n- Identify which subject paper the PDF is (use the paper codes below), the type (PYQ, MTP or RTP) and the attempt (example: May 2025, Nov 2024, Series 1 Mar 2025).\n- Go through EVERY question and sub-question. Choose the ONE chapter from that paper\'s list below that it mainly tests, and note the marks it carries.\n- If a question says answer any N of M, count only N of them.\n- Add up marks per chapter. The chapter marks of one paper should add up to the paper total (usually 100). If they do not, re-check before answering.\n- Use chapter names EXACTLY as written in the list (copy and paste). Do not invent or rename chapters. Skip the suggested answers, they carry no marks.\n- If a PDF is unreadable or you are not sure, still include it with "marks": {} and a short "note". Never guess numbers. Many RTPs do not state marks question-wise: for those use "marks": {} (the PDF still goes in the library).\n- Put the exact PDF file name in "file".\n\n';
  t+='OUTPUT: only valid JSON, no explanation, no markdown fences. Format:\n{"papers":[{"paper":"'+ks[0]+'","kind":"PYQ","attempt":"May 2025","title":"Question paper","file":"exact-file-name.pdf","marks":{"<exact chapter name>":12,"<another exact chapter name>":8},"note":""}]}\n\n';
  t+='PAPER CODES AND CHAPTER LISTS\n';
  ks.forEach(function(k){t+='\n'+k+' = '+PAPERS[k].n+'\n'+starter(k).map(function(c){return '- '+c.name;}).join('\n')+'\n';});
  return t;
}
function bulkParse(txt){
  txt=String(txt||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
  if(!txt)return {err:'Paste the JSON first'};
  if(txt.length>1500000)return {err:'The JSON is too big (max 1.5 MB). Split it in two.'};
  var o;try{o=JSON.parse(txt);}catch(e){return {err:'This is not valid JSON. Ask ChatGPT to give only the JSON, no extra text.'};}
  var arr=Array.isArray(o)?o:(o&&Array.isArray(o.papers)?o.papers:null);
  if(!arr||!arr.length)return {err:'No papers found. The JSON must look like {"papers":[...]}'};
  var items=[],bad=[];
  arr.slice(0,300).forEach(function(e,i){
    var row='Row '+(i+1)+': ';
    if(!e||typeof e!=='object'){bad.push(row+'not an object');return;}
    var k=String(e.paper||e.key||'').toUpperCase().trim(),kind=String(e.kind||'').toUpperCase().trim(),att=String(e.attempt||'').trim().slice(0,40);
    if(!PAPERS[k]){bad.push(row+'unknown paper "'+String(e.paper||'').slice(0,20)+'"');return;}
    if(['PYQ','MTP','RTP'].indexOf(kind)<0){bad.push(row+'type must be PYQ, MTP or RTP');return;}
    if(!att){bad.push(row+'attempt is missing');return;}
    var names={};starter(k).forEach(function(c){names[nrm(c.name)]=c.name;});
    var mk={},unk=[],tot=0,mo=e.marks&&typeof e.marks==='object'&&!Array.isArray(e.marks)?e.marks:{};
    Object.keys(mo).slice(0,200).forEach(function(n){
      var v=Number(mo[n]);if(!isFinite(v)||v<0||v>150)return;
      var cn=names[nrm(n)];if(!cn){unk.push(String(n).slice(0,60));return;}
      mk[cn]=Math.round(((mk[cn]||0)+v)*10)/10;
    });
    Object.keys(mk).forEach(function(n){tot+=mk[n];});tot=Math.round(tot*10)/10;
    var it={k:k,kind:kind,att:att,title:String(e.title||'').trim().slice(0,60),file:String(e.file||'').trim().slice(0,150),marks:mk,unk:unk,total:tot,note:String(e.note||'').slice(0,120),err:'',warn:''};
    if(tot>150)it.err='total is more than 150';
    else if(!Object.keys(mk).length&&!it.file)it.err='no marks and no file';
    else if(tot>0&&(tot<85||tot>115))it.warn='total is '+tot+' (usually 100)';
    items.push(it);
  });
  return {items:items,bad:bad};
}
function bulkKey(x){return [x.k,x.kind,x.att,x.title].join('|').toLowerCase();}
function bulkCard(){
  var h='<div class="card"><h3>Admin: bulk import (one JSON for many papers)</h3><div class="mut">1) Pick the level and copy the prompt. 2) Give the prompt and your PDFs to ChatGPT (about 10 PDFs at a time). 3) Paste the JSON it gives here, select the same PDFs, check the table and save. No AI credits are used here.</div>';
  var lv=ui.bkLv&&LVPFX[ui.bkLv]?ui.bkLv:'inter';
  h+='<div class="row" style="margin-top:8px"><select id="bk-lv">'+Object.keys(LVPFX).map(function(x){return '<option value="'+x+'"'+(x===lv?' selected':'')+'>'+esc(LEVELS[x].name)+'</option>';}).join('')+'</select><button class="btn sec" data-act="bkprompt">Copy ChatGPT prompt</button></div>';
  h+='<label>Paste the JSON from ChatGPT (or choose the .json file)</label><textarea id="bk-json" style="min-height:90px" placeholder="{&quot;papers&quot;:[...]}"></textarea><input type="file" id="bk-jfile" accept=".json,application/json,text/plain" style="margin-top:6px">';
  h+='<label>The PDFs (optional, to add them to the library too)</label><input type="file" id="bk-pdfs" accept="application/pdf" multiple>';
  h+='<label style="display:flex;gap:6px;align-items:center;color:var(--tx)"><input type="checkbox" id="bk-lib"'+(ui.bkLib===false?'':' checked')+'> Add matching PDFs to the library</label>';
  h+='<div style="margin-top:8px"><button class="btn"'+(ui.bkBusy?' disabled':'')+' data-act="bkload">Check the JSON</button></div>';
  if(ui.bkErr)h+='<div class="warnbox" style="margin-top:8px">'+esc(ui.bkErr)+'</div>';
  var bk=ui.bk;
  if(bk&&bk.items.length){
    var fl=ui.bkFiles||[],fn={};fl.forEach(function(f){fn[f.name.toLowerCase()]=1;});
    h+='<div style="margin-top:10px"><b>'+bk.items.length+' paper(s) ready</b> <span class="mut">'+fl.length+' PDF(s) selected</span></div><div class="scroll"><table><tr><th>Paper</th><th>Type / attempt</th><th>Total</th><th>PDF</th><th>Check</th></tr>';
    bk.items.slice(0,300).forEach(function(x){
      var pdf=x.file?(fn[x.file.toLowerCase()]?'\u2713':'not selected'):'-',chk=x.err?'<span class="chip bad">'+esc(x.err)+'</span>':(x.warn||x.unk.length?'<span class="chip warn">'+esc((x.warn?x.warn+'. ':'')+(x.unk.length?x.unk.length+' chapter name(s) not recognised':''))+'</span>':'<span class="chip ok">OK</span>');
      h+='<tr><td>'+esc(x.k)+'</td><td>'+esc(x.kind)+' \u2022 '+esc(x.att)+(x.title?' \u2022 '+esc(x.title):'')+'</td><td>'+esc(x.total)+'</td><td>'+esc(pdf)+'</td><td>'+chk+'</td></tr>';
    });
    h+='</table></div>';
    if(bk.bad&&bk.bad.length)h+='<div class="mut" style="margin-top:6px">Skipped: '+esc(bk.bad.slice(0,5).join('; '))+(bk.bad.length>5?' ...':'')+'</div>';
    h+='<div class="mut" style="margin-top:6px">Chapters with names not recognised are left out. Rows with a red check are skipped. If a total looks wrong, ask ChatGPT to redo that paper and add it again.</div><div class="row" style="margin-top:8px"><button class="btn"'+(ui.bkBusy?' disabled':'')+' data-act="bksave">'+(ui.bkBusy?esc(ui.bkProg||'Saving...'):'Save all for everyone')+'</button><button class="btn sec" data-act="bkno">Clear</button></div>';
  }
  if(ui.bkRes)h+='<div class="card" style="margin-top:8px;border-color:var(--ok)"><b>Done</b><div class="mut">'+esc(ui.bkRes.saved)+' paper(s) saved, '+esc(ui.bkRes.files)+' PDF(s) added'+(ui.bkRes.errors.length?'. Problems: '+esc(ui.bkRes.errors.slice(0,6).join('; ')):'.')+'</div></div>';
  return h+'</div>';
}
function fbAdminCard(){
  var L=cloud.aFb||[];
  var h='<div class="card"><h3>Admin: feedback <span class="mut">('+L.length+' new)</span></h3>';
  if(!L.length)return h+'<div class="mut">No new feedback.</div></div>';
  L.forEach(function(x){
    h+='<div style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px"><span class="chip'+(x.kind==='bug'?' bad':'')+'">'+esc(x.kind)+'</span> <span class="mut">'+esc(x.email||'')+' \u2022 '+esc(String(x.created||'').slice(0,10))+(x.ver?' \u2022 '+esc(x.ver):'')+'</span><div style="white-space:pre-wrap;margin-top:4px">'+esc(x.msg)+'</div><div class="row" style="margin-top:6px"><button class="btn sm" data-act="fbdone" data-id="'+esc(x.id)+'">Done</button><button class="btn danger sm" data-act="fbdel" data-id="'+esc(x.id)+'">Delete</button></div></div>';
  });
  return h+'</div>';
}
function libFilesOk(fl){
  if(!fl||!fl.length)return 'Choose a PDF first';
  if(fl.length>6)return 'Choose at most 6 files';
  for(var i=0;i<fl.length;i++){
    if(fl[i].type!=='application/pdf')return 'Only PDF files go to the library';
    if(fl[i].size>10485760)return 'Each PDF must be under 10 MB';
  }
  return '';
}
function libUpload(file,key,kind,att,title){
  var sf=att.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'x';
  var path='lib/'+key+'/'+kind+'/'+sf+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+'.pdf';
  return cloud.client.storage.from('papers').upload(path,file,{contentType:'application/pdf',upsert:false}).then(function(r){
    if(r.error)throw new Error('Upload failed: '+(r.error.message||'try again'));
    return cloud.client.rpc('admin_add_file',{p_key:key,p_kind:kind,p_attempt:att,p_title:title,p_path:path,p_size:file.size}).then(function(r2){
      if(r2.error||r2.data!=='ok'){cloud.client.storage.from('papers').remove([path]);throw new Error(r2.error?'Could not save the file entry. Has the v1 SQL been run?':String(r2.data));}
    });
  });
}
function libUploadAll(fl,key,kind,att,title){
  var p=Promise.resolve();
  fl.forEach(function(f){p=p.then(function(){return libUpload(f,key,kind,att,title);});});
  return p;
}
function adminHub(){
  if(!cloud.isAdmin)return '';
  var h='<div class="card"><h3>Admins & Platform Team</h3><div class="mut">Admins verify ICAI numbers & papers. Platform Team (Co-Admin, QA Tester, Bug Checker, Support) gets free Pro & Bug Monitor access.</div>';
  (cloud.aAdmins||[]).forEach(function(x){h+='<div class="row sp" style="margin-top:6px"><span>'+esc(x.email||'')+' '+(x.owner?'<span class="chip ok">Primary Owner</span>':'<span class="chip">Admin</span>')+'</span>'+(cloud.isOwner&&!x.owner?'<button class="btn danger sm" data-act="adrm" data-u="'+esc(x.user)+'">Remove</button>':'')+'</div>';});
  (cloud.aTeam||[]).forEach(function(t){h+='<div class="row sp" style="margin-top:6px"><span>'+esc(t.email||'')+' <span class="chip">'+esc(t.role)+'</span></span>'+(cloud.isAdmin&&t.role!=='owner'?'<button class="btn danger sm" data-act="teamrm" data-e="'+esc(t.email)+'">Remove Role</button>':'')+'</div>';});
  if(cloud.isOwner)h+='<div class="row" style="margin-top:8px"><input type="text" id="ad-email" placeholder="their email (must have signed up)" style="flex:1;min-width:180px"><button class="btn" data-act="adadd">Make admin</button></div>';
  h+='<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--bd)"><b>Assign Platform Team Role (Co-Admin / QA / Bug Checker / Support)</b><div class="row" style="margin-top:6px"><input type="text" id="tm-role-em" placeholder="signed-up email" style="flex:1;min-width:160px"><select id="tm-role-val" style="width:auto"><option value="coadmin">Co-Admin (Partner)</option><option value="qa_tester">QA Tester</option><option value="bug_checker">Bug Checker</option><option value="support">Support</option></select><button class="btn sec sm" data-act="teamset">Assign</button></div></div>';
  if(cloud.isOwner)h+='<div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--warn)"><b>\ud83d\udc51 Transfer Primary Ownership</b><div class="mut">Target email becomes Primary Owner and you become Co-Admin. New Owner can manage or remove Co-Admin anytime.</div><div class="row" style="margin-top:6px"><input type="text" id="own-tr-em" placeholder="new owner email (must be signed up)" style="flex:1;min-width:160px"><button class="btn bad sm" data-act="ownertr">Transfer Owner</button></div></div>';
  h+='</div>';

  // Free VIP / Special Category Grants & Student UPI Approvals
  h+='<div class="card"><h3>\u2726 Pro Pass: Special Category Free Grants & UPI Approvals</h3><div class="mut">Admins & Special Category students never pay. Grant lifetime or custom-day Free Pro Pass to any signed-up email.</div>';
  h+='<div class="row" style="margin-top:8px"><input type="text" id="pr-em" placeholder="student email" style="flex:1;min-width:160px"><select id="pr-cat" style="width:auto"><option value="special">Special Category (Free)</option><option value="topper">Topper / Ranker</option><option value="partner">Partner / Friend</option><option value="beta">Beta Tester</option></select><select id="pr-days" style="width:auto"><option value="0">Lifetime</option><option value="30">30 Days</option><option value="180">180 Days</option><option value="365">365 Days</option></select></div>';
  h+='<div class="row" style="margin-top:6px"><input type="text" id="pr-note" placeholder="Note (e.g. Scholarship / Special VIP)" style="flex:1"><button class="btn ok sm" data-act="progrant">Grant Free Pro</button></div>';
  var pros=cloud.aPros||[];
  if(pros.length){
    h+='<div style="margin-top:10px"><b>Active Pro / Special Grants ('+pros.length+')</b></div>';
    pros.slice(0,25).forEach(function(p){
      h+='<div class="row sp mut" style="margin-top:4px"><span><b>'+esc(p.email)+'</b> • <span class="chip">'+esc(p.category)+'</span> '+(p.expires_at?('till '+esc(String(p.expires_at).slice(0,10))):'Lifetime')+(p.note?' \u2022 '+esc(p.note):'')+'</span><button class="btn danger sm" data-act="prorevoke" data-u="'+esc(p.user_id)+'">Revoke</button></div>';
    });
  }
  var ords=cloud.aProOrders||[];
  if(ords.length){
    h+='<div style="margin-top:12px"><b>Student Pro UPI Requests ('+ords.filter(function(o){return o.status==='pending';}).length+' pending)</b></div>';
    ords.slice(0,25).forEach(function(o){
      h+='<div style="border-top:1px solid var(--bd);margin-top:6px;padding-top:6px"><div class="row sp"><span><b>'+esc(o.email)+'</b> • '+esc(o.plan)+' • ₹'+esc(o.final_price)+(o.ref_code?' (Code: '+esc(o.ref_code)+')':'')+'<br><span class="mut">UTR: '+esc(o.utr)+'</span></span>'+(o.status==='pending'?'<div class="row"><button class="btn ok sm" data-act="proordok" data-id="'+esc(o.id)+'">Approve</button><button class="btn danger sm" data-act="proordno" data-id="'+esc(o.id)+'">Reject</button></div>':'<span class="chip '+(o.status==='approved'?'ok':'bad')+'">'+esc(o.status)+'</span>')+'</div></div>';
    });
  }
  h+='</div>';

  var st=cloud.aStats;h+='<div class="card"><h3>Admin: users and ICAI numbers</h3>';
  if(st)h+='<div class="mut">Users: <b>'+esc(st.users)+'</b>'+(st.active7!==undefined?' • active (7 days): <b>'+esc(st.active7)+'</b>':'')+' • verified numbers: <b>'+esc(st.ids_verified)+'</b> • waiting: <b>'+esc(st.ids_pending)+'</b> • papers saved: <b>'+esc(st.papers)+'</b>'+(st.files!==undefined?' \u2022 PDFs: <b>'+esc(st.files)+'</b>':'')+'</div>';
  var L=cloud.aIds||[];
  if(!L.length)h+='<div class="mut" style="margin-top:8px">No numbers waiting for verification.</div>';
  L.forEach(function(x){
    h+='<div style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px"><b>'+esc(x.reg_no)+'</b> <span class="mut">'+esc(regRegion(x.reg_no))+'</span><div class="mut">'+esc(x.name||'(no name)')+' • '+esc(x.email||'')+'</div><div class="row" style="margin-top:6px"><button class="btn sm" data-act="idok" data-u="'+esc(x.user)+'">Verify</button><button class="btn danger sm" data-act="idno" data-u="'+esc(x.user)+'">Reject</button></div></div>';
  });
  h+='<div class="mut" style="margin-top:8px">Match the number and name with the screenshot the student sent you. Reject frees the number for its real owner.</div></div>';
  h+='<div class="card"><h3>Admin: past papers (PDF or scan)</h3><div class="mut">Upload one old paper (PYQ, MTP or RTP). The AI maps each question to a chapter. You check and fix the numbers, then save. Everyone then sees the starred chapters. The PDF itself is never stored or shown.</div>';
  var ks=Object.keys(PAPERS),kk=ui.apK||ks[0];
  h+='<label>Paper</label><select id="ap-key">'+ks.map(function(k){return '<option value="'+k+'"'+(k===kk?' selected':'')+'>'+esc(LVN[k.slice(0,2)]+' '+pfull(k))+'</option>';}).join('')+'</select>';
  h+='<label>Type</label><select id="ap-kind">'+['PYQ','MTP','RTP'].map(function(x){return '<option'+(x===(ui.apKind||'PYQ')?' selected':'')+'>'+x+'</option>';}).join('')+'</select>';
  h+='<label>Attempt / series (example: May 2025)</label><input type="text" id="ap-att" maxlength="40" value="'+esc(ui.apAtt||'')+'">';
  h+='<label>Title (optional, example: Question paper, Suggested answers)</label><input type="text" id="ap-title" maxlength="60" value="'+esc(ui.apTitle||'')+'">';
  h+='<label>File(s): PDF or photos (max 6). To read marks with AI keep them under about 4 MB in total</label><input type="file" id="ap-file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple>';
  h+='<label style="display:flex;gap:6px;align-items:center;color:var(--tx)"><input type="checkbox" id="ap-lib"'+(ui.apLib===false?'':' checked')+'> Also add the PDF to the library (verified students can download it)</label>';
  h+='<div style="margin-top:8px"><button class="btn"'+(ui.apBusy?' disabled':'')+' data-act="apread">'+(ui.apBusy?'Working...':'Read marks with AI')+'</button> <button class="btn sec"'+(ui.apBusy?' disabled':'')+' data-act="aplib">Add to library only</button></div>';
  if(ui.apErr)h+='<div class="warnbox" style="margin-top:8px">'+esc(ui.apErr)+'</div>';
  var sg=ui.apSug;
  if(sg){
    var tt=0;sg.rows.forEach(function(r){tt+=Number(r.m)||0;});
    h+='<div style="margin-top:10px"><b>Check and fix before saving</b> <span class="mut">Total '+esc(r1(tt))+' marks (a full paper is usually 100)</span></div><div class="scroll"><table>';
    sg.rows.forEach(function(r,i){h+='<tr><td>'+esc(r.n)+'</td><td><input type="number" min="0" max="150" step="0.5" value="'+esc(r.m)+'" data-chg="apm" data-i="'+i+'" style="width:80px"></td></tr>';});
    h+='</table></div><div class="row" style="margin-top:8px"><button class="btn" data-act="apsave">Save for everyone</button><button class="btn sec" data-act="apno">Discard</button></div>';
  }
  var fl2=(cloud.lib&&cloud.lib.items)||[];
  if(fl2.length){h+='<div style="margin-top:12px"><b>PDFs in the library</b> <span class="mut">('+fl2.length+')</span></div>';fl2.slice(0,60).forEach(function(x){h+='<div class="row sp mut" style="margin-top:4px"><span>'+esc(x.key)+' \u2022 '+esc(x.kind)+' \u2022 '+esc(x.attempt)+(x.title?' \u2022 '+esc(x.title):'')+'</span><button class="btn danger sm" data-act="apfdel" data-id="'+esc(x.id)+'" data-p="'+esc(x.path)+'">Delete</button></div>';});}
  var pl=cloud.aPapers||[];
  if(pl.length){h+='<div style="margin-top:12px"><b>Saved papers</b></div>';pl.forEach(function(x){h+='<div class="row sp mut" style="margin-top:4px"><span>'+esc(x.key)+' • '+esc(x.kind)+' • '+esc(x.attempt)+' • '+esc(r1(x.total))+'</span><button class="btn danger sm" data-act="apdel" data-id="'+esc(x.id)+'">Delete</button></div>';});}
  return h+'</div>'+bulkCard()+fbAdminCard();
}
function bugMonitorCard(){
  if(!cloud.isAdmin&&!cloud.isTeam)return '';
  var L=cloud.aBugs||[],qr=ui.qaRes||[];
  var h='<div class="card"><div class="row sp"><div><h3>\ud83e\udd16 Automated QA Bot & Bug Monitor</h3><div class="mut">Auto catches JS errors + captures screenshots + emails Official/Support when RESEND_API_KEY is set.</div></div><div class="row"><button class="btn sm" data-act="qabot"'+(ui.qaBusy?' disabled':'')+'>'+(ui.qaBusy?'Scanning…':'Run Auto Bug Check')+'</button><button class="btn sec sm" data-act="qabottest"'+(ui.qaBusy?' disabled':'')+'>Test Email + Shot</button><button class="btn sec sm" data-act="qabugshot">Report Bug + Shot</button></div></div>';
  if(qr.length){
    h+='<div style="margin-top:10px">';
    qr.forEach(function(x){h+='<div class="row sp" style="padding:4px 0;border-top:1px solid var(--bd)"><span>'+(x.ok?'\u2705':'\u274c')+' <b>'+esc(x.name)+'</b></span><span class="mut">'+esc(x.info)+'</span></div>';});
    h+='</div>';
  }
  h+='</div><div class="card"><h3>Bug Reports Inbox ('+L.length+')</h3>';
  if(!L.length)h+='<div class="mut">No bugs logged yet — system healthy!</div>';
  L.forEach(function(b){
    h+='<div style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px"><div class="row sp"><span><span class="chip '+(b.severity==='critical'||b.severity==='error'?'bad':'ok')+'">'+esc(b.severity)+'</span> <b>#'+esc(b.id)+' '+esc(b.title)+'</b>'+(b.emailed?' <span class="chip ok">Emailed</span>':'')+'</span><span class="chip">'+esc(b.status)+'</span></div><div class="mut" style="margin-top:4px">'+esc(b.source)+' • '+esc(b.reporter_email||'')+' • '+esc(String(b.created_at||'').slice(0,16))+'</div>'+(b.details?'<div class="mut" style="margin-top:4px;white-space:pre-wrap">'+esc(String(b.details).slice(0,220))+'</div>':'')+(b.ai_diagnosis?'<div style="margin-top:4px;font-size:13px;color:var(--ac)">\ud83e\udd16 '+esc(b.ai_diagnosis)+'</div>':'')+'<div class="row" style="margin-top:6px">'+(b.screenshot_data?'<button class="btn sec sm" data-act="bugview" data-id="'+esc(b.id)+'">View \ud83d\udcf8</button>':'')+'<button class="btn sm" data-act="bugstat" data-id="'+esc(b.id)+'" data-s="fixed">Fixed</button><button class="btn sec sm" data-act="bugstat" data-id="'+esc(b.id)+'" data-s="investigating">Checking</button></div></div>';
  });
  return h+'</div>';
}

/* ---------- Course Access & Admin Launch Control ---------- */
var C_ENABLE_KEY='ca_studyos_courses_enabled', C_UNL_KEY='ca_studyos_unlocked_courses';
function getCourseStatus(){
  var def={ca:true,cs:true,cma:true,school:true,college:false,med_eng:false,gov:false};
  try{
    var s=localStorage.getItem(C_ENABLE_KEY);
    if(s){
      var parsed=JSON.parse(s);
      if(parsed&&typeof parsed==='object')return Object.assign({},def,parsed);
    }
  }catch(e){}
  return def;
}
function saveCourseStatus(s){
  s.ca=true; // CA is core and always enabled
  try{localStorage.setItem(C_ENABLE_KEY,JSON.stringify(s));}catch(e){}
  if(cloud.client&&cloud.isAdmin){
    Promise.resolve(cloud.client.rpc('admin_set_course_status',{p_status:s})).then(function(r){
      if(r&&r.error)return Promise.resolve(cloud.client.from('app_config').upsert({key:'courses_enabled',value:s})).catch(function(){});
    }).catch(function(){
      try{Promise.resolve(cloud.client.from('app_config').upsert({key:'courses_enabled',value:s})).catch(function(){});}catch(e){}
    });
  }
}
function setCourseEnabled(cid,val){
  var s=getCourseStatus();
  s[cid]=!!val;
  saveCourseStatus(s);
  render();
}
function unlockCourseForUser(cid){
  try{
    var cur=(localStorage.getItem(C_UNL_KEY)||'').split(',').filter(Boolean);
    if(cur.indexOf(cid)===-1){cur.push(cid);localStorage.setItem(C_UNL_KEY,cur.join(','));}
  }catch(e){}
}
function isCourseOpenForUser(cid,P){
  if(cid==='ca')return true;
  // 1. Admin / Owner / Platform Team / Local tester ALWAYS has full unrestricted access
  if(cloud.isAdmin||cloud.isOwner||cloud.isTeam||(typeof window!=='undefined'&&window.__st_adm))return true;
  // 2. Toggled ON by admin
  var s=getCourseStatus();
  if(s[cid]===true)return true;
  // 3. User already has an active profile in this course
  if(P&&courseOf(P).id===cid)return true;
  if(S.profiles&&S.profiles.some(function(p){var l=LEVELS[p.level];return l&&l.course===cid;}))return true;
  // 4. User accessed via direct course/referral link (auto-unlocked)
  try{
    var unl=(localStorage.getItem(C_UNL_KEY)||'').split(',');
    if(unl.indexOf(cid)!==-1)return true;
  }catch(e){}
  return false;
}

function courseControlCard(){
  if(!cloud.isAdmin&&!cloud.isOwner&&!cloud.isTeam&&(typeof window==='undefined'||!window.__st_adm))return '';
  var status=getCourseStatus();
  return '<div class="card" style="border:2px solid var(--ac)">'+
    '<div class="row sp" style="margin-bottom:8px">'+
      '<div><h3 style="margin:0">🎓 Course Visibility & Access Control (Admin)</h3>'+
      '<div class="mut" style="font-size:12.5px;margin-top:2px">Tick on/off which courses are open for public students. Unchecked courses remain hidden from public users unless they join via a direct link or already have a profile.</div></div>'+
      '<span class="chip ok" style="font-size:11px">Admin Control</span>'+
    '</div>'+
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:10px">'+
    Object.keys(COURSES).map(function(cid){
      var c=COURSES[cid],isCa=(cid==='ca'),isOn=isCa||(status[cid]!==false);
      return '<label class="card" style="margin:0;padding:12px 14px;cursor:'+(isCa?'default':'pointer')+';border-color:'+(isOn?'var(--ac)':'var(--bd)')+';background:'+(isOn?'var(--ac2)':'var(--card)')+';display:flex;align-items:center;gap:10px;transition:all .15s ease">'+
        '<input type="checkbox" data-chg="togglecourse" data-c="'+cid+'"'+(isOn?' checked':'')+(isCa?' disabled':'')+' style="margin:0;cursor:pointer">'+
        '<div style="flex:1;min-width:0">'+
          '<div class="row sp"><b style="font-size:13.5px;color:'+(isOn?'var(--ac)':'var(--tx)')+'">'+c.icon+' '+esc(c.name)+'</b>'+
          '<span class="chip '+(isOn?'ok':'mut')+'" style="font-size:10.5px;padding:2px 8px">'+(isCa?'Always ON':(isOn?'✓ Open':'🔒 Off'))+'</span></div>'+
          '<div class="mut" style="font-size:11px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(c.title)+'</div>'+
        '</div>'+
      '</label>';
    }).join('')+
    '</div>'+
    '<div class="row" style="margin-top:12px;gap:8px">'+
      '<button class="btn sm sec" data-act="enableallcourses" style="font-size:12px">Turn All Courses ON</button>'+
      '<button class="btn sm sec" data-act="resetcourses" style="font-size:12px">Core Only (CA / CS / CMA / School)</button>'+
    '</div>'+
  '</div>';
}

function adminCard(){
  if(!cloud.isAdmin)return '';
  var h='<div class="card"><h3>ICAI dates (admin)</h3><div class="mut">The app can look up ICAI’s announced dates. Nothing changes for anyone until you approve.</div><div style="margin-top:8px"><button class="btn sec" data-act="calcheck">Check ICAI now</button></div><label>Or paste the ICAI exam notice text (use this if the check says quota used up)</label><textarea id="cal-text" maxlength="12000" style="min-height:90px" placeholder="Paste the text of the exam schedule notice from icai.org"></textarea><div style="margin-top:6px"><button class="btn sec sm" data-act="calpaste">Read dates from this text</button></div>';
  var pd=cloud.pending||[];
  if(!pd.length)h+='<div class="mut" style="margin-top:8px">No dates waiting for approval.</div>';
  pd.forEach(function(p){
    var at=(p.proposed&&p.proposed.attempts)||{};
    h+='<div style="border-top:1px solid var(--bd);margin-top:10px;padding-top:8px">';
    Object.keys(at).forEach(function(lb){
      var a=at[lb];h+='<b>'+esc(lb)+'</b>';
      Object.keys(a.papers||{}).forEach(function(k){h+='<div class="row sp mut"><span>'+esc(PAPERS[k]?pfull(k):k)+'</span><span>'+esc(fmt(parse(a.papers[k])))+'</span></div>';});
      if(a.form&&a.form.last)h+='<div class="mut">Exam form last date: '+esc(fmt(parse(a.form.last)))+'</div>';
      if(a.result)h+='<div class="mut">Result: '+esc(a.result)+'</div>';
    });
    var src=(p.sources||[]).slice(0,3);
    if(src.length)h+='<div class="mut" style="margin-top:4px;word-break:break-all">Sources: '+src.map(esc).join(' , ')+'</div>';
    if(p.note)h+='<div class="mut">'+esc(p.note)+'</div>';
    h+='<div class="mut" style="margin-top:4px">Check these on icai.org before approving.</div><div class="row" style="margin-top:6px"><button class="btn" data-act="calok" data-id="'+esc(p.id)+'">Approve</button><button class="btn danger sm" data-act="calno" data-id="'+esc(p.id)+'">Reject</button></div></div>';
  });
  return h+'</div>';
}
function viewSettings(c){
  var P=c.P,L=LEVELS[P.level],lg=getLang(),html='<div class="card"><h3>Language</h3><select data-chg="lang"><option value="en"'+(lg==='en'?' selected':'')+'>English</option><option value="hg"'+(lg==='hg'?' selected':'')+'>Hinglish</option><option value="hi"'+(lg==='hi'?' selected':'')+'>\u0939\u093f\u0928\u094d\u0926\u0940</option></select></div>'+fsCard()+'<div class="card"><h3>Profile settings</h3>';
  html+='<label>Name</label><input type="text" id="st-name" value="'+esc(P.name)+'">';
  var curC=courseOf(P);
  var nextLvs=Object.keys(LEVELS).filter(function(k){return LEVELS[k].course===curC.id&&k!==P.level;});
  html+='<div style="margin:10px 0;padding:10px 12px;background:var(--ac2);border:1px solid var(--bd);border-radius:12px">'+
    '<div class="row sp"><div><b>Current Level: '+esc(L.name)+'</b><div class="mut" style="font-size:12px">Need to update or test a different stage?</div></div>'+
    (nextLvs.length?'<button class="btn sm" data-act="openlevelmodal" style="font-size:12px">⇄ Switch / Upgrade Level</button>':'')+
    '</div></div>';
  if(P.level!=='foundation'){
    html+='<label>Groups you are preparing for</label><div class="opt">'+Object.keys(L.groups).map(function(g){return '<label style="color:var(--tx)"><input type="checkbox" data-grp="'+g+'"'+(P.groups.indexOf(g)>=0?' checked':'')+'> '+L.groups[g].n+'</label>';}).join('')+'</div>';
  }
  var isCa=(courseOf(P).id==='ca');
  var icd=isCa?icaiStart(P.level,P.groups,aLabel(aIdx(parse(P.examDate)))):null;
  html+='<label>Exam start date</label><input type="date" id="st-date" value="'+esc(P.examDate)+'">';
  html+='<label>When do you study best?</label><select data-chg="ptime"><option value="">Not set</option>'+Object.keys(PTIME).map(function(k){return '<option value="'+k+'"'+(P.prefTime===k?' selected':'')+'>'+PTIME[k]+'</option>';}).join('')+'</select>';
  if(isCa){
    html+='<div class="mut" style="margin-top:4px">'+(P.dateAuto?(icd?'Following the ICAI schedule automatically.':'Estimate. Will be corrected automatically when ICAI publishes the date.'):'Set by you. ')+(icd&&P.examDate!==icd?' ICAI date is '+esc(fmt(parse(icd)))+'. ':'')+'</div>'+(icd&&P.examDate!==icd?'<div style="margin-top:6px"><button class="btn sec sm" data-act="useicai">Use ICAI date</button></div>':'');
  } else {
    html+='<div class="mut" style="margin-top:4px">Target exam date. Update this whenever your date sheet / exam timetable is announced.</div>';
  }
  html+='<label>Study hours per day</label><input type="number" id="st-hours" min="1" max="14" step="0.5" value="'+P.dailyHours+'">';
  html+='<label>Weekly goal (hours)</label><input type="number" id="st-wg" min="1" max="90" step="1" value="'+P.weeklyGoal+'">';
  html+='<label>Target marks per paper (used to find weak papers)</label><input type="number" id="st-target" min="40" max="100" step="1" value="'+P.target+'">';
  html+='<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" id="st-verify"'+(P.verify===false?'':' checked')+'> A chapter can be ticked only after studying it with the timer</label>';
  html+='<label>Weekly rest day</label><select id="st-rest"><option value="-1"'+(P.rest<0?' selected':'')+'>No rest day</option>'+DAYN.map(function(d,i){return '<option value="'+i+'"'+(P.rest===i?' selected':'')+'>'+d+'</option>';}).join('')+'</select>';
  html+='<div style="margin-top:12px"><button class="btn" data-act="saveset">Save settings</button></div></div>';
  html+=journeyCard(P,c.A);
  html+='<div class="card"><h3>Share this app</h3><div class="mut">Send the link to friends. Each person signs up with their own email and gets their own plan.</div><div style="margin-top:8px"><button class="btn sec" data-act="shareapp">Share app link</button></div></div>';
  html+='<div class="card"><h3>Backup</h3><div class="mut">Your data lives only in this browser. Export a backup file regularly and keep it safe. Importing adds profiles; it never overwrites existing ones.</div>'+(S.lastBackup?'<div class="mut" style="margin-top:6px">Last backup: '+esc(fmt(parse(S.lastBackup)))+'</div>':'')+'<div class="row" style="margin-top:10px"><button class="btn" data-act="exportshare">Back up and share</button><button class="btn sec" data-act="export">Export backup</button><button class="btn sec" data-act="import">Import backup</button><input type="file" id="impf" accept=".json,application/json" style="display:none" data-chg="importfile"></div></div>';
  html+='<div class="card"><h3>Danger zone</h3><button class="btn danger" data-act="delprof">Delete this profile</button></div>';
  html+=accessCard();
  var secGen=html;html='';
  html+='<div class="card"><h3>Daily reminder</h3><div class="mut">Adds a repeating study reminder to your phone calendar. Open the downloaded file and choose your calendar app.</div><div class="row" style="margin-top:8px">'+timeSel('rm-time','06:30')+'<button class="btn sec" data-act="icsdl">Download reminder</button></div></div>';
  html+=(DSK?dskNotifCard():(window.StudifyAndroid?pushCard():instCard()+dlCard(true)+pushCard()))+natCard()+timerOptsCard()+dskCard();
  var secRem=html;html='';
  html+=idCard();
  html+=proCard();
  html+=refCard();
  html+=cloudCard();
  html+=masterCard();
  html+='<div class="mut" style="margin:6px 0">App v1 \u2022 ICAI calendar '+esc(CAL.version)+(CFGTS.u_calendar?' (cloud updated '+esc(fmtTs(CFGTS.u_calendar))+')':'')+' \u2022 Syllabus '+esc(SYLVER)+(CFGTS.u_syllabus?' (cloud updated '+esc(fmtTs(CFGTS.u_syllabus))+')':'')+(CFGTS.checked?' \u2022 Last checked '+esc(fmtTs(CFGTS.checked)):'')+(CFGTS.board?' \u2022 Board data '+esc(CFGTS.board):'')+(CFGTS.hub?' \u2022 Study hubs '+esc(CFGTS.hub):'')+(cloud.user?' \u2022 '+(cloud.isAdmin?(cloud.isOwner?'You are the owner':'You are an admin'):(cloud.isTeam?'Team: '+esc(cloud.teamRole):'Not admin')):'')+'</div>';
  var secAcct=html;html='';
  html+=courseControlCard()+adminCard()+announceAdmin()+adminHub();var secAdm=html;html='';
  var secBugs=bugMonitorCard();
  html+=helpCard()+feedbackCard()+aboutCard()+privacyCard();
  var secHelp=html;
  var showAdm=!!(cloud.user&&cloud.isAdmin),showBugs=!!(cloud.user&&(cloud.isAdmin||cloud.isTeam));
  var tabs=[['gen','Profile'],['rem','Reminders'],['acct','Account']];if(showAdm){tabs.push(['adm','Admin']);tabs.push(['kb','AI memory']);}if(showBugs){tabs.push(['bugs','Bugs & QA']);}tabs.push(['help','Help']);
  var st=ui.stab||'gen';if((st==='adm'||st==='kb')&&!showAdm)st=showBugs&&st==='bugs'?'bugs':'gen';if(st==='bugs'&&!showBugs)st='gen';
  var bar='<div class="stabs" role="tablist">'+tabs.map(function(t){return '<button class="chip stab'+(st===t[0]?' on':'')+'" data-act="stab" data-s="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div>';
  if(ui.allSec)return secGen+secRem+secAcct+secAdm+secBugs+kbCard()+secHelp;
  var map={gen:secGen,rem:secRem,acct:secAcct,adm:secAdm,bugs:secBugs,kb:kbCard(),help:secHelp};
  return bar+map[st];
}

function startStudyModal(P,X){
  ui.studySheet=ui.studySheet||{k:(X.study&&X.study[0])||'',ch:'',dur:'2h',style:'focus'};
  var curK=ui.studySheet.k&&X.study&&X.study.indexOf(ui.studySheet.k)>=0?ui.studySheet.k:((X.study&&X.study[0])||'');
  ui.studySheet.k=curK;
  var subjPills=(X.study||[]).map(function(k){
    var on=k===curK;
    return '<button class="pill-btn '+(on?'on':'')+'" data-act="setstudysubj" data-k="'+k+'">'+esc(plab(k))+'</button>';
  }).join('');
  var chs=(P.papers[curK]&&P.papers[curK].ch||[]).filter(function(x){return !x.removed&&x.status!=='done';});
  var chOpts='<option value="">All / Any chapter</option>'+chs.map(function(x){
    return '<option value="'+x.id+'"'+(ui.studySheet.ch===x.id?' selected':'')+'>'+esc(lblOf(x))+'</option>';
  }).join('');
  var durs=['1h','2h','3h','4h','Custom'];
  var durPills=durs.map(function(d){
    var on=d===ui.studySheet.dur;
    return '<button class="pill-btn '+(on?'on':'')+'" data-act="setstudydur" data-d="'+d+'">'+d+'</button>';
  }).join('');
  var styles=[
    {id:'focus',icon:'⚡',tit:'Deep Focus',desc:'45m study • 10m break'},
    {id:'pomo',icon:'🍅',tit:'Pomodoro',desc:'25m study • 5m break'},
    {id:'long',icon:'🚀',tit:'Long Haul',desc:'50m study • 10m break'}
  ];
  var styleCards=styles.map(function(s){
    var on=s.id===(ui.studySheet.style||'focus');
    return '<div class="toolkit-item '+(on?'on':'')+'" style="cursor:pointer;'+(on?'border-color:var(--ac);background:var(--ac2)':'')+'" data-act="setstudystyle" data-s="'+s.id+'"><div class="row" style="gap:6px"><span style="font-size:18px">'+s.icon+'</span><b>'+s.tit+'</b></div><div class="mut" style="font-size:12px;margin-top:4px">'+s.desc+'</div></div>';
  }).join('');
  return '<div class="ov" onclick="if(event.target===this)act(\'closestudy\')"><div class="modal">'+
    '<div class="row sp"><h3>Start Study 📚</h3><button class="btn sec sm" data-act="closestudy">✕</button></div>'+
    '<div class="mut" style="margin-bottom:12px">Pick your subject and study style.</div>'+
    '<label style="margin-top:4px">SUBJECT</label><div class="pills-row">'+subjPills+'</div>'+
    '<label style="margin-top:12px">CHAPTER / TOPIC</label><select data-chg="setstudych" style="width:100%">'+chOpts+'</select>'+
    '<label style="margin-top:12px">DURATION</label><div class="pills-row">'+durPills+'</div>'+
    '<label style="margin-top:12px">STYLE</label><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px">'+styleCards+'</div>'+
    '<div class="row" style="margin-top:18px;gap:10px">'+
      '<button class="btn" style="flex:1" data-act="gostudynow">▶ Start Focus Timer</button>'+
      '<button class="btn sec" data-act="closestudy">Cancel</button>'+
    '</div>'+
  '</div></div>';
}

function courseSwitcherModal(P){
  var curC=courseOf(P);
  var curLevels=curC?Object.keys(LEVELS).filter(function(k){return LEVELS[k].course===curC.id;}):[];
  var levelStrip='';
  if(P&&curLevels.length>1){
    levelStrip='<div class="card" style="margin-bottom:14px;border:1px solid var(--ac);background:var(--ac2);border-radius:14px;padding:12px 14px">'+
      '<div style="font-size:12px;font-weight:700;color:var(--ac);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px">Active '+esc(curC.short)+' Level / Stage</div>'+
      '<div class="row" style="gap:6px;flex-wrap:wrap">'+
      curLevels.map(function(k){
        var isCur=P.level===k;
        return '<button class="btn sm '+(isCur?'ok':'sec')+'" data-act="applylevelswitch" data-lvl="'+k+'" style="flex:1;min-width:90px">'+(isCur?'✓ ':'')+esc(LEVELS[k].name.replace(/^CA\s+/i,''))+'</button>';
      }).join('')+
      '</div></div>';
  }
  var visibleCourses=Object.keys(COURSES).filter(function(cid){ return isCourseOpenForUser(cid, P); });
  var cards=visibleCourses.map(function(cid){
    var c=COURSES[cid];
    var isCur=(curC&&curC.id===cid);
    var profs=S.profiles.filter(function(p){var l=LEVELS[p.level];return l&&l.course===cid;});
    var profButtons=profs.map(function(p){
      var isAct=(P&&P.id===p.id);
      return '<button class="btn sm '+(isAct?'ok':'sec')+'" data-act="switchprof" data-id="'+p.id+'" style="margin-top:6px;width:100%">'+
        (isAct?'✓ Active: ':'')+esc(p.name)+' ('+esc(LEVELS[p.level]?LEVELS[p.level].name:p.level)+')</button>';
    }).join('');
    return '<div class="card" style="margin-bottom:12px;border:2px solid '+(isCur?'var(--ac)':'var(--bd)')+';background:'+(isCur?'var(--ac2)':'var(--card)')+';border-radius:16px;padding:14px 16px">'+
      '<div class="row sp">'+
        '<div class="row" style="gap:8px">'+
          '<span style="font-size:26px">'+c.icon+'</span>'+
          '<div><b style="font-size:16px;color:'+(isCur?'var(--ac)':'var(--tx)')+'">'+esc(c.name)+'</b>'+
          '<div class="mut" style="font-size:12px">'+esc(c.title)+'</div></div>'+
        '</div>'+
        (isCur?'<span class="chip ok">Current Suite</span>':'')+
      '</div>'+
      (profs.length?'<div style="margin-top:10px">'+profButtons+'</div>':'')+
      '<div style="margin-top:8px"><button class="btn sm '+(profs.length?'sec':'')+'" data-act="startcourseonb" data-c="'+cid+'" style="width:100%">＋ New '+esc(c.short)+' Study Plan</button></div>'+
    '</div>';
  }).join('');

  return '<div class="ov" onclick="if(event.target===this)act(\'closecourseswitcher\')"><div class="modal" style="max-width:520px;border-radius:20px;padding:20px 22px;background:var(--card);color:var(--tx)">'+
    '<div class="row sp" style="margin-bottom:12px"><b style="font-size:18px">Switch Course / Study Suite</b><button class="btn sec sm" data-act="closecourseswitcher">✕</button></div>'+
    '<div class="mut" style="margin-bottom:12px">Studify has dedicated study branches for each professional exam & school stream. No overlap, zero congestion.</div>'+
    levelStrip+
    '<div style="overflow-y:auto;max-height:60vh;padding-right:4px">'+cards+'</div>'+
    '</div></div>';
}

function switchProfileLevel(P, newLevel){
  var L=LEVELS[newLevel];
  if(!L)return;
  var oldL=P.level;
  P.level=newLevel;
  var newPapers={};
  var gks=Object.keys(L.groups);
  P.groups=gks.length===1?[gks[0]]:['G1','G2'];
  Object.keys(L.groups).forEach(function(g){
    L.groups[g].p.forEach(function(k){
      newPapers[k]={h:PAPERS[k].h,focus:false,conf:3,ch:starter(k)};
    });
  });
  P.papers=newPapers;
  P.hist=P.hist||{};
  if(P.attempts&&P.attempts.length){
    P.hist[oldL]=P.hist[oldL]||[];
    P.hist[oldL]=P.hist[oldL].concat(P.attempts);
    P.attempts=[];
  }
  if(L.course==='ca'){
    var idx=defaultAttemptIdx();
    P.examDate=iso(aDate(idx));
  } else {
    var stTarget=streamTargetOptions(L.course, newLevel, P.examDate);
    if(stTarget&&stTarget.options&&stTarget.options[0]){
      P.examDate=stTarget.options[0].date;
    }
  }
  P.dirty=true;
  commit();
}

function levelModal(P){
  var curC=courseOf(P);
  var lvs=Object.keys(LEVELS).filter(function(k){return LEVELS[k].course===curC.id;});
  return '<div class="ov" onclick="if(event.target===this)act(\'closelevelmodal\')"><div class="modal">'+
    '<div class="row sp"><h3>⇄ Switch / Upgrade Level</h3><button class="btn sec sm" data-act="closelevelmodal">✕</button></div>'+
    '<div class="mut" style="margin-bottom:12px">Select your active stage in '+esc(curC.name)+'. Your papers and syllabus will update automatically.</div>'+
    '<div class="grid" style="gap:10px">'+
    lvs.map(function(k){
      var isCur=P.level===k;
      return '<div class="card" style="margin:0;padding:12px;cursor:pointer;border-color:'+(isCur?'var(--ac)':'var(--bd)')+';background:'+(isCur?'var(--ac2)':'var(--card)')+'" data-act="applylevelswitch" data-lvl="'+k+'">'+
        '<div class="row sp"><b>'+esc(LEVELS[k].name)+'</b>'+(isCur?'<span class="chip ok">Active</span>':'<span class="btn sec sm">Switch →</span>')+'</div>'+
        '<div class="mut" style="font-size:12px;margin-top:4px">'+(LEVELS[k].groups?Object.keys(LEVELS[k].groups).map(function(g){return LEVELS[k].groups[g].n;}).join(' • '):'')+'</div>'+
      '</div>';
    }).join('')+
    '</div></div></div>';
}

function stageSwitchModal(P){
  var ss=ui.stageSwitch||{},oldL=LEVELS[P.level],newL=LEVELS[ss.lvl];
  if(!oldL||!newL)return '';
  var keys=[];Object.keys(oldL.groups).forEach(function(g){keys=keys.concat(oldL.groups[g].p);});
  var rows=keys.map(function(k){
    return '<div class="row sp" style="margin:6px 0;gap:10px"><label style="margin:0;flex:1;color:var(--tx)">'+esc(pfull(k))+'</label>'+
      '<input type="number" id="ss-'+k+'" min="0" max="100" step="1" inputmode="numeric" placeholder="/100" value="'+esc(ss.m&&ss.m[k]!=null?ss.m[k]:'')+'" style="width:110px"></div>';
  }).join('');
  return '<div class="ov"><div class="modal" style="max-width:520px;border-radius:20px;padding:20px 22px;background:var(--card);color:var(--tx)">'+
    '<div class="row sp" style="margin-bottom:8px"><b style="font-size:18px">Before you move to '+esc(newL.name)+'</b><button class="btn sec sm" data-act="stageswitchcancel">\u2715</button></div>'+
    '<div class="mut" style="margin-bottom:10px">Enter your <b>'+esc(oldL.name)+'</b> marks first. They are saved in your results history so your progress is not lost.'+(oldL.course==='ca'?' (Pass: 40+ in every paper and 50% overall.)':'')+'</div>'+
    '<label>Result name</label><input type="text" id="ss-label" value="'+esc(ss.label!=null?ss.label:(oldL.name+' result'))+'">'+
    '<label>Result date</label><input type="date" id="ss-date" value="'+esc(ss.date||iso(new Date()))+'">'+
    '<div style="margin-top:8px">'+rows+'</div>'+
    '<label style="color:var(--tx);display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" id="ss-skip"'+(ss.skip?' checked':'')+'> I have not attempted '+esc(oldL.name)+' yet (skip marks)</label>'+
    '<div class="row" style="margin-top:14px"><button class="btn" data-act="stageswitchsave">Save marks &amp; switch</button><button class="btn sec" data-act="stageswitchcancel">Cancel</button></div>'+
  '</div></div>';
}

function modalHtml(c){
  if(ui.shareSheet)return shareSheetModal();
  if(ui.msearch)return msModal(c.P);
  if(ui.stageSwitch)return stageSwitchModal(c.P);
  if(ui.courseSwitcher)return courseSwitcherModal(c.P);
  if(ui.levelModal)return levelModal(c.P);
  if(ui.startStudy)return startStudyModal(c.P,c.X);
  var m=ui.modal;if(!m)return '';
  var P=c.P;
  if(m.type==='msg')return '<div class="ov"><div class="modal"><h3>'+esc(m.title)+'</h3><p>'+esc(m.body)+'</p><button class="btn" data-act="mclose">OK</button></div></div>';
  var L=LEVELS[P.level],keys=[];
  Object.keys(L.groups).forEach(function(g){keys=keys.concat(L.groups[g].p);});
  var po=keys.map(function(k){return '<option value="'+k+'"'+(k===m.k?' selected':'')+'>'+esc(pfull(k))+'</option>';}).join('');
  var chs=(P.papers[m.k]?P.papers[m.k].ch:[]).map(function(ch){return '<option value="'+ch.id+'"'+(m.ch===ch.id?' selected':'')+'>'+esc(ch.name)+'</option>';}).join('');
  return '<div class="ov"><div class="modal"><h3>Session review</h3>'+
    '<label>Paper</label><select id="sm-k" data-chg="smpaper">'+po+'</select>'+
    '<label>Chapter (optional)</label><select id="sm-ch"><option value="">\u2014 none \u2014</option>'+chs+'</select>'+
    '<label>Minutes actually studied</label><input type="number" id="sm-min" min="5" step="5" value="'+(m.min||60)+'">'+
    '<label>How well did you understand? (optional)</label><select id="sm-rate"><option value="">\u2014</option>'+[1,2,3,4,5].map(function(n){return '<option value="'+n+'"'+(m.rate==n?' selected':'')+'>'+n+(n===1?' (lost)':(n===5?' (clear)':''))+'</option>';}).join('')+'</select>'+
    '<label>Mistakes or confusing points (optional)</label><textarea id="sm-mis">'+esc(m.mis||'')+'</textarea>'+
    '<label>Pending work left (optional)</label><input type="text" id="sm-pen" value="'+esc(m.pen||'')+'">'+
    '<label style="color:var(--tx);display:flex;gap:6px;align-items:center"><input type="checkbox" id="sm-done"> I finished this chapter (schedule revisions)</label>'+
    '<div class="row" style="margin-top:14px"><button class="btn" data-act="msave">Save session</button><button class="btn sec" data-act="mclose">Cancel</button></div></div></div>';
}

/* ---------- render ---------- */
/* ---------- Daily homework + repeated questions ---------- */
var HWQ={},HWAI={};
function hwKeys(P){var L=LEVELS[P.level];if(!L)return Object.keys(P.papers);var pks=[];Object.keys(L.groups).forEach(function(g){pks=pks.concat(L.groups[g].p);});return Object.keys(P.papers).filter(function(k){return pks.indexOf(k)>=0;});}
function hwS(P){if(!P.hw)P.hw={strict:false,dl:0,days:{},seen:{}};if(!P.hw.days)P.hw.days={};if(!P.hw.seen)P.hw.seen={};return P.hw;}
function hwLoad(k){
  if(HWQ[k])return Promise.resolve(HWQ[k]);
  return fetch(SBASE+'qbank/qb-'+k+'.json',{cache:'no-cache'}).then(function(r){return r.ok?r:fetch(SBASE+'qb-'+k+'.json',{cache:'no-cache'});}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){j.map={};(j.q||[]).forEach(function(x){if(x&&x.t==='m'&&Array.isArray(x.o)){x.o=x.o.map(hwOptClean);}j.map[x.i]=x;});HWQ[k]=j;aiMerge(k);return j;}).catch(function(){HWQ[k]={q:[],rep:[],map:{},bad:1};return HWQ[k];});
}
function hwLoadAll(P,cb){var ks=hwKeys(P),need=ks.filter(function(k){return !HWQ[k];});if(!need.length)return;Promise.all(need.map(hwLoad)).then(function(){try{renderKeep();}catch(e){}});}
function hRand(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;}
function hwNorm(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'');}
function hwTick(P,k){var o={},ns=(hwS(P).ns||{})[k]||{};(P.papers[k].ch||[]).forEach(function(c){if(c.removed)return;if(c.status==='done'||c.status==='learning'){var n=c.name||((c.grp?c.grp+' › ':'')+c.unit);if(!ns[n])o[n]=1;}});return o;}
function hwCands(P,k,B0){
  var B={q:(B0.q||[]).filter(hwOk)};
  var tk=hwTick(P,k),names=Object.keys(tk);if(!names.length)return [];
  var c=B.q.filter(function(x){return tk[x.c];});if(c.length)return c;
  var nn=names.map(hwNorm);
  c=B.q.filter(function(x){var y=hwNorm(x.c);return nn.some(function(z){return z&&y&&(y===z||y.indexOf(z)>=0||z.indexOf(y)>=0);});});
  return c;
}
function hwGen(P){
  var H=hwS(P),td=iso(today()),day=H.days[td];if(!day)day=H.days[td]={items:{}};
  var par=Math.floor(today().getTime()/86400000)%2,ch=false;
  hwKeys(P).forEach(function(k){
    var B=HWQ[k];if(!B||B.bad)return;
    var it=day.items[k];if(it&&it.id){var qq0=B.map&&B.map[it.id];if(!(qq0&&!it.done&&!it.ans&&!it.img&&!hwOk(qq0)))return;delete day.items[k];}
    var cands=hwCands(P,k,B);
    if(!cands.length)return;
    var m=cands.filter(function(x){return x.t==='m';}),d=cands.filter(function(x){return x.t==='d';});
    var pool=(m.length&&d.length)?(par?m:d):(m.length?m:d);
    var minSeen=Math.min.apply(null,pool.map(function(x){return H.seen[x.i]||0;}));
    var pick=pool.filter(function(x){return (H.seen[x.i]||0)===minSeen;});
    var q=pick[Math.floor(hRand(td+k)*pick.length)];
    day.items[k]={id:q.i,t:q.t,c:q.c,done:false};ch=true;
  });
  if(ch){P.dirty=true;save();}
  return day;
}
function hwStats(P){
  var H=hwS(P),n=0,dn=0,sc=0,mx=0,from=iso(addDays(today(),-6));
  Object.keys(H.days).forEach(function(d){if(d<from)return;var its=H.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.id)return;n++;if(x.done){dn++;if(x.mx){sc+=x.sc||0;mx+=x.mx;}}});});
  return {n:n,dn:dn,pct:mx?Math.round(sc/mx*100):null};
}
function hwOverdue(P){
  var H=hwS(P);if(!H.strict)return 0;
  var t=today(),wd=t.getDay(),back=(wd-H.dl+7)%7,dl=iso(addDays(t,-back)),td=iso(t),n=0;
  Object.keys(H.days).forEach(function(d){if(d>dl||d>=td)return;var its=H.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(x&&x.id&&!x.done)n++;});});
  return n;
}
function hwTodayCard(P){
  if(courseOf(P).id!=='ca')return '';
  var H=hwS(P);hwLoadAll(P);var day=hwGen(P),od=hwOverdue(P);
  if(!od)return '';
  return '<div class="card" style="border-color:var(--ac)"><div class="row sp"><div><b>Homework pending</b><div class="mut" style="color:var(--ac)">You are reading the same content if you did not submit your daily homework/test. '+od+' question'+(od>1?'s are':' is')+' from earlier days still pending.</div></div><button class="btn sm" data-act="tab" data-t="hw">Open</button></div></div>';
}
function hwPerfCard(P){
  if(courseOf(P).id!=='ca')return '';
  var H=hwS(P),n=0,dn=0,sc=0,mx=0,from=iso(addDays(today(),-29));
  Object.keys(H.days).forEach(function(d){if(d<from)return;var its=H.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.id)return;n++;if(x.done){dn++;if(x.mx){sc+=x.sc||0;mx+=x.mx;}}});});
  if(!n)return '';
  return '<div class="card"><div class="row sp"><b>Daily homework (last 30 days)</b><button class="btn sec sm" data-act="tab" data-t="hw">Open</button></div><div class="mut" style="margin-top:6px">Done '+dn+' of '+n+(mx?' \u2022 Score '+Math.round(sc/mx*100)+'% ('+(Math.round(sc*2)/2)+' / '+mx+' marks)':'')+'</div></div>';
}
/* ===== v1.24: clean question text ===== */
function hwOk(q){return !(q&&q.t==='d'&&/^[a-z]/.test(String(q.q||'').trim()));}
function hwOptClean(opt){
  var o=String(opt||'').trim();
  o=o.replace(/\s*[\(\[]\s*(?:\d+\s*(?:MCQs?\s*of\s*)?)?\d+(?:\s*x\s*\d+)?\s*marks?(?:\s*each)?[^\)\]]*[\)\]].*$/i,'');
  o=o.replace(/\s*(?:(?:Case\s*Scenario|case\s*scenario)[^a-zA-Z0-9]*.*)$/i,'');
  o=o.replace(/\s*(?:(?:Division\s*[A-Z]|Multiple\s*Choice\s*Questions|Independent\s*case\s*scenario)[^a-zA-Z0-9]*.*)$/i,'');
  o=o.replace(/\s*(?:(?:Read\s+the\s+following|Following\s+information\s+is\s+given|Read\s+the\s+information|Based\s+on\s+the\s+(?:above|information)|Answer\s+(?:the\s+following|any))[^\n]*.*)$/i,'');
  o=o.replace(/\s*\(\d{1,2}[-–]\d{1,2}\.?\)\s*.*$/i,'');
  o=o.replace(/\s+\d+\s*$/,'');
  o=o.replace(/`\s*/g,'₹ ');
  return o.trim();
}
function hwFmt(t){
  t=String(t||'').replace(/[ \t\r\f]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
  t=t.replace(/([.?:;)])\s\d{1,2}\s(?=\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)\)\s)/g,'$1 ');
  var rn=/\s(?=\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)\)\s)/g,an=/\s(?=\([A-D]\)\s)/g;
  if((t.match(rn)||[]).length>=2)t=t.replace(rn,'\n');
  if((t.match(an)||[]).length>=2)t=t.replace(an,'\n');
  t=t.replace(/\s(?=(?:You are required to|Required:|Case Scenario|Case scenario)\b)/g,'\n\n');
  t=t.replace(/`\s*/g,'₹ ');
  return t;
}
function hwSplit(q){
  var t=String((q&&q.q)||'').trim(),ctx='',main=t;
  if(q&&q.t==='m'){
    var cands=[];
    var re=/(?:^|[\s\n])(\d{1,2})\.\s+(?=[A-Z])/g,m;
    while((m=re.exec(t)))cands.push(m.index+(m[0].charAt(0)===' '||m[0].charAt(0)==='\n'?1:0));
    var fr=/(?:^|[\s\n])\([A-D]\)(?:\s*The\s*reductio[a-z]*|\s*[\w\s]{0,25}?\.\.\.|\s*)\s+(?=[A-Z][a-zA-Z0-9])/gi;
    while((m=fr.exec(t)))cands.push(m.index+m[0].length);
    var lr=/(?:^|[\s\n])\([A-D]\s+(?=[A-Z][a-z])/gi;
    while((m=lr.exec(t)))cands.push(m.index+m[0].length);
    cands.sort(function(a,b){return a-b;});
    var best=-1;
    for(var i=0;i<cands.length;i++){if(cands[i]>=40)best=cands[i];}
    if(best>0){
      ctx=t.slice(0,best).trim();
      main=t.slice(best).trim();
      ctx=ctx.replace(/\s*\([A-D]\)(?:\s*The\s*reductio[a-z]*|\s*[\w\s]{0,25}?\.\.\.|\s*)$/i,'').replace(/\s*\([A-D]$/i,'');
    }
    main=main.replace(/^\([A-D]\)(?:\s*The\s*reductio[a-z]*|\s*[\w\s]{0,25}?\.\.\.|\s*)\s+/i,'');
    main=main.replace(/^\([A-D]\s+/i,'');
    main=main.replace(/^The\s+reductio\w*\s+/i,'');
  }
  return {ctx:ctx,main:main};
}
function hwQHtml(q,sty){
  var p=hwSplit(q),h='';
  if(p.ctx)h+='<details style="margin-top:8px"><summary class="mut">Case scenario and earlier questions</summary><div class="mut" style="white-space:pre-wrap;line-height:1.5;margin-top:6px">'+esc(hwFmt(p.ctx))+'</div></details>';
  return h+'<div style="white-space:pre-wrap;line-height:1.5;'+(sty||'margin-top:8px')+'">'+esc(hwFmt(p.main))+'</div>';
}
function hwItemHtml(P,k,it,day,dd){
  var dq=dd?' data-d="'+dd+'"':'',sx=dd?'-'+dd:'',hk=k+(dd||'');
  var B=HWQ[k],q=B&&B.map&&B.map[it.id];if(!q)return '';
  var h='<div class="card"><div class="row sp"><b>'+esc(pfull(k))+'</b><span class="chip">'+(q.t==='m'?'MCQ':'Written')+' • '+q.mk+' mark'+(q.mk>1?'s':'')+'</span></div><div class="mut">'+esc(q.c)+' • from '+esc(q.s)+'</div>';
  h+=hwQHtml(q);
  var ref=q.r?'<a class="btn sec sm" href="'+esc(sUrl(q.r))+'" target="_blank" rel="noopener">Open answers</a>':'';
  if(q.t==='m'){
    var L=['a','b','c','d'];
    q.o.forEach(function(o,i){
      var sty='text-align:left;margin-top:6px;display:block;width:100%';
      if(it.done){if(L[i]===q.a)sty+=';border-color:var(--ok);background:rgba(60,160,90,.18)';else if(i===it.ans)sty+=';border-color:#c44;background:rgba(200,70,70,.18)';}
      h+='<button class="btn sec" style="'+sty+'"'+(it.done?' disabled':' data-act="hwopt" data-k="'+k+'" data-o="'+i+'"'+dq)+'><b>'+L[i].toUpperCase()+'.</b> '+esc(hwOptClean(o))+'</button>';
    });
    if(it.done)h+='<div style="margin-top:8px"><span class="chip '+(it.ok?'ok':'bad')+'">'+(it.ok?'Correct':'Wrong. Right answer: '+q.a.toUpperCase())+'</span> '+ref+'</div>';
  }else{
    h+='<div class="mut" style="margin-top:8px">Write the answer on paper, take a photo (up to 3 pages) and add it here. Press Mark done and your answer is checked automatically.</div>';
    h+='<div class="row" style="margin-top:8px"><input type="file" accept="image/*" data-chg="hwimg" data-k="'+k+'"'+dq+'>'+(it.img?'<span class="chip ok">'+(typeof it.img==='number'?it.img:1)+' photo saved</span>':'')+'</div>';
    if(!it.done){
      var bz=HWAI['c'+hk]&&HWAI['c'+hk].busy;
      h+='<div class="row" style="margin-top:8px;gap:8px;align-items:center">'+ref+'<span class="mut">My marks (only if auto check fails)</span><input type="number" min="0" max="'+q.mk+'" step="0.5" id="hw-sc-'+k+sx+'" style="width:80px" placeholder="0-'+q.mk+'"><button class="btn sm" data-act="hwdone" data-k="'+k+'"'+dq+(bz?' disabled':'')+'>'+(bz?'Checking...':'Mark done')+'</button></div>';
    }else h+='<div style="margin-top:8px"><span class="chip ok">Done • '+it.sc+'/'+it.mx+(it.ai?' • checked':'')+'</span> '+ref+'</div>'+(it.fb?'<div class="mut" style="margin-top:6px;white-space:pre-wrap">'+esc(it.fb)+'</div>':'')+(it.et&&ETY[it.et]?'<div class="mut" style="margin-top:4px">Main reason for lost marks: '+ETY[it.et]+'</div>':'')+(typeof it.ps==='number'?'<div class="mut" style="margin-top:4px">Presentation: '+it.ps+'/5'+(it.pt?' \u2022 '+esc(it.pt):'')+' (AI guidance, not an ICAI mark)</div>':'');
  }
  if(!it.done)h+=dd?'<div style="margin-top:8px"><button class="btn sec sm" data-act="hwdrop" data-k="'+k+'" data-d="'+dd+'">Remove from pending</button></div>':'<div style="margin-top:8px"><button class="btn sec sm" data-act="hwskip" data-k="'+k+'">I have not studied this topic yet</button></div>';
  if(isProUser()){
    h+='<div style="margin-top:8px"><button class="btn sec sm" data-act="hwai" data-k="'+k+'"'+(HWAI[k]&&HWAI[k].busy?' disabled':'')+'>'+(HWAI[k]&&HWAI[k].busy?'Thinking...':'AI: one new similar question')+'</button></div>';
    if(HWAI[k]&&HWAI[k].txt)h+='<div class="card" style="margin-top:8px"><div style="white-space:pre-wrap;line-height:1.5">'+esc(HWAI[k].txt)+'</div></div>';
  }
  return h+'</div>';
}
function viewHW(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(P).name)+'</h3><div class="mut">Daily homework sets are tailored for Studify CA. Practice your syllabus chapters in <b>Papers</b>.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  var H=hwS(P);
  hwLoadAll(P);var day=hwGen(P),st=hwStats(P),h='<div class="card"><div class="row sp"><h3>Daily homework</h3></div><div class="mut">One question for each subject, taken from chapters you have started or finished. It is like homework: finish it and it counts in your performance.</div>';
  h+='<div class="row sp" style="margin-top:8px"><span>Last 7 days</span><b>'+st.dn+' / '+st.n+' done'+(st.pct!==null?' • score '+st.pct+'%':'')+'</b></div>';
  h+='<label style="display:flex;gap:6px;align-items:center;color:var(--tx);margin-top:10px"><input type="checkbox" data-chg="hwstrict"'+(H.strict?' checked':'')+'> Strict mode (remind me if homework is pending)</label><div class="mut" style="margin-top:4px">Turn on Notifications in Settings to also get a reminder on your phone at 6 PM.</div>';
  if(H.strict)h+='<div class="row" style="margin-top:6px;gap:8px;align-items:center"><span class="mut">Weekly deadline</span><select data-chg="hwdl">'+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(function(d,i){return '<option value="'+i+'"'+(H.dl===i?' selected':'')+'>'+d+'</option>';}).join('')+'</select></div>';
  h+='</div>';
  var keys=hwKeys(P),any=false;
  if(H.ns&&Object.keys(H.ns).some(function(z){return Object.keys(H.ns[z]).length;}))h+='<div class="mut" style="margin:6px 0">You skipped some topics. <button class="btn sec sm" data-act="hwresetns">Bring them back</button></div>';
  keys.forEach(function(k){
    var it=day.items[k];
    if(!it||!it.id){h+='<div class="card"><b>'+esc(pfull(k))+'</b><div class="mut">'+(HWQ[k]&&!HWQ[k].bad?'No question yet. Mark a chapter of this subject as Learning or Done in Papers.':(HWQ[k]&&HWQ[k].bad?'Questions for this subject are not available yet. The admin needs to upload its question file (qb-xx.json).':'Loading...'))+'</div></div>';return;}
    any=true;h+=hwItemHtml(P,k,it,day);
  });
  var td0=iso(today()),from0=iso(addDays(today(),-13)),pend=[];
  Object.keys(H.days).sort().reverse().forEach(function(z){if(z>=td0||z<from0)return;var its=H.days[z].items;Object.keys(its).forEach(function(k){var x=its[k];if(x&&x.id&&!x.done&&HWQ[k]&&HWQ[k].map&&HWQ[k].map[x.id])pend.push([z,k,x]);});});
  if(pend.length){
    h+='<h2>Pending from earlier days</h2><div class="card"><div class="mut">You can finish these now. They count for the day they were given. Remove the ones you do not want to do.</div><div style="margin-top:8px"><button class="btn sec sm" data-act="hwdropall">Remove all old pending</button></div></div>';
    pend.forEach(function(r){h+='<div class="mut" style="margin:10px 0 2px">'+esc(r[0])+'</div>'+hwItemHtml(P,r[1],r[2],H.days[r[0]],r[0]);});
  }
  return h;
}
function repCnt(B){var rc={};(B.rep||[]).forEach(function(r){rc[r.c]=(rc[r.c]||0)+1;});return rc;}
function rcOf(rc,name){if(rc[name])return rc[name];var i=String(name).indexOf(' \u203a ');return i>0?(rc[name.slice(0,i)]||0):0;}
function cMatch(c,name){return c===name||String(name).indexOf(c+' \u203a ')===0;}
/* ===== v1.4: quick revision tab ===== */
var QRB={};
function qrS(P){if(!P.rv)P.rv={};return P.rv;}
function qrLoad(){
  if(!cloud.client||!cloud.user||cloud.rcTried)return;cloud.rcTried=true;cloud.rc=cloud.rc||{};
  cloud.client.from('rev_charts').select('key,content,updated_at').then(function(r){if(!r.error&&r.data){r.data.forEach(function(x){cloud.rc[x.key]=x;});}else cloud.rcErr=r.error?r.error.message:'';try{renderKeep();}catch(e){}});
}
function qrDays(t){if(!t)return null;return Math.floor((Date.now()-t)/864e5);}
function qrRank(P){
  var out=[],R=qrS(P);
  hwKeys(P).forEach(function(k){
    var B=HWQ[k];if(!B||B.bad)return;
    var chs=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}),pa=pwAll(P,k),rc=repCnt(B),tot=0;
    chs.forEach(function(x){tot+=Number(pa[x.id])||0;});
    chs.forEach(function(x,i){
      var sh=tot?(Number(pa[x.id])||0)/tot*100:0,n=rc[x.name]||0,e=(R[k]&&R[k][x.name])||{n:0,at:0};
      var dd=qrDays(e.at),score=sh+n*3+(e.n?0:12)+(dd===null?0:Math.min(dd,14))-(e.n>=3?10:0);
      if(sh+n===0)return;
      out.push({k:k,i:i,x:x,sh:Math.round(sh),n:n,e:e,dd:dd,score:score});
    });
  });
  out.sort(function(a,b){return b.score-a.score;});return out;
}
function qrRowBtn(k,i,e){return '<button class="btn sm'+(e.n?' sec':'')+'" data-act="qrdone" data-k="'+k+'" data-i="'+i+'">Revised'+(e.n?' ('+e.n+'x)':'')+'</button>';}
var QRPR={high:['#d94b4b','Must revise','Most marks / repeated'],medium:['#d9962b','Important','Revise next'],low:['#3f9a64','If time permits','Lower weight']};
function qrPri(x){x=String(x||'').toLowerCase();return QRPR[x]?x:(/high|must|top|1/.test(x)?'high':(/low|slow|less|3/.test(x)?'low':'medium'));}
function qrChart(ch,P,k){
  if(!ch||!ch.content||!Array.isArray(ch.content.topics))return '';
  var R=(qrS(P)[k])||{};
  var h='<div class="card"><div class="row sp"><b>'+esc(pfull(k)+' \u2013 Quick revision')+'</b><button class="btn sec sm" data-act="qrimg">Save as PDF</button></div><div class="mut" style="margin-top:4px">Made by AI from the ICAI syllabus. Check important points in ICAI material.</div>'+
    '<div class="row" style="gap:10px;margin-top:8px;flex-wrap:wrap">'+Object.keys(QRPR).map(function(x){return '<span style="display:inline-flex;gap:6px;align-items:center;font-size:12px"><i style="width:12px;height:12px;border-radius:3px;background:'+QRPR[x][0]+';display:inline-block"></i>'+QRPR[x][1]+' ('+QRPR[x][2]+')</span>';}).join('')+'</div></div>';
  h+='<div id="qr-chart" style="padding:10px;background:#fff;color:#1b1f27;border-radius:10px"><div style="text-align:center;font-weight:800;font-size:17px;margin-bottom:10px">'+esc(pfull(k)+' \u2013 Quick revision')+'</div>';
  ch.content.topics.forEach(function(t,ti){
    t.chapter=String(t.chapter||'').split(' | ')[0].replace(/\s*\(?\d+ repeated.*$/i,'').trim();
    var pr=qrPri(t.priority),c=QRPR[pr][0],e=R[t.chapter]||null;
    h+='<div class="qt" id="qt-'+ti+'" style="border:2px solid '+c+';border-radius:12px;margin-bottom:12px;overflow:hidden">'+
      '<div style="background:'+c+';color:#fff;padding:8px 10px;display:flex;justify-content:space-between;gap:8px"><b>'+esc(t.chapter||'')+'</b><span style="font-size:12px;white-space:nowrap">'+QRPR[pr][1]+'</span></div><div style="padding:10px">';
    if(t.explain)h+='<div style="font-size:14px;line-height:1.6;margin-bottom:8px">'+esc(t.explain)+'</div>';
    if(Array.isArray(t.terms)&&t.terms.length)h+='<div style="margin:8px 0;border:1px solid #d9dde5;border-radius:8px;overflow:hidden">'+t.terms.map(function(x,n){return '<div style="padding:6px 8px;font-size:13px;line-height:1.45;background:'+(n%2?'#f6f7fa':'#fff')+'"><b>'+esc(x&&x.t||'')+'</b>: '+esc(x&&x.d||'')+'</div>';}).join('')+'</div>';
    if(Array.isArray(t.flow)&&t.flow.length)h+='<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0">'+t.flow.map(function(f,i){return (i?'<span style="color:'+c+';font-weight:800">→</span>':'')+'<span style="border:1.5px solid '+c+';border-radius:8px;padding:4px 8px;font-size:12.5px;background:#fff">'+esc(f)+'</span>';}).join('')+'</div>';
    if(Array.isArray(t.points)&&t.points.length)h+='<ul style="margin:6px 0 0 18px;padding:0;line-height:1.55;font-size:13.5px">'+t.points.map(function(x){return '<li style="margin-bottom:4px">'+esc(x)+'</li>';}).join('')+'</ul>';
    if(t.example)h+='<div style="margin-top:8px;background:#eef4ff;border-radius:8px;padding:8px;font-size:13px;line-height:1.5"><b>Example:</b> '+esc(t.example)+'</div>';
    if(Array.isArray(t.formulas)&&t.formulas.length)h+='<div style="margin-top:8px;background:#f1f3f7;border-radius:8px;padding:6px 8px;font-family:monospace;font-size:12.5px;white-space:pre-wrap">'+t.formulas.map(esc).join('\n')+'</div>';
    if(t.trap)h+='<div style="margin-top:8px;font-size:13px;color:#a02f2f"><b>Common mistake:</b> '+esc(t.trap)+'</div>';
    if(ACC.tts&&window.speechSynthesis)h+='<div data-html2canvas-ignore="true" style="margin-top:8px"><button class="btn sec sm" data-act="qrspeak" data-i="'+ti+'">Listen</button></div>';
    h+='</div></div>';
  });
  if(Array.isArray(ch.content.mnemonics)&&ch.content.mnemonics.length)h+='<div style="border:2px dashed #6a7bd1;border-radius:12px;padding:10px"><b>Memory tricks</b><ul style="margin:6px 0 0 18px;padding:0;line-height:1.5;font-size:13.5px">'+ch.content.mnemonics.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  return h+'</div>';
}
function qrSaveImg(){
  var el=document.getElementById('qr-chart');if(!el){toast('Chart not found');return;}
  function go(){window.html2canvas(el,{backgroundColor:'#ffffff',scale:2}).then(function(cv){var a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='quick-revision-'+(ui.qrK||'chart')+'.png';document.body.appendChild(a);a.click();a.remove();toast('Image saved');}).catch(function(){toast('Could not make the image');});}
  if(window.html2canvas){go();return;}
  toast('Making image...');var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';sc.onload=go;sc.onerror=function(){toast('Could not load the image tool. Check internet.');};document.head.appendChild(sc);
}

function qrSavePdf(){
  var el=document.getElementById('qr-chart');if(!el){toast('Chart not found');return;}
  var cl=el.cloneNode(true);Array.prototype.forEach.call(cl.querySelectorAll('[data-html2canvas-ignore]'),function(n){n.remove();});
  var h='<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc('Quick revision '+pfull(ui.qrK||''))+'</title><style>@page{size:A4;margin:12mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Arial,sans-serif;margin:0;color:#1b1f27}.qt{break-inside:avoid;page-break-inside:avoid}ul,li{break-inside:avoid}#qr-chart{border-radius:0!important;padding:0!important}.hint{background:#fff7d6;border:1px solid #e3c85a;padding:8px;font-size:13px;margin-bottom:10px}@media print{.hint{display:none}}</style></head><body><div class="hint">Print window will open. Choose <b>Save as PDF</b> as the printer, then Save.</div>'+cl.outerHTML+'<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body></html>';
  var w=window.open('','_blank');if(!w){toast('Allow pop-ups, then tap Save as PDF again');return;}w.document.write(h);w.document.close();
}
/* ===== v1.8: accessibility + exam-day checklist + error types ===== */
var ACC={lh:false,hc:false,rm:false,tts:false};
try{var _a=JSON.parse(localStorage.getItem('studify-acc')||'null');if(_a)ACC=Object.assign(ACC,_a);}catch(e){}
function accApply(){var h=document.documentElement;if(!h||!h.classList)return;h.classList.toggle('acc-lh',!!ACC.lh);h.classList.toggle('acc-hc',!!ACC.hc);h.classList.toggle('acc-rm',!!ACC.rm);}
function accSave(){try{localStorage.setItem('studify-acc',JSON.stringify(ACC));}catch(e){}accApply();}
function accSpeak(t){
  if(!window.speechSynthesis){toast('Your phone or browser cannot read aloud');return;}
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(String(t).slice(0,4000));u.lang='en-IN';u.rate=0.95;speechSynthesis.speak(u);}catch(e){toast('Could not read aloud');}
}
function accessCard(){
  function row(k,l,d){return '<label style="display:flex;gap:10px;align-items:flex-start;margin-top:10px;color:var(--tx)"><input type="checkbox" data-chg="accset" data-k="'+k+'"'+(ACC[k]?' checked':'')+'><span><b>'+l+'</b><div class="mut">'+d+'</div></span></label>';}
  return '<div class="card"><h3>Reading comfort</h3><div class="mut">Optional. These only change how this app looks on this device.</div>'+
    row('lh','More line spacing','Wider lines and letter spacing for easier reading.')+
    row('hc','Higher contrast','Stronger text and borders.')+
    row('rm','Reduce motion','Turns off animations and smooth scrolling.')+
    row('tts','Show Listen buttons','Read revision notes aloud (uses your device voice).')+
    (ACC.tts?'<div style="margin-top:10px"><button class="btn sec sm" data-act="accstop">Stop reading</button></div>':'')+'</div>';
}
var XDEF=['Admit card (printed copy)','Photo ID card','Pens, pencils and other items allowed in the ICAI instructions','Exam centre address and route checked','Reporting time noted','Phone photo of admit card and ID (backup)','Emergency contact saved','Last revision cut-off time decided','Sleep and wake time planned'];
function xdS(P){if(!P.xd)P.xd={items:XDEF.map(function(t){return {t:t,done:false};}),f:{}};return P.xd;}
function xdCard(P){
  var X=xdS(P),dl='';try{var dd=Math.round((parse(P.examDate)-today())/864e5);if(dd>=0)dl=dd+' days to your exam';}catch(e){}
  var h='<div class="card"><h3>Exam-day checklist</h3><div class="mut">'+esc(dl)+(dl?' • ':'')+'This is your own list. Rules for permitted items and timings are set by ICAI, so read the official instructions on your admit card and on <a href="https://www.icai.org" target="_blank" rel="noopener">icai.org</a>.</div>';
  var n=X.items.filter(function(x){return x.done;}).length;
  h+='<div class="mut" style="margin-top:6px">'+n+' of '+X.items.length+' ready</div>';
  X.items.forEach(function(x,i){h+='<div class="row sp" style="margin-top:6px;gap:8px"><label style="display:flex;gap:8px;align-items:flex-start;color:var(--tx);flex:1"><input type="checkbox" data-chg="xdtog" data-i="'+i+'"'+(x.done?' checked':'')+'><span'+(x.done?' style="text-decoration:line-through;opacity:.7"':'')+'>'+esc(x.t)+'</span></label><button class="btn sec sm" data-act="xddel" data-i="'+i+'">Remove</button></div>';});
  h+='<div class="row" style="margin-top:10px;gap:8px"><input type="text" id="xd-new" placeholder="Add your own item" style="flex:1"><button class="btn sm" data-act="xdadd">Add</button></div>';
  h+='<div style="margin-top:12px"><label class="mut">Exam centre and reporting time (for your reference)</label><input type="text" id="xd-f1" data-chg="xdf" placeholder="e.g. Centre name, 1:30 PM" value="'+esc((X.f&&X.f.c)||'')+'"></div></div>';
  return h;
}
function xdAct(a,d,P){
  var X=xdS(P);
  if(a==='xdadd'){var t=readv('xd-new').trim();if(!t){toast('Type an item first');return;}X.items.push({t:t.slice(0,120),done:false});P.dirty=true;commit();return;}
  if(a==='xddel'){X.items.splice(Number(d.i),1);P.dirty=true;commit();return;}
}
var ETY={concept:'Concept confusion',assumption:'Wrong assumption / missed fact',formula:'Formula or method',calculation:'Calculation slip',reading:'Misread the question',presentation:'Presentation'};
function errCard(P){
  var hs=hwS(P),cnt={},tot=0,ps=0,pn=0,ch={};
  Object.keys(hs.days).forEach(function(d){var its=hs.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.done)return;if(x.et&&x.et!=='none'&&ETY[x.et]){cnt[x.et]=(cnt[x.et]||0)+1;tot++;if(x.c){ch[x.et]=ch[x.et]||{};ch[x.et][x.c]=1;}}if(typeof x.ps==='number'){ps+=x.ps;pn++;}});});
  if(!tot&&!pn)return '<div class="card"><b>Why marks are lost</b><div class="mut" style="margin-top:4px">When AI checks your written homework, the reason for lost marks (concept, formula, calculation, reading, presentation) and your answer-presentation score will show here. This is AI guidance, not an official ICAI marking.</div></div>';
  var h='<div class="card"><b>Why marks are lost</b><div class="mut">From your AI-checked homework. This is guidance, not an official ICAI marking.</div>';
  Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];}).forEach(function(t){h+='<div class="row sp" style="margin-top:8px"><span>'+ETY[t]+'</span><b>'+cnt[t]+'x</b></div><div class="mut" style="font-size:12px">'+esc(Object.keys(ch[t]||{}).slice(0,3).map(function(n){return n.split(' › ').pop();}).join(', '))+'</div>';});
  if(pn)h+='<div style="margin-top:10px">Answer presentation: <b>'+(ps/pn).toFixed(1)+' / 5</b> <span class="mut">(average of '+pn+' answers)</span></div>';
  return h+'</div>';
}
/* ===== v1.9: Exam guide tab (pattern, pathway, syllabus changes, materials, budget) ===== */
var GDV='18 Nov 2026',GDSRC='Public sources (Taxmann, TaxGuru, PW, CA Test Series), checked on '+GDV+'. ICAI rules can change. Always confirm on icai.org and your admit card.';
var GDPAT={
  foundation:{n:'CA Foundation',papers:[
    {p:'Paper 1 Principles and Practices of Accounting',m:100,d:100,o:0,t:'3 hours'},
    {p:'Paper 2 Business Laws',m:100,d:100,o:0,t:'3 hours'},
    {p:'Paper 3 Quantitative Aptitude',m:100,d:0,o:100,t:'2 hours'},
    {p:'Paper 4 Business Economics',m:100,d:0,o:100,t:'2 hours'}],
    notes:['Papers 1 and 2 are descriptive. Papers 3 and 4 are objective (MCQ).','Negative marking applies to the objective papers only (as reported by PW). Check the marking scheme in your exam instructions.','Pass: at least 40 in every paper and 50% in total (200 of 400).']},
  inter:{n:'CA Intermediate',papers:[
    {p:'Paper 1 Advanced Accounting',m:100,d:70,o:30,t:''},
    {p:'Paper 2 Corporate and Other Laws',m:100,d:70,o:30,t:''},
    {p:'Paper 3 Taxation',m:100,d:70,o:30,t:''},
    {p:'Paper 4 Cost and Management Accounting',m:100,d:70,o:30,t:''},
    {p:'Paper 5 Auditing and Ethics',m:100,d:70,o:30,t:''},
    {p:'Paper 6 Financial Management and Strategic Management',m:100,d:70,o:30,t:''}],
    notes:['Each paper: about 70 marks descriptive and 30 marks case-scenario MCQ (Taxmann, TaxGuru).','No negative marking for the MCQ part (two sources).','Pass: at least 40 in every paper and 50% in each group (150 of 300). Group 1 = Papers 1 to 3, Group 2 = Papers 4 to 6.','Scoring 60 or more in a paper can give an exemption for later attempts, with conditions.','Paper duration is not confirmed in my sources. Check your admit card.']},
  final:{n:'CA Final',papers:[
    {p:'Paper 1 Financial Reporting',m:100,d:70,o:30,t:''},
    {p:'Paper 2 Advanced Financial Management',m:100,d:70,o:30,t:''},
    {p:'Paper 3 Advanced Auditing, Assurance and Professional Ethics',m:100,d:70,o:30,t:''},
    {p:'Paper 4 Direct Tax Laws and International Taxation',m:100,d:70,o:30,t:''},
    {p:'Paper 5 Indirect Tax Laws',m:100,d:70,o:30,t:''},
    {p:'Paper 6 Integrated Business Solutions',m:100,d:70,o:30,t:''}],
    notes:['Each paper: about 70 marks descriptive and 30 marks objective (Taxmann).','No negative marking (two sources).','Pass: at least 40 in every paper and 50% in each group. Group 1 = Papers 1 to 3, Group 2 = Papers 4 to 6.','Paper duration is not confirmed in my sources. Check your admit card.']}
};
var GDSYL=[
 {l:'Foundation',k:'FD2',t:'removed',x:'Business Correspondence and Reporting chapters (Communication, Sentence Types and Vocabulary, Comprehension and Note-Making, Precis/Article/Report/Letters/Resume/Meetings)'},
 {l:'Foundation',k:'FD2',t:'added',x:'The Negotiable Instruments Act, 1881'},
 {l:'Foundation',k:'FD2',t:'added',x:'Indian Regulatory Framework'},
 {l:'Foundation',k:'FD1',t:'added',x:'Accounts from Incomplete Records'},
 {l:'Foundation',k:'FD3',t:'removed',x:'Logical Reasoning: Syllogism'},
 {l:'Intermediate',k:'IN1',t:'added',x:'Revenue based AS, AS for Consolidated Financial Statements, Financial Statements of Companies, Buyback of Securities, Amalgamation, Reconstruction, Branch Accounting (incl. foreign branches). Confirm in the ICAI study material.'}
];
var GDMAT=['ICAI study module','Revision Test Papers (RTP)','Mock Test Papers (MTP)','Past exam papers','Your own short notes / chart','Latest amendments material','Test series (if you joined one)'];
var GDBD=['Registration fee','Exam fee','Books and modules','Coaching or classes','Test series','Travel to centre','Stay near centre','Other'];
function gdHead(t,sub){return '<div class="card"><h3>'+t+'</h3>'+(sub?'<div class="mut">'+sub+'</div>':'')+'</div>';}
function gdPattern(P){
  var lv=ui.gdLv||P.level,D=GDPAT[lv]||GDPAT.foundation;
  var h='<div class="card"><h3>Exam pattern</h3><div class="mut">Marks and format for each paper.</div><div class="row" style="margin-top:8px"><select data-chg="gdlv">'+Object.keys(GDPAT).map(function(k){return '<option value="'+k+'"'+(k===lv?' selected':'')+'>'+GDPAT[k].n+'</option>';}).join('')+'</select></div>';
  D.papers.forEach(function(x){
    h+='<div style="margin-top:10px"><div class="row sp" style="gap:8px"><span>'+esc(x.p)+'</span><span class="mut" style="white-space:nowrap">'+x.m+' marks'+(x.t?' • '+x.t:'')+'</span></div>'+
      '<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin-top:4px;background:var(--bd)">'+(x.d?'<div style="width:'+x.d+'%;background:#4a7bd8" title="Descriptive"></div>':'')+(x.o?'<div style="width:'+x.o+'%;background:#e0a030" title="Objective"></div>':'')+'</div>'+
      '<div class="mut" style="font-size:12px;margin-top:2px">'+(x.d?'Descriptive '+x.d:'')+(x.d&&x.o?' • ':'')+(x.o?'Objective (MCQ) '+x.o:'')+'</div></div>';
  });
  h+='<ul style="margin:12px 0 0 18px;padding:0;line-height:1.5;font-size:13.5px">'+D.notes.map(function(n){return '<li>'+esc(n)+'</li>';}).join('')+'</ul>';
  h+='<div class="mut" style="margin-top:8px;font-size:12px">'+esc(GDSRC)+'</div></div>';
  return h;
}
function gdPath(P){
  var st=[['foundation','CA Foundation','After Class 12 (registration with ICAI). Graduates who meet ICAI\'s marks conditions can enter directly at Intermediate.'],
    ['inter','CA Intermediate','Through Foundation, or direct entry for eligible graduates. A minimum study period applies before the exam.'],
    ['train','Practical training','Orientation course and IT training first, then articleship under a practising CA (2 years under the new scheme, as reported).'],
    ['final','CA Final','After Intermediate, with the training conditions set by ICAI.']];
  var cur=P.level;
  var h='<div class="card"><h3>Your path</h3><div class="mut">Where you are and what comes next.</div>';
  st.forEach(function(s,i){var on=s[0]===cur;h+='<div style="display:flex;gap:10px;margin-top:10px;align-items:flex-start"><div style="width:26px;height:26px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;background:'+(on?'var(--ac)':'var(--bd)')+';color:'+(on?'#fff':'var(--tx)')+'">'+(i+1)+'</div><div><b>'+s[1]+(on?' (you are here)':'')+'</b><div class="mut" style="font-size:13px">'+s[2]+'</div></div></div>';});
  h+='<div class="mut" style="margin-top:10px;font-size:12px">Eligibility rules and minimum periods are set by ICAI and change. Confirm on icai.org. '+esc(GDSRC)+'</div></div>';
  return h;
}
function gdSyl(P){
  var h='<div class="card"><h3>Syllabus changes</h3><div class="mut">Changes added to this app (syllabus version '+esc(SYLVER)+').</div>';
  var d=null;try{d=sylDiff(P);}catch(e){}
  if(P.sylVer<SYLVER&&d&&(d.add+d.rem+d.mig))h+='<div class="chip warn" style="margin-top:8px;white-space:normal">Your profile still has the old list: '+d.add+' new, '+d.rem+' removed. Open the Today tab and press Apply.</div>';
  else h+='<div class="chip ok" style="margin-top:8px">Your profile is up to date.</div>';
  GDSYL.forEach(function(x){h+='<div style="margin-top:8px;display:flex;gap:8px;align-items:flex-start"><span class="chip '+(x.t==='added'?'ok':'warn')+'" style="flex:none">'+(x.t==='added'?'New':'Removed')+'</span><div style="font-size:13.5px"><b>'+x.l+'</b>: '+esc(x.x)+'</div></div>';});
  h+='<div class="mut" style="margin-top:10px;font-size:12px">Compiled from public sources on '+GDV+'. Confirm in the official ICAI syllabus.</div></div>';
  return h;
}
function gdMat(P){
  if(!P.sm)P.sm={};
  var h='<div class="card"><h3>Study material checklist</h3><div class="mut">Tick what you have collected for each subject.</div>';
  hwKeys(P).forEach(function(k){
    var m=P.sm[k]||{},n=GDMAT.filter(function(x,i){return m[i];}).length;
    h+='<div style="margin-top:12px"><b>'+esc(pfull(k))+'</b> <span class="mut">('+n+'/'+GDMAT.length+')</span>';
    GDMAT.forEach(function(x,i){h+='<label style="display:flex;gap:8px;align-items:center;margin-top:4px;color:var(--tx);font-size:13.5px"><input type="checkbox" data-chg="gdsm" data-k="'+k+'" data-i="'+i+'"'+(m[i]?' checked':'')+'>'+esc(x)+'</label>';});
    h+='</div>';
  });
  return h+'<div class="mut" style="margin-top:10px;font-size:12px">Official material: <a href="https://www.icai.org" target="_blank" rel="noopener">icai.org</a></div></div>';
}
function gdBud(P){
  if(!P.bgt)P.bgt={items:[]};
  var B=P.bgt,tot=0,paid=0;B.items.forEach(function(x){tot+=Number(x.a)||0;if(x.p)paid+=Number(x.a)||0;});
  var rem=tot-paid,mo=1;try{mo=Math.max(1,Math.round((parse(P.examDate)-today())/(864e5*30)));}catch(e){}
  var h='<div class="card"><h3>Exam budget planner</h3><div class="mut">Your own numbers. This app does not know current ICAI fees, so enter the amounts from the official fee notice.</div>';
  h+='<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><select id="gd-bl">'+GDBD.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select><input type="number" id="gd-ba" placeholder="Amount (₹)" min="0" style="width:130px"><button class="btn sm" data-act="gdbdadd">Add</button></div>';
  B.items.forEach(function(x,i){h+='<div class="row sp" style="margin-top:8px;gap:8px"><label style="display:flex;gap:8px;align-items:center;color:var(--tx);flex:1"><input type="checkbox" data-chg="gdbp" data-i="'+i+'"'+(x.p?' checked':'')+'><span'+(x.p?' style="text-decoration:line-through;opacity:.7"':'')+'>'+esc(x.t)+'</span></label><b>₹'+(Number(x.a)||0).toLocaleString('en-IN')+'</b><button class="btn sec sm" data-act="gdbddel" data-i="'+i+'">Remove</button></div>';});
  if(B.items.length)h+='<div style="margin-top:12px;border-top:1px solid var(--bd);padding-top:8px"><div class="row sp"><span>Total</span><b>₹'+tot.toLocaleString('en-IN')+'</b></div><div class="row sp"><span>Paid</span><b>₹'+paid.toLocaleString('en-IN')+'</b></div><div class="row sp"><span>Still to pay</span><b>₹'+rem.toLocaleString('en-IN')+'</b></div>'+(rem>0?'<div class="mut" style="margin-top:6px">About ₹'+Math.ceil(rem/mo).toLocaleString('en-IN')+' to set aside each month for the next '+mo+' month'+(mo>1?'s':'')+' (until your exam date).</div>':'')+'</div>';
  return h+'</div>';
}

/* ===== v1.10: preparation verdict + daily briefing (no AI) ===== */
function verdictCard(c){
  var P=c.P,I=c.I,ks=hwKeys(P),tot=0,dn=0,sc=[],low=null;
  ks.forEach(function(k){var p=P.papers[k];if(!p)return;p.ch.forEach(function(x){if(x.removed)return;tot++;if(x.status==='done')dn++;});var v=lastScore(P,k);if(v!==null){sc.push(v);if(!low||v<low.v)low={k:k,v:v};}});
  var pct=tot?Math.round(dn/tot*100):0,avg=sc.length?Math.round(sc.reduce(function(a,b){return a+b;},0)/sc.length):null;
  var st=streakDays(P),tm=0,t0=iso(today());P.sessions.forEach(function(x){if(x.date===t0)tm+=x.min;});
  var goal=Math.round((P.dailyHours||4)*60),tp=goal?Math.min(100,Math.round(tm/goal*100)):0;
  var pts=0;if(I.status==='ontrack'||I.status==='done')pts+=2;else if(I.status==='tight')pts+=1;
  if(avg!==null&&avg>=(P.target||50))pts+=2;else if(avg!==null&&avg>=(P.target||50)-10)pts+=1;
  if(st>=3)pts+=1;if(tp>=50)pts+=1;
  var vd=pts>=5?['Strong, keep going','ok']:pts>=3?['Needs polish','warn']:['Needs attention','bad'];
  var b;
  if(I.phase==='over')b='Exam date has passed. Add your result in Results and plan the next attempt.';
  else if(tm===0)b='You have not studied yet today. Start with the first item in your top-3 and finish one chapter before checking your phone.';
  else if(I.status==='behind')b='You are behind. Protect your hardest subject slot first and skip low-weight chapters for now.';
  else if(low&&low.v<(P.target||50))b='Your weakest paper is '+plab(low.k)+' ('+Math.round(low.v)+'%). Give it your first focused slot today.';
  else if(I.phase==='revise')b='Revision phase: revise important chapters, then solve one past paper and note every mistake.';
  else if(tp<100)b='Do the hardest chapter early while your mind is fresh. You have done '+tp+'% of today’s target.';
  else b='Daily target done. Use extra time for revision or one practice test.';
  return '<div class="card"><div class="row sp"><b>Preparation check</b><span class="chip '+vd[1]+'">'+vd[0]+'</span></div>'+
   '<div class="row sp mut" style="margin-top:6px"><span>Syllabus done</span><span>'+dn+' / '+tot+' chapters ('+pct+'%)</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>'+
   '<div class="row sp mut" style="margin-top:6px"><span>Today</span><span>'+fmtMin(tm)+' / '+fmtMin(goal)+' ('+tp+'%)</span></div><div class="bar"><i style="width:'+tp+'%"></i></div>'+
   '<div class="row sp mut" style="margin-top:6px"><span>Average latest score</span><span>'+(avg===null?'no tests yet':avg+'%')+'</span></div>'+
   '<div class="mut" style="margin-top:8px"><b>Today’s briefing:</b> '+esc(b)+'</div></div>';
}
/* ===== v1.10: study methods + answer writing (static) ===== */
var GDM=[
['Spaced revision (1-2-4-7)','Revise a chapter the next day, then after 2, 4 and 7 more days. Each round only 10–15 minutes: read your notes, close them, write what you remember.'],
['Active recall','After reading, close the book and write or say the main points. Check what you missed. This beats re-reading.'],
['SQ3R','Survey the chapter headings, ask questions from them, then Read, Recite and Review. Good for theory-heavy chapters (Law, Audit).'],
['Feynman method','Explain the topic in simple words as if teaching a friend. Where you get stuck is the gap to fix.'],
['80/20 (ABC) rule','Mark chapters as A (high marks), B, C. Finish A first. The Quick revision and Starred tabs already show this.'],
['Pomodoro','25 minutes focus, 5 minutes break; after 4 rounds take 20 minutes. Use the timer in Today.'],
['Mind map','Draw the chapter on one page with the main heading in the middle. Useful before exams for fast revision.']
];
var GDW=[
['Theory answers','Start with a one-line definition or provision, give points under short headings, add a section number or standard name, and end with a one-line conclusion. Keep paragraphs short.'],
['Case study / MCQ','Read the last line (the question) first, then the case. Underline numbers and dates. Eliminate two wrong options before choosing.'],
['Practical (numerical)','Show working notes and assumptions even if the final number is wrong. Use a table format and mark the answer clearly.'],
['Common mistakes','Spending too long on one question, skipping working notes, writing without section/standard numbers, not reading the instruction (e.g. “state” vs “explain”), leaving questions blank.'],
['Last 1.5 days','Do not start new chapters. Revise only A-priority chapters from your own short notes, solve one past paper, sleep well.']
];
function gdMeth(){
  function box(t,L){return '<div class="card"><h3>'+t+'</h3>'+L.map(function(x){return '<details style="border-top:1px solid var(--bd);padding:6px 0"><summary><b>'+esc(x[0])+'</b></summary><div class="mut" style="margin-top:4px">'+esc(x[1])+'</div></details>';}).join('')+'</div>';}
  return box('Study methods',GDM)+box('Answer writing and exam approach',GDW);
}

/* ===== v1.11: official ICAI documents (links only; files stay on icai.org) ===== */
var DOCS=[],DOCSU='',HDOCS=[],HLOAD=0;
var HDOCS_MAP={};
function hdocLoad(){if(HLOAD)return;HLOAD=1;try{fetch('icai-docs/index.json?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&Array.isArray(j.items)){HDOCS=j.items.filter(function(x){return docOk(x)&&(!x.f||/^icai-docs\/[A-Za-z0-9._\/-]+\.pdf$/.test(x.f)||/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/download\/icai-files(?:-[0-9]+)?\/[A-Za-z0-9._-]+$/.test(x.f));}).slice(0,4000);
  HDOCS.forEach(function(it){if(it.url){var fn=it.url.split('/').pop().replace(/\.pdf$/i,'').toLowerCase();HDOCS_MAP[it.url.toLowerCase()]=it;HDOCS_MAP[fn]=it;}});
  if(j.updated&&!DOCSU)DOCSU=String(j.updated).slice(0,40);renderKeep();}}).catch(function(){});}catch(e){}}
function allDocs(){var u={};HDOCS.forEach(function(x){u[x.url]=1;});return HDOCS.concat(DOCS.filter(function(x){return !u[x.url];})).sort(function(a,b){return (b.f?1:0)-(a.f?1:0);});}
function docOk(x){return x&&typeof x.t==='string'&&x.t.length>0&&x.t.length<=140&&typeof x.url==='string'&&/^https:\/\/([a-z0-9-]+\.)*icai\.org\/[^\s"'<>]{0,470}$/i.test(x.url)&&Array.isArray(x.lv);}
var DOCCATS=['Useful','All','Announcement','Study material','RTP','MTP','Past paper','Syllabus','Result','Other'];
var ICAIL=[['ICAI website','https://www.icai.org/'],['Study material, RTP, MTP (BoS Knowledge Portal)','https://boslive.icai.org/'],['Exam results and admit cards','https://icaiexam.icai.org/'],['Student services','https://eservices.icai.org/'],['RTP Foundation','https://boslive.icai.org/education_content_rtp.php?c=Foundation'],['RTP Intermediate','https://boslive.icai.org/education_content_rtp.php?c=Intermediate'],['RTP Final','https://boslive.icai.org/education_content_rtp.php?c=Final'],['Model test papers','https://boslive.icai.org/education_content_modelTestPapers.php']];
function gdDocs(P){
  var f=ui.docC||'Useful',q=(ui.docQ||'').toLowerCase(),lv=ui.docL||P.level;
  var h='<div class="card"><h3>ICAI study material, MTP, RTP and past papers</h3><div class="mut">Files marked <b>Saved</b> are copied into Studify and download directly. Others open the original file on icai.org.</div>';
  h+='<div style="margin-top:8px">'+ICAIL.map(function(x){return '<a class="btn sec sm" style="margin:0 6px 6px 0;display:inline-block" href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+'</a>';}).join('')+'</div>';
  hdocLoad();var L=allDocs().filter(function(x){return (f==='All'||(f==='Useful'?USEFULC[x.c]:x.c===f))&&(lv==='all'||x.lv.indexOf(lv)>=0)&&(!q||x.t.toLowerCase().indexOf(q)>=0||docCleanTitle(x).toLowerCase().indexOf(q)>=0);});var nSaved=allDocs().filter(function(x){return x.f;}).length;
  var seenT={};
  L=L.filter(function(x){
    var tit=docCleanTitle(x);
    var norm=tit.toLowerCase().replace(/\s*\(hindi medium\)/i,'').replace(/[^a-z0-9]+/g,'');
    var pKey=docPaper(x)+'_'+norm;
    if(seenT[pKey])return false;
    seenT[pKey]=1;
    return true;
  });
  var pps={};L.forEach(function(x){pps[docPaper(x)]=(pps[docPaper(x)]||0)+1;});
  var pk=Object.keys(pps).sort(function(a,b){if(a==='General')return 1;if(b==='General')return -1;return a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'});});
  var pf=ui.docP&&pps[ui.docP]?ui.docP:'all';
  if(pf!=='all')L=L.filter(function(x){return docPaper(x)===pf;});
  L.sort(function(a,b){
    var pa=docPaper(a),pb=docPaper(b);
    if(pa!==pb){if(pa==='General')return 1;if(pb==='General')return -1;return pa.localeCompare(pb,undefined,{numeric:true,sensitivity:'base'});}
    var ta=docCleanTitle(a),tb=docCleanTitle(b);
    var ra=/^Chapter\s+(\d+)/i.exec(ta),rb=/^Chapter\s+(\d+)/i.exec(tb);
    if(ra&&rb){var na=parseInt(ra[1],10),nb=parseInt(rb[1],10);if(na!==nb)return na-nb;}
    else if(ra&&!rb)return -1;
    else if(!ra&&rb)return 1;
    var cmp=ta.localeCompare(tb,undefined,{numeric:true,sensitivity:'base'});
    if(cmp!==0)return cmp;
    return (b.f?1:0)-(a.f?1:0);
  });
  h+='<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><select data-chg="gddl"><option value="all"'+(lv==='all'?' selected':'')+'>All levels</option>'+LVORD.map(function(v){return '<option value="'+v+'"'+(v===lv?' selected':'')+'>'+esc(LVNAME[v])+'</option>';}).join('')+'</select><select data-chg="gddp"><option value="all"'+(pf==='all'?' selected':'')+'>All papers</option>'+pk.map(function(v){return '<option value="'+esc(v)+'"'+(v===pf?' selected':'')+'>'+esc(v)+' ('+pps[v]+')</option>';}).join('')+'</select><select data-chg="gddc">'+DOCCATS.map(function(v){return '<option'+(v===f?' selected':'')+'>'+v+'</option>';}).join('')+'</select><input id="gd-dq" placeholder="Search (e.g. May 2025, Taxation, RTP)" value="'+esc(ui.docQ||'')+'" data-chg="gddq" style="flex:1;min-width:120px"></div>';
  if(!allDocs().length)h+='<div class="mut" style="margin-top:10px">No documents synced yet. Use the buttons above to open ICAI directly'+(cloud.isAdmin?', or press Sync now.':'.')+'</div>';
  else if(!L.length)h+='<div class="mut" style="margin-top:10px">Nothing matches this filter.</div>';
  var td=iso(today());
  var lastP='';
  L.slice(0,ui.docN||40).forEach(function(x){
    var age=0;try{age=Math.round((parse(td)-parse(x.d))/864e5);}catch(e){}
    var pp=docPaper(x);if(pf==='all'&&pp!==lastP){lastP=pp;h+='<div style="margin-top:16px;padding-bottom:4px;border-bottom:1px solid var(--bd)"><b style="font-size:15px;color:var(--ac)">'+esc(pp)+'</b></div>';}
    var tit=docCleanTitle(x);
    h+='<div class="blk" style="margin-top:8px"><div style="min-width:0"><b style="font-size:14.5px;color:var(--tx);display:block;line-height:1.4">'+esc(tit)+'</b><div class="mut" style="margin-top:3px"><span class="chip sm '+(x.c==='RTP'?'ok':(x.c==='MTP'?'warn':''))+'" style="font-size:11px;padding:2px 8px">'+esc(x.c||'Other')+'</span>'+(x.s?' \u2022 '+(x.s/1048576).toFixed(1)+' MB':'')+' \u2022 found '+esc(x.d||'')+'</div><div style="margin-top:6px">'+(x.f?'<button class="btn sm" data-act="gdview" data-u="'+esc(x.f)+'" data-t="'+esc(tit)+'">View in app</button> <a class="btn sec sm" href="'+esc(x.f)+'" target="_blank" rel="noopener noreferrer">Download</a>':'<a class="btn sec sm" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+(x.pdf?'Open PDF on icai.org':'Open on icai.org')+'</a>')+'</div></div>'+(age<=14?'<span class="chip ok">New</span>':'')+'</div>';
  });
  h+='<div class="mut" style="margin-top:6px">'+L.length+' files match ('+nSaved+' saved in the app in total).</div>';if(L.length>(ui.docN||40))h+='<button class="btn sec sm" style="margin-top:6px" data-act="gddocmore">Show more</button>';
  if(DOCSU)h+='<div class="mut" style="margin-top:8px">Last checked: '+esc(fmtTs(DOCSU))+'. Titles are read automatically from icai.org, so confirm details in the file.</div>';
  if(cloud.isAdmin){
    h+='<div style="border-top:1px solid var(--bd);margin-top:12px;padding-top:10px"><b>Admin</b><div class="row" style="gap:8px;margin-top:6px"><button class="btn sec sm" data-act="gddocsync">Sync now</button></div>'+
      '<input id="gd-dt" placeholder="Title (e.g. RTP Nov 2026 Inter)" style="margin-top:8px;width:100%"><input id="gd-du" placeholder="Full link from icai.org (https://...)" style="margin-top:6px;width:100%"><button class="btn sm" style="margin-top:6px" data-act="gddocadd">Add this link for everyone</button></div>';
  }
  return h+'</div>';
}
async function gdDocCall(body){
  var r=await cloud.client.functions.invoke('icai-docs',{body:body});
  if(r.error){var m='Function error';try{var tx=await r.error.context.text();var j=null;try{j=JSON.parse(tx)}catch(e){}m=(j&&j.error)||tx||r.error.message;}catch(e){m=r.error.message||m;}throw new Error(String(m).slice(0,220));}
  if(r.data&&r.data.error)throw new Error(r.data.error);
  return r.data;
}
function gdDocRun(body){
  toast('Working...');
  guard(gdDocCall(body).then(function(d){toast('Done: '+d.new+' new, '+d.total+' total'+((d.unreachable&&d.unreachable.length)?' (some pages not reachable)':''));return fetchRemote?fetchRemote():null;}).then(function(){renderKeep();}));
}

/* ===== v1.12: calculator tricks + practice ===== */
var CLT=[
['Negative numbers','To enter a negative number press the sign key: (−) on Casio fx-991 ES/EX, +/− on many basic and older models. Example: 5 then +/− gives −5. A minus (−) used as subtraction is a different key.'],
['Powers with repeated equals (xⁿ)','On most Casio scientific calculators: type 3 × 3 = to get 3² = 9, then keep pressing = to multiply by 3 again (27, 81...). For 3⁴ press = two more times after the first. Or use the xʸ / ^ key: 3 ^ 4 =. Test once on your own model, some calculators behave differently.'],
['Reciprocal 1/x','Use the x⁻¹ key: type the number, press x⁻¹ (or 1 ÷ number). Useful for 1/(1+r) discount factors. Example: 21870 ÷ (0.9)²: first do 0.9 x² = 0.81, then 21870 ÷ 0.81 = 27000.'],
['AP nth term by repeated equals','For an AP with first term a and common difference d: type a + d =. That gives the 2nd term. Each extra = adds d again (3rd, 4th ...). For the 7th term press = six times in total after a + d (first = gives term 2). Cross-check with a + (n−1)d.'],
['Sum of AP / GP','AP: Sₙ = n/2 × [2a + (n−1)d]. GP: Sₙ = a(rⁿ − 1)/(r − 1). Type the bracket first, store it with STO or use Ans so you do not retype.'],
['Mean and mean deviation','Mean = sum ÷ n (use STAT mode if you have many numbers). Mean deviation about mean = Σ|x − mean| ÷ n: find the mean first, write each |x − mean| in a column, add, divide by n. Do not forget the absolute value (ignore the sign).'],
['Compound interest with repeated multiply','A = P(1 + r/100)ⁿ. Type P × 1.1 = then press = again for each further year (10% p.a.). For 3 years: 1 initial + 2 more =. Round only at the end.'],
['Percentage change','New value = old × (1 ± p/100). A 20% rise on 450: 450 × 1.2 = 540. A 20% fall: 450 × 0.8 = 360.'],
['nCr, nPr and factorial','Use the nCr / nPr keys (SHIFT + ÷ for nCr on many Casio models) and x! (SHIFT + x⁻¹). Example 8C3: 8 nCr 3 = 56.'],
['Use Ans and memory','Ans holds the last result: press an operator right after = to continue. STO / M+ keeps one value. Clear memory before the exam so old values are not reused. Always use only the calculator type permitted by ICAI for your exam.']
];
var CCS=null;try{CCS=JSON.parse(localStorage.getItem('studify-cc')||'null');}catch(e){}
if(!CCS)CCS={n:0,ok:0};
function ccSave(){try{localStorage.setItem('studify-cc',JSON.stringify(CCS));}catch(e){}}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function ccGen(){
  var t=ri(1,10),o;
  if(t===1){var b=ri(2,9),e=ri(3,5);o={q:'Find '+b+'^'+e,a:Math.pow(b,e),tip:'Type '+b+' × '+b+' = then press = '+(e-2)+' more time(s). Or '+b+' ^ '+e+' =.'};}
  else if(t===2){var a=ri(2,20),d=ri(2,9),n=ri(6,12);o={q:'AP: first term '+a+', common difference '+d+'. Find the '+n+'th term.',a:a+(n-1)*d,tip:'Type '+a+' + '+d+' = (gives 2nd term), then press = '+(n-2)+' more time(s). Check: a + (n−1)d.'};}
  else if(t===3){var a2=ri(2,15),d2=ri(2,8),n2=ri(6,15);o={q:'AP: a = '+a2+', d = '+d2+'. Find the sum of first '+n2+' terms.',a:n2*(2*a2+(n2-1)*d2)/2,tip:'S = n/2 × [2a + (n−1)d] = '+n2+'/2 × ('+(2*a2)+' + '+((n2-1)*d2)+').'};}
  else if(t===4){var a3=ri(2,5),r=ri(2,3),n3=ri(4,7);o={q:'GP: first term '+a3+', common ratio '+r+'. Find the '+n3+'th term.',a:a3*Math.pow(r,n3-1),tip:'Type '+a3+' × '+r+' = (2nd term), then press = '+(n3-2)+' more time(s). Check: a × r^(n−1).'};}
  else if(t===5){var P=ri(1,9)*1000,rr=[10,20][ri(0,1)],n4=ri(2,3);o={q:'Compound interest: ₹'+P+' at '+rr+'% p.a. for '+n4+' years. Find the amount (₹).',a:Math.round(P*Math.pow(1+rr/100,n4)),tip:'Type '+P+' × '+(1+rr/100)+' = then press = '+(n4-1)+' more time(s).'};}
  else if(t===6){var xs=[];for(var i=0;i<4;i++)xs.push(ri(10,60));var sm=xs.reduce(function(x,y){return x+y;},0);var last=ri(10,60);while((sm+last)%5)last++;xs.push(last);o={q:'Find the mean of: '+xs.join(', '),a:(sm+last)/5,tip:'Add all numbers = '+(sm+last)+', divide by 5.'};}
  else if(t===7){var ys=[];for(var j=0;j<4;j++)ys.push(ri(4,30));var s2=ys.reduce(function(x,y){return x+y;},0);var l2=ri(4,30);while((s2+l2)%5)l2++;ys.push(l2);var m=(s2+l2)/5,dv=ys.reduce(function(x,y){return x+Math.abs(y-m);},0)/5;o={q:'Mean deviation about the mean of: '+ys.join(', ')+' (answer to 2 decimals)',a:Math.round(dv*100)/100,tol:0.011,tip:'Mean = '+m+'. Add |x − '+m+'| for each number = '+(dv*5)+', then divide by 5.'};}
  else if(t===8){var xv=[4,5,8,16,20,25,0.5,0.25][ri(0,7)];o={q:'Find the reciprocal of '+xv+' (1/x)',a:1/xv,tol:0.0001,tip:'Type '+xv+' then press the x⁻¹ key.'};}
  else if(t===9){var nn=ri(6,10),kk=ri(2,4),c=1;for(var q=1;q<=kk;q++)c=c*(nn-q+1)/q;o={q:'Find '+nn+'C'+kk+' (combinations)',a:Math.round(c),tip:'Use the nCr key: '+nn+' nCr '+kk+' =.'};}
  else{var ov=ri(4,16)*50,pc=[10,20,25][ri(0,2)],up=ri(0,1)===0;o={q:ov+' is '+(up?'increased':'decreased')+' by '+pc+'%. Find the new value.',a:ov*(1+(up?1:-1)*pc/100),tol:0.011,tip:ov+' × '+(1+(up?1:-1)*pc/100)+' ='};}
  o.show=false;return o;
}
function ccEval(src){
  var s=String(src||'').replace(/\s+/g,'').replace(/×/g,'*').replace(/÷/g,'/'),i=0;
  if(!s||s.length>80||!/^[0-9+\-*\/().^]+$/.test(s))return NaN;
  function ex(){var v=tm();while(s[i]==='+'||s[i]==='-'){var o=s[i++],r=tm();v=o==='+'?v+r:v-r;}return v;}
  function tm(){var v=pw();while(s[i]==='*'||s[i]==='/'){var o=s[i++],r=pw();v=o==='*'?v*r:v/r;}return v;}
  function pw(){var b=un();if(s[i]==='^'){i++;var e=pw();return Math.pow(b,e);}return b;}
  function un(){if(s[i]==='-'){i++;return -un();}if(s[i]==='+'){i++;return un();}return at();}
  function at(){if(s[i]==='('){i++;var v=ex();if(s[i]!==')')throw 0;i++;return v;}var st=i;while(i<s.length&&/[0-9.]/.test(s[i]))i++;if(st===i)throw 0;return parseFloat(s.slice(st,i));}
  try{var v=ex();if(i!==s.length)return NaN;return v;}catch(e){return NaN;}
}
function viewCalc(c){
  if(courseOf(c.P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(c.P).name)+'</h3><div class="mut">Group-wise 40%/50% aggregate passing rules apply to CA. Track your term marks in <b>Academic Tracker (Results)</b>.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  if(!ui.cq)ui.cq=ccGen();
  var q=ui.cq,h='<div class="card"><h3>Calculator tricks</h3><div class="mut">Shortcuts to save time in the exam. Key names follow Casio fx-991/fx-82 style calculators. Try each trick once on your own calculator.</div></div>';
  h+='<div class="card"><h3>Practice</h3><div class="row sp mut"><span>Attempted '+CCS.n+'</span><span>Correct '+CCS.ok+(CCS.n?' ('+Math.round(CCS.ok/CCS.n*100)+'%)':'')+'</span></div>';
  h+='<div style="margin-top:10px;font-size:15px"><b>'+esc(q.q)+'</b></div>';
  if(q.res==null){h+='<div class="row" style="gap:8px;margin-top:8px"><input id="cc-a" inputmode="decimal" placeholder="Your answer" style="flex:1"><button class="btn" data-act="clcchk">Check</button></div>';}
  else{h+='<div class="chip '+(q.res?'ok':'bad')+'" style="margin-top:8px;white-space:normal">'+(q.res?'Correct':'Not correct. Answer: '+esc(String(Math.round(q.a*10000)/10000)))+'</div><div class="mut" style="margin-top:6px">Trick: '+esc(q.tip)+'</div>';}
  h+='<div class="row" style="gap:8px;margin-top:8px"><button class="btn sec sm" data-act="clcnext">'+(q.res==null?'Skip':'Next question')+'</button>'+(q.res==null?'<button class="btn sec sm" data-act="clctip">Show trick</button>':'')+'</div>'+(q.res==null&&q.show?'<div class="mut" style="margin-top:6px">Trick: '+esc(q.tip)+'</div>':'')+'</div>';
  h+='<div class="card"><h3>Quick calculator</h3><div class="mut">Type a sum with + − × ÷ ^ and brackets, e.g. 21870/(0.9^2)</div><div class="row" style="gap:8px;margin-top:6px"><input id="cc-e" placeholder="Expression" style="flex:1" value="'+esc(ui.ccE||'')+'"><button class="btn sm" data-act="clceval">=</button></div>'+(ui.ccR!=null?'<div style="margin-top:8px;font-size:18px"><b>'+esc(ui.ccR)+'</b></div>':'')+'</div>';
  h+='<div class="card"><h3>Tricks to revise</h3>'+CLT.map(function(x){return '<details style="border-top:1px solid var(--bd);padding:6px 0"><summary><b>'+esc(x[0])+'</b></summary><div class="mut" style="margin-top:4px">'+esc(x[1])+'</div></details>';}).join('')+'<div class="mut" style="margin-top:8px;font-size:12px">Written for revision. Calculator keys differ by model, so confirm on yours.</div></div>';
  return h;
}
function clcAct(a){
  if(a==='clcnext'){ui.cq=ccGen();renderKeep();return;}
  if(a==='clctip'){ui.cq.show=true;renderKeep();return;}
  if(a==='clcchk'){var v=parseFloat(String(readv('cc-a')).replace(/,/g,''));if(!isFinite(v)){toast('Type a number');return;}var q=ui.cq,tol=q.tol||0.0001;q.res=Math.abs(v-q.a)<=tol;CCS.n++;if(q.res)CCS.ok++;ccSave();renderKeep();return;}
  if(a==='clceval'){var e=readv('cc-e');ui.ccE=e;var r=ccEval(e);ui.ccR=isNaN(r)?'Check the expression':String(Math.round(r*1e8)/1e8);renderKeep();return;}
}

/* ===== v1.12: YouTube lecture -> notes ===== */
var YTL=[];try{YTL=JSON.parse(localStorage.getItem('studify-yt')||'[]');if(!Array.isArray(YTL))YTL=[];}catch(e){YTL=[];}
function ytSave(){try{localStorage.setItem('studify-yt',JSON.stringify(YTL.slice(0,8)));}catch(e){toast('Storage full: delete an old video');}}
function ytSecs(t){var p=String(t||'').split(':').map(Number);if(p.some(isNaN))return 0;return p.length===3?p[0]*3600+p[1]*60+p[2]:(p.length===2?p[0]*60+p[1]:0);}
function ytLink(id,t){return 'https://www.youtube.com/watch?v='+encodeURIComponent(id)+'&t='+ytSecs(t)+'s';}
function viewYT(c){
  var h='<style>.ntfl{margin:8px 0}.ntbx{border:2px solid var(--ac);border-radius:10px;padding:8px 10px;font-weight:600;display:flex;gap:8px;align-items:center;background:var(--card)}.ntn{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:var(--ac);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}.ntar{text-align:center;color:var(--ac);font-size:18px;line-height:1.1}</style><div class="card"><h3>Video notes</h3><div class="mut">Paste a link of a public YouTube lecture and choose its length. The AI watches it and makes chapters, notes and practice questions. Long lectures (up to 12 hours) are read in parts of 25 minutes, one after another. Every 2 hours of video uses about 1 of your daily AI questions.</div>';
  if(!cloud.user)return h+'<div class="warnbox" style="margin-top:8px">Sign in first (Settings > Account).</div></div>';
  h+='<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><input id="yt-u" placeholder="https://youtu.be/..." style="flex:1;min-width:180px" value="'+esc(ui.ytU||'')+'"><select id="yt-len" data-chg="ytlen">'+[[40,'Up to 40 min'],[60,'About 1 hour'],[120,'About 2 hours'],[180,'About 3 hours'],[240,'About 4 hours'],[360,'About 6 hours'],[480,'About 8 hours'],[720,'About 12 hours']].map(function(x){return '<option value="'+x[0]+'"'+((ui.ytLen||40)===x[0]?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select><button class="btn" data-act="ytmake"'+(ui.ytBusy?' disabled':'')+'>'+(ui.ytBusy?'Working...':'Make notes')+'</button></div>'+(ui.ytBusy?'<div class="mut" style="margin-top:6px">'+(ui.ytProg?'Reading part '+ui.ytProg.i+' of '+ui.ytProg.n+' (about 1 minute each). Keep this screen open. Finished parts are saved below as they come.':'This can take 1 to 2 minutes. Keep this screen open.')+'</div>'+(ui.ytProg?'<div style="margin-top:6px"><button class="btn sec sm" data-act="ytstop">Stop and keep what is ready</button></div>':''):'')+(ui.ytNote?'<div class="warnbox" style="margin-top:8px">'+esc(ui.ytNote)+'</div>':'')+'</div>';
  if(YTL.length){
    h+='<div class="card"><b>Saved on this device</b>'+YTL.map(function(x,i){return '<div class="row sp" style="margin-top:6px;gap:8px"><a href="#" data-act="ytopen" data-i="'+i+'">'+esc(x.title||x.id)+'</a><button class="btn sec sm" data-act="ytdel" data-i="'+i+'">Delete</button></div>';}).join('')+'</div>';
  }
  var v=YTL[ui.ytI];if(!v)return h;
  var tb=ui.ytT||'ch';
  h+='<div class="card"><b>'+esc(v.title||'Lecture')+'</b>'+(v.summary?'<div class="mut" style="margin-top:6px">'+esc(v.summary)+'</div>':'')+
   '<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">'+[['ch','Chapters ('+v.chapters.length+')'],['nt','Notes ('+v.notes.length+')'],['qs','Questions ('+v.questions.length+')']].map(function(x){return '<button class="btn '+(tb===x[0]?'':'sec')+' sm" data-act="ytab" data-t="'+x[0]+'">'+x[1]+'</button>';}).join('')+'<button class="btn sec sm" data-act="ytpdf">Save as PDF</button></div></div>';
  if(tb==='ch')h+='<div class="card">'+v.chapters.map(function(x){return '<div class="row" style="gap:8px;margin-top:6px"><a href="'+ytLink(v.id,x.at)+'" target="_blank" rel="noopener noreferrer" style="min-width:64px">'+esc(x.at||'')+'</a><span>'+esc(x.title||'')+'</span></div>';}).join('')+'<div class="mut" style="margin-top:8px">Tap a time to open the video at that point.</div></div>';
  else if(tb==='nt')h+=v.notes.map(function(n){return '<div class="card"><b>'+esc(n.h||'')+'</b><div style="margin-top:6px;white-space:pre-wrap">'+esc(n.b||'')+'</div>'+((n.flow&&n.flow.length)?ntFlow({title:'Flow',steps:n.flow.map(String)}):'')+(n.ex?'<div class="blk" style="margin-top:8px"><div><b>Example</b><div style="white-space:pre-wrap">'+esc(n.ex)+'</div></div></div>':'')+(n.tip?'<div class="blk" style="margin-top:8px;background:var(--ac2)"><div><b>Exam tip</b><div>'+esc(n.tip)+'</div></div></div>':'')+((n.f&&n.f.length)?'<div style="margin-top:6px;background:var(--bg2,#f1f3f7);border-radius:8px;padding:6px 8px;font-family:monospace;white-space:pre-wrap">'+n.f.map(esc).join('\n')+'</div>':'')+'</div>';}).join('')+((v.tips&&v.tips.length)?'<div class="card"><b>Shortcuts mentioned</b><ul>'+v.tips.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul></div>':'');
  else h+=v.questions.map(function(x,i){return '<div class="card"><b>Q'+(i+1)+'. '+esc(x.q||'')+'</b><details style="margin-top:6px"><summary>Show answer</summary><div style="margin-top:4px;white-space:pre-wrap">'+esc(x.a||'')+'</div>'+(x.at?'<div class="mut" style="margin-top:4px">Explained at <a href="'+ytLink(v.id,x.at)+'" target="_blank" rel="noopener noreferrer">'+esc(x.at)+'</a></div>':'')+'</details></div>';}).join('');
  h+='<div class="mut" style="margin:8px 0">Made by AI from the video. It can make mistakes: check important points in your book.</div>';
  return h;
}
async function ytCall(u,from,to,part){
  var bd={mode:'yt',url:u};if(to>from){bd.from=from;bd.to=to;bd.part=part||0;}
  var r=await cloud.client.functions.invoke('ai-tutor',{body:bd});
  if(r.error){var m='Function error';try{var tx=await r.error.context.text();var j=null;try{j=JSON.parse(tx)}catch(e){}m=(j&&j.error)||tx||r.error.message;}catch(e){m=r.error.message||m;}throw new Error(String(m).slice(0,240));}
  if(r.data&&r.data.error)throw new Error(r.data.error);
  if(!r.data||!r.data.yt)throw new Error('No notes came back');
  return r.data.yt;
}
async function ytRun(u,mins){
  if(mins<=40)return ytCall(u);
  var CH=1500,n=Math.ceil(mins*60/CH),out=null,lastErr=null,got=0;
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
  for(var i=0;i<n;i++){
    if(ui.ytStop)break;
    ui.ytProg={i:i+1,n:n};renderKeep();
    var o=null;
    for(var tr=0;tr<2&&!o;tr++){try{o=await ytCall(u,i*CH,(i+1)*CH,i);}catch(e){lastErr=e;if(tr===0)await new Promise(function(r){setTimeout(r,5000);});}}
    if(!o){if(i===0)throw lastErr;ui.ytNote='Stopped after part '+i+' of '+n+(lastErr&&lastErr.message?' ('+String(lastErr.message).slice(0,80)+')':'')+'. The video may have ended, or the AI limit was reached.';break;}
    got++;
    if(!out){out=o;}
    else{
      out.summary=String((out.summary||'')+' '+(o.summary||'')).slice(0,2000);
      out.chapters=(out.chapters||[]).concat(o.chapters||[]).slice(0,600);
      out.notes=(out.notes||[]).concat(o.notes||[]).slice(0,600);
      out.questions=(out.questions||[]).concat(o.questions||[]).slice(0,400);
      var tp=(out.tips||[]).concat(o.tips||[]);out.tips=tp.filter(function(x,j){return tp.indexOf(x)===j;}).slice(0,60);
    }
    YTL=YTL.filter(function(x){return x.id!==out.id;});YTL.unshift(out);YTL=YTL.slice(0,8);ytSave();ui.ytI=0;ui.ytT='ch';
  }
  if(!out)throw lastErr||new Error('Could not make notes');
  return out;
}
function ytAct(a,d){
  if(a==='ytstop'){ui.ytStop=true;renderKeep();return;}
  if(a==='ytmake'){var u=readv('yt-u').trim();ui.ytU=u;if(!/^https:\/\//.test(u)){toast('Paste the full https link');return;}var mn=Number(readv('yt-len'))||40;ui.ytLen=mn;ui.ytStop=false;ui.ytProg=null;ui.ytNote='';ui.ytBusy=true;renderKeep();
    ytRun(u,mn).then(function(o){YTL=YTL.filter(function(x){return x.id!==o.id;});YTL.unshift(o);YTL=YTL.slice(0,8);ytSave();ui.ytI=0;ui.ytT='ch';ui.ytBusy=false;ui.ytProg=null;renderKeep();toast(ui.ytNote?'Notes made for the part that was read':'Notes ready');}).catch(function(e){ui.ytBusy=false;ui.ytProg=null;renderKeep();toast(e.message||'Could not make notes');});return;}
  if(a==='ytopen'){ui.ytI=Number(d.i);ui.ytT='ch';renderKeep();return;}
  if(a==='ytdel'){YTL.splice(Number(d.i),1);ytSave();if(ui.ytI>=YTL.length)ui.ytI=0;renderKeep();return;}
  if(a==='ytab'){ui.ytT=d.t;renderKeep();return;}
  if(a==='ytpdf'){var v=YTL[ui.ytI];if(!v)return;
    var h='<html><head><meta charset="utf-8"><title>'+esc(v.title||'Lecture notes')+'</title><style>@page{size:A4;margin:12mm}body{font-family:Arial,sans-serif;color:#111;line-height:1.5}h1{font-size:20px}h2{font-size:15px;margin:14px 0 4px;break-after:avoid}.n{break-inside:avoid;margin-bottom:8px}pre{background:#f1f3f7;padding:6px;white-space:pre-wrap}.hint{background:#fff7d6;padding:8px;font-size:13px}@media print{.hint{display:none}}</style></head><body><div class="hint">Choose <b>Save as PDF</b> in the print window.</div><h1>'+esc(v.title||'')+'</h1><p>'+esc(v.summary||'')+'</p><h2>Chapters</h2>'+v.chapters.map(function(x){return '<div>'+esc(x.at||'')+' – '+esc(x.title||'')+'</div>';}).join('')+'<h2>Notes</h2>'+v.notes.map(function(n){return '<div class="n"><b>'+esc(n.h||'')+'</b><div style="white-space:pre-wrap">'+esc(n.b||'')+'</div>'+((n.flow&&n.flow.length)?'<div><i>Flow:</i> '+n.flow.map(esc).join(' &rarr; ')+'</div>':'')+(n.ex?'<div><i>Example:</i> '+esc(n.ex)+'</div>':'')+(n.tip?'<div><i>Exam tip:</i> '+esc(n.tip)+'</div>':'')+((n.f&&n.f.length)?'<pre>'+n.f.map(esc).join('\n')+'</pre>':'')+'</div>';}).join('')+'<h2>Questions</h2>'+v.questions.map(function(x,i){return '<div class="n"><b>Q'+(i+1)+'. '+esc(x.q||'')+'</b><div>Ans: '+esc(x.a||'')+'</div></div>';}).join('')+'<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body></html>';
    printHtml(h);return;}
}
function printHtml(h){
  try{var old=document.getElementById('prn-fr');if(old)old.remove();
    var f=document.createElement('iframe');f.id='prn-fr';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0';
    f.onload=function(){setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print();}catch(e){toast('Could not open print. Press Ctrl+P instead.');}},300);};
    document.body.appendChild(f);f.srcdoc=h.replace(/<script>[\s\S]*?<\/script>/,'').replace('<div class="hint">','<div class="hint" style="display:none">');
  }catch(e){var w=window.open('','_blank');if(!w){toast('Allow pop-ups, then try again');return;}w.document.write(h);w.document.close();}
}

/* ===== v1.14: AI-made MCQ bank (shared) ===== */
var AIM=null,AIMLOAD=0;
function aiMerge(k){var B=HWQ[k];if(!B||B.bad||B.aim||!AIM||!AIM[k])return;B.aim=1;Object.keys(AIM[k]).forEach(function(ch){(AIM[k][ch]||[]).forEach(function(x){if(!x||!Array.isArray(x.o)||x.o.length!==4)return;var id='AI-'+k+'-'+Math.floor(hRand(ch+x.q)*1e9);if(B.map&&B.map[id])return;var o={c:ch,t:'m',q:x.q,o:x.o,a:x.a,mk:'1',s:'AI-made practice question (check in your book)',i:id,e:x.e||''};B.q.push(o);if(B.map)B.map[id]=o;});});}
function aimLoad(force){
  if((AIMLOAD&&!force)||!cloud.client||!cloud.user)return;AIMLOAD=1;
  cloud.client.from('ai_mcq').select('key,chapter,items').then(function(r){
    if(r.error||!r.data){AIMLOAD=0;return;}
    AIM={};r.data.forEach(function(x){if(!AIM[x.key])AIM[x.key]={};AIM[x.key][x.chapter]=Array.isArray(x.items)?x.items:[];});
    Object.keys(HWQ).forEach(function(k){if(HWQ[k])HWQ[k].aim=0;aiMerge(k);});try{renderKeep();}catch(e){}
  },function(){AIMLOAD=0;});
}
function aiCount(k,ch){return (AIM&&AIM[k]&&AIM[k][ch])?AIM[k][ch].length:0;}
async function aiMcqCall(k,ch){
  var lvl={FD:'Foundation',IN:'Intermediate',FN:'Final'}[k.slice(0,2)];
  var r=await cloud.client.functions.invoke('ai-tutor',{body:{mode:'mcqgen',key:k,chapter:ch,question:'Subject: '+pfull(k)+' (ICAI CA '+lvl+', new scheme)\nChapter: '+ch+'\nWrite 8 new MCQs for this chapter.',lang:'en'}});
  if(r.error){var m='Function error';try{var tx=await r.error.context.text();var j=null;try{j=JSON.parse(tx)}catch(e){}m=(j&&j.error)||tx||r.error.message;}catch(e){m=r.error.message||m;}throw new Error(String(m).slice(0,200));}
  if(r.data&&r.data.error)throw new Error(r.data.error);
  return r.data;
}
async function aiMcqRun(P,k,want){
  var B=HWQ[k]&&!HWQ[k].bad?HWQ[k]:null,real={};
  if(B)B.q.forEach(function(x){if(x.t==='m'&&String(x.i).indexOf('AI-')!==0)real[x.c]=(real[x.c]||0)+1;});
  var chs=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}).map(function(x){return x.name;});
  var todo=chs.filter(function(n){var have=aiCount(k,n)+(real[n]||0)+(function(){var g=n.indexOf(' › ');return g>0?0:0;})();return have<want;});
  if(!todo.length){toast('This subject already has enough MCQs');return;}
  ui.mcqBusy={k:k,i:0,n:todo.length,err:''};renderKeep();
  for(var i=0;i<todo.length;i++){
    ui.mcqBusy.i=i+1;ui.mcqBusy.cur=todo[i];renderKeep();
    try{await aiMcqCall(k,todo[i]);}catch(e){ui.mcqBusy.err=(e&&e.message)||'Error';break;}
  }
  var er=ui.mcqBusy.err;ui.mcqBusy=null;AIMLOAD=0;aimLoad(true);toast(er?('Stopped: '+er):'Done. MCQs are ready for everyone');renderKeep();
}

/* ===== v1.16: ICAI material tab + official announcements ===== */
var ANNL=null,ANNLOAD=0,ANNU='';
function annLoad(){if(ANNLOAD)return;ANNLOAD=1;try{fetch('icai-docs/announcements.json?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&Array.isArray(j.items)){ANNL=j.items.filter(function(x){return x&&typeof x.t==='string'&&/^https:\/\/([a-z0-9-]+\.)*icai\.org\//i.test(x.url||'');}).slice(0,150);ANNU=String(j.updated||'').slice(0,40);renderKeep();}}).catch(function(){});}catch(e){}}
function annNew(){if(!ANNL)return 0;var t=iso(today()),n=0;ANNL.forEach(function(x){if(x.d){var a=0;try{a=Math.round((parse(t)-parse(x.d))/864e5);}catch(e){}if(a>=0&&a<=7)n++;}});return n;}
function icaiBanner(){annLoad();var n=annNew();if(!n)return '';return '<div class="card" style="border-color:var(--ac)"><b>📣 '+n+' new official ICAI announcement'+(n>1?'s':'')+'</b><div class="mut" style="margin-top:4px">Read them in the ICAI material tab.</div><button class="btn sec sm" style="margin-top:6px" data-act="tab" data-t="icai">Open ICAI material</button></div>';}

/* ===== v1.17: ICAI MCQ practice (questions extracted from ICAI PDFs) ===== */
var MQC={},MQST=null,MQLOAD={};
function mqLoad(lv){if(MQLOAD[lv])return;MQLOAD[lv]=1;try{fetch('icai-docs/mcq/'+lv+'.json?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){MQC[lv]=(j&&Array.isArray(j.items))?j.items.filter(function(x){return x&&typeof x.q==='string'&&Array.isArray(x.o)&&x.o.length===4;}):[];renderKeep();}).catch(function(){MQC[lv]=[];renderKeep();});}catch(e){MQC[lv]=[];}}
function mqPool(){var lv=ui.mqLv||'inter';mqLoad(lv);mqLoad('misc');var a=(MQC[lv]||[]).concat(MQC.misc||[]);var f=ui.mqSrc||'';var wa=!!ui.mqAns;var P0=cur(),tg=(P0&&P0.mqt)||{},wl=!!ui.mqLrn;return a.filter(function(x){return (!wa||x.a>=0)&&(!f||x.s===f)&&(!wl||tg[x.i]==='L');});}
function mqShuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function mqTagRow(x){var P=cur(),t=(P&&P.mqt&&P.mqt[x.i])||'';
  return '<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sec sm" data-act="icqtag" data-t="L"'+(t==='L'?' style="border-color:var(--ac)"':'')+'>'+(t==='L'?'\u2713 ':'')+'Still learning</button><button class="btn sec sm" data-act="icqtag" data-t="G"'+(t==='G'?' style="border-color:var(--ok)"':'')+'>'+(t==='G'?'\u2713 ':'')+'Got it</button></div>';}
function mqCard(){
  var lv=ui.mqLv||'inter',pool=mqPool(),ld=MQC[lv]!==undefined&&MQC.misc!==undefined;
  var h='<div class="card"><h3>ICAI MCQ practice</h3><div class="mut">Questions are read automatically from ICAI PDFs (MCQ papers, RTP, MTP, study material). Answers are shown only where the PDF has them. Questions from scanned PDFs are read by AI, so check important numbers in the original paper.</div>';
  var q=ui.mq;
  if(q&&q.list&&q.i<q.list.length){
    var x=q.list[q.i];
    h+='<div class="mut" style="margin-top:8px">'+(q.rapid?'\u26a1 Rapid-fire \u2022 ':'')+'Question '+(q.i+1)+' of '+q.list.length+' \u2022 Score '+q.sc+(q.rapid&&!q.done?' \u2022 <b id="mq-tm">\u23f1 60 s</b>':'')+'</div>'+(x.x?'<div class="mut" style="margin-top:6px;white-space:pre-wrap">'+esc(x.x)+'</div>':'')+'<div style="margin-top:6px"><b>'+esc(x.q)+'</b></div>';
    x.o.forEach(function(o,k){var st='',m='';
      if(q.done){if(x.a===k){st=' style="border-color:var(--ok)"';m=' ✓';}else if(q.sel===k&&x.a>=0){st=' style="border-color:var(--bad,#c0392b)"';m=' ✗';}else if(q.sel===k){m=' (your pick)';}}
      h+='<button class="btn sec" data-act="icqpick" data-k="'+k+'"'+(q.done?' disabled':'')+st+' style="display:block;width:100%;text-align:left;margin-top:6px">'+'abcd'.charAt(k)+') '+esc(o)+m+'</button>';});
    if(q.done){h+='<div class="mut" style="margin-top:8px">'+(x.a>=0?(q.sel===x.a?'Correct.':'Correct answer: '+'abcd'.charAt(x.a)+')'):'Answer is not available in the PDF.')+'<br>Source: '+esc(x.s)+'</div>'+mqTagRow(x)+'<button class="btn" style="margin-top:8px" data-act="icqnext">Next</button>';}
    h+='<button class="btn sec sm" style="margin-top:8px" data-act="icqstop">Stop</button></div>';return h;
  }
  if(q&&q.list&&q.i>=q.list.length){var rfs='';if(q.rapid&&q.times&&q.times.length){var avg=Math.round(q.times.reduce(function(a,b){return a+b;},0)/q.times.length);rfs='<div class="mut" style="margin-top:6px">Average '+avg+' s per question \u2022 '+(q.to||0)+' ran out of time. In the exam you get about 72 s for a 1-mark MCQ, so aim to stay under that.</div>';}h+='<div style="margin-top:8px"><b>Done: '+q.sc+' / '+q.n+' correct</b> (only questions with answers are scored)</div>'+rfs+'<button class="btn" style="margin-top:8px" data-act="icqstop">Back</button></div>';return h;}
  var srcs={};(MQC[lv]||[]).concat(MQC.misc||[]).forEach(function(x){srcs[x.s]=(srcs[x.s]||0)+1;});
  var sk=Object.keys(srcs).sort();
  h+='<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><select data-chg="icqlv">'+LVORD.map(function(v){return '<option value="'+v+'"'+(v===lv?' selected':'')+'>'+esc(LVNAME[v])+'</option>';}).join('')+'</select><select data-chg="icqsrc"><option value="">All sources</option>'+sk.map(function(k){return '<option value="'+esc(k)+'"'+(k===(ui.mqSrc||'')?' selected':'')+'>'+esc(k)+' ('+srcs[k]+')</option>';}).join('')+'</select></div>';
  h+='<label style="display:block;margin-top:8px"><input type="checkbox" data-chg="icqans"'+(ui.mqAns?' checked':'')+'> Only questions with answers</label>';
  var P1=cur(),nl=0;if(P1&&P1.mqt)Object.keys(P1.mqt).forEach(function(k){if(P1.mqt[k]==='L')nl++;});
  h+='<label style="display:block;margin-top:8px"><input type="checkbox" data-chg="icqlrn"'+(ui.mqLrn?' checked':'')+'> Only my "Still learning" questions ('+nl+')</label>';
  h+='<div class="mut" style="margin-top:8px">'+(ld?pool.length+' questions available':'Loading…')+'</div>';
  if(ld&&pool.length)h+='<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn" data-act="icqstart">Start 20 random questions</button><button class="btn sec" data-act="icqrapid">\u26a1 Rapid-fire (60 s per question)</button></div>';
  else if(ld)h+='<div class="mut" style="margin-top:6px">Nothing yet for this level. The sync adds more after each run.</div>';
  return h+'</div>';
}
function icqAct(a,d){
  var q=ui.mq;
  if(a==='icqrapid'){var pr=mqShuf(mqPool()).slice(0,20);if(!pr.length)return;ui.mq={list:pr,i:0,sc:0,n:pr.filter(function(x){return x.a>=0;}).length,done:false,sel:-1,rapid:true,t0:Date.now(),times:[],to:0};renderKeep();return;}
  if(a==='icqstart'){var p=mqShuf(mqPool()).slice(0,20);if(!p.length)return;ui.mq={list:p,i:0,sc:0,n:p.filter(function(x){return x.a>=0;}).length,done:false,sel:-1};renderKeep();return;}
  if(!q)return;
  if(a==='icqpick'&&!q.done){var k=Number(d.k),x=q.list[q.i];q.sel=k;q.done=true;if(q.rapid)q.times.push(Math.min(60,Math.round((Date.now()-q.t0)/1000)));if(x.a>=0&&k===x.a)q.sc++;renderKeep();return;}
  if(a==='icqtag'){var x2=q.list[q.i],P2=cur();if(!x2||!P2)return;P2.mqt=P2.mqt||{};if(P2.mqt[x2.i]===d.t)delete P2.mqt[x2.i];else P2.mqt[x2.i]=d.t;
    P2.cards=P2.cards||[];var sr='mq:'+x2.i,hv=P2.cards.some(function(c){return c.src===sr;});
    if(P2.mqt[x2.i]==='L'&&!hv&&x2.a>=0&&x2.o[x2.a]){P2.cards.push({id:uid(),k:'',src:sr,front:String(x2.q).slice(0,200),back:('Answer: '+'abcd'.charAt(x2.a)+') '+x2.o[x2.a]+' ('+(x2.s||'ICAI')+')').slice(0,600),box:0,due:iso(today())});toast('Saved as a flash card too');}
    else if(P2.mqt[x2.i]!=='L'&&hv)P2.cards=P2.cards.filter(function(c){return c.src!==sr;});
    P2.dirty=true;save();schedSync();renderKeep();return;}
  if(a==='icqnext'){q.i++;q.done=false;q.sel=-1;if(q.rapid)q.t0=Date.now();renderKeep();return;}
  if(a==='icqstop'){ui.mq=null;renderKeep();return;}
}
function icqChg(k,el){
  if(k==='icqlv'){ui.mqLv=el.value;ui.mqSrc='';}
  else if(k==='icqsrc'){ui.mqSrc=el.value;}
  else if(k==='icqans'){ui.mqAns=!!el.checked;}
  else if(k==='icqlrn'){ui.mqLrn=!!el.checked;}
  renderKeep();
}

/* ===== v1.18: in-app PDF viewer, paper filter, revision-notes search ===== */
var PVBASE=BUILTIN_CFG.url+'/functions/v1/icai-pdf?u=';
function pvClose(){var o=document.getElementById('pv');if(o)o.remove();document.removeEventListener('keydown',pvKey);}
function pvKey(e){if(e.key==='Escape')pvClose();}
function pvOpen(u,t){
  pvClose();u=String(u||'');
  var viaProxy=/^https:\/\/github\.com\/[^\/]+\/[^\/]+\/releases\/download\//.test(u);
  var src=viaProxy?PVBASE+encodeURIComponent(u):u;
  var o=document.createElement('div');o.id='pv';
  o.style.cssText='position:fixed;inset:0;z-index:9999;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)';
  o.innerHTML='<div style="display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--bd)"><b id="pv-t" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></b><span id="pv-n" class="mut"></span><a class="btn sec sm" id="pv-d" target="_blank" rel="noopener noreferrer">Download</a><button class="btn sm" id="pv-x">Close</button></div><div id="pv-b" style="flex:1;overflow:auto;padding:8px;text-align:center;-webkit-overflow-scrolling:touch"><div class="mut" style="margin-top:20px">Loading PDF…</div></div>';
  document.body.appendChild(o);
  document.getElementById('pv-t').textContent=String(t||'PDF');
  var dl=document.getElementById('pv-d');dl.href=u;
  document.getElementById('pv-x').onclick=pvClose;document.addEventListener('keydown',pvKey);
  var box=document.getElementById('pv-b');
  function fail(m){box.innerHTML='<div class="card" style="margin:16px auto;max-width:420px">Could not show this PDF here'+(m?' ('+esc(m)+')':'')+'.<br><a class="btn sm" style="margin-top:8px;display:inline-block" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">Open or download the file</a></div>';}
  fetch(src).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.arrayBuffer();}).then(function(buf){
    return shLoadPdfJs().then(function(L){return L.getDocument({data:buf}).promise;});
  }).then(function(doc){
    if(!document.getElementById('pv'))return;
    box.innerHTML='';var n=doc.numPages,pages=[],done={};
    var w0=Math.max(240,box.clientWidth-16);
    for(var i=1;i<=n;i++){var d=document.createElement('div');d.dataset.p=i;d.style.cssText='margin:0 auto 10px;max-width:100%;width:'+w0+'px;min-height:'+Math.round(w0*1.35)+'px;background:#fff;border:1px solid var(--bd);border-radius:4px;overflow:hidden';box.appendChild(d);pages.push(d);}
    document.getElementById('pv-n').textContent='1 / '+n;
    function draw(el){var i=Number(el.dataset.p);if(done[i])return;done[i]=1;
      doc.getPage(i).then(function(pg){
        var v0=pg.getViewport({scale:1}),sc=w0/v0.width,dpr=Math.min(window.devicePixelRatio||1,2.5),vp=pg.getViewport({scale:sc*dpr});
        var cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;cv.style.cssText='width:100%;display:block';
        return pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise.then(function(){el.style.minHeight='';el.innerHTML='';el.appendChild(cv);});
      }).catch(function(){done[i]=0;});}
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){draw(e.target);if(e.intersectionRatio>0.2)document.getElementById('pv-n').textContent=e.target.dataset.p+' / '+n;}});},{root:box,rootMargin:'700px 0px',threshold:[0,0.2]});
      pages.forEach(function(el){io.observe(el);});
    }else pages.slice(0,5).forEach(draw);
  }).catch(function(e){if(document.getElementById('pv'))fail(e&&e.message?e.message:'');});
}
var USEFULC={'Study material':1,'RTP':1,'MTP':1,'Past paper':1,'Syllabus':1};
var DOC_PAPERNAMES={
  foundation:{1:'Accounting',2:'Business Laws',3:'Quantitative Aptitude',4:'Business Economics'},
  inter:{1:'Advanced Accounting',2:'Corporate and Other Laws',3:'Taxation',4:'Cost & Management Accounting',5:'Auditing and Ethics',6:'FM & SM'},
  final:{1:'Financial Reporting',2:'Advanced Financial Management',3:'Advanced Auditing',4:'Direct Tax Laws',5:'Indirect Tax Laws',6:'Integrated Business Solutions'}
};

function detectAttempt(fullStr, d){
  var mYear=fullStr.match(/content_year=([^&]+)/i);
  if(mYear)return decodeURIComponent(mYear[1]).replace(/,/g,'').trim();
  var m=fullStr.match(/(jan(?:uary)?|may|sep(?:tember)?|nov(?:ember)?|jun(?:e)?|dec(?:ember)?)[-_ ]?(\d{4})/i);
  if(m){
    var monMap={jan:'January',may:'May',sep:'September',nov:'November',jun:'June',dec:'December'};
    var monPrefix=m[1].toLowerCase().slice(0,3);
    return (monMap[monPrefix]||m[1])+' '+m[2];
  }
  var idm=fullStr.match(/(\d{5,6})bos/i);
  if(idm){
    var id=parseInt(idm[1],10);
    if(id>=88000)return 'January 2026';
    if(id>=86000)return 'September 2025';
    if(id>=84000)return 'May 2025';
    if(id>=81000)return 'September 2024';
    if(id>=78000)return 'May 2024';
    if(id>=75000)return 'November 2023';
  }
  if(d&&typeof d==='string'){
    if(d.indexOf('2026-10')>=0||d.indexOf('2026-11')>=0||d.indexOf('2026-12')>=0)return 'January 2026';
    if(d.indexOf('2026-08')>=0||d.indexOf('2026-09')>=0)return 'September 2026';
    if(d.indexOf('2026-04')>=0||d.indexOf('2026-05')>=0)return 'May 2026';
  }
  return '';
}

function cleanRawDocTitle(t){
  return String(t||'')
    .replace(/\s*\|\s*ICAI\b.*$/i,'')
    .replace(/\s*\|\s*The Institute of Chartered Accountants of India.*$/i,'')
    .replace(/\s*\|\s*Board of Studies.*$/i,'')
    .replace(/\s*\|\s*BOS\b.*$/i,'')
    .replace(/^[⬇\u2B07\s]*Download\s*\|\s*/i,'')
    .replace(/\s*\|\s*$/,'')
    .trim();
}

function detectPaperNum(fullStr, lv, k){
  var pm=fullStr.match(/(?:^|[^a-z0-9])(?:p|paper)[-_ ]?([1-6])([ab])?(?![0-9a-z])/i);
  if(pm)return {num:parseInt(pm[1],10),sub:pm[2]?(' (Part '+pm[2].toUpperCase()+')'):''};
  var s=fullStr.toLowerCase();
  // Accurate subject & chapter keyword detection (avoids scraper flag misattribution)
  if(/tax|taxation|income[-_ ]tax|gst|e[-_ ]?filing|customs|tds|tcs|direct tax|indirect tax/.test(s)){
    if(lv==='foundation') return {num:4,sub:''};
    if(lv==='final') return (/idt|indirect/.test(s)?{num:5,sub:''}:{num:4,sub:''});
    return {num:3,sub:''}; // Inter Paper 3: Taxation
  }
  if(/law|corp|corporate|director|managerial personnel|board and its powers|inspection|inquiry|investigation|nclt|tribunal|adjudication|special courts|winding up|sebi|fema|ibc|insolvency|contract act|negotiable|llp/.test(s)){
    if(lv==='foundation') return {num:2,sub:''};
    if(lv==='final') return {num:2,sub:''};
    return {num:2,sub:''}; // Inter Paper 2: Corporate and Other Laws
  }
  if(/audit|assurance|ethics|standard on auditing|\bsa\b|internal control|audit report|sampling/.test(s)){
    if(lv==='final') return {num:3,sub:''};
    return {num:5,sub:''}; // Inter Paper 5: Auditing and Ethics
  }
  if(/cost|management acc|marginal costing|standard costing|budgetary|cost sheet|overheads/.test(s)){
    return {num:4,sub:''}; // Inter Paper 4: Cost & Management Accounting
  }
  if(/financial man|strategic man|\bfm\b|\bsm\b|capital budget|working capital|ratio analysis|portfolio/.test(s)){
    if(lv==='final') return {num:2,sub:''};
    return {num:6,sub:''}; // Inter Paper 6: FM & SM
  }
  if(/accounting standard|framework for preparation|applicability of accounting standards|presentation of financial statements|financial statement|amalgamation|internal reconstruction|reconstruction|buyback|branch|adv(?:anced)?[-_ ]?acc|accounting/.test(s)){
    if(lv==='foundation') return {num:1,sub:''};
    if(lv==='final') return {num:1,sub:''};
    return {num:1,sub:''}; // Inter Paper 1: Advanced Accounting
  }
  return {num:null,sub:''};
}

function docCleanTitle(x){
  if(!x)return '';
  var raw=cleanRawDocTitle(x.t);
  if(x.url){
    var fn=x.url.split('/').pop().replace(/\.pdf$/i,'').toLowerCase();
    var hMatch=HDOCS_MAP[x.url.toLowerCase()]||HDOCS_MAP[fn];
    if(hMatch&&hMatch.t&&!/^\d+bos/i.test(hMatch.t)){
      raw=cleanRawDocTitle(hMatch.t);
    }
  }
  if(/^Chapter\s+\d+/i.test(raw)) return raw;
  var lv=ui.docL&&ui.docL!=='all'?ui.docL:((Array.isArray(x.lv)&&x.lv.indexOf('inter')>=0)?'inter':((Array.isArray(x.lv)&&x.lv[0])||'inter'));
  var cat=x.c||'Document';
  var fullStr=[x.p,x.url,raw,x.f].filter(Boolean).join(' ');
  var attempt=detectAttempt(fullStr, x.d);
  var pInfo=detectPaperNum(fullStr, lv, x.k);
  var pNum=pInfo.num,pSub=pInfo.sub;
  var isHindi=/hindi|\bhm\b|-hm(?:\.|$)/i.test(fullStr);
  var langTag=isHindi?' (Hindi Medium)':'';
  var paperName=(pNum&&DOC_PAPERNAMES[lv]&&DOC_PAPERNAMES[lv][pNum])?('Paper '+pNum+': '+DOC_PAPERNAMES[lv][pNum]+pSub):(pNum?'Paper '+pNum+pSub:'');

  if(cat==='RTP'){
    var attStr=attempt?('RTP '+attempt):'RTP';
    if(paperName)return attStr+' • '+paperName+langTag;
    if(raw&&!/^\d+bos/i.test(raw))return attStr+' • '+raw+langTag;
    return attStr+langTag;
  }
  if(cat==='MTP'){
    var isAns=/answer|ans/i.test(fullStr);
    var isQ=/question|ques/i.test(fullStr);
    var isS1=/series[-_ ]?i\b|series[-_ ]?1/i.test(fullStr);
    var isS2=/series[-_ ]?ii\b|series[-_ ]?2/i.test(fullStr);
    var sTag=isS1?' Series 1':(isS2?' Series 2':'');
    var qaTag=isAns?' (Answers)':(isQ?' (Questions)':'');
    var attStr=attempt?('MTP '+attempt+sTag):('MTP'+sTag);
    if(paperName)return attStr+' • '+paperName+qaTag+langTag;
    if(raw&&!/^\d+bos/i.test(raw))return raw;
    return attStr+qaTag+langTag;
  }
  if(cat==='Past paper'){
    var isAns=/suggested[-_ ]?answer|answer/i.test(fullStr);
    var typeStr=isAns?'Suggested Answers':'Question Paper';
    var attStr=attempt?(typeStr+' '+attempt):typeStr;
    if(paperName)return attStr+' • '+paperName+langTag;
    if(raw&&!/^\d+bos/i.test(raw))return attStr+' • '+raw+langTag;
    return attStr+langTag;
  }
  return (raw&&!/^\d+bos/i.test(raw))?(raw+langTag):((cat||'ICAI Resource')+(attempt?' '+attempt:'')+(paperName?' • '+paperName:'')+langTag);
}

function docPaper(x){
  var actLv=ui.docL&&ui.docL!=='all'?ui.docL:(cur()&&cur().level&&cur().level!=='all'?cur().level:'inter');
  var fullStr=(String(x.t||'')+' '+String(x.url||'')+' '+String(x.p||'')+' '+String(x.f||'')).toLowerCase();
  var pInfo=detectPaperNum(fullStr, actLv, x.k);
  if(pInfo.num){
    var pName=(DOC_PAPERNAMES[actLv]&&DOC_PAPERNAMES[actLv][pInfo.num])?(': '+DOC_PAPERNAMES[actLv][pInfo.num]):'';
    return 'Paper '+pInfo.num+pName+pInfo.sub;
  }
  return 'General';
}
function qrSearchCard(P,ks){
  var q=(ui.qrQ||'').trim().toLowerCase();
  var h='<div class="card"><b>Search revision notes</b><div class="mut">Find a topic, term or formula across the AI quick-revision notes of all your subjects.</div><div class="row" style="gap:8px;margin-top:8px"><input id="qr-sq" placeholder="e.g. deferred tax, ITC, AS 2" value="'+esc(ui.qrQ||'')+'" data-chg="qrsq" style="flex:1;min-width:0"></div>';
  if(q.length>=2){
    if(!cloud.rc||!Object.keys(cloud.rc).length){h+='<div class="mut" style="margin-top:8px">'+(cloud.user?'Notes are still loading…':'Sign in to search the notes.')+'</div>';return h+'</div>';}
    var ws=q.split(/\s+/).filter(Boolean),res=[];
    ks.forEach(function(k){var c=cloud.rc[k]&&cloud.rc[k].content;if(!c||!Array.isArray(c.topics))return;
      c.topics.forEach(function(t,ti){
        var txt=[t.chapter,t.explain,(t.terms||[]).map(function(x){return (x&&x.t||'')+' '+(x&&x.d||'');}).join(' '),(t.points||[]).join(' '),t.example,(t.formulas||[]).join(' '),t.trap,(t.flow||[]).join(' ')].filter(Boolean).join(' ');
        var lo=txt.toLowerCase(),sc=0;
        for(var i=0;i<ws.length;i++){if(lo.indexOf(ws[i])<0)return;sc++;}
        if(String(t.chapter||'').toLowerCase().indexOf(ws[0])>=0)sc+=3;
        var i0=lo.indexOf(ws[0]);res.push({k:k,ti:ti,t:t,sc:sc,sn:(i0>50?'…':'')+txt.slice(Math.max(0,i0-50),i0+120)+'…'});
      });});
    res.sort(function(a,b){return b.sc-a.sc;});
    h+='<div class="mut" style="margin-top:8px">'+res.length+' match'+(res.length===1?'':'es')+'</div>';
    res.slice(0,12).forEach(function(r){
      var nm=r.k;try{nm=pfull(r.k);}catch(e){}
      h+='<div class="row sp" style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px;gap:8px"><div style="min-width:0"><b>'+esc(r.t.chapter||'')+'</b><div class="mut">'+esc(nm)+'</div><div style="font-size:13px;margin-top:2px">'+esc(r.sn)+'</div></div><button class="btn sm" data-act="qropen" data-k="'+esc(r.k)+'" data-i="'+r.ti+'">Open</button></div>';});
  }
  return h+'</div>';
}

/* ===== v1.19: proof card (image of this week's work, built from existing data) ===== */
function proofSave(P){
  var w=weekReport(P),mis=(P.mis||[]),fixed=mis.filter(function(m){return m.done;}).length;
  var d=document.createElement('div');
  d.style.cssText='position:fixed;left:-9999px;top:0;width:360px;padding:20px;background:#ffffff;color:#1b1f27;font-family:system-ui,sans-serif;border:3px solid #4f46e5;border-radius:16px';
  function row(n,l){return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid #e3e6ee"><span>'+esc(l)+'</span><b style="font-size:18px">'+esc(n)+'</b></div>';}
  d.innerHTML='<div style="font-weight:800;font-size:18px">'+esc(P.name||'My')+' – weekly proof of work</div><div style="color:#5b6472;font-size:12px;margin:2px 0 8px">Made with Studify CA • '+esc(new Date().toLocaleDateString())+'</div>'+
    row(w.th+' h','Studied this week')+row(w.ch,'Chapters / units finished')+row(mis.length,'Mistakes noted')+row(fixed,'Mistakes fixed for good')+row(w.mocks,'Mock tests')+row(w.streak+' days','Study streak')+
    '<div style="color:#5b6472;font-size:11px;margin-top:10px">Numbers come from the student’s own Studify log.</div>';
  document.body.appendChild(d);
  function go(){window.html2canvas(d,{backgroundColor:'#ffffff',scale:2}).then(function(cv){d.remove();var a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='studify-proof-card.png';document.body.appendChild(a);a.click();a.remove();toast('Proof card saved');}).catch(function(){d.remove();toast('Could not make the image');});}
  if(window.html2canvas){go();return;}
  toast('Making image...');var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';sc.onload=go;sc.onerror=function(){d.remove();toast('Could not load the image tool. Check internet.');};document.head.appendChild(sc);
}
var NCERT_BOOKS={SC_PH12:[['leph1',8],['leph2',6]],SC_CH12:[['lech1',5],['lech2',5]],SC_MA12:[['lemh1',6],['lemh2',7]],SC_BI12:[['lebo1',13]]};
function ncertFallback(id){var o=[];(NCERT_BOOKS[id]||[]).forEach(function(b){for(var n=1;n<=b[1];n++)o.push({b:b[0],n:n,u:'https://ncert.nic.in/textbook/pdf/'+b[0]+(n<10?'0':'')+n+'.pdf'});});return o;}
function schoolPdfCard(P){
  var lv=LEVELS[P.level];if(!lv)return '';
  if(ui.schoolPdfs===undefined){ui.schoolPdfs=null;fetch('school-pdfs.json?v='+Date.now()).then(function(r){return r.ok?r.json():{};}).then(function(j){ui.schoolPdfs=j||{};renderKeep();}).catch(function(){ui.schoolPdfs={};renderKeep();});}
  var ids=[];Object.keys(lv.groups||{}).forEach(function(g){(lv.groups[g].p||[]).forEach(function(p){if(ids.indexOf(p)<0)ids.push(p);});});
  var D=ui.schoolPdfs||{},h='<div class="card"><b>📄 Chapter PDFs (NCERT)</b><div class="mut" style="font-size:12px;margin:4px 0 8px">Tap a subject, then a chapter. The PDF opens directly.</div>';
  if(ui.schoolPdfs===null)return h+'<div class="mut">Loading…</div></div>';
  var any=false;
  ids.forEach(function(id){
    var L=D[id],names=SYL[id]||[];
    if(!L||!L.length)L=ncertFallback(id);
    if(!L||!L.length){h+='<div class="blk" style="margin-top:6px"><div style="flex:1"><b>'+esc(PAPERS[id]?PAPERS[id].n:id)+'</b><div class="mut" style="font-size:12px">PDFs not found yet</div></div><a class="btn sm sec" href="https://ncert.nic.in/textbook.php" target="_blank" rel="noopener">NCERT site</a></div>';return;}
    any=true;var same=names.length===L.length;
    h+='<details style="margin-top:6px"><summary><b>'+esc(PAPERS[id]?PAPERS[id].n:id)+'</b> <span class="mut">('+L.length+' PDFs)</span></summary>';
    if(!same&&names.length)h+='<div class="mut" style="font-size:12px;margin:6px 0">Syllabus chapters: '+names.map(function(n,i){return (i+1)+'. '+esc(n);}).join(' • ')+'<br>NCERT book has its own chapter numbers, so files are numbered as in the book.</div>';
    L.forEach(function(x,i){h+='<div class="blk"><div style="flex:1">'+esc(same?(i+1)+'. '+names[i]:'Chapter file '+(i+1)+' ('+x.b+')')+'</div><a class="btn sm sec" href="'+esc(x.u)+'" target="_blank" rel="noopener">Open PDF</a></div>';});
    h+='</details>';
  });
  if(!any)h+='<div class="mut">PDF list is not ready yet. It is filled by the daily data sync.</div>';
  return h+'</div>';
}
function boardCards(P){
  if(ui.boardData===undefined){ui.boardData=null;fetch('board-data.json?v='+Date.now()).then(function(r){return r.ok?r.json():{};}).then(function(j){ui.boardData=j||{};renderKeep();}).catch(function(){ui.boardData={};renderKeep();});}
  var D=ui.boardData;if(D===null)return '<div class="card"><div class="mut">Loading board notices…</div></div>';
  var h='',N=D.news||{};
  function nl(a){return (a||[]).slice(0,8).map(function(x){return '<div class="blk"><div style="flex:1;font-size:13px">'+esc(x.t)+'</div><a class="btn sm sec" href="'+esc(x.u)+'" target="_blank" rel="noopener">Open</a></div>';}).join('');}
  if((N.cbse&&N.cbse.length)||(N.rbse&&N.rbse.length)||(N.cbse_exam&&N.cbse_exam.length)||(N.rbse_news&&N.rbse_news.length)||(N.cbse_news&&N.cbse_news.length)){
    h+='<div class="card" style="border-color:var(--ac)"><b>📢 Board announcements</b><div class="mut" style="font-size:12px;margin:4px 0 8px">Latest notices, date sheets and results from CBSE and RBSE. Checked every day. Last check: '+esc(D.updated||'')+'</div>';
    if(N.cbse_exam&&N.cbse_exam.length)h+='<details open><summary><b>CBSE exams, date sheet, results</b></summary>'+nl(N.cbse_exam)+'</details>';
    if(N.cbse&&N.cbse.length)h+='<details style="margin-top:6px"><summary><b>CBSE latest circulars</b></summary>'+nl(N.cbse)+'</details>';
    if(N.rbse&&N.rbse.length)h+='<details style="margin-top:6px"><summary><b>RBSE (Rajasthan) latest</b></summary>'+nl(N.rbse)+'</details>';
    if(N.rbse_news&&N.rbse_news.length)h+='<details style="margin-top:6px"><summary><b>RBSE news (from news sites)</b></summary>'+nl(N.rbse_news)+'</details>';
    if(N.cbse_news&&N.cbse_news.length)h+='<details style="margin-top:6px"><summary><b>CBSE news (from news sites)</b></summary>'+nl(N.cbse_news)+'</details>';
    h+='</div>';
  }
  var cls=P.level==='c10'?'X':(/^c1[12]/.test(P.level||'')?'XII':'');
  var all=(D.pyq||[]).filter(function(x){return x.c===cls;});
  if(cls&&all.length){
    var ys=[];all.forEach(function(x){if(ys.indexOf(x.y)<0)ys.push(x.y);});ys.sort().reverse();
    var yy=ys.indexOf(ui.pyqYear)>=0?ui.pyqYear:ys[0],by={};
    all.filter(function(x){return x.y===yy;}).forEach(function(x){(by[x.s]=by[x.s]||[]).push(x);});
    h+='<div class="card"><b>📝 CBSE Class '+cls+' sample &amp; previous papers (PDF)</b>'+(cls==='XII'&&P.level.indexOf('11')>0?'<div class="mut" style="font-size:12px">Class 12 papers are shown for Class 11 revision.</div>':'')+
      '<div class="row" style="margin:8px 0"><select data-chg="pyqyear">'+ys.map(function(y){return '<option value="'+esc(y)+'"'+(y===yy?' selected':'')+'>Session '+esc(y)+'</option>';}).join('')+'</select></div><div style="max-height:360px;overflow:auto">';
    Object.keys(by).sort().forEach(function(sub){h+='<div class="blk"><div style="flex:1"><b style="font-size:13px">'+esc(sub)+'</b></div>'+by[sub].map(function(x){return '<a class="btn sm sec" style="margin-left:4px" href="'+esc(x.u)+'" target="_blank" rel="noopener">'+(x.k==='Marking Scheme'?'MS':'QP')+(x.hi?' हिं':'')+'</a>';}).join('')+'</div>';});
    h+='</div></div>';
  }
  return h;
}
function viewSchoolResources(P){
  var h=boardCards(P)+schoolPdfCard(P)+'<div class="card" style="border-color:var(--ac)">'+
    '<h3>🎒 Study Material & PYQ Hub</h3>'+
    '<div class="mut">Blueprints, Model Question Papers, Marking Schemes & Sample Papers for CBSE, RBSE (Rajasthan Board) and State Boards.</div>'+
    '</div>';

  h+='<div class="card"><b>🏛️ RBSE (Rajasthan Board of Secondary Education)</b>'+
    '<div class="mut" style="font-size:12px;margin:4px 0 10px">Official blueprints & Model Question Papers (Hindi & English Medium) from rajeduboard.rajasthan.gov.in:</div>'+
    '<div class="grid" style="gap:8px">'+
      '<div class="blk"><div style="flex:1"><b>RBSE Class 10th Model Prashan Patra (All Subjects)</b><div class="mut">Maths, Science, Samajik Vigyan, Hindi, English • Blueprint Aligned</div></div><a href="https://rajeduboard.rajasthan.gov.in" target="_blank" rel="noopener" class="btn sm sec">Open Portal ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>Rajasthan Ka Itihas Evam Sanskriti (Class 10 E-Book)</b><div class="mut">Official Rajasthan Board state textbook & chapters</div></div><a href="https://rajeduboard.rajasthan.gov.in" target="_blank" rel="noopener" class="btn sm sec">View E-Book ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>RBSE Class 12th Model Papers (Commerce & Science)</b><div class="mut">Accountancy, Vyavsay Adhyayan, Arthshastra, Maths, Physics, Chemistry</div></div><a href="https://rajeduboard.rajasthan.gov.in" target="_blank" rel="noopener" class="btn sm sec">Open Portal ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>RBSE Previous 5-Year Board Question Papers & Topper Copies</b><div class="mut">Official answer booklets & scoring blueprints</div></div><a href="https://rajeduboard.rajasthan.gov.in" target="_blank" rel="noopener" class="btn sm sec">Download ↗</a></div>'+
    '</div></div>';

  h+='<div class="card"><b>📚 CBSE (Central Board of Secondary Education)</b>'+
    '<div class="mut" style="font-size:12px;margin:4px 0 10px">Official Sample Question Papers (SQP) & Marking Schemes from cbseacademic.nic.in:</div>'+
    '<div class="grid" style="gap:8px">'+
      '<div class="blk"><div style="flex:1"><b>CBSE Class 10 Sample Question Papers & Marking Scheme</b><div class="mut">Official Board pattern with step-by-step evaluation scheme</div></div><a href="https://cbseacademic.nic.in" target="_blank" rel="noopener" class="btn sm sec">Open SQP ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>CBSE Class 12 Sample Question Papers (All Streams)</b><div class="mut">Commerce (Accounts, BST, Eco), Science & Arts official SQPs</div></div><a href="https://cbseacademic.nic.in" target="_blank" rel="noopener" class="btn sm sec">Open SQP ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>NCERT Digital Textbooks (e-Pathshala - Class 5th to 12th)</b><div class="mut">Official NCERT books for all subjects in Hindi & English</div></div><a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noopener" class="btn sm sec">Read NCERT ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>CUET UG Official Mock Tests & NTA Question Bank</b><div class="mut">Domain-specific practice drills & general test papers</div></div><a href="https://cuet.samarth.ac.in" target="_blank" rel="noopener" class="btn sm sec">CUET Portal ↗</a></div>'+
    '</div></div>';

  return h+mqCard();
}

function viewCollegeResources(P){
  var h='<div class="card" style="border-color:var(--ac)">'+
    '<h3>🎓 College & University Resources Hub</h3>'+
    '<div class="mut">Previous Year Question Papers (PYQs), Standard Reference Compilations, and AICTE/UGC Model Notes.</div>'+
    '</div>';

  h+='<div class="card"><b>💻 Engineering (B.Tech CSE / IT) & Computer Apps (BCA)</b>'+
    '<div class="mut" style="font-size:12px;margin:4px 0 10px">Core computer science reference materials & university question banks:</div>'+
    '<div class="grid" style="gap:8px">'+
      '<div class="blk"><div style="flex:1"><b>Data Structures & Algorithms (DSA) Sheet</b><div class="mut">University top patterns with code in C++, Java & Python</div></div><button class="btn sm sec" data-act="tab" data-t="hw">Practice Drills</button></div>'+
      '<div class="blk"><div style="flex:1"><b>NPTEL & AICTE Standard Lecture Notes</b><div class="mut">OS, DBMS, Computer Networks & Software Engineering standard notes</div></div><a href="https://nptel.ac.in" target="_blank" rel="noopener" class="btn sm sec">NPTEL Notes ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>GATE CSE / IT Previous 10-Year Solved Papers</b><div class="mut">Official question sets with detailed analytical answers</div></div><a href="https://gate.iitkgp.ac.in" target="_blank" rel="noopener" class="btn sm sec">GATE PYQ ↗</a></div>'+
    '</div></div>';

  h+='<div class="card"><b>📊 Commerce & Management (B.Com, B.Com Hons, BBA, MBA, M.Com)</b>'+
    '<div class="mut" style="font-size:12px;margin:4px 0 10px">University examination solved papers and case study digests:</div>'+
    '<div class="grid" style="gap:8px">'+
      '<div class="blk"><div style="flex:1"><b>University B.Com & B.Com (Hons) 5-Year Solved Papers</b><div class="mut">Financial Accounting, Corporate Laws, Tax & Auditing university exam papers</div></div><a href="https://www.du.ac.in" target="_blank" rel="noopener" class="btn sm sec">University PYQ ↗</a></div>'+
      '<div class="blk"><div style="flex:1"><b>Direct Tax, Ind AS & GST Practical Compilations</b><div class="mut">Practical problems with solutions aligned with 2026 tax laws</div></div><button class="btn sm sec" data-act="tab" data-t="papers">View Papers</button></div>'+
    '</div></div>';

  return h+mqCard();
}

function viewCsResources(P){
  var h='<div class="card" style="border-color:var(--ac)">'+
    '<h3>📜 ICSI Official Materials & Guidelines</h3>'+
    '<div class="mut">Official study material, guideline answers, and model test papers from the Institute of Company Secretaries of India (icsi.edu).</div>'+
    '</div>';
  h+='<div class="card"><b>🏛️ ICSI Knowledge Portal & Examination References</b><div class="grid" style="gap:8px;margin-top:10px">'+
    '<div class="blk"><div style="flex:1"><b>ICSI Study Material (2022 / 2026 Scheme)</b><div class="mut">CSEET, Executive & Professional official reference modules</div></div><a href="https://www.icsi.edu/media/webmodules/StudyMaterials.html" target="_blank" rel="noopener" class="btn sm sec">Open Modules ↗</a></div>'+
    '<div class="blk"><div style="flex:1"><b>ICSI Guideline Answers for Past Examination Terms</b><div class="mut">Official model answers to evaluate writing style</div></div><a href="https://www.icsi.edu/guideline-answers/" target="_blank" rel="noopener" class="btn sm sec">Guideline Answers ↗</a></div>'+
    '</div></div>';
  return h+mqCard();
}

function viewCmaResources(P){
  var h='<div class="card" style="border-color:var(--ac)">'+
    '<h3>📊 ICMAI Directorate of Studies (DoS) Portal</h3>'+
    '<div class="mut">Official workbooks, model question papers, and past term questions from the Institute of Cost Accountants of India (icmai.in).</div>'+
    '</div>';
  h+='<div class="card"><b>🏛️ ICMAI BoS Workbooks & MTPs</b><div class="grid" style="gap:8px;margin-top:10px">'+
    '<div class="blk"><div style="flex:1"><b>ICMAI Directorate of Studies Workbooks</b><div class="mut">Foundation, Intermediate & Final comprehensive practice workbooks</div></div><a href="https://icmai.in/ClntStudents/StudyMaterialsArchives" target="_blank" rel="noopener" class="btn sm sec">Workbooks ↗</a></div>'+
    '<div class="blk"><div style="flex:1"><b>ICMAI Model Question Papers (MTPs) & Suggested Answers</b><div class="mut">Term-wise test papers with solutions</div></div><a href="https://icmai.in/ClntStudents/Student_Notifications" target="_blank" rel="noopener" class="btn sm sec">Model Papers ↗</a></div>'+
    '</div></div>';
  return h+mqCard();
}

function viewGovResources(P){
  var GOV_LINKS=[
    ['UPSC Civil Services Portal','https://upsc.gov.in/'],
    ['RPSC Official Portal (RAS / RTS)','https://rpsc.rajasthan.gov.in/'],
    ['Indian Army Join Portal (CDS / NDA)','https://joinindianarmy.nic.in/'],
    ['REET Official Board (RBSE)','https://rajeduboard.rajasthan.gov.in/'],
    ['SSC Official Portal (CGL & CHSL)','https://ssc.gov.in/'],
    ['IBPS Banking Official Portal','https://www.ibps.in/'],
    ['PIB Current Affairs & Press Releases','https://pib.gov.in/'],
    ['NCERT Textbooks for GS Foundation','https://ncert.nic.in/textbook.php']
  ];
  var h='<div class="card"><h3>🏛️ Studify Gov & Defense Hub</h3>'+
    '<div class="mut">Official portals, government notifications, previous year question papers (PYQs), and NCERT general studies foundation material.</div>'+
    '<div style="margin-top:10px">'+GOV_LINKS.map(function(x){return '<a class="btn sec sm" style="margin:0 6px 6px 0;display:inline-block" href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' \u2197</a>';}).join('')+'</div>'+
    '</div>';
  h+='<div class="card" style="margin-top:10px"><h3>📚 Preparation Blueprint & Strategy</h3>'+
    '<div class="mut">1. <b>Syllabus Breakdown:</b> Master core GS & optional subjects chapter-by-chapter.<br>'+
    '2. <b>Daily Targets:</b> Set 25-minute Pomodoro focus blocks with zero distractions.<br>'+
    '3. <b>Answer Writing & PYQ:</b> Practice one 10-marker or 15-marker question daily and track progress.<br>'+
    '4. <b>Current Affairs:</b> Link static syllabus with current events.</div>'+
    '</div>';
  return h;
}

function viewMedEngResources(P){
  var ME_LINKS=[
    ['NTA NEET UG Official Portal','https://neet.nta.nic.in/'],
    ['NTA JEE Main Official Portal','https://jeemain.nta.nic.in/'],
    ['JEE Advanced Official Portal','https://jeeadv.ac.in/'],
    ['NCERT Exemplar (Physics, Chem, Bio, Maths)','https://ncert.nic.in/exemplar-problems.php'],
    ['National Digital Library of India','https://ndl.iitkgp.ac.in/']
  ];
  var h='<div class="card"><h3>🔬 Studify Medical & Engineering Hub</h3>'+
    '<div class="mut">Official NTA portals, test notifications, formula revisions, NCERT Exemplar problems, and past entrance exam papers.</div>'+
    '<div style="margin-top:10px">'+ME_LINKS.map(function(x){return '<a class="btn sec sm" style="margin:0 6px 6px 0;display:inline-block" href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' \u2197</a>';}).join('')+'</div>'+
    '</div>';
  h+='<div class="card" style="margin-top:10px"><h3>⚡ High-Yield Drill Strategy</h3>'+
    '<div class="mut">1. <b>Concept Mastery:</b> 100% NCERT line-by-line coverage for Biology & Chemistry.<br>'+
    '2. <b>Numerical Speed:</b> Daily timed problem-solving for Physics and Mathematics.<br>'+
    '3. <b>Mock Analysis:</b> Review negative marks immediately after each test to eliminate silly mistakes.</div>'+
    '</div>';
  return h;
}

function hubCards(key){
  if(ui.hubData===undefined){ui.hubData=null;fetch('hub-data.json?v='+Date.now()).then(function(r){return r.ok?r.json():{};}).then(function(j){ui.hubData=j||{};renderKeep();}).catch(function(){ui.hubData={};renderKeep();});}
  var D=ui.hubData;if(D===null)return '<div class="card"><div class="mut">Loading latest notices and PDFs…</div></div>';
  var L=D[key];if(!L||!L.length)return '';
  var any=L.some(function(x){return x.i&&x.i.length;});if(!any)return '<div class="card"><div class="mut">Latest notices and PDFs will appear here after the daily sync runs.</div></div>';
  var h='<div class="card" style="border-color:var(--ac)"><b>📢 Latest notices and PDFs</b><div class="mut" style="font-size:12px;margin:4px 0 8px">Collected from the official sites every day. Last check: '+esc(D.updated||'')+'</div>';
  L.forEach(function(g,gi){if(!g.i||!g.i.length)return;
    h+='<details'+(gi===0?' open':'')+' style="margin-top:6px"><summary><b>'+esc(g.s)+'</b> <span class="mut">('+g.i.length+')</span></summary><div style="max-height:320px;overflow:auto">'+
      g.i.map(function(x){return '<div class="blk"><div style="flex:1;font-size:13px">'+esc(x.t)+'</div><a class="btn sm sec" href="'+esc(x.u)+'" target="_blank" rel="noopener">'+(x.p?'PDF':'Open')+'</a></div>';}).join('')+'</div></details>';});
  return h+'</div>';
}
function viewIcai(c){
  var P=c.P, C=courseOf(P);
  if(C.id==='school') return viewSchoolResources(P);
  if(C.id==='college') return hubCards('college')+viewCollegeResources(P);
  if(C.id==='cs') return hubCards('cs')+viewCsResources(P);
  if(C.id==='cma') return hubCards('cma')+viewCmaResources(P);
  if(C.id==='gov') return hubCards('gov')+viewGovResources(P);
  if(C.id==='med_eng') return hubCards('med_eng')+viewMedEngResources(P);
  annLoad();
  var h='<div class="card"><h3>Official ICAI announcements</h3><div class="mut">Titles and links are copied from icai.org (Board of Studies and Examination pages). ICAI does not show dates on these lists, so the date below is when Studify first saw the item.</div>';
  if(!ANNL)h+='<div class="mut" style="margin-top:8px">Not loaded yet. The sync runs every 6 hours.</div>';
  else{
    var td=iso(today());
    ANNL.slice(0,ui.annN||12).forEach(function(x){var a=999;if(x.d){try{a=Math.round((parse(td)-parse(x.d))/864e5);}catch(e){}}
      h+='<div class="blk" style="margin-top:8px"><div><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer"><b>'+esc(x.t)+'</b></a><div class="mut">'+(x.pdf?'PDF • ':'Notice page • ')+(x.d?'first seen '+esc(x.d):'earlier notice')+'</div></div>'+(a<=7?'<span class="chip ok">New</span>':'')+'</div>';});
    if(ANNL.length>(ui.annN||12))h+='<button class="btn sec sm" style="margin-top:8px" data-act="icmore">Show more</button>';
    if(ANNU)h+='<div class="mut" style="margin-top:8px">Last checked: '+esc(fmtTs(ANNU))+'</div>';
  }
  h+='</div>';
  return h+mqCard()+gdDocs(P);
}

/* ===== Study notes: AI-written simple notes with flowcharts, made by the GitHub notes pipeline ===== */
function ntSt(){if(!ui.nt)ui.nt={idx:null,cur:null,err:'',ans:{},ld:0};return ui.nt;}
function ntLoad(){var n=ntSt();if(n.idx||n.ld)return;n.ld=1;
  fetch('papers/notes/index.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){n.idx=j||[];n.ld=0;if(ui.tab==='nt')renderKeep();}).catch(function(){n.idx=[];n.ld=0;if(ui.tab==='nt')renderKeep();});}
function ntOpen(id){var n=ntSt();n.err='';n.cur={loading:true,id:id};renderKeep();
  fetch('papers/notes/'+encodeURIComponent(id)+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){n.cur=j;n.ans={};renderKeep();window.scrollTo(0,0);}).catch(function(){n.cur=null;n.err='Could not open these notes. Check your internet and try again.';renderKeep();});}
function ntDone(P,id,t){return !!(P.ntDone&&P.ntDone[id+':'+t]);}
function ntTmMs(t){return (t.acc||0)+(t.paused||!t.t0?0:Math.max(0,Date.now()-t.t0));}
function ntTmText(t){
  var s=Math.floor(ntTmMs(t)/1000),m=Math.floor(s/60),sec=s%60;
  if(m<60)return p2(m)+':'+p2(sec);
  return p2(Math.floor(m/60))+':'+p2(m%60)+':'+p2(sec);
}
function ntFindCh(P,u){
  if(!P||!P.papers||!u)return null;
  var pk=null,keys=Object.keys(P.papers);
  for(var i=0;i<keys.length;i++){
    var k=keys[i];
    if(u.id&&u.id.toLowerCase().indexOf(k.toLowerCase())===0){pk=k;break;}
  }
  if(!pk){
    var up=String(u.paper||'').toLowerCase();
    for(var i=0;i<keys.length;i++){
      var k=keys[i],pn=String(PAPERS[k]&&PAPERS[k].n||'').toLowerCase();
      if(pn&&(up.indexOf(pn)>=0||pn.indexOf(up)>=0)){pk=k;break;}
      var numMatch=/Paper\s*(\d+)/i.exec(up);
      if(numMatch&&k.indexOf(numMatch[1])>=0){pk=k;break;}
    }
  }
  if(!pk&&keys.length)pk=keys[0];
  if(!pk||!P.papers[pk])return null;
  var list=P.papers[pk].ch||[];
  var uch=String(u.chapter||'').toLowerCase().replace(/^ch\s*\d+[\s:–-]*/i,'').trim();
  var uun=String(u.unit||'').toLowerCase().replace(/^unit\s*\d+[\s:–-]*/i,'').trim();
  var best=null,bestScore=0;
  for(var j=0;j<list.length;j++){
    var c=list[j];
    var cname=String(c.name||'').toLowerCase();
    var clbl=String(lblOf(c)||'').toLowerCase();
    if(cname===uch||clbl===uch||cname===uun||clbl===uun){return {k:pk,ch:c};}
    if(uch&&(cname.indexOf(uch)>=0||uch.indexOf(cname)>=0)){
      var sc=Math.min(cname.length,uch.length);
      if(sc>bestScore){bestScore=sc;best={k:pk,ch:c};}
    }
    if(uun&&(cname.indexOf(uun)>=0||uun.indexOf(cname)>=0)){
      var sc=Math.min(cname.length,uun.length);
      if(sc>bestScore){bestScore=sc;best={k:pk,ch:c};}
    }
  }
  if(best)return best;
  return list.length?{k:pk,ch:list[0]}:null;
}
function ntTimerCard(P,u,n){
  var tm=n.tm&&n.tm.uId===u.id?n.tm:null;
  var rev=(P.ntRev&&P.ntRev[u.id])||null;
  var h='<div class="card" style="border:1.5px solid var(--ac);background:var(--card);margin-bottom:12px">';
  h+='<div class="row sp" style="align-items:center"><div><b>⏱ Chapter Revision Timer</b><div class="mut">Time your study to set your next AI speed-run goal</div></div><div id="nt-tm-el" style="font-size:26px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ac)">'+(tm?ntTmText(tm):'00:00')+'</div></div>';
  h+='<div class="row" style="margin-top:10px;gap:8px">'+(!tm?'<button class="btn sm" data-act="nttmstart" data-u="'+esc(u.id)+'">▶ Start Revision Timer</button>':((tm.paused?'<button class="btn sm" data-act="nttmresume">▶ Resume</button>':'<button class="btn sec sm" data-act="nttmpause">⏸ Pause</button>')+'<button class="btn sm" data-act="nttmstop" data-u="'+esc(u.id)+'">⏹ Stop & Set AI Target</button><button class="btn sec sm" data-act="nttmreset">✕ Reset</button>'))+'</div>';
  if(rev){
    var est=rev.pct>0&&rev.pct<100?' • Full chapter: ~'+Math.round(rev.lastMin*(100/rev.pct))+' min':'';
    h+='<div style="margin-top:12px;padding:10px 12px;border-radius:8px;background:var(--ac2,#eef2ff);border-left:4px solid var(--ac)">';
    h+='<div class="row sp"><b style="color:var(--tx)">✨ AI Revision Goal</b><span class="chip ok">Revision #'+rev.revCount+'</span></div>';
    h+='<div class="mut" style="margin-top:4px;font-size:13px">Last revision: <b>'+rev.lastMin+' mins</b> ('+(rev.pct||10)+'% covered on '+esc(rev.date)+est+')</div>';
    h+='<div style="margin-top:6px;font-size:15px;color:var(--tx)">🎯 <b>Next Target: '+rev.targetMin+' mins</b> <span class="chip" style="font-size:11px">10% faster active recall</span></div>';
    h+='</div>';
  }
  h+='</div>';
  return h;
}
function ntFlow(f){
  if(!f||!f.steps||!f.steps.length)return '';
  var h='<div class="ntfl">'+(f.title?'<div class="mut" style="margin-bottom:6px"><b>'+esc(f.title)+'</b></div>':'');
  f.steps.forEach(function(s,i){h+='<div class="ntbx"><span class="ntn">'+(i+1)+'</span>'+esc(s)+'</div>'+(i<f.steps.length-1?'<div class="ntar">↓</div>':'');});
  return h+'</div>';
}
function ntTopic(P,u,t,ti){
  var done=ntDone(P,u.id,t.id),h='<div class="card" style="'+(done?'border-color:var(--ok,#2e9d5b)':'')+'"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h3 style="margin:0">'+(ti+1)+'. '+esc(t.title)+'</h3>'+(t.section?'<span class="chip">'+esc(t.section)+'</span>':'')+'</div>';
  h+='<ul style="margin:8px 0 8px 18px;padding:0">'+t.explain.map(function(x){return '<li style="margin:4px 0">'+esc(x)+'</li>';}).join('')+'</ul>';
  h+=ntFlow(t.flow);
  if(t.example)h+='<div class="blk" style="margin-top:8px"><div><b>Example</b><div>'+esc(t.example)+'</div></div></div>';
  if(t.remember&&t.remember.length)h+='<div class="blk" style="margin-top:8px;background:var(--ac2)"><div><b>Remember</b><ul style="margin:4px 0 0 18px;padding:0">'+t.remember.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></div>';
  if(t.mistakes&&t.mistakes.length)h+='<div class="mut" style="margin-top:8px"><b>Common mistakes</b><ul style="margin:4px 0 0 18px;padding:0">'+t.mistakes.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  (t.quiz||[]).forEach(function(q,qi){var k=u.id+':'+t.id+':'+qi,a=ui.nt.ans[k];
    h+='<div style="margin-top:10px"><b>Check: '+esc(q.q)+'</b>';
    q.o.forEach(function(o,oi){var st=a==null?'':(oi===q.a?'background:#d9f5e4;':(oi===a?'background:#fde0e0;':''));
      h+='<div><button class="btn sec sm" style="margin-top:4px;text-align:left;'+st+'" data-act="ntans" data-k="'+esc(k)+'" data-o="'+oi+'"'+(a!=null?' disabled':'')+'>'+esc(o)+'</button></div>';});
    if(a!=null)h+='<div class="mut" style="margin-top:4px">'+(a===q.a?'Correct. ':'Not quite. ')+esc(q.why||'')+'</div>';
    h+='</div>';});
  h+='<button class="btn '+(done?'sec':'')+' sm" style="margin-top:10px" data-act="ntdone" data-u="'+esc(u.id)+'" data-t="'+esc(t.id)+'">'+(done?'✓ Done (tap to undo)':'Mark topic as done')+'</button></div>';
  return h;
}
function viewNT(c){
  var P=c.P;
  var n=ntSt();ntLoad();
  var css='<style>.ntfl{margin:8px 0}.ntbx{border:2px solid var(--ac);border-radius:10px;padding:8px 10px;font-weight:600;display:flex;gap:8px;align-items:center;background:var(--card)}.ntn{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:var(--ac);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}.ntar{text-align:center;color:var(--ac);font-size:18px;line-height:1.1}</style>';
  if(n.cur&&n.cur.loading)return css+'<div class="card"><h3>Study notes</h3><div class="mut">Opening...</div></div>';
  if(n.cur){
    var u=n.cur,dn=u.topics.filter(function(t){return ntDone(P,u.id,t.id);}).length;
    var tot=u.topics.length||1,pct=Math.round(dn/tot*100);
    var allDone=dn===tot;
    var match=ntFindCh(P,u);
    var chName=match&&match.ch?lblOf(match.ch):u.chapter;
    var stBadge=allDone?'<span class="chip ok">✓ Chapter Finished</span>':(dn>0?'<span class="chip warn">'+pct+'% in progress</span>':'<span class="chip">Not started</span>');
    return css+'<button class="btn sec sm" data-act="ntback" style="margin-bottom:8px">← All notes</button>'+
      '<div class="card"><div class="row sp"><h3>'+esc(u.unit)+'</h3>'+stBadge+'</div>'+
      '<div class="mut">'+esc(u.course)+' • '+esc(u.paper)+' • '+esc(chName)+'</div>'+
      '<div class="mut" style="margin-top:6px">'+dn+' of '+u.topics.length+' topics done ('+pct+'% of chapter). '+(allDone?'✓ Full chapter completed and revisions scheduled automatically.':esc(u.note||''))+'</div></div>'+
      ntTimerCard(P,u,n)+
      u.topics.map(function(t,i){return ntTopic(P,u,t,i);}).join('');
  }
  var h=css+'<div class="card"><h3>Study notes</h3><div class="mut">Learn a chapter from zero, in simple words. Each topic has a short explanation, a flowchart, an example and a quick check. Written by AI from official study material, so confirm exact wording in the original.</div></div>';
  if(n.err)h+='<div class="card"><div class="mut">'+esc(n.err)+'</div></div>';
  if(!n.idx)return h+'<div class="card"><div class="mut">Loading...</div></div>';
  if(!n.idx.length)return h+'<div class="card"><div class="mut">Notes are being prepared. New chapters appear here every day.</div></div>';
  var RK={foundation:0,inter:1,final:2},LV=[['foundation','Foundation'],['inter','Intermediate'],['final','Final']];
  var nonCA=ntCid(P)!=='ca';
  var my=RK[P.level]!=null?RK[P.level]:0;
  var lv=n.lv;if(lv==null||RK[lv]==null||RK[lv]>my)lv=(RK[P.level]!=null?P.level:'foundation');n.lv=lv;
  if(nonCA&&!n.idx.some(function(x){return ntMine(P,x);}))return h+'<div class="card"><div class="mut">Notes for '+esc(courseOf(P).name)+' are being prepared. New chapters appear here every few hours.</div></div>';
  var q=n.q||'';
  h+='<div class="card"><input type="text" id="nt-q" placeholder="Search chapter or unit..." value="'+esc(q)+'" autocomplete="off"></div>';
  h+='<div id="nt-res" style="display:'+(q?'block':'none')+'">'+(q?ntSearchHtml(q,P):'')+'</div><div id="nt-nav" style="display:'+(q?'none':'block')+'">';
  if(!nonCA)h+='<div class="card"><div class="mut" style="margin-bottom:6px">Level</div><div style="display:flex;gap:6px;flex-wrap:wrap">'+LV.map(function(l){
    if(RK[l[0]]>my)return '<button class="btn sec sm" data-act="ntlock" data-lv="'+l[0]+'" style="opacity:.6">🔒 '+l[1]+'</button>';
    var ct=n.idx.filter(function(x){return ntLv(x)===l[0];}).length;
    return '<button class="btn '+(lv===l[0]?'':'sec')+' sm" data-act="ntlv" data-lv="'+l[0]+'">'+l[1]+(ct?' ('+ct+')':'')+'</button>';}).join('')+'</div></div>';
  var shown=n.idx.filter(function(x){return nonCA?ntMine(P,x):(ntMine(P,x)&&ntLv(x)===lv);});
  if(!shown.length)return h+'<div class="card"><div class="mut">No notes for this level yet. New chapters are added every day.</div></div></div>';
  var papers=[],pm={};shown.forEach(function(x){if(!pm[x.paper]){pm[x.paper]={name:x.paper,it:[]};papers.push(pm[x.paper]);}pm[x.paper].it.push(x);});
  papers.sort(function(a,b){
    var m1=/Paper\s*(\d+)([A-Za-z]?)/i.exec(a.name),m2=/Paper\s*(\d+)([A-Za-z]?)/i.exec(b.name);
    if(m1&&m2){var d=Number(m1[1])-Number(m2[1]);if(d)return d;return (m1[2]||'').localeCompare(m2[2]||'');}
    return a.name.localeCompare(b.name);
  });
  if(n.pp&&!pm[n.pp]){n.pp=null;n.cc=null;}
  if(!n.pp){
    h+='<h3 style="margin:4px 2px 8px">Subjects</h3>'+papers.map(function(pp){return '<button class="btn sec" style="width:100%;text-align:left;margin-bottom:8px;padding:14px" data-act="ntpp" data-v="'+encodeURIComponent(pp.name)+'"><b>'+esc(pp.name)+'</b> <span class="mut">('+pp.it.length+' ready)</span></button>';}).join('');
    return h+'</div>';
  }
  var chs=ntChaps(pm[n.pp].it),ch=null;chs.forEach(function(c2){if(c2.t===n.cc)ch=c2;});
  if(n.cc&&!ch)n.cc=null;
  if(!ch){
    h+='<button class="btn sec sm" data-act="ntup" data-to="pp" style="margin-bottom:8px">← All subjects</button><div class="card"><h3>'+esc(n.pp)+'</h3><div class="mut">Choose a chapter</div></div>';
    h+=chs.map(function(c2){var tp=c2.it.reduce(function(a2,x){return a2+x.topics;},0);
      return c2.direct?'<button class="btn sec" style="width:100%;text-align:left;margin-bottom:8px" data-act="ntopen" data-id="'+esc(c2.it[0].id)+'">'+esc(c2.t)+' <span class="mut">('+tp+' topics)</span></button>'
       :'<button class="btn sec" style="width:100%;text-align:left;margin-bottom:8px" data-act="ntcc" data-v="'+encodeURIComponent(c2.t)+'">'+esc(c2.t)+' <span class="mut">('+c2.it.length+' units)</span></button>';}).join('');
    return h+'</div>';
  }
  h+='<button class="btn sec sm" data-act="ntup" data-to="cc" style="margin-bottom:8px">← '+esc(n.pp)+'</button><div class="card"><h3>'+esc(ch.t)+'</h3><div class="mut">Choose a unit</div></div>';
  h+=ch.it.map(function(x){return '<button class="btn sec" style="width:100%;text-align:left;margin-bottom:8px" data-act="ntopen" data-id="'+esc(x.id)+'">'+esc(x.unit)+' <span class="mut">('+x.topics+' topics)</span></button>';}).join('');
  return h+'</div>';
}
function ntCid(P){try{return courseOf(P).id||'ca';}catch(e){return 'ca';}}
function ntMine(P,x){var c=ntCid(P),xc=x.courseId||'ca';if(c==='ca')return xc==='ca';return xc===c&&(!x.level||!P.level||x.level===P.level||!ntHasLv(P,c));}
function ntHasLv(P,c){var n=ntSt();return (n.idx||[]).some(function(x){return x.courseId===c&&x.level===P.level;});}
function ntLv(x){var c=String(x.course||'').toLowerCase();return c.indexOf('found')===0?'foundation':(c.indexOf('inter')===0?'inter':(c.indexOf('final')===0?'final':'other'));}
function ntChaps(items){var out=[],m={};items.forEach(function(x){var direct=x.courseId&&x.courseId!=='ca'?(x.chapter===x.unit||!x.chapter):!/^Ch\s*\d/i.test(x.chapter),t=direct?x.unit:x.chapter;
  if(!m[t]){m[t]={t:t,direct:direct,it:[]};out.push(m[t]);}m[t].it.push(x);});return out;}
function ntSearchHtml(q,P){var n=ntSt(),RK={foundation:0,inter:1,final:2},my=RK[P.level]!=null?RK[P.level]:0;
  var words=String(q).toLowerCase().split(/\s+/).filter(Boolean);
  var r=(n.idx||[]).filter(function(x){if(!ntMine(P,x))return false;if(ntCid(P)==='ca'&&(RK[ntLv(x)]==null||RK[ntLv(x)]>my))return false;var hay=(x.course+' '+x.paper+' '+x.chapter+' '+x.unit).toLowerCase();return words.every(function(w){return hay.indexOf(w)>=0;});}).slice(0,40);
  if(!r.length)return '<div class="card"><div class="mut">No chapter or unit found. Notes for more chapters are added every day.</div></div>';
  return r.map(function(x){return '<button class="btn sec" style="width:100%;text-align:left;margin-bottom:8px" data-act="ntopen" data-id="'+esc(x.id)+'">'+esc(x.unit)+'<div class="mut">'+esc(x.course)+' • '+esc(x.paper)+(/^Ch\s*\d/i.test(x.chapter)?' • '+esc(x.chapter):'')+'</div></button>';}).join('');}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.id==='ms-q'&&ui.msearch){ui.msearch.q=t.value;var rr=document.getElementById('ms-res');if(rr)rr.innerHTML=msList(t.value,cur());return;}
if(!t||t.id!=='nt-q')return;var n=ntSt();n.q=t.value;
  var res=document.getElementById('nt-res'),nav=document.getElementById('nt-nav');if(!res||!nav)return;var c=cur();
  res.innerHTML=n.q?ntSearchHtml(n.q,c.P||c):'';res.style.display=n.q?'block':'none';nav.style.display=n.q?'none':'block';});
function ntAct(a,d,P){
  var n=ntSt();
  if(a==='ntopen'){ntOpen(d.id);return;}
  if(a==='ntlv'){n.lv=d.lv;n.pp=null;n.cc=null;n.q='';renderKeep();return;}
  if(a==='ntlock'){toast((d.lv==='final'?'Final':'Intermediate')+' notes open after you move to that level.');return;}
  if(a==='ntpp'){n.pp=decodeURIComponent(d.v);n.cc=null;renderKeep();window.scrollTo(0,0);return;}
  if(a==='ntcc'){n.cc=decodeURIComponent(d.v);renderKeep();window.scrollTo(0,0);return;}
  if(a==='ntup'){if(d.to==='cc')n.cc=null;else{n.pp=null;n.cc=null;}renderKeep();window.scrollTo(0,0);return;}
  if(a==='ntback'){n.cur=null;renderKeep();window.scrollTo(0,0);return;}
  if(a==='ntans'){n.ans[d.k]=Number(d.o);renderKeep();return;}
  if(a==='nttmstart'){
    n.tm={uId:d.u,t0:Date.now(),acc:0,paused:false};
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
    renderKeep();return;
  }
  if(a==='nttmpause'){
    if(n.tm&&!n.tm.paused){n.tm.acc=(n.tm.acc||0)+Math.max(0,Date.now()-n.tm.t0);n.tm.t0=0;n.tm.paused=true;}
    renderKeep();return;
  }
  if(a==='nttmresume'){
    if(n.tm&&n.tm.paused){n.tm.t0=Date.now();n.tm.paused=false;}
    renderKeep();return;
  }
  if(a==='nttmreset'){
    if(confirm('Discard this revision timer?')){n.tm=null;renderKeep();}
    return;
  }
  if(a==='nttmstop'){
    var tm=n.tm;if(!tm)return;
    var ms=ntTmMs(tm),mins=Math.max(1,Math.round(ms/60000));
    var u=n.cur;if(!u){n.tm=null;renderKeep();return;}
    var tot=u.topics?u.topics.length:1;
    var dn=u.topics?u.topics.filter(function(t){return ntDone(P,u.id,t.id);}).length:0;
    var pct=Math.round(dn/tot*100);
    if(dn===0)pct=10;

    var match=ntFindCh(P,u);
    var pk=match?match.k:(allKeys(P)[0]||'IN1');
    var ch=match?match.ch:null;
    var chName=ch?ch.name:(u.chapter||u.unit);

    var sess={id:uid(),date:iso(today()),paper:pk,min:mins,chapter:chName,timer:true,t0:Date.now()-mins*60000,t1:Date.now()};
    P.sessions.push(sess);

    var targetMin=Math.max(1,Math.round(mins*0.90));
    if(!P.ntRev)P.ntRev={};
    var prev=P.ntRev[u.id]||null;
    P.ntRev[u.id]={lastMin:mins,pct:pct,topicsDone:dn,topicsTotal:tot,targetMin:targetMin,prevTarget:prev?prev.targetMin:null,date:iso(today()),revCount:(prev?prev.revCount:0)+1};

    if(dn===tot&&tot>0&&ch){
      setDone(P,pk,ch);
    }else if(dn>0&&ch){
      if(ch.status==='todo')ch.status='learning';
      ch.ntTopicsDone=dn;ch.ntTopicsTotal=tot;
    }

    var estFull=pct>0&&pct<100?Math.round(mins*(100/pct)):mins;
    var beat=(prev&&prev.targetMin&&mins<=prev.targetMin);
    var bodyMsg=(beat?'🔥 Shabaash! Target beaten! Pichla target '+prev.targetMin+' min tha aur aapne '+mins+' min me hi revise kar liya!\n\n':'')+
      '⏱ Aapne '+mins+' minute padha ('+pct+'% syllabus cover hua).\n\n'+
      '🎯 AI Agla Revision Target: '+targetMin+' minute!\n'+
      'Agli baar itna portion '+targetMin+' min me revise karne ka target rakho (active recall se 10% tezi).\n'+
      (pct>0&&pct<100?'• Is speed se poora chapter revise karne ka estimated time: ~'+estFull+' min\n':'')+
      '\n✓ Session logged ('+mins+' min) • Streak & Study hours me add ho gaya.';

    ui.modal={type:'msg',title:'✨ AI Revision Goal Set ('+(ch?lblOf(ch):(u.chapter||u.unit))+')',body:bodyMsg};
    n.tm=null;commit();return;
  }
  if(a==='ntdone'){
    if(!P.ntDone)P.ntDone={};
    var k=d.u+':'+d.t;
    if(P.ntDone[k])delete P.ntDone[k];else P.ntDone[k]=1;
    P.dirty=true;
    var u=n.cur;
    if(u&&u.topics&&u.topics.length){
      var dn=u.topics.filter(function(t){return ntDone(P,u.id,t.id);}).length;
      var tot=u.topics.length;
      var match=ntFindCh(P,u);
      if(match&&match.ch){
        var ch=match.ch;
        ch.ntTopicsDone=dn;ch.ntTopicsTotal=tot;
        if(dn===tot){
          setDone(P,match.k,ch);
          toast('🎉 Chapter done! All '+tot+' topics finished • Revisions scheduled');
        }else if(dn>0){
          if(ch.status==='todo')ch.status='learning';
          toast('Topic marked done ('+dn+'/'+tot+' • '+Math.round(dn/tot*100)+'% of chapter)');
        }else{
          if(ch.status==='done')ch.status='learning';
        }
      }
    }
    commit();return;
  }
}
function viewGuide(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(P).name)+'</h3><div class="mut">Exam trends and passing guidelines are customized for CA. Use <b>Subjects & Syllabus</b> to track chapter confidence and weightage.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  return gdHead('Exam guide','Exam pattern, your path, syllabus changes, study material and budget in one place.')+gdPattern(P)+gdPath(P)+gdSyl(P)+gdMat(P)+gdMeth()+gdBud(P);
}
function gdAct(a,d,P){
  if(a==='gdview'){pvOpen(d.u,d.t);return;}
  if(a==='gddocmore'){ui.docN=(ui.docN||40)+40;renderKeep();return;}
  if(a==='gddocsync'){gdDocRun({});return;}
  if(a==='gddocadd'){gdDocRun({add:{title:readv('gd-dt'),url:readv('gd-du')}});return;}
  if(!P.bgt)P.bgt={items:[]};
  if(a==='gdbdadd'){var l=readv('gd-bl'),v=Number(readv('gd-ba'));if(!isFinite(v)||v<=0){toast('Enter an amount');return;}P.bgt.items.push({t:l,a:Math.round(v),p:false});P.dirty=true;commit();return;}
  if(a==='gdbddel'){P.bgt.items.splice(Number(d.i),1);P.dirty=true;commit();return;}
}
function gdChg(k,d,el){
  var P=cur();
  if(k==='gddl'){ui.docL=el.value;ui.docP='all';ui.docN=0;renderKeep();return;}
  if(k==='gddp'){ui.docP=el.value;ui.docN=0;renderKeep();return;}
  if(k==='gddc'){ui.docC=el.value;ui.docP='all';ui.docN=0;renderKeep();return;}
  if(k==='gddq'){ui.docQ=el.value;renderKeep();return;}
  if(k==='gdlv'){ui.gdLv=el.value;renderKeep();return;}
  if(k==='gdsm'){if(!P.sm)P.sm={};if(!P.sm[d.k])P.sm[d.k]={};P.sm[d.k][Number(d.i)]=!!el.checked;P.dirty=true;commit();return;}
  if(k==='gdbp'){if(!P.bgt)P.bgt={items:[]};var it=P.bgt.items[Number(d.i)];if(it){it.p=!!el.checked;P.dirty=true;commit();}return;}
}
function viewQR(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(P).name)+'</h3><div class="mut">Rapid recall drills are currently configured for Studify CA.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  var ks=hwKeys(P),k=ui.qrK&&ks.indexOf(ui.qrK)>=0?ui.qrK:ks[0],R=qrS(P);
  hwLoadAll(P);qrLoad();
  var dl='';try{var dd=Math.round((parse(P.examDate)-today())/864e5);if(dd>=0)dl=' • '+dd+' days to your exam';}catch(e){}
  var h='<div class="card"><h3>Quick revision</h3><div class="mut">Revise what gives the most marks, and track how many times you revised each chapter'+dl+'.</div></div>';
  h+=qrSearchCard(P,ks);
  var rk=qrRank(P);
  if(!rk.length)h+='<div class="card mut">Loading important topics... (needs the qbank files)</div>';
  else{
    h+='<div class="card"><b>Revise these first</b><div class="mut">Ranked by marks share, repeated questions, and how long since you last revised.</div>';
    rk.slice(0,8).forEach(function(r){
      h+='<div class="row sp" style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px;gap:8px"><div><b>'+esc(lblOf(r.x))+'</b><div class="mut">'+esc(plab(r.k))+' • '+(r.sh?r.sh+'% marks':'')+(r.n?' • '+r.n+' repeated':'')+' • '+(r.e.n?'last revised '+(r.dd===0?'today':r.dd+' days ago'):'not revised yet')+'</div></div>'+qrRowBtn(r.k,r.i,r.e)+'</div>';
    });
    h+='</div>';
  }
  h+='<div class="card"><div class="row" style="gap:8px"><select data-chg="qrk">'+ks.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('')+'</select></div>';
  var chs=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}),rv=R[k]||{},seen=0;
  chs.forEach(function(x){if(rv[x.name]&&rv[x.name].n)seen++;});
  h+='<div class="mut" style="margin-top:8px">Revised at least once: '+seen+' of '+chs.length+' chapters</div>';
  chs.forEach(function(x,i){var e=rv[x.name]||{n:0,at:0},dd=qrDays(e.at);
    h+='<div class="row sp" style="border-top:1px solid var(--bd);margin-top:8px;padding-top:8px;gap:8px"><div>'+esc(lblOf(x))+'<div class="mut">'+(e.n?e.n+'x • last '+(dd===0?'today':dd+' days ago'):'not revised yet')+'</div></div>'+qrRowBtn(k,i,e)+'</div>';});
  h+='</div>';
  var ch=cloud.rc&&cloud.rc[k];
  if(ch)h+=qrChart(ch,P,k);
  else if(!cloud.user)h+='<div class="card mut">Sign in to see the quick revision chart for this subject.</div>';
  else h+='<div class="card mut">The chart for this subject is not ready yet.'+(cloud.rcErr?' ('+esc(cloud.rcErr)+')':'')+'</div>';
  h+=xdCard(P);
  if(cloud.user&&cloud.isAdmin){
    var all=Object.keys(SYL),miss=all.filter(function(x){return !(cloud.rc&&cloud.rc[x]);});
    h+='<div class="card"><b>Admin: AI charts</b><div class="mut">Made once and shown to every student of that level. '+(all.length-miss.length)+' of '+all.length+' ready.</div>'+(ui.qrMsg?'<div class="chip" style="margin:8px 0;white-space:normal">'+esc(ui.qrMsg)+'</div>':'')+
      '<div class="row" style="margin-top:8px;gap:8px"><button class="btn sm"'+(QRB.on?' disabled':'')+' data-act="qrgen" data-k="'+k+'">'+(ch?'Regenerate this subject':'Generate this subject')+'</button><button class="btn sec sm"'+(QRB.on?' disabled':'')+' data-act="qrgenall">Generate all missing ('+miss.length+')</button></div></div>';
  }
  return h;
}
async function qrCall(body){
  var r=await cloud.client.functions.invoke('ai-tutor',{body:body});
  if(r.error){var m='Function error';try{var tx=await r.error.context.text();var j=null;try{j=JSON.parse(tx)}catch(e){}m=(j&&j.error)||tx||r.error.message;}catch(e){m=r.error.message||m;}throw new Error(String(m).slice(0,200));}
  if(r.data&&r.data.error)throw new Error(r.data.error);
  return true;
}
function qrUnits(k){
  var out=[];
  SYL[k].forEach(function(n){n=typeof n==='string'?n:(n.name||n.unit||'');if(!n)return;if(SUB[n])SUB[n].forEach(function(u){out.push({top:n,name:n+' › '+u});});else out.push({top:n,name:n});});
  return out;
}
async function qrGen(k,onPart){
  var B=HWQ[k]&&!HWQ[k].bad?HWQ[k]:null,rc=B?repCnt(B):{},gw=(GPW[k]&&GPW[k].m)||{},tot=0;
  Object.keys(gw).forEach(function(n){tot+=Number(gw[n])||0;});
  var us=qrUnits(k),size=3,parts=Math.ceil(us.length/size);
  for(var pi=0;pi<parts;pi++){
    var seg=us.slice(pi*size,pi*size+size);
    if(onPart)onPart(pi+1,parts);
    var lines=seg.map(function(u){return u.name;}),hints=seg.map(function(u){var sh=tot&&gw[u.top]?Math.round(gw[u.top]/tot*100):0;return (sh||rc[u.top])?u.name+': '+(sh?'about '+sh+'% of past marks':'')+(sh&&rc[u.top]?', ':'')+(rc[u.top]?rc[u.top]+' repeated questions':''):'';}).filter(Boolean);
    var q='Subject: '+pfull(k)+' (ICAI CA '+({FD:'Foundation',IN:'Intermediate',FN:'Final'}[k.slice(0,2)])+'), new scheme\nThis is part '+(pi+1)+' of '+parts+' of the subject. Write notes ONLY for these items (keep exact names and order). Each item is a separate topic:\n'+lines.join('\n')+(hints.length?'\n\nHints for choosing priority only (never copy into names):\n'+hints.join('\n'):'');
    await qrCall({mode:'revchart',key:k,append:pi>0,question:q.slice(0,5800),lang:'en'});
  }
  return true;
}
function qrAct(a,d,P){
  if(a==='qropen'){ui.qrK=d.k;var ti=Number(d.i);renderKeep();setTimeout(function(){var e=document.getElementById('qt-'+ti);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});},80);return;}
  if(a==='qrimg'){qrSavePdf();return;}
  if(a==='qrspeak'){var ch0=cloud.rc&&cloud.rc[ui.qrK||hwKeys(P)[0]],t0=ch0&&ch0.content&&ch0.content.topics&&ch0.content.topics[Number(d.i)];if(t0)accSpeak([t0.chapter,t0.explain].concat((t0.terms||[]).map(function(x){return x.t+'. '+x.d;})).concat(t0.points||[]).concat([t0.example?'Example. '+t0.example:'',t0.trap?'Common mistake. '+t0.trap:'']).filter(Boolean).join('. '));return;}
  if(a==='accstop'){try{speechSynthesis.cancel();}catch(e){}return;}
  if(a==='xdadd'||a==='xddel'){xdAct(a,d,P);return;}
  if(a==='qrdone'){var k=d.k,ch=(P.papers[k].ch||[]).filter(function(x){return !x.removed;})[Number(d.i)];if(!ch)return;var R=qrS(P);if(!R[k])R[k]={};var e=R[k][ch.name]||(R[k][ch.name]={n:0,at:0});e.n++;e.at=Date.now();P.dirty=true;commit();toast('Revision saved');return;}
  if(!cloud.isAdmin||!cloud.client)return;
  if(a==='qrgen'||a==='qrgenall'){
    if(QRB.on)return;QRB.on=true;
    var todo=a==='qrgen'?[d.k]:Object.keys(SYL).filter(function(x){return !(cloud.rc&&cloud.rc[x]);});
    (async function(){
      var okn=0;
      for(var i=0;i<todo.length;i++){
        ui.qrMsg='Generating '+todo[i]+' ('+(i+1)+'/'+todo.length+')...';renderKeep();
        try{await hwLoad(todo[i]);await qrGen(todo[i],function(a1,b1){ui.qrMsg='Generating '+todo[i]+' ('+(i+1)+'/'+todo.length+'), part '+a1+' of '+b1+'...';renderKeep();});okn++;}catch(e){ui.qrMsg='Stopped at '+todo[i]+': '+e.message;QRB.on=false;cloud.rcTried=false;qrLoad();return;}
      }
      QRB.on=false;ui.qrMsg='Done: '+okn+' chart(s) made.';cloud.rcTried=false;qrLoad();
    })();
    renderKeep();return;
  }
}
function viewQRwrap(c){return viewQR(c);}
function viewStar(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(P).name)+'</h3><div class="mut">High-weightage questions are tailored for Studify CA.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  var ks=hwKeys(P),k=ui.repK&&ks.indexOf(ui.repK)>=0?ui.repK:ks[0];
  var h='<div class="card"><h3>Starred chapters</h3><div class="mut">Starred chapters give the most marks in past papers. Below them are chapters without a star whose questions came again in different papers, so they are important too.</div>';
  h+='<div class="row" style="margin-top:8px;gap:8px"><select data-chg="hwrepk">'+ks.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('')+'</select></div></div>';
  var B=HWQ[k];if(!B){hwLoad(k).then(function(){try{renderKeep();}catch(e){}});return h+'<div class="card mut">Loading...</div>';}
  var chs=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}),pa=pwAll(P,k),hy=hyIds(P,k),tot=0,rc0=repCnt(B),rc={};
  chs.forEach(function(x){var v=rcOf(rc0,x.name);if(v)rc[x.name]=v;});
  chs.forEach(function(x){tot+=Number(pa[x.id])||0;});
  var st=chs.filter(function(x){return hy[x.id];}).sort(function(a,b){return (pa[b.id]||0)-(pa[a.id]||0);}),fb=false;
  if(!st.length){var rk=chs.filter(function(x){return rc[x.name];}).sort(function(a,b){return rc[b.name]-rc[a.name];});if(rk.length){st=rk.slice(0,Math.max(1,Math.ceil(rk.length*0.3)));fb=true;var sid={};st.forEach(function(x){sid[x.id]=1;});hy=sid;}}
  var ot=chs.filter(function(x){return !hy[x.id]&&rc[x.name];}).sort(function(a,b){return (rc[b.name]||0)-(rc[a.name]||0)||(pa[b.id]||0)-(pa[a.id]||0);});
  function row(x,star){var sh=tot?Math.round((Number(pa[x.id])||0)/tot*100):0,n=rc[x.name]||0;return '<tr><td>'+(star?'★ ':'')+esc(lblOf(x))+'</td><td>'+(sh?sh+'%':'-')+'</td><td>'+(n?n+' repeated':'-')+'</td><td>'+(x.status==='done'?'<span class="chip ok">Done</span>':(x.status==='learning'?'<span class="chip">Learning</span>':'<span class="chip warn">To do</span>'))+'</td></tr>';}
  var th='<table><tr><th>Chapter</th><th>Share</th><th>Repeated Qs</th><th>Status</th></tr>';
  h+='<div class="card"><b>★ Starred chapters (most marks)</b>'+(st.length?'<div class="scroll" style="margin-top:8px">'+th+st.map(function(x){return row(x,true);}).join('')+'</table></div>'+(fb?'<div class="mut" style="margin-top:6px">Marks data is not available for this subject yet, so these are ranked by how often their questions repeated in past papers.</div>':''):'<div class="mut" style="margin-top:6px">No checked papers for this subject yet.</div>')+'</div>';
  h+='<div class="card"><b>Not starred, but questions repeated</b>'+(ot.length?'<div class="scroll" style="margin-top:8px">'+th+ot.map(function(x){return row(x,false);}).join('')+'</table></div>':'<div class="mut" style="margin-top:6px">None found for this subject.</div>')+'</div>';
  return h;
}
/* ===== v1.2: repeated-question practice, practice tests, insights, export ===== */
var RPREF={},RPBUSY={},RPSHOW={};
function shN(p){var m=/^shots\/([A-Z0-9]+)\/(\d+-[aq]\.jpg)$/.exec(String(p||''));return m?'sh-'+m[1]+'-'+m[2]:String(p||'');}
function shImg(p,alt,pf,pg){var n=shN(p);return '<img src="'+esc(n)+'" data-n="'+esc(n)+'" data-pf="'+esc(pf?sUrl(pf):'')+'" data-pg="'+(pg||1)+'" onerror="shFb(this)" loading="lazy" alt="'+alt+'" style="width:100%;border-radius:8px;margin-top:8px;border:1px solid var(--bd);background:#fff;min-height:40px">';}
var PDFJS=null;
function shLoadPdfJs(){
  if(PDFJS)return PDFJS;
  PDFJS=new Promise(function(res,rej){
    if(window.pdfjsLib){res(window.pdfjsLib);return;}
    var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    sc.onload=function(){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';res(window.pdfjsLib);}catch(e){rej(e);}};
    sc.onerror=function(){PDFJS=null;rej(new Error('pdf.js'));};document.head.appendChild(sc);
  });
  return PDFJS;
}
window.shFb=function(img){return shFb(img);};
function shFb(img){
  var st=Number(img.dataset.f||0);
  if(st===0){img.dataset.f=1;img.src=SBASE+img.dataset.n;return;}
  if(st===1&&img.dataset.pf){
    img.dataset.f=2;
    shLoadPdfJs().then(function(L){return L.getDocument({url:img.dataset.pf,disableWorker:false}).promise;}).then(function(doc){return doc.getPage(Number(img.dataset.pg)||1);}).then(function(pg){
      var vp=pg.getViewport({scale:1.4}),cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;
      return pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise.then(function(){img.src=cv.toDataURL('image/jpeg',0.72);});
    }).catch(function(){img.alt=(img.alt||'')+' (not available)';});
  }
}
function rpS(P){if(!P.rp)P.rp={};return P.rp;}
function rpE(P,id){var R=rpS(P);if(!R[id])R[id]={n:0,done:false,log:[]};if(!R[id].log)R[id].log=[];return R[id];}
function fdt(ms){try{return new Date(ms).toLocaleString([],{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});}catch(e){return '';}}
function repRound(P,k){return ((P.rpr||{})[k])||1;}
async function rpRefText(r){
  if(RPREF[r.id]!==undefined)return RPREF[r.id];
  var t=await hwRef(r.id.split('-')[0],{s:r.ms||'',q:r.q});RPREF[r.id]=t||'';return RPREF[r.id];
}
function rpOptText(r,i){return r.o&&r.o[i]!==undefined?hwOptClean(r.o[i]):'';}
function rpCard(P,k,r,isS){
  var e=(P.rp&&P.rp[r.id])||{n:0,done:false,log:[]},id=r.id,la=e.last,show=!!RPSHOW[id];
  var h='<div class="card"'+(e.done?' style="opacity:.8"':'')+'><div class="row sp"><span class="chip warn">Repeated in '+r.n+' papers</span><span class="mut">'+(isS?'★ ':'')+esc(r.c.split(' › ').pop().split(' – ').pop())+'</span></div>';
  if(e.n)h+='<div style="margin-top:6px"><span class="chip ok">Solved '+e.n+' time'+(e.n>1?'s':'')+'</span> <span class="mut">last '+esc(fdt(e.log.length?e.log[e.log.length-1].t:e.at))+'</span></div>';
  h+=hwQHtml(r);
  if(r.qi)h+=shImg(r.qi,'Question from the paper',r.qf,r.qp)+(r.qf?'<div class="mut" style="margin-top:4px">Page '+r.qp+' of '+esc(r.ms||'')+' • <a href="'+esc(sUrl(r.qf))+'#page='+r.qp+'" target="_blank" rel="noopener">Open PDF</a></div>':'');
  else h+='<div class="mut" style="margin-top:4px">'+r.s.slice(0,4).map(esc).join(' • ')+'</div>';
  if(r.o){
    h+='<div style="margin-top:8px">'+r.o.map(function(o,i){var cl='btn sec',L=['a','b','c','d'][i];if(la&&la.o!==undefined){if(L===r.a)cl='btn ok';else if(i===la.o)cl='btn bad';}return '<div style="margin-top:6px"><button class="'+cl+'" style="width:100%;text-align:left;white-space:normal" data-act="rpopt" data-id="'+id+'" data-o="'+i+'">('+L+') '+esc(hwOptClean(o))+'</button></div>';}).join('')+'</div>';
    if(la&&la.o!==undefined)h+='<div style="margin-top:6px" class="'+(la.ok?'':'')+'">'+(la.ok?'✅ Correct':'❌ Wrong. Correct answer: ('+r.a+') '+esc(rpOptText(r,['a','b','c','d'].indexOf(r.a))))+'</div>';
  }else{
    var busy=RPBUSY[id];
    h+='<div style="margin-top:8px"><textarea id="rp-t-'+id+'" rows="4" placeholder="Type your answer here (or add a photo of your written answer below)" style="width:100%">'+esc(e.draft||'')+'</textarea><div class="row" style="margin-top:6px;gap:8px;align-items:center"><input type="file" accept="image/*" data-chg="rpimg" data-id="'+id+'">'+(e.img?'<span class="chip ok">'+e.img+' photo</span>':'')+'<button class="btn sm" data-act="rpcheck" data-id="'+id+'"'+(busy?' disabled':'')+'>'+(busy?'Checking...':'Check my answer')+'</button></div></div>';
    if(la&&la.sc!==undefined)h+='<div style="margin-top:8px"><span class="chip '+(la.sc/(la.mx||1)>=0.6?'ok':'warn')+'">Score '+la.sc+' / '+la.mx+'</span>'+(la.fb?'<div class="mut" style="margin-top:4px;white-space:pre-wrap">'+esc(la.fb)+'</div>':'')+'</div>';
  }
  if(!r.o){
    h+='<div style="margin-top:8px"><button class="btn sec sm" data-act="rpans" data-id="'+id+'">'+(show?'Hide answer':'Show answer')+'</button></div>';
    if(show||(la&&la.sc!==undefined&&la.sc/(la.mx||1)<0.6)){
      var t=RPREF[id];
      h+='<div class="card" style="margin-top:8px;background:var(--bg)"><b>Answer</b>';
      if(r.ai)h+=shImg(r.ai,'Answer from the paper',r.af,r.ap)+'<div class="mut" style="margin-top:4px">Page '+r.ap+' • <a href="'+esc(sUrl(r.af))+'#page='+r.ap+'" target="_blank" rel="noopener">Open PDF</a></div>';
      h+=t===undefined?'<div class="mut" style="margin-top:6px">Loading answer text...</div>':(t?'<div style="white-space:pre-wrap;line-height:1.5;margin-top:8px;font-size:13px">'+esc(t.slice(0,1800))+'</div>':(r.ai?'':'<div class="mut" style="margin-top:6px">Answer text not found for this one. Open the answers PDF.</div>'));
      h+='</div>';
      if(t===undefined)rpRefText(r).then(function(){try{renderKeep();}catch(e){}});
    }
  }
  h+='<label style="display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--tx)"><input type="checkbox" data-chg="rpdone" data-id="'+id+'"'+(e.done?' checked':'')+'> I have solved this</label></div>';
  return h;
}
function viewRep(c){
  var P=c.P;
  if(courseOf(P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(P).name)+'</h3><div class="mut">Repeated past paper questions are active for Studify CA.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  var ks=hwKeys(P),k=ui.repK&&ks.indexOf(ui.repK)>=0?ui.repK:ks[0];
  var h='<div class="card"><h3>Repeated questions</h3><div class="mut">Questions that came again in different papers (MTP, RTP, PYQ). Solve them, tick them, check your answer. When everything is ticked you can practice again, and the count of how many times you solved each one is kept.</div>';
  h+='<div class="row" style="margin-top:8px;gap:8px"><select data-chg="hwrepk">'+ks.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('')+'</select></div></div>';
  var B=HWQ[k];if(!B){hwLoad(k).then(function(){try{renderKeep();}catch(e){}});return h+'<div class="card mut">Loading...</div>';}
  if(!B.rep||!B.rep.length)return h+'<div class="card mut">No repeated questions found yet for this subject.</div>';
  var chs=(P.papers[k]?P.papers[k].ch:[]).filter(function(x){return !x.removed;}),hy=hyIds(P,k),isS={};
  chs.forEach(function(x){if(hy[x.id]){isS[x.name]=1;var gi=x.name.indexOf(' \u203a ');if(gi>0)isS[x.name.slice(0,gi)]=1;}});
  var R=rpS(P),reps=B.rep.slice().sort(function(a,b){var da=(R[a.id]&&R[a.id].done)?1:0,db=(R[b.id]&&R[b.id].done)?1:0;return da-db||(isS[b.c]?1:0)-(isS[a.c]?1:0)||b.n-a.n;});
  var dn=reps.filter(function(r){return R[r.id]&&R[r.id].done;}).length,tot=reps.length,solves=0;
  reps.forEach(function(r){solves+=(R[r.id]&&R[r.id].n)||0;});
  h+='<div class="card"><div class="row sp"><b>Round '+repRound(P,k)+'</b><span>'+dn+' / '+tot+' solved</span></div>'+bar(tot?dn/tot*100:0)+'<div class="mut" style="margin-top:6px">Total solves in this subject: '+solves+'</div>'+(dn===tot&&tot?'<div style="margin-top:8px"><b>All done!</b> <button class="btn sm" data-act="rpagain" data-k="'+k+'">Practice again (round '+(repRound(P,k)+1)+')</button></div>':'')+'</div>';
  var lim=ui.rpLim||12;
  reps.slice(0,lim).forEach(function(r){h+=rpCard(P,k,r,isS[r.c]);});
  if(reps.length>lim)h+='<div style="text-align:center"><button class="btn sec" data-act="rpmore">Show more ('+(reps.length-lim)+' left)</button></div>';
  return h;
}
function rpAct(a,d,P){
  var k0=(d.id||'').split('-')[0],B=HWQ[k0],r=B&&B.rep&&B.rep.filter(function(x){return x.id===d.id;})[0];
  if(a==='rpmore'){ui.rpLim=(ui.rpLim||12)+12;render();return;}
  if(a==='rpagain'){var R=rpS(P);(HWQ[d.k].rep||[]).forEach(function(x){if(R[x.id]){R[x.id].done=false;delete R[x.id].last;}});P.rpr=P.rpr||{};P.rpr[d.k]=repRound(P,d.k)+1;commit();return;}
  if(!r)return;
  var e=rpE(P,r.id);
  if(a==='rpans'){RPSHOW[r.id]=!RPSHOW[r.id];render();return;}
  if(a==='rpopt'){var o=Number(d.o),ok=['a','b','c','d'][o]===r.a;e.last={o:o,ok:ok,t:Date.now()};e.log.push({t:Date.now(),ok:ok?1:0,type:'check'});commit();return;}
  if(a==='rpcheck'){
    var txt=String(readv('rp-t-'+r.id)||'').trim();e.draft=txt;
    if(!(cloud.client&&cloud.user)){toast('Sign in to get your answer checked');return;}
    RPBUSY[r.id]=true;render();
    hwImgGet('rp|'+r.id).then(function(imgs){
      if(!imgs.length&&txt.length<10){RPBUSY[r.id]=false;toast('Write your answer or add a photo first');render();return null;}
      return rpRefText(r).then(function(ref){return cloud.client.functions.invoke('hw-check',{body:{question:r.q,ref:ref,max:Number(r.mk)||5,text:txt,images:imgs}});}).then(function(res){
        RPBUSY[r.id]=false;var o=res&&res.data;
        if(o&&typeof o.score==='number'){e.last={sc:o.score,mx:o.max,fb:o.feedback||'',t:Date.now()};e.log.push({t:Date.now(),sc:o.score,mx:o.max,type:'check'});if(o.score/(o.max||1)<0.6)RPSHOW[r.id]=true;commit();}
        else{toast((o&&o.error)||'AI check is not available now');render();}
      });
    }).catch(function(){RPBUSY[r.id]=false;toast('AI check is not available now');render();});
    return;
  }
}
function rpChg(k,d,el){
  var P=cur();if(!P)return;
  if(k==='rpdone'){var e=rpE(P,d.id);if(el.checked){e.done=true;e.n=(e.n||0)+1;e.at=Date.now();e.log.push({t:Date.now(),type:'done',sc:e.last&&e.last.sc!==undefined?e.last.sc:null,mx:e.last?e.last.mx:null,ok:e.last&&e.last.ok!==undefined?(e.last.ok?1:0):null});}else{e.done=false;}commit();return;}
  if(k==='rpimg'&&el.files&&el.files[0]){hwImgSave('rp|'+d.id,el.files[0]).then(function(n){if(n){var e=rpE(P,d.id);e.img=n;e.draft=readv('rp-t-'+d.id);commit();}else toast('Could not save the photo on this device');});}
}
/* ---------- Practice test (MCQ) ---------- */
function ptS(P){if(!P.pt)P.pt=[];if(!P.pq)P.pq={};return P;}
function ptQs(P,k,ch,n){
  var B=HWQ[k];if(!B)return [];
  var pool=B.q.filter(function(x){return x.t==='m';});
  if(ch==='#'){var dn={};(P.papers[k]?P.papers[k].ch:[]).forEach(function(x){if(x.status==='done')dn[x.name]=1;});var dg={};Object.keys(dn).forEach(function(n){var gi=n.indexOf(' \u203a ');if(gi>0)dg[n.slice(0,gi)]=1;});pool=pool.filter(function(x){return dn[x.c]||dg[x.c];});}
  else if(ch==='MIX'){
    var st0=P.pq||{},by={};pool.forEach(function(x){(by[x.c]=by[x.c]||[]).push(x);});
    var cs=Object.keys(by);if(cs.length<2)return [];
    cs.forEach(function(c){by[c].sort(function(a,b){var sa=st0[a.i],sb=st0[b.i];return ((!sa?3:(sa.c<sa.a?4:1))*(Math.random()+0.1))<((!sb?3:(sb.c<sb.a?4:1))*(Math.random()+0.1))?1:-1;});});
    var out=[],last='',guard=0;
    while(out.length<n&&guard++<5000){
      var avail=cs.filter(function(c){return by[c].length&&c!==last;});if(!avail.length)avail=cs.filter(function(c){return by[c].length;});if(!avail.length)break;
      var c=avail[Math.floor(Math.random()*avail.length)];out.push(by[c].shift());last=c;
    }
    return out;
  }
  else if(ch&&ch!=='*')pool=pool.filter(function(x){return cMatch(x.c,ch);});
  var st=P.pq||{};
  var w=pool.map(function(x){var s=st[x.i];return {x:x,w:(Math.random()+0.1)*(!s?3:(s.c<s.a?4:1))};}).sort(function(a,b){return b.w-a.w;});
  return w.slice(0,n).map(function(z){return z.x;});
}
var PTTM=null;
function ptTick(){
  var r=ui.pt&&ui.pt.run;if(!r||r.res){clearInterval(PTTM);PTTM=null;return;}
  var left=Math.max(0,r.limit-Math.round((Date.now()-r.t0)/1000)),el=document.getElementById('pt-timer');
  if(el)el.textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);
  if(r.limit&&left<=0){clearInterval(PTTM);PTTM=null;ptSubmit(cur());}
}
function ptSubmit(P){
  var r=ui.pt.run;if(!r||r.res)return;ptS(P);
  var sc=0,tot=0,items=[];
  r.qs.forEach(function(q,i){var mk=Number(q.mk)||1,a=r.ans[i],ok=a!==undefined&&['a','b','c','d'][a]===q.a;tot+=mk;if(ok)sc+=mk;items.push({id:q.i,ok:ok?1:0});
    var s=P.pq[q.i]||(P.pq[q.i]={a:0,c:0,ch:q.c,k:r.k,cs:/^case scenario/i.test(q.q)?1:0});s.a++;if(ok)s.c++;s.t=Date.now();});
  var secs=Math.round((Date.now()-r.t0)/1000);
  r.res={sc:sc,tot:tot};
  P.pt.unshift({t:Date.now(),k:r.k,ch:r.ch,n:r.qs.length,sc:sc,tot:tot,secs:secs,items:items});P.pt=P.pt.slice(0,80);
  clearInterval(PTTM);PTTM=null;commit();
}
function ptMixNote(r){
  var miss={};r.qs.forEach(function(q,i){var a=r.ans[i];if(!(a!==undefined&&['a','b','c','d'][a]===q.a)){var n=q.c.split(' \u203a ').pop();miss[n]=(miss[n]||0)+1;}});
  var ks=Object.keys(miss).sort(function(a,b){return miss[b]-miss[a];});
  return '<div class="card"><b>Mixed practice</b><div class="mut" style="margin-top:4px">'+(ks.length?'You missed questions from: '+esc(ks.slice(0,5).map(function(n){return n+' ('+miss[n]+')';}).join(', '))+'. Each question below shows its chapter, so check whether you picked the wrong method.':'You got every question right without seeing the chapter names.')+'</div></div>';
}
function viewPT(c){
  if(courseOf(c.P).id!=='ca')return '<div class="card"><h3>'+esc(courseOf(c.P).name)+'</h3><div class="mut">Past paper MCQ bank is currently active for Studify CA. Check <b>Board Material & PYQ</b> for your course question papers.</div><button class="btn sm" data-act="tab" data-t="today" style="margin-top:10px">Go to Today</button></div>';
  var P=ptS(c.P),ks=hwKeys(P),pt=ui.pt||(ui.pt={k:ks[0],ch:'*',n:10,timed:true,run:null});
  if(ks.indexOf(pt.k)<0)pt.k=ks[0];
  hwLoadAll(P);
  var h='';
  if(pt.run){
    var r=pt.run;
    if(!r.res){
      var segs=r.qs.map(function(q,idx){
        var ans=r.ans[idx];
        return '<div class="seg '+(ans!==undefined?'ok':'')+'"></div>';
      }).join('');
      h+='<div class="card"><div class="row sp"><h3>Practice test</h3>'+(r.limit?'<span class="chip warn">Time left <b id="pt-timer">--</b></span>':'')+'</div><div class="mut">'+esc(pfull(r.k))+' • '+r.qs.length+' questions</div><div class="seg-bar" style="margin-top:12px">'+segs+'</div></div>';
      r.qs.forEach(function(q,i){h+='<div class="card"><div class="mut">Q'+(i+1)+' • '+(r.ch==='MIX'?'Chapter hidden':esc(q.c.split(' › ').pop()))+' • '+q.mk+' mark'+(q.mk>1?'s':'')+'</div>'+hwQHtml(q,'margin-top:6px')+''+q.o.map(function(o,j){return '<label style="display:flex;gap:8px;margin-top:8px;align-items:flex-start;color:var(--tx)"><input type="radio" name="ptq'+i+'" data-chg="ptans" data-i="'+i+'" data-o="'+j+'"'+(r.ans[i]===j?' checked':'')+'><span>('+['a','b','c','d'][j]+') '+esc(hwOptClean(o))+'</span></label>';}).join('')+'</div>';});
      h+='<div class="card"><button class="btn" data-act="ptsub">Submit test</button> <button class="btn sec" data-act="ptquit">Cancel</button></div>';
      if(r.limit&&!PTTM)PTTM=setInterval(ptTick,1000);
      setTimeout(ptTick,50);
    }else{
      var pc=r.res.tot?Math.round(r.res.sc/r.res.tot*100):0;
      var segs=r.qs.map(function(q,idx){
        var a=r.ans[idx],ok=a!==undefined&&['a','b','c','d'][a]===q.a;
        return '<div class="seg '+(ok?'ok':(a!==undefined?'bad':''))+'"></div>';
      }).join('');
      h+='<div class="card" style="border-color:var(--ac)"><h3>Result: '+r.res.sc+' / '+r.res.tot+' ('+pc+'%)</h3><div class="mut">'+esc(pfull(r.k))+' • '+fdt(Date.now())+'</div><div class="seg-bar" style="margin-top:12px">'+segs+'</div><div style="margin-top:12px"><button class="btn" data-act="ptagain">Another test</button> <button class="btn sec" data-act="ptquit">Back</button></div></div>'+(r.ch==='MIX'?ptMixNote(r):'');
      r.qs.forEach(function(q,i){
        var a=r.ans[i],ok=a!==undefined&&['a','b','c','d'][a]===q.a,ci=['a','b','c','d'].indexOf(q.a);
        h+='<div class="card" style="border-left:4px solid '+(ok?'var(--ok)':'var(--bad)')+'"><div class="row sp"><span class="chip '+(ok?'ok':'bad')+'">'+(ok?'✓ Correct (+2 XP)':(a===undefined?'Not answered':'✗ Incorrect'))+'</span><span class="mut">Q'+(i+1)+' • '+esc(q.c.split(' › ').pop())+'</span></div>'+hwQHtml(q,'margin-top:8px')+
        '<div style="margin-top:10px;padding:10px;background:var(--ac2);border-radius:12px"><b>✓ Correct: ('+q.a.toUpperCase()+')</b> '+esc(hwOptClean(q.o[ci]||''))+
        (a!==undefined&&!ok?'<div class="mut" style="color:var(--bad);margin-top:4px">Your pick: ('+['a','b','c','d'][a].toUpperCase()+') '+esc(hwOptClean(q.o[a]))+'</div>':'')+
        '</div>'+
        (q.e?'<div class="card" style="margin-top:8px;background:var(--bg);border-radius:12px;padding:12px"><div style="font-size:13px"><b>💡 Explanation:</b> '+esc(q.e)+'</div></div>':'')+
        '<div class="mut" style="margin-top:8px">'+esc(q.s)+(q.r?' • <a href="'+esc(sUrl(q.r))+'" target="_blank" rel="noopener">Answers PDF</a>':'')+'</div></div>';
      });
    }
    return h;
  }
  aimLoad();var B=HWQ[pt.k],mc={},tot=0;
  if(B){B.q.forEach(function(x){if(x.t==='m'){mc[x.c]=(mc[x.c]||0)+1;tot++;}});}
  h+='<div class="card"><h3>Practice test</h3><div class="mut">Chapter-wise MCQ tests from past papers and MTPs. You get your score, the correct answers and the source of every question.</div>';
  h+='<div style="margin-top:10px"><label class="mut">Subject</label><select data-chg="ptk">'+ks.map(function(x){return '<option value="'+x+'"'+(x===pt.k?' selected':'')+'>'+esc(pfull(x))+'</option>';}).join('')+'</select></div>';
  if(!B)h+='<div class="mut" style="margin-top:8px">Loading questions...</div>';
  else if(!tot)h+='<div class="mut" style="margin-top:8px">No MCQ questions are available for this subject yet'+(cloud.isAdmin?'. Use the Admin box below to make them with AI.':'. They are being added. Use the Repeat tab and Daily homework for now.')+'</div>';
  else{
    h+='<div style="margin-top:8px"><label class="mut">Chapter</label><select data-chg="ptch"><option value="*"'+(pt.ch==='*'?' selected':'')+'>All chapters ('+tot+')</option><option value="#"'+(pt.ch==='#'?' selected':'')+'>Only chapters I ticked as done</option><option value="MIX"'+(pt.ch==='MIX'?' selected':'')+'>Mixed practice (chapter names hidden)</option>'+Object.keys(mc).sort().map(function(n){return '<option value="'+esc(n)+'"'+(pt.ch===n?' selected':'')+'>'+esc(n)+' ('+mc[n]+')</option>';}).join('')+'</select></div>';
    h+='<div style="margin-top:8px"><label class="mut">Questions</label><select data-chg="ptn">'+[10,20,30].map(function(n){return '<option value="'+n+'"'+(pt.n===n?' selected':'')+'>'+n+'</option>';}).join('')+'</select></div>';
    h+='<label style="display:flex;gap:8px;align-items:center;margin-top:8px;color:var(--tx)"><input type="checkbox" data-chg="pttimed"'+(pt.timed?' checked':'')+'> Timed (about 1.5 minutes per question)</label>';
    h+='<div style="margin-top:10px"><button class="btn" data-act="ptstart">Start test</button></div>';
  }
  h+='</div>';
  if(cloud.isAdmin){var mb=ui.mcqBusy;h+='<div class="card"><b>Admin: make MCQs with AI</b><div class="mut" style="margin-top:4px">Makes 8 MCQs for each chapter of the selected subject that has fewer than the number below. Saved once, shown to everyone. Uses AI limit: about one call per chapter, so do 3 or 4 subjects a day.</div>'+
    (mb?'<div style="margin-top:8px">Working: '+mb.i+' / '+mb.n+' &bull; '+esc(String(mb.cur||'').split(' › ').pop())+'</div>':'<div class="row" style="gap:8px;margin-top:8px"><select id="mcq-want"><option value="8">fewer than 8</option><option value="16">fewer than 16</option><option value="30">fewer than 30</option></select><button class="btn sm" data-act="ptaigen">Make MCQs for '+esc(plab(pt.k))+'</button></div>')+'</div>';}
  var hist=P.pt.slice(0,10);
  if(hist.length){h+='<div class="card"><b>My recent tests</b><div class="scroll" style="margin-top:8px"><table><tr><th>When</th><th>Subject</th><th>Score</th><th>Time</th></tr>'+hist.map(function(x){return '<tr><td>'+esc(fdt(x.t))+'</td><td>'+esc(plab(x.k))+'</td><td>'+x.sc+'/'+x.tot+' ('+(x.tot?Math.round(x.sc/x.tot*100):0)+'%)</td><td>'+Math.round(x.secs/60)+' min</td></tr>';}).join('')+'</table></div></div>';}
  return h;
}
function ptAct(a,d,P){
  var pt=ui.pt||(ui.pt={k:hwKeys(P)[0],ch:'*',n:10,timed:true,run:null});
  if(a==='ptaigen'){var w=Number(readv('mcq-want'))||8;guard(aiMcqRun(P,pt.k,w));return;}
  if(a==='ptstart'){var qs=ptQs(P,pt.k,pt.ch,pt.n);if(!qs.length){toast('No questions for this choice. Pick another chapter.');return;}pt.run={k:pt.k,ch:pt.ch,qs:qs,ans:{},t0:Date.now(),limit:pt.timed?Math.round(qs.length*90):0,res:null};render();window.scrollTo(0,0);return;}
  if(a==='ptsub'){ptSubmit(P);render();window.scrollTo(0,0);return;}
  if(a==='ptquit'||a==='ptagain'){clearInterval(PTTM);PTTM=null;pt.run=null;render();window.scrollTo(0,0);if(a==='ptagain')ptAct('ptstart',d,P);return;}
}
function ptChg(k,d,el){
  var pt=ui.pt||(ui.pt={k:hwKeys(cur())[0],ch:'*',n:10,timed:true,run:null});
  if(k==='ptans'){if(pt.run)pt.run.ans[Number(d.i)]=Number(d.o);return;}
  if(k==='ptk'){pt.k=el.value;pt.ch='*';render();return;}
  if(k==='ptch'){pt.ch=el.value;return;}
  if(k==='ptn'){pt.n=Number(el.value);return;}
  if(k==='pttimed'){pt.timed=el.checked;return;}
}
/* ---------- Insights: predictor, planned vs actual, weak areas, export ---------- */
function lgst(x){return 1/(1+Math.exp(-x));}
function paperEst(P,k){
  var parts=[],p=P.papers[k];
  var ls=lastScore(P,k);if(ls!==null)parts.push([ls,0.5]);
  var a=0,c=0;Object.keys(P.pq||{}).forEach(function(id){var s=P.pq[id];if(s.k===k){a+=s.a;c+=s.c;}});
  var hs=hwS(P);Object.keys(hs.days).forEach(function(d){var its=hs.days[d].items;Object.keys(its).forEach(function(kk){var x=its[kk];if(kk===k&&x&&x.done&&x.mx){a+=x.mx;c+=x.sc||0;}});});
  if(a>=4)parts.push([c/a*100,0.3]);
  var dn=p.ch.filter(function(x){return x.status==='done';}).length,pct=p.ch.length?dn/p.ch.length*100:0;
  parts.push([Math.min(70,pct*0.7),ls===null&&a<4?1:0.2]);
  var sw=0,s=0;parts.forEach(function(z){s+=z[0]*z[1];sw+=z[1];});
  return {est:s/sw,hasTest:ls!==null||a>=4,done:pct};
}
function predictCard(P){
  var ks=hwKeys(P);if(!ks.length)return '';
  var rows='',sum=0,n=0,ch=1,anyT=false;
  ks.forEach(function(k){var e=paperEst(P,k),pc=lgst((e.est-40)/7);sum+=e.est;n++;ch*=pc;if(e.hasTest)anyT=true;
    rows+='<tr><td>'+esc(plab(k))+' '+esc(PAPERS[k].n)+'</td><td>'+Math.round(e.est)+'%</td><td>'+(e.est>=50?'<span class="chip ok">Safe</span>':e.est>=40?'<span class="chip warn">Borderline</span>':'<span class="chip warn">At risk</span>')+'</td></tr>';});
  if(sum<=0&&!anyT)return '<div class="card"><b>Score predictor</b><div class="mut" style="margin-top:4px">Not enough data yet. Tick chapters, take a practice test or add a mock score and the estimate appears here.</div></div>';
  var avg=sum/n,agg=lgst((avg-50)/5),all=Math.round(ch*agg*100);
  return '<div class="card"><div class="row sp"><b>Score predictor</b><span class="chip">'+(anyT?'uses your tests':'uses chapter progress only')+'</span></div><div class="mut" style="margin-top:4px">Rough estimate from your mock and test scores, practice and homework accuracy and chapters done. Pass needs 40% in every paper and 50% overall.</div><div class="scroll" style="margin-top:8px"><table><tr><th>Subject</th><th>Estimated</th><th>Status</th></tr>'+rows+'</table></div><div style="margin-top:8px">Overall estimate: <b>'+Math.round(avg)+'%</b> • Chance to clear: <b>'+all+'%</b></div></div>';
}
function plannedActualCard(P){
  var t=today(),days=[],mx=1;
  for(var i=13;i>=0;i--){var d=addDays(t,-i),ds=iso(d),act=P.sessions.filter(function(s){return s.date===ds;}).reduce(function(a,s){return a+s.min;},0)/60,pl=(d.getDay()===Number(P.rest))?0:Number(P.dailyHours)||0;days.push({d:ds,a:act,p:pl});mx=Math.max(mx,act,pl);}
  var tot=days.reduce(function(a,x){return a+x.a;},0),tp=days.reduce(function(a,x){return a+x.p;},0);
  var bars=days.map(function(x){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px"><div style="height:90px;display:flex;align-items:flex-end;gap:2px;width:100%;justify-content:center"><div title="Planned '+x.p+' h" style="width:35%;height:'+(x.p/mx*90)+'px;background:var(--bd);border-radius:3px 3px 0 0"></div><div title="Studied '+x.a.toFixed(1)+' h" style="width:35%;height:'+(x.a/mx*90)+'px;background:var(--ac);border-radius:3px 3px 0 0"></div></div><span class="mut" style="font-size:9px">'+x.d.slice(8)+'</span></div>';}).join('');
  return '<div class="card"><div class="row sp"><b>Planned vs actual hours (14 days)</b><span class="mut">'+tot.toFixed(1)+' / '+tp.toFixed(0)+' h</span></div><div style="display:flex;gap:2px;margin-top:10px">'+bars+'</div><div class="mut" style="margin-top:6px"><span style="display:inline-block;width:10px;height:10px;background:var(--bd);border-radius:2px"></span> Planned &nbsp; <span style="display:inline-block;width:10px;height:10px;background:var(--ac);border-radius:2px"></span> Studied</div></div>';
}
function weakCard(P){
  var ch={},ty={m:{a:0,c:0},d:{a:0,c:0},cs:{a:0,c:0},sa:{a:0,c:0}};
  Object.keys(P.pq||{}).forEach(function(id){var s=P.pq[id];var o=ch[s.ch]||(ch[s.ch]={a:0,c:0,k:s.k});o.a+=s.a;o.c+=s.c;ty.m.a+=s.a;ty.m.c+=s.c;var z=s.cs?ty.cs:ty.sa;z.a+=s.a;z.c+=s.c;});
  var hs=hwS(P);Object.keys(hs.days).forEach(function(d){var its=hs.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.done||!x.mx)return;if(x.t==='m'){ty.m.a+=x.mx;ty.m.c+=x.sc||0;if(x.c){var o=ch[x.c]||(ch[x.c]={a:0,c:0,k:k});o.a+=x.mx;o.c+=x.sc||0;}}else{ty.d.a+=x.mx;ty.d.c+=x.sc||0;if(x.c){var o2=ch[x.c]||(ch[x.c]={a:0,c:0,k:k});o2.a+=x.mx;o2.c+=x.sc||0;}}});});
  Object.keys(P.rp||{}).forEach(function(id){(P.rp[id].log||[]).forEach(function(l){if(l.type==='check'&&l.mx){ty.d.a+=l.mx;ty.d.c+=l.sc||0;}});});
  var w=Object.keys(ch).filter(function(n){return ch[n].a>=3;}).map(function(n){return {n:n,p:ch[n].c/ch[n].a*100,a:ch[n].a};}).sort(function(a,b){return a.p-b.p;}).slice(0,6);
  function pc(z){return z.a?Math.round(z.c/z.a*100)+'%':'-';}
  if(!w.length&&!ty.m.a&&!ty.d.a)return '<div class="card"><b>Weak areas</b><div class="mut" style="margin-top:4px">Solve practice tests, homework and repeated questions and your weak chapters and question types will show here.</div></div>';
  return '<div class="card"><b>Weak areas</b><div class="mut" style="margin-top:6px">By question type: MCQ '+pc(ty.m)+' • Case-based MCQ '+pc(ty.cs)+' • Standalone MCQ '+pc(ty.sa)+' • Descriptive '+pc(ty.d)+'</div>'+(w.length?'<div class="scroll" style="margin-top:8px"><table><tr><th>Weakest chapters</th><th>Accuracy</th></tr>'+w.map(function(x){return '<tr><td>'+esc(x.n.split(' › ').pop())+'</td><td>'+Math.round(x.p)+'%</td></tr>';}).join('')+'</table></div>':'<div class="mut" style="margin-top:6px">Need at least 3 answered questions in a chapter to rank it.</div>')+'</div>';
}
function csvq(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function exportData(P){
  var L=[];function row(a){L.push(a.map(csvq).join(','));}
  row(['STUDY SESSIONS']);row(['Date','Start','Stop','Minutes','Paper','Chapter','Rating']);
  P.sessions.forEach(function(s){var f=function(ms){return ms?new Date(ms).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'';};row([s.date,f(s.t0),f(s.t1),s.min,plab(s.paper),s.chapter,s.rating]);});
  L.push('');row(['DAILY HOMEWORK']);row(['Date','Subject','Type','Chapter','Done','Submitted at','Score','Max']);
  var hs=hwS(P);Object.keys(hs.days).sort().forEach(function(d){var its=hs.days[d].items;Object.keys(its).forEach(function(k){var x=its[k];if(!x||!x.id)return;row([d,k,x.t==='m'?'MCQ':'Descriptive',x.c||'',x.done?'Yes':'No',x.at?new Date(x.at).toLocaleString():'',x.sc==null?'':x.sc,x.mx||'']);});});
  L.push('');row(['PRACTICE TESTS']);row(['When','Subject','Chapter','Questions','Score','Total','Seconds']);
  (P.pt||[]).forEach(function(x){row([new Date(x.t).toLocaleString(),x.k,x.ch,x.n,x.sc,x.tot,x.secs]);});
  L.push('');row(['REPEATED QUESTIONS']);row(['Question id','Times solved','Last solved','Done now']);
  Object.keys(P.rp||{}).forEach(function(id){var e=P.rp[id];row([id,e.n||0,e.at?new Date(e.at).toLocaleString():'',e.done?'Yes':'No']);});
  L.push('');row(['MOCKS']);row(['Date','Paper','Score','Max']);P.mocks.forEach(function(m){row([m.date,plab(m.paper),m.score,m.max]);});
  var blob=new Blob([L.join('\n')],{type:'text/csv'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='studify-'+(P.name||'data').replace(/\W+/g,'-')+'-'+iso(today())+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u);},500);
}
function printReport(P){
  var t=today(),days=14,hrs=P.sessions.filter(function(s){return s.date>=iso(addDays(t,-days+1));}).reduce(function(a,s){return a+s.min;},0)/60;
  var h='<html><head><title>Studify CA report</title><style>body{font-family:Arial,sans-serif;margin:24px;color:#111}h1{margin:0}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #bbb;padding:5px 8px;text-align:left;font-size:13px}h2{margin-top:20px;font-size:16px}</style></head><body><h1>Studify CA report</h1><div>'+esc(P.name)+' • '+esc(LEVELS[P.level].name)+' • '+esc(iso(t))+'</div>';
  h+='<h2>Study time</h2><div>Last '+days+' days: '+hrs.toFixed(1)+' hours</div>';
  h+='<h2>Subjects</h2><table><tr><th>Subject</th><th>Chapters done</th><th>Hours</th><th>Last score</th></tr>'+hwKeys(P).map(function(k){var p=P.papers[k],dn=p.ch.filter(function(x){return x.status==='done';}).length,ls=lastScore(P,k);return '<tr><td>'+esc(plab(k)+' '+PAPERS[k].n)+'</td><td>'+dn+' / '+p.ch.length+'</td><td>'+hoursDone(P,k).toFixed(1)+' / '+p.h+'</td><td>'+(ls===null?'-':Math.round(ls)+'%')+'</td></tr>';}).join('')+'</table>';
  h+='<h2>Recent practice tests</h2><table><tr><th>When</th><th>Subject</th><th>Score</th></tr>'+(P.pt||[]).slice(0,10).map(function(x){return '<tr><td>'+esc(fdt(x.t))+'</td><td>'+esc(plab(x.k))+'</td><td>'+x.sc+' / '+x.tot+'</td></tr>';}).join('')+'</table>';
  h+='<script>window.onload=function(){window.print()}<\/script></body></html>';
  var w=window.open('','_blank');if(!w){toast('Allow pop-ups to print the report');return;}w.document.write(h);w.document.close();
}
function exportCard(){return '<div class="card"><b>Export my data</b><div class="mut" style="margin-top:4px">Download everything as a spreadsheet file, or print a short report (you can save it as PDF).</div><div class="row" style="margin-top:8px;gap:8px"><button class="btn sm" data-act="exdl">Download CSV</button><button class="btn sec sm" data-act="expr">Print / Save PDF</button></div></div>';}
function insightCards(P){return predictCard(P)+plannedActualCard(P)+weakCard(P)+errCard(P)+exportCard();}
function exAct(a,d,P){if(a==='exdl')exportData(P);else if(a==='expr')printReport(P);}

function hwIdb(fn){return new Promise(function(res){try{var r=indexedDB.open('studify-hw',1);r.onupgradeneeded=function(){r.result.createObjectStore('img');};r.onsuccess=function(){fn(r.result,res);};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function hwImgGet(id){return hwIdb(function(db,res){var q=db.transaction('img','readonly').objectStore('img').get(id);q.onsuccess=function(){var v=q.result;res(Array.isArray(v)?v:(v?[v]:[]));};q.onerror=function(){res([]);};}).then(function(v){return v||[];});}
function hwImgSave(id,file){
  return new Promise(function(res){
    var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1400/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      var data=cv.toDataURL('image/jpeg',0.7);
      hwImgGet(id).then(function(arr){arr.push(data);arr=arr.slice(-3);hwIdb(function(db,r2){var tx=db.transaction('img','readwrite');tx.objectStore('img').put(arr,id);tx.oncomplete=function(){r2(arr.length);};tx.onerror=function(){r2(0);};}).then(function(n){res(n||0);});});
    };im.onerror=function(){res(0);};im.src=fr.result;};fr.onerror=function(){res(0);};fr.readAsDataURL(file);
  });
}
async function hwRef(k,q){
  try{
    var ix=await pLoad(k),base=String(q.s||'').replace(/ (Jan|May|Sep|Nov|Jun) \d{4}$/,''),want=base.replace('Question Paper','Suggested Answers');
    var sub={chunks:ix.chunks.filter(function(c){return c.t.indexOf(want)===0&&/Answers/.test(c.t);}),df:ix.df,n:ix.n};
    if(!sub.chunks.length)return '';
    var top=pSearch(sub,q.q.slice(-700),4),out='';top.forEach(function(c){out+=c.c+'\n';});
    return out.slice(0,5500);
  }catch(e){return '';}
}
function hwAct(a,d,P){
  var H=hwS(P),td=d.d||iso(today()),day=H.days[td],it=day&&day.items[d.k],B=HWQ[d.k],q=it&&B&&B.map&&B.map[it.id];
  if(a==='hwskip'&&it&&q&&!it.done){
    if(!H.ns)H.ns={};if(!H.ns[d.k])H.ns[d.k]={};H.ns[d.k][q.c]=1;delete day.items[d.k];P.dirty=true;
    var left=Object.keys(hwTick(P,d.k)).length;
    commit();toast(left?'Okay. A question from another topic is shown now.':'No other topic is in progress. Tick or start another chapter in Papers.');return;
  }
  if(a==='hwdrop'&&it&&!it.done){delete day.items[d.k];P.dirty=true;commit();toast('Removed from pending');return;}
  if(a==='hwdropall'){var nd=0;Object.keys(H.days).forEach(function(z){if(z>=iso(today()))return;var its=H.days[z].items;Object.keys(its).forEach(function(k){var x=its[k];if(x&&x.id&&!x.done){delete its[k];nd++;}});});P.dirty=true;commit();toast(nd+' old pending removed');return;}
  if(a==='hwresetns'){H.ns={};P.dirty=true;commit();toast('Skipped topics are back in homework');return;}
  if(a==='hwopt'&&it&&q&&!it.done){var o=Number(d.o);it.ans=o;it.ok=['a','b','c','d'][o]===q.a;it.sc=it.ok?q.mk:0;it.mx=q.mk;it.done=true;it.at=Date.now();H.seen[q.i]=(H.seen[q.i]||0)+1;commit();return;}
  if(a==='hwdone'&&it&&q&&!it.done){
    var v=Number(readv('hw-sc-'+d.k+(d.d?'-'+d.d:'')));if(!isFinite(v)||v<0)v=0;if(v>q.mk)v=q.mk;
    var fin=function(sc,fb,ai,ety,pres){it.sc=sc;it.mx=q.mk;it.done=true;it.at=Date.now();if(fb)it.fb=fb;if(ai)it.ai=1;if(ety&&ety!=='none')it.et=ety;if(pres&&typeof pres.s==='number'){it.ps=pres.s;it.pt=String(pres.tip||'').slice(0,160);}H.seen[q.i]=(H.seen[q.i]||0)+1;HWAI['c'+d.k+(d.d||'')]=null;commit();};
    var pid=it.id+'|'+td,soft='AI check was not available, your own marks are counted.',hard='AI check is not available now. Enter your own marks and press Mark done.';
    if(!(cloud.client&&cloud.user)){fin(v,'',0);return;}
    HWAI['c'+d.k+(d.d||'')]={busy:true};render();
    hwImgGet(pid).then(function(imgs){
      if(!imgs.length){fin(v,'',0);return null;}
      return hwRef(d.k,q).then(function(ref){return cloud.client.functions.invoke('hw-check',{body:{question:q.q,ref:ref,max:q.mk,images:imgs}});}).then(function(r){
        var o=r&&r.data;if(o&&typeof o.score==='number'){fin(o.score,o.feedback||'',1,o.type,o.pres);}
        else{HWAI['c'+d.k+(d.d||'')]=null;if(v>0)fin(v,soft,0);else{toast((o&&o.error)||hard);render();}}
      });
    }).catch(function(){HWAI['c'+d.k+(d.d||'')]=null;if(v>0)fin(v,soft,0);else{toast(hard);render();}});
    return;
  }
  if(a==='hwai'&&q){
    HWAI[d.k]={busy:true,txt:''};render();
    var ask='Subject: '+pfull(d.k)+'. Chapter: '+q.c+'. Write ONE new exam-style '+(q.t==='m'?'MCQ with 4 options and the correct answer':'descriptive question with marks')+' on exactly this chapter, in the style of this ICAI question (do not copy it): '+q.q.slice(0,350);
    cloud.client.functions.invoke('ai-tutor',{body:{lang:getLang(),mode:'quiz',question:ask,context:'',material:''}}).then(function(r){
      var t=(r&&r.data&&r.data.answer)||((r&&r.data&&r.data.error)||'No answer came back.');HWAI[d.k]={busy:false,txt:t};try{renderKeep();}catch(e){}
    }).catch(function(){HWAI[d.k]={busy:false,txt:'The AI is not reachable.'};try{renderKeep();}catch(e){}});
    return;
  }
}
function hwChg(k,d,el){
  var P=cur(),H=hwS(P);
  if(k==='hwstrict'){H.strict=!!el.checked;commit();return;}
  if(k==='hwdl'){H.dl=Number(el.value)||0;commit();return;}
  if(k==='hwrepk'){ui.repK=el.value;hwLoad(el.value).then(function(){render();});render();return;}
  if(k==='hwimg'&&el.files&&el.files[0]){
    var td=d.d||iso(today()),it=H.days[td]&&H.days[td].items[d.k];if(!it)return;
    hwImgSave(it.id+'|'+td,el.files[0]).then(function(n){if(n){it.img=n;commit();}else toast('Could not save the photo on this device');});
  }
}

function viewGate(){
  if(isInApp()&&cloud.cfg&&(cloud.state==='nolib'||cloud.state==='loading'||cloud.state==='off')){
    var lg='<div style="text-align:center;margin:28px 0 8px"><div style="font-size:26px;font-weight:800">Studify</div><div class="mut">One Platform. Every Ambition.</div></div>';
    if(cloud.state==='nolib')return '<div class="wrap" style="max-width:460px;margin:0 auto;padding:16px">'+lg+'<div class="card" style="text-align:center"><h3>Cannot connect</h3><div class="mut">Please check your internet. You must sign in first, then you can create your plan.</div><div style="margin-top:12px"><button class="btn" data-act="retrycloud">Try again</button></div></div></div>';
    return '<div class="wrap" style="max-width:460px;margin:0 auto;padding:16px">'+lg+'<div class="card" style="text-align:center"><h3>Connecting\u2026</h3><div class="mut">Please wait</div></div></div>';
  }
  if(!cloud.cfg||cloud.state==='nolib'||cloud.state==='off')return '';
  var logo='<div style="text-align:center;margin:28px 0 8px"><div style="font-size:26px;font-weight:800">Studify</div><div class="mut">One Platform. Every Ambition.</div></div>';
  var mk=cloud.msg?'<div class="chip '+(cloud.msgKind||'')+'" style="margin:8px 0;white-space:normal">'+esc(cloud.msg)+'</div>':'';
  if(!cloud.sessChecked||(cloud.user&&!cloud.syncDone)){
    return '<div class="wrap" style="max-width:460px;margin:0 auto;padding:16px">'+logo+'<div class="card" style="text-align:center"><h3>Loading your profile\u2026</h3><div class="mut">'+esc(cloud.syncMsg||'Please wait')+'</div></div></div>';
  }
  if(cloud.user)return '';
  if(window.renderStudifyLanding&&!isInApp())return window.renderStudifyLanding({mk:mk,autoOpenAuth:!!cloud.msg});
  return '<div class="wrap" style="max-width:460px;margin:0 auto;padding:16px">'+logo+'<div class="card"><h3>Sign in</h3><div class="mut">Sign in first. If you already made a profile on another device, it opens here automatically.</div>'+mk+
    '<label>Email</label><input type="text" id="cl-email" autocomplete="email">'+
    '<label>Password (min 6 characters)</label><input type="password" id="cl-pw" autocomplete="current-password">'+
    '<div style="text-align:right;margin-top:4px"><a href="#" data-act="forgotpw" style="font-size:12px;color:var(--ac);text-decoration:none">Forgot password?</a></div>'+
    '<div class="row" style="margin-top:10px"><button class="btn" data-act="signin">Sign in</button><button class="btn sec" data-act="signup">Create account</button><button class="btn sec" data-act="google">Continue with Google</button></div>'+
    '<div style="margin-top:14px"><button class="btn sec sm" data-act="skiplogin">Continue without an account (this device only)</button></div></div></div>';
}
function render(){
  var app=document.getElementById('app'),P=cur();
  if(!app)return;
  var actC=P?courseOf(P):(ui.onb&&COURSES[ui.onb.course]?COURSES[ui.onb.course]:(ui.course&&COURSES[ui.course]?COURSES[ui.course]:COURSES.ca));
  if(actC&&actC.name)document.title=actC.name+' - Smart Study System';
  document.documentElement.dataset.theme=theme();applyFs();accApply();
  if(ui.recovery&&cloud.user){
    var rk=cloud.msg?'<div class="chip '+(cloud.msgKind||'')+'" style="margin:8px 0;white-space:normal">'+esc(cloud.msg)+'</div>':'';
    app.style.maxWidth='';
    app.innerHTML='<div class="wrap" style="max-width:460px;margin:0 auto;padding:16px"><div style="text-align:center;margin:28px 0 8px"><div style="font-size:26px;font-weight:800">Studify</div></div><div class="card"><h3>Set a new password</h3><div class="mut">Choose a new password for '+esc(cloud.user.email||'your account')+'.</div>'+rk+'<label>New password (min 6 characters)</label><input type="password" id="np-1" autocomplete="new-password"><label>Type it again</label><input type="password" id="np-2" autocomplete="new-password"><div class="row" style="margin-top:12px"><button class="btn" data-act="setnewpw">Save password</button><button class="btn sec" data-act="skiprecovery">Skip</button></div></div></div>';
    return;
  }
  if(!P&&!ui.onb&&!ui.skipLogin){var gt=viewGate();if(gt){var lpOn=cloud.sessChecked&&!cloud.user&&window.renderStudifyLanding&&!isInApp();app.style.maxWidth=lpOn?'1140px':'';app.innerHTML=gt;if(lpOn&&window.bindStudifyLanding)window.bindStudifyLanding(render);applyLang(app);return;}}
  app.style.maxWidth='';
  if(!P||ui.onb){app.innerHTML=head(P)+viewOnboard();applyLang(app);return;}
  normP(P);
  var curCourseId = courseOf(P).id;
  var caOnlyTabs = ['qr','hw','pt','star','rep','guide','calc','yt'];
  if(curCourseId !== 'ca' && caOnlyTabs.indexOf(ui.tab) !== -1){
    ui.tab = 'today';
  }
  var A=analyse(P),X=activeInfo(P,A),I=planInfo(P,A,X),c={P:P,A:A,X:X,I:I},body='';
  if(ui.tab==='today')body=hwTodayCard(P)+viewToday(c);
  else if(ui.tab==='hw')body=viewHW(c);
  else if(ui.tab==='pt')body=viewPT(c);
  else if(ui.tab==='star')body=viewStar(c);
  else if(ui.tab==='rep')body=viewRep(c);
  else if(ui.tab==='qr')body=viewQR(c);
  else if(ui.tab==='guide')body=viewGuide(c);
  else if(ui.tab==='calc')body=viewCalc(c);
  else if(ui.tab==='icai')body=viewIcai(c);
  else if(ui.tab==='nt')body=viewNT(c);
  else if(ui.tab==='yt')body=viewYT(c);
  else if(ui.tab==='papers')body=viewPapers(c);
  else if(ui.tab==='results')body=hwPerfCard(P)+insightCards(P)+viewResults(c);
  else if(ui.tab==='plan')body=viewPlan(c);
  else if(ui.tab==='log')body=viewLog(c);
  else if(ui.tab==='partner')body=viewPartner(c);
  else if(ui.tab==='ai')body=viewAI(c);
  else body=viewSettings(c);
  var y=window.scrollY;
  var mh='';
  try{mh=modalHtml(c);}catch(err){
    ui.courseSwitcher=false;ui.levelModal=false;ui.stageSwitch=null;ui.startStudy=false;ui.modal=null;ui.shareSheet=null;mh='';
    try{toast('Could not open this window: '+(err&&err.message?err.message:err));}catch(e2){}
    try{console.error('modalHtml failed',err);}catch(e3){}
  }
  app.innerHTML=head(P)+tmBar()+body+nav()+mh;
  applyLang(app);
  try{window.scrollTo(0,y);}catch(e){}
}

/* ---------- actions ---------- */
function readModal(){
  var m=ui.modal;if(!m||m.type!=='session')return;
  var g=function(id){var e=document.getElementById(id);return e?e.value:'';};
  m.k=g('sm-k')||m.k;m.ch=g('sm-ch');m.min=Number(g('sm-min'))||60;m.rate=g('sm-rate');m.mis=g('sm-mis');m.pen=g('sm-pen');
}
function nextSuggestion(P,s){
  if(s.rating&&s.rating<=2)return 'You rated this '+s.rating+'/5. Redo the confusing parts tomorrow and solve about 10 questions on it before moving on.';
  if(s.pending)return 'You noted pending work: '+s.pending+'. Clear it first in your next session.';
  var A=analyse(P),X=activeInfo(P,A),I=planInfo(P,A,X),w=weights(P,X,I.phase,null);
  var top=Object.keys(w).filter(function(k){return k!==s.paper;}).sort(function(a,b){return w[b]-w[a];})[0]||s.paper;
  return 'Next suggested paper: '+pfull(top)+' ('+why(P,top,I.phase)+').';
}
function getCh(P,k,id){var l=P.papers[k]?P.papers[k].ch:[];for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null;}

function chNeedMin(P,k){var n=P.papers[k].ch.filter(function(x){return !x.removed;}).length||1;return clamp(Math.round(P.papers[k].h*60/n*0.5/5)*5,15,90);}
function chTimerMin(P,k,ch){return P.sessions.filter(function(x){return x.timer&&x.paper===k&&x.chapter===ch.name;}).reduce(function(t,x){return t+x.min;},0);}
function canTick(P,k,ch){
  if(P.verify===false)return {ok:true,more:0};
  var need=chNeedMin(P,k),have=chTimerMin(P,k,ch);
  return {ok:have>=need,need:need,have:have,more:Math.max(0,need-have)};
}
function tickMsg(g){return 'Study this chapter with the timer first. '+g.more+' more minutes of timer study needed to tick it.';}
function setDone(P,k,ch){
  if(!ch.revs||!ch.revs.length)ch.revs=makeRevs(ch.conf,today(),parse(P.examDate));
  ch.status='done';ch.doneOn=iso(today());
}
function allKeys(P){var L=LEVELS[P.level],k=[];Object.keys(L.groups).forEach(function(g){k=k.concat(L.groups[g].p);});return k;}

function act(a,d){
  if(cact(a,d)===true)return;
  if(a==='enableallcourses'){
    var s={};Object.keys(COURSES).forEach(function(cid){s[cid]=true;});
    saveCourseStatus(s);toast('All courses are now OPEN for students!');render();return;
  }
  if(a==='resetcourses'){
    var s={ca:true,cs:true,cma:true,school:true,college:false,med_eng:false,gov:false};
    saveCourseStatus(s);toast('Reset to Core streams (College, NEET, Govt turned off)');render();return;
  }
  var P=cur();
  if(a==='savestres'){
    if(!P)return;
    P.streamResults=P.streamResults||[];
    var ks=Object.keys(P.papers||{});
    var mks={};
    document.querySelectorAll('[data-stmk]').forEach(function(el){
      var k=el.getAttribute('data-stmk'),v=el.value.trim();
      if(v!=='')mks[k]=Number(v);
    });
    var exEl=document.getElementById('st-res-term');
    var term=exEl?exEl.value:(ui.stRes&&ui.stRes.exam?ui.stRes.exam:'Test');
    P.streamResults.push({id:uid(),exam:term,date:iso(today()),marks:mks});
    ui.stRes={exam:term,marks:{}};
    commit();toast('Result saved');return;
  }
  if(a==='delstres'){
    if(!P||!P.streamResults)return;
    var idx=Number(d.idx);
    if(idx>=0&&idx<P.streamResults.length){
      P.streamResults.splice(idx,1);
      commit();toast('Result deleted');
    }
    return;
  }
  if(a==='msopen'){ui.menu=false;ui.msearch={q:'',r:[]};render();setTimeout(function(){var e=document.getElementById('ms-q');if(e)e.focus();},60);return;}
  if(a==='msclose'){ui.msearch=null;render();return;}
  if(a==='msgo'){var it=ui.msearch&&ui.msearch.r&&ui.msearch.r[Number(d.i)];if(!it)return;ui.msearch=null;
    if(String(it.t||'').indexOf('act:')===0){ui.modal=null;act(it.t.slice(4),{});return;}
    navHid=false;ui.menu=false;if(it.nid){ui.tab='nt';render();ntOpen(it.nid);window.scrollTo(0,0);return;}
    ui.tab=it.t;if(it.t==='settings'&&it.s)ui.stab=it.s;render();window.scrollTo(0,0);if(it.t==='partner'&&cloud.user)refreshPartner();return;}
  if(a==='sharedone'){setTimeout(function(){ui.shareSheet=null;render();},250);return;}
  if(a==='sharecopy'){var sh0=ui.shareSheet;ui.shareSheet=null;render();if(sh0)copyOut(sh0.tx,sh0.ok);return;}
  if(a==='opencourseswitcher'){ui.menu=false;ui.courseSwitcher=true;render();return;}
  if(a==='closecourseswitcher'){ui.menu=false;ui.courseSwitcher=false;render();return;}
  if(a==='openlevelmodal'){ui.menu=false;ui.levelModal=true;render();return;}
  if(a==='closelevelmodal'){ui.menu=false;ui.levelModal=false;render();return;}
  if(a==='applylevelswitch'){
    var targetLvl=d.lvl,curP=cur();
    if(targetLvl&&curP&&targetLvl!==curP.level){
      ui.stageSwitch={lvl:targetLvl};
    }
    ui.menu=false;
    ui.levelModal=false;
    ui.courseSwitcher=false;
    render();
    return;
  }
  if(a==='stageswitchcancel'){ui.stageSwitch=null;render();return;}
  if(a==='stageswitchsave'){
    var sw=ui.stageSwitch,sp=cur();
    if(!sw||!sp){ui.stageSwitch=null;render();return;}
    var oL=LEVELS[sp.level],ks=[];
    Object.keys(oL.groups).forEach(function(g){ks=ks.concat(oL.groups[g].p);});
    var gv=function(id){var e=document.getElementById(id);return e?e.value:'';};
    var mk={},anyM=false,badM=false,rawM={};
    ks.forEach(function(k){
      var v=gv('ss-'+k);rawM[k]=v;
      if(v===''||v===null)return;
      var n=Number(v);
      if(isNaN(n)||n<0||n>100){badM=true;return;}
      mk[k]=n;anyM=true;
    });
    var skipM=!!(document.getElementById('ss-skip')&&document.getElementById('ss-skip').checked);
    sw.m=rawM;sw.label=gv('ss-label');sw.date=gv('ss-date');sw.skip=skipM;
    if(badM){toast('Marks must be between 0 and 100');render();return;}
    if(!anyM&&!skipM){toast('Enter marks for at least one paper, or tick "not attempted yet"');render();return;}
    if(anyM){
      var lb=(sw.label||'').trim()||(oL.name+' result');
      sp.attempts=sp.attempts||[];
      sp.attempts=sp.attempts.filter(function(x){return x.label!==lb;});
      sp.attempts.push({id:uid(),label:lb,date:sw.date||iso(new Date()),marks:mk});
    }
    var tg=sw.lvl;
    ui.stageSwitch=null;
    switchProfileLevel(sp,tg);
    toast('Moved to '+LEVELS[tg].name+(anyM?' \u2014 marks saved':''));
    render();
    return;
  }
  if(a==='switchprof'){
    S.active=d.id;
    var nP=cur();
    if(nP){
      ui.course=courseOf(nP).id;
      if(ui.course!=='ca'){
        var caOnlyTabs=['qr','hw','pt','star','rep','guide','calc','yt'];
        if(caOnlyTabs.indexOf(ui.tab)!==-1)ui.tab='today';
      }
    }
    ui.menu=false;
    ui.courseSwitcher=false;
    ui.res=null;
    ui.modal=null;
    commit();
    render();
    if(nP)toast('Switched to '+nP.name);
    return;
  }
  if(a==='startcourseonb'){ui.menu=false;ui.courseSwitcher=false;startOnb(d.c);render();window.scrollTo(0,0);return;}
  if(a==='startwithcourse'){if(typeof unlockCourseForUser==='function')unlockCourseForUser(d.c);ui.menu=false;ui.skipLogin=true;startOnb(d.c);render();window.scrollTo(0,0);return;}
  if(a==='setonbfac'){ui.onbFac=d.f;render();return;}
  if(a==='setonbcourse'){if(!ui.onb)return;var cid=d.c;if(COURSES[cid]){ui.onb.course=cid;ui.onb.level=COURSES[cid].defLevel;ui.onb.date='';ui.onb.auto=true;ui.onb.sessionIdx=0;onbDate(ui.onb);render();}return;}
  if(a==='startstudy'){ui.menu=false;ui.startStudy=true;render();return;}
  if(a==='closestudy'){ui.menu=false;ui.startStudy=false;render();return;}
  if(a==='viewtimer'){ui.menu=false;ui.startStudy=false;var el=document.getElementById('tm-el');if(el)el.scrollIntoView({behavior:'smooth'});else{ui.tab='today';render();}return;}
  if(a==='setstudysubj'){ui.studySheet=ui.studySheet||{};ui.studySheet.k=d.k;ui.studySheet.ch='';render();return;}
  if(a==='setstudydur'){ui.studySheet=ui.studySheet||{};ui.studySheet.dur=d.d;render();return;}
  if(a==='setstudystyle'){ui.studySheet=ui.studySheet||{};ui.studySheet.style=d.s;render();return;}
  if(a==='gostudynow'){
    var ss=ui.studySheet||{};
    var A0=analyse(P),X0=activeInfo(P,A0);
    var tk=ss.k||(X0.study&&X0.study[0]),tc=ss.ch||'';
    if(!tk)return;
    tmSave({sid:String(Date.now())+Math.random().toString(36).slice(2,6),pid:P.id,k:tk,ch:tc,style:ss.style||'focus',dur:ss.dur||'2h',t0:Date.now(),s0:Date.now(),acc:0,broke:0,brk:0});
    ui.startStudy=false;
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
    render();
    toast('Focus session started for '+plab(tk)+'!');
    return;
  }
  if(a.indexOf('hw')===0){hwAct(a,d,P);return;}
  if(a.indexOf('rp')===0){rpAct(a,d,P);return;}
  if(a.indexOf('qr')===0){qrAct(a,d,P);return;}
  if(a.indexOf('icq')===0){icqAct(a,d);return;}
  if(a==='icmore'){ui.annN=(ui.annN||12)+12;renderKeep();return;}
  if(a.indexOf('gd')===0){gdAct(a,d,P);return;}
  if(a.indexOf('clc')===0){clcAct(a);return;}
  if(a.indexOf('nt')===0&&a.length>2&&a!=='ntab'){ntAct(a,d,P);return;}
  if(a.indexOf('yt')===0){ytAct(a,d);return;}
  if(a==='xdadd'||a==='xddel'){xdAct(a,d,P);return;}
  if(a==='accstop'){try{speechSynthesis.cancel();}catch(e){}return;}
  if(a.indexOf('pt')===0&&a!=='ptab'){ptAct(a,d,P);return;}
  if(a==='exdl'||a==='expr'){exAct(a,d,P);return;}
  if(a==='stab'){ui.stab=d.s;render();window.scrollTo(0,0);return;}
  if(a==='pstab'){ui.ptab=d.s;render();window.scrollTo(0,0);return;}
  if(a==='menu'){ui.menu=true;render();return;}
  if(a==='menuoff'){ui.menu=false;render();return;}
  if(a==='logsession'){
    var curP=cur();
    if(curP){
      var defK=Object.keys(curP.papers)[0]||'';
      ui.modal={type:'session',k:defK,min:60,ch:''};
      render();
    }
    return;
  }
  if(a==='logblock'){
    var curP=cur();
    if(curP&&d&&d.k){
      ui.modal={type:'session',k:d.k,min:Number(d.m)||45,ch:''};
      render();
    }
    return;
  }
  if(a==='tab'){navHid=false;ui.menu=false;ui.tab=d.t;if(d.t==='settings'&&d.s)ui.stab=d.s;render();window.scrollTo(0,0);if(d.t==='partner'&&cloud.user)refreshPartner();return;}
  if(a==='aiask'){aiAsk(P);return;}
  if(a==='applysyl'){var rr=applySyl(P);commit();toast(rr.added+' added'+(rr.removed?', '+rr.removed+' removed':'')+(rr.flagged?', '+rr.flagged+' marked removed':''));return;}
  if(a==='skipsyl'){P.sylVer=SYLVER;commit();return;}
  if(a==='useicai'){var ic=icaiStart(P.level,P.groups,aLabel(aIdx(parse(P.examDate))));if(ic){P.examDate=ic;P.dateAuto=true;commit();toast('ICAI date set');}return;}
  if(a==='tipsoff'){S.tipsOff=true;save();render();return;}
  if(a==='tmstart'){var tk=readv('tm-k'),tc=readv('tm-ch');if(!tk)return;tmSave({sid:String(Date.now())+Math.random().toString(36).slice(2,6),pid:P.id,k:tk,ch:tc,t0:Date.now(),s0:Date.now(),acc:0,broke:0,brk:0});try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}render();return;}
  if(a==='tmresume'){var t9=tmGet();if(t9){t9.t0=Date.now();t9.paused=false;delete t9.manual;delete t9.rest;tmSave(t9);render();}return;}
  if(a==='tmpause'){var tp=tmGet();if(tp&&tp.t0){tp.acc=(tp.acc||0)+Math.max(0,Date.now()-tp.t0);tp.t0=0;tp.paused=true;tp.manual=true;tmSave(tp);render();}return;}
  if(a==='brkstart'){var tb=tmGet();if(tb){tb.brk=Math.max(tb.brk||0,tb.prompt||1);delete tb.prompt;if(tb.t0){tb.acc=(tb.acc||0)+Math.max(0,Date.now()-tb.t0);tb.t0=0;}tb.paused=true;tb.manual=true;tb.rest=Date.now()+120000;tmSave(tb);render();}return;}
  if(a==='brkskip'){var ts=tmGet();if(ts){ts.brk=Math.max(ts.brk||0,ts.prompt||1);delete ts.prompt;tmSave(ts);render();}return;}
  if(a==='tmcancel'){if(confirm('Discard this timer?')){tmSave(null);render();}return;}
  if(a==='tmstop'){var tt=tmGet();if(!tt)return;var mins=Math.max(5,Math.round(tmMs(tt)/60000));tmSave(null);ui.modal={type:'session',k:tt.k,min:mins,ch:tt.ch||'',timer:true,broke:tt.broke||0,s0:tt.s0||0};render();return;}
  if(a==='icsdl'){
    var txt=icsText(timeVal('rm-time')||'06:30',location.href.split('#')[0]);
    try{var bl=new Blob([txt],{type:'text/calendar'}),u=URL.createObjectURL(bl),lk=document.createElement('a');lk.href=u;lk.download='studyos-reminder.ics';document.body.appendChild(lk);lk.click();lk.remove();setTimeout(function(){URL.revokeObjectURL(u);},2000);toast('Reminder file downloaded. Open it to add to your calendar.');}catch(e){toast('Could not create the file');}
    return;
  }
  if(a==='wkproof'){proofSave(P);return;}
  if(a==='wkshare'||a==='shareapp'){
    var tx=a==='wkshare'?weekText(P):'Studify: free study planner for CA, CS, CMA, UPSC / Govt exams, NEET / JEE, College and School (Class 9 to 12). Study timer, partner, past papers, revision plan. Open: '+siteUrl();
    shareOut(tx);
    return;
  }
  if(a==='compact'){S.compact=!S.compact;save();render();window.scrollTo(0,0);return;}
  if(a==='focusstart'){
    if(tmGet()){toast('A timer is already running');return;}
    tmSave({sid:String(Date.now())+Math.random().toString(36).slice(2,6),pid:P.id,k:d.k,ch:d.c||'',t0:Date.now(),acc:0,broke:0,brk:0});try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
    render();window.scrollTo(0,0);return;
  }
  if(a==='wkopen'){P.wkSeen=iso(weekStart(today()));ui.tab='log';commit();window.scrollTo(0,0);return;}
  if(a==='simstart'){
    var sk=readv('sim-k'),sd=Number(readv('sim-dur')),sq=simParse(readv('sim-qs'));
    if(!sk||!(sd>=20&&sd<=300)||sq.length<1){toast('Check the paper, the minutes (20 to 300) and the marks list');return;}
    var n0=Date.now();P.sim={k:sk,dur:sd,qs:sq.map(function(m){return {m:m};}),t0:n0,qt:n0,qi:0,used:[],w:[]};ui.simFin=false;
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
    commit();return;
  }
  if(a==='simnext'||a==='simend'){
    var sm=P.sim;if(!sm)return;
    sm.used[sm.qi]=Math.round((Date.now()-sm.qt)/1000);
    if(a==='simnext'&&sm.qi<sm.qs.length-1){sm.qi++;sm.qt=Date.now();commit();return;}
    ui.simFin=true;commit();return;
  }
  if(a==='simcancel'){if(confirm('Discard this paper?')){P.sim=null;ui.simFin=false;commit();}return;}
  if(a==='simsave'){
    var sv=P.sim;if(!sv)return;
    var bd=simBudgets(sv),over=[];
    sv.qs.forEach(function(q,i){if((sv.used[i]||0)>bd[i]+60)over.push(i+1);});
    var tmin=Math.round((Date.now()-sv.t0)/60000);
    P.sims=P.sims||[];P.sims.push({id:uid(),date:iso(today()),k:sv.k,dur:sv.dur,min:tmin,qs:sv.qs.map(function(q,i){return {m:q.m,b:bd[i],u:sv.used[i]||0};})});
    var scv=readv('sim-score'),mxv=Number(readv('sim-max'))||sv.qs.reduce(function(t,q){return t+q.m;},0);
    if(scv!==''&&Number(scv)>=0&&Number(scv)<=mxv)P.mocks.push({id:uid(),paper:sv.k,date:iso(today()),score:Number(scv),max:mxv});
    if(tmin>=5)P.sessions.push({id:uid(),date:iso(today()),paper:sv.k,min:Math.min(720,tmin),rating:0,mistakes:'',pending:'',chapter:'Timed paper',timer:false,t0:sv.t0,t1:Date.now()});
    P.sim=null;ui.simFin=false;
    ui.modal={type:'msg',title:'Paper saved',body:over.length?('Over time on question(s): '+over.join(', ')+'. Practise these with a limit.'):'You kept time on every question.'};
    commit();return;
  }
  if(a==='kalset'){
    var hv=Number(readv('kg-'+d.l));
    if(!(hv>=1&&hv<=16)){toast('Choose 1 to 16 hours');return;}
    guard(cloud.client.from('shared_goals').insert({link_id:d.l,title:'Daily goal: '+r1(hv)+' h',kind:'hours',target:hv,start_date:tmrIso(),end_date:tmrIso()}).then(function(r){
      if(r.error)throw r.error;toast('Goal set for tomorrow');return updateMyProgress().then(refreshPartner);
    }));return;
  }
  if(a==='baksnooze'){S.bakSnooze=iso(addDays(today(),3));save();render();return;}
  if(a==='exportshare'){
    try{
      S.lastBackup=iso(today());save();
      var fl=new File([JSON.stringify(S,null,1)],'studyos-backup-'+iso(today())+'.json',{type:'application/json'});
      if(navigator.canShare&&navigator.canShare({files:[fl]})){navigator.share({files:[fl],title:'Studify CA backup'}).then(function(){render();},function(){});return;}
    }catch(e){}
    act('export',d);return;
  }
  if(a==='installapp'){var ie=ui.inst;ui.inst=null;try{ie.prompt();}catch(e){}render();return;}
  if(a==='bugcopy'){
    var er='';try{er=localStorage.getItem(ERRK)||'';}catch(e){}
    var rt='Studify CA App v1\nLanguage: '+getLang()+'\nOnline: '+navigator.onLine+'\nProfiles: '+S.profiles.length+'\nCloud: '+cloud.state+'\nBrowser: '+navigator.userAgent+'\nRecent errors: '+(er||'none');
    if(navigator.clipboard){navigator.clipboard.writeText(rt).then(function(){toast('Copied. Send it with a screenshot.');},function(){prompt('Copy this:',rt);});}else prompt('Copy this:',rt);
    return;
  }
  if(a==='pdfdl'){
    var pth=d&&d.p;if(!pth||!cloud.client)return;
    var fnm=String((d&&d.n)||'paper').replace(/[^A-Za-z0-9._-]+/g,'-')+'.pdf';
    cloud.client.storage.from('papers').createSignedUrl(pth,120,{download:fnm}).then(function(r){
      if(r.error||!r.data||!r.data.signedUrl){toast('Could not open the file');return;}
      var lk=document.createElement('a');lk.href=r.data.signedUrl;lk.rel='noopener';lk.download=fnm;document.body.appendChild(lk);lk.click();document.body.removeChild(lk);
    }).catch(function(){toast('Could not open the file');});
    return;
  }
  if(a==='adadd'){
    var em=readv('ad-email').trim();if(!em){toast('Type their email');return;}
    cloud.client.rpc('admin_add',{p_email:em}).then(async function(r){toast(r.error?'Failed':(r.data==='ok'?'Admin added':String(r.data)));await loadAdmin();}).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='adrm'){
    var u1=d&&d.u;if(!u1)return;
    cloud.client.rpc('admin_remove',{p_user:u1}).then(async function(r){toast(r.error?'Failed':(r.data==='ok'?'Admin removed':String(r.data)));await loadAdmin();}).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='aplib'){
    if(!cloud.client||!cloud.user||!cloud.isAdmin){toast('Admin only');return;}
    var lk0=(document.getElementById('ap-key')||{}).value||'',lkind=(document.getElementById('ap-kind')||{}).value||'PYQ',lat=readv('ap-att').trim(),ltt=readv('ap-title').trim();
    ui.apK=lk0;ui.apKind=lkind;ui.apAtt=lat;ui.apTitle=ltt;
    if(!PAPERS[lk0]){toast('Choose the paper');return;}
    if(!lat){toast('Write the attempt, for example May 2025');return;}
    var lfi=document.getElementById('ap-file'),lfl=lfi&&lfi.files?Array.prototype.slice.call(lfi.files):[];
    var lv0=libFilesOk(lfl);if(lv0){toast(lv0);return;}
    ui.apBusy=true;ui.apErr='';render();
    libUploadAll(lfl,lk0,lkind,lat,ltt).then(async function(){toast('Added to the library');ui.apAtt='';ui.apTitle='';await loadPdfs();}).catch(function(e){ui.apErr=(e&&e.message)||'Upload failed';}).then(function(){ui.apBusy=false;render();});
    return;
  }
  if(a==='apfdel'){
    var f0=d&&d.id,fp=d&&d.p;if(!f0||!fp||!cloud.client)return;
    cloud.client.storage.from('papers').remove([fp]).then(function(r0){
      if(r0.error)throw new Error('Could not delete the file');
      return cloud.client.rpc('admin_delete_file',{p_id:f0});
    }).then(async function(r){toast(r.error?'Failed':'Deleted');await loadPdfs();}).catch(function(e){toast((e&&e.message)||'Failed');}).then(function(){render();});
    return;
  }
  if(a==='delacct'){
    if(!cloud.client||!cloud.user)return;
    if(readv('del-confirm').trim()!=='DELETE'){ui.delMsg='Type DELETE in capital letters to confirm.';render();return;}
    ui.delMsg='';
    cloud.client.rpc('delete_my_account').then(function(r){
      if(r.error){ui.delMsg='Could not delete. Has the v1 SQL been run?';return;}
      if(r.data!=='ok'){ui.delMsg=String(r.data||'Could not delete');return;}
      try{cloud.client.auth.signOut().catch(function(){});}catch(e){}
      cloud.user=null;cloud.links=[];cloud.partner=null;cloud.psums={};cloud.isAdmin=false;cloud.isOwner=false;cloud.icai=null;cloud.icaiLoaded=false;cloud.lib=null;ui.libTried=false;cloud.state='out';
      toast('Your account and cloud data were deleted');
    }).catch(function(){ui.delMsg='Could not delete. Try again.';}).then(function(){render();});
    return;
  }
  if(a==='dellocal'){
    if(!window.confirm('Delete ALL data saved on this device? This cannot be undone.'))return;
    try{localStorage.removeItem(KEY);}catch(e){}
    S={v:1,active:null,profiles:[]};save();ui.tab='today';toast('Deleted from this device');render();return;
  }
  if(a==='fbsend'){
    if(!cloud.client||!cloud.user)return;
    var fk=(document.getElementById('fb-kind')||{}).value||'other',fm=readv('fb-msg').trim();
    ui.fbKind=fk;ui.fbMsg=fm;
    if(fm.length<5){toast('Write a few words first');return;}
    ui.fbBusy=true;render();
    cloud.client.rpc('send_feedback',{p_kind:fk,p_msg:fm,p_ver:'v1.1'}).then(function(r){
      if(r.error)toast('Could not send. Has the v1 SQL been run?');
      else if(r.data==='ok'){ui.fbMsg='';toast('Thank you! We read every message.');}
      else toast(String(r.data||'Could not send'));
    }).catch(function(){toast('Could not send');}).then(function(){ui.fbBusy=false;render();});
    return;
  }
  if(a==='fbdone'||a==='fbdel'){
    var fid=d&&d.id;if(!fid||!cloud.client)return;
    cloud.client.rpc('admin_feedback_action',{p_id:fid,p_action:a==='fbdone'?'done':'delete'}).then(async function(r){toast(r.error?'Failed':'OK');await loadAdmin();}).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='bkprompt'){
    var bl=(document.getElementById('bk-lv')||{}).value||'inter';ui.bkLv=bl;
    var bt=bulkPrompt(bl);if(!bt)return;
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(bt).then(function(){toast('Prompt copied. Paste it in ChatGPT with your PDFs.');},function(){prompt('Copy this prompt:',bt);});}else prompt('Copy this prompt:',bt);
    return;
  }
  if(a==='bkno'){ui.bk=null;ui.bkFiles=null;ui.bkErr='';ui.bkRes=null;render();return;}
  if(a==='bkload'){
    if(!cloud.isAdmin){toast('Admin only');return;}
    ui.bkLv=(document.getElementById('bk-lv')||{}).value||ui.bkLv;var blc=document.getElementById('bk-lib');ui.bkLib=blc?blc.checked:true;
    var jf=document.getElementById('bk-jfile'),jfile=jf&&jf.files&&jf.files[0],pf0=document.getElementById('bk-pdfs'),pfl=pf0&&pf0.files?Array.prototype.slice.call(pf0.files):[];
    var tx=readv('bk-json');
    var go=function(text){
      var r=bulkParse(text);
      if(r.err){ui.bkErr=r.err;render();return;}
      ui.bkErr='';ui.bkRes=null;
      var cur=(ui.bk&&ui.bk.items)||[],seen={};cur.forEach(function(x){seen[bulkKey(x)]=1;});
      r.items.forEach(function(x){if(seen[bulkKey(x)]){cur=cur.filter(function(y){return bulkKey(y)!==bulkKey(x);});}cur.push(x);});
      ui.bk={items:cur,bad:r.bad};
      var old=ui.bkFiles||[],names={};old.forEach(function(f){names[f.name.toLowerCase()]=1;});
      pfl.forEach(function(f){if(!names[f.name.toLowerCase()]){old.push(f);names[f.name.toLowerCase()]=1;}});
      ui.bkFiles=old.slice(0,80);
      render();
    };
    if(jfile){
      if(jfile.size>1500000){ui.bkErr='The JSON file is too big (max 1.5 MB).';render();return;}
      var fr=new FileReader();fr.onload=function(){go(String(fr.result||''));};fr.onerror=function(){ui.bkErr='The file could not be read';render();};fr.readAsText(jfile);
    }else go(tx);
    return;
  }
  if(a==='bksave'){
    var bk=ui.bk;if(!bk||!cloud.client||!cloud.isAdmin||ui.bkBusy)return;
    var todo=bk.items.filter(function(x){return !x.err;});
    if(!todo.length){toast('Nothing to save');return;}
    ui.bkBusy=true;ui.bkProg='Saving 0/'+todo.length;render();
    var res={saved:0,files:0,errors:[]},fmap={};(ui.bkFiles||[]).forEach(function(f){fmap[f.name.toLowerCase()]=f;});
    var lib=(cloud.lib&&cloud.lib.items)||[],p=Promise.resolve();
    todo.forEach(function(x,i){
      p=p.then(async function(){
        ui.bkProg='Saving '+(i+1)+'/'+todo.length;renderKeep();
        var tag=x.k+' '+x.kind+' '+x.att;
        if(Object.keys(x.marks).length){
          var r=await cloud.client.rpc('admin_save_paper',{p_key:x.k,p_kind:x.kind,p_attempt:x.att,p_marks:x.marks});
          if(r.error||r.data!=='ok'){res.errors.push(tag+': '+(r.error?'could not save':r.data));return;}
          res.saved++;
        }
        var f=x.file?fmap[x.file.toLowerCase()]:null;
        if(f&&ui.bkLib!==false){
          if(f.type!=='application/pdf'){res.errors.push(tag+': '+f.name+' is not a PDF');return;}
          if(f.size>10485760){res.errors.push(tag+': '+f.name+' is over 10 MB');return;}
          if(lib.some(function(l){return l.key===x.k&&l.kind===x.kind&&String(l.attempt).toLowerCase()===x.att.toLowerCase()&&(l.title||'')===x.title;})){return;}
          try{await libUpload(f,x.k,x.kind,x.att,x.title);res.files++;}catch(e){res.errors.push(tag+': PDF failed ('+((e&&e.message)||'error')+')');}
        }
      });
    });
    p.catch(function(e){res.errors.push((e&&e.message)||'error');}).then(async function(){
      ui.bkBusy=false;ui.bkProg='';ui.bk=null;ui.bkFiles=null;ui.bkRes=res;
      await loadAdmin();await fetchRemote();render();
    });
    return;
  }
  if(a==='idedit'){ui.idEdit=true;ui.idMsg='';render();return;}
  if(a==='idsave'){
    var rg=regNorm(readv('id-reg')),nm=readv('id-name').trim();
    ui.idReg=rg;ui.idName=nm;
    var cfg=activeIdConfig();
    if(!cfg.validate(rg)){ui.idMsg=cfg.formatHint;render();return;}
    var cidS=(courseOf(cur())||{}).id||ui.course||'ca';
    cloud.client.rpc('set_icai_id',{p_reg:rg,p_name:nm,p_course:cidS}).then(function(r){
      if(r.error&&cidS!=='ca'&&/p_course|function|schema cache/i.test(String(r.error.message||'')))return cloud.client.rpc('set_icai_id',{p_reg:rg,p_name:nm});
      return r;
    }).then(async function(r){
      if(r.error){ui.idMsg='Could not save. Has the v11 SQL been run?';}
      else if(r.data!=='ok'){ui.idMsg=String(r.data||'Could not save');}
      else{ui.idMsg='';ui.idEdit=false;ui.idReg='';ui.idName='';await loadIcai();toast('Saved');}
    }).catch(function(){ui.idMsg='Could not save';}).then(function(){render();});
    return;
  }
  if(a==='idok'||a==='idno'){
    var u0=d&&d.u;if(!u0)return;
    cloud.client.rpc('admin_id_action',{p_user:u0,p_action:a==='idok'?'verify':'reject'}).then(async function(r){
      toast(r.error?'Failed':(r.data==='ok'?(a==='idok'?'Verified':'Rejected'):String(r.data)));await loadAdmin();
    }).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='apread'){
    if(!cloud.client||!cloud.user||!cloud.isAdmin){toast('Admin only');return;}
    var ak=(document.getElementById('ap-key')||{}).value||'',akind=(document.getElementById('ap-kind')||{}).value||'PYQ',aat=readv('ap-att').trim();
    ui.apK=ak;ui.apKind=akind;ui.apAtt=aat;ui.apTitle=readv('ap-title').trim();var alc=document.getElementById('ap-lib');ui.apLib=alc?alc.checked:true;
    if(!PAPERS[ak]){toast('Choose the paper');return;}
    if(!aat){toast('Write the attempt, for example May 2025');return;}
    var afi=document.getElementById('ap-file'),afl=afi&&afi.files?Array.prototype.slice.call(afi.files):[];
    var av=pywFilesOk(afl);if(av){toast(av);return;}
    ui.apFiles=afl;
    var ach=starter(ak);
    ui.apBusy=true;ui.apErr='';ui.apSug=null;render();
    Promise.all(afl.map(pywB64)).then(function(fs){
      return cloud.client.functions.invoke('paper-read',{body:{paper:PAPERS[ak].n,chapters:ach.map(function(c){return c.name.slice(0,110);}),files:fs}});
    }).then(async function(r){
      if(r.error){var msg='The file reader is not reachable. Has paper-read been deployed?';try{if(r.error.context&&r.error.context.json){var jj=await r.error.context.json();if(jj&&jj.error)msg=jj.error;}}catch(e){}throw new Error(msg);}
      if(r.data&&r.data.error)throw new Error(r.data.error);
      var am=pywParse(r.data&&r.data.answer,ach.length);
      if(!am)throw new Error('The file could not be read properly. Try a clearer file.');
      ui.apSug={k:ak,kind:akind,att:aat,title:ui.apTitle||'',rows:Object.keys(am).map(function(i){return {n:ach[Number(i)-1].name,m:am[i]};}).sort(function(x,y){return y.m-x.m;})};
    }).catch(function(e){ui.apErr=(e&&e.message)||'Something went wrong';}).then(function(){ui.apBusy=false;render();});
    return;
  }
  if(a==='apno'){ui.apSug=null;ui.apErr='';render();return;}
  if(a==='apsave'){
    var sg=ui.apSug;if(!sg||!cloud.client)return;
    var mk={};sg.rows.forEach(function(r){var v=Number(r.m);if(v>0)mk[r.n]=Math.round(v*10)/10;});
    cloud.client.rpc('admin_save_paper',{p_key:sg.k,p_kind:sg.kind,p_attempt:sg.att,p_marks:mk}).then(async function(r){
      if(r.error){toast('Could not save. Has the v11 SQL been run?');return;}
      if(r.data!=='ok'){toast(String(r.data));return;}
      var pdfs=(ui.apFiles||[]).filter(function(f){return f.type==='application/pdf';}),msg='Saved for everyone';
      if(ui.apLib!==false&&pdfs.length){try{await libUploadAll(pdfs,sg.k,sg.kind,sg.att,sg.title||'');msg='Marks saved and PDF added to the library';}catch(e){msg='Marks saved, but the PDF upload failed: '+((e&&e.message)||'try again');}}
      ui.apSug=null;ui.apAtt='';ui.apTitle='';ui.apFiles=null;toast(msg);await loadAdmin();await fetchRemote();
    }).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='apdel'){
    var id0=d&&d.id;if(!id0||!cloud.client)return;
    cloud.client.rpc('admin_delete_paper',{p_id:id0}).then(async function(r){toast(r.error?'Failed':'Deleted');await loadAdmin();await fetchRemote();}).catch(function(){toast('Failed');}).then(function(){render();});
    return;
  }
  if(a==='lb'){loadLB();return;}
  if(a==='lb2'){loadLB2();return;}
  if(a==='lbp'){ui.lbp=d.lp;loadLB2();return;}
  if(a==='lbs'){ui.lbs=d.ls;loadLB2();return;}
  if(a==='lbjoin'){var nk=readv('lb-nick');ui.lbNick=nk;rpc('lb_join',{p_nick:nk,p_on:true}).then(function(r){if(r==='ok'){toast('Joined the leaderboard');loadLB2();}else toast(r==='bad_nick'?'Nickname must be 2 to 20 characters':'Could not join');}).catch(function(){toast('Could not join. The leaderboard may not be set up yet.');});return;}
  if(a==='lbleave'){rpc('lb_join',{p_nick:'',p_on:false}).then(function(){toast('You left the leaderboard');cloud.lb2={joined:false};render();}).catch(function(){toast('Failed. Try again.');});return;}
  if(a==='lbfind'){var me0=document.getElementById('lb-me');if(me0)me0.scrollIntoView({behavior:'smooth',block:'center'});else toast('You are below the top 50. Your rank is shown above.');return;}
  if(a==='refload'){loadRef();return;}
  if(a==='refgo'){var rc=readv('ref-in').trim().toUpperCase();if(!rc){toast('Type the code');return;}rpc('ref_redeem',{p_code:rc}).then(function(r){var m={ok:'Done. 7 days credited to both of you',bad:'That code does not exist',self:'You cannot use your own code',used:'You already used a code',full:'That code has reached its limit'};toast(m[r]||'Could not apply');try{if(r==='ok')localStorage.removeItem('studify_ref');}catch(e){}loadRef();}).catch(function(){toast('Could not apply. Try again.');});return;}
  if(a==='refshare'){var R0=cloud.ref;if(!R0||!R0.code)return;var lk0=siteUrl()+'?ref='+R0.code,tx0='Study with me on Studify CA. Use my code '+R0.code+' and we both get 7 days premium: '+lk0;
    shareOut(tx0,'Copied. Paste it in WhatsApp');return;}
  if(a==='blset'){var bm=readv('bl-mail').trim();if(!bm){toast('Type your partner email');return;}guard(rpc('buddy_lock_set',{p_buddy_email:bm}).then(function(){return blSync();}).then(function(){toast('Buddy Lock is on. Your partner can see the code in their Partner tab.');render();}));return;}
  if(a==='blopen'){var bc2=readv('bl-code').trim();guard(rpc('buddy_lock_unlock',{p_code:bc2}).then(function(ok){if(!ok){toast('Wrong code');return;}return blSync().then(function(){toast('Lock removed');render();});}));return;}
  if(a==='blrel'){guard(rpc('buddy_lock_release',{p_owner_email:d.e}).then(function(){return blSync();}).then(function(){toast('Released');render();}));return;}
  if(a==='theme'){var t=theme()==='dark'?'light':'dark';try{localStorage.setItem(TKEY,t);}catch(e){}render();return;}
  if(a==='pushon'){guard(pushEnable().then(function(){render();toast('Notifications on');}));return;}
  if(a==='pushoff'){guard(pushDisable().then(function(){render();toast('Notifications off');}));return;}
  if(a==='retrycloud'){cloud.state='loading';render();window.studifyLoadCloud();return;}
  if(a==='google'){googleSignIn();return;}
  if(a==='anbattery'){try{StudifyAndroid.openBatterySettings();}catch(e){}return;}
  if(a==='antest'){try{StudifyAndroid.notify('Studify CA test','Notifications are working on this phone.');toast('Test sent. Pull down your notification bar.');}catch(e){toast('Could not send');}return;}
  if(a==='annotif'){try{StudifyAndroid.requestNotifications();}catch(e){}return;}
  if(a==='anusage'){try{StudifyAndroid.openUsageSettings();toast('Find Studify CA in the list and turn it ON');}catch(e){}return;}
  if(a==='anoverlay'){try{StudifyAndroid.openOverlaySettings();toast('Turn ON "Allow display over other apps"');}catch(e){}return;}
  if(a==='anapps'){try{ui.natApps=JSON.parse(StudifyAndroid.listApps()).sort(function(x,y){return x.name.localeCompare(y.name);});}catch(e){ui.natApps=[];}renderKeep();return;}
  if(a==='antog'){try{var bl=JSON.parse(StudifyAndroid.getAllowed()),bi=bl.indexOf(d.p);if(bi>=0)bl.splice(bi,1);else bl.push(d.p);StudifyAndroid.setAllowed(JSON.stringify(bl));}catch(e){}renderKeep();return;}
  if(a==='anstart'){try{var r=StudifyAndroid.startBlock();if(r==='usage')toast('First allow usage access (button 1)');else if(r==='overlay')toast('First allow display over apps (button 2)');else toast('Focus is ON');}catch(e){}renderKeep();return;}
  if(a==='anstop'){try{StudifyAndroid.stopBlock();}catch(e){}toast('Focus is OFF');renderKeep();return;}
  if(a==='dsktest'){
    try{if(DSK&&DSK.notify){DSK.notify('Studify CA test','Notifications are working on this computer.');toast('Test sent. Look at the bottom-right of your screen.');}else toast('Notifications are not available in this app version. Update the Windows app.');}catch(e){toast('Could not send: '+((e&&e.message)||e));}
    return;
  }
  if(a==='pushtest'){
    guard(cloud.client.functions.invoke('send-push',{body:{test:true}}).then(async function(r){
      if(r.error){var msg='The notification function is not reachable. Deploy send-push first.';try{if(r.error.context&&r.error.context.json){var jj=await r.error.context.json();if(jj&&jj.error)msg=jj.error;}}catch(e){}throw new Error(msg);}
      toast((r.data&&(r.data.message||r.data.error))||'Sent');
    }));return;
  }
  if(a==='nudgesend'){var msg9=readv('nd-'+d.l);guard(rpc('send_nudge',{p_link:d.l,p_msg:msg9}).then(function(m){toast(m);}));return;}
  if(a==='nudgeseen'){guard(rpc('mark_nudges_seen',{}).then(function(){cloud.nudges=[];render();}));return;}
  if(a==='gpcreate'){var gn=readv('gp-name').trim();if(!gn){toast('Type a group name');return;}guard(rpc('create_group',{p_name:gn}).then(function(r){toast('Group created. Code: '+r.code);ui.gform='';return refreshPartner().then(function(){gcOpen(r.id);});}));return;}
  if(a==='gpjoin'){var gc=readv('gp-code').trim();if(!gc){toast('Type the group code');return;}guard(rpc('join_group',{p_code:gc}).then(function(m){toast(m);ui.gform='';return refreshPartner();}));return;}
  if(a==='gpleave'){if(confirm('Leave this group?'))guard(rpc('leave_group',{p_group:d.id}).then(function(m){toast(m);gcClose();return refreshPartner();}));return;}
  if(a==='dlhide'){try{localStorage.setItem('ca_studyos_dlhide','1');}catch(e){}render();return;}
  if(a==='gformtog'){ui.gform=ui.gform===d.f?'':d.f;render();return;}
  if(a==='gopen'){gcOpen(d.id);return;}
  if(a==='gcclose'){if(history.state&&history.state.gc)history.back();else gcClose();return;}
  if(a==='gcinfo'){gcToggleInfo();return;}
  if(a==='gcsel'){GC.sel=GC.sel===d.id?'':d.id;gcRender(false);return;}
  if(a==='gcsend'){gcSend();return;}
  if(a==='gcnoop')return;
  if(a==='gmadm'){guard(rpc('set_group_admin',{p_group:GC.id,p_user:d.u,p_admin:d.v==='1'}).then(function(m){toast(m);return gcInfoLoad();}));return;}
  if(a==='gmrm'){if(confirm('Remove '+(d.n||'this person')+' from the group?'))guard(rpc('remove_member',{p_group:GC.id,p_user:d.u}).then(function(m){toast(m);return Promise.all([gcInfoLoad(),refreshPartner()]);}));return;}
  if(a==='gdelgrp'){if(confirm('Delete this group for everyone? This cannot be undone.'))guard(rpc('delete_group',{p_group:GC.id}).then(function(m){toast(m);gcClose();return refreshPartner();}));return;}
  if(a==='grename'){var rn=readv('gc-rn').trim();if(!rn){toast('Type a group name');return;}guard(rpc('rename_group',{p_group:GC.id,p_name:rn}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='anncok'){try{localStorage.setItem('ca_studyos_annc',ANNC?ANNC.id:'');}catch(e){}render();return;}
  if(a==='annset'){guard(rpc('admin_set_announce',{p_text:readv('an-text')}).then(function(m){toast(m);return fetchRemote();}));return;}
  if(a==='ginvite'){var gw=readv('gi-'+d.id).trim();if(!gw){toast('Type an email or an ICAI registration number');return;}guard(rpc('invite_to_group',{p_group:d.id,p_who:gw}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='ginvok'){guard(rpc('accept_group_invite',{p_id:d.id}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='ginvno'){guard(rpc('decline_group_invite',{p_id:d.id}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='pmsend'){var pb=readv('pm-'+d.id).trim();if(!pb){toast('Write a message first');return;}guard(rpc('post_message',{p_group:d.id,p_body:pb}).then(function(){return refreshPartner();}));return;}
  if(a==='pmdel'){if(confirm('Remove this message?'))guard(rpc('delete_post',{p_id:d.id}).then(function(){GC.sel='';GC.sig='';if(GC.id)return gcFetch(true);return refreshPartner();}));return;}
  if(a==='gprefresh'){guard(refreshPartner().then(function(){toast('Updated');}));return;}
  if(a==='ssstart'){var st=readv('ss-t-'+d.id).trim();if(!st){toast('Type what you are studying');return;}guard(rpc('start_session',{p_group:d.id,p_topic:st,p_minutes:parseInt(readv('ss-m-'+d.id),10)||60}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='ssend'){guard(rpc('end_session',{p_group:d.id}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='chcreate'){var ct=readv('ch-t-'+d.id).trim(),chh=parseFloat(readv('ch-h-'+d.id));if(!ct){toast('Type a challenge name');return;}if(!(chh>=1&&chh<=500)){toast('Hours must be 1 to 500');return;}guard(rpc('create_challenge',{p_group:d.id,p_title:ct,p_hours:chh,p_days:parseInt(readv('ch-d-'+d.id),10)||7}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='chdel'){if(confirm('Remove this challenge for everyone in the group?'))guard(rpc('delete_challenge',{p_id:d.id}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='rsadd'){var rt=readv('rs-t-'+d.id).trim(),ru=readv('rs-u-'+d.id).trim();if(!rt||!ru){toast('Add a title and a link');return;}if(!/^https:\/\//i.test(ru)){toast('The link must start with https://');return;}guard(rpc('add_resource',{p_group:d.id,p_title:rt,p_url:ru,p_note:readv('rs-n-'+d.id).trim()}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='rsdel'){if(confirm('Remove this link?'))guard(rpc('delete_resource',{p_id:d.id}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(a==='gpcopy'){try{navigator.clipboard.writeText(d.code).then(function(){toast('Code copied');},function(){toast('Copy this: '+d.code);});}catch(e){toast('Copy this: '+d.code);}return;}
  if(a==='lang'){var cl=getLang(),nl=cl==='en'?'hg':(cl==='hg'?'hi':'en');try{localStorage.setItem(LANGK,nl);}catch(e){}render();toast({en:'English',hg:'Hinglish',hi:'हिन्दी'}[nl]);return;}
  if(a==='newprof'){startOnb();render();window.scrollTo(0,0);return;}
  if(a==='cancelonb'){ui.onb=null;render();return;}
  if(a==='mkan'){ui.ma=d.id||null;render();return;}
  if(a==='mksave'){
    var P10=cur(),m10=P10.mocks.filter(function(x){return x.id===d.id;})[0];if(!m10)return;
    var lo={};LOSS_KEYS.forEach(function(k){var v=readv('ml-'+k);if(v!=='')lo[k]=Math.max(0,Number(v)||0);});
    m10.loss=lo;var mn=Number(readv('ml-mins'));if(mn>0)m10.mins=mn;ui.ma=null;commit();toast('Saved');return;
  }
  if(a==='lightday'){var P11=cur();P11.lightDay=iso(today());commit();toast('Light day set: half the hours today');return;}
  if(a==='burnhide'){var P12=cur();P12.burnHide=iso(today());commit();return;}
  if(a==='lkadd'){
    var P13=cur(),u=readv('lk-u').trim(),tt=readv('lk-t').trim();
    if(!/^https?:\/\/[^\s]+$/i.test(u)){toast('Enter a link that starts with https://');return;}
    if(!tt)tt=u.slice(0,40);
    P13.links=P13.links||[];P13.links.push({id:uid(),k:readv('lk-k'),title:tt.slice(0,80),url:u.slice(0,500)});commit();toast('Link saved');return;
  }
  if(a==='lkdel'){var P14=cur();P14.links=(P14.links||[]).filter(function(x){return x.id!==d.id;});commit();return;}
  if(a==='fcadd'){
    var P15=cur(),f=readv('fc-f').trim(),bk=readv('fc-b').trim();if(!f||!bk){toast('Fill both the front and the back');return;}
    P15.cards=P15.cards||[];P15.cards.push({id:uid(),k:readv('fc-k'),front:f.slice(0,200),back:bk.slice(0,600),box:0,due:iso(today())});commit();toast('Card saved');return;
  }
  if(a==='fcpaste'){
    var P19=cur(),tx=readv('fc-paste'),kk2=readv('fc-k'),n19=0;P19.cards=P19.cards||[];
    String(tx).split('\n').forEach(function(ln){if(n19>=40)return;ln=ln.trim();if(!ln)return;var m=ln.match(/^(.+?)\s*(?:\|\||::|\s[-\u2013\u2014]\s|\t)\s*(.+)$/);if(!m)return;var f=m[1].replace(/^[\s\d.\-*)]+/,'').trim(),bk=m[2].trim();if(f.length<2||bk.length<1)return;if(P19.cards.some(function(c){return c.front===f.slice(0,200);}))return;P19.cards.push({id:uid(),k:kk2,front:f.slice(0,200),back:bk.slice(0,600),box:0,due:iso(today())});n19++;});
    if(!n19){toast('No cards found. Use one line per card: question || answer');return;}
    commit();toast(n19+' card(s) saved');return;
  }
  if(a==='fcdel'){var P16=cur();P16.cards=(P16.cards||[]).filter(function(x){return x.id!==d.id;});commit();return;}
  if(a==='fcshow'){ui.fc={id:d.id,show:true};render();return;}
  if(a==='fcok'||a==='fcno'){
    var P17=cur(),c17=(P17.cards||[]).filter(function(x){return x.id===d.id;})[0];if(!c17)return;
    c17.box=a==='fcok'?Math.min(FC_STEPS.length-1,(c17.box||0)+1):0;
    c17.due=iso(addDays(today(),a==='fcok'?FC_STEPS[c17.box]:1));ui.fc=null;commit();return;
  }
  if(a==='fcai'){
    var P18=cur(),tp=readv('fc-topic').trim(),kk=readv('fc-k');
    if(!tp){toast('Type a topic first');return;}
    if(!cloud.client||!cloud.user){toast('Sign in first (Settings \u2192 Cloud account).');return;}
    guard(cloud.client.functions.invoke('ai-tutor',{body:{mode:'ask',question:'Make exactly 5 revision flash cards for CA students on: '+tp+'. Output only 5 lines. Each line must be: question || answer. No numbering, no extra text.',context:'',material:''}}).then(async function(r){
      if(r.error){var msg='The AI function is not reachable.';try{if(r.error.context&&r.error.context.json){var jj=await r.error.context.json();if(jj&&jj.error)msg=jj.error;}}catch(e){}throw new Error(msg);}
      if(r.data&&r.data.error)throw new Error(r.data.error);
      var lines=String((r.data&&r.data.answer)||'').split('\n'),n=0;P18.cards=P18.cards||[];
      lines.forEach(function(ln){var i=ln.indexOf('||');if(i<2)return;var q=ln.slice(0,i).replace(/^[\s\d.\-*]+/,'').trim(),an=ln.slice(i+2).trim();if(q&&an&&n<5){P18.cards.push({id:uid(),k:kk,front:q.slice(0,200),back:an.slice(0,600),box:0,due:iso(today())});n++;}});
      if(!n)throw new Error('The AI answer could not be read. Add the cards by hand.');
      commit();toast(n+' cards added');
    }));return;
  }
  if(a==='useatt'){var P5=cur();var ix5=Number(d.i),lb5=aLabel(ix5),ic5=icaiStart(P5.level,P5.groups,lb5);P5.examDate=ic5||iso(aDate(ix5));P5.dateAuto=true;commit();toast('Exam attempt set to '+lb5);return;}
  if(a==='setdh'){var P6=cur();P6.dailyHours=Number(d.v);P6.weeklyGoal=Math.round(P6.dailyHours*6);commit();toast('Daily hours set to '+d.v);return;}
  if(a==='misadd'){
    var P7=cur(),tx7=readv('ms-text').trim();if(!tx7){toast('Write the mistake first');return;}
    P7.mis=P7.mis||[];P7.mis.push({id:uid(),k:readv('ms-k'),ch:'',text:tx7.slice(0,400),cause:readv('ms-cause')||'concept',date:iso(today()),due:iso(addDays(today(),MIS_STEPS[0])),step:0,done:false});
    commit();toast('Saved. First retest in '+MIS_STEPS[0]+' days');return;
  }
  if(a==='misok'||a==='miswrong'||a==='misdel'){
    var P8=cur(),m8=(P8.mis||[]).filter(function(x){return x.id===d.id;})[0];if(!m8)return;
    if(a==='misdel'){P8.mis=P8.mis.filter(function(x){return x.id!==d.id;});}
    else if(a==='misok'){m8.step++;if(m8.step>=MIS_STEPS.length){m8.done=true;}else m8.due=iso(addDays(today(),MIS_STEPS[m8.step]));}
    else{m8.step=0;m8.due=iso(addDays(today(),2));}
    commit();return;
  }
  if(a==='pq'){var P9=cur();P9.pq=P9.pq||{};var q9=P9.pq[d.k]=P9.pq[d.k]||{};q9[d.t]=Math.max(0,(q9[d.t]||0)+Number(d.n));commit();return;}
  if(a==='hadd'){
    var hh=histOf(d.where),lv=d.lvl,mk=ui.hf?ui.hf.marks:{},any=false,mm={};
    Object.keys(mk).forEach(function(k){if(typeof mk[k]==='number'&&!isNaN(mk[k])){mm[k]=mk[k];any=true;}});
    if(!any){toast('Enter at least one paper mark');return;}
    var ix=ui.hf.idx;
    hh[lv]=(hh[lv]||[]).filter(function(x){return x.label!==aLabel(ix);});
    hh[lv].push({id:uid(),label:aLabel(ix),date:iso(aDate(ix)),marks:mm});
    ui.hf.marks={};
    if(d.where==='onb')render();else commit();
    return;
  }
  if(a==='hdel'){
    var hd=histOf(d.where);Object.keys(hd).forEach(function(l){hd[l]=hd[l].filter(function(x){return x.id!==d.id;});});
    if(d.where==='onb')render();else commit();
    return;
  }
  if(a==='gradsave'){var P0=cur();if(P0){P0.grad={type:readv('gr-type'),pct:readv('gr-pct')};commit();toast('Saved');}return;}
  if(a==='levelup'){
    var P1=cur();if(!P1)return;var nx=nextLevel(P1.level);if(!nx)return;
    var hist=JSON.parse(JSON.stringify(P1.hist||{}));hist[P1.level]=JSON.parse(JSON.stringify(P1.attempts||[]));
    var idx2=defaultAttemptIdx();
    ui.onb={name:P1.name,level:nx,route:nx==='inter'?'foundation':'passed',gtype:'commerce',gpct:'',hist:hist,confirmInter:nx==='final',fromId:P1.id,g1:true,g2:false,idx:idx2,date:iso(aDate(idx2)),hours:P1.dailyHours,rest:P1.rest};
    onbDate(ui.onb);ui.hf=null;render();window.scrollTo(0,0);return;
  }
  if(a==='createprof'){
    var o=ui.onb;if(!o)return;
    var L=LEVELS[o.level];if(!L)return;
    var groups=[];
    var gks=Object.keys(L.groups);
    if(gks.length===1){
      groups=[gks[0]];
    } else {
      if(o.g1)groups.push('G1');
      if(o.g2)groups.push('G2');
    }
    if(!groups.length){toast('Pick at least one group');return;}
    if(!o.date){toast('Choose the exam date');return;}
    var gt=canStart(o);if(!gt.ok){toast(gt.msg);try{var wbx=document.querySelector('.warnbox');if(wbx)wbx.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}return;}
    var hrs=Number(o.hours);
    if(!(hrs>=1&&hrs<=14)){toast('Daily hours must be between 1 and 14');return;}
    var np=newProfile({name:String(o.name||'').trim(),level:o.level,groups:groups,examDate:o.date,dailyHours:hrs,rest:Number(o.rest),dateAuto:!!o.auto});
    np.prefTime=PTIME[o.ptime]?o.ptime:'';np.hist=o.hist||{};np.route=o.level==='inter'?(o.route==='direct'?'direct':'foundation'):(o.level==='final'?'passed':'start');
    if(o.level==='inter'&&o.route==='direct')np.grad={type:o.gtype,pct:o.gpct};
    if(o.fromId){var op=S.profiles.filter(function(x){return x.id===o.fromId;})[0];if(op){op.archived=true;op.dirty=true;}}
    S.profiles.push(np);S.active=np.id;ui.course=courseOf(np).id;ui.onb=null;ui.tab='today';ui.res=null;commit();toast('Plan created');return;
  }
  if(a==='mclose'){ui.modal=null;render();return;}
  if(a==='msave'){
    readModal();
    var m=ui.modal,chk=document.getElementById('sm-done'),finished=!!(chk&&chk.checked);
    var min=Number(m.min);
    if(!(min>=5&&min<=720)){toast('Enter minutes between 5 and 720');return;}
    var ch=m.ch?getCh(P,m.k,m.ch):null;
    var s={id:uid(),date:iso(today()),paper:m.k,min:min,rating:m.rate?Number(m.rate):0,mistakes:String(m.mis||'').trim(),pending:String(m.pen||'').trim(),chapter:ch?ch.name:'',timer:!!m.timer,t1:Date.now(),t0:(m.s0&&m.s0<Date.now())?m.s0:Date.now()-min*60000};
    P.sessions.push(s);
    if(s.mistakes){P.mis=P.mis||[];P.mis.push({id:uid(),k:m.k,ch:s.chapter,text:s.mistakes,cause:'concept',date:s.date,due:iso(addDays(today(),MIS_STEPS[0])),step:0,done:false});}
    var tickNote='';
    if(ch){if(finished){var g3=canTick(P,m.k,ch);if(g3.ok)setDone(P,m.k,ch);else{if(ch.status==='todo')ch.status='learning';tickNote=' '+tickMsg(g3);}}else if(ch.status==='todo')ch.status='learning';}
    ui.modal={type:'msg',title:'Session saved',body:fmtMin(min)+' logged on '+PAPERS[m.k].n+'. '+nextSuggestion(P,s)+tickNote+(m.broke?' Focus broke '+m.broke+' time(s) in this session.':'')};
    commit();return;
  }
  if(a==='revdone'||a==='revhard'||a==='revhalf'){
    var ch2=getCh(P,d.k,d.c);if(!ch2)return;
    var rv=(ch2.revs||[]).filter(function(x){return x.id===d.r;})[0];if(!rv)return;
    if(a==='revdone'){rv.done=true;rv.doneOn=iso(today());ch2.conf=Math.min(5,ch2.conf+1);}
    else if(a==='revhalf'){rv.done=true;rv.doneOn=iso(today());}
    else{rv.due=iso(addDays(today(),1));ch2.conf=Math.max(1,ch2.conf-1);}
    commit();toast(a==='revdone'?'Revision done':(a==='revhalf'?'Revision done, you remember about half':'Moved to tomorrow, confidence lowered'));return;
  }
  if(a==='addch'){
    var ta=document.getElementById('addch-'+d.k);if(!ta)return;
    var names=ta.value.split('\n').map(function(x){return x.trim();}).filter(Boolean);
    if(!names.length){toast('Type at least one chapter name');return;}
    names.forEach(function(n){P.papers[d.k].ch.push({id:uid(),name:n.slice(0,120),status:'todo',conf:3,revs:[]});});
    commit();toast(names.length+' chapter(s) added');return;
  }
  if(a==='tgl'){ui.open[d.k]=!ui.open[d.k];render();return;}
  if(a==='loadch'){
    var list=SYL[d.k]||[];
    if(!list.length){toast('No chapter list for this paper. Add your own below.');return;}
    var have={},added=0,L=P.papers[d.k].ch;
    L.forEach(function(x){have[x.name.toLowerCase()]=1;});
    list.forEach(function(nm){
      if(SUB[nm]){
        var idx=-1;L.forEach(function(x,i){if(x.name===nm)idx=i;});
        var st='todo',old=null;
        if(idx>=0){old=L[idx];st=old.status;L.splice(idx,1);}
        var items=SUB[nm].filter(function(u){return !have[(nm+' \u203a '+u).toLowerCase()];}).map(function(u){var c=mkCh(nm,u,st);if(old&&st==='done'){c.doneOn=old.doneOn;c.revs=old.revs||[];c.conf=old.conf||3;}return c;});
        L.splice(idx>=0?idx:L.length,0,...items);added+=items.length;
      }else if(!have[nm.toLowerCase()]){L.push({id:uid(),name:nm,status:'todo',conf:3,revs:[]});added++;}
    });
    commit();toast(added?added+' items added':'Already loaded');return;
  }
  if(a==='splitch'){
    var ch0=getCh(P,d.k,d.c);if(!ch0)return;
    var txt=prompt('Type the units / standards of this chapter, separated by commas:','');
    if(!txt)return;
    var us=txt.split(',').map(function(x){return x.trim();}).filter(Boolean);
    if(!us.length)return;
    var L2=P.papers[d.k].ch,ix=L2.indexOf(ch0),g=ch0.name;
    var its=us.map(function(u){return mkCh(g,u.slice(0,100),ch0.status);});
    if(ch0.status==='done')its.forEach(function(c){c.doneOn=ch0.doneOn;c.revs=[];setDone(P,d.k,c);});
    L2.splice(ix,1,...its);commit();toast(its.length+' units created');return;
  }
  if(a==='tick'){
    var ch1=getCh(P,d.k,d.c);if(!ch1)return;
    var g1=canTick(P,d.k,ch1);if(!g1.ok){toast(tickMsg(g1));return;}
    setDone(P,d.k,ch1);commit();toast('Ticked: '+lblOf(ch1));return;
  }
  if(a==='delch'){
    if(confirm('Remove this chapter?')){P.papers[d.k].ch=P.papers[d.k].ch.filter(function(x){return x.id!==d.c;});commit();}
    return;
  }
  if(a==='saveres'){
    var r2=ui.res,marks={},any=false,bad=false;
    allKeys(P).forEach(function(k){
      var v=r2.marks[k];
      if(v===undefined||v===null||v==='')return;
      var n=Number(v);
      if(isNaN(n)||n<0||n>100){bad=true;return;}
      marks[k]=n;any=true;
    });
    if(bad){toast('Marks must be between 0 and 100');return;}
    if(!any){toast('Enter marks for at least one paper');return;}
    var label=aLabel(r2.idx),date=iso(aDate(r2.idx));
    var exists=P.attempts.some(function(x){return x.label===label&&x.id!==r2.id;});
    if(exists&&!confirm('A result for '+label+' already exists. Replace it?'))return;
    P.attempts=P.attempts.filter(function(x){return x.id!==r2.id&&x.label!==label;});
    P.attempts.push({id:r2.id||uid(),label:label,date:date,marks:marks});
    ui.res=null;commit();toast('Result saved');return;
  }
  if(a==='cancelres'){ui.res=null;render();return;}
  if(a==='editres'){
    var at=P.attempts.filter(function(x){return x.id===d.id;})[0];
    if(at){ui.res={id:at.id,idx:aIdx(parse(at.date)),marks:Object.assign({},at.marks)};render();window.scrollTo(0,0);}
    return;
  }
  if(a==='delres'){
    if(confirm('Delete this result?')){P.attempts=P.attempts.filter(function(x){return x.id!==d.id;});commit();}
    return;
  }
  if(a==='plannext'){
    var A=analyse(P);
    var sorted=P.attempts.slice().sort(function(x,y){return x.date<y.date?-1:(x.date>y.date?1:0);});
    var last=sorted[sorted.length-1];if(!last)return;
    var idx=aIdx(parse(last.date))+1;
    while(diff(today(),aDate(idx))<30)idx++;
    if(!confirm('Set your next exam to '+aLabel(idx)+' ('+fmt(aDate(idx))+') and restart hour counting from today? Hours needed per paper will be adjusted using your last marks. You can edit everything afterwards.'))return;
    var ic3=icaiStart(P.level,P.groups,aLabel(idx));
    P.examDate=ic3||iso(aDate(idx));P.dateAuto=true;P.planStart=iso(today());
    var X2=activeInfo(P,A);
    X2.study.forEach(function(k){
      var lv=lastScore(P,k),f=lv===null?1:clamp(0.45+0.55*(1-Math.min(lv,60)/60),0.45,1);
      P.papers[k].h=Math.max(10,Math.round(PAPERS[k].h*f));
    });
    ui.tab='today';commit();toast('Next attempt planned');return;
  }
  if(a==='showall'){ui.showAll=!ui.showAll;render();return;}
  if(a==='addmock'){
    var sc=document.getElementById('mk-score').value,mx=Number(document.getElementById('mk-max').value),dt=document.getElementById('mk-date').value;
    if(!dt||sc===''||!(mx>0)||Number(sc)<0||Number(sc)>mx){toast('Enter a valid score');return;}
    P.mocks.push({id:uid(),paper:document.getElementById('mk-paper').value,date:dt,score:Number(sc),max:mx});
    commit();toast('Score added');return;
  }
  if(a==='delmock'){P.mocks=P.mocks.filter(function(x){return x.id!==d.id;});commit();return;}
  if(a==='pdone'){P.sessions.forEach(function(s2){if(s2.id===d.id)s2.pdone=true;});commit();return;}
  if(a==='delsess'){
    if(confirm('Delete this session? Its hours will be removed from the plan.')){P.sessions=P.sessions.filter(function(x){return x.id!==d.id;});commit();}
    return;
  }
  if(a==='saveset'){
    var nm=document.getElementById('st-name').value.trim()||P.name;
    var h2=Number(document.getElementById('st-hours').value),wg=Number(document.getElementById('st-wg').value),tg=Number(document.getElementById('st-target').value),dt2=document.getElementById('st-date').value;
    if(!dt2){toast('Choose the exam date');return;}
    if(!(h2>=1&&h2<=14)||!(wg>=1&&wg<=90)||!(tg>=40&&tg<=100)){toast('Check hours (1-14), weekly goal (1-90) and target (40-100)');return;}
    var gs=[];
    document.querySelectorAll('[data-grp]').forEach(function(e){if(e.checked)gs.push(e.dataset.grp);});
    if(P.level==='foundation')gs=['ALL'];
    if(!gs.length){toast('Pick at least one group');return;}
    P.name=nm;P.dailyHours=h2;P.weeklyGoal=wg;P.target=tg;P.groups=gs;
    var ic2=icaiStart(P.level,gs,aLabel(aIdx(parse(dt2))));P.dateAuto=(dt2===ic2)||(!ic2&&dt2===iso(aDate(aIdx(parse(dt2)))));P.examDate=dt2;P.rest=Number(document.getElementById('st-rest').value);
    var vv=document.getElementById('st-verify');if(vv)P.verify=vv.checked;
    commit();toast('Settings saved');return;
  }
  if(a==='export'){
    var blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});
    var u=URL.createObjectURL(blob),an=document.createElement('a');
    an.href=u;an.download='studyos-backup-'+iso(today())+'.json';
    document.body.appendChild(an);an.click();an.remove();
    setTimeout(function(){URL.revokeObjectURL(u);},1000);S.lastBackup=iso(today());save();render();toast('Backup downloaded');return;
  }
  if(a==='import'){document.getElementById('impf').click();return;}
}

function startOnb(courseId){
  var cid=courseId||ui.course||'ca';
  var defL=(COURSES[cid]?COURSES[cid].defLevel:'inter');
  var idx=defaultAttemptIdx();
  ui.course=cid;
  ui.onb={course:cid,name:'',level:defL,route:(defL==='final'?'passed':'foundation'),gtype:'commerce',gpct:'',hist:{},g1:true,g2:false,idx:idx,date:'',auto:true,hours:6,rest:0,ptime:'evening'};
  onbDate(ui.onb);
}

function chg(k,d,el){
  if(k==='togglecourse'){
    var cid=d.c;
    if(cid&&cid!=='ca'){
      setCourseEnabled(cid,el.checked);
      toast(COURSES[cid].name+(el.checked?' is now OPEN for students':' is now turned OFF'));
    }
    return;
  }
  if(k==='onbdegq'){ui.onbDegQ=el.value;renderKeep();return;}
  if(k==='stresterm'){
    ui.stRes=ui.stRes||{marks:{}};
    ui.stRes.exam=el.value;
    renderKeep();
    return;
  }
  if(k==='setstudych'){ui.studySheet=ui.studySheet||{};ui.studySheet.ch=el.value;return;}
  if(k==='proplan'){ui.proPlan=el.value;ui.proCode=readv('pro-code')||ui.proCode;render();return;}
  if(k==='ytlen'){ui.ytLen=Number(el.value)||40;return;}
  if(k.indexOf('hw')===0){hwChg(k,d,el);return;}
  if(k.indexOf('rp')===0){rpChg(k,d,el);return;}
  if(k==='qrk'){ui.qrK=el.value;renderKeep();return;}
  if(k==='qrsq'){ui.qrQ=el.value;renderKeep();return;}
  if(k.indexOf('icq')===0){icqChg(k,el);return;}
  if(k.indexOf('gd')===0){gdChg(k,d,el);return;}
  if(k.indexOf('pt')===0){ptChg(k,d,el);return;}
  if(k==='pushremind'||k==='pushnudge'||k==='pushtime'){var po=pushPrefs();if(k==='pushremind')po.remind=el.checked;else if(k==='pushnudge')po.nudge=el.checked;else{var tv=timeVal('push-time');if(/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(tv))po.time=tv;}pushSave(po);guard(pushUpdate().then(function(){toast('Saved');}));return;}
  if(k==='pyqyear'){ui.pyqYear=el.value;renderKeep();return;}
  if(k==='nat_auto'){try{localStorage.setItem('studify_nat_auto',el.checked?'1':'0');}catch(e){}return;}
  if(k==='alertpartner'){guard(rpc('set_alert_partner',{p_on:el.checked}).then(function(m){cloud.alertPartner=el.checked;toast(m);}));return;}
  if(k==='allownudge'){guard(rpc('set_allow_nudges',{p_allow:el.checked}).then(function(m){cloud.allowNudges=el.checked;toast(m);}));return;}
  if(k==='lang'){try{localStorage.setItem(LANGK,el.value);}catch(e){}render();return;}
  if(k==='hfidx'){if(ui.hf)ui.hf.idx=Number(el.value);return;}
  if(k==='fs'){try{localStorage.setItem(FSK,el.value==='L'?'L':'N');}catch(e){}render();return;}
  if(k==='pyk'){ui.pyk=el.value;render();return;}
  if(k==='liblv'){ui.libLv=el.value;render();return;}
  if(k==='libkind'){ui.libKind=el.value;render();return;}
  if(k==='libq'){ui.libQ=el.value;render();return;}
  if(k==='apm'){var ri=Number(d&&d.i);if(ui.apSug&&ui.apSug.rows[ri]){var vv=Number(el.value);ui.apSug.rows[ri].m=isFinite(vv)&&vv>=0?vv:0;renderKeep();}return;}
  var P=cur();
  if(k==='prof'){
    if(el.value==='__switch_course'){el.value=P?P.id:'';act('opencourseswitcher');return;}
    if(el.value==='__switch_level'){el.value=P?P.id:'';act('openlevelmodal');return;}
    if(el.value==='__new_prof'){el.value=P?P.id:'';act('newprof');return;}
    S.active=el.value;var nP=cur();if(nP)ui.course=courseOf(nP).id;ui.res=null;ui.modal=null;save();render();return;
  }
  if(k==='kbu'){ui.kbU=!!el.checked;return;}
  if(k==='accset'){ACC[d.k]=!!el.checked;accSave();renderKeep();return;}
  if(k==='xdtog'){var Px=cur(),Xx=xdS(Px),itx=Xx.items[Number(d.i)];if(itx){itx.done=!!el.checked;Px.dirty=true;commit();}return;}
  if(k==='xdf'){var Py=cur(),Xy=xdS(Py);Xy.f=Xy.f||{};Xy.f.c=String(el.value||'').slice(0,100);Py.dirty=true;commit();return;}
  if(k==='aisub'){ui.ai.q=readv('ai-q');ui.ai.sub=el.value;render();return;}
  if(k==='aimode'){var a9=ui.ai;a9.q=readv('ai-q');a9.mat=readv('ai-mat')||a9.mat;var cx9=document.getElementById('ai-ctx');if(cx9)a9.ctx=cx9.checked;a9.mode=el.value;render();return;}
  if(k==='ptime'){var Pq=cur();if(Pq){Pq.prefTime=el.value;commit();}return;}
  if(k==='tmopt'){var oo=tmOpts();if(d.o==='every')oo.every=parseInt(el.value,10)||60;else{if(d.o==='strict'&&oo.lock&&!el.checked){toast('Buddy Lock is on. Remove the lock with the code first.');render();return;}oo[d.o]=el.checked;}tmOptSave(oo);if(tmGet())tmPush();render();return;}
  if(k==='gcmode'){guard(rpc('set_group_mode',{p_group:GC.id,p_admins_only:el.checked}).then(function(m){toast(m);return refreshPartner();}));return;}
  if(k==='dskallow'){var al2=dskAllowed(),ix=al2.indexOf(d.o);if(el.checked&&ix<0)al2.push(d.o);if(!el.checked&&ix>=0)al2.splice(ix,1);dskSetAllowed(al2);return;}
  if(k==='dskauto'){try{localStorage.setItem('ca_studyos_dskauto',el.checked?'1':'0');}catch(e){}try{if(DSK)DSK.setAutoStart(el.checked);}catch(e){}return;}
  if(k==='tmpaper'){ui.tm=ui.tm||{};ui.tm.k=el.value;render();return;}
  if(k==='onattempt'){if(ui.onb){ui.onb.idx=Number(el.value);onbDate(ui.onb);render();}return;}
if(k==='onsession'){
  if(ui.onb){
    ui.onb.sessionIdx=Number(el.value);
    var stInfo=streamTargetOptions(ui.onb.course, ui.onb.level, ui.onb.date);
    if(stInfo&&stInfo.options&&stInfo.options[ui.onb.sessionIdx]){
      ui.onb.date=stInfo.options[ui.onb.sessionIdx].date;
      ui.onb.auto=true;
    }
    render();
  }
  return;
}
  if(k==='residx'){if(ui.res){ui.res.idx=Number(el.value);render();}return;}
  if(k==='importfile'){
    var f=el.files&&el.files[0];if(!f)return;
    var rd=new FileReader();
    rd.onload=function(){
      try{
        var o=JSON.parse(rd.result);
        if(!o||!Array.isArray(o.profiles))throw new Error('bad');
        var added=0;
        o.profiles.forEach(function(p){
          if(!p||!LEVELS[p.level]||!p.papers||!p.groups)return;
          p.attempts=p.attempts||[];p.sessions=p.sessions||[];p.mocks=p.mocks||[];
          if(S.profiles.some(function(x){return x.id===p.id;}))p.id=uid();
          p.dirty=true;delete p.syncedAt;S.profiles.push(p);added++;
        });
        if(!added)throw new Error('none');
        if(!S.active)S.active=S.profiles[0].id;
        commit();toast(added+' profile(s) imported');
      }catch(e){toast('That file is not a valid backup');}
    };
    rd.readAsText(f);el.value='';return;
  }
  if(!P)return;
  if(k==='pyw'){var v8=Number(el.value);P.pyw=P.pyw||{};P.pyw[d.k]=P.pyw[d.k]||{};if(el.value===''||!(v8>0))delete P.pyw[d.k][d.c];else P.pyw[d.k][d.c]=Math.min(1000,v8);commit();return;}
  if(k==='chk'){P.chk=P.chk||{};P.chk[d.i]=el.checked;P.dirty=true;save();schedSync();return;}
  if(cchg(k,d,el))return;
  if(k==='hours'){var v=Number(el.value);if(v>=1)P.papers[d.k].h=v;commit();return;}
  if(k==='focus'){P.papers[d.k].focus=el.checked;commit();return;}
  if(k==='chstatus'){
    var ch=getCh(P,d.k,d.c);if(!ch)return;
    if(el.value==='done'){var g2=canTick(P,d.k,ch);if(!g2.ok){commit();toast(tickMsg(g2));return;}setDone(P,d.k,ch);}else ch.status=el.value;
    commit();if(el.value==='done')toast('Revisions scheduled automatically');return;
  }
  if(k==='chconf'){var c2=getCh(P,d.k,d.c);if(c2)c2.conf=Number(el.value);P.dirty=true;save();schedSync();return;}
  if(k==='smpaper'){readModal();ui.modal.ch='';render();return;}
}

document.addEventListener('input',function(e){
  var t=e.target,d=t.dataset||{};
  if(d.ob&&ui.onb)ui.onb[d.ob]=t.type==='checkbox'?t.checked:t.value;
  if(d.mk&&ui.res)ui.res.marks[d.mk]=t.value===''?undefined:Number(t.value);
  if(d.hm&&ui.hf)ui.hf.marks[d.hm]=t.value===''?undefined:Number(t.value);
});
document.addEventListener('change',function(e){
  var t=e.target,d=t.dataset||{};
  if(d.ob&&ui.onb){
    ui.onb[d.ob]=t.type==='checkbox'?t.checked:t.value;
    if(d.ob==='level'){ui.onb.route=ui.onb.level==='inter'?'foundation':'passed';ui.hf=null;ui.onb.g1=true;ui.onb.g2=false;onbDate(ui.onb);render();}
    else if(d.ob==='g1'||d.ob==='g2'){if(!ui.onb.g1&&!ui.onb.g2){ui.onb[d.ob]=true;}onbDate(ui.onb);render();}
    else if(d.ob==='route'||d.ob==='gtype'||d.ob==='confirmInter'||d.ob==='confirmFound'){render();}
    else if(d.ob==='date'){ui.onb.auto=false;ui.onb.hasIcai=false;render();}
    return;
  }
  if(d.mk&&ui.res){ui.res.marks[d.mk]=t.value===''?undefined:Number(t.value);return;}
  if(d.chg)chg(d.chg,d,t);
});
window.act=act;
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(ui.msearch){act('msclose');}
  else if(ui.shareSheet){act('sharedone');}
  else if(ui.stageSwitch){act('stageswitchcancel');}
  else if(ui.courseSwitcher){act('closecourseswitcher');}
  else if(ui.levelModal){act('closelevelmodal');}
  else if(ui.menu){act('menuoff');}
});
document.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-act]'):null;
  if(t)act(t.dataset.act,t.dataset,t);
});

function tmCheck(){
  var t=tmGet();if(!t)return;
  var strict=tmOpts().strict&&!DSK;
  if(document.hidden){if(strict&&t.t0&&!t.hid){t.hid=Date.now();tmSet(t);}return;}
  try{if(navigator.wakeLock&&t.t0)navigator.wakeLock.request('screen').catch(function(){});}catch(e){}
  if(t.hid){
    var away=Date.now()-t.hid;
    if(!strict||away<10000){delete t.hid;tmSet(t);}
    else{t.acc=(t.acc||0)+Math.max(0,t.hid-t.t0);t.t0=0;t.paused=true;delete t.manual;t.broke=(t.broke||0)+1;delete t.hid;tmSave(t);render();}
  }
  tmTick();tmPull();
}
document.addEventListener('visibilitychange',tmCheck);
window.addEventListener('pagehide',function(){var t=tmGet();if(tmOpts().strict&&!DSK&&t&&t.t0&&!t.hid){t.hid=Date.now();tmSet(t);}});
tmCheck();
if(DSK){try{DSK.onActive(dskOnActive);}catch(e){}try{var da=localStorage.getItem('ca_studyos_dskauto');if(da!==null)DSK.setAutoStart(da==='1');}catch(e){}}
function hasStoredSession(){try{for(var i=0;i<localStorage.length;i++){if(/^sb-.*-auth-token/.test(localStorage.key(i)))return true;}}catch(e){}return false;}
window.studifyLoadCloud=function(cb){
  if(window.supabase&&window.supabase.createClient){if(!cloud.client)initCloud();if(cb)cb();return;}
  var srcs=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2','https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js','https://cdnjs.cloudflare.com/ajax/libs/supabase-js/2.45.4/umd/supabase.min.js'],ix=0;
  cloud.state='loading';
  (function next(){
    if(window.supabase&&window.supabase.createClient){initCloud();renderKeep();if(cb)cb();return;}
    if(ix>=srcs.length){cloud.state='nolib';render();if(cb)cb();return;}
    var sc=document.createElement('script');sc.src=srcs[ix++];
    sc.onload=function(){if(window.supabase&&window.supabase.createClient){initCloud();renderKeep();if(cb)cb();}else next();};
    sc.onerror=function(){try{sc.remove();}catch(e){}next();};
    document.head.appendChild(sc);
  })();
};
(function bootCloud(){
  var needNow=!cloud.cfg||isInApp()||hasStoredSession()||/[?&#](code|access_token|refresh_token|error_description)=/.test(location.href);
  if(needNow){if(cloud.cfg)window.studifyLoadCloud();else initCloud();return;}
  cloud.client=null;cloud.user=null;cloud.state='out';cloud.sessChecked=true;cloud.syncDone=false;render();
})();
setInterval(function(){try{var ae=document.activeElement,tg=ae&&ae.tagName;if(ui.tab==='partner'&&cloud.user&&!document.hidden&&!ui.modal&&!/INPUT|TEXTAREA|SELECT/.test(tg||''))refreshPartner();}catch(e){}},60000);
setInterval(function(){var e=document.getElementById('tm-el'),t=tmGet();if(e&&t)e.textContent=tmText(t);try{tmTick();}catch(x){}try{var nte=document.getElementById('nt-tm-el');if(nte&&ui.nt&&ui.nt.tm)nte.textContent=ntTmText(ui.nt.tm);}catch(x){}},500);
setInterval(function(){try{if(!document.hidden)tmPull();}catch(x){}},8000);
setInterval(simTick,1000);
setInterval(function(){try{rfTick();}catch(e){}},500);
setInterval(function(){try{gcPoll();}catch(e){}},45000);
window.addEventListener('beforeinstallprompt',function(e){try{e.preventDefault();}catch(x){}ui.inst=e;renderKeep();});
window.addEventListener('appinstalled',function(){ui.inst=null;});
window.addEventListener('offline',function(){renderKeep();});
window.addEventListener('online',function(){
  try{if(cloud.cfg)loadLib();if(cloud.user)syncAll().then(refreshPartner).catch(function(){});}catch(e){}
  renderKeep();
});
var _stLastErrAt=0,_stLastErrMsg='';
function stFallbackShot(note){
  try{
    var cv=document.createElement('canvas');cv.width=700;cv.height=340;
    var cx=cv.getContext('2d');
    cx.fillStyle='#0f1220';cx.fillRect(0,0,700,340);
    cx.fillStyle='#4f46e5';cx.font='bold 20px system-ui';cx.fillText('Studify CA Auto Snapshot',24,42);
    cx.fillStyle='#94a3b8';cx.font='13px monospace';
    cx.fillText('Time: '+new Date().toLocaleString('en-IN')+' | Tab: '+ui.tab,24,74);
    cx.fillText('URL: '+location.href.slice(0,70),24,98);
    cx.fillStyle='#f87171';cx.font='14px monospace';
    String(note||'').slice(0,220).match(/.{1,60}/g)?.forEach(function(ln,i){cx.fillText(ln,24,145+i*22);});
    return cv.toDataURL('image/jpeg',0.72);
  }catch(e){return '';}
}
async function stCaptureShot(note){
  try{
    if(!window.html2canvas){
      await new Promise(function(res,rej){
        var s=document.createElement('script');
        s.src='https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
        s.onload=res;s.onerror=rej;setTimeout(rej,2500);
        document.head.appendChild(s);
      });
    }
    if(window.html2canvas){
      var cv=await window.html2canvas(document.body,{scale:0.6,useCORS:true,logging:false});
      return cv.toDataURL('image/jpeg',0.62);
    }
  }catch(e){}
  return stFallbackShot(note);
}
async function stReportBug(payload){
  if(!cloud.client||!cloud.user)return null;
  try{
    var r=await cloud.client.functions.invoke('bug-alert',{body:Object.assign({page_url:location.href},payload)});
    if(!r.error&&r.data&&r.data.ok)return r.data;
  }catch(e){}
  try{
    var ins=await cloud.client.from('bug_reports').insert({
      reporter_id:cloud.user.id,reporter_email:cloud.user.email||'',reporter_role:cloud.teamRole||'student',
      source:payload.source||'auto',severity:payload.severity||'error',
      title:String(payload.title||'Error').slice(0,240),details:String(payload.details||''),
      page_url:location.href,screenshot_data:payload.screenshot_data||'',status:'open'
    }).select('id').single();
    return {ok:!ins.error,bug_id:ins.data&&ins.data.id,emailed:false,email_hint:'Saved in Admin Inbox (deploy bug-alert function for email alerts).'};
  }catch(e){return null;}
}
async function runStudifyQaBot(sendTest){
  ui.qaBusy=true;ui.qaRes=[];render();
  var res=[];
  for(var i=0;i<['./','landing.js','app.js','privacy.html','sw.js','manifest.webmanifest','library.json'].length;i++){
    var p=['./','landing.js','app.js','privacy.html','sw.js','manifest.webmanifest','library.json'][i];
    try{var hr=await fetch(p,{method:'HEAD',cache:'no-store'});res.push({name:'Asset '+p,ok:hr.ok,info:'HTTP '+hr.status});}
    catch(e){res.push({name:'Asset '+p,ok:false,info:String(e)});}
  }
  try{var ps=await rpc('my_pro_status',{});res.push({name:'Supabase Pro/Team RPC',ok:!!ps,info:'team_role: '+((ps&&ps.team_role)||'ok')});}
  catch(e){res.push({name:'Supabase Pro/Team RPC',ok:false,info:(e&&e.message)||'Run 19_pro_roles_bugs.sql'});}
  try{
    var P0=cur();if(P0){var A0=analyse(P0),X0=activeInfo(P0,A0),I0=planInfo(P0,A0,X0);res.push({name:'Planner & Weightage Engine',ok:!!(A0&&I0),info:'Days: '+Math.max(0,I0.days||0)+' • Papers: '+X0.study.length});}
    else res.push({name:'Planner Engine',ok:true,info:'Ready'});
  }catch(e){res.push({name:'Planner Engine',ok:false,info:String(e)});}
  ui.qaRes=res;
  var fails=res.filter(function(x){return !x.ok;});
  if(fails.length||sendTest){
    var shot=await stCaptureShot(fails.length?fails.map(function(f){return f.name+': '+f.info;}).join('; '):'Studify QA Bot Test');
    var br=await stReportBug({
      source:'qa_bot',severity:fails.length?'error':'info',
      title:fails.length?('QA Bot caught '+fails.length+' issue(s)'):('QA Bot Health Check ('+res.length+'/'+res.length+' Passed)'),
      details:res.map(function(x){return (x.ok?'PASS':'FAIL')+' | '+x.name+' | '+x.info;}).join('\n'),
      screenshot_data:shot,send_email:true
    });
    toast(br&&br.emailed?'Bug alert emailed with screenshot!':((br&&br.email_hint)||'Logged in Bug Inbox'));
  }else toast('All '+res.length+' QA checks passed!');
  ui.qaBusy=false;await loadAdmin();render();
}
function openStudifyBugPrompt(){
  var old=document.getElementById('st-bug-ov');if(old)old.remove();
  var ov=document.createElement('div');ov.id='st-bug-ov';ov.className='ov';
  ov.innerHTML='<div class="modal"><h3>\ud83d\udcf8 Report Bug + Auto Screenshot</h3>'+
    '<div class="mut">Works on Desktop App & Browser. Captures your current screen and sends email alert.</div>'+
    '<label>Bug Title *</label><input type="text" id="st-bg-t" placeholder="e.g. Button alignment or error on Papers tab">'+
    '<label>Severity</label><select id="st-bg-s"><option value="error">Error (Emails Alert)</option><option value="critical">Critical (Urgent Email)</option><option value="warning">Warning</option></select>'+
    '<label>Details / Steps (optional)</label><textarea id="st-bg-d" rows="3" placeholder="Describe what happened..."></textarea>'+
    '<div class="row" style="margin-top:10px"><button class="btn" id="st-bg-go">Capture Shot & Report</button><button class="btn sec" onclick="this.closest(\'.ov\').remove()">Cancel</button></div></div>';
  document.body.appendChild(ov);
  document.getElementById('st-bg-go').onclick=function(){
    var t=readv('st-bg-t').trim(),s=readv('st-bg-s')||'error',det=readv('st-bg-d').trim();
    if(!t){toast('Enter a bug title');return;}
    ov.remove();toast('Capturing screenshot...');
    stCaptureShot(t).then(async function(shot){
      var br=await stReportBug({source:'manual',severity:s,title:t,details:det,screenshot_data:shot,send_email:true});
      await loadAdmin();render();
      toast(br&&br.emailed?'Bug emailed with screenshot!':((br&&br.email_hint)||'Bug saved to Inbox'));
    });
  };
}
window.addEventListener('error',function(e){
  var m=(e&&e.message)||'error';logErr(m);
  if(!cloud.user||(m===_stLastErrMsg&&Date.now()-_stLastErrAt<30000))return;
  _stLastErrAt=Date.now();_stLastErrMsg=m;
  stCaptureShot(m).then(function(shot){stReportBug({source:'auto',severity:'error',title:m,details:(e.filename||'')+':'+(e.lineno||0)+'\n'+(e.error&&e.error.stack||''),screenshot_data:shot});});
});
window.addEventListener('unhandledrejection',function(e){
  var m=(e&&e.reason&&e.reason.message)||'promise';logErr(m);
  if(!cloud.user||(m===_stLastErrMsg&&Date.now()-_stLastErrAt<30000))return;
  _stLastErrAt=Date.now();_stLastErrMsg=m;
  stCaptureShot(m).then(function(shot){stReportBug({source:'auto',severity:'error',title:m,details:String((e&&e.reason&&e.reason.stack)||e&&e.reason||''),screenshot_data:shot});});
});
window.__so={dsk:dsk,GC:GC,gcOpen:gcOpen,gcClose:gcClose,gcSend:gcSend,gcFetch:gcFetch,gcText:gcText,tm:{get:tmGet,tick:tmTick,pull:tmPull,opts:tmOpts,check:tmCheck,push:tmPush},refreshPartner:refreshPartner,applyRemote:applyRemote,act:act,starter:starter,newsFeed:newsFeed,feedOk:feedOk,newsList:newsList,newsCard:newsCard,newsOk:newsOk,pywParse:pywParse,pywFilesOk:pywFilesOk,regOk:regOk,regRegion:regRegion,pwAll:pwAll,bulkParse:bulkParse,bulkPrompt:bulkPrompt,bulkCard:bulkCard,fbAdminCard:fbAdminCard,privacyCard:privacyCard,libCard:libCard,libFilesOk:libFilesOk,loadPdfs:loadPdfs,idCard:idCard,adminHub:adminHub,viewAI:viewAI,focus3:focus3,focusCard:focusCard,weekFix:weekFix,weekPlus:weekPlus,wkBanner:wkBanner,hyIds:hyIds,pywCard:pywCard,simBudgets:simBudgets,simParse:simParse,simCard:simCard,simTick:simTick,chkCard:chkCard,bakBanner:bakBanner,kalBanner:kalBanner,kalRow:kalRow,kalGoals:kalGoals,helpCard:helpCard,offBanner:offBanner,mmss:mmss,fsGet:fsGet,pushPrefs:pushPrefs,pushCard:pushCard,groupCard:groupCard,nudgeBanner:nudgeBanner,boardToday:boardToday,b64u:b64u,buildSummary:buildSummary,badgeList:badgeList,checkBadges:checkBadges,burnoutInfo:burnoutInfo,cardsDue:cardsDue,tr:tr,getLang:getLang,attemptOptions:attemptOptions,canTick:canTick,tmCheck:tmCheck,misDue:misDue,tmMs:tmMs,priorScore:priorScore,weak:weak,canStart:canStart,directOK:directOK,histA:histA,CAL:function(){return CAL;},SYLV:function(){return SYLVER;},icaiStart:icaiStart,applyRemote:applyRemote,applySyl:applySyl,sylDiff:sylDiff,weakChapters:weakChapters,weekText:weekText,icsText:icsText,streakDays:streakDays,normP:normP,onbDate:onbDate,tmSet:tmSet,cloud:cloud,SYL:SYL,S:function(){return S;},analyse:analyse,activeInfo:activeInfo,planInfo:planInfo,newProfile:newProfile,todayPlan:todayPlan,roadmap:roadmap,makeRevs:makeRevs,render:render,ui:ui,aIdx:aIdx,aLabel:aLabel,cur:cur,save:save,isCourseOpenForUser:isCourseOpenForUser,setCourseEnabled:setCourseEnabled,unlockCourseForUser:unlockCourseForUser};
try{var qs0=new URLSearchParams(location.search),go0=qs0.get('go'),rf0=qs0.get('ref'),c0=(qs0.get('c')||qs0.get('course')||qs0.get('apply')||'').toLowerCase();
  if(c0==='neet'||c0==='jee')c0='med_eng';
  if(c0==='upsc'||c0==='ras'||c0==='defence'||c0==='defense'||c0==='cds'||c0==='nda')c0='gov';
  if(c0&&COURSES[c0])unlockCourseForUser(c0);
  if(rf0&&/^[A-Za-z0-9]{4,8}$/.test(rf0))try{localStorage.setItem('studify_ref',rf0.toUpperCase());}catch(e){}
  if(c0&&COURSES[c0]){
    ui.course=c0;var matchP=null;
    if(S.profiles&&S.profiles.length){for(var pi=0;pi<S.profiles.length;pi++){if(courseOf(S.profiles[pi]).id===c0){matchP=S.profiles[pi];break;}}}
    if(matchP){S.active=matchP.id;}else{ui.skipLogin=true;startOnb(c0);}
  }
  if(go0&&S.profiles&&S.profiles.length){var gm={focus:'today',today:'today',hw:'hw',pt:'pt',qr:'qr',papers:'papers',plan:'plan',partner:'partner'};if(gm[go0])ui.tab=gm[go0];}
  if((go0||rf0)&&history.replaceState)history.replaceState(null,'',location.pathname+(c0?'?c='+c0:''));}catch(e){}
render();
})();

try{if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}catch(e){}