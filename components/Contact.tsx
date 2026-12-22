
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
} from "lucide-react";

import { EMAIL, PHONE_DISPLAY, WHATSAPP_LINK } from "@/lib/constants";
import { usePrefs } from "@/components/Preferences";

interface ContactFormValues {
  name: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const { t } = usePrefs();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    const subject = encodeURIComponent(
      `Demande de contact - ${data.name}`
    );

    const body = encodeURIComponent(
      `Nom : ${data.name}\nTéléphone : ${data.phone}\n\nMessage :\n${data.message}`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    reset();

    window.setTimeout(() => setSubmitted(false), 4000);
  };

  const contactItems = [
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: PHONE_DISPLAY,
      href: WHATSAPP_LINK,
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: PHONE_DISPLAY,
      href: `tel:${PHONE_DISPLAY.replace(/[^\d+]/g, "")}`,
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: EMAIL,
      href: `mailto:${EMAIL}`,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-soft">
      <div className="section-container">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Informations */}
          <div className="relative overflow-hidden rounded-3xl bg-[var(--navy)] p-7 text-white shadow-[var(--shadow-lg)] sm:p-9">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#5B3FE4]/30 blur-[90px]" />
            <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-white/75">
              {t.contact.eyebrow}
            </span>

            <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.08] text-white sm:text-4xl">
              {t.contact.title}
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-2.5">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.label === t.contact.whatsapp
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.label === t.contact.whatsapp
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.1]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--brand)] transition-transform group-hover:scale-105">
                      <Icon size={20} />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div></div>
          </div>

          {/* Formulaire */}
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="card relative overflow-hidden rounded-3xl p-6 shadow-[var(--shadow-md)] sm:p-8 lg:p-10"
            noValidate
          >
            <div className="mb-7 border-b border-line pb-5">
              <span className="section-eyebrow">{t.contact.formEyebrow}</span>
              <h3 className="mt-2 font-heading text-2xl font-bold text-ink">{t.contact.formTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-ink">{t.contact.formSubtitle}</p>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="text-xs font-semibold tracking-wide text-muted-ink"
              >
                {t.contact.nameLabel}
              </label>

              <input
                id="contact-name"
                type="text"
                placeholder={t.contact.namePlaceholder}
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-line bg-[var(--bg)] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted-ink/60 focus:border-[var(--brand)]"
                {...register("name", {
                  required: t.contact.nameError,
                })}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-phone"
                className="text-xs font-semibold tracking-wide text-muted-ink"
              >
                {t.contact.phoneLabel}
              </label>

              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.contact.phonePlaceholder}
                className="mt-2 w-full rounded-xl border border-line bg-[var(--bg)] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted-ink/60 focus:border-[var(--brand)]"
                {...register("phone", {
                  required: t.contact.phoneError,
                })}
              />

              {errors.phone && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="text-xs font-semibold tracking-wide text-muted-ink"
              >
                {t.contact.messageLabel}
              </label>

              <textarea
                id="contact-message"
                rows={4}
                placeholder={t.contact.messagePlaceholder}
                className="mt-2 w-full resize-y rounded-xl border border-line bg-[var(--bg)] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted-ink/60 focus:border-[var(--brand)]"
                {...register("message", {
                  required: t.contact.messageError,
                })}
              />

              {errors.message && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-brand mt-6 w-full disabled:opacity-50"
            >
              <Send size={17} />
              {submitted
                ? "Votre e-mail est prêt"
                : t.contact.submit}
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-muted-ink">
              Le bouton ouvrira votre application e-mail pour envoyer votre demande.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
