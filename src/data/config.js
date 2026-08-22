/**
 * ANNIVERSARY & PARENTHOOD KEEPSAKE CONFIGURATION
 * 
 * You can easily customize names, dates, photographs, and emotional messages
 * in this single file without modifying the React component logic.
 */

export const siteConfig = {
  // 1. Couple & Milestone Details
  couple: {
    husband: "Annu", // Brother's Name
    wife: "Vadhina",     // Sister-in-Law's Name
    weddingDate: "2024-08-23", // YYYY-MM-DD format (used for live day counter)
    formattedWeddingDate: "August 23, 2024",
    anniversaryYear: 2,
    location: "Under the Golden Sunset",
    babyDueSeason: "November", // e.g. "Coming This Winter", "Autumn 2026"
    authorSignature: "With endless love & blessings, Your Loving Family", // Signature at the bottom
  },

  // 2. Hero Section Content
  hero: {
    tagline: "Two Years of You",
    subtitle: "Two beautiful years of love, laughter, and memories...",
    newChapterNotice: "And now, a beautiful new chapter begins.",
    mainPhoto: "rec.jpeg",
    photoCaption: "Two souls, two years, one endless journey",
  },

  // 3. Journey Timeline Milestones
  storyTimeline: {
    heading: "Two Years, One Beautiful Story",
    subheading: "From the day two hearts became one, every ordinary moment became a memory worth keeping.",
    milestones: [
      {
        tag: "THE BEGINNING",
        title: "The Day Two Worlds Became One",
        date: "August 23, 2024",
        description: "Surrounded by loved ones, soft vows, and happy tears — the sacred promise to walk through every chapter of life side by side.",
        icon: "rings", // 'rings' | 'home' | 'growth' | 'celebration' | 'sparkle'
      },
      {
        tag: "YEAR ONE",
        title: "Adventures, Laughter & Shared Sunrises",
        date: "2024 – 2025",
        description: "A whirlwind first year of figuring out recipes, spontaneous road trips, quiet late-night talks, and learning that home is wherever you are together.",
        icon: "adventure",
      },
      {
        tag: "YEAR TWO",
        title: "Growing Deeper & Building Dreams",
        date: "2025 – 2026",
        description: "Nurturing a warm sanctuary, holding hands through challenges, laughing at inside jokes, and realizing that love only deepens with every passing season.",
        icon: "home",
      },
      {
        tag: "TODAY",
        title: "Celebrating Two Years of Marriage",
        date: "Present",
        description: "Two full years of kindness, mutual respect, unwavering warmth, and countless little memories woven into gold.",
        icon: "celebration",
      },
      {
        tag: "NEXT CHAPTER",
        title: "A Tiny Little Blessing Arrives",
        date: "The Miracle Ahead",
        description: "A quiet heartbeat, a gentle dream turning into reality, and two hearts expanding to welcome a sweet little life into their world.",
        icon: "sparkle",
      },
    ],
  },

  // 4. Memory Gallery Photos
  memories: [
    {
      id: 1,
      image: "mar.jpeg",
      caption: "Where it all began",
      category: "Wedding Day",
      span: "large", // 'large' | 'tall' | 'wide' | 'normal'
    },
    {
      id: 2,
      image: "mk2.jpeg",
      caption: "Two hearts, one home",
      category: "Quiet Mornings",
      span: "tall",
    },
    {
      id: 3,
      image: "mh5.jpeg",
      caption: "Adventures together",
      category: "Wanderlust",
      span: "wide",
    },
    {
      id: 4,
      image: "mk4.jpeg",
      caption: "Simple moments",
      category: "Daily Magic",
      span: "normal",
    },
    {
      id: 5,
      image: "eng2.jpeg",
      caption: "Endless laughter",
      category: "Pure Joy",
      span: "tall",
    },
    {
      id: 6,
      image: "mk3.jpeg",
      caption: "Forever feels like this",
      category: "Timeless",
      span: "large",
    },
    {
      id: 7,
      image: "mk5.jpeg",
      caption: "In your eyes, I found home",
      category: "Sunset Promises",
      span: "normal",
    },
    {
      id: 8,
      image: "eng.jpeg",
      caption: "Hand in hand through every season",
      category: "Togetherness",
      span: "wide",
    },
  ],

  // 5. Love Letter Section
  loveLetter: {
    heading: "For the Two of You",
    recipient: "Dear Annu & Vadhina,",
    paragraphs: [
      "Two years may sound like a short chapter on a calendar, but in those two years you've created a lifetime of little moments — the sudden bursts of laughter, the comforting quiet conversations after long days, the spontaneous road trips, and all the silly, tender rituals that make your story uniquely yours.",
      "Watching the two of you navigate life together with so much mutual respect, patience, and unwavering tenderness has been a joy for all of us. You make love look gentle, grounded, and truly effortless.",
      "And now, your story is about to blossom into something even more extraordinary. Seeing you step together into this new sacred realm of parenthood will undoubtedly be the most beautiful chapter yet.",
    ],
    closing: "May your bond continue to grow deeper with every sunrise.",
    signoff: "Happy 2nd Anniversary, with all our hearts.",
  },

  // 6. Baby Chapter Content
  babyChapter: {
    heading: "And Then Came the Most Beautiful Chapter...",
    subheading: "A Little Love Is On The Way",
    quote1: "From being two...",
    quote2: "to becoming three.",
    tagline: "Your greatest adventure is just beginning.",
    details: "A soft little heartbeat, tiny footsteps in the making, and a love that multiplied in the gentlest way.",
    dueNote: "Expected with boundless joy & open arms",
  },

  // 7. Letter to the Little One
  babyLetter: {
    heading: "To The Little One We're Waiting For...",
    paragraphs: [
      "You haven't arrived yet, but you are already wrapped in an ocean of love.",
      "You are entering a home filled with genuine laughter, warm hugs, bedtime stories waiting to be told, and two extraordinary people who already have so much patience, tenderness, and love ready for you.",
      "Your parents' story began with two kind hearts choosing each other. And very soon, you will become the sweetest, most precious part of their world.",
    ],
    ending: "Can't wait to meet you, little one. ♡",
  },

  // 8. Closing Section Content
  closing: {
    photo: "ring.jpeg",
    lines: [
      "Still choosing each other.",
      "Still writing your story.",
      "And now... waiting for your greatest little adventure.",
    ],
    anniversaryGreeting: "Happy 2nd Anniversary ❤️",
    finalBlessing: "Here's to forever... and to the little love joining you along the way. ✨",
  },

  // 9. Audio / Background Music
  audio: {
    title: "Special Romantic Melody",
    externalAudioUrl: "aud.mp3",
  }
};
