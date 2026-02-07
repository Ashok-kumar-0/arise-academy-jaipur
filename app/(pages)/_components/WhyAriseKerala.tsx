"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";


const WhyAriseKeralaData = [
  {
    title: "Trained More Than 5000+ Medicos",
    icon: (
      <svg viewBox="0 0 512 512" className="w-22 h-22 fill-current">
        <path d="m460.2,402.1h-78.9v-77.1c15.1-17.1 24.2-39.3 24.2-63.6 0-53.6-44.4-97.1-99-97.1-54.6,0-99,43.6-99,97.1 0,24.3 9.1,46.5 24.2,63.6v77.1h-179.9v-350.3h408.3v350.3zm-153.7,10.1l-33.7,25.9v-85.3c10.5,3.7 21.9,5.8 33.7,5.8 11.8,0 23.2-2 33.7-5.8v85.3l-33.7-25.9zm0-94.4c-32.1,0-58.2-25.3-58.2-56.4s26.1-56.4 58.2-56.4c32.1,0 58.2,25.3 58.2,56.4s-26.1,56.4-58.2,56.4zm174.1-306.8h-449.2c-11.3,0-20.4,9.1-20.4,20.4v391.1c0,11.3 9.1,20.4 20.4,20.4h200.3v38.1c0,16.5 19,25.9 32.1,15.8l42.7-32.8 42.7,32.8c13.1,10.1 32.1,0.7 32.1-15.8v-38.1h99.3c11.3,0 20.4-9.1 20.4-20.4v-391.1c0-11.3-9.1-20.4-20.4-20.4z" />
        <path d="m151.1,144.9h209.7c11.3,0 20.4-9.1 20.4-20.4 0-11.3-9.1-20.4-20.4-20.4h-209.7c-11.3,0-20.4,9.1-20.4,20.4 0,11.2 9.2,20.4 20.4,20.4z" />
      </svg>
    ),
  },
  {
    title: "All 19 Subjects Covered",
    icon: (
      <svg
        viewBox="0 0 64 64"
        className="w-22 h-22 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="18" width="16" height="40" rx="1" />
        <rect x="24" y="6" width="16" height="52" rx="1" />
        <rect x="42" y="26" width="16" height="32" rx="1" />

        {/* windows */}
        <rect x="10" y="22" width="4" height="4" />
        <rect x="10" y="30" width="4" height="4" />
        <rect x="10" y="38" width="4" height="4" />

        <rect x="28" y="10" width="4" height="4" />
        <rect x="28" y="18" width="4" height="4" />
        <rect x="28" y="26" width="4" height="4" />

        <rect x="46" y="30" width="4" height="4" />
        <rect x="46" y="38" width="4" height="4" />
      </svg>

    ),
  },
  {
    title: "Dedicated Arise App",
    icon: (
      <svg viewBox="0 0 1024 1024" className="w-22 h-22 fill-current">
        <path d="M744 62H280c-35.3 0-64 28.7-64 64v768c0 35.3 28.7 64 64 64h464c35.3 0 64-28.7 64-64V126c0-35.3-28.7-64-64-64zm-8 824H288V134h448v752zM472 784a40 40 0 1 0 80 0 40 40 0 1 0-80 0z" />
      </svg>
    ),
  },
  {
    title: "24 hrs Available Reading Room",
    icon: (
      <svg
        viewBox="0 0 512 512"
        className="w-22 h-22 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="m217.1,274c9.2-8.4 15.6-14.8 19.2-19.3 5.3-6.7 9.2-13.2 11.7-19.4 2.5-6.1 3.7-12.6 3.7-19.4 0-12-4.3-22-12.9-30-8.6-8.1-20.5-12.1-35.5-12.1-13.8,0-25.2,3.5-34.4,10.4-9.2,7-14.6,18.4-16.3,34.4l29.2,2.9c0.6-8.5 2.6-14.5 6.2-18.2 3.6-3.6 8.5-5.5 14.6-5.5 6.2,0 11,1.7 14.5,5.2 3.5,3.5 5.3,8.5 5.3,14.9 0,5.9-2,11.8-6,17.8-3,4.3-11.1,12.6-24.3,24.8-16.4,15.1-27.4,27.2-32.9,36.3-5.6,9.1-8.9,18.8-10,28.9h102.6v-26.9h-58.2c1.5-2.6 3.5-5.3 6-8 2.4-2.9 8.3-8.4 17.5-16.8z" />
        <path d="m357.3,325.7v-30.4h19v-25.5h-19v-96h-24.6l-66.3,96.1v25.4h62.5v30.4h28.4zm-63.5-56l35.1-51.7v51.7h-35.1z" />
        <path d="m480.1,63.2c-11.1-0.9-21,7.2-22,18.3l-2.6,29.6c-45.3-61-118.4-100.5-200.8-100.1-136.7,0.7-246.3,110.1-246,245.5 0.2,135.1 110.9,244.5 247.3,244.5 45.3,0 87.7-12.1 124.2-33.1 10.6-6.1 13.5-20 6.2-29.8-6.3-8.4-17.9-10.7-27-5.4-30.4,17.5-65.7,27.5-103.4,27.5-113.8,0-206-91.3-206.1-204-0.1-113.1 91.9-204.4 206.1-204.4 69.8,0 131.4,34.3 168.7,86.9l-32.2-2.8c-11.2-0.9-21,7.2-22,18.3-1,11.1 7.3,20.8 18.4,21.8l80.5,7c0.6,0 1.2,0.1 1.8,0.1 10.4,0 19.3-7.9 20.2-18.3l7.1-79.7c1.1-11.1-7.2-20.9-18.4-21.9z" />
      </svg>

    ),
  },
];


