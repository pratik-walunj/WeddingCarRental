// import { useState, useEffect, useRef } from "react";
// import { MessageCircle, X, Send } from "lucide-react";

// export default function Chatbot() {
//   const [open, setOpen] = useState(false);
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Welcome to Royal Wedding Cars! 👑 How can I help you make your entrance grand?" }
//   ]);
  
//   const scrollRef = useRef(null);

//   // Auto scroll to bottom when new message arrives
//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [messages]);

//   const handleSend = () => {
//     if (!input.trim()) return;

//     const userMsg = { sender: "user", text: input };
//     const lowerInput = input.toLowerCase();

//     // Wedding Car specific logic
//     let botReply = "I'm not sure about that. Would you like to speak with our wedding coordinator? 📞";

//     if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
//       botReply = "Hello! 😊 Looking for a luxury car for your special day?";
//     } 
//     else if (lowerInput.includes("car") || lowerInput.includes("fleet") || lowerInput.includes("type")) {
//       botReply = "We have Rolls Royce, Vintage Bentleys, and Audi Q7s. Which one fits your style? 🚗";
//     } 
//     else if (lowerInput.includes("price") || lowerInput.includes("cost") || lowerInput.includes("rent")) {
//       botReply = "Our packages start from ₹10,000/day. Prices vary by car model and hours. 💰";
//     } 
//     else if (lowerInput.includes("decor")) {
//       botReply = "Yes! All our wedding cars include premium floral decoration as part of the package. 🌸";
//     } 
//     else if (lowerInput.includes("chauffeur") || lowerInput.includes("driver")) {
//       botReply = "Every booking includes a professionally dressed, well-mannered chauffeur. 👨‍✈️";
//     } 
//     else if (lowerInput.includes("book")) {
//       botReply = "Great choice! Please provide your wedding date and location so I can check availability. 📅";
//     }

//     setMessages([...messages, userMsg, { sender: "bot", text: botReply }]);
//     setInput("");
//   };

//   return (
//     <div className="fixed bottom-6 right-6 z-[9999]">
//       {/* Floating Chat Icon */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="bg-gradient-to-r from-[#A6715B] to-[#633328] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
//       >
//         {open ? <X size={28} /> : <MessageCircle size={28} />}
//       </button>

//       {/* Chat Window */}
//       {open && (
//         <div className="fixed bottom-24 right-6 w-80 md:w-96 bg-[#FDF8F5] rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden border border-[#A6715B]/20 flex flex-col animate-in slide-in-from-bottom-5">
          
//           {/* Header */}
//           <div className="bg-gradient-to-r from-[#633328] to-[#8E4D3E] text-white p-5 flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center italic font-serif">W</div>
//               <div>
//                 <p className="font-serif font-bold leading-none">Royal Assistant</p>
//                 <p className="text-[10px] text-white/70 uppercase tracking-widest mt-1">Wedding Car Bookingt</p>
//               </div>
//             </div>
//             <button onClick={() => setOpen(false)} className="hover:rotate-90 transition-transform">
//               <X size={20} />
//             </button>
//           </div>

