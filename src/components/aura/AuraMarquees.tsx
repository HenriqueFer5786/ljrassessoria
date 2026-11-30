import styles from './AuraMarquees.module.css';

const wordsA = [
  'GESTÃO DE BENEFÍCIOS', 'AUDITORIA DE FATURAS', 'REDUÇÃO DE CARÊNCIAS',
  'SUPORTE AO COLABORADOR', 'PORTABILIDADE ATIVA', 'CONSULTORIA GRATUITA',
  'ATENDIMENTO EM ALFENAS',
];

const wordsB = [
  'SAÚDE EMPRESARIAL', 'PLANOS INDIVIDUAIS', 'PROTEÇÃO FAMILIAR',
  'PÓS-VENDA HUMANO', 'ECONOMIA REAL', 'COBERTURA NACIONAL', 'LJR ASSESSORIA',
];

function MarqueeRow({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  return (
    <div className={`${styles.band} ${reverse ? styles.orange : styles.green}`}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group} aria-hidden={copy === 1 ? true : undefined}>
            {words.map((word) => (
              <span key={word} className={styles.word}>
                {word}<span aria-hidden="true" className={styles.separator}>{reverse ? '●' : '✦'}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuraMarquees() {
  return (
    <section className={styles.section} aria-label="Diferenciais da LJR">
      <MarqueeRow words={wordsA} />
      <MarqueeRow words={wordsB} reverse />
    </section>
  );
}
