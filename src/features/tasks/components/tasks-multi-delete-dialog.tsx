'use client'

import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { useT } from '@/context/language-provider'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ConfirmDialog } from '@/components/confirm-dialog'

type TaskMultiDeleteDialogProps<TData> = {
  open: boolean
  onOpenChange: (open: boolean) => void
  table: Table<TData>
}

const CONFIRM_WORD = 'DELETE'

export function TasksMultiDeleteDialog<TData>({
  open,
  onOpenChange,
  table,
}: TaskMultiDeleteDialogProps<TData>) {
  const [value, setValue] = useState('')
  const t = useT()

  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleDelete = () => {
    if (value.trim() !== CONFIRM_WORD) {
      toast.error(t.tasks.typeDeleteError)
      return
    }

    onOpenChange(false)

    toast.promise(sleep(2000), {
      loading: t.tasks.deletingTasks,
      success: () => {
        setValue('')
        table.resetRowSelection()
        return t.tasks.deletedTasks(selectedRows.length)
      },
      error: t.auth.error,
    })
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      form='tasks-multi-delete-form'
      disabled={value.trim() !== CONFIRM_WORD}
      title={
        <span className='text-destructive'>
          <AlertTriangle
            className='me-1 inline-block stroke-destructive'
            size={18}
          />{' '}
          {t.tasks.confirmDeleteTitle(selectedRows.length)}
        </span>
      }
      desc={
        <form
          id='tasks-multi-delete-form'
          onSubmit={(e) => {
            e.preventDefault()
            handleDelete()
          }}
          className='space-y-4'
        >
          <p className='mb-2'>{t.tasks.confirmDeleteDesc}</p>

          <Label className='my-4 flex flex-col items-start gap-1.5'>
            <span className=''>{t.tasks.confirmByTyping}</span>
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.tasks.typeDelete}
              autoFocus
            />
          </Label>

          <Alert variant='destructive'>
            <AlertTitle>{t.common.warning}</AlertTitle>
            <AlertDescription>{t.common.warningDesc}</AlertDescription>
          </Alert>
        </form>
      }
      confirmText={t.common.delete}
      destructive
    />
  )
}
