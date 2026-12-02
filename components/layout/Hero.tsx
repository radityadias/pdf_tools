import SectionContainer from "./SectionContainer";

interface HeroProps {
    title: string;
    desc: string;
}

export default function Hero({title, desc} : HeroProps) {
    return (
        <SectionContainer id="hero" className="mt-15 md:mt-25">
            <div className="flex flex-col justify-start items-center gap-5 text-center">
                <h1>{title}</h1>
                <h2>{desc}</h2>
            </div>
        </SectionContainer>
    )
}