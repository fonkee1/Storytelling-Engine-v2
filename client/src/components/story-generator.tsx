import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { storyRequestSchema, type StoryRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useQuery } from "@tanstack/react-query";
import StoryDisplay from "./story-display";
import { Star, UserRound, Heart, BookText, AlertCircle } from "lucide-react";

export default function StoryGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStoryId, setGeneratedStoryId] = useState<number | null>(null);
  const { toast } = useToast();

  const form = useForm<StoryRequest>({
    resolver: zodResolver(storyRequestSchema),
    defaultValues: {
      childName: "",
      favoriteAngel: "",
      favoritePrayer: "",
      storyTheme: "",
      messageValue: "",
    },
  });

  const { data: generatedStory, isLoading: isLoadingStory } = useQuery({
    queryKey: [`/api/stories/${generatedStoryId}`],
    enabled: generatedStoryId !== null,
  });

  async function onSubmit(data: StoryRequest) {
    try {
      setIsGenerating(true);
      
      const response = await apiRequest("POST", "/api/stories/generate", data);
      const result = await response.json();
      
      setGeneratedStoryId(result.id);
      
      toast({
        title: "Story generated successfully!",
        description: "Your heavenly bedtime story is ready.",
      });
    } catch (error) {
      toast({
        title: "Failed to generate story",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section id="generate" className="mb-20">
      <div className="text-center mb-12">
        <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Create a Holy Bedtime Story</h2>
        <p className="max-w-2xl mx-auto text-lg">
          Personalize a beautiful Catholic story with angels, saints, and Biblical themes that will inspire your child's faith and imagination.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-10">
        {/* Story Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="childName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading font-semibold text-primary-violet">Child's Name</FormLabel>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-primary-violet">
                        <UserRound className="h-5 w-5" />
                      </span>
                      <FormControl>
                        <Input 
                          placeholder="Enter child's name" 
                          className="pl-10 border-2 border-primary-violet border-opacity-20 focus:border-primary-violet py-6" 
                          {...field} 
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="favoriteAngel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading font-semibold text-primary-violet">Favorite Angel or Saint</FormLabel>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-primary-violet">
                        <Star className="h-5 w-5" />
                      </span>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="pl-10 border-2 border-primary-violet border-opacity-20 focus:border-primary-violet py-6">
                            <SelectValue placeholder="Select an angel or saint" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="guardian">Guardian Angel</SelectItem>
                          <SelectItem value="michael">St. Michael</SelectItem>
                          <SelectItem value="gabriel">St. Gabriel</SelectItem>
                          <SelectItem value="raphael">St. Raphael</SelectItem>
                          <SelectItem value="francis">St. Francis of Assisi</SelectItem>
                          <SelectItem value="therese">St. Thérèse of Lisieux</SelectItem>
                          <SelectItem value="mary">Blessed Virgin Mary</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="favoritePrayer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading font-semibold text-primary-violet">Favorite Prayer</FormLabel>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-primary-violet">
                        <Heart className="h-5 w-5" />
                      </span>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="pl-10 border-2 border-primary-violet border-opacity-20 focus:border-primary-violet py-6">
                            <SelectValue placeholder="Select a prayer" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="guardian">Guardian Angel Prayer</SelectItem>
                          <SelectItem value="our-father">Our Father</SelectItem>
                          <SelectItem value="hail-mary">Hail Mary</SelectItem>
                          <SelectItem value="glory-be">Glory Be</SelectItem>
                          <SelectItem value="st-michael">St. Michael Prayer</SelectItem>
                          <SelectItem value="bedtime">Children's Bedtime Prayer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="storyTheme"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="font-heading font-semibold text-primary-violet">Story Theme</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-4"
                      >
                        <div className="theme-option cursor-pointer">
                          <RadioGroupItem value="guardian" id="theme-guardian" className="sr-only" />
                          <label htmlFor="theme-guardian" className="flex flex-col items-center p-4 border-2 border-primary-violet border-opacity-20 rounded-lg hover:border-primary-violet hover:shadow-md transition-all">
                            <svg className="h-8 w-8 mb-2 text-primary-blue" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M20.42 12.3C21.32 11.41 21.75 10.23 21.75 9C21.75 7.77 21.32 6.59 20.42 5.7C19.53 4.8 18.35 4.38 17.12 4.38C15.89 4.38 14.69 4.81 13.8 5.7L11.99 7.5L10.18 5.7C9.29 4.8 8.11 4.38 6.88 4.38C5.65 4.38 4.47 4.8 3.58 5.7C2.68 6.59 2.25 7.77 2.25 9C2.25 10.23 2.68 11.41 3.58 12.3L11.99 20.7L20.42 12.3Z" fill="currentColor" />
                            </svg>
                            <span className="font-heading text-center">Guardian Angels</span>
                          </label>
                        </div>
                        
                        <div className="theme-option cursor-pointer">
                          <RadioGroupItem value="mary" id="theme-mary" className="sr-only" />
                          <label htmlFor="theme-mary" className="flex flex-col items-center p-4 border-2 border-primary-violet border-opacity-20 rounded-lg hover:border-primary-violet hover:shadow-md transition-all">
                            <Star className="h-8 w-8 mb-2 text-accent-gold" />
                            <span className="font-heading text-center">Marian Miracles</span>
                          </label>
                        </div>
                        
                        <div className="theme-option cursor-pointer">
                          <RadioGroupItem value="bible" id="theme-bible" className="sr-only" />
                          <label htmlFor="theme-bible" className="flex flex-col items-center p-4 border-2 border-primary-violet border-opacity-20 rounded-lg hover:border-primary-violet hover:shadow-md transition-all">
                            <BookText className="h-8 w-8 mb-2 text-primary-violet" />
                            <span className="font-heading text-center">Bible Adventures</span>
                          </label>
                        </div>
                        
                        <div className="theme-option cursor-pointer">
                          <RadioGroupItem value="saints" id="theme-saints" className="sr-only" />
                          <label htmlFor="theme-saints" className="flex flex-col items-center p-4 border-2 border-primary-violet border-opacity-20 rounded-lg hover:border-primary-violet hover:shadow-md transition-all">
                            <svg className="h-8 w-8 mb-2 text-secondary-pink" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 5C13.66 5 15 6.34 15 8C15 9.66 13.66 11 12 11C10.34 11 9 9.66 9 8C9 6.34 10.34 5 12 5ZM12 19.2C9.5 19.2 7.29 17.92 6 15.98C6.03 13.99 10 12.9 12 12.9C13.99 12.9 17.97 13.99 18 15.98C16.71 17.92 14.5 19.2 12 19.2Z" fill="currentColor" />
                            </svg>
                            <span className="font-heading text-center">Saints & Heroes</span>
                          </label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="messageValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading font-semibold text-primary-violet">Special Value to Teach</FormLabel>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-primary-violet">
                        <AlertCircle className="h-5 w-5" />
                      </span>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="pl-10 border-2 border-primary-violet border-opacity-20 focus:border-primary-violet py-6">
                            <SelectValue placeholder="Select a value" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="kindness">Kindness</SelectItem>
                          <SelectItem value="patience">Patience</SelectItem>
                          <SelectItem value="courage">Courage</SelectItem>
                          <SelectItem value="forgiveness">Forgiveness</SelectItem>
                          <SelectItem value="gratitude">Gratitude</SelectItem>
                          <SelectItem value="honesty">Honesty</SelectItem>
                          <SelectItem value="prayer">Power of Prayer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-secondary-pink to-primary-violet hover:opacity-90 text-neutral-white font-heading font-bold py-7 px-6 rounded-lg shadow-lg transform hover:scale-[1.02] transition-all"
                disabled={isGenerating}
              >
                <Star className="mr-2 h-5 w-5" />
                {isGenerating ? "Generating Story..." : "Generate Holy Story"}
              </Button>
            </form>
          </Form>
        </div>
        
        {/* Story Display */}
        {isLoadingStory ? (
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center justify-center">
            <div className="animate-spin h-10 w-10 rounded-full border-t-2 border-primary-violet mb-4"></div>
            <p className="text-lg text-primary-violet">Loading your heavenly story...</p>
          </div>
        ) : generatedStory ? (
          <StoryDisplay story={generatedStory} />
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg hidden md:flex flex-col items-center justify-center">
            <div className="mb-4">
              <svg className="w-20 h-20 text-primary-violet opacity-20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 18V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18Z" stroke="currentColor" strokeWidth="2" />
                <path d="M7 8H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 12H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 16H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-center text-primary-violet opacity-60 max-w-md">
              Fill out the form to generate a beautiful Catholic bedtime story personalized for your child.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
