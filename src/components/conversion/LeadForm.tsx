'use client';

import { useState } from 'react';
import { openContactModal } from '@/components/conversion/ContactModal';

const profiles = { empresa: 'minha empresa', familia: 'minha família', individual: 'mim' };
const intents = { contratar: 'contratar um plano', revisar: 'avaliar meu plano atual', duvidas: 'esclarecer dúvidas' };

type Profile = keyof typeof profiles;
type Intent = keyof typeof intents;

export function LeadForm({ initialProfile = 'empresa' }: { initialProfile?: Profile }) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [intent, setIntent] = useState<Intent>('contratar');
  const message = ('Olá, LJR! Gostaria de ' + intents[intent] + ' para ' + profiles[profile] + '.');
  return <div className="lead-form">
    <fieldset><legend>Para quem você procura um plano?</legend>
      {Object.entries(profiles).map(([value, label]) => <label key={value}><input type="radio" name="profile" value={value} checked={profile === value} onChange={() => setProfile(value as Profile)} />{label === 'mim' ? 'Para mim' : label}</label>)}
    </fieldset>
    <fieldset><legend>Como podemos ajudar?</legend>
      {Object.entries(intents).map(([value, label]) => <label key={value}><input type="radio" name="intent" value={value} checked={intent === value} onChange={() => setIntent(value as Intent)} />{label}</label>)}
    </fieldset>
    <button type="button" onClick={() => openContactModal(message)} className="button button--primary">Conversar pelo WhatsApp</button>
    <p className="small">Não informe dados de saúde nesta etapa.</p>
  </div>;
}
