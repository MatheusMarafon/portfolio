import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';

const EMAIL = 'marafonmatheus1@gmail.com';

const field = "w-full bg-transparent border border-white/20 rounded-lg px-4 py-3 text-paper placeholder:text-muted/70 focus:border-sky outline-none transition-colors";

const Contact = () => {
  const { t } = useLanguage();
  const c = t.contact;
  const [status, setStatus] = useState(null); // { ok, text }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    try {
      const res = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus({ ok: true, text: c.success });
        form.reset();
      } else {
        setStatus({ ok: false, text: c.error });
      }
    } catch {
      setStatus({ ok: false, text: c.error });
    }
  };

  return (
    <section id="contato" aria-labelledby="contato-title" className="max-w-6xl mx-auto px-6 py-24">
      <SectionTitle id="contato-title">{c.title} <span className="text-gradient">{c.title_highlight}</span></SectionTitle>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-muted leading-relaxed max-w-md">{c.desc}</p>
          <p className="mt-8">
            <a href={`mailto:${EMAIL}`} className="font-display text-xl md:text-2xl text-paper hover:text-accent transition-colors break-all">
              {EMAIL}
            </a>
          </p>
          <p className="mt-3 text-sm text-muted">Campinas, SP · Brasil</p>
          <p className="mt-6 flex gap-5 text-sm">
            <a href="https://github.com/MatheusMarafon" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-paper transition-colors">GitHub</a>
          </p>
        </div>

        <form onSubmit={handleSubmit} action="https://formspree.io/f/xrbyayjl" method="POST" className="space-y-5">
          <div>
            <label htmlFor="name" className="block font-mono text-xs text-muted mb-2">{c.name_label}</label>
            <input id="name" type="text" name="name" className={field} placeholder={c.name_placeholder} required />
          </div>
          <div>
            <label htmlFor="email" className="block font-mono text-xs text-muted mb-2">{c.email_label}</label>
            <input id="email" type="email" name="_replyto" className={field} placeholder={c.email_placeholder} required />
          </div>
          <div>
            <label htmlFor="message" className="block font-mono text-xs text-muted mb-2">{c.msg_label}</label>
            <textarea id="message" name="message" rows="4" className={`${field} resize-none`} placeholder={c.msg_placeholder} required />
          </div>
          <button type="submit" className="btn-primary px-7 py-3 font-semibold rounded-md">
            {c.btn_send}
          </button>
          <p role="status" aria-live="polite" className={`text-sm ${status?.ok ? 'text-accent' : 'text-red-400'}`}>
            {status?.text}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
