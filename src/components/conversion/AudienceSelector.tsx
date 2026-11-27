import Link from 'next/link';
import { services } from '@/content/services';
import styles from './AudienceSelector.module.css';

const copy = {
  empresa: { title: 'Minha empresa', description: 'Saúde para quem faz seu negócio crescer.' },
  familia: { title: 'Minha família', description: 'Orientação para cuidar de quem você ama.' },
  individual: { title: 'Para mim', description: 'Uma escolha alinhada à sua realidade.' },
} as const;

export function AudienceSelector() {
  return (
    <div className={styles.selector}>
      <p className={styles.kicker}>Encontre sua solução</p>
      <h2 className={styles.heading}>Para quem você busca um plano?</h2>
      <ul className={styles.list}>
        {services.map(service => {
          const item = copy[service.profile];
          return (
            <li key={service.slug}>
              <Link href={'/' + service.slug} className={styles.option}>
                <span className={styles.text}><strong>{item.title}</strong><span>{item.description}</span></span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
