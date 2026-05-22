import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-[#FDF8F5] min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-[#4A2016] font-serif text-5xl md:text-7xl mb-6">
            Privacy <span className="italic font-light">Policy</span>
          </h1>

          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#A6715B]"></div>

            <p className="text-[#4A2016] font-semibold tracking-[0.4em] text-xs md:text-sm uppercase">
              Your Privacy Matters
            </p>

            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#A6715B]"></div>
          </div>

          <p className="text-[#4A2016]/70 text-lg max-w-3xl mx-auto leading-relaxed">
            We value your trust and are committed to protecting your personal
            information while providing a luxurious and secure booking experience.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-14 border border-[#A6715B]/10 space-y-12">

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              1. Information We Collect
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We may collect personal information such as your name, phone
              number, email address, booking details, event location, and
              payment information when you use our services or contact us.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              2. How We Use Your Information
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Your information is used to process bookings, improve our
              services, provide customer support, send updates regarding your
              reservation, and enhance your overall experience with our luxury
              transportation services.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              3. Payment Security
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We implement secure payment systems and industry-standard security
              measures to protect your payment and personal data from
              unauthorized access.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              4. Cookies & Website Analytics
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Our website may use cookies and analytics tools to improve user
              experience, analyze website traffic, and optimize performance.
              You may choose to disable cookies through your browser settings.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              5. Third-Party Services
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We may use trusted third-party services for payment processing,
              communication, or analytics. These providers are required to keep
              your information secure and confidential.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              6. Data Protection
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We take appropriate technical and organizational measures to
              safeguard your personal information against unauthorized access,
              misuse, or disclosure.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              7. Your Rights
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              You may request access, correction, or deletion of your personal
              information by contacting us directly through our support channels.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              8. Policy Updates
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with the updated effective date.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-[#F8F1ED] rounded-3xl p-8 border border-[#A6715B]/10">
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              Contact Us
            </h2>

            <p className="text-[#4A2016]/70 text-lg leading-relaxed">
              If you have any questions regarding this Privacy Policy or your
              personal information, please contact our support team for
              assistance.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;