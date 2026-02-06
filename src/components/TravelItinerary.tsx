import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Utensils, 
  Camera,
  Star,
  Download,
  Share2
} from "lucide-react";

interface ItineraryDay {
  day: number;
  date: string;
  title: string;
  activities: {
    time: string;
    activity: string;
    location: string;
    description: string;
    type: "attraction" | "meal" | "transport" | "accommodation";
  }[];
}

interface TravelItineraryProps {
  destination: string;
  duration: string;
  itinerary: ItineraryDay[];
}

export const TravelItinerary = ({ destination, duration, itinerary }: TravelItineraryProps) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "attraction":
        return <Camera className="h-4 w-4" />;
      case "meal":
        return <Utensils className="h-4 w-4" />;
      case "transport":
        return <MapPin className="h-4 w-4" />;
      default:
        return <Star className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "attraction":
        return "bg-primary/10 text-primary border-primary/20";
      case "meal":
        return "bg-accent/20 text-accent-foreground border-accent/30";
      case "transport":
        return "bg-secondary text-secondary-foreground border-secondary";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className="shadow-[var(--shadow-card)] border-0 bg-[var(--gradient-hero)] text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">
            Your {destination} Adventure
          </CardTitle>
          <p className="text-lg opacity-90">
            {duration} days of unforgettable experiences
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Button variant="secondary" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="secondary" size="sm" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share Itinerary
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Daily Itinerary */}
      <div className="space-y-6">
        {itinerary.map((day) => (
          <Card key={day.day} className="shadow-[var(--shadow-card)] border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--gradient-hero)] flex items-center justify-center text-white font-bold">
                    {day.day}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{day.title}</CardTitle>
                    <p className="text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {day.date}
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {day.activities.map((activity, index) => (
                  <div key={index} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-border/50">
                    <div className="flex-shrink-0">
                      <Badge className={`gap-1 ${getActivityColor(activity.type)}`}>
                        {getActivityIcon(activity.type)}
                        {activity.time}
                      </Badge>
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">{activity.activity}</h4>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {activity.location}
                          </p>
                        </div>
                        <Clock className="h-4 w-4 text-muted-foreground mt-1" />
                      </div>
                      <p className="text-sm text-foreground/80">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Footer */}
      <Card className="shadow-[var(--shadow-card)] border-0 bg-accent/10 border-accent/20">
        <CardContent className="pt-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Ready for your adventure?</h3>
          <p className="text-muted-foreground mb-4">
            Your personalized itinerary is ready! Save it, share it, or customize it further.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-[var(--gradient-hero)] hover:shadow-[var(--shadow-travel)] transition-[var(--transition-travel)]">
              Book Your Trip
            </Button>
            <Button variant="outline">
              Modify Itinerary
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};