import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client with the environment API key
// standard user agent header is set for telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

export async function POST(req: NextRequest) {
  try {
    const { portfolio, targetLanguage } = await req.json();

    if (!portfolio) {
      return NextResponse.json({ error: "Data portofolio tidak disertakan" }, { status: 400 });
    }

    if (!targetLanguage || !["en", "id", "ja"].includes(targetLanguage)) {
      return NextResponse.json({ error: "Bahasa target tidak valid" }, { status: 400 });
    }

    const languageNames: Record<string, string> = {
      en: "English (Professional résumé and CV style)",
      id: "Indonesian (Formal and professional Indonesian style)",
      ja: "Japanese (Professional Japanese business style - Business Keigo)",
    };

    const targetLangName = languageNames[targetLanguage];

    const model = "gemini-3.5-flash";

    // Extract only translatable text fields to keep the payload tiny, lightning-fast, and extremely stable
    const translatablePayload = {
      title: portfolio.title || "",
      bio: portfolio.bio || "",
      skills: portfolio.skills || [],
      educations: (portfolio.educations || []).map((edu: any) => ({
        institution: edu.institution || "",
        major: edu.major || ""
      })),
      experiences: (portfolio.experiences || []).map((exp: any) => ({
        company: exp.company || "",
        role: exp.role || "",
        description: exp.description || ""
      })),
      projects: (portfolio.projects || []).map((proj: any) => ({
        project_name: proj.project_name || "",
        description: proj.description || ""
      }))
    };

    // System instruction to ensure correct tone & exact JSON format matching
    const systemInstruction = 
      "You are an elite, highly professional multilingual tech recruiter and translator.\n" +
      "Your sole task is to translate the provided technical/professional portfolio data from its original language into " + targetLangName + ".\n" +
      "Guidelines:\n" +
      "- Translate all technical descriptions, job duties, biography summaries, project descriptions, skills (if applicable), and majors professionally.\n" +
      "- Keep personal names, proper nouns (such as 'POLINELA', PT/CV company names unless they have formal translated names), links/URLs, email addresses, phone numbers, and timeline dates (like years/months) unchanged.\n" +
      "- Maintain the exact technical context and professional tone. Avoid robotic translations.\n" +
      "- If the target language is Japanese, use standard elegant business Japanese (Keigo/Polite form as appropriate for a curriculum vitae).\n" +
      "- The output MUST be a valid JSON object matching the EXACT keys and structure of the input 'portfolio' object.";

    const prompt = `Translate this portfolio JSON payload into ${targetLangName}. Keep the exact same JSON keys and structure.\n\nJSON:\n${JSON.stringify(translatablePayload, null, 2)}`;

    // Exponential backoff retry handler for Gemini API calls
    async function generateWithRetry(params: any, maxRetries = 3): Promise<any> {
      let attempt = 0;
      let delay = 1000;
      while (attempt < maxRetries) {
        try {
          return await ai.models.generateContent(params);
        } catch (error: any) {
          attempt++;
          console.warn(`[Translate API] Attempt ${attempt} failed:`, error?.message || error);
          
          const errStr = (error?.message || "").toLowerCase();
          const isRetryable = 
            errStr.includes("503") || 
            errStr.includes("unavailable") || 
            errStr.includes("temporary") ||
            errStr.includes("high demand") || 
            errStr.includes("resource_exhausted") || 
            errStr.includes("429");

          if (!isRetryable || attempt >= maxRetries) {
            throw error;
          }
          
          const jitter = Math.random() * 400;
          await new Promise(resolve => setTimeout(resolve, delay + jitter));
          delay *= 2;
        }
      }
    }

    const response = await generateWithRetry({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const answerText = response.text?.trim();
    if (!answerText) {
      throw new Error("Layanan Gemini mengembalikan respons kosong");
    }

    // Parse back translated portfolio, normalizing potential formatting discrepancies
    function cleanAndParseJSON(text: string): any {
      let cleaned = text.trim();
      
      // 1. Remove markdowns like ```json ... ``` if present
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```(?:json)?\n?/, "");
        cleaned = cleaned.replace(/\s*```$/, "");
        cleaned = cleaned.trim();
      }

      // 2. Extract JSON Block by tracking brace depth
      // This prevents issues if the model appended notes, markdown blocks, or commentary after the final }
      function extractJSONBlock(str: string): string {
        const start = str.indexOf("{");
        if (start === -1) return str;
        
        let depth = 0;
        let inString = false;
        let escape = false;
        
        for (let i = start; i < str.length; i++) {
          const char = str[i];
          
          if (escape) {
            escape = false;
            continue;
          }
          
          if (char === "\\") {
            escape = true;
            continue;
          }
          
          if (char === '"') {
            inString = !inString;
            continue;
          }
          
          if (!inString) {
            if (char === "{") {
              depth++;
            } else if (char === "}") {
              depth--;
              if (depth === 0) {
                return str.substring(start, i + 1);
              }
            }
          }
        }
        return str.substring(start);
      }

      // 3. Escape raw unescaped control characters inside string values
      // (like raw newlines, carriage returns, or tabs) to prevent JSON.parse syntax crashes
      function escapeControlCharacters(str: string): string {
        let result = "";
        let inString = false;
        let escapeState = false;
        
        for (let i = 0; i < str.length; i++) {
          const char = str[i];
          
          if (escapeState) {
            result += char;
            escapeState = false;
            continue;
          }
          
          if (char === "\\") {
            result += char;
            escapeState = true;
            continue;
          }
          
          if (char === '"') {
            inString = !inString;
            result += char;
            continue;
          }
          
          if (inString) {
            if (char === "\n") {
              result += "\\n";
            } else if (char === "\r") {
              result += "\\r";
            } else if (char === "\t") {
              result += "\\t";
            } else if (char.charCodeAt(0) < 32) {
              result += "\\u" + char.charCodeAt(0).toString(16).padStart(4, "0");
            } else {
              result += char;
            }
          } else {
            result += char;
          }
        }
        return result;
      }

      // 4. Strip trailing commas statefully (excluding commas inside strings)
      function stripTrailingCommas(str: string): string {
        let result = "";
        let inString = false;
        let escapeState = false;
        
        for (let i = 0; i < str.length; i++) {
          const char = str[i];
          
          if (escapeState) {
            result += char;
            escapeState = false;
            continue;
          }
          
          if (char === "\\") {
            result += char;
            escapeState = true;
            continue;
          }
          
          if (char === '"') {
            inString = !inString;
            result += char;
            continue;
          }
          
          if (!inString && char === ",") {
            // Check if the next non-whitespace characters are } or ]
            let nextChar = "";
            let j = i + 1;
            while (j < str.length && /\s/.test(str[j])) {
              j++;
            }
            if (j < str.length && (str[j] === "}" || str[j] === "]")) {
              // Ignore this trailing comma, skip to the brace/bracket
              i = j - 1;
              continue;
            }
          }
          
          result += char;
        }
        return result;
      }

      const extracted = extractJSONBlock(cleaned);
      const escaped = escapeControlCharacters(extracted);
      const commasCleaned = stripTrailingCommas(escaped);
      
      try {
        return JSON.parse(commasCleaned);
      } catch (err) {
        console.error("[Translate API] Parsing failed after cleaning. Raw Text:", text, "Cleaned:", commasCleaned);
        throw err;
      }
    }

    const translatedTranslatable = cleanAndParseJSON(answerText);

    // Reconstruct the translated portfolio by merging translated string fields 
    // with the full set of original properties (ID, URLs, tags, period, company, image_url, project_url)
    const mergedPortfolio = {
      ...portfolio,
      title: translatedTranslatable.title ?? portfolio.title,
      bio: translatedTranslatable.bio ?? portfolio.bio,
      skills: translatedTranslatable.skills ?? portfolio.skills,
      
      educations: (portfolio.educations || []).map((edu: any, index: number) => {
        const tEdu = (translatedTranslatable.educations && translatedTranslatable.educations[index]) || {};
        return {
          ...edu,
          institution: tEdu.institution ?? edu.institution,
          major: tEdu.major ?? edu.major
        };
      }),
      
      experiences: (portfolio.experiences || []).map((exp: any, index: number) => {
        const tExp = (translatedTranslatable.experiences && translatedTranslatable.experiences[index]) || {};
        return {
          ...exp,
          company: tExp.company ?? exp.company,
          role: tExp.role ?? exp.role,
          description: tExp.description ?? exp.description
        };
      }),
      
      projects: (portfolio.projects || []).map((proj: any, index: number) => {
        const tProj = (translatedTranslatable.projects && translatedTranslatable.projects[index]) || {};
        return {
          ...proj,
          project_name: tProj.project_name ?? proj.project_name,
          description: tProj.description ?? proj.description
        };
      })
    };

    return NextResponse.json({ translated: mergedPortfolio });
  } catch (err: any) {
    console.error("Translation error in API route:", err);
    return NextResponse.json({ 
      error: "Gagal menerjemahkan portofolio", 
      details: err.message || err 
    }, { status: 500 });
  }
}
