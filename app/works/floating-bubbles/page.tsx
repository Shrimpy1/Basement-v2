'use client'

import BubbleBackground from "@/app/components/BubbleBackground";

const BubblePage = () => {

    return (
        <div id={'bubble-bg'}
             className={'w-full h-[3600px] bg-gradient-to-b from-cyan-500 to-cyan-800 relative'}>

            <BubbleBackground layer={'back'}/>
            <BubbleBackground layer={'front'}/>

            <main className={'w-full h-full flex justify-center p-32 z-10 relative'}>
                <span className={'text-9xl font-bold text-orange-300'}>SHRIMP</span>
            </main>


        </div>
    )
}

export default BubblePage
