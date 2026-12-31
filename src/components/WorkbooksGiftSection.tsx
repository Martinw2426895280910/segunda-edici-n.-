import { Check, Gift } from 'lucide-react';
import {
  WA_LINKS,
  WORKBOOK_CHALLENGES,
  WORKBOOK_FEATURES,
} from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

export function WorkbooksGiftSection() {
  return (
    <section
      id="regalos"
      className="relative overflow-hidden bg-[#050914] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[520px] rounded-full bg-[#f5c451]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
            <Gift className="h-4 w-4 shrink-0" />
            <span>Promoción especial · 2 cuadernillos de regalo</span>
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.07] tracking-tight text-[#faf7f0]">
            Dos cuadernillos prácticos con{' '}
            <span className="text-[#f5c451]">cálculos matemáticos</span>, de
            regalo
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-[17px] leading-[1.72] text-[#d7d2c6]">
            <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-[#faf7f0]">
              Las biociencias modernas ya no se resuelven mirando un solo libro
              de texto ni memorizando fórmulas aisladas.
            </p>

            <p>
              Exigen mentes capaces de conectar la física del universo, la
              química de las moléculas y la fisiología de los seres vivos bajo
              un mismo rigor matemático. El{' '}
              <strong className="font-semibold text-[#f5c451]">
                Cuadernillo de 15 Problemas Resueltos de Anatomía Solar
              </strong>{' '}
              fue diseñado exactamente como un gimnasio intelectual para
              entrenar ese tipo de pensamiento.
            </p>

            <p>
              Al estudiar y resolver cada desafío —desde la fusión termonuclear
              en el núcleo solar hasta la penetración fotónica de los rayos UV
              en la epidermis, la asimilación diaria de CO₂ en las hojas, el
              balance térmico de un animal ectotermo o la columna estratosférica
              de ozono en Unidades Dobson— el estudiante desarrolla una ventaja
              real que trasciende la astrofísica. Aprende a traducir fenómenos
              biológicos complejos a ecuaciones claras, a modelar procesos
              continuos mediante cálculo integral (dosis acumuladas, perfiles de
              densidad, atenuación exponencial y flujos metabólicos) y a
              verificar si un número tiene sentido físico y biológico antes de
              aceptarlo como verdadero.
            </p>

            <p>
              Ese entrenamiento práctico forma el criterio que distingue a los
              investigadores, bioquímicos, médicos, biotecnólogos y docentes
              sobresalientes: no conformarse con repetir conceptos, sino saber
              cuantificar la vida, leer gráficas con ojo crítico y transferir un
              mismo método analítico de un sistema estelar a una célula humana,
              un cultivo agrícola o una tecnología médica.
            </p>

            <p className="text-[#faf7f0]">
              Cada página del cuadernillo —con sus consignas para resolver,
              resoluciones verificadas paso a paso, esquemas visuales y ejemplos
              similares de aplicación— convierte el estudio en una experiencia
              activa de descubrimiento.{' '}
              <span className="text-[#f5c451]">
                Porque las mentes brillantes no se miden por lo que memorizan,
                sino por la precisión y creatividad con la que resuelven
                problemas reales.
              </span>
            </p>

            <p className="pt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#a9a395]">
              Bioq. Dr. Martin White · Futura Biotech
            </p>
          </div>

          <div className="lg:col-span-5 lg:pt-2 space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
                Ejemplos de desafíos que vas a entrenar
              </p>
              <ul className="mt-5 space-y-5">
                {WORKBOOK_CHALLENGES.map((item) => (
                  <li key={item.index} className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#f5c451] pt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <p className="text-base font-semibold text-[#faf7f0] leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm text-[#b9b3a6] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
                En cada página encontrás
              </p>
              <ul className="mt-4 space-y-3">
                {WORKBOOK_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm sm:text-base text-[#e7e2d7]">
                    <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col items-start gap-3">
              <WhatsAppButton href={WA_LINKS.workbooks} size="lg" fullWidth>
                Quiero el libro + 2 cuadernillos gratis
              </WhatsAppButton>
              <p className="text-sm text-[#b9b3a6]">
                Envío directo por WhatsApp:{' '}
                <a
                  href={WA_LINKS.workbooks}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f5c451] underline underline-offset-4 hover:text-[#ffd875] transition-colors"
                >
                  presiona aquí
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
