'use client'
import {ChangeEvent, FormEvent, useState} from "react";

export default function Home() {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [prompt, setPrompt] = useState("");
    const [answer, setAnswer] = useState("");
    const [retrievedContext, setRetrievedContext] = useState("")
    const [hasGoodAnswer, setHasGoodAnswer] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const buttonOptions = [
        {label: "Shipping", value: "shipping"},
        {label: "Billing", value: "billing"},
        {label: "Returns", value: "returns"},
        {label: "Account", value: "account"}
    ]

    const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
        setIsLoading(true)
        setAnswer("")
        setHasGoodAnswer(false)
        setRetrievedContext("")

        ev.preventDefault()
        const response = await fetch("/api/help", {
            method: "POST", headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }, body: JSON.stringify({
                prompt, category: selectedCategory
            })
        })
        const body: {
            answer: string,
            errorMessage: string,
            retrievedContext: string
        } = await response.json()
        setIsLoading(false)
        setAnswer(body.answer || body.errorMessage || "")
        setHasGoodAnswer(!body.errorMessage)
        setRetrievedContext(body.retrievedContext)
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
            <main className="flex-1 w-full max-w-3xl py-32 px-16 bg-white sm:items-start">
                <h1 className={"font-bold text-[2rem]"}>How can we help?</h1>
                <p className={"text-[#5F5F5F] mb-[1rem]"}>Pick a topic, then ask your question</p>

                <div className={"flex flex-row items-center gap-[1rem] mb-[1rem]"}>
                    {buttonOptions.map(buttonOption => {
                        return <button
                            onClick={() => setSelectedCategory(buttonOption.value)}
                            className={"rounded-full font-bold px-[1rem] py-[0.5rem] cursor-pointer border border-[#D4D4CF]"}
                            style={{
                                borderColor: selectedCategory === buttonOption.value ? "#2b44a8" : "#D4D4CF",
                                backgroundColor: selectedCategory === buttonOption.value ? "#2b44a8" : "white",
                                color: selectedCategory === buttonOption.value ? "white" : "black",
                            }}
                            key={buttonOption.value}>{buttonOption.label}</button>
                    })}
                </div>

                <form onSubmit={handleSubmit} className={"mb-[1rem] flex flex-row items-center gap-[1rem]"}>
                    <input type={"text"}
                           onChange={(ev: ChangeEvent<HTMLInputElement>) => setPrompt(ev.target.value)}
                           value={prompt}
                           placeholder={"e.g. Can I return an item after 30 days?"}
                           className={"rounded-md w-full px-[1rem] py-[0.5rem] border border-[#D4D4CF]"}/>
                    <button
                        className={"rounded-md text-nowrap font-bold px-[1rem] py-[0.5rem] border border-[#2b44a8] bg-[#2b44a8] cursor-pointer text-white disabled:bg-[#B5BEE1] disabled:border-[#B5BEE1] disabled:cursor-not-allowed"}
                        disabled={isLoading || !selectedCategory || !prompt.trim()}
                        type={"submit"}>{isLoading ? "Please wait ..." : "Ask"}
                    </button>
                </form>

                {answer ? (
                    <div className={"border border-[#D4D4CF] rounded-md"}>
                        <div className={"p-[1rem]"}>
                            <div className={"text-[#5f5f5f] mb-[0.5rem]"}>{hasGoodAnswer ? "ANSWER" : "NOT IN FAQ"}</div>
                            <div>
                                {answer}
                            </div>
                        </div>
                        <div className={"p-[1rem] border-t border-[#D4D4CF]"}>
                            <div className={"text-[#5f5f5f] mb-[0.5rem]"}>What AI was given</div>
                            <div className={"text-[#5f5f5f] mb-[0.5rem]"}>
                                <pre className={"overflow-x-auto"}>
                                    {retrievedContext}
                                </pre>
                            </div>
                        </div>
                    </div>
                ) : null}
            </main>
        </div>
    );
}
