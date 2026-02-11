import AccordionItem from "@/app/exercises/accordion/components/AccordionItem";

type AccordionProps = {
    items: AccordionData[],
    className?: string
}

export type AccordionData = {
    title: string,
    content: string
}

const Accordion = ({items, className}: AccordionProps) => {
    return (
        <div className={`flex flex-col justify-start items-start ${className}`}>
            {items.map((item, index) =>
                (
                    <AccordionItem key={index} title={item.title} content={item.content}/>
                )
            )}
        </div>
    );
};

export default Accordion;
