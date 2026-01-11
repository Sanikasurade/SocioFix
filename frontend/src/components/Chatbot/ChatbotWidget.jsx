import React, { useState, useEffect, useRef } from "react";
import "./ChatbotWidget.css";
import ChatIcon from "./ChatIcon";
import Message from "./Message";

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Initial bot message
  const initialBotMessage = {
    text: "Hello! I'm your home service assistant. Please choose:\n\n🔌 1. Electrician\n🚰 2. Plumber\n🧰 3. Handyman",
    sender: "bot",
    timestamp: getCurrentTime(),
  };

  // Helper function to get current time
  function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Generate bot response with all solutions
  const generateBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    let responseText = "";

    // 🔌 ELECTRICIAN Solutions
    if (
      /electr|power|outage|breaker|flicker|outlet|burning|wiring|circuit|1/.test(
        lowerInput
      )
    ) {
      if (/outage|power cut|no electricity/.test(lowerInput)) {
        responseText = `🔌 Power Outage Solution:\n\n1. Check if neighbors have power\n2. Inspect main breaker panel\n3. Reset tripped breakers\n\n🚨 Emergency: 1800-ELECTRIC (24/7)`;
      } else if (/tripping|breaker trip|circuit trip/.test(lowerInput)) {
        responseText = `🔌 Tripping Breaker Solution:\n\n1. Unplug high-wattage devices\n2. Identify faulty appliance\n3. Distribute load across circuits\n\n⚠️ Never force breaker to stay on`;
      } else if (/flicker|light blink|dimming/.test(lowerInput)) {
        responseText = `🔌 Flickering Lights Solution:\n\n1. Tighten bulbs securely\n2. Check for loose wiring\n3. May indicate voltage fluctuations`;
      } else if (/dead outlet|socket not working|no power/.test(lowerInput)) {
        responseText = `🔌 Dead Outlet Solution:\n\n1. Test other outlets\n2. Reset GFCI outlets\n3. Check circuit breaker\n\n🔧 DIY Level: Intermediate`;
      } else if (/burning|smoke|sparking/.test(lowerInput)) {
        responseText = `🚨 Electrical Emergency:\n\n1. Turn off power immediately\n2. Do not touch\n3. Call 1800-ELECTRIC now`;
      } else {
        responseText = `🔌 Electrician Services:\n\n1. Power outages\n2. Tripping breakers\n3. Flickering lights\n4. Dead outlets\n5. Burning smell\n\nPlease specify your exact issue`;
      }
    }

    // 🚰 PLUMBER Solutions
    else if (
      /plumb|pipe|leak|clog|toilet|faucet|drain|water pressure|heater|2/.test(
        lowerInput
      )
    ) {
      if (/leak|drip|faucet|tap/.test(lowerInput)) {
        responseText = `🚰 Leaking Faucet Solution:\n\n1. Turn off water supply\n2. Replace washers/O-rings\n3. For cartridge faucets, replace cartridge\n\n🛠️ Tools needed: Adjustable wrench`;
      } else if (/clog|blocked|slow drain/.test(lowerInput)) {
        responseText = `🚰 Clogged Drain Solution:\n\n1. Use plunger first\n2. Baking soda + vinegar mix\n3. Plumber's snake for tough clogs\n\n⚠️ Avoid chemical cleaners on PVC pipes`;
      } else if (/toilet|running|flush/.test(lowerInput)) {
        responseText = `🚰 Toilet Issues Solution:\n\n1. Check flapper valve\n2. Adjust float level\n3. Replace fill valve if needed\n\n💧 Wastes 200+ gallons daily if ignored`;
      } else if (/pressure|low flow|weak water/.test(lowerInput)) {
        responseText = `🚰 Low Pressure Solution:\n\n1. Clean aerators\n2. Check main shutoff valve\n3. Inspect for pipe leaks\n\n🏠 Common in older homes`;
      } else if (/heater|no hot|water cold/.test(lowerInput)) {
        responseText = `🚰 Water Heater Solution:\n\n1. Check power/gas supply\n2. Test thermostat\n3. Flush sediment from tank\n\n🔥 For gas leaks, evacuate and call 911`;
      } else {
        responseText = `🚰 Plumber Services:\n\n1. Leaking faucets\n2. Clogged drains\n3. Toilet issues\n4. Low water pressure\n5. Water heater problems\n\nWhich problem are you facing?`;
      }
    }

    // 🧰 HANDYMAN Solutions
    else if (
      /handyman|door|window|hinge|paint|squeak|tile|cabinet|handle|repair|fix|3/.test(
        lowerInput
      )
    ) {
      if (/stuck|slide|window|door/.test(lowerInput)) {
        responseText = `🧰 Stuck Door/Window Solution:\n\n1. Clean tracks thoroughly\n2. Apply silicone lubricant\n3. Adjust alignment\n\n⏱️ Typical fix time: 30-60 mins`;
      } else if (/loose|hinge|cabinet|handle/.test(lowerInput)) {
        responseText = `🧰 Loose Hardware Solution:\n\n1. Tighten screws\n2. Use toothpicks+glue for stripped holes\n3. Replace if damaged\n\n🔩 Recommended screw size: #8 x 1/2"`;
      } else if (/wall|crack|paint|peel/.test(lowerInput)) {
        responseText = `🧰 Wall Repair Solution:\n\n1. Fill cracks with spackle\n2. Sand smooth\n3. Prime before painting\n\n🎨 Allow 24hrs drying between coats`;
      } else if (/squeak|creak|noisy/.test(lowerInput)) {
        responseText = `🧰 Squeaky Solution:\n\n1. Lubricate hinges\n2. Baby powder for floors\n3. Secure loose boards\n\n🏡 Best fixed during renovations`;
      } else if (/tile|broken|floor/.test(lowerInput)) {
        responseText = `🧰 Tile Repair Solution:\n\n1. Remove damaged tile\n2. Clean surface\n3. Apply adhesive + new tile\n\n⚠️ Wear safety glasses when chiseling`;
      } else {
        responseText = `🧰 Handyman Services:\n\n1. Stuck doors/windows\n2. Loose hinges\n3. Wall repairs\n4. Squeaky floors\n5. Broken tiles\n\nWhat do you need help with?`;
      }
    } else if (/thank|thanks/.test(lowerInput)) {
      responseText =
        "You're welcome! For urgent requests, call 1800-SOCIETY. Need anything else?";
    } else if (/hello|hi|hey/.test(lowerInput)) {
      responseText =
        "Hello! Choose a service:\n\n🔌 1. Electrician\n🚰 2. Plumber\n🧰 3. Handyman";
    } else {
      responseText =
        "I can help with:\n\n🔌 1. Electrician\n🚰 2. Plumber\n🧰 3. Handyman\n\nPlease specify your service need or describe your issue.";
    }

    return {
      text: responseText,
      sender: "bot",
    };
  };

  // Handle sending a message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      text: inputMessage,
      sender: "user",
      timestamp: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const botResponse = {
      ...generateBotResponse(inputMessage),
      timestamp: getCurrentTime(),
    };

    setMessages((prev) => [...prev, botResponse]);
    setIsLoading(false);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Toggle chat window
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Load initial message
  useEffect(() => {
    setMessages([initialBotMessage]);
  }, []);

  return (
    <div className={`chatbot-container ${isOpen ? "open" : ""}`}>
      {isOpen ? (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">Home Service Assistant</div>
            <button className="close-btn" onClick={toggleChat}>
              ×
            </button>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <Message
                key={index}
                text={message.text}
                sender={message.sender}
                timestamp={message.timestamp}
              />
            ))}
            {isLoading && (
              <Message
                text="Typing..."
                sender="bot"
                timestamp={getCurrentTime()}
              />
            )}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSendMessage} className="chatbot-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type service number or describe issue..."
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? "..." : "Send"}
            </button>
          </form>
        </div>
      ) : (
        <ChatIcon onClick={toggleChat} />
      )}
    </div>
  );
};

export default ChatbotWidget;
