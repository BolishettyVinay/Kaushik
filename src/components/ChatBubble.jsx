// import React, { useState, useRef, useEffect } from "react";
// import emailjs from "@emailjs/browser";

// const ChatBubble = () => {
//   const [open, setOpen] = useState(false);
//   const [message, setMessage] = useState("");
//   const [typing, setTyping] = useState(false);
//   const [chatHistory, setChatHistory] = useState([
//     { type: "bot", text: "Lemme know if you have any questions" },
//   ]);
//   const [showModal, setShowModal] = useState(false);
//   const [unansweredQuestion, setUnansweredQuestion] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userMobile, setUserMobile] = useState("");
//   const [submitting, setSubmitting] = useState(false);


//   const messagesEndRef = useRef(null);

//   // Auto-scroll to bottom
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatHistory, typing]);

//   const toggleOpen = () => setOpen((prev) => !prev);

//   // Pre-fed smart Q&A with keywords
//   const qaPairs = [
//     {
//       keywords: ["sap", "what is sap", "sap software"],
//       answer:
//         "SAP is enterprise software that helps manage business operations and customer relations.",
//     },
//     {
//       keywords: ["help", "benefit", "how sap helps", "sap help"],
//       answer:
//         "SAP improves efficiency, integrates processes, and enables smarter business decisions.",
//     },
//     {
//       keywords: ["demo", "show", "presentation"],
//       answer:
//         "You can request a demo anytime. We'll walk you through everything!",
//     },
//     {
//       keywords: ["price", "cost"],
//       answer:
//         "SAP pricing varies by module and business size. We can help you pick the right plan.",
//     },
//   ];

//   // Send email notification with user details
//   const sendUnansweredQuestionEmail = async (question, email, mobile) => {
//     try {
//       const serviceID = "service_1mgypp7";
//       const templateID = "template_bl8uj6o";
//       const publicKey = "qXmRNgvR27VpbqtAP";

//       const templateParams = {
//         name: email,
//         time: new Date().toLocaleString(),
//         user_question: question,
//         user_email: email,
//         user_mobile: mobile || "Not provided",
//         timestamp: new Date().toLocaleString(),
//       };

//       await emailjs.send(serviceID, templateID, templateParams, publicKey);
//       console.log("Unanswered question email sent successfully");
//       return true;
//     } catch (error) {
//       console.error("Failed to send email:", error);
//       return false;
//     }
//   };

//   // Handle modal form submission
//   // const handleModalSubmit = async () => {
//   //   if (!userEmail.trim()) {
//   //     alert("Please provide your email address");
//   //     return;
//   //   }

//   //   const success = await sendUnansweredQuestionEmail(
//   //     unansweredQuestion,
//   //     userEmail,
//   //     userMobile
//   //   );

//   //   if (success) {
//   //     // Close modal and reset form
//   //     setShowModal(false);
//   //     setUserEmail("");
//   //     setUserMobile("");
//   //     setUnansweredQuestion("");

//   //     // Add confirmation message to chat
//   //     setChatHistory((prev) => [
//   //       ...prev,
//   //       {
//   //         type: "bot",
//   //         text: "Thank you! Our team will get back to you soon at the provided contact details.",
//   //       },
//   //     ]);
//   //   }
//   // };
// const handleModalSubmit = async () => {
//   if (!userEmail.trim()) {
//     alert("Please provide your email address");
//     return;
//   }

//   setSubmitting(true);

//   const success = await sendUnansweredQuestionEmail(
//     unansweredQuestion,
//     userEmail,
//     userMobile
//   );

//   if (success) {
//     setShowModal(false);
//     setUserEmail("");
//     setUserMobile("");
//     setUnansweredQuestion("");

//     setChatHistory((prev) => [
//       ...prev,
//       {
//         type: "bot",
//         text: "Thank you! Our team will get back to you soon at the provided contact details.",
//       },
//     ]);
//   }

//   setSubmitting(false);
// };

//   // Find best answer
//   const getBotReply = (userMsg) => {
//     const lowerMsg = userMsg.toLowerCase();

//     for (const qa of qaPairs) {
//       if (qa.keywords.some((k) => lowerMsg.includes(k))) {
//         return qa.answer;
//       }
//     }

//     // No answer found - open modal for user details
//     setUnansweredQuestion(userMsg);
//     setShowModal(true);

