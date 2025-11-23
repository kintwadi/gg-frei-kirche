import { Content, Language } from './types';

export const CONTENT: Record<Language, Content> = {
  EN: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      groups: "Groups",
      sermons: "Sermons",
      contact: "Contact",
      cta: "Plan Your Visit",
    },
    hero: {
      title: "A Community of Faith, Hope & Love. For Everyone.",
      subtitle: "Join us Sundays at 10:00 AM",
    },
    sunday: {
      title: "This Sunday",
      time: "10:00 AM - 11:30 AM",
      address: "Walther-Rathenau-Straße 14, 64521 Groß-Gerau",
      whatToExpectTitle: "What to Expect",
      expectations: [
        "Inspiring Live Music",
        "Engaging, Biblical Message",
        "Kids Program (ages 3-12)",
        "Free Coffee & Conversation After",
      ],
    },
    values: {
      title: "Our Values",
      v1Title: "Authentic Community",
      v1Desc: "We believe in being real with one another, sharing life's ups and downs.",
      v2Title: "Practical Faith",
      v2Desc: "Faith isn't just for Sunday. It changes how we live Monday through Saturday.",
      v3Title: "A Place for You",
      v3Desc: "No matter your background or origin, you have a seat at our table.",
    },
    about: {
      title: "Welcome Home",
      welcome: "We are a local church with a heart for the nations. Whether you are new to Germany or have lived here all your life, we want to be a place where you find connection, purpose, and a home. Our community is diverse, multigenerational, and eager to meet you.",
      storyLink: "Read Our Full Story →",
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          question: "What should I wear?",
          answer: "Whatever you feel comfortable in! Jeans and a t-shirt are just as welcome as a suit."
        },
        {
          question: "Do I need to speak German?",
          answer: "Our main service is in German, but we provide English sermon notes, translation headsets upon request, and many of our members speak English fluently."
        },
        {
          question: "Is there something for my kids?",
          answer: "Yes! We have a dedicated 'Kids Planet' program that runs parallel to the sermon, offering fun and age-appropriate learning."
        }
      ]
    },
    history: {
      title: "Our Story",
      subtitle: "From humble beginnings to a home for nations.",
      backButton: "← Back to Home",
      timelineTitle: "Milestones",
      timeline: [
        {
          year: "1952",
          title: "The Beginning",
          description: "A small group of believers began meeting in living rooms around Groß-Gerau, united by a desire to study the Bible and support one another.",
          image: "https://picsum.photos/400/300?grayscale&random=1"
        },
        {
          year: "1985",
          title: "A New Home",
          description: "After years of renting various halls, the congregation finally inaugurated its own church building on Walther-Rathenau-Straße, which remains our home today.",
          image: "https://picsum.photos/400/300?grayscale&random=2"
        },
        {
          year: "2010",
          title: "Opening to the World",
          description: "Recognizing the changing demographic of our city, we launched our first bilingual initiatives and began offering translation for our services.",
          image: "https://picsum.photos/400/300?grayscale&random=3"
        },
        {
          year: "2023",
          title: "Looking Forward",
          description: "With a new leadership team and a renewed vision, we are committed to being a beacon of hope for both locals and the international community.",
          image: "https://picsum.photos/400/300?grayscale&random=4"
        }
      ],
      mediaTitle: "Moments & Memories",
      videos: [
        { title: "70th Anniversary Celebration", thumbnail: "https://picsum.photos/600/400?grayscale&random=5" },
        { title: "Community outreach 2022", thumbnail: "https://picsum.photos/600/400?grayscale&random=6" }
      ]
    },
    sermons: {
      title: "Latest Sermons",
      latestTitle: "Finding Peace in Chaos",
      latestDate: "Recorded last Sunday",
      listen: "Listen Now",
      download: "Download Notes (EN/DE)",
    },
    involved: {
      title: "Get Involved",
      groupsTitle: "Small Groups",
      groupsDesc: "Life happens in circles, not rows. Join a Hauskreis (Small Group) to connect deeper, find friends, and grow in your faith together.",
      groups: [
        {
          id: "intl",
          name: "Internationals & Friends",
          description: "A mixed group of expats and locals sharing life, food, and Bible study in English & German.",
          image: "https://picsum.photos/600/400?grayscale&random=10",
          schedule: "Wednesdays, 7:00 PM"
        },
        {
          id: "families",
          name: "Young Families",
          description: "Parents and kids coming together for play, prayer, and encouragement in the chaos of family life.",
          image: "https://picsum.photos/600/400?grayscale&random=11",
          schedule: "2nd & 4th Sundays, 3:00 PM"
        },
        {
          id: "young-adults",
          name: "Young Adults",
          description: "For students and young professionals (18-30) navigating early adulthood together.",
          image: "https://picsum.photos/600/400?grayscale&random=12",
          schedule: "Thursdays, 7:30 PM"
        },
        {
          id: "seniors",
          name: "Seniors Coffee",
          description: "A relaxed time of fellowship, classic hymns, and good German cake.",
          image: "https://picsum.photos/600/400?grayscale&random=13",
          schedule: "1st Tuesday, 2:30 PM"
        }
      ],
      connectBtn: "Connect via WhatsApp",
      modalTitle: "Join the Group",
      modalDesc: "Scan this QR code to join the WhatsApp group or contact the leader directly.",
      eventsTitle: "Upcoming Events",
      events: [
        { date: "Oct 12", name: "Community Hike in Odenwald" },
        { date: "Oct 25", name: "International Potluck Dinner" },
        { date: "Nov 02", name: "Men's Breakfast" },
      ]
    },
    footer: {
      imprint: "Imprint (Impressum)",
      privacy: "Data Privacy (Datenschutz)",
      contact: "Contact Us",
    }
  },
  DE: {
    nav: {
      home: "Start",
      about: "Über Uns",
      services: "Gottesdienst",
      groups: "Gruppen",
      sermons: "Predigten",
      contact: "Kontakt",
      cta: "Besuch Planen",
    },
    hero: {
      title: "Eine Gemeinschaft im Glauben, mit Hoffnung und Liebe. Für alle.",
      subtitle: "Gottesdienst sonntags um 10:00 Uhr",
    },
    sunday: {
      title: "Am Sonntag",
      time: "10:00 Uhr - 11:30 Uhr",
      address: "Walther-Rathenau-Straße 14, 64521 Groß-Gerau",
      whatToExpectTitle: "Was dich erwartet",
      expectations: [
        "Inspirierende Live-Musik",
        "Lebensnahe, biblische Botschaft",
        "Kinderprogramm (3-12 Jahre)",
        "Kaffee & Gemeinschaft im Anschluss",
      ],
    },
    values: {
      title: "Unsere Werte",
      v1Title: "Echte Gemeinschaft",
      v1Desc: "Wir glauben an Ehrlichkeit und daran, das Leben miteinander zu teilen.",
      v2Title: "Praktischer Glaube",
      v2Desc: "Glaube ist nicht nur für Sonntag. Er verändert unseren Alltag.",
      v3Title: "Ein Platz für Dich",
      v3Desc: "Egal woher du kommst, bei uns ist ein Platz für dich frei.",
    },
    about: {
      title: "Willkommen Zuhause",
      welcome: "Wir sind eine lokale Kirche mit einem Herz für alle Nationen. Egal, ob du neu in Deutschland bist oder schon immer hier lebst, wir möchten ein Ort sein, an dem du Verbindung und ein Zuhause findest.",
      storyLink: "Unsere Geschichte lesen →",
      faqTitle: "Häufige Fragen",
      faqs: [
        {
          question: "Was soll ich anziehen?",
          answer: "Komm so, wie du dich wohlfühlst! Jeans und T-Shirt sind genauso willkommen wie ein Hemd."
        },
        {
          question: "Muss ich Deutsch sprechen?",
          answer: "Der Gottesdienst ist auf Deutsch, aber wir bieten englische Predigtnotizen und Übersetzungs-Headsets an. Viele Mitglieder sprechen Englisch."
        },
        {
          question: "Gibt es etwas für meine Kinder?",
          answer: "Ja! Unser 'Kids Planet' findet parallel zur Predigt statt und bietet ein tolles Programm für Kinder."
        }
      ]
    },
    history: {
      title: "Unsere Geschichte",
      subtitle: "Von kleinen Anfängen zu einem Zuhause für viele Nationen.",
      backButton: "← Zurück zur Startseite",
      timelineTitle: "Meilensteine",
      timeline: [
        {
          year: "1952",
          title: "Der Anfang",
          description: "Ein kleiner Kreis von Gläubigen begann sich in Wohnzimmern in Groß-Gerau zu treffen, verbunden durch den Wunsch, die Bibel zu studieren.",
          image: "https://picsum.photos/400/300?grayscale&random=1"
        },
        {
          year: "1985",
          title: "Ein neues Zuhause",
          description: "Nach Jahren in gemieteten Räumen konnte die Gemeinde ihr eigenes Gebäude in der Walther-Rathenau-Straße einweihen.",
          image: "https://picsum.photos/400/300?grayscale&random=2"
        },
        {
          year: "2010",
          title: "Für die Welt öffnen",
          description: "Angesichts des demografischen Wandels starteten wir erste zweisprachige Initiativen und begannen mit der Übersetzung der Gottesdienste.",
          image: "https://picsum.photos/400/300?grayscale&random=3"
        },
        {
          year: "2023",
          title: "Blick nach vorn",
          description: "Mit einem neuen Leitungsteam und einer erneuerten Vision wollen wir ein Hoffnungsträger für Einheimische und die internationale Gemeinschaft sein.",
          image: "https://picsum.photos/400/300?grayscale&random=4"
        }
      ],
      mediaTitle: "Momente & Erinnerungen",
      videos: [
        { title: "70 Jahre Jubiläumsfeier", thumbnail: "https://picsum.photos/600/400?grayscale&random=5" },
        { title: "Gemeindewochenende 2022", thumbnail: "https://picsum.photos/600/400?grayscale&random=6" }
      ]
    },
    sermons: {
      title: "Aktuelle Predigten",
      latestTitle: "Frieden im Chaos finden",
      latestDate: "Aufgenommen am letzten Sonntag",
      listen: "Jetzt anhören",
      download: "Notizen herunterladen (DE/EN)",
    },
    involved: {
      title: "Mitarbeit & Gemeinschaft",
      groupsTitle: "Hauskreise",
      groupsDesc: "Leben geschieht in Kreisen, nicht in Reihen. Schließ dich einem Hauskreis an, um tiefer einzutauchen, Freunde zu finden und gemeinsam im Glauben zu wachsen.",
      groups: [
        {
          id: "intl",
          name: "Internationals & Friends",
          description: "Eine gemischte Gruppe aus Expats und Einheimischen. Wir teilen Leben, Essen und Bibelstudium auf Englisch & Deutsch.",
          image: "https://picsum.photos/600/400?grayscale&random=10",
          schedule: "Mittwochs, 19:00 Uhr"
        },
        {
          id: "families",
          name: "Junge Familien",
          description: "Eltern und Kinder kommen zusammen zum Spielen, Beten und Austauschen im Chaos des Familienlebens.",
          image: "https://picsum.photos/600/400?grayscale&random=11",
          schedule: "2. & 4. Sonntag, 15:00 Uhr"
        },
        {
          id: "young-adults",
          name: "Young Adults",
          description: "Für Studenten und Berufseinsteiger (18-30), die gemeinsam das Erwachsenwerden meistern.",
          image: "https://picsum.photos/600/400?grayscale&random=12",
          schedule: "Donnerstags, 19:30 Uhr"
        },
        {
          id: "seniors",
          name: "Seniorenkaffee",
          description: "Eine entspannte Zeit der Gemeinschaft, mit klassischen Liedern und gutem Kuchen.",
          image: "https://picsum.photos/600/400?grayscale&random=13",
          schedule: "1. Dienstag, 14:30 Uhr"
        }
      ],
      connectBtn: "Via WhatsApp verbinden",
      modalTitle: "Gruppe beitreten",
      modalDesc: "Scanne diesen QR-Code, um der WhatsApp-Gruppe beizutreten oder kontaktiere den Leiter direkt.",
      eventsTitle: "Kommende Events",
      events: [
        { date: "12. Okt", name: "Gemeindewanderung Odenwald" },
        { date: "25. Okt", name: "Internationales Potluck Dinner" },
        { date: "02. Nov", name: "Männerfrühstück" },
      ]
    },
    footer: {
      imprint: "Impressum",
      privacy: "Datenschutz",
      contact: "Kontakt",
    }
  }
};