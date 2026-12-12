import { useState } from 'react'

const bodyParts = [
  'Eye', 'Face', 'Hair', 'Nose', 'Teeth',
  'Hand', 'Leg', 'Heart', 'Kidney', 'Mind',
]

function Write() {
  const [title, setTitle] = useState('')
  const [story, setStory] = useState('')
  const [bodyPart, setBodyPart] = useState('AI')
  const [anonymous, setAnonymous] = useState(true)

  function handleSubmit(e) {
    e.preventDefault()
    console.log({ title, story, bodyPart, anonymous })
    alert('Story saved in console (backend comes later)')
  }

  const chipBase = 'px-5 py-2.5 rounded-full text-[17px] font-semibold border'
  const chipOn = 'bg-[#2F7A76] text-white border-[#2F7A76]'
  const chipOff = 'bg-white text-[#2D3748] border-[#E2D9CF] hover:border-[#2F7A76]'

  return (
    <main className="max-w-3xl mx-auto px-8 pb-16">
      <h1 className="mt-6 text-4xl md:text-5xl font-extrabold">Share your story</h1>
      <p className="mt-3 text-lg leading-relaxed text-[#4A5568]">
        Write in Hindi or English, in your own words. Your story will be
        shown in English too, so more people can read it.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-7 bg-white border border-[#E2D9CF] rounded-3xl p-8"
      >
        <label htmlFor="title" className="block text-lg font-bold">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your story a short title"
          className="mt-2 w-full px-4 py-3.5 text-lg border border-[#CBBFB2] rounded-xl"
        />

        <label htmlFor="story" className="block text-lg font-bold mt-6">Your story</label>
        <textarea
          id="story"
          rows="8"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder="What happened? How did you feel? What helped you? Share only what you are comfortable sharing."
          className="mt-2 w-full px-4 py-3.5 text-lg leading-relaxed border border-[#CBBFB2] rounded-xl"
        />
        <p className="mt-2 text-[15px] text-[#4A5568]">
          Hindi will be translated to English automatically.
        </p>

        <div className="text-lg font-bold mt-7">What is this story about?</div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setBodyPart('AI')}
            className={`${chipBase} ${bodyPart === 'AI' ? chipOn : chipOff}`}
          >
            Let AI choose for me
          </button>
          {bodyParts.map((part) => (
            <button
              key={part}
              type="button"
              onClick={() => setBodyPart(part)}
              className={`${chipBase} ${bodyPart === part ? chipOn : chipOff}`}
            >
              {part}
            </button>
          ))}
        </div>

        <label className="mt-7 flex items-start gap-4 bg-[#FBF7F2] border border-[#E2D9CF] rounded-2xl p-5 cursor-pointer">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="w-6 h-6 mt-0.5 accent-[#2F7A76]"
          />
          <span>
            <span className="block text-lg font-bold">Post as Anonymous</span>
            <span className="block mt-1 text-base text-[#4A5568]">
              Your name and profile will be hidden. Readers will see "Anonymous".
            </span>
          </span>
        </label>

        <p className="mt-5 text-[15px] leading-relaxed text-[#4A5568]">
          Stories are personal experiences, not medical advice. Please talk to
          a doctor about any health concern.
        </p>

        <button
          type="submit"
          className="mt-6 bg-[#2F7A76] text-white px-9 py-4 rounded-full text-lg font-bold hover:bg-[#1F5E5B]"
        >
          Post story
        </button>
      </form>
    </main>
  )
}

export default Write