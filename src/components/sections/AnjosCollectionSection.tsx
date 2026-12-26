import { generateNotifyWhatsAppLink } from '../../utils/whatsapp'
import './AnjosCollectionSection.css'

const regions = [
  { id: 'norte', name: 'Norte', file: '01-norte.png', width: 1024, height: 1536,
    states: 'Acre · Amapá · Amazonas · Pará · Rondônia · Roraima · Tocantins',
    inspiration: 'Folhas da floresta, rios, flores e tramas geométricas em rendados autorais.' },
  { id: 'nordeste', name: 'Nordeste', file: '02-nordeste.png', width: 1024, height: 1536,
    states: 'Alagoas · Bahia · Ceará · Maranhão · Paraíba · Pernambuco · Piauí · Rio Grande do Norte · Sergipe',
    inspiration: 'Inspirações na renascença, renda irlandesa, bilro e bordado filé, junto a motivos regionais autorais.' },
  { id: 'centro-oeste', name: 'Centro-Oeste', file: '03-centro-oeste.png', width: 1024, height: 1536,
    states: 'Distrito Federal · Goiás · Mato Grosso · Mato Grosso do Sul',
    inspiration: 'Flores do Cerrado, águas do Pantanal e curvas de Brasília em rendados autorais.' },
  { id: 'sudeste', name: 'Sudeste', file: '04-sudeste.png', width: 1024, height: 1536,
    states: 'Espírito Santo · Minas Gerais · Rio de Janeiro · São Paulo',
    inspiration: 'Orquídeas, volutas barrocas, ondas e flores de café em rendados autorais.' },
  { id: 'sul', name: 'Sul', file: '05-sul.png', width: 1536, height: 1024,
    states: 'Paraná · Santa Catarina · Rio Grande do Sul',
    inspiration: 'Araucárias, campos e inspiração na renda de bilro catarinense.' },
]

export function AnjosCollectionSection() {
  return (
    <section className="anjos-collection" id="anjos-do-brasil" aria-labelledby="anjos-title">
      <details className="anjos-collection__class">
        <summary className="anjos-collection__summary">
          <span className="anjos-collection__summary-copy">
            <span className="pill-tag">CLASSE · COLEÇÃO EM DESENVOLVIMENTO</span>
            <span className="anjos-collection__summary-title" id="anjos-title">ANJOS DO <span className="section-title__accent">BRASIL.</span></span>
            <span className="anjos-collection__summary-text">27 conceitos regionais inspirados em rendas e motivos autorais. Abra para conhecer as pranchas.</span>
          </span>
          <span className="anjos-collection__summary-action" aria-hidden="true">VER COLEÇÃO <span>+</span></span>
        </summary>
        <div className="anjos-collection__content">
          <p className="anjos-collection__note">
            Conceitos visuais em desenvolvimento. As imagens são ilustrativas;
            medidas, materiais e disponibilidade serão definidos após a criação e os testes dos modelos.
          </p>
          <div className="anjos-collection__grid" role="list" aria-label="Anjos do Brasil por região">
            {regions.map((region) => (
              <article className="anjos-region" key={region.id} role="listitem" aria-labelledby={`anjos-${region.id}`}>
                <a className="anjos-region__image" href={`/images/anjos-do-brasil/${region.file}`}
                  target="_blank" rel="noopener noreferrer" aria-label={`Ampliar prancha Anjos do Brasil — ${region.name}`}>
                  <img src={`/images/anjos-do-brasil/${region.file}`} width={region.width} height={region.height}
                    alt={`Prancha conceitual dos anjos da região ${region.name}: ${region.states}.`}
                    loading="lazy" decoding="async" />
                </a>
                <div className="anjos-region__body">
                  <span className="status-tag status-tag--development">EM DESENVOLVIMENTO · CONCEITO</span>
                  <h4 id={`anjos-${region.id}`}>Anjos do Brasil — {region.name}</h4>
                  <p>{region.inspiration}</p>
                  <p className="anjos-region__states">{region.states}</p>
                  <div className="anjos-region__actions">
                    <a className="btn btn-outline btn-sm" href={generateNotifyWhatsAppLink(`Anjos do Brasil — ${region.name}`)}
                      target="_blank" rel="noopener noreferrer" aria-label={`Ser avisado sobre o lançamento dos Anjos do Brasil — ${region.name}`}>
                      QUERO SER AVISADO
                    </a>
                    <a className="btn btn-ghost btn-sm" href={`/images/anjos-do-brasil/${region.file}`}
                      target="_blank" rel="noopener noreferrer" aria-label={`Ver todos os desenhos dos Anjos do Brasil — ${region.name}`}>AMPLIAR DESENHOS ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </details>
    </section>
  )
}
