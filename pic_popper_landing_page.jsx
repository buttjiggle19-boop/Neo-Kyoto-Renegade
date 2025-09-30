import React from 'react';

// PicPopper - Single-file React component (Tailwind CSS utility classes assumed available)
// - Single-game store page for "Neo-Kyoto Renegade"
// - Uses local screenshots placed in /mnt/data (bundler or preview environment should serve them)

export default function PicPopperApp() {
  const screenshots = [
    '/mnt/data/_cyberpunk__neo_noir__Japanese__detailed__cinematic___in_game_screenshot_from_a_game_about_Grand_The_6f47a33f74219.jpg',
    '/mnt/data/_cyberpunk__neo_noir__Japanese__detailed__cinematic___in_game_screenshot_from_a_game_about_Grand_The_c075e13a4fd91.jpg',
    '/mnt/data/_cyberpunk__neo_noir__Japanese__detailed__cinematic___in_game_screenshot_from_a_game_about_Grand_The_9f01367704c488.jpg'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-zinc-900 to-black text-gray-100">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-tr from-pink-500 to-indigo-500 rounded flex items-center justify-center font-bold text-white">PP</div>
          <h1 className="text-2xl font-semibold">PicPopper</h1>
          <span className="inline-block ml-4 px-2 py-1 text-xs bg-zinc-800 rounded">single-game store</span>
        </div>
        <nav className="flex items-center gap-4 text-sm opacity-90">
          <a className="hover:underline">Store</a>
          <a className="hover:underline">Community</a>
          <a className="hover:underline">Support</a>
          <button className="ml-4 bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded">Sign In</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img src={screenshots[0]} alt="Neo-Kyoto Renegade screenshot" className="w-full object-cover h-96" />
            </div>

            <div className="mt-4 flex items-center gap-3">
              {screenshots.map((s, i) => (
                <img key={i} src={s} alt={`screenshot-${i}`} className="w-32 h-20 object-cover rounded border border-zinc-800" />
              ))}
            </div>
          </div>

          <aside className="bg-zinc-900 p-6 rounded-lg h-full">
            <h2 className="text-3xl font-extrabold">Neo-Kyoto Renegade</h2>
            <p className="mt-2 text-sm text-zinc-300">by <span className="font-semibold">PicPopper</span> • Listed by <span className="font-semibold">PeytoStudios</span></p>

            <div className="mt-4 flex items-center gap-3">
              <div className="px-3 py-2 bg-emerald-600 rounded text-black font-bold">Coming Fall 2026</div>
              <div className="px-3 py-2 bg-yellow-600 rounded text-black font-semibold">Preorder</div>
            </div>

            <p className="mt-4 text-zinc-300">Dive into the neon-drenched streets of Neo-Kyoto in Neo-Kyoto Renegade, a sprawling open-world action adventure where ancient traditions clash with cutting-edge technology. You are Kenji 'Kage' Tanaka, a disgraced Yakuza enforcer seeking redemption in a city ruled by cybernetic gangs and corrupt corporations. Betrayed by your own clan, you must navigate the treacherous underworld, forge alliances, and master lethal skills to reclaim your honor and expose the truth behind a conspiracy that threatens to consume Neo-Kyoto.</p>

            <div className="mt-4 flex gap-2 flex-wrap">
              {['Open World','Action','Cyberpunk','Third-Person Shooter','Story Rich'].map(tag => (
                <span key={tag} className="text-xs px-2 py-1 bg-zinc-800 rounded">{tag}</span>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <button className="flex-1 bg-pink-600 hover:bg-pink-500 text-white py-3 rounded font-semibold">Preorder $59.99</button>
                <button className="px-4 py-3 bg-transparent border border-zinc-700 rounded">Add to Wishlist</button>
              </div>

              <div className="mt-4 text-sm text-zinc-400">
                <div><strong>Estimated Revenue:</strong> $1,000,000,000</div>
                <div className="mt-1"><strong>Projected Active Players:</strong> 400,000,000+</div>
              </div>

              <div className="mt-4 text-xs text-zinc-500">Owned by PicPopper • Listed by PeytoStudios</div>
            </div>
          </aside>
        </section>

        {/* Features & Trailer */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-zinc-900 rounded p-6">
            <h3 className="text-2xl font-bold">About the Game</h3>
            <ul className="mt-4 space-y-3 text-zinc-300">
              <li>• Expansive open-world Neo-Kyoto with day/night cycles and dynamic weather.</li>
              <li>• Fluid melee & ranged combat system—master katanas, tech-weapons, and cyber-augmentations.</li>
              <li>• Deep branching storylines that respond to your choices and allegiances.</li>
              <li>• Multiplayer hubs where gangs clash; co-op heists and PvP arenas.</li>
            </ul>

            <div className="mt-6">
              <h4 className="font-semibold">Watch the trailer</h4>
              <div className="mt-3 bg-black rounded overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-r from-black to-zinc-800 flex items-center justify-center text-zinc-500">TRAILER PLACEHOLDER</div>
              </div>
            </div>
          </div>

          <aside className="bg-zinc-900 rounded p-6">
            <h4 className="font-semibold">System Info</h4>
            <div className="mt-3 text-sm text-zinc-300">
              <div><strong>Platform:</strong> PC</div>
              <div className="mt-2"><strong>Release:</strong> Fall 2026</div>
              <div className="mt-2"><strong>Developer:</strong> PeytoStudios (listed)</div>
            </div>

            <div className="mt-5">
              <h5 className="text-sm font-semibold">Minimum</h5>
              <p className="text-xs text-zinc-400">OS: Windows 10 (64-bit) • CPU: 4-core • RAM: 8 GB • GPU: GTX 1060 • Storage: 40 GB</p>

              <h5 className="text-sm font-semibold mt-3">Recommended</h5>
              <p className="text-xs text-zinc-400">OS: Windows 11 (64-bit) • CPU: 6-core • RAM: 16 GB • GPU: RTX 2070 • Storage: 60 GB</p>
            </div>
          </aside>
        </section>

        {/* Community / Stats */}
        <section className="mt-10 bg-gradient-to-r from-zinc-900 to-zinc-800 rounded p-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row md:justify-between gap-6 items-center">
              <div>
                <div className="text-3xl font-extrabold">$1B</div>
                <div className="text-sm text-zinc-400">Estimated sales revenue</div>
              </div>

              <div>
                <div className="text-3xl font-extrabold">400M+</div>
                <div className="text-sm text-zinc-400">Projected active players</div>
              </div>

              <div>
                <div className="text-3xl font-extrabold">Fall 2026</div>
                <div className="text-sm text-zinc-400">Launch window</div>
              </div>
            </div>

            <p className="mt-6 text-zinc-300">Join the official community to test alphas, share mods, and follow development updates. PicPopper and PeytoStudios invite players worldwide to step into Neo-Kyoto.</p>

            <div className="mt-6 flex justify-center gap-3">
              <button className="px-4 py-2 bg-zinc-700 rounded">Community Hub</button>
              <button className="px-4 py-2 bg-zinc-700 rounded">Forums</button>
              <button className="px-4 py-2 bg-zinc-700 rounded">Support</button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 mb-12 text-sm text-zinc-500 text-center">
          <div>PicPopper © {new Date().getFullYear()} — All rights reserved.</div>
          <div className="mt-1">Neo-Kyoto Renegade is a product owned by PicPopper and listed by PeytoStudios. All projected numbers are estimates for concept/demo purposes.</div>
        </footer>
      </main>
    </div>
  );
}
