import { useCallback, useEffect, useState, type FormEvent, type RefObject } from 'react';
import { Check, HeartHandshake, Send } from 'lucide-react';
import { DUA_TEMPLATES } from '../data/weddingData';

export interface PrayerEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  ameenCount: number;
  createdAt: string;
  isOpeningDua?: boolean;
}

interface PrayersSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const MAX_PRAYER_LENGTH = 600;

export function PrayersSection({ nameInputRef }: PrayersSectionProps) {
  const [prayers, setPrayers] = useState<PrayerEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [ameenPendingIds, setAmeenPendingIds] = useState<Record<string, boolean>>({});
  const [ameenedIds, setAmeenedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem('salima_safiyanu_ameens');
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const fetchPrayers = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch('/api/prayers');
      if (!res.ok) {
        throw new Error('Failed to load prayers.');
      }
      const data = (await res.json()) as { prayers: PrayerEntry[] };
      setPrayers(Array.isArray(data.prayers) ? data.prayers : []);
    } catch {
      setLoadError('Unable to load prayers right now. Please refresh to try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrayers();
  }, [fetchPrayers]);

  const handleTemplateSelect = (templateText: string) => {
    setMessage((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return templateText;
      if (trimmed.includes(templateText)) return prev;
      const combined = `${trimmed}\n\n${templateText}`;
      return combined.slice(0, MAX_PRAYER_LENGTH);
    });
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitSuccess(false);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so the couple knows who is praying for them.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setFormError('Please write a prayer, du’a, or blessing for Safiyanu & Salima.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/prayers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          relation: relation.trim(),
          message: trimmedMessage,
        }),
      });

      const payload = (await res.json()) as { prayer?: PrayerEntry; error?: string };
      if (!res.ok || !payload.prayer) {
        setFormError(payload.error || 'Could not save your prayer. Please try again.');
        return;
      }

      setPrayers((prev) => {
        const opening = prev.filter((p) => p.isOpeningDua);
        const others = prev.filter((p) => !p.isOpeningDua);
        return [payload.prayer!, ...others, ...opening];
      });

      setName('');
      setRelation('');
      setMessage('');
      setSubmitSuccess(true);
    } catch {
      setFormError('Network error while saving your prayer. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAmeen = async (id: string) => {
    if (ameenedIds[id] || ameenPendingIds[id]) return;

    setAmeenPendingIds((prev) => ({ ...prev, [id]: true }));
    try {
      const res = await fetch(`/api/prayers/${encodeURIComponent(id)}/ameen`, {
        method: 'POST',
      });
      if (!res.ok) return;
      const data = (await res.json()) as { prayer?: PrayerEntry };
      if (data.prayer) {
        setPrayers((prev) => prev.map((item) => (item.id === id ? data.prayer! : item)));
        const nextAmeened = { ...ameenedIds, [id]: true };
        setAmeenedIds(nextAmeened);
        try {
          window.localStorage.setItem('salima_safiyanu_ameens', JSON.stringify(nextAmeened));
        } catch {
          // Ignore storage quota errors
        }
      }
    } finally {
      setAmeenPendingIds((prev) => ({ ...prev, [id]: false }));
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('en-NG', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section id="prayers" className="py-16 sm:py-24 bg-[#FAF8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-8 border-b border-[#E6E0D4]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#6B655E]">
            <span>04. Prayers &amp; Du’as</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {prayers.length} {prayers.length === 1 ? 'Prayer' : 'Prayers'} Recorded
            </span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#191715] text-balance">
            Say a Prayer for Safiyanu &amp; Salima
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C564F]">
            Leave a heartfelt du’a, blessing, or word of counsel for the bride and groom as they journey towards their Nikkah on January 2nd, 2027.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Prayer Submission Form */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E6E0D4] rounded-xl p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-[#191715]">
              Write Your Du’a
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B655E]">
              Every prayer offered for them is deeply cherished.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="prayer-name"
                  className="block text-xs font-medium text-[#191715] mb-1.5"
                >
                  Your Name <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="prayer-name"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="e.g., Hajiya Fatima Abubakar"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4CBB8] rounded-md text-[#191715] placeholder:text-[#8C857D] focus:outline-none focus:border-[#191715] focus:ring-1 focus:ring-[#191715]"
                />
              </div>

              <div>
                <label
                  htmlFor="prayer-relation"
                  className="block text-xs font-medium text-[#191715] mb-1.5"
                >
                  Relationship or City <span className="text-[#6B655E] font-normal">(Optional)</span>
                </label>
                <input
                  id="prayer-relation"
                  type="text"
                  maxLength={80}
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g., Friend of the Groom · Abuja"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4CBB8] rounded-md text-[#191715] placeholder:text-[#8C857D] focus:outline-none focus:border-[#191715] focus:ring-1 focus:ring-[#191715]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-[#191715]">
                    Traditional Du’a Starters
                  </span>
                  <span className="text-[11px] text-[#6B655E]">Tap to insert</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {DUA_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleTemplateSelect(tpl.text)}
                      className="px-3 py-1.5 text-xs font-medium text-[#46413C] bg-[#FFFFFF] border border-[#D4CBB8] hover:border-[#9A7128] hover:text-[#191715] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128]"
                    >
                      + {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="prayer-message"
                    className="block text-xs font-medium text-[#191715]"
                  >
                    Your Prayer &amp; Wishes <span className="text-[#9A3412]">*</span>
                  </label>
                  <span className="text-[11px] text-[#6B655E] tabular-nums">
                    {message.length} / {MAX_PRAYER_LENGTH}
                  </span>
                </div>
                <textarea
                  id="prayer-message"
                  required
                  rows={4}
                  maxLength={MAX_PRAYER_LENGTH}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Write your prayer for Safiyanu & Salima..."
                  className="w-full px-3.5 py-2.5 text-sm leading-relaxed bg-[#FFFFFF] border border-[#D4CBB8] rounded-md text-[#191715] placeholder:text-[#8C857D] focus:outline-none focus:border-[#191715] focus:ring-1 focus:ring-[#191715] resize-y"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              {submitSuccess && (
                <div
                  role="status"
                  className="p-3 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#1B4332] flex items-center gap-2"
                >
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>JazakAllahu Khayran. Your prayer has been shared with the couple.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#191715] hover:bg-[#312D29] disabled:opacity-60 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Submitting Prayer...' : 'Post Prayer'}</span>
              </button>
            </form>
          </div>

          {/* Wall of Prayers */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between pb-4 border-b border-[#E6E0D4]">
              <h3 className="font-serif text-2xl font-medium text-[#191715]">
                Guestbook of Blessings
              </h3>
              <span className="text-xs text-[#6B655E]">Tap Ameen to join a prayer</span>
            </div>

            {loading ? (
              <div className="py-12 space-y-6">
                {[1, 2].map((item) => (
                  <div key={item} className="animate-pulse space-y-2 pb-6 border-b border-[#E6E0D4]">
                    <div className="h-4 w-44 bg-[#EFEAE0] rounded" />
                    <div className="h-4 w-full bg-[#EFEAE0] rounded" />
                    <div className="h-4 w-3/4 bg-[#EFEAE0] rounded" />
                  </div>
                ))}
              </div>
            ) : loadError ? (
              <div className="py-10 text-sm text-[#991B1B]">
                <p>{loadError}</p>
                <button
                  type="button"
                  onClick={fetchPrayers}
                  className="mt-3 px-4 py-2 text-xs font-medium text-[#191715] border border-[#D4CBB8] rounded-md hover:bg-[#FAF8F4] cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : prayers.length === 0 ? (
              <div className="py-12 text-sm text-[#5C564F]">
                No prayers recorded yet. Be the first to bless Safiyanu &amp; Salima.
              </div>
            ) : (
              <ul className="divide-y divide-[#E6E0D4]">
                {prayers.map((prayer) => {
                  const hasAmeened = Boolean(ameenedIds[prayer.id]);
                  const isPending = Boolean(ameenPendingIds[prayer.id]);
                  return (
                    <li key={prayer.id} className="py-6 first:pt-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655E]">
                          <span className="text-sm font-semibold text-[#191715]">
                            {prayer.name}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{prayer.relation}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={prayer.createdAt}>{formatDate(prayer.createdAt)}</time>
                        </div>
                      </div>

                      <p className="mt-3 text-[15px] leading-relaxed text-[#2B2723] whitespace-pre-line">
                        {prayer.message}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleAmeen(prayer.id)}
                          disabled={hasAmeened || isPending}
                          aria-pressed={hasAmeened}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] ${
                            hasAmeened
                              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#1B4332] cursor-default'
                              : 'bg-[#FFFFFF] border-[#E6E0D4] text-[#46413C] hover:border-[#9A7128] hover:text-[#191715] cursor-pointer'
                          }`}
                        >
                          <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{hasAmeened ? 'Ameen Said' : 'Say Ameen'}</span>
                          <span className="tabular-nums text-[#6B655E]">
                            ({prayer.ameenCount})
                          </span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
