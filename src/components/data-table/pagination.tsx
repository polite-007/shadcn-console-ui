import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from '@radix-ui/react-icons'
import { type Table } from '@tanstack/react-table'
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
  const pageNumbers = getPageNumbers(currentPage, totalPages)

  return (
    <div
      className={cn(
        'flex items-center justify-between overflow-clip px-1 pt-1',
        '@max-2xl/content:flex-col-reverse @max-2xl/content:gap-4',
        className
      )}
      style={{ overflowClipMargin: 1 }}
    >
      <div className='flex w-full items-center justify-between'>
        <div className='flex w-25 items-center justify-center font-mono text-xs text-muted-foreground @2xl/content:hidden'>
          {t.common.pageOf(currentPage, totalPages)}
        </div>
        <div className='flex items-center gap-2.5 @max-2xl/content:flex-row-reverse'>
          <p className='hidden text-xs text-muted-foreground sm:block'>
            {t.common.total}:{' '}
            <span className='font-mono font-medium text-foreground'>
              {totalRows.toLocaleString()}
            </span>
          </p>
          <p className='hidden text-xs text-muted-foreground sm:block'>
            {t.common.rowsPerPage}
          </p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger className='h-8 w-18 font-mono text-xs'>
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side='top'>
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='flex items-center sm:space-x-4 lg:space-x-6'>
        <div className='flex w-24 items-center justify-center font-mono text-xs text-muted-foreground @max-3xl/content:hidden'>
          {t.common.pageOf(currentPage, totalPages)}
        </div>
        <div className='flex items-center gap-1.5'>
          <Button
            variant='outline'
            className='size-8 rounded-full p-0 @max-md/content:hidden'
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <span className='sr-only'>{t.table.goToFirst}</span>
            <DoubleArrowLeftIcon className='size-3.5' />
          </Button>
          <Button
            variant='outline'
            className='size-8 rounded-full p-0'
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <span className='sr-only'>{t.table.goToPrevious}</span>
            <ChevronLeftIcon className='size-3.5' />
          </Button>

          {/* Page number buttons */}
          {pageNumbers.map((pageNumber, index) => (
            <div key={`${pageNumber}-${index}`} className='flex items-center'>
              {pageNumber === '...' ? (
                <span className='px-1 text-sm text-muted-foreground'>...</span>
              ) : (
                <Button
                  variant={currentPage === pageNumber ? 'default' : 'outline'}
                  className='size-8 rounded-full p-0 font-mono text-xs'
                  onClick={() => table.setPageIndex((pageNumber as number) - 1)}
                >
                  <span className='sr-only'>
                    {t.table.goToPage(Number(pageNumber))}
                  </span>
                  {pageNumber}
                </Button>
              )}
            </div>
          ))}

          <Button
            variant='outline'
            className='size-8 rounded-full p-0'
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <span className='sr-only'>{t.table.goToNext}</span>
            <ChevronRightIcon className='size-3.5' />
          </Button>
          <Button
            variant='outline'
            className='size-8 rounded-full p-0 @max-md/content:hidden'
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <span className='sr-only'>{t.table.goToLast}</span>
            <DoubleArrowRightIcon className='size-3.5' />
          </Button>
        </div>
      </div>
    </div>
  )
}
