import {NextRequest, NextResponse} from 'next/server';
import data from "./faq.json"
import OpenAI from "openai";

type Category = keyof typeof data;

type HelpRequest = {
    prompt: string;
    category: Category;
};

const getCategoryContext = (categoryText: Array<{ question: string, answer: string }>) => {
    return categoryText.map(faq => `Q: ${faq.question}\nA: ${faq.answer}`).join("\n\n");
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {prompt, category}: HelpRequest = body;

        const categoryQuestions = data[category];
        const retrievedContext = getCategoryContext(data[category].faqs)


        const openai = new OpenAI(); // reads OPENAI_API_KEY from the environment

        const systemPrompt = `Using the following context, answer to the prompt as best as you can. 
        If the topic is not related to context refuse any answer and don‘t ask any follow up question giving message about it in errorMessage.
        If you can not answer using this text then just say so in errorMessage
        `

        const completion = await openai.chat.completions.create({
            model: "gpt-5-mini", // any current small OpenAI chat model works
            messages: [
                {role: "system", content: `${systemPrompt}\n\nCONTEXT:\n${retrievedContext}`},
                {role: "user", content: prompt}],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "response_schema",
                    strict: true,
                    schema: {
                        type: "object",
                        properties: {
                            answer: {type: ["string", "null"]},
                            errorMessage: {type: ["string", "null"]},
                        },
                        required: ["answer", "errorMessage"],
                        additionalProperties: false,
                    },
                },
            },
        });

        const promptResponse = completion.choices?.[0]?.message?.content ? JSON.parse(completion.choices[0].message.content) : {}

        return NextResponse.json(
            {retrievedContext, answer: promptResponse.answer || "", errorMessage: promptResponse.errorMessage || ""}
        );
    } catch (error) {
        console.log(error)
        return NextResponse.json(
            {error: 'Failed to process request'},
            {status: 500}
        );
    }
}
