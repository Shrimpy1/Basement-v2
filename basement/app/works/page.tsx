import Link from "next/link";

const WorkGallery = () => {
    return (
        <div className={'flex gap-8'}>
            <Link href={'/works/floating-bubbles'}>
                Bubbles
            </Link>

            <Link href={'/works/cannon-ball'}>
                Splash
            </Link>
        </div>
    )
}

export default WorkGallery
