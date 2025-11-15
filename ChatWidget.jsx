// src/components/ChatWidget.jsx
import React, { useState } from "react";
import Widget from "@rasahq/rasa-webchat";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={styles.container}>
      {isOpen ? (
        <div style={styles.chatBox}>
          <Widget
            initPayload="/start"
            socketUrl="http://localhost:5005"
            title="Asistente OncoFeliz"
            subtitle="¿Cómo puedo ayudarte?"
            profileAvatar="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            showFullScreenButton={false}
            customData={{ language: "es" }}
          />
          <button style={styles.closeButton} onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>
      ) : (
        <button style={styles.fab} onClick={() => setIsOpen(true)}>
          💬
        </button>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 999,
  },
  fab: {
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "50%",
    width: "60px",
    height: "60px",
    border: "none",
    fontSize: "28px",
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
  chatBox: {
    width: "360px",
    height: "500px",
    position: "relative",
    boxShadow: "0 0 12px rgba(0,0,0,0.3)",
    borderRadius: "16px",
    overflow: "hidden",
  },
  closeButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
    cursor: "pointer",
  },
};

export default ChatWidget;
