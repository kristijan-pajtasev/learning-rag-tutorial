# Learning RAG
 
Code for my Learning RAG series, where I build RAG (Retrieval-Augmented Generation) step by step, starting from the simplest possible version.
 
In the whole series we build one small app, a help center for a made-up online shop called Nook. Users ask questions like "How long do I have to return an item?" and get answers based on the shop's FAQ. Each part improves the same app, mostly by finding the right information in a smarter way.
 
## What is RAG?
 
Language models know a lot about the world, but nothing about your data, like your shop's return policy or your company docs. If you ask them anyway, they often make up something that sounds right.
 
RAG fixes that. Before the model answers, you find the information it needs and give it to the model together with the question. Then it answers from your facts, not from a guess.
 
## Parts
 
| Part | Topic | Code | Article |
| --- | --- | --- | --- |
| 1 | The simplest RAG that actually works. The user picks a topic and we load its FAQ. | [rag-learning-part-1](./rag-learning-part-1) |[The simplest RAG that actually works](https://dev.to/hi_iam_chris/learning-rag-part-1-the-simplest-rag-that-actually-works-69h)
|
| 2 | The app figures out the topic by itself | _coming soon_ | _coming soon_ |
| 3 | Search by meaning with embeddings | _coming soon_ | _coming soon_ |
| 4 | Hybrid search, combining keyword search and search by meaning | _coming soon_ | _coming soon_ |
 
The plan for the later parts can still change a bit as the series goes on.
 
## Running a part
 
Each part is its own Next.js project in its own folder. To run one:
 
```bash
cd rag-learning-part-1
npm install
npm run dev
```
 
You also need an API key for the model. Each part's README explains what to put in `.env.local`.
 
## Tech
 
- Next.js and TypeScript
- OpenAI API in the examples, but any provider with a similar chat API works with small changes
 
All the shop content in this repository is made up for the demo.
 
