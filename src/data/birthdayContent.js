/**
 * 🎀 EDITABLE BIRTHDAY CONTENT
 * ---------------------------------------------------------
 * Personalize everything below in one place!
 * Just replace the text inside quotes with your own words.
 */

export const birthdayContent = {
  // Personal details — change these to her name, nickname & your name!
  herName: "Humaira",
  nickname: "My Cutie", // e.g., her cute nickname
  yourName: "Yours Always", // e.g., your name
  birthDate: "December 30, 2007",
  birthdayDate: "December 30, 2026",
  turningAge: "19",

  // Section 01: Opening Surprise
  opening: {
    heading: "Heyyy, Birthday Girl!",
    subtitle: "Someone has prepared a little surprise just for you...",
    buttonText: "Open Your Surprise",
    hintText: "Tap the gift box or the button to unwrap",
  },

  // Section 02: Birthday Hero
  hero: {
    label: "A little handmade scrapbook for Humaira",
    heading: "HAPPY BIRTHDAY, MY CUTIE!",
    subtitle: "Celebrating 19 wonderful years of YOU lighting up this little world!",
    dateTag: "Born Dec 30, 2007 • Turning 19",
    scrollHint: "Scroll down for your memories",
  },

  // Section 03: Our Little Memories (Polaroid Gallery)
  // To add more photos: drop images into /public/images/ and add a new object here!
  memories: {
    sectionTitle: "Humu",
    sectionSubtitle: "Captured moments I want to keep tucked in this scrapbook forever",
    photos: [
      {
        id: "memory-1",
        src: "/images/girlfriend-photo-1.jpg",
        alt: "Birthday girl smiling while hugging a cute cow plushie",
        caption: "That beautiful smile of yours! 🥹",
        note: "Snapshot #01",
        rotation: -3.5,
        tapeColor: "bg-[#FFD6E7]/85",
        tapeAngle: -6,
        accent: "pink",
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "memory-2",
        src: "/images/girlfriend-photo-2.jpg",
        alt: "Birthday girl looking sweet with cute red bow hairclips",
        caption: "My favourite little memory! 💗",
        note: "Snapshot #02",
        rotation: 2.5,
        tapeColor: "bg-[#E6D9FF]/85",
        tapeAngle: 5,
        accent: "lavender",
        aspectClass: "aspect-[16/10]",
        objectPosition: "object-center",
      },
      {
        id: "memory-3",
        src: "/images/girlfriend-photo-3.jpg",
        alt: "Birthday girl smiling sweetly wearing cute glasses",
        caption: "Too cute to be real! 🎀",
        note: "Snapshot #03",
        rotation: -2.2,
        tapeColor: "bg-[#D9EDFF]/85",
        tapeAngle: -4,
        accent: "blue",
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-[center_30%]",
      },
    ],
  },

  // Section 03b: Little Humaira (Childhood Throwback Scrapbook)
  childhood: {
    badge: "Throwback Page • Dec 30, 2007",
    sectionTitle: "Little Humaira",
    sectionSubtitle: "The day the sweetest soul arrived — look how adorable you've always been!",
    milestoneLabel: "Dec 30, 2007 → Dec 30, 2026",
    milestoneNote: "19 years of the prettiest eyes & sweetest smile",
    photos: [
      {
        id: "child-1",
        src: "/images/humaira-child-1.jpg",
        alt: "Baby Humaira being held with a tiny black protective dot on her forehead",
        caption: "Tiny Humaira with those big cute eyes! 🥹",
        note: "Chapter 01 • Baby Days",
        rotation: -2.8,
        tapeColor: "bg-[#FFF0B8]/90",
        tapeAngle: -5,
        aspectClass: "aspect-[4/5]",
        objectPosition: "object-center",
      },
      {
        id: "child-2",
        src: "/images/humaira-child-2.jpg",
        alt: "Little Humaira smiling in a white polka-dot bow dress",
        caption: "Already stealing hearts in tiny bows! 🎀",
        note: "Chapter 02 • Little Princess",
        rotation: 2.6,
        tapeColor: "bg-[#FFD6E7]/90",
        tapeAngle: 5,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-top",
      },
    ],
  },

  // Section 03c: "Us, Basically!" (Playful Couple / Goofy Moments Collage)
  we: {
    badge: "Pure Chaos & Love",
    sectionTitle: "We",
    sectionSubtitle: "Zero seriousness, 100% goofy energy — honestly my favourite part of us!",
    photos: [
      {
        id: "we-1",
        src: "/images/we/we-1.jpg",
        alt: "Black and white photo of Humaira with cute pink heart filter",
        caption: "Still the cutest in B&W! 💗",
        note: "Us #01",
        rotation: -2.6,
        tapeColor: "bg-[#FFD6E7]/90",
        tapeAngle: -5,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "we-2",
        src: "/images/we/we-2.jpg",
        alt: "Funny orange cat holding a red rotary telephone",
        caption: "Calling the cute police! 📞",
        note: "Mood #02",
        rotation: 2.2,
        tapeColor: "bg-[#FFF0B8]/90",
        tapeAngle: 4,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "we-3",
        src: "/images/we/we-3.jpg",
        alt: "Goofy selfie with polka-dot cap, glasses and mustache filter",
        caption: "Very serious people here 🥸",
        note: "Us #03",
        rotation: -1.8,
        tapeColor: "bg-[#D9EDFF]/90",
        tapeAngle: -3,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-top",
      },
      {
        id: "we-4",
        src: "/images/we/we-4.jpg",
        alt: "Funny wide-eyed smiling selfie with red holiday top hat filter",
        caption: "Zero brain cells, pure joy! 😂",
        note: "Vibe #04",
        rotation: 3.1,
        tapeColor: "bg-[#E6D9FF]/90",
        tapeAngle: 6,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "we-5",
        src: "/images/we/we-5.jpg",
        alt: "Hilarious penne pasta noodle with funny eyes and tongue out",
        caption: "2 AM snack energy 🍝",
        note: "Mood #05",
        rotation: -2.4,
        tapeColor: "bg-[#FCE4EC]/90",
        tapeAngle: -4,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "we-6",
        src: "/images/we/we-6.jpg",
        alt: "Funny winking gorilla with human smile",
        caption: "Trying to act cool for u 😉",
        note: "Classic #06",
        rotation: 1.9,
        tapeColor: "bg-[#FFF0B8]/90",
        tapeAngle: 5,
        aspectClass: "aspect-[3/4]",
        objectPosition: "object-center",
      },
      {
        id: "we-7",
        src: "/images/we/we-7.jpg",
        alt: "Close-up smiling black and white photo of Humaira with pink hearts",
        caption: "My favourite ever! 🥹",
        note: "Always #07",
        rotation: -2.1,
        tapeColor: "bg-[#FFD6E7]/90",
        tapeAngle: -6,
        aspectClass: "aspect-square",
        objectPosition: "object-center",
      },
    ],
  },

  // Section 04: A Little Letter For You
  letter: {
    promptHeading: "Waittt... I wrote something for you!",
    tapHint: "Tap the sealed envelope to open your letter",
    closeHint: "Fold letter back",
    replayHint: "Replay typing",
    dateStamp: "Dec 30, 2026",
    salutation: "To My Favourite Human, Humaira 💗",
    body: [
      "Happiest Birthdayyy!",
      "First of all, I hope you have the biggest smile on your face today because today is YOUR DAY!",
      "I hope your life gets filled with happiness, beautiful memories, endless laughter and all the little things that make your heart happy.",
      "Never stop being the adorable, funny and wonderful person you are.",
      "And please remember, you deserve all the good things this world has to offer.",
      "Keep smiling, birthday girl!",
      "Sending you lots and lots of virtual hugs and birthday wishes! 🎀",
    ],
    signOff: "With lots of love,",
  },

  // Section 05: Little Things That Make You Special
  specialThings: {
    title: "Little Things That Make You Special",
    subtitle: "Just a tiny scrapbook page of reasons you mean the world",
    cards: [
      {
        id: 1,
        number: "01",
        title: "Your beautiful smile.",
        note: "It genuinely has a way of lighting up the whole room and instantly making everything feel lighter and warmer.",
        bg: "bg-[#FFD6E7]",
        border: "border-[#F4A6B8]",
        tape: "bg-[#FFF9F0]/90",
        rotation: -2.2,
        sticker: "smile",
        tag: "Instant sunshine",
      },
      {
        id: 2,
        number: "02",
        title: "Your adorable personality.",
        note: "So sweet, playful, kind-hearted, and wonderfully yourself — never change a single tiny bit of it.",
        bg: "bg-[#E6D9FF]",
        border: "border-[#CBB4F8]",
        tape: "bg-[#FFD6E7]/85",
        rotation: 1.8,
        sticker: "bow",
        tag: "One of a kind",
      },
      {
        id: 3,
        number: "03",
        title: "The happiness you bring.",
        note: "Even on quiet or sleepy days, just hearing from you or thinking of you brings the biggest smile.",
        bg: "bg-[#FFF4D9]",
        border: "border-[#F3D18E]",
        tape: "bg-[#D9EDFF]/85",
        rotation: -1.4,
        sticker: "sparkles",
        tag: "Pure joy",
      },
      {
        id: 4,
        number: "04",
        title: "Your cute little expressions.",
        note: "Every silly face, shy grin, and dramatic reaction is honestly the sweetest thing to witness.",
        bg: "bg-[#D9EDFF]",
        border: "border-[#A9D0FA]",
        tape: "bg-[#F8BBD0]/85",
        rotation: 2.3,
        sticker: "heart",
        tag: "Too cute",
      },
      {
        id: 5,
        number: "05",
        title: "The way you make ordinary moments special.",
        note: "A random chat, a silly photo, a tiny laugh — somehow you turn everyday seconds into favourite memories.",
        bg: "bg-[#FCE4EC]",
        border: "border-[#F4A6B8]",
        tape: "bg-[#E6D9FF]/85",
        rotation: -1.9,
        sticker: "flower",
        tag: "Little magic",
      },
    ],
  },

  // Section 06: Make a Wish
  cake: {
    title: "Make a Wish, Birthday Girl!",
    subtitle: "Close your eyes, think of the sweetest wish, then blow out the candles",
    blowButton: "Blow the Candles!",
    relightButton: "Light the Candles Again",
    wishRevealed: "May all your wishes come true! 💗",
    wishSubtext: "Here's to a year full of soft mornings, loud laughs, and dreams unfolding one by one.",
  },

  // Section 07: Background Music
  music: {
    title: "Birthday Melody",
    subtitle: "Soft music box vibes",
    audioSrc: "/music/birthday-background.mp3",
    missingNote: "Add birthday-background.mp3 in /public/music/ for your custom song — playing gentle chime mode!",
  },

  // Section 08: The Last Surprise
  finalSurprise: {
    teaserHeading: "Waittt... One More Thing! 🥺",
    teaserSubtitle: "Before you close this little scrapbook, there is one last hug waiting inside...",
    buttonText: "Click for the Last Surprise",
    revealHeading: "Happy Birthday Once Again!",
    paragraphs: [
      "I hope this new year of your life brings you countless reasons to laugh, smile and be happy.",
      "Stay cute, stay crazy, and keep shining!",
      "You deserve the sweetest things in life.",
      "Sending you infinite birthday wishes! 🎀❤️",
    ],
    signature: "Made with love, just for you. ❤️",
    replayButton: "Read From The Beginning",
  },
};
