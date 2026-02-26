'use client'

import {motion, useAnimate} from "motion/react";
import Image from "next/image";
import {useEffect, useRef, useState} from "react";

const SplashScreen = () => {
    const surfaceRef = useRef<HTMLDivElement>(null)
    const platformRef = useRef<HTMLDivElement>(null)
    const [ebiScope, animate] = useAnimate()

    const [startAnimation, setStartAnimation] = useState(false)

    const handleAnimate = () => {
        setStartAnimation(true)
    }

    useEffect(() => {
        if (startAnimation && surfaceRef.current !== null) {
            const ebiJump = async () => {
                await animate(ebiScope.current, {
                    x: 0,
                    rotate: [0, -5, 5, -5, 5, -5, 0]
                }, {default: {duration: 1.5}})

                await animate(ebiScope.current, {
                    x: [-0, -35, -70, -105, -140],
                    y: [-0, -20, -35, -45, -50],
                    rotate: [0, -360]
                }, {
                    default: {
                        ease: 'linear',
                        duration: 0.75
                    }
                })

                console.log(surfaceRef.current.offsetTop)
                console.log(platformRef.current.offsetTop)

                await animate(ebiScope.current, {
                    // @ts-ignore
                    y: surfaceRef.current.offsetTop - platformRef.current.offsetTop
                }, {
                    default: {
                        ease: "easeOut",
                        delay: 0.5,
                        duration: 0.75
                    }
                })
            }

            ebiJump()
        }
    }, [startAnimation]);

    return (
        <div className={'w-full h-screen relative overflow-hidden'}>
            <button onClick={handleAnimate} className={'bg-black z-50 relative'}>Start</button>

            <div className={'w-full h-full absolute top-0 left-0'}>
                <div className={'h-2/3 w-full bg-gradient-to-b from-cyan-500 to-cyan-100 relative'}>
                    <div
                        className={'absolute left-full -translate-x-full bottom-20 flex flex-col bg-red-50'}>
                        <motion.div ref={ebiScope} initial={{x: 100}} className={'h-20 w-20 grow-0 shrink-0 relative'}>
                            <Image src={'/ebi.png'} alt={'ebi'} fill={true} className={''}/>
                        </motion.div>

                        <div ref={platformRef} className={'w-64 h-4'}></div>
                    </div>
                </div>
                <div className={'h-[200rem] w-full bg-gradient-to-b from-blue-200 to-blue-500'} ref={surfaceRef}>

                </div>
            </div>


        </div>
    )
}

export default SplashScreen
