import Photo from "./Photo"

type Entry = { src: string; width: number; height: number; caption: string }

export default function Album({ entries }: { entries: Entry[] }) {
  function pictures(items: Entry[]) {
    return <div className="album-grid">{items.map(item => <Photo key={item.src} image={item} caption={item.caption} />)}</div>
  }
  return (
    <div>
      {pictures(entries.slice(0,3))}
      {entries.length > 3 && <details className="album-more">
        <summary>More photographs ({entries.length - 3})</summary>
        {pictures(entries.slice(3))}
      </details>}
    </div>
  )
}
