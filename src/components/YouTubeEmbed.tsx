import { useState } from "react";

export function YouTubeEmbed({
  videoId,
  title,
  poster,
}: {
  videoId: string;
  title: string;
  poster: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block h-full w-full"
      aria-label={`Play ${title}`}
    >
      <img src={poster} alt="" className="h-full w-full object-cover" />
      <span className="absolute inset-0 bg-obsidian/35 transition group-hover:bg-obsidian/20" />
      <span className="tracked absolute inset-x-0 bottom-6 mx-auto w-fit bg-obsidian/80 px-5 py-2.5 text-center text-[0.68rem] text-gold-bright">
        Play the Welcome
      </span>
    </button>
  );
}
