import { eq, and, desc } from "drizzle-orm";
import { db } from "./db";
import { 
  users, stories, tradingCards, userCards,
  type User, type InsertUser, 
  type Story, type InsertStory,
  type TradingCard, type InsertTradingCard,
  type UserCard, type InsertUserCard
} from "@shared/schema";
import { IStorage } from "./storage";

export class DatabaseStorage implements IStorage {
  
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Story methods
  async createStory(insertStory: InsertStory): Promise<Story> {
    try {
      // Use direct SQL for PostgreSQL compatibility
      const favoriteAngel = insertStory.favoriteAngel ? `'${insertStory.favoriteAngel.replace(/'/g, "''")}'` : 'NULL';
      const favoritePrayer = insertStory.favoritePrayer ? `'${insertStory.favoritePrayer.replace(/'/g, "''")}'` : 'NULL';
      const messageValue = insertStory.messageValue ? `'${insertStory.messageValue.replace(/'/g, "''")}'` : 'NULL';
      
      // Set music to NULL since array handling is complex
      const suggestedMusic = 'NULL';
      
      const query = `
        INSERT INTO stories (
          title, content, child_name, story_theme, favorite_angel,
          favorite_prayer, message_value, suggested_music, created_at
        ) 
        VALUES (
          '${insertStory.title.replace(/'/g, "''")}',
          '${insertStory.content.replace(/'/g, "''")}',
          '${insertStory.childName.replace(/'/g, "''")}',
          '${insertStory.storyTheme.replace(/'/g, "''")}',
          ${favoriteAngel},
          ${favoritePrayer},
          ${messageValue},
          ${suggestedMusic},
          '${new Date().toISOString().replace(/'/g, "''")}'
        )
        RETURNING *
      `;
      
      const result = await db.execute(query);
      return result.rows[0];
    } catch (error) {
      console.error("Error in createStory:", error);
      throw error;
    }
  }

  async getStoryById(id: number): Promise<Story | undefined> {
    const [story] = await db
      .select()
      .from(stories)
      .where(eq(stories.id, id));
    return story || undefined;
  }

  async getAllStories(): Promise<Story[]> {
    return await db
      .select()
      .from(stories)
      .orderBy(desc(stories.createdAt));
  }

  async getFeaturedStories(limit: number = 3): Promise<Story[]> {
    return await db
      .select()
      .from(stories)
      .orderBy(desc(stories.createdAt))
      .limit(limit);
  }
  
  // Trading Card methods
  async createTradingCard(insertCard: InsertTradingCard): Promise<TradingCard> {
    try {
      // A simpler approach without parameterized queries for the array
      const query = `
        INSERT INTO trading_cards 
          (name, title, description, image_url, rarity, card_type, 
           achievements, point_value, theme_association, created_at)
        VALUES 
          ('${insertCard.name.replace(/'/g, "''")}', 
           '${insertCard.title.replace(/'/g, "''")}', 
           '${insertCard.description.replace(/'/g, "''")}', 
           '${insertCard.imageUrl.replace(/'/g, "''")}', 
           '${insertCard.rarity.replace(/'/g, "''")}', 
           '${insertCard.cardType.replace(/'/g, "''")}', 
           NULL, 
           ${insertCard.pointValue}, 
           '${insertCard.themeAssociation.replace(/'/g, "''")}', 
           '${new Date().toISOString().replace(/'/g, "''")}')
        RETURNING *;
      `;
      
      const result = await db.execute(query);
      
      // Return the newly created card
      return result.rows[0];
    } catch (error) {
      console.error("Error in createTradingCard:", error);
      throw error;
    }
  }

  async getTradingCardById(id: number): Promise<TradingCard | undefined> {
    const [card] = await db
      .select()
      .from(tradingCards)
      .where(eq(tradingCards.id, id));
    return card || undefined;
  }

  async getAllTradingCards(): Promise<TradingCard[]> {
    return await db
      .select()
      .from(tradingCards);
  }

  async getTradingCardsByTheme(theme: string): Promise<TradingCard[]> {
    return await db
      .select()
      .from(tradingCards)
      .where(eq(tradingCards.themeAssociation, theme));
  }

  async getRandomTradingCards(count: number, themeFilter?: string): Promise<TradingCard[]> {
    let query = db.select().from(tradingCards);
    
    if (themeFilter) {
      query = query.where(eq(tradingCards.themeAssociation, themeFilter));
    }
    
    // Note: This is a simplified way to get random records
    // A more sophisticated approach would be to use SQL's RANDOM() function
    // but we're keeping it simple for this implementation
    const allCards = await query;
    const shuffled = [...allCards].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }
  
