// import React, { useState } from "react";

// const Contact = () => {
//   const sect = { padding: "56px 6%", textAlign: "center" };
//   const form = { display: "flex", flexDirection: "column", gap: 12, maxWidth: 540, margin: "18px auto 0" };
//   const input = {
//     padding: "12px 14px",
//     borderRadius: 10,
//     border: "1px solid rgba(15,23,42,0.06)",
//     fontSize: 14,
//     outline: "none",
//   };
//   const textarea = { ...input, minHeight: 120, resize: "vertical" };
//   const submit = {
//     padding: "12px 18px",
//     borderRadius: 10,
//     background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
//     color: "white",
//     border: "none",
//     fontWeight: 800,
//     cursor: "pointer",
//     marginTop: 6,
//   };

//   const [sending, setSending] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSending(true);
//     setTimeout(() => {
//       setSending(false);
//       alert("Thanks — message captured (demo).");
//     }, 900);
//   };

//   return (
//     <section style={sect}>
//       <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Contact Us</h2>
//       <p style={{ color: "#64748b", marginTop: 8 }}>Start a conversation about your idea or request a demo.</p>

//       <form onSubmit={handleSubmit} style={form}>
//         <input required placeholder="Your name" style={input} />
//         <input required type="email" placeholder="Email address" style={input} />
//         <textarea placeholder="Tell us about your project" style={textarea} />
//         <button type="submit" style={{ ...submit, opacity: sending ? 0.8 : 1 }}>
//           {sending ? "Sending…" : "Send Message"}
//         </button>
//       </form>
//     </section>
//   );
// };

// export default Contact;


import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    mobile: "",
  });

  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    const templateParams = {
      name: formData.name,
      time: new Date().toLocaleString(),
      user_question: formData.message,
      user_email: formData.email,
      user_mobile: formData.mobile || "Not provided",
      timestamp: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_CONTACT_TEMPLATE_ID,
        templateParams,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      );

      alert("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
        mobile: "",
      });
    } catch (error) {
      console.error("Email failed:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section style={{ padding: "56px 6%", textAlign: "center" }}>
      <h2 style={{ fontSize: 26, fontWeight: 800 }}>Contact Us</h2>
      <p style={{ color: "#64748b" }}>
        Start a conversation about your idea or request a demo.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          maxWidth: 540,
          margin: "24px auto 0",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number (Optional)"
          value={formData.mobile}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="message"
          placeholder="Tell us about your project"
          value={formData.message}
          onChange={handleChange}
          required
          style={{ ...inputStyle, minHeight: 120 }}
        />

        <button
          type="submit"
          disabled={sending}
          style={{
            padding: "12px 18px",
            borderRadius: 10,
            background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
            color: "white",
            border: "none",
            fontWeight: 700,
            cursor: "pointer",
            opacity: sending ? 0.7 : 1,
          }}
        >
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
};

const inputStyle = {
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid rgba(15,23,42,0.1)",
  fontSize: 14,
  outline: "none",
};

export default Contact;
