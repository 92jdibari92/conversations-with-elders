export default function Footer() {
  return (
    <footer className="bg-forest-dark border-t border-moss/40 py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 text-center">
        <span className="font-heading italic text-2xl text-cream">
          Conversations with Elders
        </span>
        <span className="text-cream/60 font-body text-sm tracking-wide">
          Hosted by John Thomas di Bari · A Trails of Transformation Project
        </span>
        <div className="flex items-center gap-6 mt-2">
          <a
            href="https://www.youtube.com/@ConversationsWithElders"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/50 hover:text-gold font-body text-xs tracking-[0.2em] uppercase transition-colors duration-200"
          >
            YouTube
          </a>
          <a
            href="https://open.spotify.com/show/ConversationsWithElders"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/50 hover:text-gold font-body text-xs tracking-[0.2em] uppercase transition-colors duration-200"
          >
            Spotify
          </a>
        </div>
        <span className="text-cream/30 font-body text-xs mt-4">
          © 2026 Conversations with Elders. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
