import { cacheLife, cacheTag } from 'next/cache'
import { publicClient } from '@/lib/supabase/public'

export type Chapter = { year: string; title: string; image: string; text: string }

export const defaults = {
  "about": {
    "title": "About Hand of Love",
    "intro": "Expressing God’s love through compassion, generosity and sustainable community impact.",
    "bannerImage": "/photos/story-1.jpg",
    "whyTitle": "Why we started",
    "whyText": "Hand of Love was born in 2020, during the COVID-19 lockdown. Food insecurity was rising, and daily wage earners were often missed by mainstream palliative distributions.\n\nWhat began as a simple wish to meet an immediate need became a commitment to keep nourishing underserved communities.",
    "whyImage": "/photos/story-2.jpg",
    "mottoText": "Giving should go beyond meeting the immediate need. It should multiply hope, restore dignity and inspire a culture of generosity that transforms communities.",
    "foundationTitle": "Our foundation",
    "foundationText": "Our scriptural foundation is Isaiah 61:1–5. We believe Hand of Love was birthed by the Holy Spirit, and we keep experiencing His provision, protection and guidance.\n\nWe are convinced that every act of love, however small, can create an extraordinary impact. Hand of Love is powered by The Onyinye Okonji Foundation.",
    "foundationImage": "/photos/hero-3.jpg",
    "ctaHeading": "Help us reach more people.",
    "partnersHeading": "Our partners",
    "partners": [
      {
        "name": "",
        "logoImage": "",
        "website": ""
      }
    ]
  },
  "contact": {
    "title": "Contact us",
    "intro": "Questions, ideas or a story to share. We would like to hear it.",
    "bannerImage": "/photos/hero-1.jpg",
    "email": "hello@handoflove.org",
    "phone": "",
    "address": "",
    "hours": ""
  },
  "gallery": {
    "title": "Gallery",
    "intro": "Moments from our outreaches over the years.",
    "bannerImage": "/photos/hero-3.jpg"
  },
  "initiatives": {
    "title": "Our initiatives",
    "intro": "Where we have served, and where we are headed.",
    "bannerImage": "/photos/hero-2.jpg",
    "lead": "Every initiative started with a need we could see. Here is what we do, where we do it, and who makes it possible.",
    "areasHeading": "Where we serve",
    "areas": [
      {
        "name": "Yaba",
        "note": "Since 2020"
      },
      {
        "name": "Abule-Ijesha",
        "note": "Since 2020"
      },
      {
        "name": "Ikeja, around Oladipo Bateye",
        "note": "Since 2024"
      }
    ],
    "partnersHeading": "Who walks with us",
    "partnersText": "The outreach in Ikeja grew through Choco’s Bistro, individual patrons and other supporters. Businesses and individuals are what turn a good idea into a meal in someone’s hands.",
    "ctaHeading": "Help us reach more people."
  },
  "give": {
    "title": "Share a meal",
    "intro": "Every gift goes towards our outreach in Lagos.",
    "bannerImage": "/photos/pack.jpg",
    "onlineHeading": "Give online",
    "onlineText": "The button opens our secure payment page, where you can choose an amount, give once or every month, and pay in your own currency.",
    "packHeading": "What a pack holds",
    "pack": [
      "A plate of rice",
      "A seasonal fruit",
      "Drinking water"
    ],
    "otherHeading": "Other ways to give",
    "otherText": "Prefer a bank transfer, or want to give food or time instead? Write to"
  },
  "involved": {
    "title": "Get involved",
    "intro": "Give your time, or work with us.",
    "bannerImage": "/photos/story-2.jpg",
    "volunteerText": "Help us pack and share meals on outreach days. Tell us a little about yourself.",
    "partnerText": "Businesses and individuals, like Choco’s Bistro, make each outreach possible. Tell us how you would like to work with us."
  },
  "home": {
    "heroLine1": "One meal.",
    "heroLine2": "One person.",
    "heroLine3": "One act of kindness.",
    "heroText": "Hand of Love is a faith-inspired outreach in Lagos. Since 2020 we have turned up with food, and stayed to build something that lasts.",
    "heroImage": "/photos/hero-1.jpg",
    "heroCircle1": "/photos/story-2.jpg",
    "heroCircle2": "/photos/hero-3.jpg",
    "ribbon": [
      "100x, not 100%",
      "One meal, one person, one act of kindness",
      "Yaba",
      "Abule-Ijesha",
      "Ikeja",
      "The Becoming"
    ],
    "chapters": [
      {
        "year": "2020",
        "title": "Born in the lockdown",
        "image": "/photos/chapter-2020.jpg",
        "text": "Food insecurity was climbing, and many daily wage earners were left out of mainstream palliative distributions.\n\nWe started with a simple wish to meet an immediate need: 150 meal packs a week in Yaba and Abule-Ijesha."
      },
      {
        "year": "2024",
        "title": "Back, and better organised",
        "image": "/photos/chapter-2024.jpg",
        "text": "After a brief pause we returned with renewed vigour and a stronger focus on sustainability.\n\nWith Choco’s Bistro, individual patrons and other supporters, the outreach reached Ikeja, around Oladipo Bateye."
      },
      {
        "year": "Now",
        "title": "The Becoming",
        "image": "/photos/chapter-now.jpg",
        "text": "Hand of Love is growing from periodic food distribution into a movement of compassion, collaboration and lasting community impact."
      }
    ],
    "packTitle": "What goes in a pack",
    "packImage": "/photos/pack.jpg",
    "packIntro": "Each meal pack holds the same three things.",
    "pack": [
      "A plate of rice",
      "A seasonal fruit",
      "Drinking water"
    ],
    "packOutro": "We give them to people in Yaba, Abule-Ijesha and Ikeja who need a meal that day.",
    "initiativesHeading": "Our initiatives",
    "giveHeading": "Share a meal.",
    "giveText": "Your gift helps put rice, a seasonal fruit and drinking water in the hands of people who need a meal today.",
    "giveImage": "/photos/pack.jpg",
    "galleryHeading": "From our outreaches"
  },
  "nav": {
    "aboutLabel": "About",
    "initiativesLabel": "Initiatives",
    "galleryLabel": "Gallery",
    "involvedLabel": "Get involved",
    "contactLabel": "Contact",
    "donateLabel": "Donate",
    "donateUrl": ""
  },
  "footer": {
    "aboutLabel": "About",
    "initiativesLabel": "Initiatives",
    "galleryLabel": "Gallery",
    "involvedLabel": "Get involved",
    "contactLabel": "Contact",
    "giveLabel": "Ways to give",
    "poweredBy": "Powered by The Onyinye Okonji Foundation",
    "copyright": "© Copyright 2026 Hand of Love",
    "instagramLink": "",
    "facebookLink": "",
    "xLink": "",
    "tiktokLink": "",
    "youtubeLink": "",
    "linkedinLink": ""
  },
  "volunteer": {
    "questions": [
      {
        "question": "Your name",
        "type": "Short answer",
        "options": "",
        "required": "Yes"
      },
      {
        "question": "Email",
        "type": "Email",
        "options": "",
        "required": "Yes"
      },
      {
        "question": "Phone",
        "type": "Phone",
        "options": "",
        "required": "No"
      },
      {
        "question": "How would you like to help?",
        "type": "Long answer",
        "options": "",
        "required": "No"
      }
    ],
    "submitText": "Send my details",
    "thanksText": "Thank you. We will be in touch soon."
  },
  "partner": {
    "questions": [
      {
        "question": "Your name",
        "type": "Short answer",
        "options": "",
        "required": "Yes"
      },
      {
        "question": "Email",
        "type": "Email",
        "options": "",
        "required": "Yes"
      },
      {
        "question": "Organisation (if any)",
        "type": "Short answer",
        "options": "",
        "required": "No"
      },
      {
        "question": "Your idea",
        "type": "Long answer",
        "options": "",
        "required": "No"
      }
    ],
    "submitText": "Start the conversation",
    "thanksText": "Thank you. We will be in touch soon."
  }
}

