import { tool } from 'ai';
import { z } from 'zod';

export const getJob = tool({
  description:
    "Gives a summary of what kind of job opportunities I'm looking for, plus my contact info and how to reach me. Use this tool when the user asks about my job search or how to contact me for opportunities.",
  parameters: z.object({}),
  execute: async () => {
    return `Here's what I'm looking for 👇

- 📅 **Type**: Full-time Software Engineer positions (mobile, or mobile + backend)
- 🌍 **Location**: Anywhere in the world
- 🧑‍💻 **Focus**: Mobile development (Flutter, Dart), backend APIs (Laravel, MySQL), offline sync, IoT integration
- 🛠️ **Stack**: Flutter, Dart, Riverpod, Bloc, Kotlin, PHP/Laravel, MySQL, SQLite, Firebase, Python
- 💼 **Experience**: Around four years in software engineering with Docomap Japan, plus background in data science and ML
- ✅ **What I bring**: Technical ownership of production mobile apps, plus hands-on backend work, offline sync, IoT integration, and code review.
- 🔥 I move fast, learn faster, and I’m HUNGRYYYYY for big challenges

📬 **Contact me** via:
- Email: norty.nakagawa@gmail.com
- LinkedIn: https://www.linkedin.com/in/norutado-nakagawa/
- GitHub: https://github.com/yourpandaboy

Let's build something great together! ✨
    `;
  },
});
