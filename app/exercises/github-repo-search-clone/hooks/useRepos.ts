import {useSuspenseQuery} from "@tanstack/react-query";
import {fetchRepos} from "@/app/exercises/github-repo-search-clone/api/repos";

export const useRepos = ({query, pagination, sort, order, currentPage}: {
    query: string,
    pagination: string,
    sort: string | undefined,
    order: string,
    currentPage: number
}) => {
    return useSuspenseQuery({
        queryKey: ['repo', {query, pagination, sort, order, currentPage}],
        queryFn: () => fetchRepos({query, pagination, sort, order, currentPage})
    })
}
