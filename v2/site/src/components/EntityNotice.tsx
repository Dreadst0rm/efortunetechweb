import { entityNotice } from '../legalCopy'

export default function EntityNotice({ className }: { className?: string }) {
  return <p className={className ?? 'bp-entity-notice'}>{entityNotice}</p>
}