//     return "Sorry, I don't have an answer for that — but our team can help you with anything!";
//   };

//   // Handle sending messages manually
//   const handleSend = () => {
//     if (!message.trim()) return;

//     const userText = message.trim();

//     // Add user message
//     setChatHistory((prev) => [...prev, { type: "user", text: userText }]);
//     setMessage("");

//     // Bot typing indicator
//     setTyping(true);

//     setTimeout(() => {
//       const reply = getBotReply(userText);
//       setTyping(false);

//       // Add bot reply
//       setChatHistory((prev) => [...prev, { type: "bot", text: reply }]);
//     }, 700);
//   };

//   // QUICK REPLY Auto-Send messages
//   const handleQuickReply = (text) => {
//     // Add user message
//     setChatHistory((prev) => [...prev, { type: "user", text }]);

//     // Bot typing
//     setTyping(true);

//     setTimeout(() => {
//       const reply = getBotReply(text);
//       setTyping(false);

//       // Add bot reply
//       setChatHistory((prev) => [...prev, { type: "bot", text: reply }]);
//     }, 700);
//   };

//   // Enter key sends message
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") handleSend();
//   };

//   // Styles
//   const bubbleStyle = {
//     position: "fixed",
//     bottom: 20,
//     right: 20,
//     width: 55,
//     height: 55,
//     borderRadius: "50%",
//     background: "#7c3aed",
//     color: "white",
//     fontSize: 26,
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     cursor: "pointer",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//     zIndex: 999,
//   };

//   const chatBoxStyle = {
//     position: "fixed",
//     bottom: 90,
//     right: 20,
//     width: 300,
//     height: 330,
//     borderRadius: 12,
//     background: "white",
//     boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//     display: open ? "flex" : "none",
//     flexDirection: "column",
//     padding: 12,
//     zIndex: 999,
//     animation: "fadeIn 0.2s ease",
//   };

//   const messagesStyle = {
//     flex: 1,
//     overflowY: "auto",
//     fontSize: 14,
//     color: "#0f172a",
//     marginBottom: 8,
//     display: "flex",
//     flexDirection: "column",
//     gap: 6,
//   };

//   const quickReplyStyle = {
//     padding: "6px 10px",
//     background: "#f1f5f9",
//     borderRadius: 6,
//     cursor: "pointer",
//     fontSize: 12,
//     border: "1px solid #e2e8f0",
//   };

//   const inputContainer = {
//     display: "flex",
//     gap: 8,
//   };

//   const inputStyle = {
//     flex: 1,
//     padding: "8px 12px",
//     borderRadius: 8,
//     border: "1px solid #ccc",
//     outline: "none",
//     fontSize: 14,
//   };

//   const sendButton = {
//     padding: "0 12px",
//     borderRadius: 8,
//     background: "#7c3aed",
//     color: "white",
//     border: "none",
//     cursor: "pointer",
//     fontSize: 18,
//   };

//   const modalOverlayStyle = {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     background: "rgba(0,0,0,0.5)",
//     display: showModal ? "flex" : "none",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 1000,
//   };

//   const modalStyle = {
//     background: "white",
//     borderRadius: 12,
//     padding: 24,
//     width: 350,
//     maxWidth: "90%",
//     boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
//   };

//   const modalInputStyle = {
//     width: "100%",
//     padding: "10px 12px",
//     borderRadius: 8,
//     border: "1px solid #ccc",
//     outline: "none",
//     fontSize: 14,
//     marginBottom: 12,
//     boxSizing: "border-box",
//   };

//   const modalButtonStyle = {
//     padding: "10px 20px",
//     borderRadius: 8,
//     border: "none",
//     cursor: "pointer",
//     fontSize: 14,
//     fontWeight: 600,
//   };

//   const spinnerStyle = {
//   width: 16,
//   height: 16,
//   border: "2px solid white",
//   borderTop: "2px solid transparent",
//   borderRadius: "50%",
//   animation: "spin 0.6s linear infinite",
// };


//   return (
//     <>
//       {/* Chat bubble */}
//       <div style={bubbleStyle} onClick={toggleOpen} aria-label="Open chat">
//         💬
//       </div>

//       {/* Chat box */}
//       <div style={chatBoxStyle}>
//         <div style={{ fontWeight: 700, marginBottom: 8 }}>Chat with us</div>