//           {/* Messages Area */}
//           <div 
//             ref={scrollRef}
//             className="p-5 h-80 overflow-y-auto space-y-4 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"
//           >
//             {messages.map((msg, i) => (
//               <div
//                 key={i}
//                 className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm shadow-sm
//                   ${msg.sender === "user"
//                     ? "bg-[#A6715B] text-white rounded-tr-none"
//                     : "bg-white text-[#4A2016] border border-[#A6715B]/10 rounded-tl-none"
//                   }`}
//                 >
//                   {msg.text}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Input Area */}
//           <div className="p-4 bg-white border-t border-[#A6715B]/10 flex gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && handleSend()}
//               className="flex-1 bg-[#FDF8F5] border border-[#A6715B]/20 rounded-xl px-4 py-2 text-sm outline-none focus:border-[#A6715B] text-[#4A2016]"
//               placeholder="Ask about luxury cars..."
//             />
//             <button
//               onClick={handleSend}
//               className="bg-[#633328] text-white p-2 rounded-xl hover:bg-[#A6715B] transition-colors"
//             >
//               <Send size={18} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Car,
  IndianRupee,
  CalendarDays,
  Phone,
} from "lucide-react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👑 Welcome to Luxury Wedding Cars!\n\nWe provide luxury wedding cars like Rolls Royce, BMW, Audi, Mercedes, Vintage Cars, Limousine and more.\n\nHow can I help you today?",
    },
  ]);

  const scrollRef = useRef(null);

  // Auto Scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop =
        scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Full Fleet Data
  const fleet = [
    {
      name: "Rolls Royce Phantom",
      brand: "rolls royce",
      price: "₹75,000/day",
    },
    {
      name: "Rolls Royce Ghost",
      brand: "rolls royce",
      price: "₹60,000/day",
    },
    {
      name: "Rolls Royce Cullinan",
      brand: "rolls royce",
      price: "₹80,000/day",
    },
    {
      name: "Rolls Royce Wraith",
      brand: "rolls royce",
      price: "₹55,000/day",
    },

    {
      name: "Mercedes Maybach S-Class",
      brand: "mercedes",
      price: "₹45,000/day",
    },
    {
      name: "Mercedes G63 AMG",
      brand: "mercedes",
      price: "₹40,000/day",
    },
    {
      name: "Mercedes S-Class",
      brand: "mercedes",
      price: "₹25,000/day",
    },
    {
      name: "Mercedes GLS",
      brand: "mercedes",
      price: "₹22,000/day",
    },

    {
      name: "BMW 7 Series",
      brand: "bmw",
      price: "₹24,000/day",
    },
    {
      name: "BMW X7",
      brand: "bmw",
      price: "₹25,000/day",
    },
    {
      name: "BMW M5 Competition",
      brand: "bmw",
      price: "₹30,000/day",
    },
    {
      name: "BMW 5 Series",
      brand: "bmw",
      price: "₹18,000/day",
    },

    {
      name: "Audi A8 L",
      brand: "audi",
      price: "₹22,000/day",
    },
    {
      name: "Audi Q8",
      brand: "audi",
      price: "₹24,000/day",
    },
    {
      name: "Audi RS7 Sportback",
      brand: "audi",
      price: "₹32,000/day",
    },
    {
      name: "Audi A6",
      brand: "audi",
      price: "₹15,000/day",
    },

    {
      name: "Vintage Bentley",
      brand: "vintage",
      price: "₹35,000/day",
    },

    {
      name: "Porsche Panamera",
      brand: "porsche",
      price: "₹28,000/day",
    },

    {
      name: "Range Rover Autobiography",
      brand: "range rover",
      price: "₹35,000/day",
    },

    {
      name: "Stretch Limousine",
      brand: "limousine",
      price: "₹40,000/day",
    },
  ];

  // Helper Function
  const getCarsByBrand = (brand) => {
    return fleet
      .filter((car) => car.brand.includes(brand))
      .map((car) => `• ${car.name} - ${car.price}`)
      .join("\n");
  };

  // Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const text = input.toLowerCase().trim();

    setTimeout(() => {
      let reply =
        "😊 Please contact our support team for more details.";

      // =====================
      // GREETING
      // =====================
      if (
        text === "hi" ||
        text === "hello" ||
        text === "hey"
      ) {
        reply =
          "👋 Welcome to Luxury Wedding Cars!\n\nHow can I help you today?";
      }

      // =====================
      // AVAILABLE CARS
      // =====================
      else if (
        text.includes("available cars") ||
        text.includes("which cars") ||
        text.includes("cars available") ||
        text.includes("show cars") ||
        text.includes("fleet")
      ) {
        reply =
          "🚗 Our Available Wedding Cars:\n\n" +
          fleet
            .map(
              (car) =>
                `• ${car.name} - ${car.price}`
            )
            .join("\n");
      }

      // =====================
      // BMW
      // =====================
      else if (text.includes("bmw")) {

        if (text.includes("book")) {
          reply =
            "📅 BMW cars are available for booking.\n\nAvailable BMW Cars:\n\n" +
            getCarsByBrand("bmw") +
            "\n\nPlease share your wedding date and city.";
        }

        else {
          reply =
            "🚘 Available BMW Cars:\n\n" +
            getCarsByBrand("bmw");
        }
      }

      // =====================
      // AUDI
      // =====================
      else if (text.includes("audi")) {

        if (text.includes("book")) {
          reply =
            "📅 Audi cars are available for booking.\n\nAvailable Audi Cars:\n\n" +
            getCarsByBrand("audi") +
            "\n\nPlease share your wedding date and city.";
        }

        else {
          reply =
            "✨ Available Audi Cars:\n\n" +
            getCarsByBrand("audi");
        }
      }

      // =====================
      // ROLLS ROYCE
      // =====================
      else if (text.includes("rolls royce")) {

        if (text.includes("book")) {
          reply =
            "👑 Rolls Royce cars are available for booking.\n\nAvailable Rolls Royce Cars:\n\n" +
            getCarsByBrand("rolls royce") +
            "\n\nPlease share your wedding date and city.";
        }

        else {
          reply =
            "👑 Available Rolls Royce Cars:\n\n" +
            getCarsByBrand("rolls royce");
        }
      }

      // =====================
      // MERCEDES
      // =====================
      else if (
        text.includes("mercedes") ||
        text.includes("maybach")
      ) {

        if (text.includes("book")) {
          reply =
            "🔥 Mercedes cars are available for booking.\n\nAvailable Mercedes Cars:\n\n" +
            getCarsByBrand("mercedes") +
            "\n\nPlease share your wedding date and city.";
        }

        else {
          reply =
            "🔥 Available Mercedes Cars:\n\n" +
            getCarsByBrand("mercedes");
        }
      }

      // =====================
      // RANGE ROVER
      // =====================
      else if (text.includes("range rover")) {
        reply =
          "🚙 Range Rover Autobiography is available for wedding booking.\n\nPrice: ₹35,000/day";
      }

      // =====================
      // PORSCHE
      // =====================
      else if (text.includes("porsche")) {
        reply =
          "🏎️ Porsche Panamera is available for luxury wedding entry.\n\nPrice: ₹28,000/day";
      }

      // =====================
      // VINTAGE
      // =====================
      else if (text.includes("vintage")) {
        reply =
          "🎩 Vintage Bentley is available with premium floral decoration.\n\nPrice: ₹35,000/day";
      }

      // =====================
      // LIMOUSINE
      // =====================
      else if (
        text.includes("limousine") ||
        text.includes("stretch")
      ) {
        reply =
          "🥂 Stretch Limousine is available with luxury party setup.\n\nPrice: ₹40,000/day";
      }

      // =====================
      // PRICE
      // =====================
      else if (
        text.includes("price") ||
        text.includes("cost") ||
        text.includes("rent")
      ) {
        reply =
          "💰 Wedding car prices start from ₹10,000/day.\n\nLuxury cars pricing depends on selected model and hours.";
      }

      // =====================
      // DECORATION
      // =====================
      else if (
        text.includes("decor") ||
        text.includes("flower")
      ) {
        reply =
          "🌸 Premium floral decoration is available for all wedding cars.";
      }

      // =====================
      // DRIVER
      // =====================
      else if (
        text.includes("driver") ||
        text.includes("chauffeur")
      ) {
        reply =
          "👨‍✈️ Every luxury wedding car includes a professional chauffeur.";
      }

      // =====================
      // BOOKING
      // =====================
      else if (
        text.includes("book") ||
        text.includes("booking")
      ) {
        reply =
          "📅 Please share:\n\n• Wedding Date\n• City\n• Selected Car Name\n\nOur team will contact you shortly.";
      }

      // =====================
      // CONTACT
      // =====================
      else if (
        text.includes("contact") ||
        text.includes("call") ||
        text.includes("phone")
      ) {
        reply =
          "📞 Please contact our support team on WhatsApp for instant booking support.";
      }

      // =====================
      // THANKS
      // =====================
      else if (
        text.includes("thank") ||
        text.includes("thanks")
      ) {
        reply =
          "😊 Thank you for choosing Luxury Wedding Cars!";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: reply,
        },
      ]);
    }, 500);

    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">

      {/* Floating Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        className="relative bg-gradient-to-r from-[#A6715B] to-[#633328] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
      >
        {open ? (
          <X size={26} />
        ) : (
          <MessageCircle size={26} />
        )}

        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#A6715B] animate-ping opacity-20"></span>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-4 w-[92vw] max-w-[390px] h-[75vh] max-h-[650px] bg-[#FDF8F5] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-[#A6715B]/10 flex flex-col">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#4A2016] to-[#8E5D49] text-white p-4">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                  <Car size={20} />
                </div>

                <div>
                  <h2 className="font-serif text-lg">
                    Luxury Assistant
                  </h2>

                  <p className="text-[10px] uppercase tracking-widest text-white/70">
                    Wedding Car Support
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="hover:rotate-90 transition-transform"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Buttons */}
            <div className="flex gap-2 mt-4 overflow-x-auto">

              <button
                onClick={() =>
                  setInput("Available cars")
                }
                className="flex items-center gap-1 bg-white/10 px-3 py-2 rounded-full text-xs whitespace-nowrap"
              >
                <Car size={14} />
                Cars
              </button>

              <button
                onClick={() =>
                  setInput("Price")
                }
                className="flex items-center gap-1 bg-white/10 px-3 py-2 rounded-full text-xs whitespace-nowrap"
              >
                <IndianRupee size={14} />
                Pricing
              </button>

              <button
                onClick={() =>
                  setInput("Book BMW X7")
                }
                className="flex items-center gap-1 bg-white/10 px-3 py-2 rounded-full text-xs whitespace-nowrap"
              >
                <CalendarDays size={14} />
                Booking
              </button>

            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FDF8F5]"
          >

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line break-words
                  ${
                    msg.sender === "user"
                      ? "bg-[#A6715B] text-white rounded-br-md"
                      : "bg-white border border-[#A6715B]/10 text-[#4A2016] rounded-bl-md shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>

              </div>
            ))}

          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-[#A6715B]/10">

            <div className="flex items-center gap-2">

              <input
                type="text"
                value={input}
                placeholder="Ask about wedding cars..."
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSend()
                }
                className="flex-1 bg-[#FDF8F5] border border-[#A6715B]/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A6715B] text-[#4A2016]"
              />

              <button
                onClick={handleSend}
                className="bg-[#4A2016] hover:bg-[#A6715B] text-white p-3 rounded-xl transition-all shrink-0"
              >
                <Send size={18} />
              </button>

            </div>

            {/* Contact Button */}
            <a
              href="https://wa.me/919918001088"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl text-sm font-semibold transition-all"
            >
              <Phone size={16} />
              WhatsApp Support
            </a>

          </div>

        </div>
      )}
    </div>
  );
}