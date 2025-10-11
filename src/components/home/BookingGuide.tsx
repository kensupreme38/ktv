'use client';

import { MapPin, Phone, Headset, Check, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: MapPin,
    title: "CHỌN ĐỊA ĐIỂM",
    description: "Hàng ngàn địa điểm ưu đãi",
    number: 1,
  },
  {
    isDouble: true,
    options: [
      {
        icon: Phone,
        title: "GỌI ĐẶT CHỖ",
        description: "0868.460.008",
      },
      {
        icon: Headset,
        title: "ĐẶT CHỖ ONLINE",
        description: "Truy cập Website",
        link: "https://www.9life.com.vn"
      }
    ],
    number: 2,
  },
  {
    icon: Check,
    title: "XÁC NHẬN",
    description: "Xác nhận từ tổng đài viên 9LIFE",
    number: 3,
  },
  {
    icon: Sparkles,
    title: "TRẢI NGHIỆM",
    description: "Trải nghiệm dịch vụ",
    number: 4,
  },
];

const StepIcon = ({ icon: Icon, isDouble }: { icon: React.ElementType, isDouble?: boolean }) => (
  <div className="relative mb-4">
    <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-neon-blue to-neon-pink shadow-lg neon-glow animate-float`}>
      <Icon className="h-10 w-10 text-white" />
    </div>
  </div>
);

export const BookingGuide = () => {
  return (
    <section className="py-16 bg-secondary/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Hướng dẫn đặt chỗ</h2>
          <p className="text-muted-foreground">
            Xem chi tiết hướng dẫn <Link href="#" className="text-primary hover:underline">tại đây</Link>
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-start gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {step.isDouble ? (
                  <div className="flex items-center justify-center gap-4">
                    <div className="flex-1 text-center">
                      <StepIcon icon={step.options![0].icon} />
                      <h3 className="text-lg font-bold text-primary">{step.options![0].title}</h3>
                      <p className="text-muted-foreground mt-1">{step.options![0].description}</p>
                    </div>
                    <span className="text-muted-foreground font-bold my-auto">Hoặc</span>
                    <div className="flex-1 text-center">
                      <StepIcon icon={step.options![1].icon} />
                      <h3 className="text-lg font-bold text-primary">{step.options![1].title}</h3>
                      <Link href={step.options![1].link || '#'} target="_blank" rel="noopener noreferrer">
                         <p className="text-muted-foreground mt-1 hover:text-primary transition-colors">{step.options![1].description}</p>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <StepIcon icon={step.icon!} />
                    <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                    <p className="text-muted-foreground mt-1">{step.description}</p>
                  </>
                )}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-background font-bold text-primary">
                  {step.number}
                </div>
                 {index < steps.length - 1 && (
                   <ArrowRight className="absolute top-10 right-[-2.5rem] h-8 w-8 text-border hidden lg:block" />
                 )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
