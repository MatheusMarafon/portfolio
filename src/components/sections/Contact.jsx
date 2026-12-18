import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Section from '../ui/Section';
import Button from '../ui/Button';
import EmailLink from '../ui/EmailLink';
import { profile, getSocial } from '../../data/profile';

const field =
  'w-full rounded-lg border border-white/20 bg-transparent px-4 py-3 text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-sky';

const Contact = () => {
  const [status, setStatus] = useState(null); // { ok, text }
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus({ ok: true, text: 'Mensagem enviada. Obrigado pelo contato!' });
        form.reset();
      } else {
        setStatus({ ok: false, text: 'Não foi possível enviar. Tente pelo e-mail.' });
      }
    } catch {
      setStatus({ ok: false, text: 'Não foi possível enviar. Tente pelo e-mail.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contato" title={<>Vamos <span className="text-gradient">conversar</span></>} kicker="Contato">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="min-w-0">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Aberto a conversas sobre vagas e oportunidades de crescimento. Respondo por e-mail.
          </p>
          <div className="mt-8">
            <EmailLink className="inline-flex items-center gap-3 break-all font-display text-xl text-fg hover:text-accent md:text-2xl">
              <Mail size={20} aria-hidden="true" className="shrink-0" /> {profile.email}
            </EmailLink>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <MapPin size={14} aria-hidden="true" /> {profile.location}
          </p>
          <div className="mt-6 flex gap-3">
            <Button href={getSocial('github').href} variant="secondary" aria-label={getSocial('github').aria} title={getSocial('github').title}>
              <Github size={16} aria-hidden="true" /> GitHub
            </Button>
            <Button href={getSocial('linkedin').href} variant="secondary" aria-label={getSocial('linkedin').aria} title={getSocial('linkedin').title}>
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-muted">Nome</label>
            <input id="name" name="name" type="text" autoComplete="name" required className={field} placeholder="Seu nome" />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-muted">E-mail</label>
            <input id="email" name="_replyto" type="email" autoComplete="email" required className={field} placeholder="voce@empresa.com" />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-muted">Mensagem</label>
            <textarea id="message" name="message" rows="4" required className={`${field} resize-none`} placeholder="Como posso ajudar?" />
          </div>
          <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mensagem'}</Button>
          <p role="status" aria-live="polite" className={`text-sm ${status?.ok ? 'text-accent' : 'text-red-400'}`}>{status?.text}</p>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
