import { KitSuggestion } from '../components/KitSuggestion.jsx';
import { rentalHolidayLabel } from '../utils/season.js';
import { DateInput } from '../components/DateInput.jsx';
import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { localDate, money, whatsappLink } from '../utils/format.js';
import { CartItems } from '../components/CartItems.jsx';
import { Button } from '../components/Button.jsx';

function sanitizeDetails(saved) {
  return {
    date: typeof saved?.date === 'string' ? saved.date : '',
    address: typeof saved?.address === 'string' ? saved.address : '',
    pickup: Boolean(saved?.pickup),
    guests: typeof saved?.guests === 'string' ? saved.guests : '',
    environments: Array.isArray(saved?.environments) ? saved.environments : [],
  };
}

export function Rental() {
  const { items, total, discount, services, setService } = useCart();
  const [details, setDetails] = useLocalStorage(
    'eurolight-rental-details-v1',
    { date: '', address: '', pickup: false, guests: '', environments: [] },
    sanitizeDetails,
  );
  const [error, setError] = useState('');
  const holidayLabel = rentalHolidayLabel(details.date);
  const addressRequired = !details.pickup && (services.delivery || services.installation);

  function updateDetail(name, value) {
    setDetails((current) => ({ ...current, [name]: value }));
    setError('');
  }

  function submit(event) {
    event.preventDefault();
    if (!items.length) return;

    if (details.date < localDate()) {
      setError('Escolha uma data a partir de hoje.');
      return;
    }

    if (addressRequired && details.address.trim().length < 6) {
      setError('Informe o endereço com rua, número e bairro.');
      return;
    }

    const formattedDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(
      new Date(`${details.date}T12:00:00`),
    );
    const message = [
      'Olá! Eu gostaria de alugar:',
      '',
      ...items.map(({ equipment, quantity }) => `${quantity}x ${equipment.nome}`),
      '',
      ...(discount > 0 ? [`Desconto de kit aplicado: ${money(discount)}`] : []),
      `Valor da locação: ${money(total)}`,
      `Data: ${formattedDate}`,
      `Convidados aproximados: ${details.guests || 'Não informado'}`,
      `Ambiente: ${details.environments.join(', ') || 'Não informado'}`,
      `Opção: ${details.pickup ? 'Retirar e devolver na loja' : 'Entrega/coleta no endereço'}`,
      ...(details.pickup
        ? ['Retirar e devolver na loja.']
        : services.delivery
          ? [`Endereço de entrega: ${details.address.trim()}`]
          : ['Retiro na loja: Rua Arsênio de Azevedo, 166, Cajuru.']),
      ...(services.installation ? ['Solicito instalação.'] : []),
    ].join('\n');

    window.location.assign(whatsappLink(message));
  }

  return (
    <main className="section rental-main" id="main-content">
      <a className="text-link" href="/equipamentos">
        ← Voltar ao catálogo
      </a>
      <p className="eyebrow">FALTA POUCO PARA SUA FESTA</p>
      <h1>Itens da locação</h1>
      <div className="rental-layout">
        <section className="panel" aria-label="Equipamentos selecionados">
          <CartItems />
          <KitSuggestion />
          <div className="total-row">
            <span>Total dos equipamentos</span>
            <strong>{money(total)}</strong>
          </div>
        </section>
        <form className="panel rental-form" onSubmit={submit}>
          <h2>Detalhes do evento</h2>
          <fieldset className="service-options">
            <legend>Serviços desejados</legend>
            <label>
              <input
                type="checkbox"
                checked={services.installation}
                onChange={(event) => {
                  if (event.target.checked && details.pickup) updateDetail('pickup', false);
                  setService('installation', event.target.checked);
                }}
              />{' '}
              Instalação
            </label>
            <label>
              <input
                type="checkbox"
                checked={services.delivery}
                onChange={(event) => {
                  if (event.target.checked && details.pickup) updateDetail('pickup', false);
                  setService('delivery', event.target.checked);
                }}
              />{' '}
              Entrega
            </label>
            <label>
              <input
                type="checkbox"
                checked={details.pickup}
                onChange={(event) => {
                  updateDetail('pickup', event.target.checked);
                  if (event.target.checked) {
                    setService('delivery', false);
                    setService('installation', false);
                  }
                }}
              />{' '}
              Retirar e devolver na loja
            </label>
          </fieldset>
          <p className="muted">
            <small>A instalação inclui entrega.</small>
          </p>
          <p className="delivery-benefit" aria-live="polite">
            A partir de R$ 450,00 em locação, não há custo de entrega e coleta para Curitiba, demais
            localidades sob consulta. Abaixo desse valor, as taxas são cobradas conforme distância
            da loja.
          </p>
          <label className="form-field">
            Data do evento
            <DateInput
              required
              min={localDate()}
              value={details.date}
              onChange={(value) => updateDetail('date', value)}
            />
            {holidayLabel && <small aria-live="polite">{holidayLabel}</small>}
          </label>
          <label className="form-field">
            Número aproximado de convidados
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={details.guests}
              onChange={(event) => updateDetail('guests', event.target.value)}
            />
          </label>
          <fieldset className="service-options environment-options">
            <legend>O ambiente onde serão instaladas as luzes é:</legend>
            {[
              'Ambiente fechado',
              'Ambiente aberto',
              'Ambas as situações',
              'Ambiente parcialmente fechado',
            ].map((environment) => (
              <label key={environment}>
                <input
                  type="checkbox"
                  checked={details.environments.includes(environment)}
                  onChange={(event) =>
                    updateDetail(
                      'environments',
                      event.target.checked
                        ? [...details.environments, environment]
                        : details.environments.filter((item) => item !== environment),
                    )
                  }
                />{' '}
                {environment}
              </label>
            ))}
          </fieldset>
          <label className="form-field">
            Endereço de entrega
            <input
              type="text"
              autoComplete="street-address"
              placeholder="Rua, número e bairro"
              disabled={!addressRequired}
              required={addressRequired}
              minLength={6}
              value={details.address}
              onChange={(event) => updateDetail('address', event.target.value)}
            />
            {!addressRequired && (
              <small className="muted">
                Selecione entrega ou instalação, ou desmarque retirada na loja, para informar o
                endereço.
              </small>
            )}
          </label>
          {error && (
            <p className="danger" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" variant="contact" disabled={!items.length}>
            Encaminhar para o WhatsApp ↗
          </Button>
          <p className="muted">
            <small>A solicitação será enviada para confirmação de disponibilidade.</small>
          </p>
        </form>
      </div>
      <p className="document-notice">
        Próximo a data do seu evento entramos em contato para combinar a hora aproximada da sua
        entrega quando for o caso. Tenha em mãos documentos pessoais e comprovante de endereço, se
        preferir pode encaminhar tudo no WhatsApp antecipadamente.
      </p>
    </main>
  );
}