export default function WhyAriseKerala() {
  // ✅ ALL hooks must be inside component
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [openForm, setOpenForm] = useState(false);

  // prevent background scroll
  useEffect(() => {
    document.body.style.overflow = openForm ? "hidden" : "";
  }, [openForm]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email))
      return "Enter a valid email";
    if (!/^[6-9]\d{9}$/.test(formData.phone))
      return "Enter a valid 10-digit Indian number";
    if (!formData.message.trim()) return "Message is required";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      setSuccess("Form submitted successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="relative w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/classroom2.jpg)" }}
        />
        <div className="absolute inset-0 bg-black/30 " />

        <div className="relative z-10 max-w-7xl mx-auto p-2 sm:px-6 py-16 text-center">
          <h2 className="md:text-4xl font-bold text-white mb-12" data-aos="fade-down">
            Why Arise Kerala?
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {WhyAriseKeralaData.map((item, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center text-white transition hover:-translate-y-2 hover:shadow-2xl"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="mb-4 text-blue-950">{item.icon}</div>
                <h3 className="text-sm font-semibold text-center text-blue-950">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          <button
            onClick={() => setOpenForm(true)}
            className="mt-14 mx-auto px-8 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-900 flex items-center transition"
          >
            <Icon
              icon="mdi:arrow-right-circle-outline"
              className="text-white-500 text-2xl gb-white"
            />

            Get in Touch With Us
          </button>
        </div>
      </section>

      {/* POPUP */}
      {openForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="relative bg-white/40 backdrop-blur-xl w-full max-w-sm rounded-2xl shadow-xl p-8 animate-scaleIn">
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-2 right-4 text-4xl text-white hover:text-green-500"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-green-900">
              Get in touch with us
            </h2>

            {error && <p className="text-red-600 text-sm">{error}</p>}
            {success && <p className="text-green-600 text-sm">{success}</p>}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" className="border rounded px-4 py-2" />
              <input name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" className="border rounded px-4 py-2" />
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Contact Number" className="border rounded px-4 py-2" />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows={3} className="border rounded px-4 py-2" />

              <button disabled={loading} className="bg-green-700 text-white py-3 rounded">
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out;
        }
      `}</style>
    </>
  );
}
