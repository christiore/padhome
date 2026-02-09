import Head from "next/head";
import { useState } from "react";
import Header from "../components/Header";
import ImageUploader from "../components/ImageUploader";
import RoomPreview from "../components/RoomPreview";
import { roomTypes, themes } from "../utils/roomTypes";
import type { RoomType, Theme } from "../utils/roomTypes";

export default function Home() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [roomType, setRoomType] = useState<RoomType>(roomTypes[0]);
  const [theme, setTheme] = useState<Theme>(themes[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!originalImage) return;

    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrl: originalImage,
          roomType,
          theme,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "La generation a echoue");
      }

      const data = await response.json();
      setGeneratedImage(data.generatedImage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>PADOMEAI - Design de pieces par IA</title>
        <meta
          name="description"
          content="Transformez vos pieces avec l'intelligence artificielle"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Redesignez votre interieur
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Uploadez une photo de votre piece et laissez l&apos;IA la
              transformer selon vos envies.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {/* Step 1: Upload */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900">
                1. Uploadez votre photo
              </h2>
              <div className="mt-3">
                <ImageUploader
                  onImageSelected={(url) => {
                    setOriginalImage(url);
                    setGeneratedImage(null);
                  }}
                />
              </div>
            </section>

            {/* Step 2: Options */}
            {originalImage && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900">
                  2. Choisissez le style
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="room-type"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Type de piece
                    </label>
                    <select
                      id="room-type"
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value as RoomType)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                      {roomTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="theme"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Theme
                    </label>
                    <select
                      id="theme"
                      value={theme}
                      onChange={(e) => setTheme(e.target.value as Theme)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                      {themes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="mt-4 inline-flex items-center rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Generation en cours..." : "Generer le design"}
                </button>
              </section>
            )}

            {/* Error */}
            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Step 3: Result */}
            {(originalImage || generatedImage) && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900">
                  {generatedImage ? "3. Resultat" : "Apercu"}
                </h2>
                <div className="mt-3">
                  <RoomPreview
                    originalImage={originalImage}
                    generatedImage={generatedImage}
                    loading={loading}
                  />
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
