import { Link, useParams } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { PageHeader } from "../components/PageHeader";
import { ZoomableImage } from "../components/ZoomableImage";
import { getExhibition } from "../data/exhibitions";

function NativeVideoPlayer({ src, title }: { src: string; title: string }) {
  return (
    <div className="mt-6 overflow-hidden bg-charcoal shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <video
        src={src}
        title={title}
        controls
        playsInline
        className="max-h-[60vh] w-full"
        preload="metadata"
      >
        <p className="p-4 text-center text-sm text-ivory/70">
          Your browser does not support the video tag.
        </p>
      </video>
    </div>
  );
}

export function ExhibitionDetailPage() {
  const { slug } = useParams();
  const exhibition = slug ? getExhibition(slug) : undefined;

  if (!exhibition) {
    return (
      <main className="px-6 py-24 text-center">
        <DocumentTitle title="Exhibition Not Found — Saint & Specter" />
        <p className="font-display text-2xl text-ivory">This exhibition is not hanging.</p>
        <Link to="/exhibitions" className="tracked mt-8 inline-block text-[0.6rem] text-gold">
          Return to Exhibitions →
        </Link>
      </main>
    );
  }

  return (
    <main className="pb-24">
      <DocumentTitle title={`${exhibition.title} — Exhibitions | Saint & Specter`} />
      <PageHeader
        compact
        eyebrow={`Exhibition ${exhibition.no} — ${exhibition.status}`}
        title={exhibition.title}
      />
      <p className="mx-auto max-w-2xl px-6 pt-2 pb-4 text-center font-body text-sm leading-relaxed text-muted italic">
        {exhibition.blurb}
      </p>

      <section className="flex flex-col items-center justify-center px-6 pt-4 pb-6 text-center">
        <p className="tracked mb-2 text-[0.55rem] text-gold/70">PLATE I</p>
        <div className="flex max-h-[75vh] w-full max-w-[min(90vw,1600px)] items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <ZoomableImage src={exhibition.image} alt={exhibition.title} className="w-full" />
        </div>
        <p className="tracked mt-3 text-[0.55rem] text-gold/70">SCROLL / PINCH TO ZOOM</p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-6 pb-6 text-center">
        <h2 className="font-display text-2xl tracking-[0.12em] text-ivory uppercase">
          Odin&apos;s Hall
        </h2>
        <div className="mt-6 space-y-5 font-serif text-base leading-relaxed text-ivory/85">
          <p>
            In Norse mythology, those chosen by the Valkyries were carried from
            the battlefield to Odin&apos;s great hall in Asgard, where they joined
            the einherjar—warriors destined to fight once more at Ragnarök.
          </p>
          <p>
            The old descriptions of Valhalla are wonderfully strange and
            specific: a roof thatched with golden shields, rafters made from
            spears, benches strewn with armor, and 540 enormous doors through
            which the warriors will eventually march.
          </p>
          <p>And Valhalla was no place of eternal rest.</p>
          <p>
            Each day, the einherjar armed themselves and fought one another in
            preparation for the final battle. Each evening, their wounds were
            healed, and they returned to Odin&apos;s hall to feast and drink until
            morning.
          </p>
          <p className="text-gold/80 italic">A warrior&apos;s paradise.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[min(90vw,800px)] px-6 pt-6 pb-6 text-center">
        <h2 className="font-display text-xl tracking-[0.12em] text-ivory uppercase">
          A Walk Through Odin&apos;s Hall
        </h2>
        <NativeVideoPlayer src={exhibition.walkVideo} title="A Walk Through Odin's Hall" />
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-6 pb-6 text-center">
        <h2 className="font-display text-2xl tracking-[0.12em] text-ivory uppercase">
          Valhalla Through Doré
        </h2>
        <div className="mt-6 space-y-5 font-serif text-base leading-relaxed text-ivory/85">
          <p>Gustave Doré never illustrated Valhalla.</p>
          <p>But his engravings seem almost made for it.</p>
          <p>
            Doré filled his imagined worlds with impossible heights, vast
            architecture, turbulent skies, and tiny human figures standing
            before something far greater than themselves. His illustrations of
            The Divine Comedy, the Bible, and other great works transformed the
            supernatural into places that felt immense enough to enter.
          </p>
          <p>
            Plate II asks what might happen if that visual language were turned
            toward Odin&apos;s hall.
          </p>
          <p>
            Here, Valhalla rises above the clouds like a northern cathedral.
            Warriors approach beneath an enormous sky, while the hall itself
            glows in the distance—less a building than a destination at the
            edge of the mortal world.
          </p>
          <p>It is not an image Doré ever made.</p>
          <p>
            It is an attempt to imagine how Valhalla might feel through the
            visual language he left behind.
          </p>
          <p className="text-gold/80 italic">
            An old myth, seen through another age&apos;s imagination.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-6 pb-6">
        <figure className="mx-auto flex w-full max-w-[min(90vw,1600px)] flex-col items-center text-center">
          <p className="tracked mb-2 text-[0.55rem] text-gold/70">Plate II</p>
          <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <ZoomableImage
              src={exhibition.plateTwo}
              alt="Plate II — Valhalla rising above the clouds"
              className="w-full"
            />
          </div>
        </figure>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-6 pb-6 text-center">
        <h2 className="font-display text-2xl tracking-[0.12em] text-ivory uppercase">
          Choosers of the Slain
        </h2>
        <div className="mt-6 space-y-5 font-serif text-base leading-relaxed text-ivory/85">
          <p>The Valkyries were among the most mysterious figures of the Norse world.</p>
          <p>
            Their name comes from the Old Norse valkyrja—“chooser of the
            slain.” They rode to the battlefield in service of Odin,
            deciding which fallen warriors would be taken from the world of
            the living.
          </p>
          <p>
            Those chosen were carried to Valhalla, where they joined the
            einherjar and prepared for the final battle of Ragnarök.
          </p>
          <p>
            But the Valkyries were more than messengers of death. In the old
            poems, they could appear as supernatural warriors, attendants in
            Odin’s hall, and powerful women whose lives sometimes became
            entangled with those of mortal heroes.
          </p>
          <p>
            Beautiful and terrible, they stood at the threshold between battle
            and the world beyond.
          </p>
          <p className="text-gold/80 italic">Where the Valkyrie rode, fate followed.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-6 pb-6">
        <figure className="mx-auto flex w-full max-w-[min(90vw,1600px)] flex-col items-center text-center">
          <p className="tracked mb-2 text-[0.55rem] text-gold/70">Plate III</p>
          <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <ZoomableImage
              src={exhibition.plateThree}
              alt="Plate III — Choosers of the Slain"
              className="w-full"
            />
          </div>
        </figure>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-6 pb-6 text-center">
        <h2 className="font-display text-2xl tracking-[0.12em] text-ivory uppercase">
          Until Ragnarök
        </h2>
        <div className="mt-6 space-y-5 font-serif text-base leading-relaxed text-ivory/85">
          <p>For the einherjar, death was not the end of battle.</p>
          <p>
            Each morning, the warriors of Valhalla armed themselves and went out
            to fight. They struck one another down as they had in life,
            practicing for the greater battle still to come.
          </p>
          <p>But when evening arrived, the fallen rose again.</p>
          <p>
            Wounds were healed. Weapons were set aside. The warriors returned to
            Odin&apos;s hall, where food and drink awaited them and the company of
            the slain gathered once more around the tables.
          </p>
          <p>Tomorrow, they would fight again.</p>
          <p>
            And so the days continued—battle and feast, death and renewal—while
            beyond the walls of Valhalla, the world moved slowly toward
            Ragnarök.
          </p>
          <p className="text-gold/80 italic">
            The hall is full, the cups are raised, and the final battle has not
            yet come.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[min(90vw,800px)] px-6 pt-6 pb-8 text-center">
        <h2 className="font-display text-xl tracking-[0.12em] text-ivory uppercase">
          A Toast In Odin&apos;s Hall
        </h2>
        <NativeVideoPlayer src={exhibition.toastVideo} title="A Toast In Odin's Hall" />
      </section>

      <div className="pb-8 text-center">
        <Link
          to="/exhibitions"
          className="tracked text-[0.55rem] text-gold/80 transition hover:text-gold-bright"
        >
          ← RETURN TO EXHIBITIONS
        </Link>
      </div>
    </main>
  );
}
