import { useState } from "react";
import { TravelPlannerForm } from "@/components/TravelPlannerForm";
import { TravelItinerary } from "@/components/TravelItinerary";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Globe, Route } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

interface TravelFormData {
  personalDetails: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
  };
  currentCity: string;
  destination: string;
  startDate: string;
  endDate: string;
  duration: string;
  budget: string;
  travelers: {
    adults: number;
    children: number;
    elderly: number;
  };
  transport: string;
  accommodation: string;
  foodPreference: string;
  activities: string[];
  pace: string;
  specialRequirements: string;
}

const Index = () => {
  const [step, setStep] = useState<'planning' | 'itinerary'>('planning');
  const [travelData, setTravelData] = useState<TravelFormData | null>(null);

  // Mock itinerary data - in real app this would come from AI generation
  const mockItinerary = [
    {
      day: 1,
      date: "March 15, 2024",
      title: "Arrival & City Introduction",
      activities: [
        {
          time: "10:00 AM",
          activity: "Airport Pickup & Hotel Check-in",
          location: "Charles de Gaulle Airport",
          description: "Private transfer to your hotel in the heart of Paris",
          type: "transport" as const
        },
        {
          time: "2:00 PM",
          activity: "Lunch at Local Bistro",
          location: "Le Comptoir du 7ème",
          description: "Authentic French cuisine in a charming neighborhood bistro",
          type: "meal" as const
        },
        {
          time: "4:00 PM",
          activity: "Seine River Cruise",
          location: "Pont Neuf",
          description: "Scenic boat tour along the Seine with iconic landmark views",
          type: "attraction" as const
        }
      ]
    },
    {
      day: 2,
      date: "March 16, 2024", 
      title: "Historic Paris Explorer",
      activities: [
        {
          time: "9:00 AM",
          activity: "Louvre Museum Visit",
          location: "Louvre Museum",
          description: "Skip-the-line access to world's most famous art collection",
          type: "attraction" as const
        },
        {
          time: "12:30 PM",
          activity: "Café Lunch",
          location: "Café de Flore",
          description: "Historic café experience in Saint-Germain-des-Prés",
          type: "meal" as const
        },
        {
          time: "3:00 PM",
          activity: "Eiffel Tower & Trocadéro",
          location: "Champ de Mars",
          description: "Iconic tower visit with panoramic city views",
          type: "attraction" as const
        }
      ]
    }
  ];

  const handleFormSubmit = (data: TravelFormData) => {
    setTravelData(data);
    setStep('itinerary');
  };

  const handleBackToPlanning = () => {
    setStep('planning');
  };

  if (step === 'itinerary' && travelData) {
    return (
      <div className="min-h-screen bg-[var(--gradient-ocean)] py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Button 
            onClick={handleBackToPlanning}
            variant="secondary"
            className="mb-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Planning
          </Button>
          <TravelItinerary 
            destination={travelData.destination}
            duration={travelData.duration}
            itinerary={mockItinerary}
          />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Compass className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Trip<span className="text-[hsl(var(--travel-coral))]">Wise</span> AI
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Your intelligent travel companion that creates personalized itineraries tailored to your dreams, budget, and style
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => document.getElementById('planning-form')?.scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              className="h-14 px-8 text-lg font-semibold bg-[hsl(var(--travel-coral))] hover:bg-[hsl(var(--travel-coral))] hover:shadow-[var(--shadow-travel)] transition-[var(--transition-travel)] border-0 text-white"
            >
              Start Planning Your Journey
            </Button>
          </div>
          
          <div className="flex justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <span>Global Destinations</span>
            </div>
            <div className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              <span>Smart Routing</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Form Section */}
      <section id="planning-form" className="py-16 px-4 bg-gradient-to-br from-[hsl(var(--travel-ocean))] to-[hsl(var(--travel-coral))] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Let's Plan Your Adventure</h2>
            <p className="text-xl text-white/95 max-w-2xl mx-auto drop-shadow-md">
              Share your travel preferences and let our AI create the perfect itinerary just for you
            </p>
          </div>
          
          <TravelPlannerForm />
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose TripWise AI?</h2>
            <p className="text-lg text-muted-foreground">
              Intelligent travel planning made simple and personalized
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Compass className="h-8 w-8" />,
                title: "AI-Powered Recommendations",
                description: "Our advanced AI analyzes millions of travel data points to suggest the perfect experiences for you."
              },
              {
                icon: <Globe className="h-8 w-8" />,
                title: "Global Coverage",
                description: "From hidden gems to world-famous attractions, discover amazing destinations worldwide."
              },
              {
                icon: <Route className="h-8 w-8" />,
                title: "Smart Itineraries",
                description: "Optimized routes, perfect timing, and seamless travel experiences crafted just for you."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg bg-card shadow-[var(--shadow-card)] border-0">
                <div className="flex justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
