import {renderHook, waitFor} from "@testing-library/react";
import {useRepos} from "@/app/exercises/github-repo-search-clone/hooks/useRepos";
import {QUERY_1} from "@/__test__/repo/samples";
import {createWrapper} from "@/__test__/test-utils";

describe('useRepos', () => {
    it('fetches and returns repos', async () => {
        const {result} = renderHook(() => useRepos({
            query: QUERY_1,
            sort: '',
            order: '',
            pagination: '',
            currentPage: 1
        }), {
            wrapper: createWrapper()
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data.items).toHaveLength(1)
        expect(result.current.data.items[0].full_name).toBe('vercel/next.js')
    })
})
