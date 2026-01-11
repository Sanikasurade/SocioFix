import React from "react";

const Message = ({ text, sender, timestamp }) => {
  return (
    <div
      className={`message ${
        sender === "user" ? "message-user" : "message-bot"
      }`}
    >
      <div
        className={`message-content ${
          sender === "user" ? "user-message" : "bot-message"
        }`}
      >
        {text}
      </div>
      <div className="message-time">{timestamp}</div>
    </div>
  );
};

export default Message;
