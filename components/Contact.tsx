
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
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Informations */}
          <div>
            <span className="section-eyebrow">
              {t.contact.eyebrow}
            </span>

            <h2 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
              {t.contact.title}
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-muted-ink">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-3">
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
                    className="card card-hover flex items-center gap-4 !rounded-xl p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)] text-white">
                      <Icon size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-muted-ink">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Formulaire */}
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="card p-6 shadow-[var(--shadow-md)] sm:p-8"
            noValidate
          >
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
