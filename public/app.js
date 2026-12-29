(function () {
  /* 1. Sticky transparent-to-dark header */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile navigation toggle */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. EN / 中文 Bilingual Toggle */
  const i18n = {
    en: {
      navHome: "Home",
      navAbout: "About Us",
      navOrigin: "Konjac Origin",
      navProducts: "Products",
      navScience: "R&D & Smart Factory",
      navAdvantages: "Advantages",
      navInquiry: "Export Inquiry",
      heroTitle: "Unlocking Konjac Value,<br />Advancing Global Everyday Wellness",
      heroSub: "In Deep Strategic Partnership with Jinyujian Biotech · 50,000 m² Smart Transparent Factory · 40,700 Mu Forest Granary Ecosystem · Halal & FDA Approved",
      heroSearchBtn: "Explore",
      trust1: "50,000 m² Smart Factory",
      trust2: "HALAL & FDA Approved",
      trust3: "3 kcal / 100g Cooked",
      trust4: "20+ Series OEM / ODM",
      aboutTitle: "About SAVOR KJ & Jinyujian",
      aboutCopy: "Guided by the shared mission <em>\"Unlocking Konjac Value · Advancing Human Wellness,\"</em> <strong>SAVOR KJ</strong> (operated by <strong>Shenzhen Yuyan Health Technology Co., Ltd.</strong>) partners deeply with full-chain industry leader <strong>Sichuan Yanbian Jinyujian Biotechnology Co., Ltd.</strong> Backed by Jinyujian's RMB 350M Tri-Industry Demonstration Park in Panzhihua—featuring a <strong>50,000 m² transparent smart factory</strong>, 7,000+ m² germplasm research center, and 40,700 Mu provincial \"Tianfu Forest Granary\" konjac ecosystem—we deliver clean-label konjac rice and pure herbal teas worldwide.",
      learnMore: "Explore Industrial Park",
      thumb1: "Black Konjac",
      thumb2: "Shirataki Rice",
      thumb3: "Herbal Tea",
      thumb4: "Smart Factory",
      originTitle: "Tianfu Forest Granary & Smart Park",
      originP1: "Our supply chain is anchored in Yanbian County, Panzhihua—awarded Sichuan's 2024 \"Tianfu Forest Granary\" Provincial Modern Konjac Industrial Park. Across 8 townships, 40 villages, and 341 highland planting sites (plus 2,000+ Mu proprietary Yunnan-Sichuan bases), high-glucomannan konjac is sustainably intercropped beneath mango and navel orange orchards, generating 42,000 tons of annual fresh yield.",
      originP2: "In Hongge Town, our strategic partner Jinyujian Biotech built China's first konjac-themed Tri-Industry Demonstration Park (120+ Mu, RMB 350M planned investment), uniting a 7,000+ m² Germplasm Research Center, 2,000+ m² Innovation Institute, 2,000+ m² Pilot Workshop, and 50,000 m² transparent smart factory—delivering sulfur-free, room-temperature stable konjac grains ready in 8–10 minutes.",
      metric1: "Yanbian Konjac Ecosystem",
      metric2: "Transparent Smart Factory",
      metric3: "Annual Regional Yield",
      bCard1Title: "7,000+ m² Germplasm Center",
      bCard1Copy: "Proprietary konjac gene bank & cultivar breeding (Bulbil & Flower Konjac) linking 300+ farming households across 341 ecological sites.",
      bCard2Title: "50,000 m² Smart Transparent Plant",
      bCard2Copy: "Open-view automated production lines, 2,000+ m² innovation institute, and 2,000+ m² pilot workshop ensuring traceable batch consistency.",
      bCard3Title: "Precision Dehydration & Export",
      bCard3Copy: "Digital temp-humidity drying removes odor and moisture, cutting ocean freight costs while preserving crisp grain bounce.",
      productsTitle: "Flagship Product Series",
      productsDesc: "Clean-label, calorie-conscious everyday staples crafted for retail packs (1kg–5kg), modern supermarkets, and B2B wholesale export—backed by 20+ konjac OEM/ODM product lines.",
      requestCatalog: "Request Export Catalog",
      requestSample: "Request Wholesale / Sample",
      oemTitle: "20+ Full-Chain Konjac Product Series Available for Global OEM / ODM",
      oemSub: "Produced at Jinyujian's Panzhihua Smart Factory under GB 14881, HALAL & FDA quality standards",
      scienceTitle: "R&D, Standards & Smart Systems",
      scienceDesc: "Backed by national industry associations, leading food science universities, and Jinyujian's proprietary digital agriculture and precision drying control software.",
      advantagesTitle: "Core Advantages",
      cred1Title: "Transparent Smart Manufacturing",
      cred1Copy: "Open-view 50,000 m² smart factory and 2,000+ m² pilot workshop in Panzhihua—quality confidence backed by real-time digital process control.",
      cred2Title: "Global Export Channels",
      cred2Copy: "Active retail presence in the Philippines (Shopee: MrKonjac · TikTok Shop: Healthy Konjac PH), expanding across Southeast Asia, Middle East, and Africa.",
      cred3Title: "B2B, Retail & KOC Readiness",
      cred3Copy: "Factory-direct pricing for distributors and supermarkets, full OEM/ODM customization across 20+ series, plus free-sample programs for Philippines creators.",
      inquiryTitle: "Direct Export Desk",
      inquiryDesc: "Request product samples, OEM/ODM specifications, or wholesale quotations. Our international trade & partnership team responds within 24 business hours.",
      submitBtn: "Submit Export Inquiry",
      dockCall: "Call Us",
      dockEmail: "Email",
      dockInquiry: "Inquiry",
      domEyebrow: "CHINA DOMESTIC & FOODSERVICE SERIES",
      domTitle: "Domestic Retail & Catering Konjac Lineup",
      domSub: "Produced at Jinyujian's 50,000 m² Panzhihua Smart Factory under GB 14881 standards — supplying Chinese supermarkets, hotpot chains, light-meal brands, and global OEM/ODM buyers.",
      domCta: "Request Domestic / Catering Quote",
      dom1Title: "Doudou Fan Instant Konjac Rice (兜兜饭)",
      dom1Copy: "No-cook 10-minute instant konjac meal pouches (141g) with 9.2g dietary fiber per 100g rice & Low GI ≤ 55. Three rich flavors: Braised Pork, Mushroom Beef, and Sichuan Cowpea.",
      dom2Title: "Xiao Mo Yu Konjac Noodles (小魔玉低卡魔芋面)",
      dom2Copy: "Zero fat, zero alkaline odor, only 18 kcal per pouch. No boiling or soaking required—ready straight from the pack for fitness light meals, cold tossed bowls, and soups.",
      dom3Title: "Konjac Tripe & Omasum (魔芋千层肚 / 素毛肚)",
      dom3Copy: "Crisp, bouncy plant-based konjac tripe & thousand-layer omasum paired with crunchy tribute vegetable—zero fishy odor, ideal for Sichuan cold platters, hotpot chains, and snacks.",
      dom4Title: "Xiao Mo Yu Konjac Knots (小魔玉魔芋丝结)",
      dom4Copy: "Zero-fat, low-calorie shirataki knots (150g net, solid ≥100g) that lock in rich spicy broth—open-and-drop convenience for hotpot, skewers, oden, and cold salads.",
      dom5Title: "Hanshishou Konjac Pasta (憨食兽魔芋意面)",
      dom5Copy: "Ready-to-eat 0% fat konjac spaghetti (210g pasta + 33g real meat sauce pouch, 243g total). Two signature flavors: Black Pepper Beef Tenderloin & Rich Tomato Meat Sauce.",
      dom6Title: "Xiao Mo Yu Konjac Rice Skin (小魔玉魔芋米皮)",
      dom6Copy: "0 sucrose, 0 fat, ready-to-eat silky wide konjac rice-skin ribbons (155g, solid ≥120g). Smooth and bouncy for cold chili-oil tossing, light meals, and catering OEM/ODM (konjac tofu also available).",
      navUniversities: "Universities",
      uniEyebrow: "INDUSTRY · UNIVERSITY · RESEARCH ALLIANCE",
      uniTitle: "Strategic University & Academic Collaborations",
      uniDesc: "Together with strategic partner Jinyujian Biotech, we unite China's top food science, agricultural breeding, and engineering universities—driving innovation from highland germplasm research to clean-label functional nutrition.",
      uniStat1: "Top Partner Universities",
      uniStat2: "Konjac Breeding R&D",
      uniStat3: "Wild Germplasm Bank",
      uni1Tag: "Food Science #1 Globally",
      uni1Name: "Jiangnan University",
      uni1Sub: "Joint Nutrition Innovation Lab",
      uni1Copy: "Co-researching next-generation konjac dietary nutrition, gentle satiety mechanisms, low-GI grain formulation, and authentic rice bite with the world's #1 Food Science & Engineering discipline.",
      uni2Tag: "Food & Pharma Engineering",
      uni2Name: "Nanjing Normal University",
      uni2Sub: "School of Food Science & Pharmaceutical Engineering",
      uni2Copy: "Formal R&D cooperation on high-purity konjac glucomannan (KGM) hydrocolloid engineering, instant dietary fiber drink granules, and GB 14881 / GB 7718 quality standards.",
      uni3Tag: "35 Years Germplasm R&D",
      uni3Name: "Yunnan Agricultural University",
      uni3Sub: "Konjac Research Institute",
      uni3Copy: "Deep agronomic partnership collecting 10,000+ global wild konjac germplasm resources and breeding 8 proprietary new cultivars (including Bulbil Golden Konjac) with yields above 2 tons/Mu.",
      uni4Tag: "Social Practice Base",
      uni4Name: "Tsinghua University",
      uni4Sub: "School of Architecture Practice Base",
      uni4Copy: "Designated university social practice base supporting the spatial design and ecological integration of China's first konjac-themed Tri-Industry Demonstration Park in Panzhihua.",
      uni5Tag: "Talent Cooperation Model",
      uni5Name: "Panzhihua University",
      uni5Sub: "Provincial Enterprise-University Integration",
      uni5Copy: "Provincial enterprise-university talent cooperation benchmark aligning smart manufacturing, deep konjac processing R&D, and full-chain food engineering talent cultivation.",
      uni6Tag: "National Standards",
      uni6Name: "National Industry Alliances",
      uni6Sub: "Dietary Fiber & Food Safety Associations",
      uni6Copy: "Strategic agreements with the China Medicinal Biotechnology Association (Dietary Fiber Branch) and China Food & Drug Enterprise Quality & Safety Promotion Association.",
      navFounder: "Founder",
      founderKicker: "FOUNDER'S VISION · BRAND STORY",
      founderTitle: "Meet the Founder",
      founderQuote: "\"Healthy eating shouldn't feel like a sacrifice. Our vision is to bring China's finest highland konjac—crafted with honest, sulfur-free science—onto everyday dining tables around the world.\"",
      founderRole: "Founder, SAVOR KJ & Shenzhen Yuyan Health Technology Co., Ltd.",
      founderBio: "Driven by a long-term belief in \"origin rigor + product craft,\" our founder established Shenzhen Yuyan Health Technology Co., Ltd. and the global wellness brand SAVOR KJ. Through a deep strategic partnership with full-chain industry leader Sichuan Yanbian Jinyujian Biotechnology, he bridged Panzhihua's 50,000 m² transparent smart factory with modern consumer needs—launching clean-label dried konjac rice, low-GI instant konjac meals, 0-fat konjac noodles, and pure botanical teas across China, Southeast Asia, and international trade channels.",
      fp1Title: "Clean-Label Craft",
      fp1Desc: "Zero fat, zero sugar, sulfur-free formulations built for daily wellness.",
      fp2Title: "Source-to-Table Rigor",
      fp2Desc: "Direct integration with 40,700 Mu highland farms and smart manufacturing.",
      fp3Title: "Global Co-Creation",
      fp3Desc: "Empowering retail distributors, foodservice brands, and wellness creators worldwide.",
      lblName: "Full Name *",
      lblPhone: "Phone / WhatsApp / WeChat *",
      lblEmail: "Work Email *",
      lblCompany: "Company / Creator Handle",
      lblCountry: "Country / Market",
      lblType: "Partnership Type",
      lblProduct: "Interested Product",
    },
    zh: {
      navHome: "首页",
      navAbout: "关于我们",
      navOrigin: "魔芋产区与园区",
      navProducts: "产品系列",
      navScience: "科研与智慧智造",
      navUniversities: "高校合作",
      navAdvantages: "核心优势",
      navFounder: "创始人",
      navInquiry: "外贸询盘",
      heroTitle: "发掘魔芋价值，<br />助益全球日常健康",
      heroSub: "深度战略携手四川盐边金芋健生物科技 · 5 万㎡透明化智慧工厂 · 4.07 万亩天府森林粮库生态 · Halal 与 FDA 认证",
      heroSearchBtn: "搜索产品",
      trust1: "5 万㎡透明化智慧工厂",
      trust2: "HALAL 与 FDA 双认证",
      trust3: "熟重低至 3 千卡/100g",
      trust4: "20+ 全产业链 OEM/ODM",
      aboutTitle: "关于 SAVOR KJ 与战略伙伴金芋健",
      aboutCopy: "秉持“<em>发掘魔芋价值 · 助益人类健康</em>”的共同使命，<strong>SAVOR KJ</strong>（由<strong>深圳市芋言健康科技有限公司</strong>运营）与魔芋全产业链龙头<strong>四川盐边金芋健生物科技有限公司</strong>深度战略合作。依托金芋健位于攀枝花盐边红格镇、计划总投资 3.5 亿元的三产融合示范产业园——涵盖 <strong>5 万㎡透明化智慧工厂</strong>、7000+ ㎡魔芋种质研究中心与 4.07 万亩省级“天府森林粮库”林下产区，我们面向全球输出高品质魔芋主食与天然草本茶。",
      learnMore: "探索产业园与产区",
      thumb1: "黑魔芋米",
      thumb2: "白魔芋米",
      thumb3: "天然草本茶",
      thumb4: "透明智慧工厂",
      originTitle: "天府森林粮库与三产融合示范园",
      originP1: "核心供应链扎根攀枝花盐边县——2024 年度四川省“天府森林粮库”魔芋（林下种植）省级现代产业园区。全县覆盖 8 个乡镇、40 个村、341 个种植点，魔芋种植总面积达 4.07 万亩（叠加云川自有核心基地 2,000+ 亩），在芒果、脐橙果林下生态套种珠芽金魔芋与花魔芋，年产鲜魔芋 4.2 万吨。",
      originP2: "在盐边红格镇，战略伙伴金芋健建成国内首个魔芋主题三产融合示范产业园（占地 120 余亩、计划总投资 3.5 亿元），集 7000+ ㎡魔芋种质研究中心、2000+ ㎡创新研究院、2000+ ㎡中试车间与 5 万㎡透明化智慧工厂于一体，打造无硫、常温稳定、沸水 8–10 分钟即食的出口级魔芋米。",
      metric1: "盐边林下魔芋生态",
      metric2: "透明化智慧工厂",
      metric3: "区域年产鲜魔芋",
      bCard1Title: "7,000+ ㎡魔芋种质研究中心",
      bCard1Copy: "专注珠芽金魔芋与花魔芋良种选育及种质资源圃建设，联结 300 余户种植户与 341 个林下生态基地。",
      bCard2Title: "50,000 ㎡透明化智慧工厂",
      bCard2Copy: "3.5 亿元三产融合示范园核心载体，配备开放参观透明产线、2000+ ㎡创新研究院及中试车间。",
      bCard3Title: "数字精准控温干燥与出口",
      bCard3Copy: "精准去味脱水工艺实现常温长效储存，大幅降低海运物流成本，还原粒粒分明的弹润口感。",
      productsTitle: "核心出口产品系列",
      productsDesc: "专为海外商超、零售包装（1kg–5kg）与 B2B 批发打造的清洁标签低卡主食，依托金芋健 20+ 全产业链魔芋产品矩阵支持定制。",
      requestCatalog: "索取出口目录",
      requestSample: "申请批发报价 / 寄样",
      oemTitle: "依托金芋健智慧工厂，开放 20+ 魔芋全产业链系列全球 OEM / ODM 定制",
      oemSub: "严格执行 GB 14881 食品生产通用卫生规范、HALAL 清真与 FDA 出口合规标准",
      scienceTitle: "产学研合作与数字化智造体系",
      scienceDesc: "汇聚国家级膳食纤维行业协会、顶尖食品高校科研力量，以及金芋健自主研发的种植监测与精准干燥控制系统。",
      advantagesTitle: "企业核心优势",
      cred1Title: "透明化智慧智造底气",
      cred1Copy: "攀枝花 5 万㎡开放式透明产线智慧工厂与中试车间，配合数字化温湿度与工艺优化系统，品质全程可溯。",
      cred2Title: "全球出海与区域渠道",
      cred2Copy: "已在菲律宾落地 Shopee（MrKonjac）与 TikTok Shop（Healthy Konjac PH）官方渠道，并持续拓展东南亚、中东及非洲市场。",
      cred3Title: "B2B 批发、商超与达人赋能",
      cred3Copy: "提供工厂直供出口价、多语种合规包装定制，并为菲律宾 TikTok / Shopee 达人提供免费寄样与高佣合作。",
      inquiryTitle: "外贸与达人合作直通车",
      inquiryDesc: "欢迎咨询产品寄样、OEM/ODM 贴牌规格或整柜批发报价，我们的国际贸易团队将在 24 个工作小时内回复。",
      submitBtn: "提交出口询盘",
      dockCall: "电话咨询",
      dockEmail: "发邮件",
      dockInquiry: "在线询盘",
      domEyebrow: "中国国内商超与餐饮供应链系列",
      domTitle: "国内魔芋全品类产品矩阵",
      domSub: "依托金芋健攀枝花 5 万㎡智慧工厂按 GB 14881 标准生产，全面服务国内大型商超、火锅餐饮连锁、轻食品牌及全球 OEM/ODM 定制。",
      domCta: "咨询国内批发 / 餐饮直供",
      dom1Title: "兜兜饭 · 低 GI 10 分钟冲泡魔芋饭",
      dom1Copy: "不用开火 10 分钟吃好饭（141g/袋），米包低 GI ≤ 55、每 100g 含 9.2g 高膳食纤维；黑金台式卤肉、菌菇牛肉、川香豇豆三种风味换着吃。",
      dom2Title: "小魔玉 · 低卡魔芋面",
      dom2Copy: "0 脂肪、0 碱味、仅 18 kcal/袋，免煮免泡、饱腹轻盈，轻松适配减脂轻食、凉拌与汤面日常。",
      dom3Title: "魔芋千层肚 / 素毛肚冷吃三拼",
      dom3Copy: "魔芋精制、不腥不膻，搭配爽脆贡菜，适合川味冷吃拼盘、火锅餐饮连锁与麻辣休闲零食渠道。",
      dom4Title: "小魔玉 / 魔敢当 · 魔芋丝结",
      dom4Copy: "0 脂肪低热量（净含量 150g，固形物≥100g），吸汁入味、开袋就能下锅，火锅、串串、关东煮好搭档。",
      dom5Title: "憨食兽 · 魔芋意面（黑椒牛柳 / 番茄肉酱）",
      dom5Copy: "免煮即食 0% 脂肪魔芋面体（210g 面体 + 33g 真肉粒酱包，净含量 243g），黑椒牛柳酱与番茄肉酱两款经典风味。",
      dom6Title: "小魔玉 · 低卡魔芋米皮",
      dom6Copy: "0 蔗糖、0 脂肪、开袋即食（净含量 155g，固形物≥120g），晶莹爽滑、好吃无腹担，广泛适配凉拌轻食与餐饮商超 OEM/ODM（同步供应魔芋豆腐）。",
      uniEyebrow: "产学研深度协同 · 高校科研背书",
      uniTitle: "多所顶尖高校产学研战略合作",
      uniDesc: "携手战略伙伴金芋健生物科技，联合国内食品科学、农业育种与工程建筑领域多所知名高校，打通从高原良种选育到功能营养食品研发的全链路科研壁垒。",
      uniStat1: "深度合作知名高校",
      uniStat2: "魔芋育种科研积淀",
      uniStat3: "野生魔芋种质资源",
      uni1Tag: "食品学科全球第一",
      uni1Name: "江南大学",
      uni1Sub: "联合营养创新实验室",
      uni1Copy: "携手食品科学与工程全球排名第一学科，联合开展新一代魔芋营养健康、轻盈饱腹机理、低 GI 配方及真米粒口感仿真研发。",
      uni2Tag: "食品与制药工程",
      uni2Name: "南京师范大学",
      uni2Sub: "食品与制药工程学院产学研合作",
      uni2Copy: "围绕高纯度魔芋葡甘聚糖（KGM）水胶体工程、膳食纤维冲剂颗粒成型工艺及 GB 14881 / GB 7718 品质标准展开深度联合研发。",
      uni3Tag: "35 年魔芋育种",
      uni3Name: "云南农业大学",
      uni3Sub: "魔芋研究所深度育种合作",
      uni3Copy: "35 年持续深耕魔芋良种繁育，累计收集全球野生魔芋种质资源 10,000+ 份，自主选育珠芽金魔芋等 8 个新品种，亩产稳定突破 2 吨。",
      uni4Tag: "高校社会实践基地",
      uni4Name: "清华大学",
      uni4Sub: "建筑学院社会实践基地",
      uni4Copy: "获授清华大学建筑学院社会实践基地，共同赋能攀枝花国内首个魔芋主题三产融合示范产业园的空间美学与生态乡村振兴实践。",
      uni5Tag: "省校企人才示范",
      uni5Name: "攀枝花学院",
      uni5Sub: "省校企人才合作示范单位",
      uni5Copy: "深化“校企双进”产教融合机制，围绕魔芋种植、精深加工工艺、食品研发与智慧工厂运营开展全产业链定向人才培养与技术对接。",
      uni6Tag: "国家级行业标准",
      uni6Name: "国家级行业协会共建",
      uni6Sub: "膳食纤维分会 · 食药企质促会",
      uni6Copy: "与中国医药生物技术协会膳食纤维技术分会、中国食品药品企业质量安全促进会签署战略合作协议，持续引领行业质量与健康标准。",
      founderKicker: "创始人寄语 · 品牌初心",
      founderTitle: "创始人介绍",
      founderQuote: "「健康饮食不该是一场苦行。我们希望把中国高山最纯净的无硫魔芋，用更懂现代人的方式，带进全球每一个家庭的一日三餐。」",
      founderRole: "SAVOR KJ 品牌创始人 · 深圳市芋言健康科技有限公司创始人",
      founderBio: "深耕大健康功能食品与跨境新消费赛道，始终坚持「源头把控 + 产品力驱动」的长期主义理念。通过与四川盐边金芋健生物科技达成全产业链深度战略合作，将攀枝花 5 万㎡透明智慧工厂的科研成果转化为更贴合年轻一代的免煮魔芋米、低 GI 冲泡饭、低卡魔芋面与天然草本茶，推动品牌在东南亚 Shopee、TikTok Shop 及国内多渠道稳步成长，持续链接全球分销商与健康生活达人。",
      fp1Title: "极致清洁标签",
      fp1Desc: "坚持 0 脂肪、0 蔗糖与无硫魔芋工艺，让日常控卡无负担。",
      fp2Title: "全链源头直控",
      fp2Desc: "深度绑定 4.07 万亩高原生态产区与 5 万㎡透明化智慧工厂。",
      fp3Title: "全球健康共创",
      fp3Desc: "携手海外分销商、商超渠道与健康生活达人，共建全球魔芋新生态。",
      lblName: "您的姓名 *",
      lblPhone: "联系电话 / 微信 / WhatsApp *",
      lblEmail: "工作邮箱 *",
      lblCompany: "公司名称 / 达人账号",
      lblCountry: "国家 / 目标市场",
      lblType: "合作类型",
      lblProduct: "意向产品",
    },
  };

  let currentLang = "en";
  const langButtons = [document.getElementById("langToggle"), document.getElementById("langToggleMobile")].filter(Boolean);
  function toggleLanguage() {
    currentLang = currentLang === "en" ? "zh" : "en";
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    langButtons.forEach((btn) => {
      btn.textContent = currentLang === "en" ? "中" : "EN";
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });
  }
  langButtons.forEach((btn) => btn.addEventListener("click", toggleLanguage));

  /* 4. Full-bleed Hero Carousel + Mobile Touch Swipe */
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".slider-dot"));
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  const slider = document.getElementById("heroSlider");
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (slides.length > 1) {
    if (prevBtn) prevBtn.addEventListener("click", () => { goToSlide(currentSlide - 1); startAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goToSlide(currentSlide + 1); startAutoSlide(); });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide || 0));
        startAutoSlide();
      });
    });
    if (slider) {
      slider.addEventListener("mouseenter", stopAutoSlide);
      slider.addEventListener("mouseleave", startAutoSlide);
      let touchStartX = 0;
      slider.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      slider.addEventListener("touchend", (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
          startAutoSlide();
        }
      }, { passive: true });
    }
    startAutoSlide();
  }

  /* 5. Hero Search Bar -> highlight matching products + clear feedback */
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const searchFeedback = document.getElementById("searchFeedback");
  const productCards = Array.from(document.querySelectorAll(".series-card"));

  if (heroSearchForm && heroSearchInput) {
    heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = heroSearchInput.value.trim();
      const q = raw.toLowerCase();
      let firstMatch = null;
      let matchCount = 0;

      productCards.forEach((card) => {
        const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
        const match = q && keywords.includes(q);
        card.classList.toggle("is-highlighted", Boolean(match));
        if (match) {
          matchCount += 1;
          if (!firstMatch) firstMatch = card;
        }
      });

      if (searchFeedback) {
        if (!q) {
          searchFeedback.textContent = "";
        } else if (matchCount > 0) {
          searchFeedback.textContent = `Found ${matchCount} matching product${matchCount > 1 ? "s" : ""} for "${raw}".`;
        } else {
          searchFeedback.textContent = `No exact match for "${raw}". Showing all flagship products below.`;
        }
      }

      const target = firstMatch || document.getElementById("products");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* 6. Product card "Request Wholesale / Sample" CTA -> prefill inquiry dropdown */
  const productSelect = document.getElementById("productSelect");
  document.querySelectorAll(".inquire-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-product");
      if (productSelect && product) {
        const opt = Array.from(productSelect.options).find((o) => o.value === product);
        if (opt) {
          productSelect.value = opt.value;
          productSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      const target = document.getElementById("inquiry");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* 7. Export Inquiry Form -> POST /api/inquiries (Firestore savorkj-db) */
  const form = document.getElementById("inquiryForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "Submitting your inquiry...";
      submitBtn.disabled = true;

      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const res = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          statusEl.className = "form-status ok";
          statusEl.textContent = `Thank you! Inquiry received (Ref: ${json.id}). Our export team will reply within 24 business hours.`;
          form.reset();
        } else {
          throw new Error(json.error || "Submission failed");
        }
      } catch (err) {
        statusEl.className = "form-status err";
        statusEl.textContent = "Could not reach the inquiry server right now. Please try again in a moment.";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
