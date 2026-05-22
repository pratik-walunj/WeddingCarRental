import React from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  HelpCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const HelpCenter = () => {
  const faqs = [
    {
      question: 'How do I book a luxury wedding car?',
      answer:
        'You can book directly through our website, WhatsApp, or by contacting our support team for personalized assistance.',
    },
    {
      question: 'Do you provide decorated wedding cars?',
      answer:
        'Yes, we provide customized floral decoration options to match your wedding theme and preferences.',
    },
    {
      question: 'Can I schedule a booking in advance?',
      answer:
        'Absolutely. We recommend booking early to ensure vehicle availability for your special date.',
    },
    {
      question: 'What happens if my event timing changes?',
      answer:
        'Please inform our team as early as possible. Additional waiting or timing charges may apply depending on the delay.',
    },
    {
      question: 'Do your vehicles come with drivers?',
      answer:
        'Yes, all our luxury vehicles are provided with professional and experienced chauffeurs.',
    },
  ];

  return (
    <div className="bg-[#FDF8F5] min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-[#4A2016] font-serif text-5xl md:text-7xl mb-6">
            Help <span className="italic font-light">Center</span>
          </h1>

          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#A6715B]"></div>

            <p className="text-[#4A2016] font-semibold tracking-[0.4em] text-xs md:text-sm uppercase">
              Support & Assistance
            </p>

            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#A6715B]"></div>
          </div>

          <p className="text-[#4A2016]/70 text-lg max-w-3xl mx-auto leading-relaxed">
            We are here to assist you with bookings, vehicle information,
            support requests, and all your luxury travel queries.
          </p>
        </div>

        {/* Support Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-[#A6715B]/10 hover:-translate-y-2 transition-all duration-500">
            <div className="bg-[#A6715B]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Phone className="text-[#A6715B]" size={32} />
            </div>

            <h3 className="text-2xl font-serif text-[#4A2016] mb-3">
              Call Support
            </h3>

            <p className="text-[#4A2016]/70 leading-relaxed">
              Contact our support team for instant booking assistance and event coordination.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-[#A6715B]/10 hover:-translate-y-2 transition-all duration-500">
            <div className="bg-[#A6715B]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <MessageCircle className="text-[#A6715B]" size={32} />
            </div>

            <h3 className="text-2xl font-serif text-[#4A2016] mb-3">
              WhatsApp Help
            </h3>

            <p className="text-[#4A2016]/70 leading-relaxed">
              Connect with our team on WhatsApp for quick responses and live support.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-[#A6715B]/10 hover:-translate-y-2 transition-all duration-500">
            <div className="bg-[#A6715B]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Mail className="text-[#A6715B]" size={32} />
            </div>

            <h3 className="text-2xl font-serif text-[#4A2016] mb-3">
              Email Assistance
            </h3>

            <p className="text-[#4A2016]/70 leading-relaxed">
              Send us your booking details or support requests through email anytime.
            </p>
          </div>

        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-[#A6715B]/10 p-8 md:p-14 mb-20">

          <div className="text-center mb-14">
            <HelpCircle
              className="text-[#A6715B] mx-auto mb-4"
              size={48}
              strokeWidth={1.5}
            />

            <h2 className="text-4xl font-serif text-[#4A2016] mb-4">
              Frequently Asked Questions
            </h2>

            <p className="text-[#4A2016]/70 text-lg">
              Find quick answers to the most common questions.
            </p>
          </div>

          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-[#A6715B]/10 pb-6"
              >
                <h3 className="text-2xl font-serif text-[#4A2016] mb-3">
                  {faq.question}
                </h3>

                <p className="text-[#4A2016]/70 leading-relaxed text-lg">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Extra Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-[#4A2016] rounded-[2.5rem] p-10 text-white shadow-xl">
            <Clock className="mb-6" size={42} strokeWidth={1.5} />

            <h3 className="text-3xl font-serif mb-4">
              Support Availability
            </h3>

            <p className="text-white/80 text-lg leading-relaxed">
              Our customer support team is available to help you with bookings,
              schedule changes, and vehicle inquiries throughout the week.
            </p>
          </div>

          <div className="bg-[#A6715B] rounded-[2.5rem] p-10 text-white shadow-xl">
            <ShieldCheck className="mb-6" size={42} strokeWidth={1.5} />

            <h3 className="text-3xl font-serif mb-4">
              Trusted Luxury Service
            </h3>

            <p className="text-white/80 text-lg leading-relaxed">
              We ensure professional service, secure bookings, and premium
              customer care for every special occasion.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HelpCenter;