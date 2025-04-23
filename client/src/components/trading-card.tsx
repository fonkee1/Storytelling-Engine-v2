import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type TradingCard as TradingCardType } from "@shared/schema";
import { motion } from "framer-motion";

interface TradingCardProps {
  card: TradingCardType;
  isAnimating?: boolean;
  onClick?: () => void;
  isSelected?: boolean;
}

export default function TradingCard({ 
  card, 
  isAnimating = false, 
  onClick, 
  isSelected = false 
}: TradingCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  
  const rarityColorMap: Record<string, string> = {
    common: "bg-slate-500",
    rare: "bg-blue-500",
    epic: "bg-purple-500",
    legendary: "bg-amber-500"
  };
  
  const typeIconMap: Record<string, string> = {
    angel: "👼",
    saint: "😇",
    bible_hero: "📖"
  };
  
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      setIsFlipped(!isFlipped);
    }
  };
  
  return (
    <motion.div
      className={cn(
        "relative cursor-pointer", 
        isSelected && "ring-4 ring-pink-500 ring-offset-2",
        isAnimating && "animate-shuffle"
      )}
      animate={{
        rotateY: isFlipped ? 180 : 0,
      }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      onClick={handleClick}
    >
      <Card className={cn(
        "w-64 h-96 overflow-hidden relative trading-card", 
        isFlipped ? "flipped" : "",
        `border-${card.rarity}`
      )}>
        <div className="card-inner">
          {/* Front of the card */}
          <div className="card-front">
            <CardHeader className={cn(
              "p-3 font-bold text-white flex items-start justify-between",
              rarityColorMap[card.rarity] || "bg-slate-500"
            )}>
              <div className="text-lg">{card.name}</div>
              <Badge variant="outline" className="text-white border-white">
                {typeIconMap[card.cardType] || "✨"} {card.cardType}
              </Badge>
            </CardHeader>
            
            <div className="relative h-40 overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              {card.imageUrl && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img 
                    src={card.imageUrl} 
                    alt={card.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="absolute bottom-2 right-2 text-white font-bold text-xl p-1 bg-black/30 rounded">
                {card.pointValue} pts
              </div>
            </div>
            
            <CardContent className="p-3">
              <h3 className="font-bold text-sm mb-1 text-gray-600">{card.title}</h3>
              <p className="text-xs text-gray-600 mb-2">{card.description}</p>
              
              <div className="mt-2">
                <h4 className="text-xs font-bold text-gray-500 uppercase">Holy Achievements:</h4>
                <ul className="text-xs list-disc list-inside">
                  {card.achievements?.map((achievement, idx) => (
                    <li key={idx} className="text-gray-600">{achievement}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
            
            <CardFooter className="p-2 text-xs text-right text-gray-400">
              Theme: {card.themeAssociation}
            </CardFooter>
          </div>
          
          {/* Back of the card */}
          <div className="card-back">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              <div className="text-white text-3xl font-bold">✝️</div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}