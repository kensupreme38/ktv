'use client';
import { Globe, Mic, Music, Radio, GlassWater, Beer, Building, Martini, Utensils, Home } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from '@/lib/utils';

interface CountrySelectorProps {
  selectedCountry: string;
  onCountryChange: (country: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CountrySelector = ({ 
  selectedCountry, 
  onCountryChange,
  selectedCategory,
  onCategoryChange
}: CountrySelectorProps) => {

  const countries = [
    { id: 'all', name: 'All Countries', flag: '🌏' },
    { id: 'Singapore', name: 'Singapore', flag: '🇸🇬' },
    { id: 'Vietnam', name: 'Vietnam', flag: '🇻🇳' },
    { id: 'Thailand', name: 'Thailand', flag: '🇹🇭' },
    { id: 'Malaysia', name: 'Malaysia', flag: '🇲🇾' },
    { id: 'Cambodia', name: 'Cambodia', flag: '🇰🇭' },
    { id: 'Indonesia', name: 'Indonesia', flag: '🇮🇩' },
    { id: 'Japan', name: 'Japan', flag: '🇯🇵' },
    { id: 'Macao', name: 'Macao', flag: '🇲🇴' },
    { id: 'Philippines', name: 'Philippines', flag: '🇵🇭' },
    { id: 'South Korea', name: 'South Korea', flag: '🇰🇷' },
    { id: 'Taiwan', name: 'Taiwan', flag: '🇹🇼' },
  ];

  const categories = [
    { id: 'all', name: 'Tất cả', icon: Music },
    { id: 'Karaoke', name: 'Karaoke', icon: Mic },
    { id: 'Bar', name: 'Bar', icon: GlassWater },
    { id: 'Club', name: 'Club', icon: Radio },
    { id: 'Lounge', name: 'Lounge', icon: Home },
    { id: 'Pub', name: 'Pub', icon: Beer },
    { id: 'Beer Club', name: 'Beer Club', icon: Beer },
    { id: 'Sky Bar', name: 'Sky Bar', icon: Building },
    { id: 'Cocktail Bar', name: 'Cocktail Bar', icon: Martini },
    { id: 'Gastrobar', name: 'Gastrobar', icon: Utensils },
    { id: 'Nhà hàng', name: 'Nhà hàng', icon: Utensils },
  ];

  return (
    <section className="py-8 border-b border-border/40">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Countries */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Globe className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Select Country</h2>
            </div>
            <Select value={selectedCountry} onValueChange={onCountryChange}>
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country.id} value={country.id}>
                    <div className="flex items-center gap-2">
                      <span className={cn(country.id === 'all' && 'grayscale')}>{country.flag}</span>
                      <span>{country.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Music className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Entertainment Type</h2>
            </div>
            <Select value={selectedCategory} onValueChange={onCategoryChange}>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                        <SelectItem key={category.id} value={category.id}>
                            <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4" />
                                <span>{category.name}</span>
                            </div>
                        </SelectItem>
                        );
                    })}
                </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </section>
  );
};
