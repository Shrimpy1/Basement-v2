import {fetchRepos} from "@/app/exercises/github-repo-search-clone/api/repos";
import {QUERY_1} from "@/__test__/repo/samples";
import {server} from "@/mock/server";
import {rest} from "msw";

describe('fetchRepos', () => {
    it('returns repositories with correct query params', async () => {
        const result = await fetchRepos({query: QUERY_1, sort: '', order: '', pagination: '', currentPage: 1})

        expect(result.total_count).toBe(1)
        expect(result.items[0].full_name).toBe('vercel/next.js')
    })

    it('throws on API error', async () => {
        server.use(
            rest.get('https://api.github.com/search/repositories', (req, res, ctx) => {
                return res(
                    ctx.status(500)
                )
            })
        )

        await expect(
            fetchRepos({query: QUERY_1, sort: '', order: '', pagination: '', currentPage: 1})
        ).rejects.toThrow('Failed to fetch repositories')
    })
})
