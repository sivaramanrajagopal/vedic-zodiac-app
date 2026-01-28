// Current language state (default: English)
let currentLanguage = 'en';

// Bilingual database of all 12 Vedic zodiac signs with categorized significations
const rashiData = {
    mesha: {
        name: {
            en: "Mesha (Aries)",
            ta: "மேஷம் (மேடம்)"
        },
        symbol: "♈",
        element: {
            en: "Fire",
            ta: "நெருப்பு"
        },
        bodyPart: {
            en: "Head, Brain",
            ta: "தலை, மூளை"
        },
        personality: {
            en: "Bold, courageous, independent, pioneering, energetic, competitive, and action-oriented. Natural leaders with strong initiative and determination.",
            ta: "தைரியமான, சுதந்திரமான, முன்னோடி, ஆற்றல் மிக்க, போட்டி உணர்வு கொண்ட மற்றும் செயல் சார்ந்தவர்கள். வலுவான முன்முயற்சி மற்றும் உறுதியுடன் இயற்கையான தலைவர்கள்."
        },
        career: {
            en: "Military, sports, entrepreneurship, leadership roles, surgery, engineering, law enforcement, and any field requiring courage and quick decisions.",
            ta: "இராணுவம், விளையாட்டு, தொழில் முனைவோர், தலைமைப் பதவிகள், அறுவை சிகிச்சை, பொறியியல், சட்ட அமலாக்கம் மற்றும் தைரியம் மற்றும் விரைவான முடிவுகள் தேவைப்படும் எந்த துறையிலும்."
        },
        relationships: {
            en: "Passionate, direct, and honest in relationships. Can be impulsive. Values independence but loyal to loved ones. May need to work on patience.",
            ta: "உறவுகளில் உணர்ச்சிவசப்பட்ட, நேரடியான மற்றும் நேர்மையானவர்கள். சுதந்திரத்தை மதிக்கிறார்கள் ஆனால் அன்புக்குரியவர்களுக்கு விசுவாசமானவர்கள். பொறுமையில் வேலை செய்ய வேண்டியிருக்கலாம்."
        },
        health: {
            en: "Prone to head injuries, fevers, inflammation, high blood pressure, and stress-related issues. Need regular physical activity to channel energy.",
            ta: "தலை காயங்கள், காய்ச்சல், வீக்கம், உயர் இரத்த அழுத்தம் மற்றும் மன அழுத்தம் தொடர்பான பிரச்சினைகள் ஏற்படலாம். ஆற்றலை சரியாக பயன்படுத்த தொடர்ச்சியான உடல் செயல்பாடு தேவை."
        },
        strengths: {
            en: "Courage, leadership, innovation, quick thinking, self-confidence, enthusiasm, and ability to start new ventures successfully.",
            ta: "தைரியம், தலைமைத்துவம், புதுமை, விரைவான சிந்தனை, தன்னம்பிக்கை, உற்சாகம் மற்றும் புதிய முயற்சிகளை வெற்றிகரமாக தொடங்கும் திறன்."
        },
        challenges: {
            en: "Impatience, impulsiveness, aggression, ego conflicts, tendency to start but not finish projects, and difficulty with teamwork.",
            ta: "பொறுமையின்மை, முன்கோபம், அகங்காரம், திட்டங்களை தொடங்கி முடிக்காத போக்கு மற்றும் குழுப்பணியில் சிரமம்."
        }
    },
    vrishabha: {
        name: {
            en: "Vrishabha (Taurus)",
            ta: "ரிஷபம் (இடபம்)"
        },
        symbol: "♉",
        element: {
            en: "Earth",
            ta: "பூமி"
        },
        bodyPart: {
            en: "Face, Throat, Neck",
            ta: "முகம், தொண்டை, கழுத்து"
        },
        personality: {
            en: "Patient, reliable, practical, determined, sensual, and appreciative of beauty and comfort. Values stability and material security.",
            ta: "பொறுமையான, நம்பகமான, நடைமுறை, உறுதியான, உணர்ச்சிவசப்பட்ட மற்றும் அழகு மற்றும் வசதியை பாராட்டுபவர்கள். நிலைத்தன்மை மற்றும் பொருள் பாதுகாப்பை மதிக்கிறார்கள்."
        },
        career: {
            en: "Banking, finance, real estate, agriculture, music, arts, luxury goods, food industry, and any field involving wealth management or material resources.",
            ta: "வங்கி, நிதி, ரியல் எஸ்டேட், விவசாயம், இசை, கலைகள், ஆடம்பர பொருட்கள், உணவு துறை மற்றும் செல்வ மேலாண்மை அல்லது பொருள் வளங்கள் சம்பந்தப்பட்ட எந்த துறையிலும்."
        },
        relationships: {
            en: "Loyal, affectionate, and devoted partners. Values long-term commitment. Can be possessive. Expresses love through physical comfort and gifts.",
            ta: "விசுவாசமான, அன்பான மற்றும் அர்ப்பணிப்புள்ள துணைவர்கள். நீண்ட கால அர்ப்பணிப்பை மதிக்கிறார்கள். உடல் வசதி மற்றும் பரிசுகள் மூலம் அன்பை வெளிப்படுத்துகிறார்கள்."
        },
        health: {
            en: "Throat problems, thyroid issues, neck pain, weight gain tendency. Should watch diet and maintain regular exercise routine.",
            ta: "தொண்டை பிரச்சினைகள், தைராய்டு பிரச்சினைகள், கழுத்து வலி, எடை அதிகரிப்பு போக்கு. உணவைக் கவனித்து தொடர்ச்சியான உடற்பயிற்சி முறையை பராமரிக்க வேண்டும்."
        },
        strengths: {
            en: "Persistence, reliability, patience, financial acumen, artistic sensibility, and ability to build lasting value.",
            ta: "விடாமுயற்சி, நம்பகத்தன்மை, பொறுமை, நிதி புத்திசாலித்தனம், கலை உணர்வு மற்றும் நீடித்த மதிப்பை உருவாக்கும் திறன்."
        },
        challenges: {
            en: "Stubbornness, resistance to change, materialism, possessiveness, and tendency to overindulge in sensory pleasures.",
            ta: "பிடிவாதம், மாற்றத்திற்கு எதிர்ப்பு, பொருள் சார்ந்த சிந்தனை, உடைமை உணர்வு மற்றும் உணர்வு இன்பங்களில் அதிகமாக ஈடுபடும் போக்கு."
        }
    },
    mithuna: {
        name: {
            en: "Mithuna (Gemini)",
            ta: "மிதுனம் (இரட்டை)"
        },
        symbol: "♊",
        element: {
            en: "Air",
            ta: "காற்று"
        },
        bodyPart: {
            en: "Shoulders, Arms, Hands",
            ta: "தோள்கள், கைகள்"
        },
        personality: {
            en: "Intellectual, communicative, adaptable, curious, witty, and versatile. Quick learners who thrive on mental stimulation and variety.",
            ta: "அறிவுசார், தொடர்பு திறன் உள்ள, மாறுதல் திறன் கொண்ட, ஆர்வமுள்ள, புத்திசாலி மற்றும் பல்துறை. மன தூண்டுதல் மற்றும் பல்வேறு விஷயங்களில் செழிக்கும் விரைவான கற்பவர்கள்."
        },
        career: {
            en: "Writing, journalism, teaching, sales, marketing, communications, translation, social media, technology, and any field requiring versatile communication.",
            ta: "எழுத்து, பத்திரிகை, கற்பித்தல், விற்பனை, மார்க்கெட்டிங், தொடர்பு, மொழிபெயர்ப்பு, சமூக ஊடகம், தொழில்நுட்பம் மற்றும் பல்துறை தொடர்பு தேவைப்படும் எந்த துறையிலும்."
        },
        relationships: {
            en: "Intellectually stimulating partners who value communication. Can be inconsistent. Need mental connection along with emotional bond.",
            ta: "தொடர்பு திறனை மதிக்கும் அறிவுசார் தூண்டுதல் கொண்ட துணைவர்கள். உணர்ச்சி பிணைப்புடன் மன இணைப்பு தேவை."
        },
        health: {
            en: "Nervous system disorders, respiratory issues, shoulder and arm problems, anxiety. Need mental relaxation and breathing exercises.",
            ta: "நரம்பு மண்டல கோளாறுகள், சுவாச பிரச்சினைகள், தோள்கள் மற்றும் கை பிரச்சினைகள், கவலை. மன ஓய்வு மற்றும் சுவாச பயிற்சிகள் தேவை."
        },
        strengths: {
            en: "Communication skills, adaptability, quick learning, networking ability, logical thinking, and versatility.",
            ta: "தொடர்பு திறன், மாற்றுத்திறன், விரைவான கற்றல், நெட்வொர்க்கிங் திறன், தர்க்க சிந்தனை மற்றும் பல்துறை திறன்."
        },
        challenges: {
            en: "Restlessness, superficiality, inconsistency, difficulty with commitment, scattered focus, and tendency to gossip.",
            ta: "அமைதியின்மை, மேலோட்டமான தன்மை, நிலையற்ற தன்மை, கவனம் சிதறல் மற்றும் வதந்தி பரப்பும் போக்கு."
        }
    },
    karka: {
        name: {
            en: "Karka (Cancer)",
            ta: "கடகம் (நண்டு)"
        },
        symbol: "♋",
        element: {
            en: "Water",
            ta: "நீர்"
        },
        bodyPart: {
            en: "Chest, Breasts, Stomach",
            ta: "மார்பு, வயிறு"
        },
        personality: {
            en: "Emotional, nurturing, intuitive, protective, sensitive, and family-oriented. Deep feelings with strong attachment to home and tradition.",
            ta: "உணர்ச்சிவசப்பட்ட, பராமரிக்கும், உள்ளுணர்வு, பாதுகாப்பு, உணர்திறன் மற்றும் குடும்பம் சார்ந்த. வீடு மற்றும் பாரம்பரியத்துடன் வலுவான இணைப்பு கொண்ட ஆழமான உணர்வுகள்."
        },
        career: {
            en: "Healthcare, nursing, counseling, hospitality, food industry, real estate, childcare, social work, and any nurturing profession.",
            ta: "சுகாதாரம், செவிலியர், ஆலோசனை, விருந்தோம்பல், உணவு துறை, ரியல் எஸ்டேட், குழந்தை பராமரிப்பு, சமூக பணி மற்றும் எந்த பராமரிப்பு தொழிலிலும்."
        },
        relationships: {
            en: "Deeply caring and devoted. Values emotional security. Can be moody. Strong family bonds. Needs reciprocal emotional support.",
            ta: "ஆழமாக அக்கறை மற்றும் அர்ப்பணிப்பு உள்ளவர்கள். உணர்ச்சி பாதுகாப்பை மதிக்கிறார்கள். வலுவான குடும்ப பிணைப்புகள். பரஸ்பர உணர்ச்சி ஆதரவு தேவை."
        },
        health: {
            en: "Digestive issues, stomach problems, emotional eating, water retention, breast-related issues. Emotional stress affects physical health.",
            ta: "செரிமான பிரச்சினைகள், வயிறு பிரச்சினைகள், உணர்ச்சி சாப்பாடு, நீர் தேக்கம், மார்பு தொடர்பான பிரச்சினைகள். உணர்ச்சி மன அழுத்தம் உடல் ஆரோக்கியத்தை பாதிக்கிறது."
        },
        strengths: {
            en: "Empathy, intuition, loyalty, nurturing ability, emotional intelligence, and strong memory for emotional experiences.",
            ta: "பரிவு, உள்ளுணர்வு, விசுவாசம், பராமரிப்பு திறன், உணர்ச்சி நுண்ணறிவு மற்றும் உணர்ச்சி அனுபவங்களுக்கான வலுவான நினைவாற்றல்."
        },
        challenges: {
            en: "Mood swings, over-sensitivity, clinginess, difficulty letting go of past, tendency to be passive-aggressive.",
            ta: "மனநிலை மாற்றங்கள், அதிக உணர்திறன், கடந்த காலத்தை விட்டுவிட சிரமம், செயலற்ற-ஆக்கிரமிப்பு போக்கு."
        }
    },
    simha: {
        name: {
            en: "Simha (Leo)",
            ta: "சிம்மம் (சிங்கம்)"
        },
        symbol: "♌",
        element: {
            en: "Fire",
            ta: "நெருப்பு"
        },
        bodyPart: {
            en: "Heart, Upper Back, Spine",
            ta: "இதயம், மேல் முதுகு, முதுகெலும்பு"
        },
        personality: {
            en: "Confident, generous, creative, charismatic, proud, and natural leaders. Radiate warmth and enjoy being in the spotlight.",
            ta: "நம்பிக்கையான, தாராள, ஆக்கபூர்வமான, கவர்ச்சியான, பெருமிதம் மற்றும் இயற்கையான தலைவர்கள். சூடான மற்றும் கவனத்தின் மையத்தில் இருப்பதை ரசிக்கிறார்கள்."
        },
        career: {
            en: "Politics, entertainment, management, luxury brands, creative arts, teaching, public speaking, and leadership positions in any field.",
            ta: "அரசியல், பொழுதுபோக்கு, மேலாண்மை, ஆடம்பர பிராண்டுகள், படைப்பு கலைகள், கற்பித்தல், பொது பேச்சு மற்றும் எந்த துறையிலும் தலைமைப் பதவிகள்."
        },
        relationships: {
            en: "Passionate, loyal, and generous partners. Need appreciation and admiration. Protective of loved ones. Can be dramatic in expression.",
            ta: "உணர்ச்சிவசப்பட்ட, விசுவாசமான மற்றும் தாராள துணைவர்கள். பாராட்டு மற்றும் போற்றுதல் தேவை. அன்புக்குரியவர்களை பாதுகாப்பவர்கள்."
        },
        health: {
            en: "Heart problems, spine issues, high blood pressure, back pain. Need regular exercise and stress management for heart health.",
            ta: "இதய பிரச்சினைகள், முதுகெலும்பு பிரச்சினைகள், உயர் இரத்த அழுத்தம், முதுகு வலி. இதய ஆரோக்கியத்திற்கு தொடர்ச்சியான உடற்பயிற்சி மற்றும் மன அழுத்த மேலாண்மை தேவை."
        },
        strengths: {
            en: "Leadership, creativity, confidence, generosity, warmth, courage, and ability to inspire others.",
            ta: "தலைமைத்துவம், படைப்பாற்றல், நம்பிக்கை, தாராள தன்மை, சூடு, தைரியம் மற்றும் மற்றவர்களை ஊக்குவிக்கும் திறன்."
        },
        challenges: {
            en: "Ego, arrogance, stubbornness, need for constant attention, domineering behavior, and difficulty accepting criticism.",
            ta: "அகங்காரம், ஆணவம், பிடிவாதம், தொடர்ச்சியான கவனம் தேவை, ஆதிக்கம் செலுத்தும் நடத்தை மற்றும் விமர்சனத்தை ஏற்க சிரமம்."
        }
    },
    kanya: {
        name: {
            en: "Kanya (Virgo)",
            ta: "கன்னி (கன்னிகை)"
        },
        symbol: "♍",
        element: {
            en: "Earth",
            ta: "பூமி"
        },
        bodyPart: {
            en: "Digestive System, Intestines",
            ta: "செரிமான அமைப்பு, குடல்கள்"
        },
        personality: {
            en: "Analytical, perfectionist, practical, detail-oriented, helpful, and health-conscious. Methodical approach to life with high standards.",
            ta: "பகுப்பாய்வு, பரிபூரணவாதி, நடைமுறை, விவர சார்ந்த, உதவி மற்றும் சுகாதார உணர்வு. உயர் தரங்களுடன் வாழ்க்கைக்கு முறையான அணுகுமுறை."
        },
        career: {
            en: "Healthcare, analysis, editing, accounting, research, quality control, nutrition, administration, and any field requiring precision.",
            ta: "சுகாதாரம், பகுப்பாய்வு, திருத்தம், கணக்கியல், ஆராய்ச்சி, தர கட்டுப்பாடு, ஊட்டச்சத்து, நிர்வாகம் மற்றும் துல்லியம் தேவைப்படும் எந்த துறையிலும்."
        },
        relationships: {
            en: "Devoted through acts of service. Can be critical. Values cleanliness and order. Shows love through practical help and support.",
            ta: "சேவை செயல்கள் மூலம் அர்ப்பணிப்பு. தூய்மை மற்றும் ஒழுங்கை மதிக்கிறார்கள். நடைமுறை உதவி மற்றும் ஆதரவு மூலம் அன்பை காட்டுகிறார்கள்."
        },
        health: {
            en: "Digestive problems, food sensitivities, anxiety, intestinal issues, stress-related ailments. Benefit from clean diet and routine.",
            ta: "செரிமான பிரச்சினைகள், உணவு உணர்திறன், கவலை, குடல் பிரச்சினைகள், மன அழுத்தம் தொடர்பான நோய்கள். சுத்தமான உணவு மற்றும் வழக்கத்திலிருந்து பயன் பெறுதல்."
        },
        strengths: {
            en: "Attention to detail, analytical skills, organization, reliability, problem-solving ability, and service orientation.",
            ta: "விவரங்களுக்கு கவனம், பகுப்பாய்வு திறன், அமைப்பு, நம்பகத்தன்மை, சிக்கல் தீர்க்கும் திறன் மற்றும் சேவை நோக்குநிலை."
        },
        challenges: {
            en: "Excessive criticism, perfectionism, worry, difficulty relaxing, tendency to overthink, and being overly self-critical.",
            ta: "அதிகப்படியான விமர்சனம், பரிபூரணவாதம், கவலை, ஓய்வெடுக்க சிரமம், அதிகமாக சிந்திக்கும் போக்கு மற்றும் அதிகமாக சுய விமர்சனம்."
        }
    },
    tula: {
        name: {
            en: "Tula (Libra)",
            ta: "துலாம் (துலா)"
        },
        symbol: "♎",
        element: {
            en: "Air",
            ta: "காற்று"
        },
        bodyPart: {
            en: "Kidneys, Lower Back, Lumbar",
            ta: "சிறுநீரகங்கள், கீழ் முதுகு"
        },
        personality: {
            en: "Diplomatic, harmonious, fair-minded, social, artistic, and partnership-oriented. Seeks balance and avoids conflict.",
            ta: "இராஜதந்திர, இணக்கமான, நியாயமான மனம், சமூக, கலை மற்றும் கூட்டாண்மை சார்ந்த. சமநிலையை தேடுகிறது மற்றும் மோதலை தவிர்க்கிறது."
        },
        career: {
            en: "Law, mediation, diplomacy, design, fashion, art, counseling, human resources, and any role requiring balance and aesthetics.",
            ta: "சட்டம், மத்தியஸ்தம், இராஜதந்திரம், வடிவமைப்பு, ஃபேஷன், கலை, ஆலோசனை, மனித வளங்கள் மற்றும் சமநிலை மற்றும் அழகியல் தேவைப்படும் எந்த பாத்திரத்திலும்."
        },
        relationships: {
            en: "Natural partners who thrive in relationships. Romantic, compromising, and value harmony. Can be indecisive about commitment.",
            ta: "உறவுகளில் செழிக்கும் இயற்கையான கூட்டாளர்கள். காதல், சமரசம் மற்றும் இணக்கத்தை மதிக்கிறார்கள்."
        },
        health: {
            en: "Kidney problems, lower back pain, skin issues, diabetes tendency. Need balanced lifestyle and avoiding excess sugar.",
            ta: "சிறுநீரக பிரச்சினைகள், கீழ் முதுகு வலி, தோல் பிரச்சினைகள், நீரிழிவு போக்கு. சமச்சீர் வாழ்க்கை முறை மற்றும் அதிகப்படியான சர்க்கரையை தவிர்க்க வேண்டும்."
        },
        strengths: {
            en: "Diplomacy, fairness, social grace, aesthetic sense, ability to see multiple perspectives, and creating harmony.",
            ta: "இராஜதந்திரம், நேர்மை, சமூக கருணை, அழகியல் உணர்வு, பல்வேறு கண்ணோட்டங்களை பார்க்கும் திறன் மற்றும் இணக்கம் உருவாக்குதல்."
        },
        challenges: {
            en: "Indecisiveness, people-pleasing, avoidance of conflict, superficiality, and difficulty being alone.",
            ta: "தீர்மானமின்மை, மக்களை மகிழ்விப்பது, மோதலை தவிர்ப்பது, மேலோட்டமான தன்மை மற்றும் தனிமையாக இருப்பதில் சிரமம்."
        }
    },
    vrishchika: {
        name: {
            en: "Vrishchika (Scorpio)",
            ta: "விருச்சிகம் (தேள்)"
        },
        symbol: "♏",
        element: {
            en: "Water",
            ta: "நீர்"
        },
        bodyPart: {
            en: "Reproductive Organs, Pelvis",
            ta: "இனப்பெருக்க உறுப்புகள், இடுப்பு"
        },
        personality: {
            en: "Intense, passionate, mysterious, resourceful, determined, and transformative. Deep emotional nature with strong willpower.",
            ta: "தீவிரமான, உணர்ச்சிவசப்பட்ட, மர்மமான, வளம், உறுதியான மற்றும் மாற்றும் தன்மை. வலுவான விருப்ப சக்தியுடன் ஆழமான உணர்ச்சி இயல்பு."
        },
        career: {
            en: "Research, psychology, investigation, surgery, occult sciences, finance, insurance, detective work, and transformative professions.",
            ta: "ஆராய்ச்சி, உளவியல், விசாரணை, அறுவை சிகிச்சை, மறைவான அறிவியல், நிதி, காப்பீடு, துப்பறியும் வேலை மற்றும் மாற்றும் தொழில்கள்."
        },
        relationships: {
            en: "Deeply intense and loyal. All-or-nothing approach. Can be jealous and possessive. Values emotional depth and honesty.",
            ta: "ஆழமான தீவிர மற்றும் விசுவாசமான. அனைத்தும் அல்லது எதுவும் அணுகுமுறை. பொறாமை மற்றும் உடைமை உணர்வு இருக்கலாம். உணர்ச்சி ஆழம் மற்றும் நேர்மையை மதிக்கிறார்கள்."
        },
        health: {
            en: "Reproductive issues, pelvic problems, hormonal imbalances, emotional stress manifesting physically. Need emotional release.",
            ta: "இனப்பெருக்க பிரச்சினைகள், இடுப்பு பிரச்சினைகள், ஹார்மோன் ஏற்றத்தாழ்வுகள், உணர்ச்சி மன அழுத்தம் உடல் ரீதியாக வெளிப்படுதல். உணர்ச்சி வெளியீடு தேவை."
        },
        strengths: {
            en: "Determination, research ability, depth of insight, transformation capacity, loyalty, and emotional strength.",
            ta: "உறுதி, ஆராய்ச்சி திறன், நுண்ணறிவு ஆழம், மாற்றம் திறன், விசுவாசம் மற்றும் உணர்ச்சி வலிமை."
        },
        challenges: {
            en: "Jealousy, vindictiveness, obsessiveness, secrecy, difficulty trusting, and tendency towards manipulation.",
            ta: "பொறாமை, பழிவாங்கும் தன்மை, வெறித்தனம், இரகசியத்தன்மை, நம்புவதில் சிரமம் மற்றும் கையாளுதல் போக்கு."
        }
    },
    dhanu: {
        name: {
            en: "Dhanu (Sagittarius)",
            ta: "தனுசு (தனுர்தாசு)"
        },
        symbol: "♐",
        element: {
            en: "Fire",
            ta: "நெருப்பு"
        },
        bodyPart: {
            en: "Hips, Thighs, Liver",
            ta: "இடுப்பு, தொடைகள், கல்லீரல்"
        },
        personality: {
            en: "Optimistic, philosophical, adventurous, honest, freedom-loving, and wisdom-seeking. Broad-minded with love for exploration.",
            ta: "நம்பிக்கையான, தத்துவ, சாகச, நேர்மையான, சுதந்திர அன்பு மற்றும் ஞான தேடல். ஆராய்ச்சிக்கான அன்புடன் பரந்த மனம்."
        },
        career: {
            en: "Teaching, philosophy, law, travel industry, publishing, higher education, religion, international business, and motivational speaking.",
            ta: "கற்பித்தல், தத்துவம், சட்டம், பயண துறை, வெளியீடு, உயர் கல்வி, மதம், சர்வதேச வணிகம் மற்றும் ஊக்கமளிக்கும் பேச்சு."
        },
        relationships: {
            en: "Fun-loving, honest, and adventurous partners. Need freedom and space. Can be commitment-phobic. Value intellectual compatibility.",
            ta: "மகிழ்ச்சி அன்பு, நேர்மையான மற்றும் சாகச துணைவர்கள். சுதந்திரம் மற்றும் இடம் தேவை. அறிவுசார் இணக்கத்தை மதிக்கிறார்கள்."
        },
        health: {
            en: "Hip problems, thigh issues, liver disorders, sciatica, weight gain in thighs. Should avoid excess and maintain moderation.",
            ta: "இடுப்பு பிரச்சினைகள், தொடை பிரச்சினைகள், கல்லீரல் கோளாறுகள், சியாட்டிக்கா, தொடைகளில் எடை அதிகரிப்பு. அதிகத்தை தவிர்க்க மற்றும் மிதம் பராமரிக்க வேண்டும்."
        },
        strengths: {
            en: "Optimism, wisdom, honesty, adventurous spirit, broad vision, and ability to inspire and teach.",
            ta: "நம்பிக்கை, ஞானம், நேர்மை, சாகச ஆவி, பரந்த பார்வை மற்றும் ஊக்குவிக்கும் மற்றும் கற்பிக்கும் திறன்."
        },
        challenges: {
            en: "Over-optimism, bluntness, restlessness, commitment issues, tendency to preach, and being tactless.",
            ta: "அதிக நம்பிக்கை, வெளிப்படையான, அமைதியின்மை, அர்ப்பணிப்பு பிரச்சினைகள், பிரசங்கம் செய்யும் போக்கு மற்றும் தந்திரமற்றவர்."
        }
    },
    makara: {
        name: {
            en: "Makara (Capricorn)",
            ta: "மகரம் (முதலை)"
        },
        symbol: "♑",
        element: {
            en: "Earth",
            ta: "பூமி"
        },
        bodyPart: {
            en: "Knees, Bones, Joints",
            ta: "முழங்கால்கள், எலும்புகள், மூட்டுகள்"
        },
        personality: {
            en: "Disciplined, ambitious, responsible, practical, patient, and goal-oriented. Builds success through perseverance and hard work.",
            ta: "ஒழுக்கமான, லட்சியமான, பொறுப்பான, நடைமுறை, பொறுமையான மற்றும் இலக்கு சார்ந்த. விடாமுயற்சி மற்றும் கடின உழைப்பு மூலம் வெற்றியை உருவாக்குகிறது."
        },
        career: {
            en: "Management, government, engineering, architecture, business administration, finance, politics, and any field requiring structure and authority.",
            ta: "மேலாண்மை, அரசாங்கம், பொறியியல், கட்டடக்கலை, வணிக நிர்வாகம், நிதி, அரசியல் மற்றும் கட்டமைப்பு மற்றும் அதிகாரம் தேவைப்படும் எந்த துறையிலும்."
        },
        relationships: {
            en: "Traditional, loyal, and committed. Slow to trust but devoted once committed. Shows love through responsibility and providing.",
            ta: "பாரம்பரிய, விசுவாசமான மற்றும் அர்ப்பணிப்பு. நம்புவதற்கு மெதுவாக ஆனால் அர்ப்பணிப்பு பின் அர்ப்பணிப்பு. பொறுப்பு மற்றும் வழங்குதல் மூலம் அன்பை காட்டுகிறார்கள்."
        },
        health: {
            en: "Knee problems, joint issues, bone weakness, arthritis, dental issues, skin dryness. Need calcium and joint care.",
            ta: "முழங்கால் பிரச்சினைகள், மூட்டு பிரச்சினைகள், எலும்பு பலவீனம், மூட்டுவலி, பல் பிரச்சினைகள், தோல் வறட்சி. கால்சியம் மற்றும் மூட்டு பராமரிப்பு தேவை."
        },
        strengths: {
            en: "Discipline, ambition, patience, organizational skills, responsibility, and ability to achieve long-term goals.",
            ta: "ஒழுக்கம், லட்சியம், பொறுமை, அமைப்பு திறன், பொறுப்பு மற்றும் நீண்ட கால இலக்குகளை அடையும் திறன்."
        },
        challenges: {
            en: "Rigidity, pessimism, workaholism, difficulty expressing emotions, coldness, and being overly controlling.",
            ta: "கடினத்தன்மை, அவநம்பிக்கை, அதிக வேலை, உணர்வுகளை வெளிப்படுத்துவதில் சிரமம், குளிர்ச்சி மற்றும் அதிகமாக கட்டுப்படுத்துதல்."
        }
    },
    kumbha: {
        name: {
            en: "Kumbha (Aquarius)",
            ta: "கும்பம் (குடம்)"
        },
        symbol: "♒",
        element: {
            en: "Air",
            ta: "காற்று"
        },
        bodyPart: {
            en: "Ankles, Calves, Circulation",
            ta: "கணுக்கால்கள், கால்கள், இரத்த ஓட்டம்"
        },
        personality: {
            en: "Innovative, humanitarian, independent, intellectual, progressive, and unconventional. Forward-thinking with unique perspective.",
            ta: "புதுமையான, மனிதாபிமான, சுதந்திரமான, அறிவுசார், முற்போக்கான மற்றும் வழக்கத்திற்கு மாறான. தனித்துவமான கண்ணோட்டத்துடன் முன்னோக்கி சிந்தனை."
        },
        career: {
            en: "Technology, science, social work, innovation, astrology, humanitarian causes, group organizations, and avant-garde fields.",
            ta: "தொழில்நுட்பம், அறிவியல், சமூக பணி, புதுமை, ஜோதிடம், மனிதாபிமான காரணங்கள், குழு அமைப்புகள் மற்றும் முன்னோடி துறைகள்."
        },
        relationships: {
            en: "Friendship-based relationships. Need independence and intellectual connection. Can be emotionally detached. Value freedom.",
            ta: "நட்பு அடிப்படையிலான உறவுகள். சுதந்திரம் மற்றும் அறிவுசார் இணைப்பு தேவை. உணர்ச்சி ரீதியாக பிரிக்கப்பட்டிருக்க முடியும். சுதந்திரத்தை மதிக்கிறார்கள்."
        },
        health: {
            en: "Ankle problems, varicose veins, circulation issues, nervous system disorders. Need regular movement and circulation exercises.",
            ta: "கணுக்கால் பிரச்சினைகள், வீங்கிய நரம்புகள், இரத்த ஓட்ட பிரச்சினைகள், நரம்பு மண்டல கோளாறுகள். தொடர்ச்சியான இயக்கம் மற்றும் சுழற்சி பயிற்சிகள் தேவை."
        },
        strengths: {
            en: "Innovation, humanitarian outlook, independence, originality, networking ability, and progressive thinking.",
            ta: "புதுமை, மனிதாபிமான கண்ணோட்டம், சுதந்திரம், அசல் தன்மை, நெட்வொர்க்கிங் திறன் மற்றும் முற்போக்கான சிந்தனை."
        },
        challenges: {
            en: "Emotional detachment, rebelliousness, unpredictability, aloofness, and difficulty with intimacy.",
            ta: "உணர்ச்சி பிரிப்பு, கிளர்ச்சி, கணிக்க முடியாத தன்மை, தனிமை மற்றும் நெருக்கத்துடன் சிரமம்."
        }
    },
    meena: {
        name: {
            en: "Meena (Pisces)",
            ta: "மீனம் (மீன்)"
        },
        symbol: "♓",
        element: {
            en: "Water",
            ta: "நீர்"
        },
        bodyPart: {
            en: "Feet, Lymphatic System",
            ta: "கால்கள், நிணநீர் அமைப்பு"
        },
        personality: {
            en: "Compassionate, intuitive, artistic, spiritual, empathetic, and dreamy. Deep connection to the mystical and emotional realms.",
            ta: "கருணை, உள்ளுணர்வு, கலை, ஆன்மீக, பரிவு மற்றும் கனவு. மாயாஜால மற்றும் உணர்ச்சி பகுதிகளுடன் ஆழமான தொடர்பு."
        },
        career: {
            en: "Arts, music, healing, spirituality, psychology, charity work, photography, film, and any creative or spiritual profession.",
            ta: "கலைகள், இசை, குணப்படுத்துதல், ஆன்மீகம், உளவியல், தர்மம், புகைப்படம், திரைப்படம் மற்றும் எந்த ஆக்கபூர்வமான அல்லது ஆன்மீக தொழிலிலும்."
        },
        relationships: {
            en: "Deeply romantic, selfless, and compassionate. Can be overly sacrificing. Need emotional security and spiritual connection.",
            ta: "ஆழமான காதல், சுயநலமற்ற மற்றும் கருணை. அதிகமாக தியாகம் செய்யலாம். உணர்ச்சி பாதுகாப்பு மற்றும் ஆன்மீக தொடர்பு தேவை."
        },
        health: {
            en: "Foot problems, lymphatic issues, water retention, addiction tendencies, immune system weakness. Need spiritual practices.",
            ta: "கால் பிரச்சினைகள், நிணநீர் பிரச்சினைகள், நீர் தேக்கம், அடிமை போக்குகள், நோய் எதிர்ப்பு மண்டல பலவீனம். ஆன்மீக நடைமுறைகள் தேவை."
        },
        strengths: {
            en: "Empathy, intuition, creativity, spirituality, compassion, and ability to heal and inspire others.",
            ta: "பரிவு, உள்ளுணர்வு, படைப்பாற்றல், ஆன்மீகம், கருணை மற்றும் மற்றவர்களை குணப்படுத்தும் மற்றும் ஊக்குவிக்கும் திறன்."
        },
        challenges: {
            en: "Escapism, over-sensitivity, lack of boundaries, confusion, victim mentality, and difficulty with practical matters.",
            ta: "தப்பிக்கும் தன்மை, அதிக உணர்திறன், எல்லைகள் இல்லாமை, குழப்பம், பலியாடு மனநிலை மற்றும் நடைமுறை விஷயங்களுடன் சிரமம்."
        }
    }
};

