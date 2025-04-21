import { StoryRequest, InsertStory } from "./schema";

// Prayer data
const prayers = {
  "guardian": {
    title: "Guardian Angel Prayer",
    content: "Angel of God, my guardian dear, to whom God's love commits me here, ever this day, be at my side, to light and guard, to rule and guide. Amen."
  },
  "our-father": {
    title: "Our Father",
    content: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."
  },
  "hail-mary": {
    title: "Hail Mary",
    content: "Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
  },
  "glory-be": {
    title: "Glory Be",
    content: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."
  },
  "st-michael": {
    title: "St. Michael Prayer",
    content: "St. Michael the Archangel, defend us in battle. Be our defense against the wickedness and snares of the Devil. May God rebuke him, we humbly pray, and do thou, O Prince of the heavenly hosts, by the power of God, thrust into hell Satan, and all the evil spirits, who prowl about the world seeking the ruin of souls. Amen."
  },
  "bedtime": {
    title: "Children's Bedtime Prayer",
    content: "Now I lay me down to sleep, I pray the Lord my soul to keep. Angels watch me through the night, and wake me with the morning light. Amen."
  }
};

// Angel and Saint data
const saintsAndAngels = {
  "guardian": {
    name: "Guardian Angel",
    description: "A special angel assigned by God to watch over and protect each person throughout their life."
  },
  "michael": {
    name: "St. Michael the Archangel",
    description: "The leader of all angels and the army of God. Known as a protector against evil and a guide for souls to heaven."
  },
  "gabriel": {
    name: "St. Gabriel the Archangel",
    description: "God's special messenger angel who announced to Mary that she would be the mother of Jesus."
  },
  "raphael": {
    name: "St. Raphael the Archangel",
    description: "The healing angel who brings God's healing to people in need and guides travelers on their journeys."
  },
  "francis": {
    name: "St. Francis of Assisi",
    description: "A holy man who loved all of God's creation, especially animals. He lived a simple life of poverty to follow Jesus."
  },
  "therese": {
    name: "St. Thérèse of Lisieux",
    description: "Known as 'The Little Flower,' she taught that we can serve God through small acts of love in our everyday lives."
  },
  "mary": {
    name: "Blessed Virgin Mary",
    description: "The mother of Jesus who said 'yes' to God's plan. She watches over all God's children with motherly love."
  }
};

// Story themes
const storyThemes = {
  "guardian": {
    title: "Guardian Angels",
    description: "Stories about the angels God assigns to watch over and protect each person."
  },
  "mary": {
    title: "Marian Miracles",
    description: "Stories about the Blessed Mother Mary's apparitions and intercession throughout history."
  },
  "bible": {
    title: "Bible Adventures",
    description: "Child-friendly retellings of Biblical stories with lessons for young believers."
  },
  "saints": {
    title: "Saints & Heroes",
    description: "Stories about holy men and women who lived extraordinary lives of faith and virtue."
  }
};

// Values and virtues
const values = {
  "kindness": {
    title: "Kindness",
    description: "Being gentle, caring, and helpful to others as Jesus taught us.",
    scripture: "Ephesians 4:32 - 'Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.'"
  },
  "patience": {
    title: "Patience",
    description: "Waiting calmly and without complaint, trusting in God's timing.",
    scripture: "James 1:12 - 'Blessed is the one who perseveres under trial because, having stood the test, that person will receive the crown of life that the Lord has promised to those who love him.'"
  },
  "courage": {
    title: "Courage",
    description: "Being brave and doing what is right even when it's difficult or scary.",
    scripture: "Joshua 1:9 - 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.'"
  },
  "forgiveness": {
    title: "Forgiveness",
    description: "Letting go of anger and resentment toward others who have hurt us, just as God forgives us.",
    scripture: "Matthew 6:14-15 - 'For if you forgive other people when they sin against you, your heavenly Father will also forgive you.'"
  },
  "gratitude": {
    title: "Gratitude",
    description: "Being thankful to God and others for all the blessings in our lives.",
    scripture: "1 Thessalonians 5:18 - 'Give thanks in all circumstances; for this is God's will for you in Christ Jesus.'"
  },
  "honesty": {
    title: "Honesty",
    description: "Speaking and acting truthfully in all situations, even when it's hard.",
    scripture: "Proverbs 12:22 - 'The LORD detests lying lips, but he delights in people who are trustworthy.'"
  },
  "prayer": {
    title: "Power of Prayer",
    description: "Talking to God with faith and trust, knowing He always listens and answers.",
    scripture: "Philippians 4:6 - 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.'"
  }
};

