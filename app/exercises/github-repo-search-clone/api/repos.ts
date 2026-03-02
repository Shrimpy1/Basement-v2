import {RepoRes} from "@/app/exercises/github-repo-search-clone/type/RepoRes";

export const fetchRepos = async ({query, currentPage, pagination, order, sort}: {
    query: string | null,
    pagination: string,
    sort: string | undefined,
    order: string,
    currentPage: number
}) => {
    const res = await fetch(`https://api.github.com/search/repositories?q=${query}${(sort !== undefined) ? `&sort=${sort}` : ''}&order=${order}&per_page=${pagination}&page=${currentPage}`)

    if (!res.ok) {
        throw Error("Failed to fetch repositories")
    }

    const data = (await res.json()) as RepoRes

    // console.log(data)

    return data
}