//         {/* Quick Replies */}
//         <div
//           style={{
//             display: "flex",
//             gap: 6,
//             marginBottom: 8,
//             flexWrap: "wrap",
//           }}
//         >
//           <div
//             style={quickReplyStyle}
//             onClick={() => handleQuickReply("What is SAP?")}
//           >
//             What is SAP?
//           </div>

//           <div
//             style={quickReplyStyle}
//             onClick={() => handleQuickReply("How can SAP help me?")}
//           >
//             SAP help?
//           </div>

//           <div
//             style={quickReplyStyle}
//             onClick={() => handleQuickReply("Can I get a demo?")}
//           >
//             Request demo
//           </div>
//         </div>

//         <div style={messagesStyle}>
//           {chatHistory.map((msg, idx) => (
//             <div
//               key={idx}
//               style={{
//                 alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
//                 background: msg.type === "user" ? "#7c3aed" : "#f1f5f9",
//                 color: msg.type === "user" ? "white" : "#0f172a",
//                 padding: "6px 10px",
//                 borderRadius: 8,
//                 maxWidth: "80%",
//                 fontSize: 13,
//                 transition: "all 0.2s",
//               }}
//             >
//               {msg.text}
//             </div>
//           ))}

//           {/* Typing indicator */}
//           {typing && (
//             <div style={{ fontSize: 12, color: "#64748b", marginLeft: 4 }}>
//               Flident is typing...
//             </div>
//           )}

//           <div ref={messagesEndRef} />
//         </div>

//         <div style={inputContainer}>
//           <input
//             type="text"
//             placeholder="Type a message..."
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             onKeyDown={handleKeyDown}
//             style={inputStyle}
//           />
//           <button
//             onClick={handleSend}
//             style={sendButton}
//             aria-label="Send message"
//           >
//             🚀
//           </button>
//         </div>
//       </div>

//       {/* Modal for collecting user details */}
//       <div style={modalOverlayStyle} onClick={() => setShowModal(false)}>
//         <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
//           <h3 style={{ margin: "0 0 16px 0", fontSize: 18 }}>
//             Let us help you!
//           </h3>
//           <p style={{ margin: "0 0 16px 0", fontSize: 14, color: "#64748b" }}>
//             Please provide your contact details and our team will get back to
//             you.
//           </p>

//           <div style={{ marginBottom: 8, fontSize: 13, fontWeight: 600 }}>
//             Your Question:
//           </div>
//           <div
//             style={{
//               padding: 10,
//               background: "#f1f5f9",
//               borderRadius: 8,
//               marginBottom: 16,
//               fontSize: 14,
//             }}
//           >
//             {unansweredQuestion}
//           </div>

//           <input
//             type="email"
//             placeholder="Your Email *"
//             value={userEmail}
//             onChange={(e) => setUserEmail(e.target.value)}
//             style={modalInputStyle}
//           />

//           <input
//             type="tel"
//             placeholder="Your Mobile Number (Optional)"
//             value={userMobile}
//             onChange={(e) => setUserMobile(e.target.value)}
//             style={modalInputStyle}
//           />

//           <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
//             <button
//               onClick={() => setShowModal(false)}
//               style={{
//                 ...modalButtonStyle,
//                 background: "#f1f5f9",
//                 color: "#0f172a",
//               }}
//             >
//               Cancel
//             </button>
//           <button
//   onClick={handleModalSubmit}
//   disabled={submitting}
//   style={{
//     ...modalButtonStyle,
//     background: "#7c3aed",
//     color: "white",
//     opacity: submitting ? 0.7 : 1,
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 8,
//   }}
// >
//   {submitting ? (
//     <>
//       <div style={spinnerStyle}></div>
//       Sending...
//     </>
//   ) : (
//     "Submit"
//   )}
// </button>

//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ChatBubble;


