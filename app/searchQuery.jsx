// // ============================================
// // FILE 1: lib/claude.ts (Claude AI Integration)
// // ============================================

// import Anthropic from '@anthropic-ai/sdk';

// const anthropic = new Anthropic({
//   apiKey: process.env.ANTHROPIC_API_KEY,
// });

// export interface SearchIntent {
//   category: string;
//   budget: {
//     min: number;
//     max: number;
//   };
//   features: string[];
//   brands?: string[];
//   keywords: string[];
// }

// export async function analyzeSearchQuery(query: string): Promise<SearchIntent> {
//   try {
//     const message = await anthropic.messages.create({
//       model: "claude-sonnet-4-20250514",
//       max_tokens: 1024,
//       messages: [{
//         role: "user",
//         content: `Analyze this product search query in Urdu/English: "${query}"

// Extract and return ONLY a JSON object with:
// {
//   "category": "product category (laptop, phone, headphones, etc.)",
//   "budget": {
//     "min": minimum price in rupees (number),
//     "max": maximum price in rupees (number)
//   },
//   "features": ["array of key features mentioned"],
//   "brands": ["preferred brands if mentioned"],
//   "keywords": ["search keywords for APIs"]
// }

// If budget not mentioned, estimate based on category.
// If features not clear, suggest common ones for that category.

// Example Query: "Rs 30000 mein gaming laptop"
// Response: {"category":"laptop","budget":{"min":25000,"max":35000},"features":["gaming","dedicated GPU"],"brands":[],"keywords":["gaming laptop","RTX","GTX"]}`
//       }]
//     });

//     const content = message.content[0];
//     if (content.type === 'text') {
//       // Remove markdown code blocks if present
//       let jsonText = content.text.trim();
//       jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      
//       const intent = JSON.parse(jsonText);
//       return intent;
//     }

//     throw new Error('Invalid response from Claude');
//   } catch (error) {
//     console.error('Claude AI Error:', error);
//     // Fallback: basic parsing
//     return {
//       category: 'electronics',
//       budget: { min: 0, max: 100000 },
//       features: [],
//       keywords: [query]
//     };
//   }
// }

// export async function generateProductRecommendation(
//   query: string,
//   products: any[]
// ): Promise<string> {
//   try {
//     const message = await anthropic.messages.create({
//       model: "claude-sonnet-4-20250514",
//       max_tokens: 512,
//       messages: [{
//         role: "user",
//         content: `User searched: "${query}"

// Found products: ${JSON.stringify(products.slice(0, 5))}

// Write a brief, helpful recommendation in Urdu/English mix (2-3 sentences) explaining which products are best and why. Be conversational and friendly.`
//       }]
//     });

//     const content = message.content[0];
//     return content.type === 'text' ? content.text : '';
//   } catch (error) {
//     console.error('Recommendation Error:', error);
//     return 'Yeh products aapke search ke mutabiq hain. Prices aur reviews check karein!';
//   }
// }


// // ============================================
// // FILE 2: lib/amazon.ts (Amazon API Integration)
// // ============================================

// import crypto from 'crypto';

// interface AmazonProduct {
//   id: string;
//   name: string;
//   price: string;
//   originalPrice?: string;
//   rating: number;
//   reviews: number;
//   image: string;
//   affiliateLink: string;
//   features: string[];
// }

// // Amazon Product Advertising API v5 Helper
// class AmazonAPI {
//   private accessKey: string;
//   private secretKey: string;
//   private partnerTag: string;
//   private region: string = 'us-east-1';
//   private host: string = 'webservices.amazon.in'; // India
  
//   constructor() {
//     this.accessKey = process.env.AMAZON_ACCESS_KEY || '';
//     this.secretKey = process.env.AMAZON_SECRET_KEY || '';
//     this.partnerTag = process.env.AMAZON_PARTNER_TAG || '';
//   }

//   private sign(stringToSign: string): string {
//     return crypto
//       .createHmac('sha256', this.secretKey)
//       .update(stringToSign)
//       .digest('base64');
//   }

//   async searchProducts(
//     keywords: string,
//     minPrice?: number,
//     maxPrice?: number
//   ): Promise<AmazonProduct[]> {
//     try {
//       // NOTE: Real Amazon API requires complex signing
//       // This is a simplified structure. Use official SDK: paapi5-nodejs-sdk
      
//       const params = {
//         Keywords: keywords,
//         SearchIndex: 'All',
//         ItemCount: 10,
//         PartnerTag: this.partnerTag,
//         PartnerType: 'Associates',
//         Resources: [
//           'Images.Primary.Large',
//           'ItemInfo.Title',
//           'ItemInfo.Features',
//           'Offers.Listings.Price'
//         ]
//       };

//       if (minPrice) params['MinPrice'] = minPrice * 100; // Paise mein
//       if (maxPrice) params['MaxPrice'] = maxPrice * 100;

//       // Real API call would go here
//       // const response = await fetch(`https://${this.host}/paapi5/searchitems`, {...});
      
