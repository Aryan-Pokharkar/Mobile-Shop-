import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, type: '', message: '' });

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = 'Only letters allowed in name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Only lowercase .gmail.com emails allowed';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const isDuplicate = (data) => {
    const stored = JSON.parse(localStorage.getItem('contactForms')) || [];
    return stored.some(
      (entry) =>
        entry.email === data.email &&
        entry.message === data.message
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    setToast({ show: false, message: '', type: '' });

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isDuplicate(formData)) {
      setToast({
        show: true,
        type: 'error',
        message: 'This message was already sent!',
      });
      setFormData({ name: '', email: '', subject: '', message: '' }); // Clear fields
      setTimeout(() => setToast({ show: false }), 3000);
      return;
    }

    const stored = JSON.parse(localStorage.getItem('contactForms')) || [];
    stored.push(formData);
    localStorage.setItem('contactForms', JSON.stringify(stored));

    setToast({
      show: true,
      type: 'success',
      message: 'Message sent successfully!',
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setToast({ show: false }), 3000);
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section className="mt-20 py-14 px-4 bg-gradient-to-r from-blue-50/70 to-slate-100/70">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md shadow-xl rounded-xl p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>
            <div>
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>
          </div>

          <div>
            <input
              name="subject"
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}
          </div>

          <div>
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 font-semibold shadow-lg"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Toast Message (Top Center) */}
      {toast.show && (
        <div
          className={`fixed top-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg z-50 text-white ${
            toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
          }`}
        >
          {toast.message}
        </div>
      )}
    </section>
  );
};

export default Contact;
