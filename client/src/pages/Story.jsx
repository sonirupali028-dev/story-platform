import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const sample = {
  part: 'Eye',
  title: '[Story title goes here]',
  author: 'Anonymous',
  english:
    'The full story appears here in English. Readers can take their time and read it slowly. This is placeholder text until real stories come from the backend.',
  hindi:
    'पूरी कहानी यहाँ हिंदी में दिखाई देगी। यह सिर्फ़ नमूना पाठ है, असली कहानियाँ बाद में बैकएंड से आएँगी।',
}

function Story() {
  const { id } = useParams()
  const [language, setLanguage] = useState('english')
  const [supported, setSupported] = useState(false)
  const [count, setCount] = useState(12)

  function handleSupport() {
    if (supported) {
      setSupported(false)
      setCount(count - 1)
    } else {
      setSupported(true)
      setCount(count + 1)
    }
  }

  const tabBase = 'px-5 py-2.5 rounded-full text-[17px] font-semibold border'
  const tabOn = 'bg-[#2F7A76] text-white border-[#2F7A76]'
  const tabOff = 'bg-white text-[#2D3748] border-[#E2D9CF] hover:border-[#2F7A76]'

  return (
    <main className="max-w-3xl mx-auto px-8 pb-16">
      <Link to="/browse" className="inline-block mt-6 text-[17px] font-semibold text-[#2F7A76]">
        ← Back to stories
      </Link>

      <article className="mt-4 bg-white border border-[#E2D9CF] rounded-3xl p-8">
        <div className="text-sm font-bold text-[#B4532F] uppercase">{sample.part}</div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold leading-tight">
          {sample.title}
        </h1>
        <div className="mt-3 text-[15px] text-[#4A5568]">
          Posted by {sample.author} · Story #{id}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => setLanguage('english')}
            className={`${tabBase} ${language === 'english' ? tabOn : tabOff}`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hindi')}
            className={`${tabBase} ${language === 'hindi' ? tabOn : tabOff}`}
          >
            हिंदी
          </button>
        </div>

        <p className="mt-6 text-xl leading-loose">
          {language === 'english' ? sample.english : sample.hindi}
        </p>

        <div className="mt-8 pt-6 border-t border-[#E2D9CF] flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleSupport}
            className={`px-7 py-3.5 rounded-full text-lg font-bold border-2 ${
              supported
                ? 'bg-[#F4A58A] border-[#F4A58A] text-[#2D3748]'
                : 'bg-white border-[#2F7A76] text-[#2F7A76] hover:bg-[#FBF7F2]'
            }`}
          >
            {supported ? "You're not alone ✓" : "You're not alone"}
          </button>
          <span className="text-[17px] text-[#4A5568]">
            {count} people felt supported
          </span>
        </div>
      </article>

      <p className="mt-5 text-[15px] leading-relaxed text-[#4A5568]">
        Stories are personal experiences, not medical advice. Please talk to
        a doctor about any health concern.
      </p>
    </main>
  )
}

export default Story