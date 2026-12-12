import {measure} from '../utils/measurement';
import React, { useState, useEffect } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Send } from 'lucide-react';
import {
  B2B_SEGMENTS,
  OFFICIAL_CHANNELS,
  SegmentId,
} from '../data/b2bCatalog';
import { COMMERCIAL_INQUIRY_LINES } from '../data/products';
import { trackWhatsAppClick } from '../utils/analytics';
import { TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface B2BQuoteSectionProps {
  selectedSegment: SegmentId;
  selectedProductNames: string[];
  onToggleProductName: (productName: string) => void;
}

const FREQUENCY_OPTIONS = [
  'Pedido inicial para avaliação',
  'Reposição semanal',
  'Reposição quinzenal',
  'Reposição mensal',
];

export const B2BQuoteSection: React.FC<B2BQuoteSectionProps> = ({
  selectedSegment,
  selectedProductNames,
  onToggleProductName,
}) => {
  const [segment, setSegment] = useState<string>(selectedSegment);
  const [businessName, setBusinessName] = useState('');
  const [cityUf, setCityUf] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [frequency, setFrequency] = useState(FREQUENCY_OPTIONS[0]);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSegment(selectedSegment);
  }, [selectedSegment]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!businessName.trim() || businessName.trim().length < 2) {
      nextErrors.businessName = 'Informe o nome do estabelecimento.';
    }
    if (!cityUf.trim() || cityUf.trim().length < 3) {
      nextErrors.cityUf = 'Informe sua cidade e estado para verificarmos a entrega.';
    }
    const digitsOnly = contactPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.contactPhone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildQuoteText = () => {
    const segmentLabel =
      B2B_SEGMENTS.find((s) => s.id === segment)?.label ||
      'Estabelecimento comercial';

    const itemsList =
      selectedProductNames.length > 0
        ? selectedProductNames.map((name) => `- ${name}`).join('\n')
        : '- Massa de pastel e pão de queijo congelado';

    return [
      'Olá, equipe Sabor dos Corações! Gostaria de solicitar um orçamento direto da fábrica.',
      '',
      `Estabelecimento: ${businessName.trim()}`,
      `Tipo de estabelecimento: ${segmentLabel}`,
      `Cidade / UF: ${cityUf.trim()}`,
      `Telefone / WhatsApp: ${contactPhone.trim()}`,
      `Frequência de compra: ${frequency}`,
      '',
      'Produtos de interesse:',
      itemsList,
      notes.trim() ? `\nObservações: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setGeneratedMessage(buildQuoteText());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = generatedMessage
    ? `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(generatedMessage)}`
    : `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
        'Olá, equipe Sabor dos Corações! Gostaria de solicitar um orçamento direto da fábrica.'
      )}`;

  return (
    <section
      id="cotacao"
      aria-labelledby="quote-heading"
      className="border-t border-[#F2F2F2]/10 bg-[#090807] py-20 sm:py-28 text-[#F2F2F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Selected Products */}
          <div className="lg:col-span-5 space-y-6">
            <TextReveal className="space-y-4">
              <p className="font-mono text-xs tracking-[0.06em] text-[#E2C607]">
                Compra direta da fábrica
              </p>
              <ShimmerHeading
                as="h2"
                tone="dark-bg"
                id="quote-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-[-0.025em]"
              >
                Solicite seu orçamento direto da fábrica.
              </ShimmerHeading>
              <p className="text-base leading-relaxed text-[#F2F2F2]/80">
                Informe sua cidade, o tipo de estabelecimento e os produtos de interesse. Nossa equipe apresentará as condições comerciais e a disponibilidade de entrega para sua região.
              </p>
            </TextReveal>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    source: 'quote_section_direct_whatsapp',
                    contextLabel: segment,
                  })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>

              <a
                href="#autoridade"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#F2F2F2]/20 px-4 py-2.5 text-sm font-medium text-[#F2F2F2]/90 transition-colors hover:border-[#F2F2F2]/45 hover:text-[#FFFFFF] whitespace-nowrap"
              >
                <MapPin className="h-4 w-4 text-[#E2C607]" aria-hidden="true" />
                <span>Consultar regiões atendidas</span>
              </a>
            </div>

            <div className="border-t border-[#F2F2F2]/12 pt-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#F2F2F2]">
                  Produtos de interesse
                </h3>
                <span className="font-mono text-xs text-[#E2C607] tabular-nums">
                  {selectedProductNames.length}/3
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {COMMERCIAL_INQUIRY_LINES.map((product) => {
                  const active = selectedProductNames.includes(product.name);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleProductName(product.name)}
                      className={`flex min-h-[44px] items-center justify-between rounded-md border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? 'border-[#E21C21] bg-[#E21C21]/14 text-[#F2F2F2]'
                          : 'border-[#F2F2F2]/14 bg-[#141210] text-[#F2F2F2]/75 hover:border-[#F2F2F2]/30'
                      }`}
                    >
                      <span className="font-medium">{product.name}</span>
                      <span className="font-mono text-xs text-[#E2C607]">
                        {active ? 'Selecionado' : 'Incluir'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onInput={e => {
                if (!e.currentTarget.dataset.started) {
                  e.currentTarget.dataset.started = 'yes';
                  measure('contact_form_start');
                }
              }}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#F2F2F2]/12 bg-[#141210] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="b2b-business-name"
                    className="block text-sm font-medium text-[#F2F2F2]"
                  >
                    Nome do estabelecimento <span className="text-[#E21C21]">*</span>
                  </label>
                  <input
                    id="b2b-business-name"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ex.: Pastelaria Central"
                    aria-invalid={Boolean(errors.businessName)}
                    className="min-h-[44px] w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] placeholder:text-[#F2F2F2]/40 focus:border-[#E21C21] focus:outline-none"
                  />
                  {errors.businessName && (
                    <p role="alert" className="text-xs text-[#ff7b7e]">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="b2b-segment"
                    className="block text-sm font-medium text-[#F2F2F2]"
                  >
                    Tipo de estabelecimento
                  </label>
                  <select
                    id="b2b-segment"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] focus:border-[#E21C21] focus:outline-none"
                  >
                    {B2B_SEGMENTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                    <option value="outro">Outro estabelecimento comercial</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="b2b-city-uf"
                    className="block text-sm font-medium text-[#F2F2F2]"
                  >
                    Cidade / UF <span className="text-[#E21C21]">*</span>
                  </label>
                  <input
                    id="b2b-city-uf"
                    type="text"
                    required
                    value={cityUf}
                    onChange={(e) => setCityUf(e.target.value)}
                    placeholder="Cidade / UF"
                    aria-invalid={Boolean(errors.cityUf)}
                    className="min-h-[44px] w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] placeholder:text-[#F2F2F2]/40 focus:border-[#E21C21] focus:outline-none"
                  />
                  {errors.cityUf && (
                    <p role="alert" className="text-xs text-[#ff7b7e]">
                      {errors.cityUf}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="b2b-phone"
                    className="block text-sm font-medium text-[#F2F2F2]"
                  >
                    WhatsApp / Telefone com DDD{' '}
                    <span className="text-[#E21C21]">*</span>
                  </label>
                  <input
                    id="b2b-phone"
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="(19) 99999-9999"
                    aria-invalid={Boolean(errors.contactPhone)}
                    className="min-h-[44px] w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] placeholder:text-[#F2F2F2]/40 focus:border-[#E21C21] focus:outline-none tabular-nums"
                  />
                  {errors.contactPhone && (
                    <p role="alert" className="text-xs text-[#ff7b7e]">
                      {errors.contactPhone}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="b2b-frequency"
                  className="block text-sm font-medium text-[#F2F2F2]"
                >
                  Frequência de compra
                </label>
                <select
                  id="b2b-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] focus:border-[#E21C21] focus:outline-none"
                >
                  {FREQUENCY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="b2b-notes"
                  className="block text-sm font-medium text-[#F2F2F2]"
                >
                  Observações (opcional)
                </label>
                <textarea
                  id="b2b-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Informe detalhes sobre necessidade de produtos ou rotina de recebimento."
                  className="w-full rounded-md border border-[#F2F2F2]/18 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F2F2F2] placeholder:text-[#F2F2F2]/40 focus:border-[#E21C21] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#E21C21] px-6 py-3 text-sm sm:text-base font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A] cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Preparar orçamento para WhatsApp da fábrica</span>
              </button>

              {generatedMessage && (
                <div
                  aria-live="polite"
                  className="rounded-md border border-[#E21C21]/45 bg-[#090807] p-5 space-y-4"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[#E2C607]">
                      Resumo pronto para envio comercial
                    </p>
                    <p className="text-sm text-[#F2F2F2]/80">
                      Clique abaixo para iniciar o atendimento direto no WhatsApp oficial da fábrica ou copie o texto.
                    </p>
                  </div>

                  <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded border border-[#F2F2F2]/10 bg-[#141210] p-3.5 font-mono text-xs leading-relaxed text-[#F2F2F2]/85">
                    {generatedMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick({
                          source: 'b2b_quote_form',
                          contextLabel: segment,
                        })
                      }
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A]"
                    >
                      <span>
                        Enviar pelo WhatsApp ({OFFICIAL_CHANNELS.whatsappNumberDisplay})
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#F2F2F2]/20 bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#F2F2F2] transition-colors hover:bg-[#F2F2F2]/10 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
