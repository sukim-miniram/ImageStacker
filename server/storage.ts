import { type User, type InsertUser, type Photo, type InsertPhoto } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllPhotos(): Promise<Photo[]>;
  getPhotosByCategory(category: string): Promise<Photo[]>;
  createPhoto(photo: InsertPhoto): Promise<Photo>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private photos: Map<string, Photo>;

  constructor() {
    this.users = new Map();
    this.photos = new Map();
    this.initializePhotos();
  }

  private initializePhotos() {
    const photoData: Omit<Photo, 'id'>[] = [
      // Landscape Photography (8)
      { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Mountain peaks at sunrise", description: "Dramatic landscape of mountain peaks at sunrise with golden hour lighting", category: "landscape", order: 1 },
      { url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Lake reflection with misty mountains", description: "Serene lake reflection with misty mountains in the background", category: "landscape", order: 2 },
      { url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "San Francisco skyline", description: "Panoramic view of San Francisco skyline with the Golden Gate Bridge", category: "landscape", order: 3 },
      { url: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Desert landscape with cacti", description: "Vast desert landscape with towering saguaro cacti at sunset", category: "landscape", order: 4 },
      { url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Coastal cliffs and ocean", description: "Dramatic coastal cliffs overlooking turquoise ocean waters", category: "landscape", order: 5 },
      { url: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Rolling hills landscape", description: "Rolling green hills with scattered oak trees in golden light", category: "landscape", order: 6 },
      { url: "https://images.unsplash.com/photo-1464822759844-d150baef493e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Snow-capped mountain range", description: "Majestic snow-capped mountain range under dramatic cloudy sky", category: "landscape", order: 7 },
      { url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Autumn forest landscape", description: "Colorful autumn forest with vibrant red and orange foliage", category: "landscape", order: 8 },
      
      // Portrait Photography (6)
      { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of young man", description: "Professional portrait of confident young man with natural lighting", category: "portrait", order: 9 },
      { url: "https://images.unsplash.com/photo-1494790108755-2616c4e5f8f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of woman with curly hair", description: "Beautiful portrait of woman with curly hair and warm smile", category: "portrait", order: 10 },
      { url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of bearded man", description: "Artistic portrait of bearded man with contemplative expression", category: "portrait", order: 11 },
      { url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of young woman", description: "Elegant portrait of young woman with professional lighting", category: "portrait", order: 12 },
      { url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of man in suit", description: "Professional headshot of businessman in formal attire", category: "portrait", order: 13 },
      { url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Portrait of woman with glasses", description: "Creative portrait of woman with stylish glasses and artistic lighting", category: "portrait", order: 14 },
      
      // Nature Scenes (6)
      { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Dense forest with sunbeams", description: "Dense forest with magical sunbeams filtering through tall trees", category: "nature", order: 15 },
      { url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Waterfall in tropical forest", description: "Stunning waterfall cascading through lush tropical forest", category: "nature", order: 16 },
      { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Starry night sky", description: "Breathtaking starry night sky with Milky Way over silhouetted trees", category: "nature", order: 17 },
      { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Alpine meadow with wildflowers", description: "Colorful alpine meadow filled with wildflowers and mountain backdrop", category: "nature", order: 18 },
      { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Ocean waves at sunset", description: "Powerful ocean waves crashing during golden sunset hour", category: "nature", order: 19 },
      { url: "https://images.unsplash.com/photo-1501436513145-30f24e19fcc4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80", alt: "Misty forest path", description: "Mysterious forest path winding through misty woodland", category: "nature", order: 20 }
    ];

    photoData.forEach(photo => {
      const id = randomUUID();
      this.photos.set(id, { ...photo, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllPhotos(): Promise<Photo[]> {
    return Array.from(this.photos.values()).sort((a, b) => a.order - b.order);
  }

  async getPhotosByCategory(category: string): Promise<Photo[]> {
    return Array.from(this.photos.values())
      .filter(photo => photo.category === category)
      .sort((a, b) => a.order - b.order);
  }

  async createPhoto(insertPhoto: InsertPhoto): Promise<Photo> {
    const id = randomUUID();
    const photo: Photo = { ...insertPhoto, id };
    this.photos.set(id, photo);
    return photo;
  }
}

export const storage = new MemStorage();
