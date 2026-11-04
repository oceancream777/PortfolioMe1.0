import { normalize } from "./engine.ts";
export type ConversationLanguage = "en" | "hi";
export function parseLanguageReply(raw: string): ConversationLanguage | null {
  const n = normalize(raw);
  const english = [
    "english",
    "english please",
    "in english",
    "i prefer english",
    "im comfortable in english",
    "i am comfortable in english",
    "अंग्रेजी",
    "अंग्रेज़ी",
    "इंग्लिश",
    "अंग्रेजी में",
    "अंग्रेज़ी में",
  ];
  const hindi = [
    "hindi",
    "hindi please",
    "in hindi",
    "i prefer hindi",
    "im comfortable in hindi",
    "i am comfortable in hindi",
    "हिंदी",
    "हिन्दी",
    "हिंदी में",
    "हिन्दी में",
    "हिंदी में बात करो",
    "हिंदी में बात करें",
  ];
  if (english.includes(n)) return "en";
  if (hindi.includes(n)) return "hi";
  return null;
}
export const driverLines: Record<string, { en: string; hi: string }> = {
  campus: {
    en: "I started with a microphone. I still love bringing a room into the conversation.",
    hi: "शुरुआत माइक से हुई थी। मुझे आज भी लोगों को बातचीत का हिस्सा बनाना पसंद है।",
  },
  buildathon: {
    en: "A good host makes room for other people’s ideas.",
    hi: "एक अच्छा होस्ट दूसरों के विचारों के लिए जगह बनाता है।",
  },
  case: {
    en: "Let’s separate what we know from what we are assuming.",
    hi: "पहले समझते हैं कि क्या पता है, और क्या सिर्फ़ मान रहे हैं।",
  },
  arena: {
    en: "The competition was a chance to sharpen an idea in front of a new audience.",
    hi: "इस प्रतियोगिता में नए लोगों के सामने अपने विचार को और बेहतर बनाने का मौका मिला।",
  },
  princeton: {
    en: "A strong recommendation makes its assumptions easy to challenge.",
    hi: "अच्छी सलाह में उसकी मान्यताएँ साफ़ होती हैं, ताकि उन पर सवाल उठाए जा सकें।",
  },
  japan: {
    en: "Good product thinking makes a complicated choice feel understandable.",
    hi: "अच्छी प्रोडक्ट सोच एक मुश्किल चुनाव को समझने में आसान बनाती है।",
  },
  bank: {
    en: "A good workflow makes the next step clear to everyone.",
    hi: "अच्छी प्रक्रिया में अगला कदम सबको साफ़ दिखाई देता है।",
  },
  growth: {
    en: "Listen, test, learn, and improve the next conversation.",
    hi: "सुनो, परखो, सीखो—फिर अगली बातचीत बेहतर बनाओ।",
  },
  loan: {
    en: "A useful financial product starts by understanding the person using it.",
    hi: "एक उपयोगी वित्तीय प्रोडक्ट की शुरुआत उसे इस्तेमाल करने वाले इंसान को समझने से होती है।",
  },
  merchant: {
    en: "A shop has a rhythm. Cashflow can help us understand it.",
    hi: "हर दुकान की अपनी लय होती है। कैशफ़्लो उसे समझने में मदद करता है।",
  },
  recovery: {
    en: "The question is not just whether a payment recovers, but whether our action helped.",
    hi: "सवाल सिर्फ़ भुगतान वापस आने का नहीं है—क्या हमारी कार्रवाई से सच में फ़र्क पड़ा?",
  },
  risk: {
    en: "A model helps us examine uncertainty. It does not remove it.",
    hi: "मॉडल अनिश्चितता को समझने में मदद करता है, उसे मिटाता नहीं।",
  },
  dubai: {
    en: "New context. First, understand the problem.",
    hi: "नई जगह, नया संदर्भ। पहले समस्या को अच्छी तरह समझते हैं।",
  },
  convention: {
    en: "Different perspectives can make the same problem look very different.",
    hi: "अलग-अलग नज़रियों से एक ही समस्या के नए पहलू दिखते हैं।",
  },
  credentials: {
    en: "The city is always under construction. So is the toolkit.",
    hi: "यह शहर हमेशा बन रहा है। मेरा कौशल भी।",
  },
};