// Get references to HTML elements
const rashiSelect = document.getElementById('rashi-select');
const rashiDetails = document.getElementById('rashi-details');
const langToggle = document.getElementById('lang-toggle');
const langText = document.getElementById('lang-text');
const mainTitle = document.getElementById('main-title');
const subtitle = document.getElementById('subtitle');
const selectLabel = document.getElementById('select-label');

// Bilingual UI text
const uiText = {
    mainTitle: {
        en: "🌟 Vedic Zodiac Significations",
        ta: "🌟 வேத ராசி குறிப்புகள்"
    },
    subtitle: {
        en: "Explore the 12 Rashis and their meanings",
        ta: "12 ராசிகள் மற்றும் அவற்றின் பொருள்களை ஆராயுங்கள்"
    },
    selectLabel: {
        en: "Select a Rashi:",
        ta: "ராசி தேர்ந்தெடுக்கவும்:"
    },
    selectPlaceholder: {
        en: "-- Choose a sign --",
        ta: "-- ஒரு அடையாளத்தைத் தேர்ந்தெடுக்கவும் --"
    }
};

// Language toggle functionality
langToggle.addEventListener('click', function() {
    // Toggle between English and Tamil
    currentLanguage = currentLanguage === 'en' ? 'ta' : 'en';
    
    // Update language button text
    langText.textContent = currentLanguage === 'en' ? 'தமிழ்' : 'English';
    
    // Update UI text
    mainTitle.textContent = uiText.mainTitle[currentLanguage];
    subtitle.textContent = uiText.subtitle[currentLanguage];
    selectLabel.textContent = uiText.selectLabel[currentLanguage];
    
    // Update placeholder text
    rashiSelect.options[0].text = uiText.selectPlaceholder[currentLanguage];
    
    // Update category labels
    updateCategoryLabels();
    
    // If a rashi is selected, update its content
    const selectedRashi = rashiSelect.value;
    if (selectedRashi) {
        updateRashiDisplay(selectedRashi);
    }
});

