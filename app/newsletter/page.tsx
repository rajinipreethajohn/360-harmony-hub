"use client";

import useIsPrinting from "@/hooks/useIsPrinting";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

export default function NewsletterPage() {
  const isPrinting = useIsPrinting();
  const [subscriberName, setSubscriberName] = useState("");
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribeError("");

    const formData = new FormData(event.currentTarget);
    const encodedFormData = new URLSearchParams();

    formData.forEach((value, key) => {
      encodedFormData.append(key, value.toString());
    });

    try {
      const response = await fetch("/forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodedFormData.toString(),
      });

      if (!response.ok) {
        throw new Error("Subscription failed");
      }

      setSubscriberName("");
      setSubscriberEmail("");
      setIsSubscribed(true);
    } catch {
      setSubscribeError(
        "Something did not flow through. Please try again in a moment.",
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto text-gray-900 py-24 px-6 space-y-12">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 1 }}
        className="text-center space-y-2"
      >
        <h1 className="text-5xl font-serif font-bold text-gray-900 mb-2">
          🌗 The Yin Yang Newsletter
        </h1>

        <h2 className="text-2xl font-serif text-gray-800 mb-1">
          November 30 – December 06, 2026
        </h2>

        <p className="italic text-sm text-gray-600 tracking-wide my-6">
          Weekly newsletter for the spiritually awakened modern-day men and
          women
        </p>

        <p className="italic text-lg text-gray-700">
          Theme:{" "}
          <b>
            The Wisdom of Returning — Sagittarius Vision, Virgo Discernment, and
            Scorpio Renewal
          </b>
        </p>
      </motion.div>

      {/* 💡 PDF note */}
      <p className="text-center text-sm italic text-gray-600 mt-6 no-print">
        💡 To save this week&apos;s edition, scroll to the end and click{" "}
        <b>Download as PDF</b>.
      </p>

      {/* Intro */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="text-lg leading-relaxed space-y-4"
      >
        <div className="text-center max-w-3xl mx-auto leading-loose text-[1.05rem] font-serif text-gray-700 tracking-wider">
          <p className="mb-6">
            As we enter the final month of the year, the{" "}
            <b>Sun in Sagittarius</b> invites us to look beyond the familiar and
            reflect upon the wisdom gathered through our experiences. Growth is
            not always about moving into unfamiliar territory. Sometimes it is
            about returning to something meaningful with a deeper understanding
            of who we have become.
            <br />
            On <b>November 30</b>, the <b>Sun trines Saturn in Aries</b>,
            symbolically bringing vision and responsibility into harmony. The
            expansive nature of Sagittarius meets the quiet discipline of
            Saturn, reminding us that meaningful aspirations deserve practical
            foundations.
            <br />
            The <b>Last Quarter Moon in Virgo on December 1</b> invites
            discernment, simplification, and conscious release. As the lunar
            cycle draws toward completion, consider which habits, commitments,
            and expectations still serve the direction in which you are growing.
            Around <b>December 1–2</b>,{" "}
            <b>Jupiter in Leo trines Chiron in Aries</b>, offering a symbolic
            opportunity to embrace vulnerability as part of personal wisdom and
            creative confidence.
            <br />
            On <b>December 4</b>, <b>Venus returns to Scorpio</b> in direct
            motion, revisiting territory explored during its recent retrograde.
            Relationships, intimacy, trust, and personal values become themes
            for deeper reflection. Around <b>December 4–5</b>,{" "}
            <b>Mars in Virgo squares Uranus in Gemini</b>, reminding us to
            remain adaptable when carefully constructed plans encounter
            unexpected changes.
            <br />
            The week closes with{" "}
            <b>Mercury entering Sagittarius on December 6</b>, shifting the
            symbolic focus from Scorpio&apos;s inward investigation toward
            broader perspectives, learning, meaning, and the possibilities that
            lie beyond our present understanding.
          </p>

          <p>
            Let this week remind you that returning is not the same as going
            backward. You can revisit familiar places, passions, and purposes
            with a wisdom that did not exist the last time you stood there.
          </p>
        </div>
      </motion.div>

      {/* Sections */}
      {[
        {
          title: "🌕 Celestial Flow",
          yin: "Let the wisdom of your experiences reveal what deserves to remain.",
          yang: "Let renewed purpose guide your actions toward a meaningful future.",
          content: (
            <>
              <p className="mt-4">
                <b>Astrological Highlights:</b>
                <br />- <b>All week – Sun in Sagittarius</b>: exploration,
                philosophy, learning, optimism, freedom, broader perspectives,
                and the search for personal meaning.
                <br />- <b>All week – Mars in Virgo</b>: practical action,
                discernment, organization, skill development, service, attention
                to detail, and purposeful refinement.
                <br />- <b>All week – Jupiter in Leo</b>: creative expression,
                generosity, confidence, visibility, leadership, and the courage
                to share personal gifts.
                <br />- <b>Nov 30 – Sun trine Saturn</b>: responsibility,
                patience, constructive discipline, realistic aspirations, and
                giving meaningful ambitions a sustainable foundation.
                <br />- <b>Dec 1 – Last Quarter Moon in Virgo</b>: reflection,
                simplification, practical reassessment, completing unfinished
                tasks, and releasing habits that no longer serve a purpose.
                <br />- <b>Dec 1–2 – Jupiter trine Chiron</b>: personal wisdom,
                self-acceptance, compassionate understanding, creative courage,
                and finding meaning in past experiences.
                <br />- <b>Until Dec 4 – Venus in Libra</b>: reciprocity,
                cooperation, beauty, fairness, diplomacy, and thoughtful
                attention to relationships.
                <br />- <b>Dec 4 – Venus re-enters Scorpio</b>: emotional depth,
                intimacy, trust, vulnerability, authentic connection, shared
                resources, and renewed reflection on personal values.
                <br />- <b>Dec 4–5 – Mars square Uranus</b>: independence,
                experimentation, tension between routine and freedom, unexpected
                adjustments, and the importance of responding thoughtfully
                rather than impulsively.
                <br />- <b>Until Dec 6 – Mercury in Scorpio</b>: investigation,
                introspection, meaningful dialogue, emotional honesty, and
                understanding what lies beneath appearances.
                <br />- <b>Dec 6 – Mercury enters Sagittarius</b>: expansive
                thinking, philosophy, learning, storytelling, honest
                communication, and exploring unfamiliar perspectives.
                <br />- <b>All week – Saturn retrograde in Aries</b>:
                reassessing independence, responsibility, personal boundaries,
                courage, and long-term commitments.
                <br />- <b>All week – Uranus retrograde in Gemini</b>:
                reconsidering assumptions, communication patterns, intellectual
                freedom, adaptability, and familiar ways of understanding the
                world.
                <br />- <b>All week – Neptune retrograde in Aries</b>:
                reflecting on ideals, inspiration, identity, personal vision,
                and the distinction between aspiration and reality.
                <br />- <b>All week – Pluto in Aquarius</b>: collective
                transformation, innovation, community, empowerment, and
                reconsidering established structures.
                <br />- <b>All week – Chiron retrograde in Aries</b>: reflection
                around vulnerability, identity, self-assertion, courage, and
                self-acceptance.
              </p>

              <p className="mt-4">
                <b>Reflections:</b>
                <br />
                - What have my experiences this year taught me about the person
                I am becoming?
                <br />
                - Which familiar pursuit deserves to be revisited with a fresh
                perspective?
                <br />- What can I release before entering the next chapter of
                my life?
              </p>

              <p className="mt-4">
                <b>Rituals:</b>
                <br />- Around the <b>December 1 Last Quarter Moon</b>, write
                down three habits, commitments, or expectations that no longer
                reflect your priorities. Choose one practical way to simplify
                your life.
                <br />- As <b>Venus returns to Scorpio on December 4</b>, spend
                a few quiet moments reflecting on how your understanding of
                love, trust, and self-worth has evolved over the past two
                months.
                <br />- As <b>Mercury enters Sagittarius on December 6</b>,
                write a letter to your future self. Describe not only what you
                wish to accomplish, but also the qualities you wish to embody
                along the way.
              </p>
            </>
          ),
        },

        {
          title: "💗 Wellness & Vital Flow",
          yin: "Let your body guide you toward nourishment, balance, and compassionate awareness.",
          yang: "Let mindful discipline create strength without unnecessary force.",
          content: (
            <>
              <p className="mt-4">
                Mars in Virgo and the Last Quarter Moon offer a symbolic
                invitation to examine the small habits that shape our physical
                well-being. Rather than introducing an entirely new routine,
                consider refining what already supports you. Consistent
                movement, nourishing meals, adequate sleep, hydration, and
                conscious breathing can provide a practical foundation for
                vitality.
              </p>

              <p className="mt-4">
                As Mars squares Uranus later in the week, use adaptability as a
                theme for your physical practice. Allow yourself to adjust the
                intensity of movement according to how your body feels. Through
                yoga, walking, gentle mobility, or comfortable breathing
                practices, cultivate the ability to remain present without
                demanding perfection. Strength is not only the capacity to exert
                effort, but also the wisdom to recognize when to soften.
              </p>
            </>
          ),
        },

        {
          title: "🌿 Rest & Renewal",
          yin: "Let the quiet spaces between experiences become places of integration.",
          yang: "Let intentional boundaries protect the time you need to restore.",
          content: (
            <>
              <p className="mt-4">
                The waning Moon provides a symbolic backdrop for completion and
                release throughout the week. As the year approaches its final
                chapter, you may find value in reviewing what has occupied your
                attention and what deserves less of it. Not every unfinished
                task needs to accompany you into the next lunar cycle.
              </p>

              <p className="mt-4">
                Before sleep, allow a few minutes for quiet breathing, a gentle
                body scan, or simple awareness of the present moment. Ask:
                &quot;What am I ready to release, and what wisdom would I like
                to carry forward from everything I have experienced?&quot;
              </p>
            </>
          ),
        },

        {
          title: "✨ Abundance in Alignment",
          yin: "Receive opportunities that resonate with the person you are becoming.",
          yang: "Let knowledge, discipline, and authentic expression create meaningful growth.",
          content: (
            <>
              <p className="mt-4">
                Sagittarius season invites a broader understanding of abundance.
                Beyond material achievement, abundance can also be found in
                knowledge, experience, meaningful relationships, creative
                freedom, and the ability to share what you have learned. The
                Sun–Saturn trine reminds us that a compelling vision becomes
                more sustainable when supported by practical commitments.
              </p>

              <p className="mt-4">
                As Venus returns to Scorpio, revisit the values underlying your
                financial and professional choices. Jupiter in Leo offers a
                symbolic reminder to recognize your creative gifts, while Mars
                in Virgo emphasizes the importance of developing them through
                practice. Consider how something you have learned, refined, or
                quietly nurtured could now become a meaningful contribution to
                the world around you.
              </p>
            </>
          ),
        },

        {
          title: "🧘 Stillness & Power",
          yin: "Let silence reveal the wisdom that experience has planted within you.",
          yang: "Let awareness become the foundation of purposeful action.",
          content: (
            <>
              <p className="mt-4">
                Sit comfortably and allow your breath to settle into its natural
                rhythm. Imagine yourself standing at the meeting point of two
                paths. Behind you lies everything you have experienced, learned,
                released, and overcome. Before you lies a landscape that has not
                yet taken its final shape. You do not need to abandon the past
                to move forward. Allow its wisdom to become the ground beneath
                your feet. With each gentle exhalation, release the need to know
                exactly how the journey will unfold.
              </p>

              <p className="mt-4">
                <b>Affirm:</b> I carry the wisdom of my experiences and remain
                open to the possibilities of becoming.
                <br />
                <b>Prompt:</b> What would I begin again today if I trusted the
                knowledge and strength I have already cultivated?
              </p>
            </>
          ),
        },

        {
          title: "🌟 Sacred Affirmation",
          yin: "Let acceptance honor every season of your becoming.",
          yang: "Let renewed courage carry your wisdom into the world.",
          content: (
            <>
              <p className="mt-4 italic">
                &quot;I honor the wisdom of my journey, release what no longer
                serves me, and return to my purpose with renewed clarity,
                courage, and grace.&quot;
              </p>

              <p className="mt-4">
                Repeat this affirmation whenever you feel the need to measure
                your progress against the passage of time. Remember that periods
                of learning, reflection, and quiet preparation can be just as
                meaningful as periods of visible achievement. Every season
                contributes something to the person you are becoming.
              </p>
            </>
          ),
        },

        {
          title: "🔮 A Final Whisper",
          yin: "Let every ending make space for a more conscious beginning.",
          yang: "Let the wisdom you have gathered become the courage with which you return.",
          content: (
            <>
              <p className="mt-4 italic">
                &quot;This week, I return not as the person I once was, but as
                the person my journey has helped me become. I welcome the
                familiar with new eyes and the unknown with an open heart.&quot;
              </p>

              <p className="mt-4">
                Sagittarius reminds you that life is an ongoing journey of
                discovery. Virgo teaches you to distinguish what is essential
                from what merely occupies your attention. Scorpio invites you to
                meet your deeper truth, while Leo reminds you that your gifts
                deserve expression. As the Moon continues to wane, allow the
                unnecessary to fall away. You do not need to carry every version
                of yourself into the future. Sometimes the most meaningful
                beginning is simply a conscious return to what has always
                mattered.
              </p>
            </>
          ),
        },
      ].map((section, idx) =>
        isPrinting ? (
          <section
            key={idx}
            className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-md p-6 space-y-3 border border-[#e6c79244] text-center font-serif text-gray-700 tracking-wider leading-loose"
          >
            <h2 className="text-2xl font-semibold text-center">
              {section.title}
            </h2>

            <p>
              <b>Yin (Sacred Feminine):</b> {section.yin}
            </p>

            <p>
              <b>Yang (Sacred Masculine):</b> {section.yang}
            </p>

            {section.content}
          </section>
        ) : (
          <motion.section
            key={idx}
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-md p-6 space-y-3 border border-[#e6c79244] text-center font-serif text-gray-700 tracking-wider leading-loose"
          >
            <h2 className="text-2xl font-semibold text-center">
              {section.title}
            </h2>

            <p>
              <b>Yin (Sacred Feminine):</b> {section.yin}
            </p>

            <p>
              <b>Yang (Sacred Masculine):</b> {section.yang}
            </p>

            {section.content}
          </motion.section>
        ),
      )}

      {/* Floating Yin–Yang Symbol */}
      <motion.div
        className="no-print fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-tr from-[#f9f5e6] to-[#1c1b2b] shadow-lg flex items-center justify-center border border-[#e6c792]/70"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-10 h-10 pointer-events-none">
          <circle cx="50" cy="50" r="50" fill="#000" />

          <path
            d="M50 0 A50 50 0 0 1 50 100 A25 25 0 0 0 50 50 A25 25 0 0 1 50 0 Z"
            fill="#fff"
          />

          <circle cx="50" cy="25" r="7" fill="#000" />
          <circle cx="50" cy="75" r="7" fill="#fff" />
        </svg>
      </motion.div>

      {/* Footer + Print and Subscribe Actions */}
      <footer className="print-only">
        Visit us at{" "}
        <a
          href="https://360harmonyhub.netlify.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          360harmonyhub.netlify.app
        </a>
      </footer>

      <div className="my-8 no-print space-y-6">
        <div className="text-center">
          <button
            onClick={() => window.print()}
            className="px-5 py-2 bg-[#1c1b2b] text-[#f9f5e6] rounded-lg shadow-md hover:bg-[#cbb89d] hover:text-[#1c1b2b] transition-all duration-300"
          >
            📄 Download as PDF
          </button>
        </div>

        <form
          name="harmony-newsletter-subscribe"
          method="POST"
          action="/forms.html"
          onSubmit={handleSubscribe}
          className="max-w-xl mx-auto bg-white/65 backdrop-blur-sm border border-[#e6c79266] rounded-2xl shadow-md p-5 text-center font-serif text-[#1c1b2b]"
        >
          <input
            type="hidden"
            name="form-name"
            value="harmony-newsletter-subscribe"
          />

          <p className="hidden">
            <label>
              Do not fill this out if you are human:{" "}
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <p className="text-sm italic text-gray-600 mb-4">
            Receive the weekly Yin Yang Newsletter gently in your inbox.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <label className="sr-only" htmlFor="subscriber-name">
              Name
            </label>
            <input
              id="subscriber-name"
              name="name"
              type="text"
              value={subscriberName}
              onChange={(event) => setSubscriberName(event.target.value)}
              placeholder="Name"
              className="w-full rounded-lg border border-[#d6be96] bg-[#fffaf3] px-4 py-2 text-sm text-[#1c1b2b] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#cbb89d]"
            />

            <label className="sr-only" htmlFor="subscriber-email">
              Email
            </label>
            <input
              id="subscriber-email"
              name="email"
              type="email"
              value={subscriberEmail}
              onChange={(event) => setSubscriberEmail(event.target.value)}
              placeholder="Email address"
              required
              className="w-full rounded-lg border border-[#d6be96] bg-[#fffaf3] px-4 py-2 text-sm text-[#1c1b2b] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#cbb89d]"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 bg-[#1c1b2b] text-[#f9f5e6] rounded-lg shadow-md hover:bg-[#cbb89d] hover:text-[#1c1b2b] transition-all duration-300"
          >
            Receive Weekly Newsletter
          </button>

          {isSubscribed && (
            <p className="mt-4 text-sm italic text-[#5c5244]">
              You are on the list. Thank you for joining this weekly rhythm.
            </p>
          )}

          {subscribeError && (
            <p className="mt-4 text-sm italic text-red-700">{subscribeError}</p>
          )}
        </form>
      </div>
    </div>
  );
}
