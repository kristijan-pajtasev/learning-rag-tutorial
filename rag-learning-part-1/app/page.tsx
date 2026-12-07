'use client'
import {useState} from "react";

export default function Home() {
    const [selectedCategory, setSelectedCategory] = useState("");
    const buttonOptions = [
        {label: "Shipping", value: "shipping"},
        {label: "Billing", value: "billing"},
        {label: "Returns", value: "rReturns"},
        {label: "Account", value: "account"}
    ]

    const handleSubmit = (ev) => {
        ev.preventDefault()
    }
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
            <main className="flex-1 w-full max-w-3xl py-32 px-16 bg-white sm:items-start">
                <h1 className={"font-bold text-[2rem]"}>How can we help?</h1>
                <p className={"text-[#5F5F5F] mb-[1rem]"}>Pick a topic, then ask your question</p>

                <div className={"flex flex-row items-center gap-[1rem] mb-[1rem]"}>
                    {buttonOptions.map(buttonOption => {
                        return <botton
                            onClick={() => setSelectedCategory(buttonOption.value)}
                            className={"rounded-full font-bold px-[1rem] py-[0.5rem] cursor-pointer border border-[#D4D4CF]"}
                            style={{
                                borderColor: selectedCategory === buttonOption.value ? "#2b44a8" : "#D4D4CF",
                                backgroundColor: selectedCategory === buttonOption.value ? "#2b44a8" : "white",
                                color: selectedCategory === buttonOption.value ? "white" : "black",
                            }}
                            key={buttonOption.value}>{buttonOption.label}</botton>
                    })}
                </div>

                <form onSubmit={handleSubmit} className={"mb-[1rem] flex flex-row items-center p-[0.5] gap-[1rem]"}>
                    <input type={"text"}
                           className={"rounded-md w-full font-bold px-[1rem] py-[0.5rem] cursor-pointer border border-[#D4D4CF]"}/>
                    <button
                        className={"rounded-md font-bold px-[1rem] py-[0.5rem] cursor-pointer border border-[#2b44a8] bg-[#2b44a8] cursor-pointer text-white"}
                        type={"submit"}>Ask</button>
                </form>

                <div className={"border border-[#D4D4CF] rounded-md"}>
                    <div className={"p-[1rem]"}>
                        <div className={"text-[#5f5f5f] mb-[0.5rem]"}>ANSWER</div>
                        <div>Returns are accepted within 30 days of delivery, so after that we can't offer a refund. If
                            the item is faulty, though, it's covered by our 12-month warranty. Contact us and we'll
                            arrange a repair or replacement.
                        </div>
                    </div>
                    <div className={"p-[1rem] border-t border-[#D4D4CF]"}>
                        <div className={"text-[#5f5f5f] mb-[0.5rem]"}>What AI was given</div>
                    </div>
                </div>
            </main>
        </div>
    );
}
