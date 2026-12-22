import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from '@radix-ui/react-icons'
import { type Table } from '@tanstack/react-table'
import { ChevronsUpDown } from 'lucide-react'
import { cn, getPageNumbers } from '@/lib/utils'
import { useT } from '@/context/language-provider'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type DataTablePaginationProps<TData> = {
  table: Table<TData>
  className?: string
}

export function DataTablePagination<TData>({
  table,
  className,
}: DataTablePaginationProps<TData>) {
  const t = useT()
  const currentPage = table.getState().pagination.pageIndex + 1
  const totalPages = table.getPageCount()
  const totalRows = table.getFilteredRowModel().rows.length
  const pageSize = table.getState().pagination.pageSize
  const pageNumbers = getPageNumbers(currentPage, totalPages)

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-x-4 gap-y-2.5 border-t border-border px-4 py-3 sm:px-5',
        className
      )}
    >
      <span className='me-auto text-xs text-muted-foreground @2xl/content:hidden'>
        {t.common.pageOf(currentPage, totalPages)}
      </span>

      <div className='flex items-center gap-4'>
        <p className='text-xs text-muted-foreground'>
          {t.common.total}
          <span className='ms-1.5 text-xs font-semibold text-foreground tabular-nums'>
            {totalRows.toLocaleString()}
          </span>
        </p>

        <div className='flex items-center gap-2'>
          <span className='text-xs text-muted-foreground'>
            {t.common.rowsPerPage}
          </span>
          <Select
            value={`${pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger
              className='h-8 w-20 gap-2 px-3 text-xs font-semibold tabular-nums'
              icon={<ChevronsUpDown className='size-3.5 opacity-60' />}
            >
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent side='top'>
              {[10, 20, 30, 40, 50].map((size) => (
                <SelectItem key={size} value={`${size}`}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='flex items-center gap-2 sm:ms-3'>
        <PaginationButton
          className='@max-md/content:hidden'
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
          srLabel={t.table.goToFirst}
        >
          <DoubleArrowLeftIcon className='size-3.5' />
        </PaginationButton>
        <PaginationButton
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          srLabel={t.table.goToPrevious}
        >
          <ChevronLeftIcon className='size-3.5' />
        </PaginationButton>

        {pageNumbers.map((pageNumber, index) =>
          pageNumber === '...' ? (
            <span
              key={`${pageNumber}-${index}`}
              className='flex size-8 items-center justify-center text-xs text-muted-foreground'
            >
              ...
            </span>
          ) : (
            <Button
              key={`${pageNumber}-${index}`}
              variant={currentPage === pageNumber ? 'default' : 'outline'}
              className={cn(
                'size-8 rounded-sm p-0 text-xs tabular-nums',
                currentPage === pageNumber
                  ? 'font-semibold shadow-sm'
                  : 'font-medium text-foreground'
              )}
              onClick={() => table.setPageIndex((pageNumber as number) - 1)}
            >
              <span className='sr-only'>
                {t.table.goToPage(Number(pageNumber))}
              </span>
              {pageNumber}
            </Button>
          )
        )}

        <PaginationButton
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          srLabel={t.table.goToNext}
        >
          <ChevronRightIcon className='size-3.5' />
        </PaginationButton>
        <PaginationButton
          className='@max-md/content:hidden'
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
          srLabel={t.table.goToLast}
        >
          <DoubleArrowRightIcon className='size-3.5' />
        </PaginationButton>
      </div>
    </div>
  )
}

function PaginationButton({
  srLabel,
  className,
  ...props
}: React.ComponentProps<typeof Button> & { srLabel: string }) {
  return (
    <Button
      variant='outline'
      className={cn(
        'size-8 rounded-sm p-0 text-muted-foreground',
        'disabled:border-border/60 disabled:text-muted-foreground/40 disabled:opacity-100',
        className
      )}
      {...props}
    >
      <span className='sr-only'>{srLabel}</span>
      {props.children}
    </Button>
  )
}
