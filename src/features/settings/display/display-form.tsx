import { useMemo } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type Dictionary } from '@/i18n/en'
import { showSubmittedData } from '@/lib/show-submitted-data'
import { useT } from '@/context/language-provider'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

const itemIds = [
  'recents',
  'home',
  'applications',
  'desktop',
  'downloads',
  'documents',
] as const

const createFormSchema = (t: Dictionary) =>
  z.object({
    items: z.array(z.string()).refine((value) => value.some((item) => item), {
      message: t.settings.display.vItems,
    }),
  })

type DisplayFormValues = z.infer<ReturnType<typeof createFormSchema>>

// This can come from your database or API.
const defaultValues: Partial<DisplayFormValues> = {
  items: ['recents', 'home'],
}

export function DisplayForm() {
  const t = useT()
  const displayFormSchema = useMemo(() => createFormSchema(t), [t])
  const items = itemIds.map((id) => ({
    id,
    label: t.settings.display.items[id],
  }))
  const form = useForm<DisplayFormValues>({
    resolver: zodResolver(displayFormSchema),
    defaultValues,
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((data) => showSubmittedData(data))}
        className='space-y-8'
      >
        <FormField
          control={form.control}
          name='items'
          render={() => (
            <FormItem>
              <div className='mb-4'>
                <FormLabel className='text-base'>
                  {t.settings.display.sidebar}
                </FormLabel>
                <FormDescription>
                  {t.settings.display.sidebarDesc}
                </FormDescription>
              </div>
              {items.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name='items'
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item.id}
                        className='flex flex-row items-start'
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...field.value, item.id])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.id
                                    )
                                  )
                            }}
                          />
                        </FormControl>
                        <FormLabel className='font-normal'>
                          {item.label}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit'>{t.settings.display.updateDisplay}</Button>
      </form>
    </Form>
  )
}
