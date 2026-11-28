import type { CSSProperties } from 'react';
import styles from './TypeReveal.module.css';

type Props = {
  text: string;
  delay?: number;
  interval?: number;
};

export function TypeReveal({ text, delay = 0, interval = 24 }: Props) {
  let offset = 0;
  return (
    <span className={styles.root}>
      <span className={styles.accessible}>{text}</span>
      <span aria-hidden="true" className={styles.visual}>
        {text.split(/(\s+)/).map((word, wordIndex) => {
          if (/^\s+$/.test(word)) {
            offset += Array.from(word).length;
            return word;
          }
          const start = offset;
          const characters = Array.from(word);
          offset += characters.length;
          return (
            <span key={wordIndex} className={styles.word}>
              {characters.map((character, index) => (
                <span key={index} className={styles.character} style={{ '--type-delay': `${delay + (start + index) * interval}ms` } as CSSProperties}>{character}</span>
              ))}
            </span>
          );
        })}
      </span>
    </span>
  );
}
