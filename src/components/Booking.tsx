import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { salonInfo, services } from '../data/salon';
import { Logo } from './Logo';
import { Tilt } from './Tilt';

interface BookingProps {
  service: string;
  onService: (service: string) => void;
  look: string;
  onClearLook: () => void;
}

const isoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const readable = (day: string) =>
  new Date(`${day}T12:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

const isClosed = (day: string) => [0, 1].includes(new Date(`${day}T12:00`).getDay());

export function Booking({ service, onService, look, onClearLook }: BookingProps) {
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const closed = day !== '' && isClosed(day);

  const message = [
    `Hello Bollywood Salon, I'd like to book ${service}.`,
    `Name: ${name}`,
    day && `Day: ${readable(day)}`,
    look && `Look: ${look}`,
    note && `Note: ${note}`
  ]
    .filter(Boolean)
    .join('\n');
  const whatsapp = `https://wa.me/${salonInfo.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (closed) return;
    window.open(whatsapp, '_blank', 'noopener');
    setSent(true);
  };

  return (
    <section id="booking" className="overflow-hidden bg-page py-24 text-ink lg:py-36">
      <div className="wrap grid items-start gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <div>
          <h2 className="title">Book your chair</h2>
          <p className="mt-5 max-w-[32rem] text-xl leading-snug text-soft">
            Fill this in and we’ll open WhatsApp with your request written out. Press send there and we’ll confirm a time.
          </p>

          <form onSubmit={submit} className="mt-10 grid max-w-[38rem] gap-6 sm:grid-cols-2">
            <label className="grid gap-2 font-semibold">
              Your name
              <input
                className="field font-normal"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label className="grid gap-2 font-semibold">
              Service
              <select className="field font-normal" value={service} onChange={(event) => onService(event.target.value)}>
                {services.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}, from {item.from}
                  </option>
                ))}
              </select>
            </label>
            <div className="sm:col-span-2">
              <label className="grid gap-2 font-semibold">
                Preferred day
                <input
                  type="date"
                  className="field font-normal"
                  required
                  min={isoDay(new Date())}
                  value={day}
                  aria-invalid={closed}
                  aria-describedby="day-help"
                  onChange={(event) => setDay(event.target.value)}
                />
              </label>
              <p id="day-help" role="status" className={closed ? 'mt-2 font-medium text-accent' : 'mt-2 text-soft'}>
                {closed ? 'We’re closed on Sundays and Mondays. Pick a day from Tuesday to Saturday.' : `Open ${salonInfo.hours}.`}
              </p>
            </div>
            <label className="grid gap-2 font-semibold sm:col-span-2">
              <span>
                Anything we should know? <span className="font-normal text-soft">(optional)</span>
              </span>
              <textarea className="field font-normal" rows={3} value={note} onChange={(event) => setNote(event.target.value)} />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-tomato w-full sm:w-auto">
                Continue in WhatsApp
              </button>
              {sent && (
                <p role="status" className="mt-5 max-w-[32rem]">
                  Your request is ready in WhatsApp. It reaches us once you press send there. Nothing opened?{' '}
                  <a className="font-semibold text-accent underline underline-offset-4" href={whatsapp} target="_blank" rel="noopener noreferrer">
                    Open it again
                  </a>
                  .
                </p>
              )}
            </div>
          </form>

          <p className="mt-8 text-soft">
            Rather talk? Call{' '}
            <a className="font-semibold text-accent underline-offset-4 hover:underline" href={`tel:${salonInfo.phone.replace(/\s/g, '')}`}>
              {salonInfo.phone}
            </a>
          </p>
        </div>

        <Tilt max={16} className="mx-auto w-full max-w-[25rem] lg:mt-10">
          <div className="flex min-h-[30rem] flex-col bg-petrol text-ice shadow-[0_40px_80px_-30px_rgba(7,28,32,0.7)]">
            <div className="flex flex-1 flex-col px-8 pb-8 pt-9">
              <Logo className="h-9 w-40" />
              <p className="display mt-12 break-words text-[2.75rem]">{name || 'Your name here'}</p>
              <p className="mt-auto pt-10 text-2xl font-semibold leading-tight">{service}</p>
              {look && (
                <p className="mt-2 flex items-start justify-between gap-3 leading-snug">
                  {look}
                  <button type="button" onClick={onClearLook} aria-label="Remove this look" className="-m-2 p-2 hover:text-tomato">
                    <X className="h-5 w-5" aria-hidden />
                  </button>
                </p>
              )}
            </div>
            <div className="bg-tomato px-8 py-6 text-night">
              <p className="text-xl font-semibold">{day && !closed ? readable(day) : 'Choose a day'}</p>
              <p>{salonInfo.address}</p>
            </div>
          </div>
        </Tilt>
      </div>
    </section>
  );
}
