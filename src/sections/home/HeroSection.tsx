import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { MonogramAssembly } from '@/components/brand/MonogramAssembly';
import { services } from '@/content/services';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <Container className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true" />Assessoria especializada em saúde suplementar</p>
          <h1 id="home-title" className={styles.title}>Seu plano de saúde. <span>Uma escolha bem acompanhada.</span></h1>
          <p className={styles.description}>Orientação especializada para empresas, pessoas e famílias. Da escolha do plano ao acompanhamento após a contratação.</p>
          <div className={styles.actions}>
            <ButtonLink href="#contato">Fale com um especialista <span aria-hidden="true">↗</span></ButtonLink>
            <Link className={styles.secondary} href="#solucoes">Conheça as soluções <span aria-hidden="true">↓</span></Link>
          </div>
          <div className={styles.proof}>
            <strong>10<span>+</span></strong>
            <p>Anos de experiência dos profissionais em saúde suplementar.<span>Alfenas e região</span></p>
          </div>
        </div>
        <MonogramAssembly />
        <nav className={styles.journeys} aria-label="Encontre sua solução">
          {services.map(service => (
            <Link className={styles.journey} key={service.slug} href={'/' + service.slug}>
              <span><strong>{service.label}</strong><small>{service.description}</small></span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
