# Learning RAG, Part 1: The simplest RAG that actually works

This is the code for the first part of my Learning RAG series. It's a small help center for a made-up online shop called Nook. You pick a topic, ask a question, and the AI answers using only the shop's FAQ.

https://dev.to/hi_iam_chris/learning-rag-part-1-the-simplest-rag-that-actually-works-69h

## What it does

1. You pick a topic: Shipping, Billing, Returns or Account.
2. You type a question and click Ask.
3. The API route loads the FAQ for that topic and sends it to the model together with your question.
4. The model answers only from the FAQ. If the answer is not there, it says so instead of making something up.
5. The page shows the answer and also "What the AI was given", so you can see exactly what the model got.

This is a very simplified version of RAG (Retrieval-Augmented Generation). The user does the "search" by picking a topic, and there is no database or embeddings yet. The next parts of the series improve how the right information is found.

## How it maps to RAG

| Step | Where in the code |
| --- | --- |
| Retrieval | `getCategoryContext` loads the FAQ for the picked topic |
| Augmentation | the system message adds the FAQ and the rules to the prompt |
| Generation | the model call writes the answer |

## Tech

- Next.js (App Router) and TypeScript
- Tailwind CSS
- OpenAI API (`gpt-5-mini`). Any other provider with a similar chat API, like Anthropic's Claude or Google's Gemini, works too with small changes.

## Running it

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in this folder and add your OpenAI API key. The file is not in the repository, so you need to create it yourself.

   ```
   OPENAI_API_KEY=your-key-here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx            # the help center UI
  api/help/
    route.ts          # API route: retrieval, prompt and model call
    faq.json          # the FAQ content, grouped by topic
```

## Things to try

- **"How long do I have to return an item?"** with Returns picked. Easy one, it should just work.
- **"Do you sell gift cards?"** It's not in the FAQ, so you should get a "not in FAQ" message.
- **"My package arrived late, can I get a refund?"** This one is about shipping and billing at the same time, but you can only pick one topic. That's the problem part 2 solves.
- **Pick the wrong topic on purpose.** The model will say the answer is not in the FAQ, even though it is, just in another topic.

## What's left out on purpose

To keep the focus on RAG, a few things are not handled here:

- The request body is only typed, not validated.
- There is no proper error handling in the UI.
- The UI is kept simple.

All FAQ content is made up for the demo.