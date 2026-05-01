import { useState } from "react";
import { MONTSERRAT, indianStates } from "../utils/constants";
import Icon from "./Icon";

const HeroEnquiryForm = () => {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", state: "", city: "", stream: "", agreed: false,
  });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        <div
          style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "rgba(194,9,10,0.1)", border: "2px solid #c2090a",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <Icon name="check" size={24} color="#c2090a" strokeWidth={2.5} />
        </div>
        <h3 style={{ fontFamily: MONTSERRAT, color: "#13296e", fontSize: "1.1rem", marginBottom: 8 }}>
          Enquiry Received!
        </h3>
        <p style={{ fontFamily: MONTSERRAT, color: "#666", fontSize: "0.82rem" }}>
          Our admissions team will contact you within 24 hours.
        </p>
      </div>
    );
  }

  const iconWrap = {
    position: "absolute", left: 12, top: "50%",
    transform: "translateY(-50%)", color: "#9b0c0a", pointerEvents: "none",
  };

  return (
    <form
      onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
      style={{ display: "flex", flexDirection: "column", gap: 10 }}
    >
      {/* Name */}
      <div style={{ position: "relative" }}>
        <div style={iconWrap}><Icon name="user" size={14} /></div>
        <input
          className="hf-input"
          placeholder="Student Name *"
          required
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* Phone */}
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: 4, zIndex: 1 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" style={{ borderRadius: 2 }}>
            <rect width="18" height="4" fill="#FF9933" />
            <rect y="4" width="18" height="4" fill="#fff" />
            <rect y="8" width="18" height="4" fill="#138808" />
            <circle cx="9" cy="6" r="1.6" fill="none" stroke="#000080" strokeWidth="0.5" />
          </svg>
          <span style={{ fontFamily: MONTSERRAT, fontSize: "0.75rem", fontWeight: 600, color: "#444" }}>+91</span>
        </div>
        <input
          className="hf-input"
          style={{ paddingLeft: 70 }}
          type="tel"
          placeholder="Mobile Number *"
          required
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      {/* Email */}
      <div style={{ position: "relative" }}>
        <div style={iconWrap}><Icon name="mail" size={14} /></div>
        <input
          className="hf-input"
          type="email"
          placeholder="Email Address *"
          required
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
      </div>

      {/* State & City */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ position: "relative" }}>
          <div style={iconWrap}><Icon name="mappin" size={14} /></div>
          <select
            className="hf-select"
            required
            value={form.state}
            onChange={e => setForm({ ...form, state: e.target.value })}
          >
            <option value="">Select State *</option>
            {indianStates.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ position: "relative" }}>
          <div style={iconWrap}><Icon name="building" size={14} /></div>
          <input
            className="hf-input"
            placeholder="City *"
            required
            value={form.city}
            onChange={e => setForm({ ...form, city: e.target.value })}
          />
        </div>
      </div>

      {/* Stream */}
      <div style={{ position: "relative" }}>
        <div style={iconWrap}><Icon name="layers" size={14} /></div>
        <select
          className="hf-select"
          required
          value={form.stream}
          onChange={e => setForm({ ...form, stream: e.target.value })}
        >
          <option value="">Select Stream *</option>
          <option>Arts</option>
          <option>Science</option>
          <option>Commerce</option>
          <option>Other</option>
        </select>
      </div>

      {/* Consent */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 9, marginTop: 2 }}>
        <input
          type="checkbox"
          required
          checked={form.agreed}
          onChange={e => setForm({ ...form, agreed: e.target.checked })}
          style={{ accentColor: "#c2090a", width: 14, height: 14, cursor: "pointer", flexShrink: 0, marginTop: 2 }}
        />
        <p style={{ fontFamily: MONTSERRAT, color: "#666", fontSize: "0.69rem", lineHeight: 1.55, margin: 0 }}>
          By submitting, I agree to the{" "}
          <a href="#" style={{ color: "#c2090a", textDecoration: "none" }}>Privacy Policy</a>{" "}
          &amp;{" "}
          <a href="#" style={{ color: "#c2090a", textDecoration: "none" }}>Terms</a>{" "}
          and consent to receive communications via SMS/Email/WhatsApp.
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        style={{
          fontFamily: MONTSERRAT, background: "#c2090a", color: "#fff",
          border: "none", padding: "13px", borderRadius: 8,
          fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", marginTop: 2,
        }}
      >
        Apply Now →
      </button>
    </form>
  );
};

export default HeroEnquiryForm;