// Music tracks
const musicTracks = [
  "Angelic Lullaby",
  "Mary's Hymn",
  "Guardian's Watch",
  "Peaceful Prayer",
  "Saint's Melody"
];

// Templates for different story themes
const storyTemplates = {
  guardian: [
    {
      title: "Your Guardian Angel's Loving Watch",
      template: (name: string, value: string) => 
        `In the cozy bedroom of ${name}, filled with twinkling stars painted across the ceiling, a special evening was about to unfold. ${name} had just finished saying the nightly Guardian Angel prayer before bed, a ritual that brought comfort and peace.`
    },
    {
      title: "Heavenly Whispers",
      template: (name: string, value: string) => 
        `It was the night before ${name}'s first day at a new school. Worries and fears filled ${name}'s heart as bedtime approached. "What if I don't make any friends?" ${name} whispered into the quiet bedroom, clutching a beloved teddy bear tightly.`
    },
    {
      title: "Wings of Protection",
      template: (name: string, value: string) => 
        `${name} loved stories about Guardian Angels. Every night before bed, ${name} would gaze at the beautiful picture of a Guardian Angel watching over sleeping children that hung on the bedroom wall. "Are you really there?" ${name} would whisper into the darkness.`
    }
  ],
  mary: [
    {
      title: "Mary's Blue Mantle",
      template: (name: string, value: string) => 
        `${name} had always been fascinated by the beautiful statue of the Blessed Mother in their parish church. The flowing blue mantle that draped around Mary seemed to shimmer in the candlelight, and her gentle smile brought comfort to ${name}'s heart.`
    },
    {
      title: "The Miracle of the Roses",
      template: (name: string, value: string) => 
        `Winter had been long and cold, and ${name} missed seeing flowers in the garden. "When will spring come?" ${name} asked every morning, peering out the window at the snow-covered yard. One night, as ${name} said the Hail Mary before bed, something wonderful was about to happen.`
    },
    {
      title: "Our Lady's Guiding Light",
      template: (name: string, value: string) => 
        `${name} was on a family trip to visit Grandma who lived near the ocean. One afternoon, they went for a walk along the beach, collecting seashells and watching seagulls soar overhead. "Look at that lighthouse," said ${name}'s father, pointing to a tall structure in the distance.`
    }
  ],
  bible: [
    {
      title: "Daniel's Brave Heart",
      template: (name: string, value: string) => 
        `${name} was afraid of the dark. Every night, when the lights went out, shadows seemed to dance across the walls, and strange noises made ${name}'s heart beat faster. "Can you leave the hallway light on?" ${name} would ask every night.`
    },
    {
      title: "The Good Shepherd's Search",
      template: (name: string, value: string) => 
        `${name} had received a special stuffed lamb for Christmas last year. It had soft, white wool and a little bell around its neck that made a gentle tinkling sound. ${name} named it Woolly and took it everywhere. But one day, something terrible happened.`
    },
    {
      title: "Noah's Rainbow Promise",
      template: (name: string, value: string) => 
        `Rain had been falling for three days straight, and ${name} was getting restless being stuck inside. "When will it stop raining?" ${name} asked, pressing a small nose against the cool window pane, watching streams of water race down the glass.`
    }
  ],
  saints: [
    {
      title: "The Little Way of Love",
      template: (name: string, value: string) => 
        `${name} watched as Mom prepared dinner for a neighbor who was sick. "Why are you making Mrs. Wilson dinner when she's not even part of our family?" ${name} asked, curious about this act of kindness.`
    },
    {
      title: "Francis and God's Creatures",
      template: (name: string, value: string) => 
        `${name} found a tiny bird with a hurt wing in the backyard. It was chirping weakly, its little body trembling with fear. Carefully, ${name} cupped gentle hands around the fragile creature. "Mom! Dad! Come quick! I found a bird that needs help!" ${name} called out.`
    },
    {
      title: "The Brave Knight's Heart",
      template: (name: string, value: string) => 
        `${name} loved dressing up as a knight, with a cardboard shield decorated with a cross and a wooden sword to fight imaginary dragons. "Knights are so brave," ${name} would say, charging around the living room on a pretend horse.`
    }
  ]
};

