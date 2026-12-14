import { useState } from 'react'
import { ArrowUp, Check, Copy, RotateCcw, Share2 } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { copyToClipboard, getShareUrl, getWhatsAppShareUrl } from '../utils/share.js'
import { FloralDivider } from './ornaments/SacredOrnaments.jsx'

export function Footer({ onReplayOpening }) {
  const { lang, t } = useLanguage()
  const [linkCopied, setLinkCopied] = useState(false)

  const blessings =
    lang === 'te' ? WEDDING_DATA.sacredTexts.blessingsTe : WEDDING_DATA.sacredTexts.blessingsEn
  const whatsappUrl = getWhatsAppShareUrl(t)

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(getShareUrl())
    if (ok) {
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 2600)
    }
  }

  return (
    <footer className="mt-8 border-t border-[#C59B38]/40 bg-gradient-to-b from-[#4B0A18] to-[#340610] px-4 py-12 text-[#FBF7EE] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl text-center">
        <div
          className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium text-[#F1D78A] sm:text-base ${
            lang === 'te' ? 'font-telugu' : 'font-editorial italic'
          }`}
        >
          {blessings.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        <h2
          className={`mt-4 text-2xl font-bold text-[#FBF7EE] sm:text-3xl ${
            lang === 'te' ? 'font-telugu' : 'font-editorial'
          }`}
        >
          {t.footer.shareTitle}
        </h2>
        <p
          className={`mx-auto mt-2 max-w-md text-sm text-[#F5ECDA]/85 ${
            lang === 'te' ? 'font-telugu' : ''
          }`}
        >
          {t.footer.shareSubtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E5C678]/65 bg-[#1F6E43] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#195936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D78A]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span className={lang === 'te' ? 'font-telugu' : ''}>{t.footer.whatsappBtn}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5C678]/50 bg-white/10 px-5 py-3 text-sm font-semibold text-[#F1D78A] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D78A]"
          >
            {linkCopied ? (
              <Check className="h-4 w-4 text-[#8CE0A9]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span className={lang === 'te' ? 'font-telugu' : ''}>
              {linkCopied ? t.footer.copiedLinkBtn : t.footer.copyLinkBtn}
            </span>
          </button>
        </div>

        <FloralDivider className="my-8 opacity-75" />

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#F5ECDA]/80 sm:text-sm">
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#F1D78A]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className={lang === 'te' ? 'font-telugu' : ''}>{t.footer.replayOpeningBtn}</span>
          </button>

          <span aria-hidden="true" className="text-[#C59B38]/60">
            •
          </span>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F1D78A]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span className={lang === 'te' ? 'font-telugu' : ''}>{t.footer.backToTopBtn}</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-[#F5ECDA]/65">
          {WEDDING_DATA.couple.groom.en.shortName} &amp; {WEDDING_DATA.couple.bride.en.shortName} •{' '}
          {WEDDING_DATA.ceremony.dateEn} • {WEDDING_DATA.ceremony.timeEn}
        </p>
      </div>
    </footer>
  )
}
