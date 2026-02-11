'use client'

import {useSearchParams} from "next/navigation";
import SearchBar from "@/app/exercises/github-repo-search-clone/components/SearchBar";
import {Suspense, useState} from "react";
import {fetchRepos} from "@/app/exercises/github-repo-search-clone/api/repos";
import {useSuspenseQuery} from "@tanstack/react-query";
import Link from "next/link";
import Pagination from "@/app/exercises/github-repo-search-clone/components/Pagination";

const SEARCH_QUERY = 'query'

const PAGINATION_OPTIONS = [
    {
        name: '10',
        value: '10'
    }, {
        name: '30',
        value: '30'
    }, {
        name: '50',
        value: '50'
    }]
const SORT_OPTIONS = [
    {
        name: 'Best Match',
        value: undefined
    }, {
        name: 'Most Stars',
        value: 'stars'
    }, {
        name: 'Recently Updated',
        value: 'updated'
    }
]
const ORDER_OPTIONS = [
    {
        name: 'Ascending',
        value: 'asc'
    }, {
        name: 'Descending',
        value: 'desc'
    }
]

const RepoSearchPage = () => {
    const params = useSearchParams()
    const query = params.get(SEARCH_QUERY)

    return (
        <div className={'container mx-auto flex flex-col gap-4'}>
            <SearchBar action={''} inputProps={{name: SEARCH_QUERY}}/>
            {
                query &&
                <Suspense fallback={<span>Loading...</span>}>
                    <ResultPage query={query}/>
                </Suspense>
            }
        </div>
    )
}

const ResultPage = ({query}: {
    query: string
}) => {
    const [pagination, setPagination] = useState(PAGINATION_OPTIONS[0].value)
    const [sort, setSort] = useState(SORT_OPTIONS[0].value)
    const [order, setOrder] = useState(ORDER_OPTIONS[0].value)
    const [currentPage, setCurrentPage] = useState(1)

    const {data} = useSuspenseQuery({
        queryKey: ['repo', {query, pagination, sort, order, currentPage}],
        queryFn: () => fetchRepos(query, pagination, sort, order, currentPage)
    })

    const totalPages = Math.floor(Math.min(data.total_count, 1000) / Number(pagination))

    return (
        <>
            <div
                className={'flex gap-6 *:p-2 *:border *:border-[#3c424c] *:rounded-sm **:[&_span]:text-[#3c424c] *:flex *:has-focus:border-white **:[&_select]:focus:outline-none'}>
                <label htmlFor={'items-per-page'}>
                    <span>Items Per Page</span>
                    <select name={'items-per-page'} id={'items-per-page'}
                            value={pagination}
                            onChange={(e) => setPagination(e.target.value)}
                    >
                        {PAGINATION_OPTIONS.map(option => <option key={option.name}
                                                                  value={option.value}>{option.name}</option>)}
                    </select>
                </label>

                <label htmlFor={'sort-by'}>
                    <span>Sort By</span>
                    <select name={'sort-by'} id={'sort-by'}
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                    >
                        {SORT_OPTIONS.map(option => <option key={option.name}
                                                            value={option.value}>{option.name}</option>)}
                    </select>
                </label>

                <label htmlFor={'order'}>
                    <span>Order</span>
                    <select name={'order'} id={'order'}
                            value={order}
                            onChange={(e) => setOrder(e.target.value)}
                    >
                        {ORDER_OPTIONS.map(option => <option key={option.name}
                                                             value={option.value}>{option.name}</option>)}
                    </select>
                </label>
            </div>

            {data.items.map(repo =>
                <div key={repo.id}>
                    <Link href={repo.html_url}>{repo.full_name}</Link>
                    <span>{repo.description}</span>
                    <div>
                        <span>{repo.stargazers_count} stars</span>
                        <span>-</span>
                        <span>Updated on {new Date(repo.updated_at).toDateString()}</span>
                    </div>
                </div>)
            }

            <Pagination totalPages={totalPages} currentPage={currentPage}
                        onPageChange={(page) => setCurrentPage(page)}/>
        </>
    )
}

export default RepoSearchPage
