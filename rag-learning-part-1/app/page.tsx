import Image from "next/image";

export default function Home() {
    const buttonOptions = [
        {label: "Shipping", value: "shipping"},
        {label: "Billing", value: "billing"},
        {label: "Returns", value: "rReturns"},
        {label: "Account", value: "account"}
    ]
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
            <main className="flex-1 w-full max-w-3xl py-32 px-16 bg-white sm:items-start">
                <h1>How can we help?</h1>
                <p>Pick a topic, then ask your question</p>

                <div>
                    {buttonOptions.map(buttonOption => {
                        return <botton className={"rounded-full px-[1rem] py-[0.5rem] cursor-pointer"}
                                       key={buttonOption.value}>{buttonOption.label}</botton>
                    })}
                </div>

                <form>
                    <input type={"text"}/>
                    <button type={"submit"}>Ask</button>
                </form>

                <div>
                    <div>
                        <div>ANSWER</div>
                        <div>Returns are accepted within 30 days of delivery, so after that we can't offer a refund. If
                            the item is faulty, though, it's covered by our 12-month warranty. Contact us and we'll
                            arrange a repair or replacement.
                        </div>
                    </div>
                    <div>
                        <div>What AI was given</div>
                    </div>
                </div>
            </main>
        </div>
    );
}
