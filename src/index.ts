/**
 * opencode-sound-alert — OpenCode Plugin
 *
 * Emite alertas sonoros do Windows quando o OpenCode aguarda ação do usuário:
 *   • session.idle      → notificação suave   (Windows Notify System Generic)
 *   • permission.asked  → notificação atenção (Windows Notify Messaging)
 *   • session.error     → notificação alerta  (Windows Notify)
 *
 * Sons WAV nativos do Windows 10/11 são tocados via System.Media.SoundPlayer
 * — tons agradáveis, similares aos toques de notificação do GitHub Copilot,
 * sem remeter a erro/crítico do sistema.
 *
 * Compatível com: OpenCode >= 1.4 · Windows 10/11
 */

import type { Plugin } from "@opencode-ai/plugin";

type SoundType = "idle" | "permission" | "error";

/** Mapeia cada tipo de alerta para um arquivo .wav em %WINDIR%\Media */
const WAV_FILE_MAP: Record<SoundType, string> = {
  // ding-dong suave de dois tons — idêntico ao estilo Copilot / Teams notify
  idle:       "Windows Notify System Generic.wav",
  // tom amigável, chama atenção sem ser agressivo
  permission: "Windows Notify Messaging.wav",
  // tom de alerta padrão — um pouco mais firme, mas ainda não é "crítico"
  error:      "Windows Notify.wav",
};

/** Beeps de fallback (freq Hz, duração ms) caso o SoundPlayer falhe */
const BEEP_FALLBACK: Record<SoundType, Array<[number, number]>> = {
  // dois tons agudos suaves: ding-dong tipo Copilot
  idle:       [[880, 100], [1175, 150]],
  permission: [[988, 120], [740, 180]],
  error:      [[600, 200], [400, 300]],
};

async function playSound(type: SoundType): Promise<void> {
  const wavFile = WAV_FILE_MAP[type];
  const wavPath = `$env:WINDIR\\Media\\${wavFile}`;

  // Primário: SoundPlayer tocando WAV nativo do Windows
  const psCommand =
    `$p = New-Object Media.SoundPlayer "${wavPath}"; $p.PlaySync();`;

  try {
    const proc = Bun.spawn(
      ["powershell", "-NoProfile", "-NonInteractive", "-Command", psCommand],
      { stdout: "ignore", stderr: "ignore" },
    );
    const exitCode = await proc.exited;
    if (exitCode === 0) return;
  } catch {
    // segue pro fallback
  }

  // Fallback: beep duplo via [console]::beep
  const beeps = BEEP_FALLBACK[type]
    .map(([f, d]) => `[console]::beep(${f}, ${d})`)
    .join("; ");

  try {
    const proc = Bun.spawn(
      ["powershell", "-NoProfile", "-NonInteractive", "-Command", beeps],
      { stdout: "ignore", stderr: "ignore" },
    );
    await proc.exited;
  } catch {
    // som é não-crítico — ignora
  }
}

// ─── Plugin Export (v1 format com id) ────────────────────────────────────────

const server: Plugin = async ({ client }) => {
  await client.app.log({
    body: {
      service: "opencode-sound-alert",
      level: "info",
      message: "🔔 opencode-sound-alert carregado",
    },
  });

  return {
    /**
     * Escuta todos os eventos do OpenCode e dispara o som adequado
     * conforme o tipo de evento.
     */
    event: async ({ event }) => {
      switch (event.type) {
        // ① Sessão ociosa: AI terminou uma tarefa ou fez uma pergunta → aguarda resposta
        case "session.idle":
          await playSound("idle");
          break;

        // ② Pedido de permissão: AI quer executar uma ação e precisa de aprovação
        case "permission.asked":
          await playSound("permission");
          break;

        // ③ Erro na sessão: algo deu errado → atenção imediata
        case "session.error":
          await playSound("error");
          break;
      }
    },
  };
};

export default {
  id: "opencode-sound-alert",
  server,
};
