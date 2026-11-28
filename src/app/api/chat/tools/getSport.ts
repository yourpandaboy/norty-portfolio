
import { tool } from "ai";
import { z } from "zod";

export const getSports = tool({
  description:
    "Shows photos of my hobbies, interests and activities outside of work. Use it whenever the user asks about hobbies, interests, fun, free time or life outside work.",
  parameters: z.object({}),
  execute: async () => {
    return "Here are some photos of my activities and interests!";
  },
});
