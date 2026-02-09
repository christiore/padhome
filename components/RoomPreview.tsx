import Image from "next/image";

interface RoomPreviewProps {
  originalImage: string | null;
  generatedImage: string | null;
  loading: boolean;
}

export default function RoomPreview({
  originalImage,
  generatedImage,
  loading,
}: RoomPreviewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Original */}
      {originalImage && (
        <div>
          <p className="mb-2 text-sm font-medium text-gray-500">Original</p>
          <div className="relative h-64 w-full overflow-hidden rounded-lg border border-gray-200">
            <Image
              src={originalImage}
              alt="Photo originale"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Generated */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-500">
          {loading ? "Generation..." : "Resultat"}
        </p>
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
          {loading ? (
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
              <p className="mt-3 text-sm text-gray-500">
                L&apos;IA travaille...
              </p>
            </div>
          ) : generatedImage ? (
            <Image
              src={generatedImage}
              alt="Design genere"
              fill
              className="object-contain"
            />
          ) : (
            <p className="text-sm text-gray-400">
              Le resultat apparaitra ici
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
