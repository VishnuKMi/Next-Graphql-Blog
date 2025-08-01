import { calculatePageNumbers } from '@/lib/helper'
import { cn } from '@/lib/utils'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import Link from 'next/link'

type Props = {
  totalPages: number
  currentPage: number
  pageNeighbors?: number
  className?: string
}

const Pagination = ({ totalPages, currentPage, pageNeighbors = 2, className }: Props) => {
  const pageNumbers = calculatePageNumbers({
    pageNeighbors,
    currentPage,
    totalPages
  })

  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {/* Previous page */}
      {currentPage !== 1 && (
        <Link
          href={`?page=${currentPage - 1}`}
          className="rounded-md bg-slate-200 p-2 hover:bg-slate-300 transition"
        >
          <ChevronLeftIcon className="w-4" />
        </Link>
      )}

      {/* Page numbers */}
      {pageNumbers.map((page, index) =>
        page === '...' ? (
          <span
            key={index}
            className="px-3 py-1 rounded-md cursor-not-allowed text-gray-500"
          >
            ...
          </span>
        ) : (
          <Link
            key={index}
            href={`?page=${page}`}
            className={cn(
              'px-3 py-1 rounded-md text-center transition',
              {
                'bg-blue-500 text-white': currentPage === page,
                'bg-slate-200 hover:text-sky-600': currentPage !== page
              }
            )}
          >
            {page}
          </Link>
        )
      )}

      {/* Next page */}
      {currentPage !== totalPages && (
        <Link
          href={`?page=${currentPage + 1}`}
          className="rounded-md bg-slate-200 p-2 hover:bg-slate-300 transition"
        >
          <ChevronRightIcon className="w-4" />
        </Link>
      )}
    </div>
  )
}

export default Pagination
