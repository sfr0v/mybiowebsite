import Image from 'next/image'
import Link from 'next/link'
import { PixelatedCanvas } from '@/components/ui/pixel-art-image-component'

const links = [
  { label: 'github', value: 'sfr0v', href: 'https://github.com/sfr0v' },
  { label: 'tiktok', value: 'sfr0v', href: 'https://tiktok.com/@sfr0v' },
  { label: 'instagram', value: 'ali_sfr0v', href: 'https://instagram.com/ali_sfr0v' },
  { label: 'snap', value: 'alinotali11', href: null },
]

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-black text-white lowercase"
      style={{ fontFamily: 'var(--font-anthropic-sans), system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <nav className="mb-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          >
            ← back
          </Link>
          <Image
            src="/logo.png"
            alt="ali"
            width={32}
            height={32}
            priority
            className="h-8 w-8"
          />
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_1fr_280px] lg:items-start lg:gap-10">
          <div className="flex justify-center lg:sticky lg:top-24 lg:justify-end">
            <PixelatedCanvas
              src="/me.jpg"
              width={280}
              height={360}
              cellSize={3}
              dotScale={0.9}
              shape="square"
              backgroundColor="#000000"
              dropoutStrength={0.4}
              interactive
              distortionStrength={3}
              distortionRadius={80}
              distortionMode="swirl"
              followSpeed={0.2}
              jitterStrength={4}
              jitterSpeed={4}
              sampleAverage
              tintColor="#FFFFFF"
              tintStrength={0.2}
              className="rounded-xl border border-neutral-800 shadow-lg"
            />
          </div>

          <div>
            <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
              about me
            </h1>

            <div className="mt-10 space-y-5 text-lg font-light leading-relaxed text-white/80">
              <p>
                hey, my name is ali aka sfr0v aka olishko. i&apos;m fourteen years old, and i code, play, design, and being me.
              </p>
              <p>
                one of my most recent projects was{' '}
                <a
                  href="https://winddown-kappa.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  winddown
                </a>
                . i tried claude on that one, and that&apos;s it.
              </p>
              <p>also i play minecraft. it&apos;s tuff. i like it.</p>
              <p>yeah that&apos;s it.</p>
            </div>

            <div className="mt-16">
              <p className="text-xs tracking-[0.2em] text-white/40">
                omfg more links than everything i said abt myself, what a weirdo
              </p>

              <ul className="mt-6 space-y-3 text-base font-light">
                {links.map((link) => (
                  <li key={link.label} className="flex items-baseline gap-4">
                    <span className="w-24 shrink-0 text-white/40">{link.label}</span>
                    {link.href ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span className="text-white">{link.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-center lg:sticky lg:top-24 lg:justify-start">
            <PixelatedCanvas
              src="/horizon.jpg"
              width={280}
              height={360}
              cellSize={3}
              dotScale={0.9}
              shape="square"
              backgroundColor="#000000"
              dropoutStrength={0.4}
              interactive
              distortionStrength={3}
              distortionRadius={80}
              distortionMode="swirl"
              followSpeed={0.2}
              jitterStrength={4}
              jitterSpeed={4}
              sampleAverage
              tintColor="#FFFFFF"
              tintStrength={0.2}
              className="rounded-xl border border-neutral-800 shadow-lg"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
