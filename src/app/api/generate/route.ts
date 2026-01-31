import { streamText } from "ai";
import { DEFAULT_MODEL, FALLBACK_MODEL } from "@/lib/ai/providers";
import { SYSTEM_PROMPTS, TEMPLATES, type FileType, type TemplateType } from "@/lib/ai/prompts";

export async function POST(req: Request) {
  try {
    const { projectDescription, fileType, template } = await req.json() as {
      projectDescription: string;
      fileType: FileType;
      template?: TemplateType;
    };

    if (!projectDescription || !fileType) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = SYSTEM_PROMPTS[fileType];
    if (!systemPrompt) {
      return new Response(
        JSON.stringify({ error: "Invalid file type" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Build the user prompt
    let userPrompt = `Generate a ${fileType}.md file for the following project:\n\n${projectDescription}`;
    
    if (template && TEMPLATES[template]) {
      userPrompt = `${TEMPLATES[template].context}\n\n${userPrompt}`;
    }

    try {
      // Try primary model (Gemini)
      const result = streamText({
        model: DEFAULT_MODEL,
        system: systemPrompt,
        prompt: userPrompt,
      });

      return result.toTextStreamResponse();
    } catch (primaryError) {
      console.warn("Primary model failed, trying fallback:", primaryError);
      
      // Fallback to Groq
      const result = streamText({
        model: FALLBACK_MODEL,
        system: systemPrompt,
        prompt: userPrompt,
      });

      return result.toTextStreamResponse();
    }
  } catch (error) {
    console.error("Generation error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate content" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
