import { Link } from "wouter";
import { Facebook, Mail, Globe, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Subscribed!",
      description: "Thank you for subscribing to our heavenly stories",
    });
    
    setEmail("");
  };
  
  return (
    <footer className="bg-gradient-synthwave text-neutral-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="relative w-8 h-8 mr-2">
                <div className="cross-glow absolute inset-0 flex items-center justify-center">
                  <Star className="h-5 w-5 text-secondary-pink" />
                </div>
              </div>
              <span className="font-heading font-bold text-lg">Heavenly Tales</span>
            </div>
            <p className="mb-4">Creating beautiful Catholic bedtime stories that inspire children's faith and imagination.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-white hover:text-secondary-pink transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-white hover:text-secondary-pink transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-white hover:text-secondary-pink transition-colors">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-secondary-pink transition-colors">Home</Link></li>
              <li><Link href="/#about" className="hover:text-secondary-pink transition-colors">About Us</Link></li>
              <li><Link href="/#stories" className="hover:text-secondary-pink transition-colors">Story Collection</Link></li>
              <li><Link href="/#resources" className="hover:text-secondary-pink transition-colors">Catholic Resources</Link></li>
              <li><Link href="/#contact" className="hover:text-secondary-pink transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Story Categories</h4>
            <ul className="space-y-2">
              <li><Link href="/?theme=guardian" className="hover:text-secondary-pink transition-colors">Guardian Angels</Link></li>
              <li><Link href="/?theme=mary" className="hover:text-secondary-pink transition-colors">Marian Apparitions</Link></li>
              <li><Link href="/?theme=saints" className="hover:text-secondary-pink transition-colors">Saints & Heroes</Link></li>
              <li><Link href="/?theme=bible" className="hover:text-secondary-pink transition-colors">Bible Adventures</Link></li>
              <li><Link href="/?theme=prayer" className="hover:text-secondary-pink transition-colors">Prayer Stories</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Subscribe</h4>
            <p className="mb-4">Receive new stories and Catholic resources for your family.</p>
            <form className="space-y-2" onSubmit={handleSubscribe}>
              <div className="relative">
                <Input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg py-2 px-4 text-neutral-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-secondary-pink"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full bg-secondary-pink hover:bg-opacity-90 transition-colors font-heading font-semibold py-2 px-4 rounded-lg">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white border-opacity-10 mt-8 pt-8 text-center text-sm text-white text-opacity-70">
          <p>&copy; {new Date().getFullYear()} Heavenly Tales Catholic Children's Stories. All rights reserved.</p>
          <p className="mt-2">
            <Link href="/privacy" className="hover:text-secondary-pink transition-colors">Privacy Policy</Link> | 
            <Link href="/terms" className="hover:text-secondary-pink transition-colors"> Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
