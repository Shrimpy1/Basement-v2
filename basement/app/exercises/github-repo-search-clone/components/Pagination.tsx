'use client'

import {Fragment} from "react";

const Pagination = ({totalPages, currentPage = 1, onPageChange}: {
    totalPages: number,
    currentPage: number,
    onPageChange: (page: number) => void
}) => {
    const pages = getPagination(currentPage, totalPages)

    const handlePageChange = (page: number) => {
        onPageChange(page)
    }

    const buttonClasses = 'flex items-center justify-center rounded-lg'

    return (
        <div className={'flex gap-2 font-extralight'}>
            <button disabled={currentPage === 1}
                    className={`${buttonClasses} flex h-10 px-2 gap-2 hover:bg-white/10 cursor-pointer disabled:hover:bg-transparent disabled:text-neutral-500`}
                    onClick={() => handlePageChange(currentPage - 1)}
            >
                <span>{'<'}</span>
                <span>Previous</span>
            </button>

            {pages.map((page, i) => (
                <Fragment key={i}>
                    {page === '...' ? (
                        <span className={`${buttonClasses} text-neutral-500 cursor-default`}>
                        {page}
                    </span>
                    ) : (
                        <button
                            className={`${buttonClasses} ${page === currentPage ? 'font-bold bg-blue-500' : 'hover:bg-white/10'} cursor-pointer size-10`}
                            onClick={() => handlePageChange(page)}
                        >
                            {page}
                        </button>
                    )}
                </Fragment>
            ))}

            <button disabled={currentPage === totalPages}
                    className={`${buttonClasses} flex h-10 px-2 gap-2 hover:bg-white/10 cursor-pointer disabled:hover:bg-transparent disabled:text-neutral-500`}
                    onClick={() => handlePageChange(currentPage + 1)}
            >
                <span>Next</span>
                <span>{'>'}</span>
            </button>
        </div>
    );
};

const getPagination = (currentPage: number, totalPages: number) => {
    const maxSlots = 9

    if (totalPages <= maxSlots) return Array.from({length: totalPages}, (_, i) => i + 1)

    const pages: (number | '...')[] = []

    const windowSize = 7

    let start = Math.max(2, currentPage - Math.floor(windowSize / 2))
    let end = start + windowSize - 1

    if (end >= totalPages) {
        end = totalPages - 1
        start = end - windowSize + 1
    }

    pages.push(1)

    if (start == 2) {
        pages.push(start)
    } else {
        pages.push('...')
    }

    for (let i = start + 1; i < end; i++) {
        pages.push(i)
    }

    if (end == totalPages - 1) {
        pages.push(end)
    } else {
        pages.push('...')
    }

    pages.push(totalPages)

    return pages
}

export default Pagination;
