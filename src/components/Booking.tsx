import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { services, salonInfo } from '../data/salon';

export function Booking() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(services[0].title);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="relative scroll-mt-24 py-24 sm:py-32 overflow-hidden bg-[#0A0A0A]">
      <div className="absolute inset-0 z-0 bg-[#0A0A0A]" />
      <div className="absolute inset-0 z-0">
        <div className="absolute right-[-10%] top-[-10%] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A817]/10" />
      </div>

      <div className="container-luxe relative z-10 grid gap-12 md:grid-cols-2 items-start">
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-3">Reserve Your Chair</p>
          <h2 className="section-head mb-6">Appointment Request</h2>
          <div className="space-y-5 text-sm text-[#FDFBD4]/80 max-w-sm">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 text-[#D4A817]">📍</span>
              <p className="text-[#FDFBD4]/90">{salonInfo.address}</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 text-[#D4A817]">📞</span>
              <a href={`tel:${salonInfo.phone.replace(/\D/g, '')}`} className="text-[#D4A817] transition hover:underline">{salonInfo.phone}</a>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 text-[#D4A817]">✉️</span>
              <a href={`mailto:${salonInfo.email}`} className="text-[#D4A817] transition hover:underline">{salonInfo.email}</a>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 text-[#D4A817]">🕒</span>
              <p className="text-[#FDFBD4]/80">{salonInfo.hours}</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#151515] p-8 sm:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 max-w-md">
            {!submitted ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block mb-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#FDFBD4]/60">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amara Singh"
                      className="w-full rounded-xl border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#0D0D0D] px-4 py-3 text-sm text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#FDFBD4]/60">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. hello@example.com"
                      className="w-full rounded-xl border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#0D0D0D] px-4 py-3 text-sm text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#FDFBD4]/60">Service</label>
                  <select
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className="w-full rounded-xl border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#0D0D0D] px-4 py-3 text-sm text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({s.from})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#FDFBD4]/60">Preferred Date</label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#0D0D0D] px-4 py-3 text-sm text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#FDFBD4]/60">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about the look you want..."
                    className="w-full rounded-xl border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#0D0D0D] px-4 py-3 text-sm text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  Request Appointment
                </button>
              </>
            ) : (
              <div className="text-center py-10">
                <p className="font-baskerville text-xl font-bold italic text-[#FDFBD4] mb-2">Request received.</p>
                <p className="text-sm text-[#FDFBD4]/60">We'll confirm your appointment within 24 hours.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex items-center gap-1.5 text-[11px] raleway font-semibold uppercase tracking-wider text-[#D4A817] transition hover:underline"
                >
                  Request another →
                </button>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}