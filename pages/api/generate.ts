import type { NextApiRequest, NextApiResponse } from "next";

interface GenerateRequest {
  imageUrl: string;
  roomType: string;
  theme: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Methode non autorisee" });
  }

  const apiKey = process.env.REPLICATE_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Cle API Replicate manquante" });
  }

  const { imageUrl, roomType, theme } = req.body as GenerateRequest;

  if (!imageUrl || !roomType || !theme) {
    return res.status(400).json({ error: "Parametres manquants" });
  }

  try {
    const prompt = `a ${theme.toLowerCase()} ${roomType.toLowerCase()}, high quality, interior design, professional photograph, 8k`;

    // Start the prediction on Replicate (ControlNet model)
    const startResponse = await fetch(
      "https://api.replicate.com/v1/predictions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${apiKey}`,
        },
        body: JSON.stringify({
          version:
            "854e8727697a057c525cdb45ab037f64ecca770a1769cc52287c2e56c5c572c9",
          input: {
            image: imageUrl,
            prompt,
            a_prompt:
              "best quality, photo from Pinterest, interior, cinematic photo, ultra-detailed",
            n_prompt:
              "longbody, lowres, bad anatomy, bad hands, missing fingers, extra digit, fewer digits, cropped, worst quality, low quality",
            scale: 9,
            ddim_steps: 20,
          },
        }),
      }
    );

    if (!startResponse.ok) {
      const errorData = await startResponse.json();
      console.error("Replicate start error:", errorData);
      return res.status(500).json({ error: "Echec du demarrage de la generation" });
    }

    const prediction = await startResponse.json();
    let finalPrediction = prediction;

    // Poll for completion
    const maxAttempts = 60;
    for (let i = 0; i < maxAttempts; i++) {
      if (
        finalPrediction.status === "succeeded" ||
        finalPrediction.status === "failed"
      ) {
        break;
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));

      const pollResponse = await fetch(
        `https://api.replicate.com/v1/predictions/${prediction.id}`,
        {
          headers: {
            Authorization: `Token ${apiKey}`,
          },
        }
      );

      if (!pollResponse.ok) {
        return res.status(500).json({ error: "Echec de la verification du statut" });
      }

      finalPrediction = await pollResponse.json();
    }

    if (finalPrediction.status === "failed") {
      return res.status(500).json({ error: "La generation a echoue" });
    }

    if (finalPrediction.status !== "succeeded") {
      return res.status(504).json({ error: "Delai d'attente depasse" });
    }

    const generatedImage = Array.isArray(finalPrediction.output)
      ? finalPrediction.output[1] || finalPrediction.output[0]
      : finalPrediction.output;

    return res.status(200).json({ generatedImage });
  } catch (error) {
    console.error("Generation error:", error);
    return res.status(500).json({ error: "Erreur interne du serveur" });
  }
}
