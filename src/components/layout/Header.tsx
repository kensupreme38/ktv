import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  MessageCircle, 
  Instagram, 
  Music, 
  Facebook, 
  Send,
  Search,
  Youtube
} from "lucide-react";
import Image from "next/image";
import { Input } from "../ui/input";
import { useState, useEffect } from "react";

interface HeaderProps {
    searchQuery?: string;
    onSearchChange?: (query: string) => void;
}

export const Header = ({ searchQuery, onSearchChange }: HeaderProps) => {
  const [inputValue, setInputValue] = useState(searchQuery);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearchChange) {
      onSearchChange(inputValue || '');
    }
  };

  const socialLinks = [
    { icon: MessageCircle, href: "https://wa.me/", label: "WhatsApp" },
    { icon: Instagram, href: "https://www.instagram.com/asianightlife.sg?igsh=MWZzdjUzN21uZG00Yg==", label: "Instagram" },
    { icon: 'https://img.icons8.com/ios-filled/50/ffffff/tiktok--v1.png', href: "https://www.tiktok.com/@asianightlife.sg?_t=ZS-90Sk98gy6Se&_r=1", label: "TikTok" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61581713529692&mibextid=ZbWKwL", label: "Facebook" },
    { icon: Send, href: "https://t.me/asianightlifesg", label: "Telegram" },
    { icon: Youtube, href: "https://www.youtube.com/@anlasianightlife", label: "YouTube" }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-10 w-10 rounded bg-gradient-primary flex items-center justify-center">
              <Image
                src="https://drive.google.com/uc?export=view&id=1C55Ml5hc3-BvzEo2S5zwkgMyuTViR2Tt"
                alt="NightLife Logo"
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
            <span className="font-bold text-2xl gradient-text">NightLife</span>
          </Link>
        </div>

        {/* Search Bar */}
        {onSearchChange && (
             <div className="relative flex-1 max-w-lg mx-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search for venues, areas..."
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    className="pl-10 h-10 bg-background/60 backdrop-blur-sm border-border/40 focus:border-primary"
                />
            </div>
        )}

        {/* Social Links */}
        <div className="hidden md:flex items-center space-x-1">
          {socialLinks.map((social) => (
            <Button
              key={social.label}
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 hover:bg-secondary hover-glow"
              asChild
            >
              <a 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {typeof social.icon === 'string' ? (
                  <Image src={social.icon} alt={social.label} width={16} height={16} />
                ) : (
                  <social.icon className="h-4 w-4" />
                )}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};
