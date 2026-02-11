import {ReactNode} from "react";
import Providers from "@/app/exercises/github-repo-search-clone/providers/Providers";

const Layout = ({children}: {
    children: ReactNode
}) => {
    return (
        <div className={'relative bg-[#0d1117] min-w-full min-h-full'}>
            <Providers>
                {children}
            </Providers>
        </div>
    )
}

export default Layout
