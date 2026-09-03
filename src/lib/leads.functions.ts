import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const leadSchema = z.object({
  nome: z.string().trim().min(1, "Informe seu nome").max(80),
  sobrenome: z.string().trim().min(1, "Informe seu sobrenome").max(80),
  telefone: z.string().trim().min(10, "Informe um telefone válido").max(20, "Telefone muito longo"),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  origem: z.string().trim().min(1, "Selecione uma opção"),
});

export type LeadData = z.infer<typeof leadSchema>;

const WEBHOOK_URL = "https://hook.us1.make.com/s4u7cfec97bfhgf0ua8vgwj5r5r9tva0";

export const submitLead = createServerFn({ method: "POST" })
  .validator((data) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const payload = {
      nome: data.nome,
      sobrenome: data.sobrenome,
      telefone: data.telefone,
      email: data.email,
      origem: data.origem,
      data_envio: new Date().toISOString(),
    };

    // Envia os campos tambem na query string: assim o Make identifica cada
    // campo separadamente mesmo se o cenario nao estiver lendo o corpo JSON.
    const query = new URLSearchParams(payload).toString();

    try {
      let lastError: Error | null = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await fetch(`${WEBHOOK_URL}?${query}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          if (response.ok) return { success: true };

          const body = await response.text().catch(() => "unknown");
          lastError = new Error(`Webhook respondeu ${response.status}: ${body}`);
          // 410 = cenario do Make desligado; nao adianta tentar de novo
          if (response.status === 410) break;
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));
        }
        await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
      }
      throw lastError ?? new Error("Webhook indisponível");
    } catch (error) {
      console.error("Erro ao enviar lead para webhook:", error);
      throw new Error("Não foi possível enviar seus dados. Tente novamente em instantes.");
    }
  });
