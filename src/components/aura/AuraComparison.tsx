'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, ChevronDown, CircleHelp, ClipboardList, Headset, ScanSearch, ShieldCheck, Wallet } from 'lucide-react';
import styles from './AuraComparison.module.css';

const comparisons = [
  { id: 'analise', feature: 'Análise de múltiplos planos', ljr: 'Estudo técnico das opções disponíveis para seu perfil.', others: 'A quantidade de operadoras comparadas pode variar.', detail: 'Pergunte quais operadoras foram avaliadas e quais critérios orientaram a recomendação.', icon: ScanSearch },
  { id: 'custo', feature: 'Custo da consultoria', ljr: 'Assessoria sem custo de consultoria para o cliente.', others: 'Confirme se existem taxas ou serviços adicionais.', detail: 'Compare o valor do plano, a coparticipação e eventuais cobranças adicionais antes de contratar.', icon: Wallet },
  { id: 'carencias', feature: 'Aproveitamento de carências', ljr: 'Avaliação de portabilidade e aproveitamento de carências.', others: 'O suporte à transição depende do serviço oferecido.', detail: 'Verifique as condições aplicáveis ao seu contrato antes de cancelar o plano atual.', icon: ShieldCheck },
  { id: 'posvenda', feature: 'Suporte pós-contratação', ljr: 'Acompanhamento contínuo para famílias e empresas.', others: 'O escopo de atendimento após a venda pode variar.', detail: 'Saiba com quem falar em caso de dúvidas sobre autorizações, inclusões e alterações contratuais.', icon: Headset },
  { id: 'reajustes', feature: 'Gestão de reajustes anuais', ljr: 'Análise técnica de faturas e apoio à renegociação.', others: 'A análise de reajustes pode não integrar o atendimento.', detail: 'Peça uma análise das condições de reajuste e das alternativas disponíveis para seu perfil.', icon: ClipboardList },
] as const;

export function AuraComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(comparisons[0].id);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="diferenciais" className={styles.section} aria-labelledby="comparison-title" data-visible={visible}>
      <header className={styles.header}>
        <span className={styles.eyebrow}><i /> Transparência na escolha</span>
        <h2 id="comparison-title">O que muda com a <span>LJR Assessoria?</span></h2>
        <p>Compare os pontos que fazem diferença na contratação e no acompanhamento do seu plano de saúde.</p>
      </header>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <span>5 critérios de avaliação</span>
          <span><CircleHelp size={15} strokeWidth={1.7} aria-hidden="true" /> Selecione um critério para saber mais</span>
        </div>

        <table className={styles.table}>
          <colgroup><col className={styles.criteriaCol} /><col className={styles.ljrCol} /><col className={styles.marketCol} /></colgroup>
          <thead>
            <tr>
              <th scope="col">Critério de avaliação</th>
              <th scope="col" className={styles.brandHeader}>
                <span className={styles.brandMark}><Image src="/images/brand/monograma-white.png" alt="" fill sizes="23px" className={styles.logo} /></span>
                <span>LJR Assessoria</span>
              </th>
              <th scope="col">Outras corretoras</th>
            </tr>
          </thead>

          {comparisons.map(({ id, feature, ljr, others, detail, icon: Icon }) => {
            const open = expanded === id;
            return (
              <tbody key={id} className={styles.group} data-open={open}>
                <tr className={styles.row}>
                  <th scope="row" className={styles.criteria}>
                    <button type="button" className={styles.toggle} aria-expanded={open} aria-controls={`comparison-detail-${id}`} onClick={() => setExpanded(previous => previous === id ? null : id)}>
                      <span className={styles.featureIcon}><Icon size={18} strokeWidth={1.7} aria-hidden="true" /></span>
                      <span>{feature}</span>
                      <ChevronDown size={16} strokeWidth={1.7} className={styles.chevron} aria-hidden="true" />
                    </button>
                  </th>
                  <td className={styles.ljrCell}>
                    <span className={styles.mobileLabel} aria-hidden="true">LJR Assessoria</span>
                    <div className={styles.cellContent}><span className={styles.check}><Check size={14} strokeWidth={2.4} aria-hidden="true" /></span><span>{ljr}</span></div>
                  </td>
                  <td className={styles.marketCell}>
                    <span className={styles.mobileLabel} aria-hidden="true">Outras corretoras</span>
                    <div className={styles.cellContent}><span className={styles.neutral} aria-hidden="true" /><span>{others}</span></div>
                  </td>
                </tr>
                <tr id={`comparison-detail-${id}`} className={styles.detailRow} hidden={!open}>
                  <td colSpan={3}><div className={styles.detail}><CircleHelp size={17} strokeWidth={1.8} aria-hidden="true" /><p><strong>O que vale observar:</strong> {detail}</p></div></td>
                </tr>
              </tbody>
            );
          })}
        </table>

        <div className={styles.mobileComparison}>
          <div className={styles.mobileToolbar}>
            <span>Compare os 5 critérios</span>
            <span>Toque para explorar</span>
          </div>
          <div className={styles.mobileList}>
            {comparisons.map(({ id, feature, ljr, others, detail, icon: Icon }, index) => {
              const open = mobileExpanded === id;
              return (
                <div key={id} className={styles.mobileItem} data-open={open}>
                  <h3 className={styles.mobileQuestion}>
                    <button
                      id={`mobile-comparison-trigger-${id}`}
                      type="button"
                      aria-expanded={open}
                      aria-controls={`mobile-comparison-panel-${id}`}
                      className={styles.mobileTrigger}
                      onClick={() => setMobileExpanded(previous => previous === id ? null : id)}
                    >
                      <span className={styles.mobileIcon}><Icon size={18} strokeWidth={1.7} aria-hidden="true" /></span>
                      <span className={styles.mobileFeature}>{feature}</span>
                      <span className={styles.mobileIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <ChevronDown className={styles.mobileChevron} size={17} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`mobile-comparison-panel-${id}`} aria-labelledby={`mobile-comparison-trigger-${id}`} role="region" hidden={!open} className={styles.mobilePanel}>
                    <div className={styles.mobilePair}>
                      <div className={styles.mobileLjr}>
                        <div className={styles.mobileBrand}>
                          <span className={styles.mobileBrandMark}><Image src="/images/brand/monograma-white.png" alt="" fill sizes="18px" className={styles.logo} /></span>
                          <span>LJR Assessoria</span>
                        </div>
                        <p>{ljr}</p>
                      </div>
                      <div className={styles.mobileMarket}>
                        <div className={styles.mobileMarketTitle}>Outras corretoras</div>
                        <p>{others}</p>
                      </div>
                    </div>
                    <details className={styles.mobileTip}>
                      <summary><CircleHelp size={15} strokeWidth={1.7} aria-hidden="true" /><span>O que vale observar</span><ChevronDown size={14} aria-hidden="true" /></summary>
                      <p>{detail}</p>
                    </details>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <footer className={styles.footer}>
          <p>Mais clareza para escolher. Mais suporte depois da contratação.</p>
          <a href="#contato" data-contact-message="" className={styles.cta}>Fazer comparativo gratuito <ArrowRight size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}
