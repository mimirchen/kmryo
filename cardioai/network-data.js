/* CardioAI Network — all content for cardioai/network.html lives in this file.
 *
 * ADD A PERSON: copy one block in `people`, change the fields, put a square photo (about 640×640 px)
 *   in cardioai/ or cardioai/2026/ and point `img` at it.
 *   group:    'clinician', 'ai' (AI scientists) or 'industry' (industry, founders-turned-operators, investors)
 *   editions: [2025], [2026] or [2025, 2026]
 *   links:    scholar / linkedin / web (institution page) / site (personal or lab site) / orcid. Leave out what you don't have.
 *
 *   groups:   optional, for someone in two groups, e.g. ['ai', 'industry']
 *   tags:     topic keys from `topics` below; shared topics draw the lines in the graph
 *
 * ADD A PROBLEM: copy one block in `problems`.
 *   kind: 'clinician' (posted by a clinician), 'talk' (raised in a CardioAI talk), 'open' (curated, no owner yet)
 *   by:   the id of a person above, or null
 *
 * formEndpoint: leave '' to send the "Post a problem" form by email (opens the visitor's mail app).
 *   Paste a Formspree endpoint (https://formspree.io/f/xxxx) to collect submissions without email.
 */
window.CARDIOAI_NETWORK = {
  contact: 'cardioai@turicor.com',
  formEndpoint: '',

  /* Topic vocabulary. People and problems that share a topic are linked in the graph. */
  topics: {
    echo: {en: 'Echo & ultrasound', zh: '超声'}, mri: {en: 'Cardiac MRI', zh: '心脏磁共振'}, ct: {en: 'CT', zh: 'CT'},
    angio: {en: 'Coronary imaging & physiology', zh: '冠脉影像与生理'}, tavi: {en: 'TAVI', zh: 'TAVI'}, teer: {en: 'Mitral & tricuspid repair', zh: '二尖瓣与三尖瓣修复'},
    surgery: {en: 'Cardiac surgery', zh: '心脏外科'}, robotics: {en: 'Robotics', zh: '机器人'}, wearables: {en: 'Wearables', zh: '可穿戴'},
    twin: {en: 'Digital twins', zh: '数字孪生'}, genai: {en: 'Generative models', zh: '生成式模型'}, risk: {en: 'Risk prediction', zh: '风险预测'},
    nlp: {en: 'Clinical text & LLMs', zh: '临床文本与大模型'}, ep: {en: 'Rhythm & ECG', zh: '心律与心电'}, guidance: {en: 'Procedure guidance', zh: '术中引导'},
    icu: {en: 'Monitoring & time series', zh: '监测与时间序列'}
  },

  people: [
    /* ======================= CLINICIANS ======================= */
    {
      id: 'chen', tags: ['teer', 'tavi', 'echo', 'guidance'], group: 'clinician', editions: [2025, 2026], img: 'chen.jpg',
      role: {en: 'Founder', zh: '发起人'},
      name: {en: 'Mi Chen', zh: '陈密'},
      title: {en: 'Dr. · Structural Heart', zh: '医生 · 结构性心脏病'},
      org: {en: 'HerzZentrum Hirslanden Zürich', zh: '苏黎世 Hirslanden 心脏中心'},
      focus: {en: ['TEER', 'TAVI', 'Tricuspid interventions', 'Intraprocedural AI guidance'], zh: ['TEER', 'TAVI', '三尖瓣介入', '术中 AI 引导']},
      bio: {
        en: 'Structural heart interventionist working on TAVI, TEER and transcatheter tricuspid therapies, and co-founder of CardioAI. Leads AutoClip (NCT07632794), a multicentre study in Switzerland, Italy and China building real-time AI guidance for mitral valve repair. Associate Editor of JACC: Case Reports.',
        zh: '结构性心脏病介入医生,专注 TAVI、TEER 与经导管三尖瓣治疗,CardioAI 联合创始人。主持 AutoClip 研究(NCT07632794),一项横跨瑞士、意大利与中国的多中心研究,为二尖瓣修复构建术中实时 AI 引导。《JACC: Case Reports》副主编。'
      },
      talk: {year: 2026, title: {en: 'Cardio & AI: Introducing the CardioAI Forum', zh: 'Cardio & AI:CardioAI 论坛介绍'}},
      links: {scholar: 'https://scholar.google.com/citations?user=rpMJfJwAAAAJ', linkedin: 'https://www.linkedin.com/in/mi-chen-samuylov/', site: 'https://kmryo.com/about'}
    },
    {
      id: 'taramasso', tags: ['teer', 'tavi', 'surgery'], group: 'clinician', editions: [2025], img: 'taramasso.jpg',
      name: {en: 'Maurizio Taramasso', zh: 'Maurizio Taramasso'},
      title: {en: 'Prof. · Cardiac Surgery', zh: '教授 · 心脏外科'},
      org: {en: 'HerzZentrum Hirslanden Zürich', zh: '苏黎世 Hirslanden 心脏中心'},
      focus: {en: ['Transcatheter tricuspid interventions', 'Mitral valve repair', 'TEER', 'TAVI'], zh: ['经导管三尖瓣介入', '二尖瓣修复', 'TEER', 'TAVI']},
      bio: {
        en: "Cardiac surgeon and structural heart interventionalist at HerzZentrum Hirslanden Zürich. Trained in cardiac surgery at San Raffaele University Hospital in Milan and worked at University Hospital Zurich from 2014 to 2020, where he was co-responsible for the TAVI and structural valve programme. Clinical and research work covers transcatheter and surgical treatment of mitral, tricuspid and aortic valve disease, including publications from the international TriValve registry.",
        zh: "苏黎世 Hirslanden 心脏中心心脏外科医生、结构性心脏病介入医生。在米兰圣拉斐尔大学医院完成心脏外科训练,2014 至 2020 年任职于苏黎世大学医院,共同负责 TAVI 与结构性瓣膜项目。临床与研究涵盖二尖瓣、三尖瓣和主动脉瓣疾病的经导管及外科治疗,并参与国际 TriValve 注册研究的多项发表。"
      },
      links: {linkedin: 'https://www.linkedin.com/in/maurizio-taramasso-ab429564/', web: 'https://www.herzzentrum.ch/unsere-spezialisten/dr-med-taramasso.php', orcid: 'https://orcid.org/0000-0001-7295-1153'}
    },
    {
      id: 'modine', tags: ['tavi', 'teer', 'surgery', 'guidance'], group: 'clinician', editions: [2025], img: 'modine.jpg',
      name: {en: 'Thomas Modine', zh: 'Thomas Modine'},
      title: {en: 'Prof. · Cardiac Surgery', zh: '教授 · 心脏外科'},
      org: {en: 'University Hospital of Bordeaux', zh: '波尔多大学医院'},
      focus: {en: ['TAVI', 'Transcatheter mitral replacement', 'Tricuspid therapies', 'AI image guidance'], zh: ['TAVI', '经导管二尖瓣置换', '三尖瓣治疗', 'AI 影像引导']},
      bio: {
        en: "Cardiac and interventional surgeon and Professor of Cardiovascular Surgery at Bordeaux University Hospital, where he directs structural valve therapies. Works on transcatheter aortic, mitral and tricuspid valve procedures and minimally invasive valve surgery. Coordinates RHU ENVISAGE, a French hospital-university research project developing AI-based image guidance for planning transcatheter valve interventions.",
        zh: "波尔多大学医院心脏外科与介入医生、心血管外科教授,负责结构性瓣膜治疗。从事经导管主动脉瓣、二尖瓣、三尖瓣手术及微创瓣膜外科。牵头法国医院-大学联合研究项目 RHU ENVISAGE,研发用于经导管瓣膜介入术前规划的 AI 影像引导。"
      },
      links: {linkedin: 'https://www.linkedin.com/in/thomas-modine-32ab4b68/', web: 'https://www.chu-bordeaux.fr/Professionnels-recherche/Recherche-clinique-et-Innovation/Portraits-de-chercheurs-/Mon-projet-de-recherche-m%C3%A9dicale/Pr-Thomas-Modine-%E2%80%93-Projet-RHU-ENVISAGE/'}
    },
    {
      id: 'rodriguez', tags: ['surgery', 'robotics'], group: 'clinician', editions: [2025], img: 'rodriguez.jpg',
      name: {en: 'Héctor Rodriguez Cetina Biefer', zh: 'Héctor Rodriguez Cetina Biefer'},
      title: {en: 'PD Dr. · Cardiac Surgery', zh: 'PD Dr. · 心脏外科'},
      org: {en: 'University Hospital Zurich', zh: '苏黎世大学医院'},
      focus: {en: ['Cardiac surgery', 'Minimally invasive surgery', 'Translational research', 'Soft robotics'], zh: ['心脏外科', '微创外科', '转化研究', '软体机器人']},
      bio: {
        en: "Senior attending cardiac surgeon and Head of Research at the Department of Cardiac Surgery, University Hospital Zurich. Co-leads the department's research group, which works on minimally invasive valve, coronary and aortic surgery, ischaemia-reperfusion injury, the microbiome in cardiac surgery, and soft robotics in collaboration with ETH Zürich.",
        zh: "苏黎世大学医院心脏外科高级主治医师、科研负责人。共同领导科室研究团队,方向包括微创瓣膜、冠脉与主动脉外科,缺血再灌注损伤,心脏外科中的微生物组,以及与苏黎世联邦理工合作的软体机器人。"
      },
      links: {linkedin: 'https://www.linkedin.com/in/pd-dr-med-h%C3%A9ctor-rodr%C3%ADguez-biefer-26400467/', web: 'https://www.usz.ch/en/team/hector-rodriguez-cetina-biefer/', orcid: 'https://orcid.org/0000-0002-5855-8993'}
    },
    {
      id: 'candreva', tags: ['angio', 'risk'], group: 'clinician', editions: [2025], img: 'candreva.jpg',
      name: {en: 'Alessandro Candreva', zh: 'Alessandro Candreva'},
      title: {en: 'PD Dr. · Cardiology', zh: 'PD Dr. · 心内科'},
      org: {en: 'University Hospital Zurich', zh: '苏黎世大学医院'},
      focus: {en: ['Coronary physiology', 'QFR / virtual FFR', 'Computational fluid dynamics', 'Machine learning'], zh: ['冠脉生理学', 'QFR / 虚拟 FFR', '计算流体力学', '机器学习']},
      bio: {
        en: "Attending interventional cardiologist at the Department of Cardiology, University Hospital Zurich, where he heads complex coronary interventions. Research covers coronary physiology and microvascular disease, angiography-derived indices such as quantitative flow ratio and virtual FFR, computational fluid dynamics, and machine learning for cardiovascular risk assessment. Holds a PhD in biomedical engineering from the Polytechnic University of Turin.",
        zh: "苏黎世大学医院心内科介入主治医师,负责复杂冠脉介入。研究涵盖冠脉生理学与微血管疾病、基于造影的功能学指标(如 QFR、虚拟 FFR)、计算流体力学,以及用于心血管风险评估的机器学习。都灵理工大学生物医学工程博士。"
      },
      links: {scholar: 'https://scholar.google.com/citations?user=Gpmpyo8AAAAJ', web: 'https://www.usz.ch/en/team/alessandro-candreva/', orcid: 'https://orcid.org/0000-0002-6676-7541'}
    },
    {
      id: 'liu', tags: ['risk', 'angio'], group: 'clinician', editions: [2026], img: '2026/liu.jpg',
      name: {en: 'Yupeng Liu', zh: '刘宇鹏'},
      title: {en: 'Dr. · Cardiology', zh: '医生 · 心血管内科'},
      org: {en: "Guangdong Provincial People's Hospital", zh: '广东省人民医院'},
      focus: {en: ['Coronary artery disease', 'Dilated cardiomyopathy', 'Risk prediction'], zh: ['冠心病', '扩张型心肌病', '风险预测']},
      bio: {
        en: "Cardiologist in the Department of Cardiology at Guangdong Provincial People's Hospital and the Guangdong Cardiovascular Institute in Guangzhou. Publications address risk prediction and prognosis in coronary artery disease and dilated cardiomyopathy.",
        zh: "广东省人民医院心内科、广东省心血管病研究所心血管医生。发表的研究涉及冠心病与扩张型心肌病的风险预测和预后。"
      },
      links: {}
    },

    /* ======================= AI SCIENTISTS ======================= */
    {
      id: 'hu', tags: ['mri', 'twin', 'ep'], group: 'ai', editions: [2026], img: '2026/hu.jpg',
      role: {en: 'Invited Chair 2026', zh: '2026 特邀主席'},
      name: {en: 'Chenxi Hu', zh: '胡晨曦'},
      title: {en: 'Assoc. Prof. · Cardiac MRI', zh: '副教授 · 心脏磁共振'},
      org: {en: 'Shanghai Jiao Tong University', zh: '上海交通大学'},
      focus: {en: ['Cardiac MRI', 'MR pulse sequences', 'Image reconstruction', 'PET/MR'], zh: ['心脏磁共振', '磁共振序列', '图像重建', 'PET/MR']},
      bio: {
        en: 'Associate Professor at the School of Biomedical Engineering, Shanghai Jiao Tong University, leading the SJTU Cardiac MRI Lab. Research covers MRI pulse sequences, image reconstruction and machine-learning methods for cardiac MRI, as well as PET/MR. PhD from Auburn University, postdoc at Yale School of Medicine; recipient of the 2018 ISMRM W. S. Moore Young Investigator Award.',
        zh: '上海交通大学生物医学工程学院长聘副教授,领导交大心脏磁共振实验室。研究方向包括磁共振序列、图像重建、心脏磁共振的机器学习方法以及 PET/MR。奥本大学博士,曾在耶鲁大学医学院从事博士后研究,2018 年获 ISMRM W. S. Moore 青年研究者奖。'
      },
      talk: {year: 2026, title: {en: 'Recent Advances in Digital Heart Technology', zh: '数字心脏技术的最新进展'}},
      links: {web: 'https://bme.sjtu.edu.cn/En/FacultyDetail/336', site: 'https://chenxihu.wixsite.com/cmrlab'}
    },
    {
      id: 'ahmed', tags: ['robotics', 'echo'], group: 'ai', editions: [2026], img: '2026/ahmed.jpg',
      name: {en: 'Daniel Ahmed', zh: 'Daniel Ahmed'},
      title: {en: 'Prof. · Acoustic Robotics', zh: '教授 · 声学机器人'},
      org: {en: 'ARTORG Center, University of Bern', zh: '伯尔尼大学 ARTORG 中心'},
      focus: {en: ['Acoustic robotics', 'Ultrasound microrobots', 'Ultrasound catheters', 'Acoustofluidics'], zh: ['声学机器人', '超声微型机器人', '超声导管', '声流控']},
      bio: {
        en: 'Associate Professor at the ARTORG Center for Biomedical Engineering Research, University of Bern, directing the Acoustic Robotic Systems Lab; previously Assistant Professor of Acoustic Robotics at ETH Zürich. Works on ultrasound-driven robotics and microtechnologies for diagnostic and translational medical use. Recipient of an ERC Starting Grant (SONOBOTS) and the 2021 Falling Walls Science Breakthrough of the Year in Engineering and Technology.',
        zh: '伯尔尼大学 ARTORG 生物医学工程研究中心副教授,主持声学机器人系统实验室;此前任苏黎世联邦理工声学机器人助理教授。研究超声驱动的机器人与微技术在诊断和转化医学中的应用。曾获 ERC Starting Grant(SONOBOTS)及 2021 年 Falling Walls 工程与技术年度科学突破奖。'
      },
      talk: {year: 2026, title: {en: 'Engineering with Sound: Ultrasound Microrobotics and Catheters toward Clinical Translation', zh: '以声为工:走向临床转化的超声微型机器人与导管'}},
      links: {scholar: 'https://scholar.google.com/citations?user=F55jDV0AAAAJ', linkedin: 'https://www.linkedin.com/in/daniel-ahmed-b2095a13', web: 'https://www.artorg.unibe.ch/research/arsl/daniel_ahmed_pi/index_eng.html'}
    },
    {
      id: 'zhou', tags: ['wearables', 'echo'], group: 'ai', editions: [2026], img: '2026/zhou.jpg',
      name: {en: 'Sai Zhou', zh: '周赛'},
      title: {en: 'PhD · Founder & CEO', zh: '博士 · 创始人兼 CEO'},
      org: {en: 'CircuCare', zh: 'CircuCare'},
      focus: {en: ['Wearable ultrasound', 'Echocardiography', 'Hemodynamic monitoring', 'Medtech startup'], zh: ['可穿戴超声', '超声心动图', '血流动力学监测', '医疗科技创业']},
      bio: {
        en: 'Founder and CEO of CircuCare, a San Diego company developing a hands-free, AI-assisted wearable ultrasound device for cardiovascular imaging. PhD in Materials Science and Engineering from UC San Diego (Sheng Xu Lab), with work on wearable ultrasound patches for blood-flow and blood-pressure monitoring. Named to the Forbes 30 Under 30 Science list in 2025.',
        zh: 'CircuCare 创始人兼 CEO,公司位于圣迭戈,研发免手持、AI 辅助的可穿戴心血管超声设备。加州大学圣迭戈分校材料科学与工程博士(Sheng Xu 实验室),研究用于血流与血压监测的可穿戴超声贴片。2025 年入选福布斯 30 Under 30 科学榜。'
      },
      talk: {year: 2026, title: {en: 'AI-powered wearable ultrasound technology for echocardiography', zh: 'AI 驱动的可穿戴超声心动图技术'}},
      links: {linkedin: 'https://www.linkedin.com/in/-saizhou', site: 'https://www.circucare.com/'}
    },
    {
      id: 'yang-xin', tags: ['echo', 'twin', 'guidance', 'genai'], group: 'ai', editions: [2026], img: '2026/yang-xin.jpg',
      name: {en: 'Xin Yang', zh: '杨鑫'},
      title: {en: 'Assoc. Prof. · Medical Ultrasound AI', zh: '副教授 · 智能超声'},
      org: {en: 'Shenzhen University', zh: '深圳大学'},
      focus: {en: ['Intelligent ultrasound', 'Medical image computing', 'Cardiac image analysis', '4D ultrasound'], zh: ['智能超声', '医学图像计算', '心脏影像分析', '四维超声']},
      bio: {
        en: 'Associate Professor at the School of Biomedical Engineering, Shenzhen University Medical School, since 2020. PhD in Computer Science and Engineering from The Chinese University of Hong Kong; visiting scholar at UNC-Chapel Hill and Harvard Medical School. Research covers intelligent ultrasound diagnosis, high-dimensional ultrasound analysis and cardiovascular image analysis.',
        zh: '深圳大学医学部生物医学工程学院副教授(2020 年加入)。香港中文大学计算机科学与工程博士,曾在北卡罗来纳大学教堂山分校和哈佛医学院访学。研究方向为智能超声诊断、高维超声分析与心血管影像分析。'
      },
      talk: {year: 2026, title: {en: 'Intelligent Cardiovascular Research Driven by High-Dimensional Medical Ultrasound Imaging', zh: '高维医学超声影像驱动的智能心血管研究'}},
      links: {scholar: 'https://scholar.google.com/citations?user=AuOcVvkAAAAJ', linkedin: 'https://www.linkedin.com/in/xinyang7a0977111', web: 'https://bme.szu.edu.cn/info/1164/2473.htm', site: 'https://xy0806.github.io/'}
    },
    {
      id: 'xue', tags: ['echo', 'guidance'], group: 'ai', editions: [2026], img: '2026/xue.jpg',
      name: {en: 'Wufeng Xue', zh: '薛武峰'},
      title: {en: 'Assoc. Prof. · Intelligent Echocardiography', zh: '副教授 · 智能超声心动图'},
      org: {en: 'Shenzhen University', zh: '深圳大学'},
      focus: {en: ['Intelligent echocardiography', 'Cardiac function quantification', 'Image segmentation', 'Machine learning'], zh: ['智能超声心动图', '心功能定量', '图像分割', '机器学习']},
      bio: {
        en: 'Associate Professor and doctoral supervisor at the School of Biomedical Engineering, Shenzhen University Medical School, since 2018, after a postdoctoral fellowship at the University of Western Ontario. Applies machine learning to cardiac imaging: intelligent echocardiography, segmentation and cardiac function quantification. Co-organised the MICCAI 2018 and 2019 Left Ventricle Full Quantification Challenges.',
        zh: '深圳大学医学部生物医学工程学院副教授、博士生导师(2018 年加入),此前在加拿大西安大略大学从事博士后研究。将机器学习用于心脏影像:智能超声心动图、图像分割与心功能定量。曾联合组织 MICCAI 2018、2019 左心室全定量挑战赛。'
      },
      talk: {year: 2026, title: {en: 'New Clinical Approaches for Intelligent Echocardiography in Cardiac Function Assessment and Interventions', zh: '智能超声心动图在心功能评估与介入中的临床新路径'}},
      links: {scholar: 'https://scholar.google.com/citations?user=3tf906YAAAAJ', web: 'https://bme.szu.edu.cn/info/1164/1560.htm'}
    },
    {
      id: 'cai', tags: ['genai', 'tavi', 'ct'], group: 'ai', groups: ['ai', 'industry'], editions: [2026], img: '2026/cai.jpg',
      name: {en: 'Yuchen Cai', zh: '蔡雨辰'},
      title: {en: 'Deputy General Manager', zh: '副总经理'},
      org: {en: 'TAVIMercy Data Technology (Nanjing)', zh: '拓微摹心数据科技(南京)有限公司'},
      focus: {en: ['Generative AI', 'Cardiovascular research', 'Clinical data'], zh: ['生成式 AI', '心血管研究', '临床数据']},
      bio: {
        en: 'Deputy General Manager of TAVIMercy Data Technology in Nanjing. Works on generative AI for cardiovascular research and on how to verify what generative models produce.',
        zh: '拓微摹心数据科技(南京)有限公司副总经理,关注生成式 AI 在心血管研究中的应用,以及如何验证生成模型的结果。'
      },
      talk: {year: 2026, title: {en: 'Generative AI for Cardiovascular Research: From Research Questions to Verifiable Results', zh: '生成式 AI 用于心血管研究:从研究问题到可验证的结果'}},
      links: {linkedin: 'https://www.linkedin.com/in/%e9%9b%a8%e8%be%b0-%e8%94%a1-1780a2449'}
    },
    {
      id: 'montleau', tags: ['robotics', 'surgery'], group: 'ai', editions: [2026], img: '2026/montleau.jpg',
      name: {en: 'Alexandre de Montleau', zh: 'Alexandre de Montleau'},
      title: {en: 'Research Associate · Robotics', zh: '研究员 · 机器人'},
      org: {en: 'Centre for Digital Health Interventions', zh: '数字健康干预中心(CDHI)'},
      focus: {en: ['Surgical robotics', 'Digital health interventions', 'Robotics engineering'], zh: ['手术机器人', '数字健康干预', '机器人工程']},
      bio: {
        en: 'Researcher at the Centre for Digital Health Interventions, a joint initiative of ETH Zürich, the University of Zurich and the University of St. Gallen. Trained as an engineer at EPFL, with a Master\'s in Robotics and a Bachelor\'s in Microengineering.',
        zh: '数字健康干预中心(CDHI)研究人员,该中心由苏黎世联邦理工、苏黎世大学与圣加仑大学共建。工程背景,毕业于洛桑联邦理工(EPFL),机器人学硕士、微工程学士。'
      },
      talk: {year: 2026, title: {en: 'Robotics in Cardiac Surgery Around the World: Overview, Lessons Learned, and What Comes Next', zh: '全球心脏外科机器人:现状、经验与未来'}},
      links: {linkedin: 'https://www.linkedin.com/in/alexandre-de-montleau-117b67138/', web: 'https://www.c4dhi.org/team/'}
    },
    {
      id: 'kozerke', tags: ['mri'], group: 'ai', editions: [2025], img: 'kozerke.jpg',
      name: {en: 'Sebastian Kozerke', zh: 'Sebastian Kozerke'},
      title: {en: 'Prof. · Biomedical Imaging', zh: '教授 · 生物医学影像'},
      org: {en: 'ETH Zürich', zh: '苏黎世联邦理工'},
      focus: {en: ['Cardiac MRI', '4D flow MRI', 'Diffusion imaging', 'Fast dynamic imaging'], zh: ['心脏磁共振', '4D 血流磁共振', '弥散成像', '快速动态成像']},
      bio: {
        en: 'Full Professor of Biomedical Imaging at ETH Zürich and the University of Zurich, leading the Cardiovascular Magnetic Resonance group at the Institute for Biomedical Engineering. Develops MRI methods for the cardiovascular system, including fast dynamic imaging of perfusion, function and cardiac mechanics. Previously held the Chair of MR Physics at King\'s College London.',
        zh: '苏黎世联邦理工与苏黎世大学生物医学影像正教授,在生物医学工程研究所领导心血管磁共振课题组。研发心血管系统的磁共振成像方法,包括灌注、功能与心脏力学的快速动态成像。此前任伦敦国王学院磁共振物理讲席教授。'
      },
      links: {scholar: 'https://scholar.google.com/citations?user=Y8rEIXMAAAAJ', linkedin: 'https://www.linkedin.com/in/kozerke', site: 'https://cmr.ethz.ch/'}
    },
    {
      id: 'vogt', tags: ['risk', 'icu'], group: 'ai', editions: [2025], img: 'vogt.jpg',
      name: {en: 'Julia Vogt', zh: 'Julia Vogt'},
      title: {en: 'Prof. · Medical Data Science', zh: '教授 · 医学数据科学'},
      org: {en: 'ETH Zürich', zh: '苏黎世联邦理工'},
      focus: {en: ['Medical data science', 'Interpretable ML', 'Multimodal learning', 'Precision medicine'], zh: ['医学数据科学', '可解释机器学习', '多模态学习', '精准医学']},
      bio: {
        en: 'Associate Professor of Computer Science at ETH Zürich, leading the Medical Data Science Group. Develops machine learning methods for clinical and biomedical data to support personalised treatment. PhD from the University of Basel; postdoctoral work at Memorial Sloan Kettering Cancer Center.',
        zh: '苏黎世联邦理工计算机科学副教授,领导医学数据科学课题组。研发面向临床与生物医学数据的机器学习方法,支持个体化治疗。巴塞尔大学博士,曾在纪念斯隆-凯特琳癌症中心从事博士后研究。'
      },
      links: {scholar: 'https://scholar.google.com/citations?user=UoeV-8kAAAAJ', web: 'https://mds.inf.ethz.ch/team/detail/julia-vogt'}
    },
    {
      id: 'magno', tags: ['wearables', 'icu'], group: 'ai', editions: [2025], img: 'magno.jpg',
      name: {en: 'Michele Magno', zh: 'Michele Magno'},
      title: {en: 'Prof. · Embedded AI', zh: '教授 · 嵌入式 AI'},
      org: {en: 'ETH Zürich', zh: '苏黎世联邦理工'},
      focus: {en: ['Embedded AI', 'Wearable sensing', 'Low-power sensors', 'Edge machine learning'], zh: ['嵌入式 AI', '可穿戴传感', '低功耗传感器', '边缘机器学习']},
      bio: {
        en: 'Adjunct Professor and Senior Scientist at the Department of Information Technology and Electrical Engineering, ETH Zürich, heading the Center for Project-Based Learning. Works on embedded systems: low-power sensing and energy-efficient machine learning for healthcare, robotics and the Internet of Things.',
        zh: '苏黎世联邦理工信息技术与电气工程系兼任教授、高级科学家,主持项目制学习中心(PBL)。研究嵌入式系统:面向医疗、机器人与物联网的低功耗传感和高能效机器学习。'
      },
      links: {scholar: 'https://scholar.google.com/citations?user=ytj7UUcAAAAJ', linkedin: 'https://www.linkedin.com/in/michele-magno-20b981a/', site: 'https://pbl.ee.ethz.ch/'}
    },
    {
      id: 'yang', tags: ['genai', 'ct'], group: 'ai', editions: [2025], img: 'yang.jpg',
      role: {en: 'Co-organiser 2025', zh: '2025 联合发起人'},
      name: {en: 'Jiancheng Yang', zh: 'Jiancheng Yang'},
      title: {en: 'Asst. Prof. · Medical AI', zh: '助理教授 · 医学人工智能'},
      org: {en: 'Aalto University · ELLIS Institute Finland (EPFL in 2025)', zh: '阿尔托大学 · ELLIS 芬兰研究所(2025 年时任职 EPFL)'},
      focus: {en: ['AI for health', 'Medical image analysis', '3D vision', 'Generative AI', 'MedMNIST'], zh: ['健康 AI', '医学图像分析', '三维视觉', '生成式 AI', 'MedMNIST']},
      bio: {
        en: 'Tenure-track Assistant Professor at Aalto University and Principal Investigator at the ELLIS Institute Finland, leading the Health Intelligence (HINT) group. Works on AI for health, including spatial intelligence, generative AI and multimodal deep learning; developed the MedMNIST benchmark. PhD from Shanghai Jiao Tong University, postdoc at EPFL.',
        zh: '阿尔托大学预聘制助理教授、ELLIS 芬兰研究所 PI,领导 Health Intelligence(HINT)课题组。研究健康领域的 AI,包括空间智能、生成式 AI 与多模态深度学习;MedMNIST 基准的开发者。上海交通大学博士,曾在 EPFL 从事博士后研究。'
      },
      links: {scholar: 'https://scholar.google.com/citations?user=EHkDyiUAAAAJ', linkedin: 'https://www.linkedin.com/in/yangjiancheng/', web: 'https://www.aalto.fi/en/people/jiancheng-yang', site: 'https://jiancheng-yang.com/'}
    },
    {
      id: 'li', tags: ['guidance', 'ct'], group: 'ai', editions: [2025], img: 'li.jpg',
      role: {en: 'Co-organiser 2025', zh: '2025 联合发起人'},
      name: {en: 'Xia Li', zh: 'Xia Li'},
      title: {en: 'Assoc. Prof. · Medical Imaging AI', zh: '副教授 · 医学影像 AI'},
      org: {en: 'Shanghai Jiao Tong University (ETH Zürich in 2025)', zh: '上海交通大学(2025 年时任职苏黎世联邦理工)'},
      focus: {en: ['Medical image analysis', 'Computer vision', 'Image-guided therapy', 'Machine learning'], zh: ['医学图像分析', '计算机视觉', '影像引导治疗', '机器学习']},
      bio: {
        en: 'Tenure-track Associate Professor at the School of Biomedical Engineering, Shanghai Jiao Tong University, leading the MedAPT (Medical AI for Precision Therapy) group. Applies machine learning and computer vision to medical image analysis for image-guided precision therapy. PhD in Computer Science and postdoc at ETH Zürich.',
        zh: '上海交通大学生物医学工程学院长聘教轨副教授,领导 MedAPT(Medical AI for Precision Therapy)课题组。将机器学习与计算机视觉用于医学图像分析和影像引导的精准治疗。苏黎世联邦理工计算机科学博士、博士后。'
      },
      links: {scholar: 'https://scholar.google.com/citations?user=XKGZhEcAAAAJ', linkedin: 'https://www.linkedin.com/in/xia-li-8b3bb8167', web: 'https://en.bme.sjtu.edu.cn/show-33-211.html', site: 'https://medapt.cn/'}
    },

    /* ======================= INDUSTRY & INVESTORS ======================= */
    {
      id: 'ma', tags: ['tavi', 'ct'], group: 'industry', editions: [2025], img: 'ma.jpg',
      name: {en: 'Chenming Ma', zh: 'Chenming Ma'},
      title: {en: 'Dr. · Interventional Cardiology', zh: '医生 · 心脏介入'},
      org: {en: 'Mercy TAVI', zh: 'Mercy TAVI'},
      focus: {en: ['TAVI', 'Procedure planning'], zh: ['TAVI', '术前规划']},
      bio: {
        en: 'Interventional cardiology, Mercy TAVI. Spoke at CardioAI 2025 in Zürich.',
        zh: '心脏介入,Mercy TAVI。2025 年在苏黎世 CardioAI 作报告。'
      },
      links: {}
    }
  ],

  problems: [
    /* ---------- from a clinician ---------- */
    {
      id: 'teer-guidance', tags: ['teer', 'echo', 'guidance'],
      short: {en: 'TEER guidance', zh: 'TEER 术中引导'}, kind: 'clinician', by: 'chen',
      title: {en: 'Real-time guidance for mitral TEER from transoesophageal echo', zh: '基于经食道超声的二尖瓣 TEER 术中实时引导'},
      body: {
        en: 'Heart surgery moved from open operations, where the surgeon sees the valve, to catheter procedures guided by ultrasound images that are hard to read. During TEER the operator has to find the leaflets, the device and the grasping zone in a moving 3D image, and the result depends heavily on experience.',
        zh: '心脏手术从医生能直视瓣膜的开胸手术,走向依靠难以判读的超声图像引导的导管手术。在 TEER 术中,术者要在跳动的三维图像里找到瓣叶、器械和夹合位置,结果高度依赖经验。'
      },
      need: {en: 'Real-time echo segmentation and tracking, 3D/4D ultrasound, device detection', zh: '实时超声分割与跟踪、三维 / 四维超声、器械识别'},
      data: {en: 'AutoClip multicentre study (NCT07632794)', zh: 'AutoClip 多中心研究(NCT07632794)'},
      src: {en: 'Posted by', zh: '提出人 ·'}
    },

    /* ---------- raised on the CardioAI stage ---------- */
    {
      id: 'twin-calibration', tags: ['twin', 'ep', 'mri'],
      short: {en: 'Digital-twin calibration', zh: '数字孪生校准'}, kind: 'talk', by: 'hu',
      title: {en: 'Cardiac digital twins that can be calibrated in clinical time', zh: '能在临床时间内完成校准的心脏数字孪生'},
      body: {
        en: 'Patient-specific electrophysiology models can already predict ablation targets and run virtual ablations. But calibrating a model to one patient is difficult, the computation is expensive and there is no standard way to build or validate them. These are what keep digital twins out of routine practice.',
        zh: '患者个体化的电生理模型已经可以预测消融靶点、进行虚拟消融。但把模型校准到某一位患者很难,计算成本高,构建和验证也缺乏标准。正是这些问题让数字孪生还进不了日常临床。'
      },
      need: {en: 'AI-based inverse methods, GPU simulation, uncertainty quantification', zh: 'AI 逆问题方法、GPU 仿真、不确定性量化'},
      data: {en: 'Multimodal imaging, ECG and fibrosis maps', zh: '多模态影像、心电图与纤维化分布'},
      src: {en: 'Raised in the CardioAI 2026 talk by', zh: '出自 CardioAI 2026 报告 ·'}
    },
    {
      id: 'rv-function', tags: ['echo', 'mri'],
      short: {en: 'RV function from 2D echo', zh: '二维超声评估右心室'}, kind: 'talk', by: 'xue',
      title: {en: 'Right-ventricular function from routine 2D echo', zh: '用常规二维超声评估右心室功能'},
      body: {
        en: 'Conventional 2D echocardiography assumes the ventricle is a sphere or an ellipsoid. That causes large errors and makes the irregularly shaped right ventricle hard to assess. 3D echo has low spatial and temporal resolution and is complex to perform.',
        zh: '常规二维超声心动图假设心室是球体或椭球体,这会带来明显误差,形状不规则的右心室尤其难以评估。三维超声的时空分辨率低,操作也复杂。'
      },
      need: {en: '3D reconstruction from 2D views, shape models, multi-view fusion', zh: '由二维切面重建三维、形状模型、多切面融合'},
      data: {en: 'Paired 2D echo with 3D echo or cardiac MRI as reference', zh: '二维超声,配对三维超声或心脏磁共振作参照'},
      src: {en: 'Raised in the CardioAI 2026 talk by', zh: '出自 CardioAI 2026 报告 ·'}
    },
    {
      id: 'preprocedural-grading', tags: ['echo', 'teer', 'tavi'],
      short: {en: 'Pre-procedural echo grading', zh: '术前超声评估'}, kind: 'talk', by: 'xue',
      title: {en: 'Less subjective echo assessment before an intervention', zh: '让介入术前的超声评估少一些主观性'},
      body: {
        en: 'Pre-procedural assessment follows guidelines with many parameter thresholds and decision steps. In practice each step is measured by hand from different views, and risk grading varies from reader to reader.',
        zh: '介入术前评估遵循指南,其中有大量参数阈值和决策步骤。实际工作中,每一步都要在不同切面上手工测量,风险分级因人而异。'
      },
      need: {en: 'Multi-view, multimodal echo analysis; guideline-aware decision support', zh: '多切面、多模态超声分析;与指南对齐的决策支持'},
      data: {en: 'Complete echo studies with the final clinical grading', zh: '完整的超声检查及最终临床分级'},
      src: {en: 'Raised in the CardioAI 2026 talk by', zh: '出自 CardioAI 2026 报告 ·'}
    },
    {
      id: 'echo-without-sonographer', tags: ['echo', 'wearables'],
      short: {en: 'Echo without a sonographer', zh: '无需超声医师的心超'}, kind: 'talk', by: 'zhou',
      title: {en: 'Echocardiography without a trained sonographer in the room', zh: '不依赖专业超声医师在场的超声心动图'},
      body: {
        en: 'Echo is essential for evaluating heart function, but it needs specialised equipment and trained people. That limits access and makes frequent or continuous assessment impractical, above all outside the imaging lab.',
        zh: '超声心动图是评估心功能的基本手段,但依赖专用设备和受过训练的人员。这限制了可及性,也让频繁或连续的评估难以实现,在影像科之外尤其如此。'
      },
      need: {en: 'Wearable ultrasound, automatic view acquisition, image quality control', zh: '可穿戴超声、自动获取切面、图像质量控制'},
      data: {en: 'Wearable and conventional echo acquired in the same patients', zh: '同一批患者的可穿戴与常规超声数据'},
      src: {en: 'Raised in the CardioAI 2026 talk by', zh: '出自 CardioAI 2026 报告 ·'}
    },
    {
      id: 'generative-validation', tags: ['genai', 'mri'],
      short: {en: 'Validating generative models', zh: '验证生成模型'}, kind: 'talk', by: 'cai',
      title: {en: 'Proving that generated cardiac images preserve real function', zh: '证明生成的心脏影像保留了真实的功能信息'},
      body: {
        en: 'Generative models can recover missing cardiac motion from sparse, noisy data. The open question is whether what they generate keeps the anatomy, timing and functional relationships that matter, across patients, diseases and scanners. Visual quality alone is not evidence.',
        zh: '生成模型可以从稀疏、有噪声的数据中恢复缺失的心脏运动。悬而未决的是:生成的内容是否在不同患者、疾病和设备之间保留了真正重要的解剖、时序和功能关系。仅有视觉质量并不构成证据。'
      },
      need: {en: 'Evaluation design, functional metrics, multi-centre validation', zh: '评估方法设计、功能学指标、多中心验证'},
      data: {en: 'Multi-centre imaging with functional ground truth', zh: '带功能学金标准的多中心影像'},
      src: {en: 'Raised in the CardioAI 2026 talk by', zh: '出自 CardioAI 2026 报告 ·'}
    },

    /* ---------- open problems, curated, no owner yet ---------- */
    {
      id: 'surgical-risk', tags: ['risk', 'surgery'],
      short: {en: 'Surgical risk prediction', zh: '手术风险预测'}, kind: 'open', by: null,
      title: {en: 'Surgical risk prediction for the patients current scores fit worst', zh: '为现有评分最不适用的患者预测手术风险'},
      body: {
        en: 'Heart teams rely on risk scores built from older surgical cohorts. They are least reliable where the decision is hardest: very old or frail patients, redo operations and combined procedures.',
        zh: '心脏团队依赖基于较早外科队列建立的风险评分。恰恰在决策最难的地方它们最不可靠:高龄或衰弱患者、再次手术以及联合手术。'
      },
      need: {en: 'Tabular and multimodal ML, calibration, external validation', zh: '表格与多模态机器学习、校准、外部验证'},
      data: {en: 'Institutional or national surgical registry', zh: '单中心或全国外科登记数据'},
      src: {en: 'Compiled by the CardioAI team', zh: '由 CardioAI 团队整理'}
    },
    {
      id: 'poaf', tags: ['ep', 'risk', 'surgery'],
      short: {en: 'Post-op atrial fibrillation', zh: '术后房颤预测'}, kind: 'open', by: null,
      title: {en: 'Predicting atrial fibrillation after cardiac surgery', zh: '预测心脏术后房颤'},
      body: {
        en: 'New atrial fibrillation is one of the most common complications after cardiac surgery. Knowing before the operation who is likely to develop it would let teams target prevention and monitoring.',
        zh: '新发房颤是心脏手术后最常见的并发症之一。如果术前就能知道谁更可能发生,团队就可以有针对性地预防和监测。'
      },
      need: {en: 'ECG deep learning, time-series models', zh: '心电图深度学习、时间序列模型'},
      data: {en: 'Pre-operative ECG, peri-operative records, post-operative rhythm monitoring', zh: '术前心电图、围术期记录、术后心律监测'},
      src: {en: 'Compiled by the CardioAI team', zh: '由 CardioAI 团队整理'}
    },
    {
      id: 'icu-warning', tags: ['icu', 'risk', 'surgery'],
      short: {en: 'ICU early warning', zh: '监护室早期预警'}, kind: 'open', by: null,
      title: {en: 'Early warning in the cardiac surgical ICU', zh: '心脏外科监护室的早期预警'},
      body: {
        en: 'Bleeding, tamponade and kidney injury after cardiac surgery announce themselves in monitor and lab trends hours before they are obvious. Today, catching them depends on who is watching.',
        zh: '心脏术后的出血、心包填塞和肾损伤,在变得明显之前的几个小时就已经反映在监护和化验的趋势里。目前能否及时发现,取决于当时谁在看。'
      },
      need: {en: 'Streaming time-series ML, alarm design with low false-alert rates', zh: '流式时间序列机器学习、低误报的报警设计'},
      data: {en: 'High-frequency ICU monitoring and lab data', zh: '高频监护数据与化验数据'},
      src: {en: 'Compiled by the CardioAI team', zh: '由 CardioAI 团队整理'}
    },
    {
      id: 'registry-extraction', tags: ['nlp', 'surgery'],
      short: {en: 'Registry from clinical notes', zh: '病历自动填登记'}, kind: 'open', by: null,
      title: {en: 'Filling registries from operative notes and discharge letters', zh: '从手术记录和出院小结自动填写登记数据'},
      body: {
        en: 'Cardiac registries are filled in by hand from free-text operative notes and discharge letters. It takes clinicians hours, and the data arrive late and incomplete.',
        zh: '心脏登记数据库靠人工从自由文本的手术记录和出院小结中摘录填写,耗费医生大量时间,数据还常常滞后、不完整。'
      },
      need: {en: 'Clinical NLP and LLMs, multilingual extraction, on-premise deployment', zh: '临床自然语言处理与大模型、多语言抽取、院内部署'},
      data: {en: 'Notes paired with existing registry entries', zh: '病历文本及对应的已有登记条目'},
      src: {en: 'Compiled by the CardioAI team', zh: '由 CardioAI 团队整理'}
    },
    {
      id: 'dissection-triage', tags: ['ct', 'surgery'],
      short: {en: 'Aortic dissection triage', zh: '主动脉夹层分诊'}, kind: 'open', by: null,
      title: {en: 'Flagging acute aortic dissection on emergency CT', zh: '在急诊 CT 上及时标记急性主动脉夹层'},
      body: {
        en: 'In acute aortic dissection every hour counts, yet the diagnosis can wait in a reading queue or be missed on a scan ordered for another reason.',
        zh: '急性主动脉夹层分秒必争,但诊断可能排在阅片队列里等待,也可能在为其他目的做的检查中被漏掉。'
      },
      need: {en: 'CT detection models, triage integration with the radiology workflow', zh: 'CT 检出模型、与放射科流程结合的分诊'},
      data: {en: 'Emergency CT with confirmed diagnoses', zh: '有确诊结果的急诊 CT'},
      src: {en: 'Compiled by the CardioAI team', zh: '由 CardioAI 团队整理'}
    }
  ]
};
