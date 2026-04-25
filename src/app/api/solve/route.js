import { NextResponse } from 'next/server';

// ============================================
// MULTIPLE API KEYS CONFIGURATION
// ============================================

// All your API keys from .env.local
const API_KEYS = [
  process.env.GEMINI_API_KEY_1,
  process.env.GEMINI_API_KEY_2,
  process.env.GEMINI_API_KEY_3,
  process.env.GEMINI_API_KEY_4,
  process.env.GEMINI_API_KEY_5
].filter(key => key && key.trim() !== ''); // Remove empty ones

// Models in priority order (least busy first)
const MODELS = [
  'gemini-2.0-flash-lite',  // Highest quota, least busy
  'gemini-2.0-flash',        // Stable and fast
  'gemini-2.5-flash-lite',   // Newer fallback
  'gemini-2.5-flash'         // Latest but often busy
];

// Round-robin counter for API keys
let currentKeyIndex = 0;
let requestCount = 0;

// ============================================
// HELPER FUNCTIONS
// ============================================

// Get next API key in round-robin fashion
function getNextApiKey() {
  if (API_KEYS.length === 0) return null;
  const key = API_KEYS[currentKeyIndex % API_KEYS.length];
  currentKeyIndex++;
  requestCount++;
  return key;
}

// Reset key index periodically (avoid overflow)
function resetKeyIndex() {
  if (requestCount > 1000) {
    currentKeyIndex = 0;
    requestCount = 0;
  }
}

// Delay function for retries
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Ultimate fallback - mock response (ALWAYS works)
function getMockResponse(question) {
  return `✨ **"${question}"** — Bilkul simple concept hai bhai!

**📚 Concept:**
${question} programming mein ek basic building block hai. Jaise tu roz subah uthke kaam karta hai, waise hi computer mein yeh baar-baar hota hai.

**💻 Code Example:**
\`\`\`javascript
// Example for ${question}
let example = "Hello World";
console.log(example);

// Try this yourself!
for(let i = 0; i < 5; i++) {
    console.log("Step: " + i);
}
\`\`\`

**⚠️ Common Mistake:**
Syntax aur spelling check karna. Variable names same rakhna.

**🤔 Samajh aaya? Agar nahi toh dubara pucho!**`;
}

// ============================================
// MAIN API HANDLER
// ============================================

export async function POST(request) {
  try {
    const { question } = await request.json();

    if (!question) {
      return NextResponse.json(
        { error: 'Question bhejna padega bhai' },
        { status: 400 }
      );
    }

    // Check if we have any API keys
    if (API_KEYS.length === 0) {
      console.log('⚠️ No API keys found, using mock response');
      return NextResponse.json({ answer: getMockResponse(question) });
    }

    console.log(`🔑 Loaded ${API_KEYS.length} API keys`);
    console.log(`🤖 Available models: ${MODELS.length}`);

    const prompt = `
Tu ek college tutor hai Hinglish mein.
Student ne yeh coding doubt puchha:

"${question}"

Rules follow kar:
1. Pehle 1 line mein problem samjha
2. Concept simple Hinglish mein samjha (Hindi + English mix)
3. Code example de (proper syntax)
4. Ek common mistake bata

Ab tu answer de:
`;

    // Try combinations of API keys and models
    let attempts = 0;
    const maxAttempts = API_KEYS.length * MODELS.length;
    
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const apiKey = getNextApiKey();
      const model = MODELS[attempt % MODELS.length];
      const keyNumber = (attempt % API_KEYS.length) + 1;
      
      try {
        console.log(`🔄 Attempt ${attempt + 1}/${maxAttempts}: Key ${keyNumber}, Model: ${model}`);
        
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            })
          }
        );

        const data = await response.json();
        
        // Success!
        if (response.ok) {
          const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (answer && answer.trim()) {
            console.log(`✅ SUCCESS! Key ${keyNumber}, Model: ${model}`);
            resetKeyIndex();
            return NextResponse.json({ answer });
          }
        }
        
        // Handle different error types
        if (response.status === 429) {
          console.log(`⚠️ Key ${keyNumber} rate limited (429), trying next key...`);
          await delay(1000);
          continue;
        }
        
        if (response.status === 503) {
          console.log(`⚠️ Model ${model} busy (503), trying next...`);
          await delay(500);
          continue;
        }
        
        if (response.status === 404) {
          console.log(`⚠️ Model ${model} not found, trying next model...`);
          continue;
        }
        
        // Other errors - log and continue
        console.log(`⚠️ Key ${keyNumber} failed with status ${response.status}`);
        
      } catch (fetchError) {
        console.log(`❌ Key ${keyNumber} network error: ${fetchError.message}`);
        await delay(500);
        continue;
      }
    }
    
    // All keys and models exhausted - use mock response
    console.log('⚠️ ALL API KEYS EXHAUSTED! Using mock response.');
    return NextResponse.json({ 
      answer: getMockResponse(question),
      _note: 'Using fallback response' 
    });
    
  } catch (error) {
    console.error('❌ Server error:', error);
    // Even on server crash, return mock response
    return NextResponse.json({ 
      answer: getMockResponse('your doubt') 
    });
  }
}