import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MagneticButton } from "./MagneticButton";
import { portfolioContent } from "../data/content";

const cooldownStorageKey = "portfolio-contact-last-sent-at";
const cooldownDuration = 3 * 60 * 1000;
const successDuration = 5000;

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const emailJsConfigured = Object.values(emailJsConfig).every(Boolean);

function getCooldownRemaining() {
  const sentAt = Number(window.localStorage.getItem(cooldownStorageKey));
  if (!Number.isFinite(sentAt) || sentAt <= 0) return 0;
  return Math.max(0, cooldownDuration - (Date.now() - sentAt));
}

function formatTime(milliseconds: number) {
  const seconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successTimeout = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "draft">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [cooldownRemaining, setCooldownRemaining] = useState(getCooldownRemaining);
  const reduceMotion = useReducedMotion();
  const { ui, identity } = portfolioContent;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      setStatus("idle");
      setErrorMessage("");
      setCooldownRemaining(getCooldownRemaining());
      window.setTimeout(() => {
        dialog.querySelector<HTMLInputElement>("input[name='from_name']")?.focus();
      }, 0);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || cooldownRemaining <= 0) return;

    const interval = window.setInterval(() => {
      setCooldownRemaining(getCooldownRemaining());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [cooldownRemaining, open]);

  useEffect(
    () => () => {
      if (successTimeout.current !== undefined) {
        window.clearTimeout(successTimeout.current);
      }
    },
    [],
  );

  const close = () => {
    if (successTimeout.current !== undefined) {
      window.clearTimeout(successTimeout.current);
    }
    setStatus("idle");
    setErrorMessage("");
    formRef.current?.reset();
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const remaining = getCooldownRemaining();
    setCooldownRemaining(remaining);
    if (remaining > 0) return;

    const form = formRef.current;
    if (!form) return;

    if (!emailJsConfigured) {
      const values = new FormData(form);
      const subject = `Portfolio inquiry: ${String(values.get("project_type"))}`;
      const body = [
        `Name: ${String(values.get("from_name"))}`,
        `Email: ${String(values.get("from_email"))}`,
        `Project type: ${String(values.get("project_type"))}`,
        "",
        String(values.get("message")),
      ].join("\n");
      const mailto = new URL(`mailto:${identity.email}`);
      mailto.searchParams.set("subject", subject);
      mailto.searchParams.set("body", body);
      setErrorMessage(ui.contactDraftMessage);
      setStatus("draft");
      window.location.href = mailto.toString();
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const values = new FormData(form);
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: String(values.get("from_name")),
          from_email: String(values.get("from_email")),
          reply_to: String(values.get("from_email")),
          project_type: String(values.get("project_type")),
          message: String(values.get("message")),
          to_email: identity.email,
          to_name: identity.name,
        },
        { publicKey: emailJsConfig.publicKey },
      );
      const sentAt = Date.now();
      window.localStorage.setItem(cooldownStorageKey, String(sentAt));
      setCooldownRemaining(cooldownDuration);
      setStatus("success");
      successTimeout.current = window.setTimeout(() => {
        close();
      }, successDuration);
    } catch (error) {
      const detail =
        error instanceof Error
          ? error.message
          : typeof error === "object" && error !== null && "text" in error
            ? String(error.text)
            : "";
      setErrorMessage(detail ? `${ui.contactErrorMessage} (${detail})` : ui.contactErrorMessage);
      setStatus("error");
    }
  };

  const isCoolingDown = cooldownRemaining > 0;
  return (
    <dialog
      className="contact-dialog"
      ref={dialogRef}
      aria-labelledby="contact-dialog-title"
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
        }
      }}
      onClose={onClose}
    >
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            className="contact-success"
            key="success"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            role="status"
            aria-live="polite"
          >
            <button
              className="dialog-close icon-button"
              type="button"
              aria-label={ui.contactSuccessClose}
              onClick={close}
            >
              <X size={17} />
            </button>
            <span className="success-icon" aria-hidden="true"><Check size={20} /></span>
            <h2 id="contact-dialog-title">{ui.contactSuccessTitle}</h2>
            <p>{ui.contactSuccessMessage}</p>
          </motion.div>
        ) : (
          <motion.div
            className="contact-dialog-content"
            key="form"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <button
              className="dialog-close icon-button"
              type="button"
              aria-label={ui.contactClose}
              onClick={close}
            >
              <X size={17} />
            </button>
            <div className="dialog-heading">
              <span className="dialog-index">01</span>
              <div>
                <h2 id="contact-dialog-title">{ui.contactDialogLabel}</h2>
                <span className="dialog-availability">
                  <span className="status-indicator" aria-hidden="true" />
                  {ui.contactAvailable}
                </span>
              </div>
            </div>
            <p className="dialog-description">{ui.contactDialogDescription}</p>
            {!emailJsConfigured && (
              <p className="dialog-notice" role="status">
                {ui.contactSetupMessage}{" "}
                <a href={`mailto:${identity.email}`}>{identity.email}</a>
              </p>
            )}
            {isCoolingDown && (
              <p className="dialog-notice" role="status">
                {ui.contactCooldownMessage} {ui.contactCooldownLabel}{" "}
                <strong>{formatTime(cooldownRemaining)}</strong>
              </p>
            )}
            <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
              <label className="form-field">
                <span>{ui.contactNameLabel}</span>
                <input
                  autoComplete="name"
                  name="from_name"
                  placeholder={ui.contactNamePlaceholder}
                  required
                  maxLength={100}
                />
              </label>
              <label className="form-field">
                <span>{ui.contactEmailLabel}</span>
                <input
                  autoComplete="email"
                  name="from_email"
                  type="email"
                  placeholder={ui.contactEmailPlaceholder}
                  required
                  maxLength={254}
                />
              </label>
              <label className="form-field form-field-select">
                <span>{ui.contactTypeLabel}</span>
                <select name="project_type" defaultValue="" required>
                  <option value="" disabled>{ui.contactTypeLabel}</option>
                  {ui.contactProjectOptions.map((option) => (
                    <option value={option} key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="form-field form-field-message">
                <span>{ui.contactMessageLabel}</span>
                <textarea
                  name="message"
                  placeholder={ui.contactMessagePlaceholder}
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                />
              </label>
                {(status === "error" || status === "draft") && (
                  <p
                    className={`form-error${status === "draft" ? " form-notice" : ""}`}
                    role={status === "error" ? "alert" : "status"}
                  >
                    {errorMessage}{" "}
                    <a href={`mailto:${identity.email}`}>{identity.email}</a>
                  </p>
              )}
              <div className="form-footer">
                <span className="form-reply-time">{ui.contactReplyTime}</span>
                <div className="form-actions">
                  <button className="dialog-cancel" type="button" onClick={close}>
                    {ui.contactCancel}
                  </button>
                  <MagneticButton
                    className="contact-submit"
                    type="submit"
                    disabled={status === "sending" || isCoolingDown}
                  >
                    {status === "sending" ? ui.contactSending : ui.contactSubmit}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
