import { StoryRequest, InsertStory } from "@shared/schema";
import { prayers, saintsAndAngels, storyThemes, values, musicTracks } from "./data";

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
      "John 19:26-27 - 'When Jesus saw his mother there, and the disciple whom he loved standing nearby, he said to her, "Woman, here is your son," and to the disciple, "Here is your mother."'",
      "Luke 1:46-47 - 'And Mary said: "My soul glorifies the Lord and my spirit rejoices in God my Savior."'"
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

The Bible on the nightstand looked ordinary again, but ${childName} knew it held extraordinary adventures—real stories of God's love that could come alive in wonderful ways. And most wonderful of all was knowing that Jesus was not just a character in a book, but a friend who was always near, helping ${childName} grow in ${value} every day.`
    ],
    
    saints: [
      `As the garden began to fade, ${childName} felt a gentle touch on the shoulder. "Remember," said the saint with a smile, "the road to heaven is paved with small acts of ${value}. I will be watching over you and praying for you."

${childName} woke up feeling different somehow—stronger, braver, more determined to practice ${value} just like the saint had taught.

The dream had felt so real! And even though the beautiful garden was gone, the lessons about ${value} remained clear and strong in ${childName}'s heart.

That day, ${childName} found many opportunities to practice ${value}, and with each loving choice, there came a feeling of joy that seemed to glow from the inside out.

At bedtime, as ${childName} knelt to pray, there was a sense that unseen friends were very near—the communion of saints, cheering on each effort to grow in holiness and ${value}.

And somewhere in heaven, a special saint was smiling, pleased to see ${childName} taking steps along the path that leads to God. For that is what saints do: they help us learn to love as Jesus loves, one small act of ${value} at a time.`
    ]
  };
  
  return conclusions[theme][0] || conclusions.guardian[0];
};

export function generateStory(request: StoryRequest): InsertStory {
  const { childName, favoriteAngel, favoritePrayer, storyTheme, messageValue } = request;
  
  // Get templates based on the requested theme
  const templates = storyTemplates[storyTheme as keyof typeof storyTemplates] || storyTemplates.guardian;
  
  // Randomly select a template
  const selectedTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  // Generate the beginning of the story
  const storyBeginning = selectedTemplate.template(childName, messageValue || "kindness");
  
  // Generate the middle sections
  const storyMiddle = generateStoryMiddle(
    storyTheme, 
    childName, 
    favoriteAngel || "guardian", 
    favoritePrayer || "guardian", 
    messageValue || "kindness"
  );
  
  // Generate the conclusion
  const storyEnding = generateConclusion(
    storyTheme, 
    childName, 
    values[messageValue as keyof typeof values]?.title.toLowerCase() || "kindness"
  );
  
  // Get a relevant Bible verse
  const bibleVerse = getBibleVerse(storyTheme, messageValue || "kindness");
  
  // Combine all parts into a complete story
  const completeStory = `${storyBeginning}\n\n${storyMiddle[0]}\n\n${storyMiddle[1]}\n\n${storyEnding}\n\n${bibleVerse}`;
  
  // Select 2-3 random music tracks that fit the theme
  const shuffledTracks = [...musicTracks].sort(() => 0.5 - Math.random());
  const suggestedTracks = shuffledTracks.slice(0, Math.floor(Math.random() * 2) + 2);
  
  return {
    title: selectedTemplate.title,
    content: completeStory,
    childName,
    favoriteAngel: favoriteAngel || "guardian",
    favoritePrayer: favoritePrayer || "guardian",
    storyTheme,
    messageValue: messageValue || "kindness",
    suggestedMusic: suggestedTracks
  };
}