export type PageKey = keyof typeof defaults

export async function getContent<K extends PageKey>(key: K): Promise<(typeof defaults)[K]> {
  'use cache'
  cacheTag('content')
  cacheLife('hours')
  const db = publicClient()
  if (!db) return defaults[key]
  const { data, error } = await db.from('pages').select('key, data').in('key', saved(key))
  if (error) console.warn('Page content not loaded:', error.message) // the built-in text is shown instead
  return arrange(defaults[key], merge(key, data ?? []))
}

// Keeps only the fields a page still has, in page order (the database does not preserve order)
export function arrange<T extends object>(template: T, data: object = {}): T {
  const saved = data as Record<string, unknown>
  return Object.fromEntries(
    Object.entries(template).map(([k, fallback]) => {
      const v = saved[k] ?? fallback
      return [k, Array.isArray(fallback) && typeof fallback[0] === 'object' ? (v as object[]).map((item) => arrange(fallback[0], item)) : v]
    }),
  ) as T
}

// The navigation bar and footer also pick up anything saved under the old shared "settings" entry
export const saved = (key: string) => (key === 'contact' ? [key, 'settings', 'footer'] : key === 'nav' || key === 'footer' ? [key, 'settings'] : [key])
export const merge = (key: string, rows: { key: string; data: object }[]) =>
  Object.assign({}, ...saved(key).slice(1).map((k) => rows.find((r) => r.key === k)?.data), rows.find((r) => r.key === key)?.data) as object

type Menu = Pick<(typeof defaults)['nav'], 'aboutLabel' | 'initiativesLabel' | 'galleryLabel' | 'involvedLabel' | 'contactLabel'>

export const menu = (c: Menu) => [
  { href: '/about', label: c.aboutLabel },
  { href: '/initiatives', label: c.initiativesLabel },
  { href: '/gallery', label: c.galleryLabel },
  { href: '/get-involved', label: c.involvedLabel },
  { href: '/contact', label: c.contactLabel },
]
