import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { AudienceSelector } from '@/components/conversion/AudienceSelector';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <Container className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true" /> Assessoria especializada em saúde suplementar</p>
          <h1 id="home-title" className={styles.title}>Seu plano de saúde. <span>Uma escolha bem acompanhada.</span></h1>
          <p className={styles.description}>Orientação especializada para empresas, pessoas e famílias. Da escolha do plano ao suporte após a contratação.</p>
          <div className={styles.actions}>
            <ButtonLink href="#contato">Fale com um especialista <span aria-hidden="true">↗</span></ButtonLink>
            <Link className={styles.secondary} href="#solucoes">Conheça as soluções <span aria-hidden="true">↓</span></Link>
          </div>
          <div className={styles.proof}>
            <strong>10<span>+</span></strong>
            <p>Anos de experiência dos profissionais<br />em saúde suplementar.</p>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.visualIntro}>
            <p>O cuidado começa na escolha.</p>
            <span>Alfenas e região</span>
          </div>
          <AudienceSelector />
          <div className={styles.visualFooter}>
            <span className={styles.statusDot} aria-hidden="true" />
            <p>Da contratação ao pós-venda.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
