'use client'

import {motion} from "motion/react";
import Image from "next/image";
import {useEffect, useRef, useState} from "react";

export type Bubble = {
    id: number,
    left: number,
    size: number,
    duration: number,
    startY: number,
    endY: number,
    rotate: number,
    alpha: number
}

type BubbleConfig = Omit<Bubble, 'id'>

type BubbleLayer = 'front' | 'back'

const MAX_BUBBLES = 20

const MIN_SIZE = 60
const MAX_SIZE = 160

const MIN_ALPHA = 0.8
const MAX_ALPHA = 1

const MIN_SPEED = 80
const MAX_SPEED = 170

// k > 1 -> more toward edges; k = 1 -> uniform
const randomCustomized = (k = 2, skewedMinWeight?: number, skewedMaxWeight?: number) => {
    let u = Math.random();    // uniform [0, 1]

    if (skewedMinWeight) {
        u = u ** skewedMinWeight
    }

    if (skewedMaxWeight) {
        u = 1 - (1 - u) ** skewedMaxWeight
    }

    const half = u < 0.5;
    const v = half ? u * 2 : (1 - u) * 2; // map to [0, 1] from each half
    const w = Math.pow(v, k);             // squash toward 0
    return half ? w / 2 : 1 - w / 2;      // map back to [0, 1]
}

const rand = (min: number, max: number, curveWeight: number = 1, skewedMinWeight?: number, skewedMaxWeight?: number) => {
    let num = randomCustomized(curveWeight, skewedMinWeight, skewedMaxWeight)

    return min + num * (max - min)
}

const createBubble = (id: number, height: number): Bubble => {
    const startY = height + 100
    const endY = -100

    const speed = rand(MIN_SPEED, MAX_SPEED)
    const duration = (startY - endY) / speed

    return {
        id,
        left: rand(-2, 102, 1.2),
        size: rand(MIN_SIZE, MAX_SIZE, 1.5, 2),
        duration,
        startY,
        endY,
        rotate: rand(0, 360),
        alpha: rand(MIN_ALPHA, MAX_ALPHA, 1.7)
    }
}

const BubbleBackground = ({layer = 'back'}: {
    layer?: BubbleLayer,
}) => {
    const [bubbles, setBubbles] = useState<Bubble[]>([])
    const idRef = useRef(0)

    const isVisibleRef = useRef(true)

    // ref to the background div
    const containerRef = useRef<HTMLDivElement | null>(null)
    // store its current height
    const heightRef = useRef<number>(0)
    const [ready, setReady] = useState(false)

    // measure the container height (and update on resize)
    useEffect(() => {
        if (typeof window === 'undefined') return

        const updateHeight = () => {
            if (!containerRef.current) return
            const rect = containerRef.current.getBoundingClientRect()
            heightRef.current = rect.height
            setReady(true) // we have a valid height at least once
        }

        updateHeight()
        window.addEventListener('resize', updateHeight)
        return () => window.removeEventListener('resize', updateHeight)
    }, [])

    // page visibility handling
    useEffect(() => {
        if (typeof document === 'undefined') return

        const handleVisibilityChange = () => {
            const visible = document.visibilityState === 'visible'
            isVisibleRef.current = visible

            // if (!visible) setBubbles([])
        }

        handleVisibilityChange()
        document.addEventListener('visibilitychange', handleVisibilityChange)

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange)
        }
    }, []);

    const onAnimationEnd = (id: number) => {
        setBubbles(prev => prev.filter(b => b.id != id))
    }

    useEffect(() => {
        if (!ready) return

        let cancelled = false
        let timeoutId: ReturnType<typeof setTimeout> | null = null

        const spawnLoop = () => {
            if (cancelled) return

            if (isVisibleRef.current) {
                const id = idRef.current++
                const height = heightRef.current || 0
                const bubble = createBubble(id, height)

                setBubbles(prev => {
                    const trimmed = prev.slice(-MAX_BUBBLES + 1)
                    return [...trimmed, bubble]
                })
            }

            const nextDelay = rand(1500, 3000) * (layer === 'front' ? 1.5 : 1)
            timeoutId = setTimeout(spawnLoop, nextDelay)
        }

        spawnLoop()

        return () => {
            cancelled = true
            if (timeoutId) clearTimeout(timeoutId)
        }
    }, [ready])

    return (
        <div id={'bubble-bg'}
             ref={containerRef}
             className={`w-full h-full absolute overflow-hidden px-16 top-0 ${layer === 'front' ? 'z-20' : 'z-0'}`}>
            {bubbles.map((b) => (
                <Bubbles key={b.id} config={b} onAnimationEnd={() => onAnimationEnd(b.id)} layer={layer}/>
            ))}
        </div>
    )
}

const Bubbles = ({config, onAnimationEnd, layer}: {
    config: BubbleConfig,
    onAnimationEnd: () => void,
    layer: BubbleLayer
}) => {
    const {left, size, duration, startY, endY, rotate, alpha} = config

    return (
        <motion.div
            className={'absolute'}
            style={{
                left: `${left}vw`,
                top: startY,
            }}
            initial={{y: 0, rotate: `${rotate}deg`}}
            animate={{y: endY - startY}}
            transition={{
                duration,
                ease: 'linear'
            }}
            onAnimationComplete={onAnimationEnd}
        >
            <Image width={size} height={size} src={'/bubble.png'} alt={'bub'}
                   className={`backdrop-blur-lg rounded-full ${layer === 'back' && 'blur-sm'}`}
                   style={{opacity: alpha - (layer === 'back' ? 0.4 : 0)}}></Image>
        </motion.div>
    )
}

export default BubbleBackground
