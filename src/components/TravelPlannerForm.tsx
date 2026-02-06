import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Calendar, Users, Wallet, Plane, MapIcon, User, Phone, Mail } from "lucide-react";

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

interface TravelPlannerFormProps {
  // No props needed now
}

export const TravelPlannerForm = ({}: TravelPlannerFormProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<TravelFormData>({
    personalDetails: {
      firstName: "",
      lastName: "",
      phone: "",
      email: ""
    },
    currentCity: "",
    destination: "",
    startDate: "",
    endDate: "",
    duration: "",
    budget: "",
    travelers: { adults: 1, children: 0, elderly: 0 },
    transport: "",
    accommodation: "",
    foodPreference: "",
    activities: [],
    pace: "",
    specialRequirements: ""
  });

  // Auto-calculate duration when dates change
  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);
      const diffTime = endDate.getTime() - startDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 0) {
        setFormData(prev => ({ ...prev, duration: diffDays.toString() }));
      }
    }
  }, [formData.startDate, formData.endDate]);

  const activityOptions = [
    "Adventure", "Relaxation", "Historical Sites", "Nightlife", "Shopping",
    "Cultural Experiences", "Nature", "Beaches", "Mountains", "Festivals",
    "Photography", "Family-friendly", "Solo-friendly", "Romantic", "Honeymoon"
  ];

  const handleActivityChange = (activity: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      activities: checked 
        ? [...prev.activities, activity]
        : prev.activities.filter(a => a !== activity)
    }));
  };

  const sendToWebhook = async (data: TravelFormData) => {
    try {
      const response = await fetch('https://adarshpandey2503.app.n8n.cloud/webhook/921c1a8e-9184-4ac8-97ed-e31a97e442ec', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error(`Webhook request failed: ${response.status}`);
      }
      
      console.log('Data sent to webhook successfully');
    } catch (error) {
      console.error('Error sending data to webhook:', error);
      // Continue with form submission even if webhook fails
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send data to webhook
    await sendToWebhook(formData);
    
    // Show thank you message
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-4xl mx-auto shadow-[var(--shadow-travel)] border-0 bg-white/95 backdrop-blur-sm">
        <CardContent className="text-center py-16">
          <div className="text-6xl mb-6">✈️</div>
          <h2 className="text-3xl font-bold text-[hsl(var(--travel-ocean))] mb-4">
            Thank You for Creating Itinerary with Us!
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We're working on your personalized travel itinerary. You'll receive it at your provided email address soon.
          </p>
          <div className="text-[hsl(var(--travel-coral))] text-lg font-semibold">
            Happy Travels! 🌍
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-[var(--shadow-travel)] border-0 bg-white/95 backdrop-blur-sm">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-3xl font-bold text-[hsl(var(--travel-ocean))]">
          Plan Your Perfect Journey
        </CardTitle>
        <p className="text-muted-foreground text-lg">Tell us about your dream trip and we'll create a personalized itinerary</p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <User className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold text-[hsl(var(--travel-ocean))]">Personal Details</h3>
            </div>
            <p className="text-muted-foreground mb-6">Your itinerary will be sent to these details</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="flex items-center gap-2 text-base font-medium">
                  <User className="h-4 w-4 text-primary" />
                  First Name
                </Label>
                <Input
                  id="firstName"
                  placeholder="Enter your first name"
                  value={formData.personalDetails.firstName}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    personalDetails: { ...prev.personalDetails, firstName: e.target.value }
                  }))}
                  className="h-12"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-base font-medium">Last Name</Label>
                <Input
                  id="lastName"
                  placeholder="Enter your last name"
                  value={formData.personalDetails.lastName}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    personalDetails: { ...prev.personalDetails, lastName: e.target.value }
                  }))}
                  className="h-12"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 text-base font-medium">
                  <Phone className="h-4 w-4 text-primary" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.personalDetails.phone}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    personalDetails: { ...prev.personalDetails, phone: e.target.value }
                  }))}
                  className="h-12"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2 text-base font-medium">
                  <Mail className="h-4 w-4 text-primary" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.personalDetails.email}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    personalDetails: { ...prev.personalDetails, email: e.target.value }
                  }))}
                  className="h-12"
                  required
                />
              </div>
            </div>
          </div>

          {/* Location & Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="currentCity" className="flex items-center gap-2 text-base font-medium">
                <MapPin className="h-4 w-4 text-primary" />
                Current City
              </Label>
              <Input
                id="currentCity"
                placeholder="e.g., New York"
                value={formData.currentCity}
                onChange={(e) => setFormData(prev => ({ ...prev, currentCity: e.target.value }))}
                className="h-12"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="destination" className="flex items-center gap-2 text-base font-medium">
                <MapIcon className="h-4 w-4 text-primary" />
                Destination
              </Label>
              <Input
                id="destination"
                placeholder="e.g., Paris, France"
                value={formData.destination}
                onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                className="h-12"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="flex items-center gap-2 text-base font-medium">
                <Calendar className="h-4 w-4 text-primary" />
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                className="h-12"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-base font-medium">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                className="h-12"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="duration" className="text-base font-medium">Duration (days)</Label>
              <Input
                id="duration"
                type="number"
                placeholder="7"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                className="h-12"
                required
              />
            </div>
          </div>

          {/* Budget & Travelers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Wallet className="h-4 w-4 text-primary" />
                Budget
              </Label>
              <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select your budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Budget-Friendly ($)</SelectItem>
                  <SelectItem value="medium">Mid-Range ($$)</SelectItem>
                  <SelectItem value="luxury">Luxury ($$$)</SelectItem>
                  <SelectItem value="custom">Custom Amount</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Users className="h-4 w-4 text-primary" />
                Travelers
              </Label>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <Label htmlFor="adults" className="text-sm text-muted-foreground">Adults</Label>
                  <Input
                    id="adults"
                    type="number"
                    min="1"
                    step="1"
                    value={formData.travelers.adults}
                    onChange={(e) => {
                      const value = parseInt(e.target.value) || 1;
                      const validValue = value < 1 ? 1 : value;
                      setFormData(prev => ({ 
                        ...prev, 
                        travelers: { ...prev.travelers, adults: validValue }
                      }));
                    }}
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="children" className="text-sm text-muted-foreground">Children</Label>
                  <Input
                    id="children"
                    type="number"
                    min="0"
                    value={formData.travelers.children}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      travelers: { ...prev.travelers, children: parseInt(e.target.value) || 0 }
                    }))}
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="elderly" className="text-sm text-muted-foreground">Elderly</Label>
                  <Input
                    id="elderly"
                    type="number"
                    min="0"
                    value={formData.travelers.elderly}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      travelers: { ...prev.travelers, elderly: parseInt(e.target.value) || 0 }
                    }))}
                    className="h-10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Transport & Accommodation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Plane className="h-4 w-4 text-primary" />
                Preferred Transport
              </Label>
              <Select value={formData.transport} onValueChange={(value) => setFormData(prev => ({ ...prev, transport: value }))}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choose transport mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flight">Flight</SelectItem>
                  <SelectItem value="train">Train</SelectItem>
                  <SelectItem value="bus">Bus</SelectItem>
                  <SelectItem value="car">Car</SelectItem>
                  <SelectItem value="bike">Bike</SelectItem>
                  <SelectItem value="cruise">Cruise</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="text-base font-medium">Accommodation</Label>
              <Select value={formData.accommodation} onValueChange={(value) => setFormData(prev => ({ ...prev, accommodation: value }))}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choose accommodation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget-hotel">Budget Hotel</SelectItem>
                  <SelectItem value="mid-range">Mid-Range Hotel</SelectItem>
                  <SelectItem value="luxury">Luxury Hotel</SelectItem>
                  <SelectItem value="hostel">Hostel</SelectItem>
                  <SelectItem value="airbnb">Airbnb</SelectItem>
                  <SelectItem value="resort">Resort</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Food & Pace */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-base font-medium">Food Preferences</Label>
              <Select value={formData.foodPreference} onValueChange={(value) => setFormData(prev => ({ ...prev, foodPreference: value }))}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select food preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                  <SelectItem value="street-food">Street Food</SelectItem>
                  <SelectItem value="fine-dining">Fine Dining</SelectItem>
                  <SelectItem value="mix">Mix of Everything</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="text-base font-medium">Pace of Travel</Label>
              <Select value={formData.pace} onValueChange={(value) => setFormData(prev => ({ ...prev, pace: value }))}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choose your travel pace" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relaxed">Relaxed</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="fast-paced">Fast-Paced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Activities */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Activities & Interests</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {activityOptions.map((activity) => (
                <div key={activity} className="flex items-center space-x-2">
                  <Checkbox
                    id={activity}
                    checked={formData.activities.includes(activity)}
                    onCheckedChange={(checked) => handleActivityChange(activity, checked as boolean)}
                  />
                  <Label htmlFor={activity} className="text-sm font-normal cursor-pointer">
                    {activity}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Special Requirements */}
          <div className="space-y-2">
            <Label htmlFor="specialRequirements" className="text-base font-medium">
              Special Requirements (Optional)
            </Label>
            <Textarea
              id="specialRequirements"
              placeholder="Any special needs, accessibility requirements, or specific requests..."
              value={formData.specialRequirements}
              onChange={(e) => setFormData(prev => ({ ...prev, specialRequirements: e.target.value }))}
              className="min-h-[100px]"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-semibold bg-[hsl(var(--travel-coral))] hover:bg-[hsl(var(--travel-coral))]/90 hover:shadow-[var(--shadow-travel)] transition-[var(--transition-travel)] text-white border-0 relative overflow-hidden group"
            size="lg"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Create My Amazing Itinerary 
              <span className="text-xl">✈️</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--travel-coral))] to-[hsl(var(--travel-sunset))] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};