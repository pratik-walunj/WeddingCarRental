// import React from 'react';

// const WhatsAppWidget = () => {
//   const phoneNumber = "919918001088";
//   const message = "Hi! I am looking for a wedding car. Can you help me?";

//   return (
//     <div className="fixed bottom-6 right-24 z-[999] group flex items-center">

//       {/* Tooltip */}
//       <div className="absolute bottom-full mb-3 right-0 bg-[#4A2016] text-white px-4 py-2 rounded-xl text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden md:block border border-[#A6715B]/20">
//         WhatsApp Chat! 🚗
//       </div>

//       {/* WhatsApp Button */}
//       <a
//         href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-300 active:scale-95 relative"
//       >

//         {/* Real WhatsApp SVG */}
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 32 32"
//           className="w-8 h-8 md:w-9 md:h-9 fill-white"
//         >
//           <path d="M19.11 17.2c-.29-.15-1.72-.85-1.99-.95-.27-.1-.47-.15-.67.15-.2.29-.77.95-.94 1.15-.17.2-.35.22-.64.07-.29-.15-1.24-.46-2.36-1.47-.87-.77-1.46-1.72-1.63-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.72-.7 1.97-1.37.24-.67.24-1.24.17-1.37-.07-.12-.27-.2-.56-.35z"/>
//           <path d="M16.02 3C8.83 3 3 8.82 3 16c0 2.54.75 5.02 2.16 7.14L3 29l5.99-2.1A12.94 12.94 0 0016.02 29C23.2 29 29 23.18 29 16S23.2 3 16.02 3zm0 23.67c-2.13 0-4.21-.57-6.03-1.65l-.43-.25-3.56 1.25 1.18-3.47-.28-.45A10.63 10.63 0 015.33 16c0-5.89 4.8-10.69 10.69-10.69 2.85 0 5.53 1.11 7.54 3.13A10.58 10.58 0 0126.69 16c0 5.89-4.79 10.67-10.67 10.67z"/>
//         </svg>

//         {/* Online Indicator */}
//         <span className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
//           <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
//         </span>

//         {/* Ping Animation */}
//         <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
//       </a>
//     </div>
//   );
// };

// export default WhatsAppWidget;


import React from 'react';
import { Phone } from 'lucide-react'; // Phone icon import kiya hai

const ContactButtons = () => {
    const whatsappNumber = "919918001088"; // WhatsApp ke liye (bina '+' ke)
    // const callNumber = "919422799108"; // Call ke liye ('+' ke sath)

    const message = "Hi! I am looking for a wedding car. Can you help me?";

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
       
        <div className="fixed bottom-24 right-6 flex flex-col gap-4 z-[60]">
            
            {/* --- CALL BUTTON --- */}
            {/* <a
                href={`tel:${callNumber}`}
                aria-label="Call Us"
              
                className="w-14 h-14 bg-blue-500 text-white rounded-full shadow-[0_10px_20px_rgba(59,130,246,0.4)] flex items-center justify-center hover:scale-110 hover:shadow-[0_15px_25px_rgba(59,130,246,0.5)] transition-all duration-300"
            >
                <Phone size={24} fill="currentColor" />
            </a> */}

            {/* --- WHATSAPP BUTTON --- */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_10px_20px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 hover:shadow-[0_15px_25px_rgba(37,211,102,0.5)] transition-all duration-300"
            >
                <svg
                    className="w-8 h-8 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .104 5.383.101 11.914c0 2.096.546 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.947-5.386 11.945-11.918a11.813 11.813 0 0 0-3.53-8.401" />
                </svg>
            </a>
        </div>
    );
};

export default ContactButtons;