// Function to update category labels based on language
function updateCategoryLabels() {
    const categoryTitles = document.querySelectorAll('.category-title');
    categoryTitles.forEach(title => {
        const enText = title.getAttribute('data-en');
        const taText = title.getAttribute('data-ta');
        title.textContent = currentLanguage === 'en' ? enText : taText;
    });
    
    const labels = document.querySelectorAll('.label');
    labels.forEach(label => {
        const enText = label.getAttribute('data-en');
        const taText = label.getAttribute('data-ta');
        if (enText && taText) {
            label.textContent = currentLanguage === 'en' ? enText : taText;
        }
    });
}

// Function to update rashi display based on selected language
function updateRashiDisplay(selectedRashi) {
    const rashi = rashiData[selectedRashi];
    
    // Update basic info
    document.getElementById('symbol').textContent = rashi.symbol;
    document.getElementById('rashi-name').textContent = rashi.name[currentLanguage];
    document.getElementById('element').textContent = rashi.element[currentLanguage];
    document.getElementById('body-part').textContent = rashi.bodyPart[currentLanguage];
    
    // Update categorized content
    document.getElementById('personality').textContent = rashi.personality[currentLanguage];
    document.getElementById('career').textContent = rashi.career[currentLanguage];
    document.getElementById('relationships').textContent = rashi.relationships[currentLanguage];
    document.getElementById('health').textContent = rashi.health[currentLanguage];
    document.getElementById('strengths').textContent = rashi.strengths[currentLanguage];
    document.getElementById('challenges').textContent = rashi.challenges[currentLanguage];
    
    // Show the details card
    rashiDetails.classList.remove('hidden');
    
    // Smooth scroll to the details section on mobile
    setTimeout(() => {
        rashiDetails.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Event listener for rashi selection
rashiSelect.addEventListener('change', function() {
    const selectedRashi = this.value;
    
    // If no rashi selected, hide details
    if (!selectedRashi) {
        rashiDetails.classList.add('hidden');
        return;
    }
    
    // Update display with selected rashi
    updateRashiDisplay(selectedRashi);
});
