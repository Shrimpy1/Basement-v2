import Button from "@/app/components/Button";

const linkList = [
    {
        name: "works",
        link: "/works"
    },
    {
        name: "exercises",
        link: "/exercises"
    }
]

export default function Home() {
    return (
        <div className="">
            {
                linkList.map(link => <Button key={link.name} href={link.link}>{link.name}</Button>)
            }
        </div>
    );
}
