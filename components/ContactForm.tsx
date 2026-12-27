import React, { useState } from 'react';

const empty = { name: '', company: '', email: '', phone: '', story: '', 'bot-field': '' };

const ContactForm: React.FC = () => {
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData({ ...data, [e.target.name]: e.target.value });

  // Delivered by Netlify Forms. Field names must match the hidden "contact" form in index.html.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...data }).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      setData(empty);
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="ep-form ep-form--sent" role="status">
        <h3>Thanks, we have your message.</h3>
        <p>We usually reply within 4 to 5 hours.</p>
      </div>
    );
  }

  return (
    <form className="ep-form" onSubmit={handleSubmit}>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input type="text" name="bot-field" value={data['bot-field']} onChange={set} hidden tabIndex={-1} autoComplete="off" />
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" value={data.name} onChange={set} />
      </label>
      <label>
        Business name
        <input type="text" name="company" required autoComplete="organization" value={data.company} onChange={set} />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" value={data.email} onChange={set} />
      </label>
      <label>
        Phone (optional)
        <input type="tel" name="phone" autoComplete="tel" value={data.phone} onChange={set} />
      </label>
      <label className="ep-form__wide">
        What’s the story you’d like to tell?
        <textarea name="story" rows={5} required value={data.story} onChange={set} />
      </label>
      {status === 'error' && (
        <p role="alert" className="ep-form__wide ep-form__error">
          Your message didn’t send. Try again, or email us at{' '}
          <a href="mailto:info@epiphanyunltd.com">info@epiphanyunltd.com</a>.
        </p>
      )}
      <button type="submit" className="ep-btn ep-form__wide" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send'}
      </button>
    </form>
  );
};

export default ContactForm;
