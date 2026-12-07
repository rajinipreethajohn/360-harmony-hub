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
          December 07 – December 13, 2026
        </h2>

        <p className="italic text-sm text-gray-600 tracking-wide my-6">
          Weekly newsletter for the spiritually awakened modern-day men and
          women
        </p>

        <p className="italic text-lg text-gray-700">
          Theme:{" "}
          <b>
            The Sacred Art of Beginning Again — Sagittarius Vision, Aries
            Awakening, and the Wisdom of Inner Expansion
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
            This week unfolds beneath the expansive symbolism of{" "}
            <b>Sagittarius season</b>, inviting us to reconsider not only where
            we are going, but why we have chosen that direction. As the year
            approaches its final weeks, the celestial landscape offers a
            meaningful interplay between fresh beginnings, renewed commitment,
            imagination, and inward exploration.
            <br />
            On <b>December 7</b>,{" "}
            <b>Mercury in Sagittarius trines Neptune in Aries</b>, offering a
            symbolic meeting of imagination and understanding. Around{" "}
            <b>December 8–9</b>, Mercury opposes Uranus in Gemini, sextiles
            Pluto in Aquarius, and squares Mars in Virgo, inviting us to
            question familiar assumptions, explore deeper perspectives, and
            communicate with greater awareness rather than reacting impulsively.
            <br />
            At the heart of the week lies the{" "}
            <b>December 8–9 New Moon in Sagittarius</b>, occurring at
            approximately 17 degrees of the sign. This new lunar cycle invites
            reflection on freedom, learning, purpose, philosophy, and the
            courage to explore possibilities beyond the boundaries of our
            familiar world.
            <br />
            Around <b>December 10–11</b>, <b>Saturn stations direct in Aries</b>
            , bringing the themes of responsibility, independence, and
            commitment into focus. Mercury subsequently forms a trine with
            Saturn, symbolically connecting expansive thinking with practical
            understanding.
            <br />
            Around <b>December 12–13</b>, two contrasting planetary transitions
            unfold: <b>Neptune stations direct in Aries</b>, while{" "}
            <b>Jupiter stations retrograde in Leo</b>. Together, they offer an
            invitation to explore the relationship between inspiration and
            action, outward achievement and inward fulfillment, and the
            difference between pursuing a dream and understanding why it
            matters.
          </p>

          <p>
            Let this week remind you that a new beginning does not always
            require a new destination. Sometimes it requires a deeper
            understanding of your purpose, the courage to question your
            direction, and the willingness to begin again with greater
            awareness.
          </p>
        </div>
      </motion.div>

      {/* Sections */}
      {[
        {
          title: "🌕 Celestial Flow",
          yin: "Let inner exploration reveal the deeper meaning behind your aspirations.",
          yang: "Let conscious intention transform inspiration into purposeful action.",
          content: (
            <>
              <p className="mt-4">
                <b>Astrological Highlights:</b>
                <br />- <b>All week – Sun in Sagittarius</b>: exploration,
                philosophy, freedom, optimism, learning, personal meaning, and
                the willingness to look beyond familiar perspectives.
                <br />- <b>All week – Mercury in Sagittarius</b>: expansive
                thinking, storytelling, intellectual curiosity, honest
                communication, and exploring the larger meaning behind everyday
                experiences.
                <br />- <b>All week – Venus in Scorpio</b>: emotional depth,
                intimacy, vulnerability, trust, authentic relationships, and
                awareness of the values underlying personal choices.
                <br />- <b>All week – Mars in Virgo</b>: practical action,
                discernment, skill development, service, organization,
                refinement, and attention to meaningful details.
                <br />- <b>Dec 7 – Mercury trine Neptune</b>: imagination,
                creative contemplation, intuitive exploration, compassion,
                inspiration, and openness to symbolic understanding.
                <br />- <b>Dec 8 – Mercury opposite Uranus</b>: intellectual
                independence, unexpected perspectives, questioning assumptions,
                adaptability, and the importance of remaining receptive to
                unfamiliar ideas.
                <br />- <b>Dec 8–9 – Mercury sextile Pluto</b>: deeper inquiry,
                meaningful conversations, psychological insight, thoughtful
                investigation, and looking beyond superficial explanations.
                <br />- <b>Dec 8–9 – New Moon in Sagittarius</b>: renewal,
                exploration, learning, personal philosophy, freedom, purposeful
                intentions, and expanding the horizons of awareness.
                <br />- <b>Dec 9 – Mercury square Mars</b>: mental restlessness,
                assertive communication, differing perspectives, and the need to
                balance directness with patience and consideration.
                <br />- <b>Dec 10–11 – Saturn stations direct in Aries</b>:
                renewed attention to responsibility, independence, personal
                boundaries, disciplined action, and sustainable commitments.
                <br />- <b>Dec 11 – Mercury trine Saturn</b>: structured
                thinking, thoughtful planning, concentration, practical
                communication, and translating ideas into achievable steps.
                <br />- <b>Dec 12–13 – Neptune stations direct in Aries</b>:
                renewed exploration of inspiration, imagination, personal
                ideals, spiritual awareness, and the relationship between vision
                and lived experience.
                <br />- <b>Dec 12–13 – Jupiter stations retrograde in Leo</b>:
                inward reflection on confidence, creativity, recognition,
                generosity, personal growth, and the deeper meaning of
                self-expression.
                <br />- <b>All week – Uranus retrograde in Gemini</b>:
                reconsidering communication patterns, intellectual freedom,
                assumptions, adaptability, and familiar ways of interpreting the
                world.
                <br />- <b>All week – Pluto in Aquarius</b>: collective
                transformation, innovation, community, empowerment, and
                reconsidering established systems and structures.
                <br />- <b>All week – Chiron retrograde in Aries</b>: inward
                reflection around identity, vulnerability, courage,
                self-acceptance, and the freedom to express oneself
                authentically.
              </p>

              <p className="mt-4">
                <b>Reflections:</b>
                <br />
                - What would I pursue if my choices were guided by meaning
                rather than recognition?
                <br />
                - Which beliefs have helped me grow, and which have quietly
                become limitations?
                <br />- Where in my life am I being invited to exchange outward
                expansion for deeper inner understanding?
              </p>

              <p className="mt-4">
                <b>Rituals:</b>
                <br />- Around the <b>December 8–9 New Moon in Sagittarius</b>,
                write three intentions: something you wish to learn, something
                you wish to experience, and a quality you wish to cultivate
                within yourself.
                <br />- As <b>Saturn turns direct around December 10–11</b>,
                choose one meaningful intention and give it a practical
                foundation. Identify a small, consistent action that can support
                it beyond the initial excitement.
                <br />- Around <b>December 12–13</b>, as Neptune turns direct
                and Jupiter begins its retrograde, spend a few moments in silent
                contemplation. Reflect on the difference between the life you
                wish others to see and the life you genuinely wish to
                experience.
              </p>
            </>
          ),
        },

        {
          title: "💗 Wellness & Vital Flow",
          yin: "Let the wisdom of your body guide you toward balance and conscious awareness.",
          yang: "Let consistent practice cultivate strength, stability, and freedom.",
          content: (
            <>
              <p className="mt-4">
                With Mars in Virgo and Saturn preparing to turn direct in Aries,
                this week offers a symbolic invitation to bring greater
                intention to the habits that support physical well-being. Rather
                than pursuing intensity for its own sake, consider the value of
                consistency, mindful movement, nourishing food, adequate
                recovery, and attention to the quality of your daily routines.
              </p>

              <p className="mt-4">
                Explore the balance between effort and ease through your
                physical practice. In yoga philosophy, the principle of Sthira
                Sukham Asanam reminds us that a posture embodies both steadiness
                and comfort. Whether practicing yoga, walking, swimming, or
                strength training, allow this principle to guide your
                relationship with movement. Let your natural breath remain a
                companion to your practice, and remember that discipline need
                not come at the expense of gentleness.
              </p>
            </>
          ),
        },

        {
          title: "🌿 Rest & Renewal",
          yin: "Let silence create space for new understanding to emerge.",
          yang: "Let intentional rest become a foundation for sustainable growth.",
          content: (
            <>
              <p className="mt-4">
                The transition from the waning Moon into the Sagittarius New
                Moon offers a symbolic passage between completion and renewal.
                In the early part of the week, allow yourself to release
                unnecessary mental and emotional commitments. After the New
                Moon, welcome new intentions without feeling compelled to act
                upon every possibility immediately. As Jupiter prepares to turn
                retrograde, remember that growth can also take place through
                reflection, integration, and quiet observation.
              </p>

              <p className="mt-4">
                Before sleep, practice a gentle body scan or spend a few minutes
                observing your natural breath without trying to change it. Ask:
                &quot;What might become clearer if I gave myself permission to
                rest without needing to accomplish anything more today?&quot;
              </p>
            </>
          ),
        },

        {
          title: "✨ Abundance in Alignment",
          yin: "Receive the richness of knowledge, experience, and authentic self-expression.",
          yang: "Let thoughtful commitments give your aspirations a sustainable foundation.",
          content: (
            <>
              <p className="mt-4">
                The Sagittarius New Moon invites a broader understanding of
                possibility, while Saturn turning direct emphasizes the
                importance of giving our aspirations a practical foundation.
                Consider which professional, creative, educational, or personal
                pursuits deserve your sustained attention. A meaningful
                opportunity is not necessarily the largest or most visible one.
                It may be the one that allows your knowledge, values, and
                abilities to come together with greater purpose.
              </p>

              <p className="mt-4">
                As Jupiter begins its retrograde in Leo, reflect on your
                relationship with achievement, recognition, creativity, and
                confidence. What would abundance mean if it were measured not
                only by what you acquire, but also by what you understand,
                create, experience, and contribute? Venus in Scorpio encourages
                a deeper examination of value, while Mercury trine Saturn offers
                a symbolic reminder to support meaningful ambitions with
                thoughtful planning and realistic commitments.
              </p>
            </>
          ),
        },

        {
          title: "🧘 Stillness & Power",
          yin: "Let inner silence reveal the difference between desire and deeper purpose.",
          yang: "Let awareness guide your energy toward what genuinely matters.",
          content: (
            <>
              <p className="mt-4">
                Sit comfortably, soften your shoulders, and allow your breath to
                settle into its natural rhythm. Imagine an arrow resting gently
                against the string of a bow, a symbol associated with
                Sagittarius. Before the arrow is released, there is a moment of
                stillness in which direction, intention, and awareness come
                together. Remain with that moment. You do not need to release
                the arrow simply because you possess the strength to do so.
                First, recognize where you wish it to travel and why that
                direction matters to you. Let stillness become the source of
                conscious action.
              </p>

              <p className="mt-4">
                <b>Affirm:</b> My stillness gives clarity to my intentions, and
                my awareness gives purpose to my actions.
                <br />
                <b>Prompt:</b> If I no longer needed to prove my growth to
                anyone, what direction would I consciously choose?
              </p>
            </>
          ),
        },

        {
          title: "🌟 Sacred Affirmation",
          yin: "Let inner wisdom illuminate the possibilities that resonate with your authentic self.",
          yang: "Let courage and conscious commitment carry your intentions into the world.",
          content: (
            <>
              <p className="mt-4 italic">
                &quot;I welcome new beginnings with an open heart, honor the
                wisdom of inward reflection, and move toward my purpose with
                clarity, courage, and conscious intention.&quot;
              </p>

              <p className="mt-4">
                Repeat this affirmation during the New Moon or whenever you find
                yourself uncertain about the direction of your growth. Remember
                that expansion does not always mean reaching farther. Sometimes
                it means understanding more deeply, living more consciously, and
                recognizing the richness of what already exists within you.
              </p>
            </>
          ),
        },

        {
          title: "🔮 A Final Whisper",
          yin: "Let the quiet wisdom within you become a compass for your unfolding journey.",
          yang: "Let purposeful action honor the truth you discover in stillness.",
          content: (
            <>
              <p className="mt-4 italic">
                &quot;This week, I plant intentions not from the need to become
                more, but from the desire to live more consciously. I trust that
                every inward journey can reveal a more meaningful direction for
                my outward life.&quot;
              </p>

              <p className="mt-4">
                Sagittarius reminds you that there is always more to discover.
                Aries teaches you the courage to begin, while Virgo reminds you
                that meaningful change is often nurtured through small,
                deliberate actions. Scorpio invites you to remain honest about
                what truly matters, and Jupiter&apos;s retrograde in Leo offers
                a moment to reconsider the meaning of your own light. As Saturn
                and Neptune resume direct motion, allow responsibility and
                inspiration to coexist. You do not need to choose between being
                grounded and being a dreamer. The sacred balance lies in
                allowing your inner vision to inform the way you live, one
                conscious choice at a time.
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
