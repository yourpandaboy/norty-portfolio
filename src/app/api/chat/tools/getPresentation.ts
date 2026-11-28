import { tool } from 'ai';
import { z } from 'zod';

export const getPresentation = tool({
  description:
  'This tool returns a concise personal introduction of Norutado Nakagawa. It is used to answer the question "Who are you?" or "Tell me about yourself"',
  parameters: z.object({}),
  execute: async () => {
    return {
      presentation:
      "I'm Norutado 'Norty' Nakagawa, a Software Engineer based in Tokyo, Japan with around four years of professional experience across mobile and backend systems. At Docomap Japan I own technical delivery for docomap PLUS and docomap Mobile, logistics apps used by professional drivers, from implementation decisions through QA handoff and release-build preparation. I work mainly in Flutter and Dart, with Laravel/PHP and MySQL on the backend, and I enjoy offline synchronization, background services and IoT integrations over Bluetooth Low Energy. Outside work I'm building NEUER, a mobile platform connecting international talent with career opportunities in Japan.",
    };
  },
});
