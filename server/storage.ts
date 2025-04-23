import { 
  users, 
  type User, 
  type InsertUser,
  stories,
  type Story,
  type InsertStory,
  tradingCards,
  type TradingCard,
  type InsertTradingCard,
  userCards,
  type UserCard,
  type InsertUserCard
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Story methods
  createStory(story: InsertStory): Promise<Story>;
  getStoryById(id: number): Promise<Story | undefined>;
  getAllStories(): Promise<Story[]>;
  getFeaturedStories(limit?: number): Promise<Story[]>;
  
  // Trading Card methods
  createTradingCard(card: InsertTradingCard): Promise<TradingCard>;
  getTradingCardById(id: number): Promise<TradingCard | undefined>;
  getAllTradingCards(): Promise<TradingCard[]>;
  getTradingCardsByTheme(theme: string): Promise<TradingCard[]>;
  getRandomTradingCards(count: number, themeFilter?: string): Promise<TradingCard[]>;
  
  // User Card Collection methods
  addCardToUserCollection(userCard: InsertUserCard): Promise<UserCard>;
  getUserCardCollection(userId: number): Promise<TradingCard[]>;
  getUserCardById(userId: number, cardId: number): Promise<UserCard | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private stories: Map<number, Story>;
  private tradingCards: Map<number, TradingCard>;
  private userCards: Map<number, UserCard>;
  private userCurrentId: number;
  private storyCurrentId: number;
  private cardCurrentId: number;
  private userCardCurrentId: number;

  constructor() {
    this.users = new Map();
    this.stories = new Map();
    this.tradingCards = new Map();
    this.userCards = new Map();
    this.userCurrentId = 1;
    this.storyCurrentId = 1;
    this.cardCurrentId = 1;
    this.userCardCurrentId = 1;
    
    // Initialize with some featured stories
    const featuredStories: InsertStory[] = [
      {
        title: "The Guardian's Wings",
        content: "A heartwarming tale about a child who discovers their Guardian Angel is always watching over them, especially during challenging times...",
        childName: "Sample",
        favoriteAngel: "guardian",
        favoritePrayer: "guardian",
        storyTheme: "guardian",
        messageValue: "courage",
        suggestedMusic: ["Angelic Lullaby", "Guardian's Watch"]
      },
      {
        title: "The Miracle at Fatima",
        content: "A child-friendly retelling of Our Lady's appearance to the three shepherd children in Fatima, and the important message she shared...",
        childName: "Sample",
        favoriteAngel: "mary",
        favoritePrayer: "hail-mary",
        storyTheme: "mary",
        messageValue: "prayer",
        suggestedMusic: ["Mary's Hymn", "Peaceful Prayer"]
      },
      {
        title: "Little Therese's Flowers",
        content: "The beautiful story of St. Thérèse of Lisieux and her 'Little Way' of spreading God's love through simple, everyday kindnesses...",
        childName: "Sample",
        favoriteAngel: "therese",
        favoritePrayer: "our-father",
        storyTheme: "saints",
        messageValue: "kindness",
        suggestedMusic: ["Saint's Melody", "Peaceful Prayer"]
      }
    ];
    
    featuredStories.forEach(story => {
      this.createStory({
        ...story,
        content: this.expandContent(story.content)
      });
    });
    
    // Initialize some trading cards
    this.seedTradingCards();
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = this.storyCurrentId++;
    
    // Handle null values properly for type safety
    const story: Story = { 
      id,
      title: insertStory.title,
      content: insertStory.content,
      childName: insertStory.childName,
      storyTheme: insertStory.storyTheme,
      favoriteAngel: insertStory.favoriteAngel || null,
      favoritePrayer: insertStory.favoritePrayer || null,
      messageValue: insertStory.messageValue || null,
      suggestedMusic: insertStory.suggestedMusic ? [...insertStory.suggestedMusic] : null,
      createdAt: new Date().toISOString()
    };
    
    this.stories.set(id, story);
    return story;
  }
  
  async getStoryById(id: number): Promise<Story | undefined> {
    return this.stories.get(id);
  }
  
  async getAllStories(): Promise<Story[]> {
    return Array.from(this.stories.values());
  }
  
  async getFeaturedStories(limit: number = 3): Promise<Story[]> {
    return Array.from(this.stories.values())
      .slice(0, limit);
  }
  
  // Trading Card methods
  async createTradingCard(insertCard: InsertTradingCard): Promise<TradingCard> {
    const id = this.cardCurrentId++;
    
    // Handle null values properly for type safety
    const card: TradingCard = {
      id,
      name: insertCard.name,
      title: insertCard.title,
      description: insertCard.description,
      imageUrl: insertCard.imageUrl,
      rarity: insertCard.rarity,
      cardType: insertCard.cardType,
      achievements: insertCard.achievements ? [...insertCard.achievements] : null,
      pointValue: insertCard.pointValue,
      themeAssociation: insertCard.themeAssociation,
      createdAt: new Date().toISOString()
    };
    
    this.tradingCards.set(id, card);
    return card;
  }
  
  async getTradingCardById(id: number): Promise<TradingCard | undefined> {
    return this.tradingCards.get(id);
  }
  
  async getAllTradingCards(): Promise<TradingCard[]> {
    return Array.from(this.tradingCards.values());
  }
  
  async getTradingCardsByTheme(theme: string): Promise<TradingCard[]> {
    return Array.from(this.tradingCards.values())
      .filter(card => card.themeAssociation === theme);
  }
  
  async getRandomTradingCards(count: number, themeFilter?: string): Promise<TradingCard[]> {
    let cards = Array.from(this.tradingCards.values());
    
    // Apply theme filter if provided
    if (themeFilter) {
      cards = cards.filter(card => card.themeAssociation === themeFilter);
    }
    
    // Shuffle the cards
    const shuffled = [...cards].sort(() => 0.5 - Math.random());
    
    // Return the requested number of cards (or all if count > available)
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }
  
  // User Card Collection methods
  async addCardToUserCollection(insertUserCard: InsertUserCard): Promise<UserCard> {
    const id = this.userCardCurrentId++;
    
    // Handle null values properly for type safety
    const userCard: UserCard = {
      id,
      userId: insertUserCard.userId,
      cardId: insertUserCard.cardId,
      fromStoryId: insertUserCard.fromStoryId || null,
      acquiredAt: new Date().toISOString()
    };
    
    this.userCards.set(id, userCard);
    return userCard;
  }
  
  async getUserCardCollection(userId: number): Promise<TradingCard[]> {
    // Get all the user's card entries
    const userCardEntries = Array.from(this.userCards.values())
      .filter(userCard => userCard.userId === userId);
    
    // Get the actual card data for each card ID
    const cardPromises = userCardEntries.map(async userCard => {
      return this.getTradingCardById(userCard.cardId);
    });
    
    // Wait for all card data and filter out any undefined values (just in case)
    const cards = (await Promise.all(cardPromises)).filter(
      (card): card is TradingCard => card !== undefined
    );
    
    return cards;
  }
  
  async getUserCardById(userId: number, cardId: number): Promise<UserCard | undefined> {
    return Array.from(this.userCards.values())
      .find(userCard => userCard.userId === userId && userCard.cardId === cardId);
  }
  
  // Helper to expand sample content to meet 1000+ word requirement
  private expandContent(shortContent: string): string {
    // This function expands sample content to 1000+ words for sample stories
    const paragraphs = [
      "In the gentle glow of twilight, as stars began to pepper the night sky, the heavens seemed to open up with divine whispers. It was on such a night that our story unfolds, bridging the gap between the earthly and the divine, between simple faith and miraculous wonders.",
      
      "There is something truly magical about the way children perceive the world around them. Their hearts, pure and unburdened by doubt, can see the hand of God in the simplest of things - a butterfly's wings, a rainbow after the rain, or the comforting presence they feel in the darkness of night.",
      
      "The Catholic tradition teaches us that we are never alone, that guardian angels watch over us, guiding our steps and protecting us from harm. These celestial companions, appointed by God Himself, stay with us throughout our journey on earth, invisible to the eye but present to the faithful heart.",
      
      "Holy Scripture reminds us in Psalm 91:11, 'For he will command his angels concerning you to guard you in all your ways.' This promise of divine protection brings comfort to many, especially the young who find solace in knowing they have a heavenly friend always by their side.",
      
      "The saints, those holy men and women who have gone before us, leaving behind examples of extraordinary faith and virtue, continue to inspire us. Their stories remind us that sanctity is possible for everyone, regardless of age or circumstance.",
      
      "In moments of quiet prayer, when the world grows still and our hearts open to the divine, we can sometimes feel the gentle touch of grace. It's in these sacred moments that heaven and earth seem to meet, and we are reminded of the great love God has for each of His children.",
      
      "Marian apparitions throughout history have brought messages of hope, conversion, and peace. From Guadalupe to Lourdes, from Fatima to Knock, the Blessed Mother has appeared to remind us of her Son's love and to call us to prayer and repentance.",
      
      "The rosary, a beautiful devotion centered on the life of Christ as seen through Mary's eyes, has been called a weapon against evil and a path to peace. Each bead is a step closer to understanding the great mysteries of our faith.",
      
      "Angels have been God's messengers throughout biblical history, bringing tidings of great joy and sometimes warnings of impending judgment. The Archangel Gabriel announced to Mary that she would bear the Savior. The Archangel Michael continues to defend us against the powers of darkness.",
      
      "The Communion of Saints teaches us that death does not separate believers from one another. We remain connected in a mystical body, with those in heaven interceding for those still on their earthly pilgrimage.",
      
      "Catholic tradition is rich with symbols and sacramentals that help make the invisible realities of faith tangible - holy water that reminds us of our baptism, candles that represent Christ as the Light of the World, and crucifixes that help us contemplate the great sacrifice of love.",
      
      "The Eucharist, which Catholics believe to be the true Body and Blood of Christ, is the center of Catholic life and worship. In this 'source and summit' of the faith, Christ makes Himself truly present to nourish and strengthen His people.",
      
      "Prayer is the lifeline of faith, the breath of the soul seeking communion with its Creator. Whether in the formal words of traditional prayers or in the spontaneous outpourings of the heart, every sincere prayer reaches the ears of God.",
      
      "The lives of the saints teach us that holiness takes many forms. Some saints were scholars, others simple people with little education. Some lived in monasteries, others in the hustle and bustle of family life. But all shared a deep love for God and neighbor.",
      
      "The Holy Family of Jesus, Mary, and Joseph provides a model for all families. In their home at Nazareth, they lived ordinary lives with extraordinary love, showing us the sanctity possible in daily life.",
      
      "Throughout Church history, children have played important roles in God's plan. The shepherd children of Fatima received messages from Our Lady that would impact the entire world. St. Bernadette was only fourteen when the Blessed Mother appeared to her at Lourdes.",
      
      "The Holy Spirit, often depicted as a dove, brings gifts to strengthen believers: wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord. These gifts help us live as faithful disciples of Christ.",
      
      "In the silence of the heart, God speaks. This truth, recognized by mystics throughout the ages, reminds us of the importance of creating spaces of silence and solitude in our busy lives, where we can listen to the still, small voice of God.",
      
      "The cross, once an instrument of torture and death, has become for Christians the ultimate symbol of love and salvation. It reminds us that suffering, united with Christ's, can be redemptive and transformative.",
      
      "Angels are described in Scripture as beings of light and power. While popular culture often depicts them as gentle creatures with harps and flowing robes, the biblical accounts often begin with the reassurance, 'Fear not,' suggesting their appearance was awe-inspiring.",
      
      "The Catholic imagination sees the world as sacramental - where ordinary things can reveal extraordinary realities, where bread and wine become Christ's Body and Blood, where water cleanses not just the body but the soul.",
      
      "In the rhythm of the liturgical year, Catholics relive the great mysteries of faith - Advent's expectant waiting, Christmas joy, Lenten penance, Easter triumph, and the long season of Ordinary Time where we grow in discipleship day by day.",
      
      "Miracles, those extraordinary events that defy natural explanation, continue to occur in our world, reminding us that God's power is not limited by natural laws. From Eucharistic miracles to unexplained healings, these signs strengthen faith and give hope."
    ];
    
    // Shuffle paragraphs for variety
    const shuffled = [...paragraphs].sort(() => 0.5 - Math.random());
    
    // Return original content plus enough paragraphs to reach 1000+ words
    return shortContent + "\n\n" + shuffled.join("\n\n");
  }
  
  // Helper to seed initial trading cards
  private seedTradingCards() {
    // Guardian Angel theme cards
    this.createTradingCard({
      name: "Guardian Angel",
      title: "Heavenly Protector",
      description: "Your personal guardian, assigned by God to watch over you always.",
      imageUrl: "/cards/guardian-angel.svg",
      rarity: "common",
      cardType: "angel",
      achievements: [
        "Watches over children day and night",
        "Brings prayers to heaven",
        "Protects from spiritual and physical harm"
      ],
      pointValue: 5,
      themeAssociation: "guardian"
    });
    
    this.createTradingCard({
      name: "Archangel Michael",
      title: "Prince of the Heavenly Host",
      description: "The mighty leader of God's angels who defeated Lucifer in battle.",
      imageUrl: "/cards/michael.svg",
      rarity: "rare",
      cardType: "angel",
      achievements: [
        "Chief of all angels",
        "Defender against evil",
        "Protector of God's people"
      ],
      pointValue: 15,
      themeAssociation: "guardian"
    });
    
    // Marian theme cards
    this.createTradingCard({
      name: "Our Lady of Fatima",
      title: "The Miracle Worker",
      description: "Mary's appearance to three shepherd children in Portugal with messages of prayer and peace.",
      imageUrl: "/cards/fatima.svg",
      rarity: "epic",
      cardType: "saint",
      achievements: [
        "Performed the Miracle of the Sun",
        "Entrusted the Three Secrets",
        "Requested daily Rosary prayers"
      ],
      pointValue: 20,
      themeAssociation: "mary"
    });
    
    this.createTradingCard({
      name: "Our Lady of Lourdes",
      title: "The Healing Spring",
      description: "Mary's appearance to St. Bernadette that led to miraculous healings.",
      imageUrl: "/cards/lourdes.svg",
      rarity: "rare",
      cardType: "saint",
      achievements: [
        "Revealed healing spring water",
        "Declared \"I am the Immaculate Conception\"",
        "Site of countless miraculous healings"
      ],
      pointValue: 15,
      themeAssociation: "mary"
    });
    
    // Bible theme cards
    this.createTradingCard({
      name: "Noah",
      title: "The Ark Builder",
      description: "The faithful man who built an ark to save creation from the flood.",
      imageUrl: "/cards/noah.svg",
      rarity: "rare",
      cardType: "bible_hero",
      achievements: [
        "Built the massive ark",
        "Saved all animal species",
        "Received the rainbow covenant"
      ],
      pointValue: 15,
      themeAssociation: "bible"
    });
    
    this.createTradingCard({
      name: "David",
      title: "Giant Slayer",
      description: "The young shepherd who defeated Goliath and became Israel's greatest king.",
      imageUrl: "/cards/david.svg",
      rarity: "epic",
      cardType: "bible_hero",
      achievements: [
        "Defeated Goliath with a sling",
        "Composed the Psalms",
        "Became King of Israel"
      ],
      pointValue: 20,
      themeAssociation: "bible"
    });
    
    // Saints theme cards
    this.createTradingCard({
      name: "St. Francis of Assisi",
      title: "Friend of Animals",
      description: "The humble saint who loved all of God's creatures and lived in poverty.",
      imageUrl: "/cards/francis.svg",
      rarity: "rare",
      cardType: "saint",
      achievements: [
        "Preached to the birds",
        "Received the stigmata",
        "Founded the Franciscan Order"
      ],
      pointValue: 15,
      themeAssociation: "saints"
    });
    
    this.createTradingCard({
      name: "St. Thérèse of Lisieux",
      title: "The Little Flower",
      description: "The young Carmelite nun who found holiness in small acts of love.",
      imageUrl: "/cards/therese.svg",
      rarity: "common",
      cardType: "saint",
      achievements: [
        "Developed \"The Little Way\"",
        "Promised to send roses from heaven",
        "Doctor of the Church"
      ],
      pointValue: 10,
      themeAssociation: "saints"
    });
    
    // Legendary cards (all themes)
    this.createTradingCard({
      name: "Jesus Christ",
      title: "Son of God",
      description: "The Savior of the world who died and rose again to save humanity.",
      imageUrl: "/cards/jesus.svg",
      rarity: "legendary",
      cardType: "bible_hero",
      achievements: [
        "Performed countless miracles",
        "Died and rose from the dead",
        "Established the Church"
      ],
      pointValue: 50,
      themeAssociation: "bible"
    });
  }
}

// Import the DatabaseStorage implementation
import { DatabaseStorage } from "./database-storage-fixed";

// Create an instance of DatabaseStorage
export const storage = new DatabaseStorage();
