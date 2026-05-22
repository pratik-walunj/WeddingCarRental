import React from 'react';

const TermsConditions = () => {
  return (
    <div className="bg-[#FDF8F5] min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-[#4A2016] font-serif text-5xl md:text-7xl mb-6">
            Terms & <span className="italic font-light">Conditions</span>
          </h1>

          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#A6715B]"></div>

            <p className="text-[#4A2016] font-semibold tracking-[0.4em] text-xs md:text-sm uppercase">
              Booking & Service Policies
            </p>

            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#A6715B]"></div>
          </div>

          <p className="text-[#4A2016]/70 text-lg max-w-3xl mx-auto leading-relaxed">
            Please read these Terms & Conditions carefully before using our
            luxury wedding car rental services and website.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-14 border border-[#A6715B]/10 space-y-12">

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              1. Booking Confirmation
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              All bookings are subject to availability and are confirmed only
              after receiving the required advance payment and official booking
              confirmation from our team.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              2. Payment Terms
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Customers must complete payments according to the agreed schedule.
              Failure to complete payment may result in cancellation of the
              booking without prior notice.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              3. Cancellation & Refund Policy
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Cancellation requests must be made in advance. Refund eligibility
              depends on the cancellation timing and booking terms agreed during
              reservation. Processing charges may apply.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              4. Vehicle Usage
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Vehicles must be used responsibly. Customers are expected to avoid
              any activity that may damage the vehicle interior, exterior, or
              overall condition during the service period.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              5. Delays & Timing
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Customers are responsible for providing accurate event schedules
              and pickup details. Additional waiting charges may apply in case
              of excessive delays beyond the agreed booking duration.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              6. Driver & Safety Rules
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              All vehicles are operated by professional drivers. Customers must
              follow safety instructions and maintain respectful behavior during
              the journey.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              7. Service Availability
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We reserve the right to substitute vehicles with similar luxury
              models in case of unexpected technical issues, emergencies, or
              unavoidable circumstances.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              8. Website Usage
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              Users agree not to misuse the website, attempt unauthorized
              access, or engage in activities that may disrupt website
              functionality or security.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              9. Limitation of Liability
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We are not responsible for delays or service interruptions caused
              by traffic, weather conditions, road closures, government
              restrictions, or unforeseen events beyond our control.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              10. Changes to Terms
            </h2>

            <p className="text-[#4A2016]/70 leading-relaxed text-lg">
              We may update these Terms & Conditions at any time. Updated terms
              will be published on this page and become effective immediately
              after posting.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-[#F8F1ED] rounded-3xl p-8 border border-[#A6715B]/10">
            <h2 className="text-3xl font-serif text-[#4A2016] mb-4">
              Contact Information
            </h2>

            <p className="text-[#4A2016]/70 text-lg leading-relaxed">
              If you have any questions regarding these Terms & Conditions,
              please contact our support team for further assistance.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TermsConditions;