export type AppLanguage = 'en' | 'ta' | 'hi' | 'te' | 'ml';

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  ta: 'தமிழ் (Tamil)',
  hi: 'हिन्दी (Hindi)',
  te: 'తెలుగు (Telugu)',
  ml: 'മലയാളം (Malayalam)',
};

export const TRANSLATIONS: Record<
  AppLanguage,
  {
    tagline: string;
    heroTitle1: string;
    heroTitle2: string;
    heroDesc: string;
    getStarted: string;
    signIn: string;
    understand: string;
    understandDesc: string;
    validate: string;
    validateDesc: string;
    collaborate: string;
    collaborateDesc: string;
    nav: {
      overview: string;
      projects: string;
      discover: string;
      analysis: string;
      clarifications: string;
      recommendations: string;
      brief: string;
      progress: string;
      messages: string;
      notifications: string;
      settings: string;
      devProjects: string;
      devRequirements: string;
      devTasks: string;
      devAsk: string;
    };
    actions: {
      createProject: string;
      switchToDev: string;
      switchToClient: string;
      exit: string;
      welcome: string;
    };
  }
> = {
  en: {
    tagline: 'From Unclear Ideas to Validated Project Briefs',
    heroTitle1: 'Turn Vague Ideas Into',
    heroTitle2: 'Clear, Build-Ready Briefs.',
    heroDesc:
      'BriefReady uses AI to structure client ideas, surface missing details, and keep founders and developers aligned from day one.',
    getStarted: 'Get Started',
    signIn: 'Sign In',
    understand: 'Understand',
    understandDesc: 'Extract confirmed, unclear, and missing requirements automatically.',
    validate: 'Validate',
    validateDesc: 'Catch conflicts, scope risks, and missing details before coding.',
    collaborate: 'Collaborate',
    collaborateDesc: 'Sync developer progress and requirement Q&A in one place.',
    nav: {
      overview: 'Overview',
      projects: 'My Projects',
      discover: 'Discover Ideas',
      analysis: 'Requirement Analysis',
      clarifications: 'Clarifications',
      recommendations: 'Recommendations',
      brief: 'Project Brief',
      progress: 'Progress Tracker',
      messages: 'Messages',
      notifications: 'Notifications',
      settings: 'Settings',
      devProjects: 'Assigned Projects',
      devRequirements: 'Project Requirements',
      devTasks: 'Task Tracker',
      devAsk: 'Ask Client',
    },
    actions: {
      createProject: 'Create New Project',
      switchToDev: 'Switch to Developer Mode',
      switchToClient: 'Switch to Client Mode',
      exit: 'Sign Out',
      welcome: 'Welcome',
    },
  },
  ta: {
    tagline: 'தெளிவற்ற யோசனைகளிலிருந்து தெளிவான திட்ட விளக்கங்கள்',
    heroTitle1: 'தெளிவற்ற யோசனைகளை',
    heroTitle2: 'தெளிவான திட்டங்களாக மாற்றுங்கள்.',
    heroDesc:
      'BriefReady AI மூலம் வாடிக்கையாளர் தேவைகளை ஒழுங்கமைத்து, விடுபட்ட விவரங்களை கண்டறிந்து, டெவலப்பர்களுடன் இணைந்து செயல்படுங்கள்.',
    getStarted: 'தொடங்கவும்',
    signIn: 'உள்நுழைய',
    understand: 'புரிந்துகொள்',
    understandDesc: 'உறுதிப்படுத்தப்பட்ட மற்றும் தெளிவற்ற தேவைகளை தானாக பிரித்தெடுக்கும்.',
    validate: 'சரிபார்',
    validateDesc: 'குறியீட்டுக்கு முன் முரண்பாடுகள் மற்றும் விடுபட்ட விவரங்களை கண்டறியும்.',
    collaborate: 'இணைந்து செயல்படு',
    collaborateDesc: 'டெவலப்பர் முன்னேற்றம் மற்றும் கேள்விகளை ஒரே இடத்தில் கண்காணிக்கவும்.',
    nav: {
      overview: 'முகப்பு',
      projects: 'என் திட்டங்கள்',
      discover: 'யோசனைகள்',
      analysis: 'தேவை பகுப்பாய்வு',
      clarifications: 'தெளிவுபடுத்தல்',
      recommendations: 'பரிந்துரைகள்',
      brief: 'திட்ட சுருக்கம்',
      progress: 'முன்னேற்றம்',
      messages: 'செய்திகள்',
      notifications: 'அறிவிப்புகள்',
      settings: 'அமைப்புகள்',
      devProjects: 'ஒதுக்கப்பட்ட திட்டங்கள்',
      devRequirements: 'திட்ட தேவைகள்',
      devTasks: 'பணி கண்காணிப்பு',
      devAsk: 'வாடிக்கையாளரிடம் கேள்',
    },
    actions: {
      createProject: 'புதிய திட்டம் உருவாக்கு',
      switchToDev: 'டெவலப்பர் பயன்முறை',
      switchToClient: 'வாடிக்கையாளர் பயன்முறை',
      exit: 'வெளியேறு',
      welcome: 'நல்வரவு',
    },
  },
  hi: {
    tagline: 'अस्पष्ट विचारों से स्पष्ट प्रोजेक्ट ब्रीफ तक',
    heroTitle1: 'अधूरे विचारों को बदलें',
    heroTitle2: 'स्पष्ट प्रोजेक्ट ब्रीफ में।',
    heroDesc:
      'BriefReady AI की मदद से क्लाइंट की आवश्यकताओं को व्यवस्थित करें, कमियों को पहचानें और डेवलपर्स के साथ तालमेल बनाए रखें।',
    getStarted: 'शुरू करें',
    signIn: 'साइन इन करें',
    understand: 'समझें',
    understandDesc: 'पुष्ट और अस्पष्ट आवश्यकताओं को स्वचालित रूप से अलग करें।',
    validate: 'सत्यापित करें',
    validateDesc: 'कोडिंग से पहले विरोधाभास और छूटे हुए विवरण पकड़ें।',
    collaborate: 'सहयोग करें',
    collaborateDesc: 'डेवलपर प्रगति और प्रश्नोत्तर को एक ही स्थान पर ट्रैक करें।',
    nav: {
      overview: 'ओवरव्यू',
      projects: 'मेरे प्रोजेक्ट्स',
      discover: 'आइडिया खोजें',
      analysis: 'आवश्यकता विश्लेषण',
      clarifications: 'स्पष्टीकरण',
      recommendations: 'सुझाव',
      brief: 'प्रोजेक्ट ब्रीफ',
      progress: 'प्रगति ट्रैकर',
      messages: 'संदेश',
      notifications: 'सूचनाएं',
      settings: 'सेटिंग्स',
      devProjects: 'सौंपे गए प्रोजेक्ट्स',
      devRequirements: 'प्रोजेक्ट आवश्यकताएं',
      devTasks: 'टास्क ट्रैकर',
      devAsk: 'क्लाइंट से पूछें',
    },
    actions: {
      createProject: 'नया प्रोजेक्ट बनाएं',
      switchToDev: 'डेवलपर मोड',
      switchToClient: 'क्लाइंट मोड',
      exit: 'साइन आउट',
      welcome: 'स्वागत है',
    },
  },
  te: {
    tagline: 'అస్పష్ట ఆలోచనల నుండి స్పష్టమైన ప్రాజెక్ట్ బ్రీఫ్‌ల వరకు',
    heroTitle1: 'అస్పష్ట ఆలోచనలను',
    heroTitle2: 'స్పష్టమైన బ్రీఫ్‌లుగా మార్చండి.',
    heroDesc:
      'BriefReady AI తో క్లయింట్ అవసరాలను క్రమబద్ధీకరించండి, లోపాలను గుర్తించండి మరియు డెవలపర్లతో కలిసి పనిచేయండి.',
    getStarted: 'ప్రారంభించండి',
    signIn: 'సైన్ ఇన్',
    understand: 'అర్థం చేసుకోండి',
    understandDesc: 'నిర్ధారించిన మరియు అస్పష్టమైన అవసరాలను స్వయంచాలకంగా వేరు చేస్తుంది.',
    validate: 'ధృవీకరించండి',
    validateDesc: 'కోడింగ్‌కు ముందే విభేదాలు మరియు లోపాలను గుర్తిస్తుంది.',
    collaborate: 'సహకరించండి',
    collaborateDesc: 'డెవలపర్ పురోగతి మరియు సందేహాలను ఒకే చోట ట్రాక్ చేయండి.',
    nav: {
      overview: 'అవలోకనం',
      projects: 'నా ప్రాజెక్టులు',
      discover: 'ఆలోచనలు',
      analysis: 'అవసరాల విశ్లేషణ',
      clarifications: 'స్పష్టీకరణలు',
      recommendations: 'సిఫార్సులు',
      brief: 'ప్రాజెక్ట్ బ్రీఫ్',
      progress: 'పురోగతి ట్రాకర్',
      messages: 'సందేశాలు',
      notifications: 'నోటిఫికేషన్లు',
      settings: 'సెట్టింగ్స్',
      devProjects: 'కేటాయించిన ప్రాజెక్టులు',
      devRequirements: 'ప్రాజెక్ట్ అవసరాలు',
      devTasks: 'టాస్క్ ట్రాకర్',
      devAsk: 'క్లయింట్‌ను అడగండి',
    },
    actions: {
      createProject: 'కొత్త ప్రాజెక్ట్ సృష్టించండి',
      switchToDev: 'డెవలపర్ మోడ్',
      switchToClient: 'క్లయింట్ మోడ్',
      exit: 'సైన్ అవుట్',
      welcome: 'స్వాగతం',
    },
  },
  ml: {
    tagline: 'അവ്യക്തമായ ആശയങ്ങളിൽ നിന്ന് വ്യക്തമായ പ്രോജക്റ്റ് ബ്രീഫുകളിലേക്ക്',
    heroTitle1: 'അവ്യക്തമായ ആശയങ്ങളെ',
    heroTitle2: 'വ്യക്തമായ ബ്രീഫുകളാക്കുക.',
    heroDesc:
      'BriefReady AI ഉപയോഗിച്ച് ക്ലയന്റ് ആവശ്യകതകൾ ക്രമീകരിക്കുകയും വിട്ടുപോയ വിവരങ്ങൾ കണ്ടെത്തുകയും ചെയ്യുക.',
    getStarted: 'ആരംഭിക്കുക',
    signIn: 'സൈൻ ഇൻ',
    understand: 'മനസ്സിലാക്കുക',
    understandDesc: 'ഉറപ്പിച്ചതും അവ്യക്തവുമായ ആവശ്യകതകൾ സ്വയമേവ വേർതിരിക്കുന്നു.',
    validate: 'സാധൂകരിക്കുക',
    validateDesc: 'കോഡിംഗിന് മുമ്പ് വൈരുദ്ധ്യങ്ങൾ കണ്ടെത്തുന്നു.',
    collaborate: 'സഹകരിക്കുക',
    collaborateDesc: 'ഡെവലപ്പർ പുരോഗതിയും ചോദ്യങ്ങളും ഒരിടത്ത് ട്രാക്ക് ചെയ്യുക.',
    nav: {
      overview: 'അവലോകനം',
      projects: 'എന്റെ പ്രോജക്റ്റുകൾ',
      discover: 'ആശയങ്ങൾ',
      analysis: 'ആവശ്യകത വിശകലനം',
      clarifications: 'വ്യക്തതകൾ',
      recommendations: 'ശുപാർശകൾ',
      brief: 'പ്രോജക്റ്റ് ബ്രീഫ്',
      progress: 'പുരോഗതി ട്രാക്കർ',
      messages: 'സന്ദേശങ്ങൾ',
      notifications: 'അറിയിപ്പുകൾ',
      settings: 'സെറ്റിംഗ്സ്',
      devProjects: 'നൽകിയ പ്രോജക്റ്റുകൾ',
      devRequirements: 'പ്രോജക്റ്റ് ആവശ്യകതകൾ',
      devTasks: 'ടാസ്ക് ട്രാക്കർ',
      devAsk: 'ക്ലയന്റിനോട് ചോദിക്കുക',
    },
    actions: {
      createProject: 'പുതിയ പ്രോജക്റ്റ്',
      switchToDev: 'ഡെവലപ്പർ മോഡ്',
      switchToClient: 'ക്ലയന്റ് മോഡ്',
      exit: 'സൈൻ ഔട്ട്',
      welcome: 'സ്വാഗതം',
    },
  },
};
