import { NextResponse } from "next/server";
import type { ProcessResponse } from "@/lib/types";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    // In a real implementation, parse FormData and run OCR/LLM here.
    // For demo, return a curated set of items.

    const sample: ProcessResponse = {
      items: [
        {
          id: "1",
          originalName: "Pollo al Ajillo",
          translatedName: "Garlic Chicken",
          description:
            "Tender chicken sautéed with garlic, olive oil, and white wine; classic Spanish tapa.",
          origin: "Spain",
          preparation: "Pan-fried with garlic and herbs",
          allergens: ["garlic"],
          imageUrl:
            "https://images.unsplash.com/photo-1516685018646-549198525c1b?q=80&w=1200&auto=format&fit=crop",
        },
        {
          id: "2",
          originalName: "Tonkotsu Ramen",
          translatedName: "Pork Bone Ramen",
          description:
            "Rich, creamy broth with slow-cooked pork bones, ramen noodles, and toppings.",
          origin: "Japan",
          preparation: "Long-simmered broth with chashu",
          allergens: ["gluten", "soy"],
          imageUrl:
            "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
        },
        {
          id: "3",
          originalName: "Gelato al Pistacchio",
          translatedName: "Pistachio Gelato",
          description:
            "Silky Italian ice cream with toasted pistachios and a creamy, nutty finish.",
          origin: "Italy",
          preparation: "Churned dairy custard",
          allergens: ["nuts", "dairy"],
          imageUrl:
            "https://images.unsplash.com/photo-1528832237924-4b48a910399c?q=80&w=1200&auto=format&fit=crop",
        },
      ],
    };

    // Small delay to simulate processing
    await new Promise((r) => setTimeout(r, 500));

    return NextResponse.json(sample);
  } catch (e) {
    return NextResponse.json({ error: "Failed to process" }, { status: 500 });
  }
}
