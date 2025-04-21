import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Star, BookOpen, BookText, Shield } from "lucide-react";
import { Story } from "@shared/schema";

export default function FeaturedStories() {
  const { data: stories, isLoading } = useQuery<Story[]>({
    queryKey: ['/api/stories/featured'],
  });
  
  // Function to get theme icon
  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'guardian':
        return <Shield className="h-5 w-5" />;
      case 'mary':
        return <Star className="h-5 w-5" />;
      case 'bible':
        return <BookText className="h-5 w-5" />;
      case 'saints':
        return <BookOpen className="h-5 w-5" />;
      default:
        return <Star className="h-5 w-5" />;
    }
  };
  
  // Function to get theme text and color
  const getThemeData = (theme: string): { text: string; color: string } => {
    switch (theme) {
      case 'guardian':
        return { text: 'Guardian Angels', color: 'text-secondary-pink bg-secondary-pink' };
      case 'mary':
        return { text: 'Marian Apparitions', color: 'text-accent-gold bg-accent-gold' };
      case 'bible':
        return { text: 'Bible Adventures', color: 'text-primary-violet bg-primary-violet' };
      case 'saints':
        return { text: 'Saints & Heroes', color: 'text-primary-blue bg-primary-blue' };
      default:
        return { text: 'Catholic Stories', color: 'text-primary-blue bg-primary-blue' };
    }
  };
  
  if (isLoading) {
    return (
      <section id="stories" className="mb-20">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Featured Holy Stories</h2>
          <p className="max-w-2xl mx-auto text-lg">Explore our collection of beloved Catholic children's stories filled with faith, wonder, and divine inspiration.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  return (
    <section id="stories" className="mb-20">
      <div className="text-center mb-12">
        <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Featured Holy Stories</h2>
        <p className="max-w-2xl mx-auto text-lg">Explore our collection of beloved Catholic children's stories filled with faith, wonder, and divine inspiration.</p>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {stories?.map((story) => {
          const { text: themeText, color: themeColor } = getThemeData(story.storyTheme);
          
          return (
            <div key={story.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-all">
              <div className="relative h-48">
                <div className="w-full h-full bg-gradient-to-r from-primary-violet to-primary-blue opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {getThemeIcon(story.storyTheme)}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark to-transparent opacity-50"></div>
                <div className="absolute bottom-4 left-4 text-neutral-white">
                  <span className="font-heading font-semibold text-lg">{story.title}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm mb-4 line-clamp-3">
                  {story.content.split('\n\n')[0]}
                </p>
                <div className="flex justify-between items-center">
                  <span className={`text-xs px-3 py-1 rounded-full ${themeColor} bg-opacity-10`}>{themeText}</span>
                  <Link href={`/story/${story.id}`}>
                    <button className="text-primary-violet hover:text-primary-blue transition-colors">
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="text-center mt-10">
        <Link href="/stories" className="font-heading inline-flex items-center text-primary-violet hover:text-primary-blue transition-colors font-semibold">
          Explore All Stories
          <ArrowRight className="ml-1 h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
