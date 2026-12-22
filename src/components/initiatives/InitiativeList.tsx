import { InitiativeIndex } from '@/components/initiatives/InitiativeIndex'
import { getInitiatives } from '@/lib/initiatives'

export async function InitiativeList() {
  return <InitiativeIndex items={await getInitiatives()} />
}
