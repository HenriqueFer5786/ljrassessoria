'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { contacts, defaultContactMessage, whatsappUrl } from '@/lib/contact';
import styles from './ContactModal.module.css';

export function openContactModal(message = defaultContactMessage) {
  window.dispatchEvent(new CustomEvent('ljr:contact', { detail: message }));
}

export function ContactModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState(defaultContactMessage);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const open = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      setMessage(typeof detail === 'string' && detail ? detail : defaultContactMessage);
      if (!element.open) element.showModal();
    };
    const intercept = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const target = event.target instanceof Element ? event.target.closest('a[data-contact-message]') : null;
      if (!target) return;
      event.preventDefault();
      openContactModal(target.getAttribute('data-contact-message') || defaultContactMessage);
    };
    window.addEventListener('ljr:contact', open);
    document.addEventListener('click', intercept);
    return () => {
      window.removeEventListener('ljr:contact', open);
      document.removeEventListener('click', intercept);
    };
  }, []);

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="contact-modal-title" aria-describedby="contact-modal-description"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.panel}>
        <button type="button" className={styles.close} aria-label="Fechar" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <div className={styles.mark}><MessageCircle size={25} strokeWidth={1.6} aria-hidden="true" /></div>
        <span className={styles.eyebrow}>LJR ASSESSORIA / ATENDIMENTO</span>
        <h2 id="contact-modal-title">Com quem você quer conversar?</h2>
        <p id="contact-modal-description">Escolha seu especialista e inicie uma conversa diretamente pelo WhatsApp.</p>
        <div className={styles.options}>
          {contacts.map(contact => (
            <a key={contact.phone} className={styles.option} href={whatsappUrl(message, contact.phone)} target="_blank" rel="noopener noreferrer" onClick={() => dialog.current?.close()}>
              <span className={styles.avatar} aria-hidden="true">{contact.initials}</span>
              <span className={styles.info}><strong>{contact.name}</strong><small>{contact.display}</small></span>
              <span className={styles.arrow}><ArrowUpRight size={20} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
        <div className={styles.footer}><span /> Atendimento humano e personalizado</div>
      </div>
    </dialog>
  );
}