//       // For now, return mock data structure
//       return this.getMockProducts(keywords);
      
//     } catch (error) {
//       console.error('Amazon API Error:', error);
//       throw error;
//     }
//   }

//   // Mock data for development (replace with real API)
//   private getMockProducts(keyword: string): AmazonProduct[] {
//     return [
//       {
//         id: 'B09G9FPHY6',
//         name: 'Apple MacBook Air M2 Chip',
//         price: '₹1,14,900',
//         originalPrice: '₹1,19,900',
//         rating: 4.8,
//         reviews: 3421,
//         image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
//         affiliateLink: `https://www.amazon.in/dp/B09G9FPHY6?tag=${this.partnerTag}`,
//         features: ['M2 Chip', '8GB RAM', '256GB SSD', 'Retina Display']
//       },
//       {
//         id: 'B0C7Y3X4K8',
//         name: 'ASUS TUF Gaming F15',
//         price: '₹54,990',
//         originalPrice: '₹74,990',
//         rating: 4.5,
//         reviews: 1247,
//         image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
//         affiliateLink: `https://www.amazon.in/dp/B0C7Y3X4K8?tag=${this.partnerTag}`,
//         features: ['Intel i5 12th Gen', 'RTX 3050', '16GB RAM', '144Hz']
//       }
//     ];
//   }
// }

// export const amazonAPI = new AmazonAPI();


// // ============================================
// // FILE 3: lib/cache.ts (Redis Caching)
// // ============================================

// // Using in-memory cache for simplicity
// // For production, use Redis/Upstash
// class CacheManager {
//   private cache: Map<string, { data: any; timestamp: number }>;
//   private ttl: number = 3600000; // 1 hour in milliseconds

//   constructor() {
//     this.cache = new Map();
//   }

//   async get(key: string): Promise<any | null> {
//     const item = this.cache.get(key);
    
//     if (!item) return null;
    
//     // Check if expired
//     if (Date.now() - item.timestamp > this.ttl) {
//       this.cache.delete(key);
//       return null;
//     }
    
//     return item.data;
//   }

//   async set(key: string, data: any, customTTL?: number): Promise<void> {
//     this.cache.set(key, {
//       data,
//       timestamp: Date.now()
//     });
    
//     // Auto cleanup after TTL
//     setTimeout(() => {
//       this.cache.delete(key);
//     }, customTTL || this.ttl);
//   }

//   async delete(key: string): Promise<void> {
//     this.cache.delete(key);
//   }

//   async clear(): Promise<void> {
//     this.cache.clear();
//   }

//   getStats() {
//     return {
//       size: this.cache.size,
//       keys: Array.from(this.cache.keys())
//     };
//   }
// }

// export const cache = new CacheManager();

// // For production with Redis:
// /*
// import { Redis } from '@upstash/redis';

// export const redis = new Redis({
//   url: process.env.UPSTASH_REDIS_URL!,
//   token: process.env.UPSTASH_REDIS_TOKEN!,
// });

// export const cache = {
//   get: async (key: string) => await redis.get(key),
//   set: async (key: string, value: any, ttl = 3600) => 
//     await redis.set(key, value, { ex: ttl }),
//   delete: async (key: string) => await redis.del(key)
// };
// */


// // ============================================
// // FILE 4: lib/error-handler.ts (Error Handling)
// // ============================================

// export class APIError extends Error {
//   constructor(
//     public statusCode: number,
//     message: string,
//     public code?: string
//   ) {
//     super(message);
//     this.name = 'APIError';
//   }
// }

// export function handleAPIError(error: unknown) {
//   console.error('API Error:', error);

//   if (error instanceof APIError) {
//     return Response.json(
//       { 
//         error: error.message, 
//         code: error.code 
//       },
//       { status: error.statusCode }
//     );
//   }

//   if (error instanceof Error) {
//     return Response.json(
//       { error: error.message },
//       { status: 500 }
//     );
//   }

//   return Response.json(
//     { error: 'Internal server error' },
//     { status: 500 }
//   );
// }

// export function validateRequest(data: any, requiredFields: string[]) {
//   const missing = requiredFields.filter(field => !data[field]);
  
//   if (missing.length > 0) {
//     throw new APIError(
//       400,
//       `Missing required fields: ${missing.join(', ')}`,
//       'VALIDATION_ERROR'
//     );
//   }
// }


// // ============================================
// // FILE 5: app/api/search/route.ts (Main Search API)
// // ============================================

// import { NextRequest } from 'next/server';
// import { analyzeSearchQuery, generateProductRecommendation } from '@/lib/claude';
// import { amazonAPI } from '@/lib/amazon';
// import { cache } from '@/lib/cache';
// import { handleAPIError, validateRequest, APIError } from '@/lib/error-handler';

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     validateRequest(body, ['query']);

//     const { query } = body;

//     if (query.trim().length < 2) {
//       throw new APIError(400, 'Query too short', 'INVALID_QUERY');
//     }

