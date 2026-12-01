import { createContext, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { leadSchema, submitLead } from "@/lib/leads.functions";

type CTAContextValue = {
  openForm: () => void;
  openDemo: () => void;
};

const CTAContext = createContext<CTAContextValue | null>(null);

export function useCTA() {
  const ctx = useContext(CTAContext);
  if (!ctx) throw new Error("useCTA must be used within CTAProvider");
  return ctx;
}

const origens = [
  "Google",
  "Instagram/Facebook",
  "LinkedIn",
  "Indicação de amigo/empresa",
  "Comercial Anonify",
  "RH Summit 2026",
];

const fieldClass =
  "w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/70 focus:ring-2 focus:ring-primary/25";

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 2)} ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

type FieldKey = "nome" | "sobrenome" | "telefone" | "email" | "origem";

function LeadForm({ onDone }: { onDone: () => void }) {
  const navigate = useNavigate();
  const submitLeadServerFn = useServerFn(submitLead);
  const [values, setValues] = useState({
    nome: "",
    sobrenome: "",
    telefone: "",
    email: "",
    origem: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const set = (key: FieldKey, value: string) => setValues((v) => ({ ...v, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<FieldKey, string>> = {};
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as FieldKey] = issue.message;
      }
      setErrors(next);
      setFormError(null);
      return;
    }
    setErrors({});
    setFormError(null);
    setSubmitting(true);

    try {
      await submitLeadServerFn({
        data: { ...parsed.data, telefone: `+55 ${parsed.data.telefone}` },
      });
      onDone();
      navigate({ to: "/obrigado" });
    } catch (error) {
      console.error(error);
      setFormError("Não foi possível enviar seus dados. Tente novamente em instantes.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
      <div>
        <input
          className={fieldClass}
          placeholder="Nome"
          value={values.nome}
          onChange={(e) => set("nome", e.target.value)}
        />
        {errors.nome && <p className="mt-1.5 text-xs text-destructive">{errors.nome}</p>}
      </div>
      <div>
        <input
          className={fieldClass}
          placeholder="Sobrenome"
          value={values.sobrenome}
          onChange={(e) => set("sobrenome", e.target.value)}
        />
        {errors.sobrenome && <p className="mt-1.5 text-xs text-destructive">{errors.sobrenome}</p>}
      </div>
      <div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-4 py-3 transition-colors focus-within:border-primary/70 focus-within:ring-2 focus-within:ring-primary/25">
          <span className="text-sm">🇧🇷</span>
          <span className="text-sm text-muted-foreground">+55</span>
          <input
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            placeholder="11 96123-4567"
            inputMode="tel"
            value={values.telefone}
            onChange={(e) => set("telefone", formatPhone(e.target.value))}
          />
        </div>
        {errors.telefone && <p className="mt-1.5 text-xs text-destructive">{errors.telefone}</p>}
      </div>
      <div>
        <input
          className={fieldClass}
          placeholder="E-mail corporativo"
          type="email"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
        />
        {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
      </div>
      <div>
        <select
          className={`${fieldClass} ${values.origem ? "" : "text-muted-foreground"}`}
          value={values.origem}
          onChange={(e) => set("origem", e.target.value)}
        >
          <option value="">Onde nos conheceu?</option>
          {origens.map((o) => (
            <option key={o} value={o} className="bg-surface text-foreground">
              {o}
            </option>
          ))}
        </select>
        {errors.origem && <p className="mt-1.5 text-xs text-destructive">{errors.origem}</p>}
      </div>
      {formError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="btn-glow mt-2 w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground uppercase disabled:opacity-70"
      >
        {submitting ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}

export function CTAProvider({ children }: { children: ReactNode }) {
  const [formOpen, setFormOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <CTAContext.Provider
      value={{ openForm: () => setFormOpen(true), openDemo: () => setDemoOpen(true) }}
    >
      {children}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="glass-card max-w-md border-border/70 bg-surface/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold tracking-tight">
              Agendar demonstração
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Preencha seus dados e nossa equipe entra em contato.
            </DialogDescription>
          </DialogHeader>
          <LeadForm onDone={() => setFormOpen(false)} />
        </DialogContent>
      </Dialog>

      <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
        <DialogContent className="max-w-4xl border-border/70 bg-surface/95 p-3 pt-10 backdrop-blur-xl sm:p-4 sm:pt-10">
          <DialogHeader className="sr-only">
            <DialogTitle>Vídeo de apresentação da Anonify</DialogTitle>
            <DialogDescription>Conheça a plataforma Anonify</DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-xl bg-black">
            {demoOpen && (
              <iframe
                src="https://drive.google.com/file/d/1mX99bWr-LH0qyn2anBFsb5fK166BY22D/preview"
                title="Vídeo de apresentação da Anonify"
                className="block aspect-video w-full border-0"
                allow="fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </CTAContext.Provider>
  );
}
