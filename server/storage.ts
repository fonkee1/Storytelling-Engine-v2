import { 
  users, 
  type User, 
  type InsertUser,
  stories,
  type Story,
  type InsertStory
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
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private stories: Map<number, Story>;
  private userCurrentId: number;
  private storyCurrentId: number;

  constructor() {
    this.users = new Map();
    this.stories = new Map();
    this.userCurrentId = 1;
    this.storyCurrentId = 1;
    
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
    const story: Story = { 
      ...insertStory, 
      id,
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
}

export const storage = new MemStorage();