//     // Check cache first
//     const cacheKey = `search:${query.toLowerCase()}`;
//     const cachedResult = await cache.get(cacheKey);

//     if (cachedResult) {
//       console.log('✅ Cache hit:', cacheKey);
//       return Response.json({
//         ...cachedResult,
//         cached: true
//       });
//     }

//     console.log('🔍 Processing new search:', query);

//     // Step 1: Analyze query with Claude AI
//     const intent = await analyzeSearchQuery(query);
//     console.log('📊 Search intent:', intent);

//     // Step 2: Search products from Amazon
//     const products = await amazonAPI.searchProducts(
//       intent.keywords.join(' '),
//       intent.budget.min,
//       intent.budget.max
//     );

//     // Step 3: Generate AI recommendation
//     const recommendation = await generateProductRecommendation(query, products);

//     const result = {
//       query,
//       intent,
//       products,
//       recommendation,
//       total: products.length
//     };

//     // Cache the result
//     await cache.set(cacheKey, result);

//     return Response.json({
//       ...result,
//       cached: false
//     });

//   } catch (error) {
//     return handleAPIError(error);
//   }
// }

// // GET endpoint for testing
// export async function GET(req: NextRequest) {
//   const searchParams = req.nextUrl.searchParams;
//   const query = searchParams.get('q');

//   if (!query) {
//     return Response.json(
//       { error: 'Query parameter required' },
//       { status: 400 }
//     );
//   }

//   return POST(
//     new NextRequest(req.url, {
//       method: 'POST',
//       body: JSON.stringify({ query })
//     })
//   );
// }


// // ============================================
// // FILE 6: app/api/chat/route.ts (AI Chat Assistant)
// // ============================================

// import { NextRequest } from 'next/server';
// import Anthropic from '@anthropic-ai/sdk';
// import { handleAPIError, validateRequest } from '@/lib/error-handler';

// const anthropic = new Anthropic({
//   apiKey: process.env.ANTHROPIC_API_KEY,
// });

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     validateRequest(body, ['message']);

//     const { message, history = [] } = body;

//     const messages = [
//       ...history,
//       { role: 'user', content: message }
//     ];

//     const response = await anthropic.messages.create({
//       model: "claude-sonnet-4-20250514",
//       max_tokens: 1024,
//       system: `You are a helpful shopping assistant for SmartShop AI, an affiliate e-commerce platform.
      
// Help users find products by:
// - Understanding their needs and budget
// - Asking clarifying questions
// - Suggesting specific products
// - Explaining features and comparisons

// Respond in a friendly Urdu/English mix. Be concise and helpful.`,
//       messages
//     });

//     const content = response.content[0];
//     const reply = content.type === 'text' ? content.text : '';

//     return Response.json({
//       reply,
//       conversationId: response.id
//     });

//   } catch (error) {
//     return handleAPIError(error);
//   }
// }


// // ============================================
// // FILE 7: app/api/products/[id]/route.ts (Single Product)
// // ============================================

// import { NextRequest } from 'next/server';
// import { cache } from '@/lib/cache';
// import { handleAPIError } from '@/lib/error-handler';

// export async function GET(
//   req: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const productId = params.id;

//     // Check cache
//     const cacheKey = `product:${productId}`;
//     const cached = await cache.get(cacheKey);

//     if (cached) {
//       return Response.json({ ...cached, cached: true });
//     }

//     // Fetch from Amazon API (mock for now)
//     const product = {
//       id: productId,
//       name: 'Sample Product',
//       price: '₹9,999',
//       description: 'Product details would come from Amazon API',
//       features: ['Feature 1', 'Feature 2'],
//       images: ['https://via.placeholder.com/500'],
//       affiliateLink: `https://amazon.in/dp/${productId}?tag=YOUR_TAG`
//     };

//     await cache.set(cacheKey, product);

//     return Response.json({ ...product, cached: false });

//   } catch (error) {
//     return handleAPIError(error);
//   }
// }


// // ============================================
// // FILE 8: .env.example (Environment Variables)
// // ============================================

// /*
// # Claude AI
// ANTHROPIC_API_KEY=your_claude_api_key_here

// # Amazon Product Advertising API
// AMAZON_ACCESS_KEY=your_amazon_access_key
// AMAZON_SECRET_KEY=your_amazon_secret_key
// AMAZON_PARTNER_TAG=your_associate_id

// # Redis (Optional - for production)
// UPSTASH_REDIS_URL=your_redis_url
// UPSTASH_REDIS_TOKEN=your_redis_token

// # Next.js
// NEXT_PUBLIC_API_URL=http://localhost:3000
// */


// // ============================================
// // FILE 9: package.json dependencies
// // ============================================

// /*
// {
//   "dependencies": {
//     "@anthropic-ai/sdk": "^0.32.1",
//     "next": "^14.0.0",
//     "react": "^18.2.0",
//     "crypto": "^1.0.1"
//   },
//   "devDependencies": {
//     "@types/node": "^20.0.0",
//     "typescript": "^5.0.0"
//   }
// }
// */