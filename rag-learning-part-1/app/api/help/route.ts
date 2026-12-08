import {NextRequest, NextResponse} from 'next/server';
import data from "./faq.json"

type Category = keyof typeof data;

type HelpRequest = {
    prompt: string;
    category: Category;
};

const categoryTextToPromptText = (categoryText: Array<{ question: string, answer: string }>) => {
    return categoryText.map(faq => `Q: ${faq.question}\nA: ${faq.answer}`).join("\n\n");
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {prompt, category}: HelpRequest = body;

        const categoryQuestions = data[category];
        const retrievedContext = categoryTextToPromptText(data[category].faqs)
        return NextResponse.json(
            {prompt, category, categoryText: categoryQuestions, retrievedContext}
        );
    } catch (error) {
        return NextResponse.json(
            {error: 'Failed to process request'},
            {status: 500}
        );
    }
}
