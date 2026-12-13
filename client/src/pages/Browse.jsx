import { useState } from 'react'
import { Link } from 'react-router-dom'

const bodyParts = [
  'All', 'Eye', 'Face', 'Hair', 'Nose', 'Teeth',
  'Hand', 'Leg', 'Heart', 'Kidney', 'Mind',
]

const stories = [
  { id: 1, part: 'Eye', title: 'Story title one', preview: 'A short preview of the first story.', author: 'Anonymous', lang: 'Hindi, translated' },
  { id: 2, part: 'Hair', title: 'Story title two', preview: 'A short preview of the second story.', author: 'Username shown', lang: 'English' },
  { id: 3, part: 'Heart', title: 'Story title three', preview: 'A short preview of the third story.', author: 'Anonymous', lang: 'English' },
  { id: 4, part: 'Eye', title: 'Story title four', preview: 'A short preview of the fourth story.', author: 'Anonymous', lang: 'English' },
  { id: 5, part: 'Face', title: 'Story title five', preview: 'A short preview of the fifth story.', author: 'Username shown', lang: 'Hindi, translated' },
  { id: 6, part: 'Mind', title: 'Story title six', preview: 'A short preview of the sixth story.', author: 'Anonymous', lang: 'English' },
]

function Browse() {
  const [selected, setSelected] = useState('All')
  const [search, setSearch] = useState('')

  const visibleStories = stories.filter((story) => {
    const matchesPart = selected === 'All' || story.part === selected
    const text = (story.title + ' ' + story.preview).toLowerCase()
    const matchesSearch = text.includes(search.toLowerCase())
    return matchesPart && matchesSearch
  })

  const chipBase = 'px-5 py-2.5 rounded-full text-[17px] font-semibold border'
  const chipOn = 'bg-[#2F7A76] text-white border-[#2F7A76]'
  const chipOff = 'bg-white text-[#2D3748] border-[#E2D9CF] hover:border-[#2F7A76]'

  return (
    <main className="max-w-6xl mx-auto px-8 pb-16">
      <h1 className="mt-6 text-4xl md:text-5xl font-extrabold">Browse stories</h1>
      <p className="mt-3 text-lg text-[#4A5568]">
        Find people who have been through something similar.
      </p>

      <input
        type="search"
        aria-label="Search stories"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search stories"
        className="mt-7 w-full px-5 py-3.5 text-lg bg-white border border-[#CBBFB2] rounded-full"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        {bodyParts.map((part) => (
          <button
            key={part}
            type="button"
            onClick={() => setSelected(part)}
            className={`${chipBase} ${selected === part ? chipOn : chipOff}`}
          >
            {part}
          </button>
        ))}
      </div>

      <div className="mt-8 text-lg font-bold">
        {selected === 'All' ? 'All stories' : `Stories about ${selected}`}
      </div>

      {visibleStories.length === 0 ? (
        <p className="mt-6 text-lg text-[#4A5568]">No stories found yet.</p>
      ) : (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story) => (
            <div
              key={story.id}
              className="bg-white border border-[#E2D9CF] rounded-2xl p-6"
            >
              <div className="text-sm font-bold text-[#B4532F] uppercase">{story.part}</div>
              <Link to={`/story/${story.id}`} className="mt-2 block text-xl font-bold hover:text-[#2F7A76]">
  {story.title}
</Link>
              <p className="mt-2 text-base leading-relaxed text-[#4A5568]">{story.preview}</p>
              <div className="mt-4 text-[15px] text-[#4A5568]">
                {story.author} · Written in {story.lang}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Browse