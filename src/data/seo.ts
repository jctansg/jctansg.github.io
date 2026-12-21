import type { Lang } from '../lib/locales'

/*
  Localized search + social metadata for the two pages that have real
  translated URLs: the landing page and the sticker book. Everything else is
  English-only and builds its metadata from src/content.ts.
*/
export type SeoCopy = {
  title: string
  description: string
  keywords: string
}

export const SEO_TEXT: Record<Lang, { home: SeoCopy; badges: SeoCopy }> = {
  en: {
    home: {
      title: 'JC Tan SG — AI tools, trainings & loud experiments',
      description:
        'Portfolio of JC Tan SG: 46 free, private AI tools, web apps, utilities and games, plus AI training.',
      keywords: 'JC Tan SG, AI tools, AI training, web apps, games, Singapore',
    },
    badges: {
      title: 'Badges & certificates — JC Tan SG',
      description:
        'A sticker book of certificates and badges for milestones big, small and slightly unhinged — proof of work from JC Tan SG.',
      keywords: 'JC Tan SG, badges, certificates, AI training, portfolio',
    },
  },
  zh: {
    home: {
      title: 'JC Tan SG — AI 工具、培训与大声的实验',
      description: 'JC Tan SG 的作品集：46 个免费、私密的 AI 工具、网页应用、实用工具与游戏，还有 AI 培训。',
      keywords: 'JC Tan SG, AI 工具, AI 培训, 网页应用, 游戏, 新加坡',
    },
    badges: {
      title: '徽章与证书 — JC Tan SG',
      description: '一本装满证书与徽章的贴纸本，纪念大大小小、甚至有点离谱的里程碑——JC Tan SG 的作品为证。',
      keywords: 'JC Tan SG, 徽章, 证书, AI 培训, 作品集',
    },
  },
  hi: {
    home: {
      title: 'JC Tan SG — AI टूल, ट्रेनिंग और ज़ोरदार प्रयोग',
      description:
        'JC Tan SG का पोर्टफोलियो: 46 मुफ़्त, निजी AI टूल, वेब ऐप, यूटिलिटी और गेम, साथ में AI ट्रेनिंग।',
      keywords: 'JC Tan SG, AI टूल, AI ट्रेनिंग, वेब ऐप, गेम, सिंगापुर',
    },
    badges: {
      title: 'बैज और सर्टिफिकेट — JC Tan SG',
      description:
        'बड़े, छोटे और थोड़े पागलपन भरे पड़ावों के लिए सर्टिफिकेट और बैज की स्टिकर बुक — JC Tan SG के काम का सबूत।',
      keywords: 'JC Tan SG, बैज, सर्टिफिकेट, AI ट्रेनिंग, पोर्टफोलियो',
    },
  },
  es: {
    home: {
      title: 'JC Tan SG — herramientas de IA, formación y experimentos estridentes',
      description:
        'Portafolio de JC Tan SG: 46 herramientas de IA, apps web, utilidades y juegos gratuitos y privados, más formación en IA.',
      keywords: 'JC Tan SG, herramientas de IA, formación en IA, apps web, juegos, Singapur',
    },
    badges: {
      title: 'Insignias y certificados — JC Tan SG',
      description:
        'Un álbum de pegatinas con certificados e insignias para hitos grandes, pequeños y un poco desquiciados: prueba de trabajo de JC Tan SG.',
      keywords: 'JC Tan SG, insignias, certificados, formación en IA, portafolio',
    },
  },
  fr: {
    home: {
      title: 'JC Tan SG — outils IA, formations et expériences qui font du bruit',
      description:
        'Portfolio de JC Tan SG : 46 outils IA, applis web, utilitaires et jeux gratuits et privés, plus des formations IA.',
      keywords: 'JC Tan SG, outils IA, formation IA, applis web, jeux, Singapour',
    },
    badges: {
      title: 'Badges et certificats — JC Tan SG',
      description:
        'Un carnet de stickers de certificats et badges pour les étapes grandes, petites et un peu déjantées — preuves de travail de JC Tan SG.',
      keywords: 'JC Tan SG, badges, certificats, formation IA, portfolio',
    },
  },
  id: {
    home: {
      title: 'JC Tan SG — alat AI, pelatihan & eksperimen nyaring',
      description:
        'Portofolio JC Tan SG: 46 alat AI, aplikasi web, utilitas, dan game gratis serta privat, plus pelatihan AI.',
      keywords: 'JC Tan SG, alat AI, pelatihan AI, aplikasi web, game, Singapura',
    },
    badges: {
      title: 'Lencana & sertifikat — JC Tan SG',
      description: 'Buku stiker berisi sertifikat dan lencana untuk pencapaian besar, kecil, dan agak edan — bukti karya JC Tan SG.',
      keywords: 'JC Tan SG, lencana, sertifikat, pelatihan AI, portofolio',
    },
  },
  pt: {
    home: {
      title: 'JC Tan SG — ferramentas de IA, treinamentos e experimentos barulhentos',
      description:
        'Portfólio de JC Tan SG: 46 ferramentas de IA, apps web, utilitários e jogos gratuitos e privados, além de treinamentos em IA.',
      keywords: 'JC Tan SG, ferramentas de IA, treinamento em IA, apps web, jogos, Singapura',
    },
    badges: {
      title: 'Emblemas e certificados — JC Tan SG',
      description: 'Um álbum de adesivos com certificados e emblemas para marcos grandes, pequenos e meio doidos — prova de trabalho de JC Tan SG.',
      keywords: 'JC Tan SG, emblemas, certificados, treinamento em IA, portfólio',
    },
  },
  ru: {
    home: {
      title: 'JC Tan SG — ИИ-инструменты, обучение и громкие эксперименты',
      description:
        'Портфолио JC Tan SG: 46 бесплатных приватных ИИ-инструментов, веб-приложений, утилит и игр, а также обучение ИИ.',
      keywords: 'JC Tan SG, ИИ-инструменты, обучение ИИ, веб-приложения, игры, Сингапур',
    },
    badges: {
      title: 'Значки и сертификаты — JC Tan SG',
      description: 'Альбом наклеек с сертификатами и значками для важных, мелких и слегка безумных вех — подтверждение работы JC Tan SG.',
      keywords: 'JC Tan SG, значки, сертификаты, обучение ИИ, портфолио',
    },
  },
  ar: {
    home: {
      title: 'JC Tan SG — أدوات ذكاء اصطناعي وتدريب وتجارب صاخبة',
      description:
        'أعمال JC Tan SG: 46 أداة ذكاء اصطناعي وتطبيق ويب وأداة مساعدة ولعبة مجانية وخاصة، إضافة إلى تدريب الذكاء الاصطناعي.',
      keywords: 'JC Tan SG, أدوات ذكاء اصطناعي, تدريب ذكاء اصطناعي, تطبيقات ويب, ألعاب, سنغافورة',
    },
    badges: {
      title: 'الشارات والشهادات — JC Tan SG',
      description: 'ألبوم ملصقات من الشهادات والشارات لإنجازات كبيرة وصغيرة ومجنونة قليلًا — دليل عمل من JC Tan SG.',
      keywords: 'JC Tan SG, شارات, شهادات, تدريب ذكاء اصطناعي, أعمال',
    },
  },
  ja: {
    home: {
      title: 'JC Tan SG — AIツール、研修、派手な実験',
      description:
        'JC Tan SGのポートフォリオ。無料でプライベートなAIツール、Webアプリ、ユーティリティ、ゲーム46点に加え、AI研修。',
      keywords: 'JC Tan SG, AIツール, AI研修, Webアプリ, ゲーム, シンガポール',
    },
    badges: {
      title: 'バッジと認定証 — JC Tan SG',
      description: '大きな、小さな、ちょっとイカれたマイルストーンを記念する認定証とバッジのシール帳。JC Tan SGの仕事の証。',
      keywords: 'JC Tan SG, バッジ, 認定証, AI研修, ポートフォリオ',
    },
  },
  ko: {
    home: {
      title: 'JC Tan SG — AI 도구, 교육, 요란한 실험',
      description: 'JC Tan SG 포트폴리오: 무료·비공개 AI 도구, 웹 앱, 유틸리티, 게임 46개와 AI 교육.',
      keywords: 'JC Tan SG, AI 도구, AI 교육, 웹 앱, 게임, 싱가포르',
    },
    badges: {
      title: '배지 & 자격증 — JC Tan SG',
      description: '크고 작고 살짝 미친 이정표를 위한 자격증과 배지 스티커북 — JC Tan SG의 작업 증명.',
      keywords: 'JC Tan SG, 배지, 자격증, AI 교육, 포트폴리오',
    },
  },
  vn: {
    home: {
      title: 'JC Tan SG — công cụ AI, đào tạo & thử nghiệm ồn ào',
      description:
        'Hồ sơ JC Tan SG: 46 công cụ AI, ứng dụng web, tiện ích và trò chơi miễn phí, riêng tư, cùng đào tạo AI.',
      keywords: 'JC Tan SG, công cụ AI, đào tạo AI, ứng dụng web, trò chơi, Singapore',
    },
    badges: {
      title: 'Huy hiệu & chứng chỉ — JC Tan SG',
      description: 'Sổ sticker gồm chứng chỉ và huy hiệu cho những cột mốc lớn, nhỏ và hơi điên rồ — bằng chứng công việc của JC Tan SG.',
      keywords: 'JC Tan SG, huy hiệu, chứng chỉ, đào tạo AI, hồ sơ',
    },
  },
}
