'use client';

import { MapPin, Phone, Headset, Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: MapPin,
    title: "CHOOSE A VENUE",
    description: "Thousands of discounted venues",
  },
  {
    isDouble: true,
    options: [
      {
        icon: Phone,
        title: "BOOK BY PHONE",
        description: "0868.460.008",
      },
      {
        icon: Headset,
        title: "BOOK ONLINE",
        description: "Visit Website",
        link: "https://www.9life.com.vn"
      }
    ]
  },
  {
    icon: Check,
    title: "CONFIRMATION",
    description: "Confirmation from Asia Night Life.SG operator",
  },
  {
    icon: Sparkles,
    title: "EXPERIENCE",
    description: "Experience the service",
  },
];

const StepIcon = ({ icon: Icon }: { icon: React.ElementType }) => (
  <div className="relative mb-4">
    <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-neon-blue to-neon-pink shadow-lg neon-glow animate-float`}>
      <Icon className="h-10 w-10 text-white" />
    </div>
  </div>
);

const StepCard = ({ number, title, description, icon: Icon }: {number: number; title: string; description: string; icon: React.ElementType}) => (
  <div className="relative flex flex-col items-center text-center">
    <StepIcon icon={Icon} />
    <h3 className="text-lg font-bold text-primary">{title}</h3>
    <p className="text-muted-foreground mt-1 text-sm">{description}</p>
    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-background font-bold text-primary">
      {number}
    </div>
  </div>
)

export const BookingGuide = () => {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Booking Guide</h2>
          <p className="text-muted-foreground">
            See detailed guide <Link href="#" className="text-primary hover:underline">here</Link>
          </p>
        </div>

        <div className="hidden lg:flex items-start justify-between relative">
           <StepCard number={1} title={steps[0].title} description={steps[0].description} icon={steps[0].icon!} />
           
           <div className="flex-1 border-t-2 border-dashed border-border mt-12 mx-4"></div>

           <div className="relative flex flex-col items-center text-center">
              <div className="flex items-start justify-center gap-8">
                <div>
                  <StepIcon icon={steps[1].options![0].icon} />
                  <h3 className="text-lg font-bold text-primary">{steps[1].options![0].title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{steps[1].options![0].description}</p>
                </div>
                <span className="text-muted-foreground font-bold mt-10">Or</span>
                <div>
                  <StepIcon icon={steps[1].options![1].icon} />
                  <h3 className="text-lg font-bold text-primary">{steps[1].options![1].title}</h3>
                  <Link href={steps[1].options![1].link || '#'} target="_blank" rel="noopener noreferrer">
                      <p className="text-muted-foreground mt-1 hover:text-primary transition-colors text-sm">{steps[1].options![1].description}</p>
                  </Link>
                </div>
              </div>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-background font-bold text-primary">
                2
              </div>
           </div>

           <div className="flex-1 border-t-2 border-dashed border-border mt-12 mx-4"></div>

           <StepCard number={3} title={steps[2].title} description={steps[2].description} icon={steps[2].icon!} />
           
           <div className="flex-1 border-t-2 border-dashed border-border mt-12 mx-4"></div>
           
           <StepCard number={4} title={steps[3].title} description={steps[3].description} icon={steps[3].icon!} />
        </div>
        
        {/* Mobile View */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-y-20 gap-x-8">
          <StepCard number={1} title={steps[0].title} description={steps[0].description} icon={steps[0].icon!} />
          <div className="relative flex flex-col items-center text-center">
              <div className="flex items-start justify-center gap-8">
                <div>
                  <StepIcon icon={steps[1].options![0].icon} />
                  <h3 className="text-lg font-bold text-primary">{steps[1].options![0].title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{steps[1].options![0].description}</p>
                </div>
                <span className="text-muted-foreground font-bold mt-10">Or</span>
                <div>
                  <StepIcon icon={steps[1].options![1].icon} />
                  <h3 className="text-lg font-bold text-primary">{steps[1].options![1].title}</h3>
                  <Link href={steps[1].options![1].link || '#'} target="_blank" rel="noopener noreferrer">
                      <p className="text-muted-foreground mt-1 hover:text-primary transition-colors text-sm">{steps[1].options![1].description}</p>
                  </Link>
                </div>
              </div>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-background font-bold text-primary">
                2
              </div>
           </div>
          <StepCard number={3} title={steps[2].title} description={steps[2].description} icon={steps[2].icon!} />
          <StepCard number={4} title={steps[3].title} description={steps[3].description} icon={steps[3].icon!} />
        </div>

      </div>
    </section>
  );
};
