import {NextRequest, NextResponse} from 'next/server';
import data from "./faq.json"

type Category = keyof typeof data;

type HelpRequest = {
    prompt: string;
    category: Category;
};

const categoryTextToPromptText = (category: string, categoryText: Array<{ question: string, answer: string }>) => {

}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {prompt, category}: HelpRequest = body;

        const categoryQuestions = data[category];

        return NextResponse.json(
            {prompt, category, categoryText: categoryQuestions}
        );
    } catch (error) {
        return NextResponse.json(
            {error: 'Failed to process request'},
            {status: 500}
        );
    }
}
