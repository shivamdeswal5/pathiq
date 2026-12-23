export type Language = 'hi' | 'en';

export const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'hi', label: 'हिंदी (Hindi)' },
  { value: 'en', label: 'English' },
];

export const TEXTS = {
  hi: {
    heading: 'सरल भाषा में आपकी जांच का सारांश',
    summary: 'आपके हीमोग्लोबिन और लाल रक्त कोशिकाओं का आकार सामान्य स्तर से कम पाया गया है, जो सामान्य तौर पर खून की कमी (एनीमिया) की ओर संकेत करता है। बाकी जांच पैरामीटर सामान्य हैं।',
    normalChip: 'किडनी / शुगर: सामान्य',
    lowChip: 'हीमोग्लोबिन: कम (9.2)',
    disclaimer: 'यह सारांश केवल जानकारी के लिए है। उचित उपचार और सलाह हेतु कृपया अपने डॉक्टर से संपर्क करें।',
  },
  en: {
    heading: 'Plain-Language Test Summary',
    summary: 'Your hemoglobin and red blood cell indices are lower than standard biological reference ranges, which commonly indicates mild anemia. Other baseline parameters remain stable.',
    normalChip: 'Kidney / Sugar: Normal',
    lowChip: 'Hemoglobin: Low (9.2)',
    disclaimer: 'This summary is for educational clarity only. Please consult your treating physician for medical diagnosis and prescriptions.',
  },
} satisfies Record<Language, Record<string, string>>;
