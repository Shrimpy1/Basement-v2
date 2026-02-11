import {RepoRes} from "@/app/exercises/github-repo-search-clone/type/RepoRes";

export const fetchRepos = async (
    query: string | null,
    pagination: string,
    sort: string | undefined,
    order: string,
    currentPage: number
) => {
    const data = await fetch(`https://api.github.com/search/repositories?q=${query}${(sort !== undefined) ? `&sort=${sort}` : ''}&order=${order}&per_page=${pagination}&page=${currentPage}`)
    const res = await data.json() as RepoRes

    console.log(res)
    return res
}
