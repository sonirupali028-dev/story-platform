import { Link } from 'react-router-dom'

const bodyParts = [
  'Eye', 'Face', 'Hair', 'Nose', 'Teeth',
  'Hand', 'Leg', 'Heart', 'Kidney', 'Mind',
]

const sampleStories = [
  { id: 1, part: 'EYE', author: 'Anonymous · Written in Hindi, translated' },
  { id: 2, part: 'HAIR', author: 'Username shown · Written in English' },
  { id: 3, part: 'HEART', author: 'Anonymous · Written in English' },
]

function Home() {
  return (
    <main className="max-w-6xl mx-auto px-8 pb-16">
      <section className="pt-14 pb-10 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          You are not the only one.
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-[#4A5568]">
          Read and share real stories about physical and mental struggles.
          Post anonymously if you want. Write in Hindi or English and
          everyone can read it.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/write"
            className="bg-[#2F7A76] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#1F5E5B]"
          >
            Share your story
          </Link>
          <Link
            to="/browse"
            className="bg-white text-[#2F7A76] px-7 py-3.5 rounded-full text-lg font-bold border-2 border-[#2F7A76]"
          >
            Browse by body part
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Find stories about</h2>
        <div className="flex flex-wrap gap-3">
          {bodyParts.map((part) => (
            <Link
              key={part}
              to="/browse"
              className="bg-white border border-[#E2D9CF] px-5 py-2.5 rounded-full text-[17px] font-semibold hover:border-[#2F7A76]"
            >
              {part}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4">Recent stories</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {sampleStories.map((story) => (
            <div
              key={story.id}
              className="bg-white border border-[#E2D9CF] rounded-2xl p-6"
            >
              <div className="text-sm font-bold text-[#B4532F]">{story.part}</div>
              <div className="mt-2 text-xl font-bold">[Story title goes here]</div>
              <p className="mt-2 text-base leading-relaxed text-[#4A5568]">
                A short preview of the story appears here, so readers can
                decide if they want to open it.
              </p>
              <div className="mt-4 text-[15px] text-[#4A5568]">{story.author}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home