  // User Card Collection methods
  async addCardToUserCollection(insertUserCard: InsertUserCard): Promise<UserCard> {
    try {
      const fromStoryId = insertUserCard.fromStoryId ? insertUserCard.fromStoryId : 'NULL';
      
      // Use direct SQL to insert data
      const query = `
        INSERT INTO user_cards (
          user_id, card_id, from_story_id, acquired_at
        ) 
        VALUES (
          ${insertUserCard.userId}, 
          ${insertUserCard.cardId}, 
          ${fromStoryId}, 
          '${new Date().toISOString().replace(/'/g, "''")}'
        )
        RETURNING *;
      `;
      
      const result = await db.execute(query);
      return result.rows[0];
    } catch (error) {
      console.error("Error in addCardToUserCollection:", error);
      throw error;
    }
  }

  async getUserCardCollection(userId: number): Promise<TradingCard[]> {
    // Join userCards and tradingCards to get the full card details
    const userCardCollection = await db
      .select({
        card: tradingCards
      })
      .from(userCards)
      .innerJoin(tradingCards, eq(userCards.cardId, tradingCards.id))
      .where(eq(userCards.userId, userId));
    
    // Extract just the card data from the results
    return userCardCollection.map(item => item.card);
  }

  async getUserCardById(userId: number, cardId: number): Promise<UserCard | undefined> {
    const [userCard] = await db
      .select()
      .from(userCards)
      .where(
        and(
          eq(userCards.userId, userId),
          eq(userCards.cardId, cardId)
        )
      );
    return userCard || undefined;
  }

  // Seed method to initialize trading cards if needed
  async seedTradingCards(): Promise<void> {
    // Check if cards already exist
    const existingCards = await db.select().from(tradingCards).limit(1);
    if (existingCards.length > 0) {
      return; // Cards already exist, don't seed
    }

    // Guardian Angel theme cards
    await this.createTradingCard({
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
    
    await this.createTradingCard({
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
    await this.createTradingCard({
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
    
    await this.createTradingCard({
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
    await this.createTradingCard({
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
    
    await this.createTradingCard({
      name: "David",
      title: "Giant Slayer",
      description: "The young shepherd who defeated Goliath and became Israel's greatest king.",
      imageUrl: "/cards/david.svg",
      rarity: "epic",
      cardType: "bible_hero",
      achievements: [
        "Defeated Goliath",
        "Composed many Psalms",
        "United the kingdom of Israel"
      ],
      pointValue: 20,
      themeAssociation: "bible"
    });
    
    // Saints cards
    await this.createTradingCard({
      name: "St. Francis of Assisi",
      title: "Friend of Animals",
      description: "The joyful saint who loved all of God's creatures and lived in holy poverty.",
      imageUrl: "/cards/francis.svg",
      rarity: "rare",
      cardType: "saint",
      achievements: [
        "Preached to birds and animals",
        "Received the stigmata",
        "Founded the Franciscan Order"
      ],
      pointValue: 15,
      themeAssociation: "saints"
    });
    
    await this.createTradingCard({
      name: "St. Thérèse of Lisieux",
      title: "The Little Flower",
      description: "The young Carmelite nun who found holiness in small acts of love.",
      imageUrl: "/cards/therese.svg",
      rarity: "epic",
      cardType: "saint",
      achievements: [
        "Developed 'The Little Way'",
        "Promised to send a shower of roses",
        "Became a Doctor of the Church"
      ],
      pointValue: 20,
      themeAssociation: "saints"
    });
    
    // Legendary cards
    await this.createTradingCard({
      name: "Jesus Christ",
      title: "The Savior",
      description: "The Son of God who came to earth to save humanity through his life, death, and resurrection.",
      imageUrl: "/cards/jesus.svg",
      rarity: "legendary",
      cardType: "divine",
      achievements: [
        "Performed countless miracles",
        "Died and rose from the dead",
        "Opened the gates of heaven"
      ],
      pointValue: 50,
      themeAssociation: "divine"
    });
    
    await this.createTradingCard({
      name: "Mary",
      title: "Mother of God",
      description: "The Blessed Virgin who said yes to God and became the mother of Jesus.",
      imageUrl: "/cards/mary.svg",
      rarity: "legendary",
      cardType: "divine",
      achievements: [
        "Queen of Heaven and Earth",
        "Mother of the Church",
        "Assumed into Heaven body and soul"
      ],
      pointValue: 40,
      themeAssociation: "mary"
    });
  }
}