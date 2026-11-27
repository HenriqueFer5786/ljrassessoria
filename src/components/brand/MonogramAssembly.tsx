import Image from 'next/image';
import styles from './MonogramAssembly.module.css';

const basePath = '/images/monograma';

const fragments = [
  { file: '01-letra-l.png', position: 'letterL' },
  { file: '02-letra-j.png', position: 'letterJ' },
  { file: '03-letra-r.png', position: 'letterR' },
  { file: '04-arco.png', position: 'arc' },
] as const;

export function MonogramAssembly() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.halo} />
      <div className={styles.orbit} />
      <div className={styles.artwork}>
        {fragments.map(({ file, position }) => (
          <div key={file} className={styles.fragment + ' ' + styles[position]}>
            <Image src={basePath + '/' + file} alt="" fill sizes="(max-width: 640px) 160px, 240px" loading="eager" />
          </div>
        ))}
        <div className={styles.complete}>
          <Image src={basePath + '/05-monograma-completo.png'} alt="" fill sizes="(max-width: 640px) 85vw, (max-width: 1024px) 480px, 42vw" preload />
        </div>
      </div>
      <div className={styles.caption}>
        <span>Orientação. Cuidado. Confiança.</span>
        <span>Da contratação ao pós-venda.</span>
      </div>
    </div>
  );
}
