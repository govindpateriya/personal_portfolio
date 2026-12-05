import { impact } from '../data/portfolio';
import { Container, Reveal } from './ui';

export const Impact = () => (
  <section aria-label="Impact" className="pb-8 pt-12 sm:pt-16">
    <Container>
      <Reveal>
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-card lg:grid-cols-4">
          {impact.map((m, i) => (
            <div
              key={m.label}
              className={`flex flex-col gap-1.5 p-5 sm:p-8 ${i % 2 ? 'border-l border-line' : ''} ${
                i > 1 ? 'border-t border-line lg:border-t-0' : ''
              } ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="order-2 mt-1 text-sm font-medium sm:text-[15px]">{m.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.04em] sm:text-[52px] sm:leading-none">{m.value}</dd>
              <dd className="order-3 font-mono text-xs leading-relaxed text-subtle">{m.context}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Container>
  </section>
);
