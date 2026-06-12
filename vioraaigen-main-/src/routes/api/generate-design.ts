import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/generate-design")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { prompt } = (await request.json()) as { prompt?: string };
        if (!prompt || prompt.trim().length < 3) {
          return new Response(JSON.stringify({ error: "Prompt is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) {
          return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const upstream = await fetch("https://ai.gateway.lovable.dev/v1/images/generations", {
          method: "POST",
          headers: {
            "Lovable-API-Key": key,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openai/gpt-image-1-mini",
            prompt: `Professional fashion design product shot of a SINGLE GARMENT ONLY on an invisible mannequin or ghost mannequin, floating against a clean seamless off-white studio background. No human model, no face, no body, no hands, no head — only the clothing item itself, presented like a luxury e-commerce or lookbook flat. Crisp soft studio lighting, ultra-detailed fabric textures, accurate fabric drape, true-to-prompt silhouette, color, material and construction details. Sharp focus, high resolution, editorial fashion catalogue style. Garment description: ${prompt}`,
            size: "1024x1024",
            quality: "low",
            n: 1,
          }),
        });

        if (!upstream.ok) {
          const text = await upstream.text();
          console.error("[generate-design] upstream error", upstream.status, text);
          return new Response(
            JSON.stringify({
              error:
                upstream.status === 429
                  ? "Rate limit reached. Please try again in a moment."
                  : upstream.status === 402
                    ? "AI credits exhausted. Please add credits in your workspace."
                    : text || "Generation failed",
            }),
            { status: upstream.status, headers: { "Content-Type": "application/json" } },
          );
        }

        const data = (await upstream.json()) as {
          data?: Array<{ b64_json?: string; url?: string }>;
        };
        console.log("[generate-design] upstream ok, items:", data.data?.length ?? 0);
        const item = data.data?.[0];
        const image = item?.b64_json
          ? `data:image/png;base64,${item.b64_json}`
          : item?.url;

        if (!image) {
          console.error("[generate-design] no image in response", JSON.stringify(data).slice(0, 300));
          return new Response(JSON.stringify({ error: "No image returned" }), {
            status: 502,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ image }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});