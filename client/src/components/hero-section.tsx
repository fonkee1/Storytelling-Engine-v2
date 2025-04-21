import { Link } from "wouter";

export default function HeroSection() {
  return (
    <div className="relative container mx-auto px-4 pt-8 pb-20 md:pt-16 md:pb-32 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
          <span className="block animate-glow">Heavenly</span>
          <span className="text-secondary-pink">Bedtime Stories</span>
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Where faith, imagination, and dreams come together in beautiful Catholic bedtime stories for your little angels.
        </p>
        <Link href="/#generate">
          <button className="font-heading bg-accent-purple hover:bg-opacity-90 transition-all text-neutral-white py-3 px-8 rounded-full text-lg font-semibold shadow-neon-pink">
            Start Your Story
          </button>
        </Link>
      </div>
      
      <div className="md:w-1/2 flex justify-center">
        <div className="relative w-72 h-72 md:w-96 md:h-96 animate-float">
          <div className="angel-glow rounded-full bg-primary-blue/20 w-full h-full flex items-center justify-center overflow-hidden shadow-xl">
            <svg width="192" height="192" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M16.5 13C14.76 13 13.09 13.31 11.5 13.87C9.91 13.31 8.24 13 6.5 13C4.49 13 2.57 13.44 1 14.21V21.15C1 21.4 1.25 21.65 1.5 21.65C1.6 21.65 1.69 21.62 1.77 21.56C3.13 20.56 4.75 20 6.5 20C8.24 20 9.91 20.31 11.5 20.87C13.09 20.31 14.76 20 16.5 20C18.25 20 19.87 20.56 21.23 21.56C21.31 21.62 21.4 21.65 21.5 21.65C21.75 21.65 22 21.4 22 21.15V14.21C20.43 13.44 18.51 13 16.5 13ZM16.5 18C15.04 18 13.61 18.25 12.3 18.72C12.2 18.76 12.1 18.8 12 18.85V15.85C12.1 15.8 12.2 15.76 12.3 15.72C13.61 15.25 15.04 15 16.5 15C17.6 15 18.67 15.16 19.7 15.46V18.51C18.67 18.16 17.6 18 16.5 18ZM6.5 18C5.4 18 4.33 18.16 3.3 18.51V15.46C4.33 15.16 5.4 15 6.5 15C7.96 15 9.39 15.25 10.7 15.72C10.8 15.76 10.9 15.8 11 15.85V18.85C10.9 18.8 10.8 18.76 10.7 18.72C9.39 18.25 7.96 18 6.5 18ZM15.62 4.38C14.9 3.66 14.9 2.52 15.62 1.81C15.67 1.76 15.72 1.71 15.78 1.67C15.84 1.62 15.9 1.58 15.97 1.55C16.03 1.51 16.09 1.49 16.15 1.47C16.22 1.45 16.28 1.44 16.34 1.44C16.41 1.44 16.47 1.45 16.53 1.47C16.59 1.49 16.66 1.51 16.72 1.55C16.78 1.58 16.84 1.62 16.9 1.67C16.96 1.71 17.01 1.76 17.06 1.81C17.11 1.86 17.16 1.91 17.2 1.97C17.25 2.03 17.29 2.09 17.32 2.15C17.36 2.22 17.38 2.28 17.4 2.34C17.42 2.4 17.44 2.47 17.44 2.53C17.44 2.6 17.42 2.66 17.4 2.72C17.38 2.78 17.36 2.85 17.32 2.91C17.29 2.97 17.25 3.03 17.2 3.09C17.16 3.15 17.11 3.2 17.06 3.25C17 3.31 16.96 3.36 16.9 3.4C16.84 3.44 16.78 3.48 16.72 3.51C16.66 3.55 16.59 3.57 16.53 3.59C16.47 3.61 16.41 3.62 16.34 3.62C16.28 3.62 16.22 3.61 16.15 3.59C16.09 3.57 16.03 3.55 15.97 3.51C15.9 3.48 15.84 3.44 15.78 3.4C15.72 3.36 15.67 3.31 15.62 3.25L15.62 4.38ZM11.54 5.33L14.18 7.97L17.66 4.5C17.97 4.18 18.47 4.18 18.79 4.5C19.1 4.82 19.1 5.32 18.79 5.64L14.89 9.53C14.57 9.84 14.07 9.84 13.76 9.53L10.47 6.24C10.16 5.92 10.16 5.42 10.47 5.11C10.79 4.79 11.21 4.79 11.53 5.11L11.54 5.33Z" fill="currentColor"/>
            </svg>
          </div>
          <div className="absolute -top-8 -right-8 hummingbird-glow">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-secondary-blue">
              <path d="M5 9L2 12L5 15M5 15L8 12L5 9M5 9V15M12 9L19 9C20.1046 9 21 9.89543 21 11V15C21 16.1046 20.1046 17 19 17H12V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="absolute -bottom-4 -left-4 cross-glow">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-secondary-pink">
              <path d="M18 6L6 18M18 18L6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
