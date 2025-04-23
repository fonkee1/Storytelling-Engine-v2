import { useRoute } from "wouter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import StoryDisplay from "@/components/story-display";
import CardSelection from "@/components/card-selection";
import Footer from "@/components/footer";

export default function Story() {
  const [, params] = useRoute<{ id: string }>("/story/:id");
  const [storyCompleted, setStoryCompleted] = useState(false);
  const [showCardSelection, setShowCardSelection] = useState(false);
  
  // Temporary user ID for demo purposes - in a real app this would come from auth
  const userId = 1;
  
  const { data: story, isLoading, error } = useQuery({
    queryKey: [`/api/stories/${params?.id}`],
    enabled: !!params?.id,
  });
  
  const handleStoryCompleted = () => {
    setStoryCompleted(true);
    setShowCardSelection(true);
  };
  
  const handleCardSelectionComplete = () => {
    setShowCardSelection(false);
  };
  
  return (
    <div className="font-body bg-neutral-white text-neutral-dark min-h-screen">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-synthwave text-neutral-white">
        <div className="absolute inset-0 bg-gradient-radial"></div>
        <Navbar />
        <div className="relative container mx-auto px-4 py-8 md:py-12">
          <Link href="/">
            <Button variant="ghost" className="text-white mb-4 hover:text-accent-gold">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Button>
          </Link>
          <h1 className="font-heading font-bold text-3xl md:text-4xl">
            Holy Bedtime Story
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-white to-transparent"></div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin h-12 w-12 rounded-full border-t-2 border-primary-violet mb-4"></div>
            <p className="text-lg text-primary-violet">Loading your heavenly story...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-heading font-bold text-red-500 mb-4">Story Not Found</h2>
            <p className="mb-6">We couldn't find the requested story. It may have been moved or deleted.</p>
            <Link href="/">
              <Button className="bg-primary-violet hover:bg-primary-violet/90">
                Return to Home
              </Button>
            </Link>
          </div>
        ) : story ? (
          <div className="max-w-3xl mx-auto">
            {showCardSelection ? (
              <CardSelection 
                storyId={parseInt(params?.id || "0")} 
                userId={userId} 
                storyTheme={story.storyTheme}
                onComplete={handleCardSelectionComplete}
              />
            ) : (
              <StoryDisplay 
                story={story} 
                onComplete={handleStoryCompleted} 
              />
            )}
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
