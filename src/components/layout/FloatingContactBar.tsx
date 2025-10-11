'use client';

import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { ZaloIcon } from "@/components/icons/ZaloIcon";
import { KakaoTalkIcon } from "@/components/icons/KakaoTalkIcon";
import { WechatIcon } from "@/components/icons/WechatIcon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const contactLinks = [
  {
    name: 'WeChat',
    icon: <WechatIcon className="w-8 h-8" />,
    href: 'weixin://',
    bgColor: 'bg-green-500',
  },
  {
    name: 'WhatsApp',
    icon: <WhatsAppIcon className="w-8 h-8" />,
    href: 'https://wa.me/',
    bgColor: 'bg-green-500',
  },
  {
    name: 'Telegram',
    icon: <TelegramIcon className="w-8 h-8" />,
    href: 'https://t.me/',
    bgColor: 'bg-blue-400',
  },
  {
    name: 'KakaoTalk',
    icon: <KakaoTalkIcon className="w-8 h-8" />,
    href: 'kakaotalk://',
    bgColor: 'bg-yellow-400',
  },
  {
    name: 'Zalo',
    icon: <ZaloIcon className="w-8 h-8" />,
    href: 'https://zalo.me/',
    bgColor: 'bg-blue-500',
  },
];

export function FloatingContactBar() {
  return (
    <TooltipProvider>
      <div className="fixed right-2 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        {contactLinks.map((link) => (
          <Tooltip key={link.name}>
            <TooltipTrigger asChild>
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg hover:scale-110 transition-transform ${link.bgColor}`}
              >
                  {link.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>{link.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