// Helper function to get bible verses related to the theme and value
const getBibleVerse = (theme: string, value: string): string => {
  const themeVerses: Record<string, string[]> = {
    guardian: [
      "Psalm 91:11 - 'For he will command his angels concerning you to guard you in all your ways.'",
      "Matthew 18:10 - 'See that you do not despise one of these little ones. For I tell you that their angels in heaven always see the face of my Father in heaven.'",
      "Hebrews 1:14 - 'Are not all angels ministering spirits sent to serve those who will inherit salvation?'"
    ],
    mary: [
      "Luke 1:28 - 'And the angel came in unto her, and said, Hail, thou that art highly favoured, the Lord is with thee: blessed art thou among women.'",
      "John 19:26-27 - 'When Jesus saw his mother there, and the disciple whom he loved standing nearby, he said to her, \"Woman, here is your son,\" and to the disciple, \"Here is your mother.\"'",
      "Luke 1:46-47 - 'And Mary said: \"My soul glorifies the Lord and my spirit rejoices in God my Savior.\"'"
    ],
    bible: [
      "Psalm 119:105 - 'Your word is a lamp for my feet, a light on my path.'",
      "Joshua 1:9 - 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.'",
      "Proverbs 3:5-6 - 'Trust in the LORD with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.'"
    ],
    saints: [
      "Matthew 5:8 - 'Blessed are the pure in heart, for they will see God.'",
      "Hebrews 12:1 - 'Therefore, since we are surrounded by such a great cloud of witnesses, let us throw off everything that hinders and the sin that so easily entangles.'",
      "1 Corinthians 11:1 - 'Follow my example, as I follow the example of Christ.'"
    ]
  };
  
  const valueVerses = values[value as keyof typeof values]?.scripture || 
    "Philippians 4:13 - 'I can do all things through Christ who strengthens me.'";
  
  const themeVerse = themeVerses[theme][Math.floor(Math.random() * themeVerses[theme].length)];
  
  return `${themeVerse} And remember: ${valueVerses}`;
};

