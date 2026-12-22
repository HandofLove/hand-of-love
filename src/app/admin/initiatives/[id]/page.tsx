import { notFound } from 'next/navigation'
import { deleteInitiative } from '@/app/admin/actions'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { InitiativeForm } from '@/components/admin/InitiativeForm'
import { requireAdmin } from '@/lib/supabase/server'

export default async function Edit({ params }: PageProps<'/admin/initiatives/[id]'>) {
  const { id } = await params
  const db = await requireAdmin()
  const row = id === 'new' ? null : (await db.from('initiatives').select('*').eq('id', id).single()).data
  if (id !== 'new' && !row) notFound()

  return (
    <>
      <InitiativeForm key={id} row={row} />
      {row && (
        <div className="mt-6 flex justify-end">
          <DeleteButton name={row.title} label="Delete initiative" action={deleteInitiative.bind(null, id)} />
        </div>
      )}
    </>
  )
}
