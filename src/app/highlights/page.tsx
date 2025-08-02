import { HighlightGenerator } from "@/components/highlights/HighlightGenerator";

export default function HighlightsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-headline font-bold">AI Highlight Reel Generator</h1>
            <p className="text-muted-foreground mt-2">
                Select your best moments and let our AI create a stunning highlight reel for you.
            </p>
        </div>
        <HighlightGenerator />
      </div>
    </div>
  );
}
