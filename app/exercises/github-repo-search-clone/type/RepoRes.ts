export type RepoRes = {
    total_count: number,
    incomplete_results: boolean,
    items: Repo[]
}

export type Repo = {
    "id": number,
    "full_name": string,
    "html_url": string,
    "description": string,
    "created_at": string,
    "updated_at": string,
    "pushed_at": string,
    stargazers_count: number
}
