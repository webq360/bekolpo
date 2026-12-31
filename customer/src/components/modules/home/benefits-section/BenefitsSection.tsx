'use client';

import { Truck, ShieldCheck, Wallet, Phone } from 'lucide-react';

interface BenefitItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconColor: string;
  bgColor: string;
}

const BenefitsSection = () => {
  const benefits: BenefitItem[] = [
    {
      icon: <Truck className="w-8 h-8 md:w-10 md:h-10" />,
      title: 'দ্রুত ডেলিভারি',
      description: 'দ্রুত এবং নিরাপদ ডেলিভারি সেবা',
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />,
      title: 'বিনামূল্যে রিটার্ন',
      description: '৭ দিনের মধ্যে সহজ রিটার্ন নীতি',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: <Wallet className="w-8 h-8 md:w-10 md:h-10" />,
      title: 'নমনীয় পেমেন্ট',
      description: 'সব ধরনের পেমেন্ট পদ্ধতি গ্রহণযোগ্য',
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: <Phone className="w-8 h-8 md:w-10 md:h-10" />,
      title: '২৪/৭ সহায়তা',
      description: 'সর্বদা আমরা আছি আপনার সেবায়',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
  ];

  return (
    <section className="w-full">
      <div className="relative bg-gradient-to-r from-orange-50 via-white to-blue-50 rounded-lg md:rounded-2xl p-4 md:p-6 border border-gray-100 overflow-hidden">
        {/* Curved corner decorations */}
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-orange-200 rounded-full opacity-30"></div>
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-blue-200 rounded-full opacity-30"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-stretch justify-between gap-4 md:gap-0 w-full">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col items-center md:items-start gap-2 md:gap-3 flex-1 px-2 md:px-4 py-2 md:py-0 relative"
            >
              {/* Icon Container */}
              <div className={`${benefit.bgColor} ${benefit.iconColor} flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full flex-shrink-0`}>
                {benefit.icon}
              </div>

              {/* Content */}
              <div className="text-center md:text-left">
                <h3 className="font-bold text-gray-900 text-sm md:text-base lg:text-lg mb-1 md:mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Divider - Only on desktop between items */}
              {index < benefits.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-20 bg-gradient-to-b from-orange-300 to-blue-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
