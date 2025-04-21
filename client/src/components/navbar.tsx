import { useState } from "react";
import { Link } from "wouter";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  
  return (
    <nav className="relative container mx-auto px-4 py-4 flex justify-between items-center">
      <Link href="/" className="flex items-center">
        <div className="relative w-10 h-10 mr-2">
          <div className="cross-glow absolute inset-0 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-secondary-pink">
              <path d="M12 2L15 9H21L16 14L18 21L12 17L6 21L8 14L3 9H9L12 2Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <span className="font-heading font-bold text-xl">Heavenly Tales</span>
      </Link>
      
      <div className="hidden md:flex space-x-8">
        <Link href="/" className="font-heading hover:text-accent-gold transition-colors">Home</Link>
        <Link href="/#stories" className="font-heading hover:text-accent-gold transition-colors">Stories</Link>
        <Link href="/#generate" className="font-heading hover:text-accent-gold transition-colors">Create Story</Link>
        <Link href="/#about" className="font-heading hover:text-accent-gold transition-colors">About</Link>
      </div>
      
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="text-white">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-gradient-to-b from-primary-violet to-primary-blue text-white">
          <nav className="flex flex-col space-y-6 mt-8">
            <Link href="/" onClick={closeMenu} className="font-heading text-xl hover:text-accent-gold transition-colors">Home</Link>
            <Link href="/#stories" onClick={closeMenu} className="font-heading text-xl hover:text-accent-gold transition-colors">Stories</Link>
            <Link href="/#generate" onClick={closeMenu} className="font-heading text-xl hover:text-accent-gold transition-colors">Create Story</Link>
            <Link href="/#about" onClick={closeMenu} className="font-heading text-xl hover:text-accent-gold transition-colors">About</Link>
          </nav>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