// Function to generate middle sections of the story
const generateStoryMiddle = (theme: string, childName: string, angel: string, prayer: string, value: string): string[] => {
  const angelInfo = saintsAndAngels[angel as keyof typeof saintsAndAngels] || saintsAndAngels.guardian;
  const valueInfo = values[value as keyof typeof values] || values.kindness;
  const prayerInfo = prayers[prayer as keyof typeof prayers] || prayers.guardian;
  
  const middleSections: Record<string, string[]> = {
    guardian: [
      `As ${childName} drifted toward sleep, a soft golden light began to fill the room. It wasn't harsh like a lamp or blue like a night light. This light was warm and gentle, like sunshine on a spring morning. 

"Hello, ${childName}," came a voice as gentle as a whisper. ${childName} sat up in bed, eyes wide with wonder. There, at the foot of the bed, stood a magnificent figure with wings that shimmered with all the colors of a rainbow.

"Are you... are you my Guardian Angel?" ${childName} asked in a hushed voice.

The angel smiled, and the room seemed to grow even warmer with love. "Yes, ${childName}. I am always with you, watching over you day and night, keeping you safe and carrying your prayers to God."`,
      
      `The angel moved closer to ${childName}'s bed, wings softly folding behind its luminous form. "God has heard your prayers, especially your concern about ${valueInfo.title.toLowerCase()}. He wants you to know that ${valueInfo.description}"

${childName} listened intently as the Guardian Angel shared a beautiful story about how angels help children learn important virtues like ${valueInfo.title.toLowerCase()}. The angel explained how God delights when children make loving choices and how ${childName}'s guardian angel was always there to help make those choices.

"Remember the prayer you say each night?" the angel asked gently.

${childName} nodded and together they recited: "${prayerInfo.content}"`
    ],
    
    mary: [
      `That night, as ${childName} knelt beside the bed to say the ${prayerInfo.title}, something unusual happened. The small statue of Mary on ${childName}'s dresser seemed to glow with a soft blue light. ${childName} rubbed sleepy eyes, wondering if it was just imagination.

But then, the room filled with the scent of roses—sweet and fresh, as if an entire garden had suddenly bloomed indoors. A gentle voice called, "${childName}."

There, beside the window, stood a beautiful lady dressed in blue and white, with a golden crown of stars above her head. Her smile was more loving than any ${childName} had ever seen.

"Blessed Mother Mary?" ${childName} whispered in awe.`,
      
      `Mary's eyes were filled with tenderness as she approached ${childName}. "Little one," she said, her voice like music, "I have come because your prayers have touched my heart. I want to share something important with you about ${valueInfo.title.toLowerCase()}."

Mary sat on the edge of the bed and told ${childName} a wonderful story about how she had helped a child learn about ${valueInfo.title.toLowerCase()} long ago. She explained that this virtue was especially dear to Jesus, and that whenever ${childName} practiced it, it brought joy to heaven.

"Would you like to pray with me?" Mary asked, holding out her hands. ${childName} nodded eagerly, and together they prayed: "${prayerInfo.content}"`
    ],
    
    bible: [
      `That night, as ${childName} settled into bed, the Bible storybook on the nightstand began to glow with a gentle light. Curious, ${childName} reached for it, and as soon as small fingers touched the cover, the bedroom seemed to fade away.

${childName} found standing on a hillside under a brilliant blue sky. Nearby, a group of people were gathered around a man whose face shone with love and wisdom.

"Where am I?" ${childName} wondered aloud.

A kind-looking shepherd boy turned and smiled. "You're in Galilee," he said. "And that," he pointed to the man everyone was watching, "is Jesus. Come, He's about to tell us a story!"`
      ,
      
      `${childName} moved closer, heart beating with excitement. Jesus looked up and seemed to smile directly at ${childName}. Then He began to tell a wonderful story that taught about ${valueInfo.title.toLowerCase()}.

The story came alive around them—${childName} could see everything Jesus described as if it were really happening! When Jesus finished, He walked over to ${childName}.

"Remember what you've seen today," Jesus said kindly, placing His hand on ${childName}'s head. "When you practice ${valueInfo.title.toLowerCase()}, you are following my commandment of love."

Jesus taught ${childName} a special prayer: "${prayerInfo.content}"`
    ],
    
    saints: [
      `That night, ${childName} dreamed of a beautiful garden filled with flowers of every color. Walking along a winding path, ${childName} came upon someone sitting on a bench surrounded by roses.

It was ${angelInfo.name}, who smiled warmly and patted the bench. "I've been waiting for you, ${childName}," they said.

"You have?" ${childName} asked in surprise, sitting down beside the holy figure.

"Yes," ${angelInfo.name} replied. "I want to share something special with you about ${valueInfo.title.toLowerCase()}. It's a virtue that helped me become a saint."`
      ,
      
      `${angelInfo.name} told ${childName} an amazing story about how they had learned to practice ${valueInfo.title.toLowerCase()} during their life on earth. ${childName} listened, fascinated by tales of miracles and courage and love.

"God is calling you to be a saint too, ${childName}," said ${angelInfo.name}. "Every time you practice ${valueInfo.title.toLowerCase()}, you take one step closer to heaven."

${angelInfo.name} taught ${childName} a beautiful prayer: "${prayerInfo.content}"

"Say this prayer when you need help," ${angelInfo.name} explained. "I will hear you, and so will all the angels and saints in heaven. We are your friends, and we are cheering for you!"`
    ]
  };
  
  // Get the middle sections for the theme or default to guardian angel theme
  return middleSections[theme] || middleSections.guardian;
};

