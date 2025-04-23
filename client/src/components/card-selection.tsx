import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import TradingCard from "./trading-card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type TradingCard as TradingCardType } from "@shared/schema";

interface CardSelectionProps {
  storyId: number;
  userId: number;
  storyTheme?: string;
  onComplete?: () => void;
}

export default function CardSelection({ 
  storyId, 
  userId, 
  storyTheme, 
  onComplete 
}: CardSelectionProps) {
  const [cards, setCards] = useState<TradingCardType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isShuffling, setIsShuffling] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Fetch random cards when component mounts
  useEffect(() => {
    const fetchRandomCards = async () => {
      try {
        setIsLoading(true);
        // First simulate a shuffle animation
        setIsShuffling(true);
        
        // Fetch 3 random cards, filtered by theme if provided
        const params = new URLSearchParams({
          count: "3"
        });
        
        if (storyTheme) {
          params.append("theme", storyTheme);
        }
        
        const url = `/api/cards/random?${params.toString()}`;
        const response = await fetch(url);
        const fetchedCards = await response.json();
        
        // Let the shuffle animation play for a bit
        setTimeout(() => {
          setCards(fetchedCards);
          setIsShuffling(false);
          setIsLoading(false);
        }, 2000);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to fetch cards. Please try again.",
          variant: "destructive"
        });
        setIsShuffling(false);
        setIsLoading(false);
      }
    };
    
    fetchRandomCards();
  }, [storyTheme, toast]);
  
  const handleCardSelect = (cardId: number) => {
    if (isClaiming || isComplete) return;
    setSelectedCardId(cardId);
  };
  
  const handleClaimCard = async () => {
    if (!selectedCardId || isClaiming || isComplete) return;
    
    try {
      setIsClaiming(true);
      
      // Make API call to add card to user collection
      const url = `/api/user/${userId}/cards`;
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          cardId: selectedCardId,
          fromStoryId: storyId
        })
      };
      
      await fetch(url, options);
      
      // Update UI to show success
      setIsComplete(true);
      toast({
        title: "Card Claimed!",
        description: "Holy card has been added to your collection",
        variant: "default"
      });
      
      // Invalidate queries to refresh card collection data
      queryClient.invalidateQueries({ queryKey: [`/api/user/${userId}/cards`] });
      
      // Call onComplete callback if provided
      if (onComplete) {
        setTimeout(() => {
          onComplete();
        }, 1500);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to claim card. Please try again.",
        variant: "destructive"
      });
      setIsClaiming(false);
    }
  };
  
  if (isLoading || isShuffling) {
    return (
      <div className="w-full my-8 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Receiving Divine Blessings...
        </h2>
        <div className="flex justify-center gap-4 my-4">
          {[1, 2, 3].map((idx) => (
            <motion.div 
              key={idx} 
              className="w-64 h-96 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg shadow-md"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0],
                y: [0, -10, 0]
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse",
                delay: idx * 0.2
              }}
            >
              <div className="w-full h-full flex items-center justify-center text-white text-6xl font-bold">✝️</div>
            </motion.div>
          ))}
        </div>
        <p className="text-gray-600 mt-4 text-center">Shuffling the holy cards...</p>
      </div>
    );
  }
  
  if (isComplete) {
    const selectedCard = cards.find(card => card.id === selectedCardId);
    
    return (
      <div className="w-full my-8 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Card Added to Your Collection!
        </h2>
        {selectedCard && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TradingCard card={selectedCard} />
          </motion.div>
        )}
        <p className="text-gray-600 mt-6 text-center">
          This holy card has been added to your collection. Continue your spiritual journey!
        </p>
      </div>
    );
  }
  
  return (
    <div className="w-full my-8">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Choose a Holy Card Reward
      </h2>
      <p className="text-gray-600 mb-6 text-center">
        Select one card to add to your collection
      </p>
      
      <div className="flex flex-wrap justify-center gap-6 my-8">
        {cards.map((card) => (
          <TradingCard
            key={card.id}
            card={card}
            onClick={() => handleCardSelect(card.id)}
            isSelected={selectedCardId === card.id}
          />
        ))}
      </div>
      
      <div className="flex justify-center mt-6">
        <Button 
          onClick={handleClaimCard} 
          disabled={!selectedCardId || isClaiming}
          className="bg-purple-600 hover:bg-purple-700"
          size="lg"
        >
          {isClaiming ? "Claiming..." : "Claim Selected Card"}
        </Button>
      </div>
    </div>
  );
}