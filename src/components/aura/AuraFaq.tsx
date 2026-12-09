'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessagesSquare } from 'lucide-react';
import styles from './AuraFaq.module.css';

const faqs = [
  {
    q: 'A consultoria da LJR Assessoria tem algum custo para mim ou para minha empresa?',
    a: 'Não. Nosso trabalho de assessoria, estudo comparativo, levantamento de rede e suporte contínuo é 100% gratuito para o cliente. Somos remunerados diretamente pelas operadoras parceiras, sem qualquer acréscimo no valor da mensalidade.',
  },
  {
    q: 'Posso trocar de plano sem cumprir novas carências?',
    a: 'É possível trocar de plano aproveitando carências já cumpridas por meio da portabilidade, desde que atendidos os requisitos aplicáveis da ANS. A LJR analisa as condições do seu contrato.',
  },
  {
    q: 'A partir de quantas vidas uma empresa pode contratar?',
    a: 'Existem opções de planos empresariais (PME) a partir de 2 vidas, com CNPJ ativo ou MEI, conforme as condições de elegibilidade e contratação de cada operadora.',
  },
  {
    q: 'Qual é o diferencial do pós-venda da LJR Assessoria?',
    a: 'Continuamos prestando suporte ativo durante a vigência do contrato: acompanhamos autorizações médicas, auxiliamos o RH na movimentação cadastral e realizamos auditoria técnica nos reajustes anuais.',
  },
  {
    q: 'Quais operadoras a LJR comercializa em Alfenas e região?',
    a: 'Trabalhamos com as principais operadoras com rede hospitalar e ambulatorial em Alfenas e no Sul de Minas, incluindo Unimed, Amil, Bradesco Saúde, SulAmérica, NotreDame Intermédica, entre outras.',
  },
];

export function AuraFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="faq" className={styles.section} aria-labelledby="faq-title" data-visible={visible}>
      <div className={styles.layout}>
        <header className={styles.header}>
          <span className={styles.eyebrow}><i /> Central de dúvidas</span>
          <h2 id="faq-title" className={styles.title}>
            Tudo o que você precisa <span>saber.</span>
          </h2>
          <p className={styles.intro}>Informação clara para tomar decisões com segurança.</p>
        </header>

        <div className={styles.accordion}>
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div className={styles.item} key={faq.q} data-open={open}>
                <h3 className={styles.question}>
                  <button
                    id={`faq-trigger-${index}`}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(previous => previous === index ? null : index)}
                  >
                    <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.questionText}>{faq.q}</span>
                    <span className={styles.toggleIcon} aria-hidden="true"><i /><i /></span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  aria-hidden={!open}
                  className={styles.answer}
                >
                  <div className={styles.answerInner}><p>{faq.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className={styles.support} aria-label="Atendimento especializado">
          <div className={styles.supportIcon}><MessagesSquare size={22} strokeWidth={1.6} aria-hidden="true" /></div>
          <div className={styles.supportCopy}>
            <h3>Ainda ficou alguma dúvida?</h3>
            <p>Converse diretamente com nossa equipe.</p>
            <a href="#contato" data-contact-message="" className={styles.cta}>Falar com especialista <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" /></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
