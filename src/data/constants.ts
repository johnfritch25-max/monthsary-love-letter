// Customize these values for your relationship
export const RELATIONSHIP_DATA = {
  // When your relationship started (used for the timer) - June 10, 2023
  startDate: new Date('2023-06-10T00:00:00'),
  
  // Partner's favorite nickname (for the secret message section)
  favoriteNickname: 'Katepot',
  
  // Your song details
  song: {
    title: 'Musika',
    artist: 'Dionela',
    // Your converted audio file (corrected filename)
    audioUrl: '/audio/simple.mp3',
  },
  
  // Background music (plays throughout the experience)
  backgroundMusic: {
    // Your separate background music file
    audioUrl: '/audio/background.mp3', // This will be your background music
  },
  
  // Customize the love letter content
  loveLetterText: `Hi My Love ❤️

Happy Monthsary - July 10th!

It's hard to believe we've been together for 3 amazing years now. Every month that passes, I fall deeper in love with you.

From June 10, 2023 until now, you've been my greatest blessing, my best friend, and my heart's home.

Thank you for three years of incredible memories, endless laughter, and unwavering love.

Thank you for growing with me, supporting my dreams, and making every ordinary day feel extraordinary.

Thank you for being patient with me, for loving me at my worst, and for celebrating me at my best.

Every day I'm grateful that life brought us together on that perfect June day in 2023.

Through all the seasons we've shared, through every challenge we've overcome together, through every joy we've celebrated - you remain my favorite person in the world.

Happy Monthsary, my love. Here's to many more months and years of our beautiful story.

I love you more than words could ever express.

Forever yours ❤️`,

  // Secret message content
  secretMessage: `I'll always choose you.

Every single day.

Forever.

No matter where life takes us, no matter what challenges we face, no matter how much time passes - I will always choose you.

You are my favorite person, my greatest love, and my best friend all wrapped into one amazing soul.

Thank you for being exactly who you are. ❤️`,

  // Timeline milestones
  timeline: [
    {
      id: 1,
      icon: '❤️',
      title: 'First Conversation',
      description: 'The moment our hearts started talking to each other. I remember feeling butterflies and knowing this was something special.',
      date: 'May 2023 - The beginning of us',
    },
    {
      id: 2,
      icon: '😊',
      title: 'First Date',
      description: 'The most perfect imperfect date. Everything felt so natural with you, like we had known each other forever.',
      date: 'June 2023 - Where it all began',
    },
    {
      id: 3,
      icon: '💖',
      title: 'First "I Love You"',
      description: 'Three words that changed everything. The moment I knew my heart had found its home.',
      date: 'July 2023 - The sweetest words',
    },
    {
      id: 4,
      icon: '🏠',
      title: 'Moving In Together',
      description: 'Creating our first home together. Every corner filled with our shared dreams and endless laughter.',
      date: 'Late 2023 - Our little paradise',
    },
    {
      id: 5,
      icon: '✈️',
      title: 'First Anniversary',
      description: 'Celebrating our first year with an unforgettable celebration. Making memories that we still talk about today.',
      date: 'June 2024 - One year strong',
    },
    {
      id: 6,
      icon: '💍',
      title: 'Growing Deeper',
      description: 'Two years of growing together, learning each other\'s hearts, and building something beautiful.',
      date: '2025 - Deeper in love',
    },
    {
      id: 7,
      icon: '🌟',
      title: 'Three Years Strong',
      description: 'Three incredible years of love, laughter, challenges overcome together, and dreams shared.',
      date: 'June 2026 - Still going strong',
    },
    {
      id: 8,
      icon: '🌸',
      title: 'Today - This Monthsary',
      description: 'Another beautiful month together, and I love you more than ever. Here\'s to many more months and years of love and laughter.',
      date: 'Happy Monthsary - July 10, 2026',
    },
  ],

  // Sample memories (replace with real photos)
  memories: [
    {
      id: 1,
      image: '/images/june10.jpg',
      date: 'June 10, 2023',
      caption: 'Our anniversary - where it all began 💕',
    },
    {
      id: 2,
      image: '/images/july27.jpg',
      date: 'July 27, 2023',
      caption: 'Sweet moments together 🥰',
    },
    {
      id: 3,
      image: '/images/august10.jpg',
      date: 'August 10, 2023',
      caption: 'Our first monthsary celebration 🎉',
    },
    {
      id: 4,
      image: '/images/may31.jpg',
      date: 'May 31, 2023',
      caption: 'Getting to know each other ✨',
    },
    {
      id: 5,
      image: '/images/november10.jpg',
      date: 'November 10, 2023',
      caption: 'Creating beautiful memories 🌸',
    },
    {
      id: 6,
      image: '/images/january10.jpg',
      date: 'January 10, 2024',
      caption: 'New year, deeper love 💖',
    },
    {
      id: 7,
      image: '/images/august16.jpg',
      date: 'August 16, 2024',
      caption: 'Still going strong together 🌟',
    },
  ],
};

// Section IDs for navigation
export const SECTION_IDS = {
  INTRO: 'intro',
  LETTER: 'letter',
  MEMORIES: 'memories',
  TIMELINE: 'timeline',
  TIMER: 'timer',
  REASONS: 'reasons',
  MUSIC: 'music',
  LOVE_METER: 'love-meter',
  SECRET_MESSAGE: 'secret-message',
  FINAL_SURPRISE: 'final-surprise',
  ENDING: 'ending',
} as const;