import React, { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";

const ChatBubble = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { type: "bot", text: "Lemme know if you have any questions" },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [unansweredQuestion, setUnansweredQuestion] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMobile, setUserMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, typing]);

  // ESC key closes chat + modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleOpen = () => setOpen((prev) => !prev);

  // Pre-fed smart Q&A with keywords
  const qaPairs = [
    {
      keywords: ["sap", "what is sap", "sap software"],
      answer:
        "SAP is enterprise software that helps manage business operations and customer relations.",
    },
    {
      keywords: ["help", "benefit", "how sap helps", "sap help"],
      answer:
        "SAP improves efficiency, integrates processes, and enables smarter business decisions.",
    },
    {
      keywords: ["demo", "show", "presentation"],
      answer:
        "You can request a demo anytime. We'll walk you through everything!",
    },
    {
      keywords: ["price", "cost"],
      answer:
        "SAP pricing varies by module and business size. We can help you pick the right plan.",
    },
  ];

  // Send email notification with user details
  const sendUnansweredQuestionEmail = async (question, email, mobile) => {
    try {
      const serviceID = "service_1mgypp7";
      const templateID = "template_bl8uj6o";
      const publicKey = "qXmRNgvR27VpbqtAP";

      const templateParams = {
        name: email,
        time: new Date().toLocaleString(),
        user_question: question,
        user_email: email,
        user_mobile: mobile || "Not provided",
        timestamp: new Date().toLocaleString(),
      };

      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      console.log("Unanswered question email sent successfully");
      return true;
    } catch (error) {
      console.error("Failed to send email:", error);
      return false;
    }
  };

  // Handle modal form submission
  const handleModalSubmit = async () => {
    if (!userEmail.trim()) {
      alert("Please provide your email address");
      return;
    }

    setSubmitting(true);

    const success = await sendUnansweredQuestionEmail(
      unansweredQuestion,
      userEmail,
      userMobile
    );

    if (success) {
      setShowModal(false);
      setUserEmail("");
      setUserMobile("");
      setUnansweredQuestion("");

      setChatHistory((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Thank you! Our team will get back to you soon at the provided contact details.",
        },
      ]);
    }

    setSubmitting(false);
  };

  // Find best answer
  const getBotReply = (userMsg) => {
    const lowerMsg = userMsg.toLowerCase();

    for (const qa of qaPairs) {
      if (qa.keywords.some((k) => lowerMsg.includes(k))) {
        return qa.answer;
      }
    }

    // No answer found - open modal for user details
    setUnansweredQuestion(userMsg);
    setShowModal(true);

    return "Sorry, I don't have an answer for that — but our team can help you with anything!";
  };

  // Handle sending messages manually
  const handleSend = () => {
    if (!message.trim()) return;

    const userText = message.trim();

    // Add user message
    setChatHistory((prev) => [...prev, { type: "user", text: userText }]);
    setMessage("");

    // Bot typing indicator
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(userText);
      setTyping(false);

      // Add bot reply
      setChatHistory((prev) => [...prev, { type: "bot", text: reply }]);
    }, 700);
  };

  // QUICK REPLY Auto-Send messages
  const handleQuickReply = (text) => {
    // Add user message
    setChatHistory((prev) => [...prev, { type: "user", text }]);

    // Bot typing
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(text);
      setTyping(false);

      // Add bot reply
      setChatHistory((prev) => [...prev, { type: "bot", text: reply }]);
    }, 700);
  };

  // Enter key sends message
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  // Styles
  const bubbleStyle = {
    position: "fixed",
    bottom: 20,
    right: 20,
    width: 55,
    height: 55,
    borderRadius: "50%",
    background: "#7c3aed",
    color: "white",
    fontSize: 26,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    zIndex: 999,
  };

  const chatBoxStyle = {
    position: "fixed",
    bottom: 90,
    right: 20,
    width: 300,
    height: 330,
    borderRadius: 12,
    background: "white",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
    display: open ? "flex" : "none",
    flexDirection: "column",
    padding: 12,
    zIndex: 999,
    animation: "fadeIn 0.2s ease",
  };

  const messagesStyle = {
    flex: 1,
    overflowY: "auto",
    fontSize: 14,
    color: "#0f172a",
    marginBottom: 8,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  };

  const quickReplyStyle = {
    padding: "6px 10px",
    background: "#f1f5f9",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 12,
    border: "1px solid #e2e8f0",
  };

  const inputContainer = {
    display: "flex",
    gap: 8,
  };

  const inputStyle = {
    flex: 1,
    padding: "8px 12px",
    borderRadius: 8,
    border: "1px solid #ccc",
    outline: "none",
    fontSize: 14,
  };

  const sendButton = {
    padding: "0 12px",
    borderRadius: 8,
    background: "#7c3aed",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: 18,
  };

  const modalOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: showModal ? "flex" : "none",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalStyle = {
    background: "white",
    borderRadius: 12,
    padding: 24,
    width: 350,
    maxWidth: "90%",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    position: "relative",
  };

  const modalInputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ccc",
    outline: "none",
    fontSize: 14,
    marginBottom: 12,
    boxSizing: "border-box",
  };

  const modalButtonStyle = {
    padding: "10px 20px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
  };

  const spinnerStyle = {
    width: 16,
    height: 16,
    border: "2px solid white",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    animation: "spin 0.6s linear infinite",
  };

  return (
    <>
      {/* Chat bubble */}
      <div style={bubbleStyle} onClick={toggleOpen} aria-label="Open chat">
        {open ? "✕" : "💬"}
      </div>

      {/* Chat box */}
      <div style={chatBoxStyle}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <div style={{ fontWeight: 700 }}>Chat with us</div>

          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: 18,
              color: "#64748b",
              fontWeight: 700,
            }}
          >
            ✕
          </button>
        </div>

        {/* Quick Replies */}
        <div
          style={{
            display: "flex",
            gap: 6,
            marginBottom: 8,
            flexWrap: "wrap",
          }}
        >
          <div
            style={quickReplyStyle}
            onClick={() => handleQuickReply("What is SAP?")}
          >
            What is SAP?
          </div>

          <div
            style={quickReplyStyle}
            onClick={() => handleQuickReply("How can SAP help me?")}
          >
            SAP help?
          </div>

          <div
            style={quickReplyStyle}
            onClick={() => handleQuickReply("Can I get a demo?")}
          >
            Request demo
          </div>
        </div>

        <div style={messagesStyle}>
          {chatHistory.map((msg, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
                background: msg.type === "user" ? "#7c3aed" : "#f1f5f9",
                color: msg.type === "user" ? "white" : "#0f172a",
                padding: "6px 10px",
                borderRadius: 8,
                maxWidth: "80%",
                fontSize: 13,
                transition: "all 0.2s",
              }}
            >
              {msg.text}
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div style={{ fontSize: 12, color: "#64748b", marginLeft: 4 }}>
              Flident is typing...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div style={inputContainer}>
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            style={inputStyle}
          />
          <button
            onClick={handleSend}
            style={sendButton}
            aria-label="Send message"
          >
            🚀
          </button>
        </div>
      </div>

      {/* Modal for collecting user details */}
      <div style={modalOverlayStyle} onClick={() => setShowModal(false)}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          {/* Modal Cross Button */}
          <button
            onClick={() => setShowModal(false)}
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              border: "none",
              background: "transparent",
              fontSize: 20,
              cursor: "pointer",
              color: "#64748b",
              fontWeight: 700,
            }}
          >
            ✕
          </button>

          <h3 style={{ margin: "0 0 16px 0", fontSize: 18 }}>
            Let us help you!
          </h3>

          <p style={{ margin: "0 0 16px 0", fontSize: 14, color: "#64748b" }}>
            Please provide your contact details and our team will get back to
            you.
          </p>

          <div style={{ marginBottom: 8, fontSize: 13, fontWeight: 600 }}>
            Your Question:
          </div>

          <div
            style={{
              padding: 10,
              background: "#f1f5f9",
              borderRadius: 8,
              marginBottom: 16,
              fontSize: 14,
            }}
          >
            {unansweredQuestion}
          </div>

          <input
            type="email"
            placeholder="Your Email *"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            style={modalInputStyle}
          />

          <input
            type="tel"
            placeholder="Your Mobile Number (Optional)"
            value={userMobile}
            onChange={(e) => setUserMobile(e.target.value)}
            style={modalInputStyle}
          />

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button
              onClick={() => setShowModal(false)}
              style={{
                ...modalButtonStyle,
                background: "#f1f5f9",
                color: "#0f172a",
              }}
            >
              Cancel
            </button>

            <button
              onClick={handleModalSubmit}
              disabled={submitting}
              style={{
                ...modalButtonStyle,
                background: "#7c3aed",
                color: "white",
                opacity: submitting ? 0.7 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {submitting ? (
                <>
                  <div style={spinnerStyle}></div>
                  Sending...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBubble;