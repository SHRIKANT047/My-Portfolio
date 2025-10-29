// src/components/Contact.jsx
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone } from 'lucide-react';

const Contact = () => {
  const form = useRef();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const serviceId = 'service_lc77sv8';
  const templateId = 'template_fk4tkzw';
  const publicKey = 'AGIBqYrlIo87G37Fg';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(true);
      console.error('EmailJS error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Get In Touch</h2>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Contact Details */}
        <div className="flex flex-col justify-center h-full space-y-6">
          <h3 className="text-4xl font-bold mb-4">Let's Connect</h3>
          <p className="text-lg text-slate-300 mb-6">
            I would love to hear from you! Whether you have an idea for a project, a question about my work, or just want to say hello — feel free to reach out. I reply as soon as possible!
          </p>
          <div className="space-y-4">
            <a
              href="mailto:shrikantpandey5984@gmail.com"
              className="flex items-center space-x-3 text-white hover:text-blue-400 transition-colors duration-300"
              aria-label="Email me at shrikantpandey5984@gmail.com"
            >
              <Mail size={24} />
              <span>shrikantpandey5984@gmail.com</span>
            </a>
            <a
              href="tel:+916267164591"
              className="flex items-center space-x-3 text-white hover:text-blue-400 transition-colors duration-300"
              aria-label="Call or WhatsApp me at +91 6267164591"
            >
              <Phone size={24} />
              <span>+91 6267164591</span>
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="max-w-2xl mx-auto w-full">
          <form ref={form} onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            <input
              type="text"
              name="user_name"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:border-[#FF4B00]"
              required
            />
            <input
              type="email"
              name="user_email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:border-[#FF4B00]"
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:border-[#FF4B00]"
              required
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#FF4B00] hover:bg-[#E54500] text-white font-bold py-3 px-6 rounded-md text-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {success && (
              <p className="text-green-500 text-center mt-4">Message sent successfully!</p>
            )}
            {error && (
              <p className="text-red-500 text-center mt-4">Failed to send message. Please try again.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
