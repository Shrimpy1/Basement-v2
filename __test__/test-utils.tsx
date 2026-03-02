import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactNode} from "react";

export const createWrapper = () => {
    const queryClient = new QueryClient()

    return ({children}: { children: ReactNode }) => {
        return <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    }
}
