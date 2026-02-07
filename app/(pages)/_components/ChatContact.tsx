"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React, { useState } from "react";

function WhyChooseAndForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
    <section className="bg-green-50 py-2">
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT */}
          <div>
            <div className="relative mb-8 h-72">
              <Image
                src="/images/classroom2.jpg"
                alt="Classroom"
                width={600}
                height={300}
                className="w-3/4 h-48 object-cover rounded-xl shadow-lg animate-float2"
                priority
              />
              <Image
                src="/images/classroom1.jpg"
                alt="Students"
                width={500}
                height={300}
                className="w-2/3 h-48 object-cover rounded-xl shadow-lg absolute top-24 left-20 md:left-48 animate-float1"
              />
            </div>

            <h3 className="text-2xl font-bold text-blue-900 mb-4 hover-text">
              Why Choose ARISE?
            </h3>

            <ul className="space-y-1">
              {[
                "20,000+ successful students | 74% FMGE success rate",
                "Updated, exam-focused study material",
                "Experienced & dedicated faculty",
                "Modern campus with hostel & reading room",
                "Supportive learning environment",
              ].map((text, i) => (
                <li key={i} className="flex gap-3 text-gray-700">
                  <span className="text-green-600 mt-1">✔</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-white max-w-sm rounded-2xl shadow-lg p-8 mx-auto">
            <h2 className="text-2xl font-bold text-green-900">
              Get in touch with us
            </h2>

            <p className="text-gray-600 text-sm my-5">
              "Join ARISE Medical Academy and prepare confidently for FMGE."
            </p>

            {error && (
              <p className="text-red-600 text-sm mb-3">{error}</p>
            )}
            {success && (
              <p className="text-green-600 text-sm mb-3">{success}</p>
            )}

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Your Name"
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="Your Email"
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Contact Number"
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows={3}
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition font-semibold disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>

              <button
                type="button"
                onClick={() =>
                  window.open("https://wa.me/918136932666", "_blank")
                }
                className="bg-blue-800 text-white py-3 rounded-lg hover:bg-blue-900 transition font-semibold flex items-center justify-center gap-2 group"
              >
                <Icon
                  icon="mdi:whatsapp"
                  className="text-2xl text-green-400 group-hover:scale-110 transition"
                />
                <span className="group-hover:scale-105 transition">
                  Chat Now
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseAndForm;