// Function to generate the conclusion of the story
const generateConclusion = (theme: string, childName: string, value: string): string => {
  const conclusions: Record<string, string[]> = {
    guardian: [
      `As the angel's voice faded, ${childName} felt peaceful and protected. "Will I see you again?" ${childName} asked.

"I am always with you," the Guardian Angel replied, "even when you cannot see me. Whenever you feel afraid or alone, remember that I am right beside you, watching over you with God's love."

The golden light slowly dimmed, but the feeling of warmth and safety remained. ${childName} snuggled down under the covers, no longer afraid of the dark or worried about tomorrow.

That night, ${childName} dreamed of flying with angels through star-filled skies, spreading kindness and love to everyone below. And in the morning, with the memory of the angel's visit still fresh, ${childName} was eager to share God's love with everyone.

Remember, just like ${childName}, you too have a Guardian Angel who never leaves your side, who loves you and protects you always. And whenever you practice ${value}, you make your Guardian Angel smile.`
    ],
    
    mary: [
      `As Mary's voice gently faded, ${childName} felt a deep peace fill the room. "Will you visit me again?" ${childName} asked hopefully.

Mary smiled, her eyes shining with motherly love. "I am always near to those who pray, dear child. Whenever you speak to me from your heart, I listen. And remember, I am bringing all your prayers to my son, Jesus."

The blue light slowly dimmed, but the scent of roses lingered. Mary's parting words echoed in ${childName}'s heart: "Let your life bloom with ${value}, like a garden full of flowers for God."

${childName} drifted to sleep wrapped in the memory of Mary's blue mantle and her gentle voice. That night, dreams were filled with gardens of heavenly flowers and the sound of Mary's lullaby.

In the morning, ${childName} found a single rose petal on the pillow—a reminder that our Blessed Mother Mary watches over all God's children with tender care, especially when they practice ${value} as Jesus taught.`
    ],
    
    bible: [
      `Slowly, the hillside began to fade, and ${childName} found back in the cozy bedroom. The Bible storybook was still open, but it no longer glowed. Yet somehow, its words seemed more alive than ever before.

${childName} hugged the book close, remembering Jesus' kind eyes and gentle touch. The lesson about ${value} felt written not just on the pages, but on ${childName}'s heart.

That night, ${childName} slept peacefully, dreaming of walking with Jesus by the Sea of Galilee, listening to His stories, and learning to live with love and ${value}.

In the morning, ${childName} woke up eager to practice what Jesus had taught. "I can show ${value} today," ${childName} thought, "just like in the Bible story!"

The Bible on the nightstand looked ordinary again, but ${childName} knew it held extraordinary adventures—real stories of God's love that could come alive in the heart of anyone who reads them with faith.`
    ],
    
    saints: [
      `As the dream began to fade, ${childName} heard the saint's final words: "Remember, I will be praying for you in heaven. And whenever you practice ${value}, I will be smiling down on you."

${childName} woke up feeling a special kind of joy—the kind that comes from knowing you are loved by God and all the saints in heaven. The dream had seemed so real!

That day, ${childName} found many chances to practice ${value}, just as the saint had taught. It wasn't always easy, but whenever it felt hard, ${childName} would remember the saint's encouraging smile and kind words.

At bedtime that night, ${childName} said a special prayer, thanking God for all the saints who show us how to live with love and courage. ${childName} knew that saints weren't just people from long ago—they were friends in heaven who cared about children today.

And who knows? Maybe someday, if ${childName} kept practicing virtues like ${value}, there might be another saint in heaven for children to learn about in bedtime stories years from now!`
    ]
  };
  
  // Get a conclusion for the theme or default to guardian angel theme
  return conclusions[theme]?.[0] || conclusions.guardian[0];
};

// Main function to generate a complete story
export function generateStory(request: StoryRequest): InsertStory {
  // Apply defaults and handle undefined values
  const childName = request.childName || "Little One";
  const favoriteAngel = request.favoriteAngel || "guardian";
  const favoritePrayer = request.favoritePrayer || "guardian";
  const storyTheme = request.storyTheme || "guardian";
  const messageValue = request.messageValue || "kindness";
  
  // Select a random story template for the chosen theme
  const themeTemplates = storyTemplates[storyTheme as keyof typeof storyTemplates] || storyTemplates.guardian;
  const selectedTemplate = themeTemplates[Math.floor(Math.random() * themeTemplates.length)];
  
  // Generate story intro
  const intro = selectedTemplate.template(childName, messageValue);
  
  // Generate the middle sections of the story
  const middleSections = generateStoryMiddle(
    storyTheme, 
    childName, 
    favoriteAngel, 
    favoritePrayer, 
    messageValue
  );
  
  // Generate the conclusion
  const conclusion = generateConclusion(
    storyTheme, 
    childName, 
    messageValue
  );
  
  // Get a Bible verse related to the theme and value
  const relatedVerse = getBibleVerse(
    storyTheme, 
    messageValue
  );
  
  // Combine all parts to form the complete story
  const title = selectedTemplate.title;
  const content = `${intro}\n\n${middleSections[0]}\n\n${middleSections[1]}\n\n${conclusion}\n\n---\n\nBible verse to remember: ${relatedVerse}`;
  
  // Select random music tracks for the story
  const suggestedMusic = [];
  const availableTracks = [...musicTracks];
  for (let i = 0; i < 3; i++) {
    if (availableTracks.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableTracks.length);
      suggestedMusic.push(availableTracks[randomIndex]);
      availableTracks.splice(randomIndex, 1);
    }
  }
  
  // Return the complete story data
  return {
    title,
    childName,
    content,
    storyTheme,
    favoriteAngel,
    favoritePrayer,
    messageValue,
    suggestedMusic
  };
}