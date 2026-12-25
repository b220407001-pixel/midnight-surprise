import { useEffect, useState } from 'react';
import { Check, MapPin, Pencil, Truck, X, Zap } from 'lucide-react';

const STORAGE_KEY = 'midnight-surprise-delivery-location';

const LOCATIONS = [
  {
    id: 'dhaka',
    label: 'Dhaka City',
    subtitle: 'Daily 2:00 PM - 9:00 PM (\u09F3250), 11:59 PM Midnight (\u09F3400) \u00B7 Min. order \u09F31,500',
    badge: 'FASTEST',
    icon: Zap,
  },
  {
    id: 'branch',
    label: 'Chattogram, Sylhet & Mymensingh',
    subtitle: 'Same-day branch delivery (\u09F3999) - scheduled & custom slots available',
    badge: 'SAME DAY \u00B7 \u09F3999',
    icon: MapPin,
  },
  {
    id: 'nationwide',
    label: 'All Bangladesh',
    subtitle: "Courier 1-3 days (gifts). Cakes/flowers outside branch cities via team member round-trip travel fare",
    badge: null,
    icon: Truck,
  },
];

function BangladeshFlag() {
  return (
    <svg
      viewBox="0 0 28 18"
      className="h-4 w-6 shrink-0 rounded-[2px] shadow-sm"
      aria-hidden="true"
    >
      <rect width="28" height="18" fill="#006A4E" />
      <circle cx="12.6" cy="9" r="5.2" fill="#F42A41" />
    </svg>
  );
}

export default function DeliveryLocationSelector() {
  const [selectedId, setSelectedId] = useState('dhaka');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LOCATIONS.some((l) => l.id === saved)) {
        setSelectedId(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const current = LOCATIONS.find((l) => l.id === selectedId) || LOCATIONS[0];

  const handleSelect = (id) => {
    setSelectedId(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md border border-borderLight bg-surfaceSoft px-3 py-1.5 text-xs font-medium text-rich transition-colors hover:border-rich"
        aria-label="Choose delivery location"
      >
        <BangladeshFlag />
        <span className="max-w-[135px] truncate sm:max-w-none">
          <span className="hidden lg:inline text-muted">Deliver to </span>
          <span className="font-semibold text-rich">{current.label}</span>
        </span>
        <Pencil className="h-3 w-3 shrink-0 text-muted" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-rich/55 px-4 py-6 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delivery-location-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-lg border border-borderLight bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close delivery location selector"
              className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surfaceSoft hover:text-rich"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-2">
                <img
                  src="assets/brand/logo.jpg"
                  alt="Midnight Surprise"
                  className="h-8 w-8 rounded-full border border-borderLight object-cover"
                />
                <span className="font-serif text-sm font-semibold tracking-tight text-rich">Midnight Surprise</span>
              </div>
              <h2 id="delivery-location-title" className="mt-3 font-serif text-xl font-semibold text-rich">
                Where should we deliver?
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              {LOCATIONS.map((loc) => {
                const Icon = loc.icon;
                const active = loc.id === selectedId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelect(loc.id)}
                    className={`flex w-full items-center gap-3.5 rounded-md border p-4 text-left transition-all ${
                      active
                        ? 'border-brand bg-surfaceSoft'
                        : 'border-borderLight bg-white hover:border-rich/40'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        active ? 'bg-brand text-white' : 'bg-surfaceSoft text-brand'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-rich">{loc.label}</span>
                        {loc.badge && (
                          <span className="rounded bg-rich px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            {loc.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{loc.subtitle}</p>
                    </div>

                    {active && <Check className="h-4 w-4 shrink-0 text-brand" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}