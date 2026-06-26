import type { Messages } from "@/lib/i18n/types";

export const km: Messages = {
  meta: {
    title: "កម្មវិធីបង្កើតកូដ QR ឥតគិតថ្លៃ — បង្កើត និង ទាញយកភ្លាមៗ",
    description:
      "កម្មវិធីបង្កើតកូដ QR អនឡាញឥតគិតថ្លៃ។ បង្កើតកូដពីអត្ថបទ តំណគេហទំព័រ ឬតំណភ្ជាប់។ ទាញយករូបភាព ប្ដូរពណ៌ និងរចនាបថ។ គាំទ្រភាសាខ្មែរ និងអង់គ្លេស។",
  },
  header: {
    title: "QR Generator",
  },
  hero: {
    badge: "ឥតគិតថ្លៃ និង រហ័ស",
    title: "QR Generator",
    description:
      "បំលែងអត្ថបទ ឬតំណគេហទំព័រណាមួយទៅជាកូដ QR ដែលអាចស្កេនបាន។ ចែករំលែកតំណភ្ជាប់ដើម្បីឱ្យអ្នកដទៃបើកកូដដដែលភ្លាមៗ។",
    steps: [
      "បញ្ចូលអត្ថបទ ឬតំណគេហទំព័រ",
      "ស្កេនកូដ",
      "ទាញយក ឬ ចែករំលែក",
    ],
  },
  form: {
    content: "មាតិកា",
    placeholder: "https://example.com ឬអត្ថបទផ្សេងទៀត...",
    description: "មើលជាមុនធ្វើបច្ចុប្បន្នភាពភ្លាមៗ ពេលអ្នកវាយ",
    characters: " តួអក្សរ",
    clear: "លុបទាំងអស់",
    presets: {
      url: "តំណគេហទំព័រ",
      github: "ហ្គីតហាប់",
      hello: "សួស្តី",
    },
  },
  workspace: {
    preview: "មើលជាមុន",
    ready: "រួចរាល់ស្កេន",
    empty: "បញ្ចូលមាតិកាដើម្បីបង្កើតកូដ",
  },
  preview: {
    steps: [
      "បញ្ចូលអត្ថបទ ឬតំណគេហទំព័រ",
      "ស្កេនកូដដែលបានបង្កើត",
      "ទាញយក ឬ ចែករំលែកតំណ",
    ],
    encodedContent: "មាតិកាដែលបានដាក់កូដ",
    chars: "តួអក្សរ",
    download: "ទាញយករូបភាព",
    copyText: "ចម្លងអត្ថបទ",
    copyLink: "ចម្លងតំណ",
    qrAlt: "កូដ QR សម្រាប់ {content}",
    toast: {
      downloaded: "បានទាញយកកូដ QR",
      linkCopied: "បានចម្លងតំណចែករំលែក",
      contentCopied: "បានចម្លងមាតិកា",
    },
  },
  style: {
    title: "ប្ដូរទម្រង់កូដ",
    subtitle: "ពណ៌ រចនាបថ និងរូបរាងចំណុច",
    foreground: "ពណ៌ខាងមុខ",
    background: "ពណ៌ផ្ទៃខាងក្រោយ",
    corners: "ជ្រុង",
    matchCornerColor: "ប្រើពណ៌ជ្រុងដូចគ្នា",
    on: "បើក",
    off: "បិទ",
    themes: "រចនាបថ",
    dotStyle: "រូបរាងចំណុច",
    cornerShape: "រូបរាងជ្រុង",
    cornerCenter: "កណ្ដាលជ្រុង",
    reset: "កំណត់ឡើងវិញ",
    colorPicker: "ជ្រើសរើសពណ៌ {label}",
    themeNames: {
      classic: "បែបបុរាណ",
      ocean: "មហាសមុទ្រ",
      violet: "ពណ៌ស្វាយ",
      forest: "ព្រៃ",
      rose: "ផ្កាកុលាប",
      midnight: "ពណ៌យប់",
    },
    dotTypes: {
      soft: "ទន់",
      rounded: "មុមូល",
      dot: "ចំណុច",
      extraRounded: "មូលខ្លាំង",
      square: "ការេ",
      classyRounded: "បែបឆើត",
    },
    cornerTypes: {
      extraRounded: "មូល",
      dot: "ចំណុច",
      square: "ការេ",
      classy: "បែបឆើត",
    },
    cornerDotTypes: {
      dot: "ចំណុច",
      square: "ការេ",
      extraRounded: "មូល",
    },
  },
  footer: {
    madeBy: "បង្កើតដោយ",
    authorName: "ញ៉ាញ់ គឹមសុន",
    authorUrl: "https://nhanhkimson.vercel.app",
  },
  theme: {
    label: "រូបរាងពណ៌",
    light: "ពណ៌ស",
    dark: "ពណ៌ងងឹត",
    system: "តាមប្រព័ន្ធ",
  },
  language: {
    label: "ភាសា",
    en: "អង់គ្លេស",
    km: "ខ្មែរ",
  },
  faq: {
    title: "សំណួរញឹកញាប់",
    subtitle: "ចម្លើយរហ័សអំពីកម្មវិធីបង្កើតកូដ QR ឥតគិតថ្លៃ។",
    items: [
      {
        question: "តើកម្មវិធីបង្កើតកូដ QR នេះឥតគិតថ្លៃឬ?",
        answer:
          "បាទ/ចាស។ កម្មវិធីនេះឥតគិតថ្លៃទាំងស្រុង គ្មានចុះឈ្មោះ គ្មានសញ្ញាលាក់ និងបង្កើតកូដបានគ្មានកំណត់។",
      },
      {
        question: "តើអាចដាក់អ្វីបានខ្លះនៅក្នុងកូដ QR?",
        answer:
          "អាចដាក់អត្ថបទ តំណគេហទំព័រ តំណភ្ជាប់ ព័ត៌មានទំនាក់ទំនង ឬសារ។ មើលជាមុនធ្វើបច្ចុប្បន្នភាពភ្លាមៗ ពេលអ្នកវាយ។",
      },
      {
        question: "តើអាចទាញយកកូដ QR បានឬទេ?",
        answer:
          "បាទ/ចាស។ អាចទាញយកជារូបភាពគុណភាពខ្ពស់ ដោយចុចមួយដង រួចបោះពុម្ព ឬចែករំលែកបានភ្លាមៗ។",
      },
      {
        question: "តើគាំទ្រភាសាខ្មែរឬទេ?",
        answer:
          "បាទ/ចាស។ កម្មវិធីគាំទ្រភាសាអង់គ្លេស និងខ្មែរ រួមអក្សរ Kantumruy Pro សម្រាប់អត្ថបទខ្មែរ។",
      },
    ],
  },
  a11y: {
    skipToMain: "ទៅមាតិកាសំខាន់",
  },
};
