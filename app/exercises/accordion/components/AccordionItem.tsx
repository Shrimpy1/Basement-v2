'use client'

import {useState} from "react";
import {AnimatePresence, motion} from "motion/react";

type AccordionItemProps = {
    title: string,
    content: string,
    className?: string
}

const AccordionItem = ({title, content, className}: AccordionItemProps) => {
    const [open, setOpen] = useState(false)

    const toggle = () => {
        setOpen(!open)
    }

    return (
        <div
            className={`relative flex flex-col w-full text-white ${className} after:contents[''] after:absolute after:bg-gray-400 after:bottom-0 after:w-full after:h-[0.5px] hover:after:h-[2px] hover:after:bg-white after:transition overflow-hidden`}>
            <button
                className={'py-6 flex items-center justify-between text-2xl font-bold'}
                onClick={() => toggle()}
            >
                <span>{title}</span>
                <div className={'flex justify-center items-center text-4xl h-8 w-8 line-clamp-0 *:absolute'}>
                    <AnimatePresence>
                        {open ?
                            <motion.span
                                key={'minus'}
                                initial={{rotate: 180, opacity: 1}}
                                animate={{rotate: 0, opacity: 1}}
                                exit={{rotate: 180, opacity: 0}}
                                transition={{duration: 0.3}}
                            >
                                -
                            </motion.span>
                            :
                            <motion.div
                                key={'plus'}
                                initial={{rotate: -180, opacity: 0}}
                                animate={{rotate: 0, opacity: 1}}
                                exit={{rotate: -180, opacity: 0}}
                                transition={{duration: 0.3}}
                            >
                                +
                            </motion.div>
                        }
                    </AnimatePresence>
                </div>
            </button>
            <AnimatePresence>
                {open &&
                    <motion.div
                        className={'relative text-gray-400 overflow-hidden'}
                        initial={{height: 0, y: -8, marginBottom: 16}}
                        animate={{height: 'auto'}}
                        exit={{height: 0, marginBottom: 0}}
                        transition={{duration: 0.3, ease: 'easeOut'}}
                    >
                        {content}
                    </motion.div>
                }
            </AnimatePresence>
        </div>
    );
};

export default AccordionItem;
