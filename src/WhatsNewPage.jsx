import "./App.css";
import { Clip, Showcase, Wordmark } from "./site";
import { useReveal } from "./hooks/use-reveal";
import {
  ABN,
  COMPANY,
  PHONE_LABEL,
  PHONE_LINK,
  WHATSAPP_LINK,
} from "./company";

// The holiday update for every Heya salon (owner, 21 Dec 2026): what shipped
// in the past 30 days, each with a short clip from the demo salon and the
// steps to try it. Clips live in public/clips/whats-new/. Card payments are
// white-labelled: never name the payment provider here.

const MAIN = [
  {
    id: "messages",
    eyebrow: "Messages",
    title: "Customers can reply to your texts",
    text: "Replies come into Messages, so you can answer straight away. Text credits now cost as little as 3c each.",
    clip: "messages",
    label: "A salon opens Messages and replies to a customer.",
    steps: [
      "Open Messages in the menu.",
      "Tap a customer to see their texts.",
      "Type your reply and tap Send.",
    ],
    extra: {
      clip: "text-credits",
      label: "Buying text credits in the pop-up.",
      title: "Buy text credits",
      steps: [
        "Tap Buy credits.",
        "Pick a pack. Bigger packs cost less per text.",
      ],
    },
  },
  {
    id: "products",
    eyebrow: "Retail products",
    title: "Sell products in a few taps",
    text: "Keep a list of your products and prices. Pick them at checkout and see what sold in Reports.",
    clip: "products",
    label: "Adding a product, then picking it at checkout.",
    steps: [
      "Add your products and prices once.",
      "At checkout, tap Add product and pick it from the list.",
      "Take payment as usual.",
    ],
  },
  {
    id: "calendar",
    eyebrow: "Calendar",
    title: "Move a booking to any day",
    text: "Right-click a booking for quick actions. No more dragging across weeks.",
    clip: "calendar",
    label: "Moving a booking to another day from its right-click menu.",
    steps: [
      "Right-click the booking.",
      "Choose Move.",
      "Go to the new day and tap the new time.",
    ],
  },
  {
    id: "promotions",
    eyebrow: "Promotions",
    title: "Run a deal on chosen days and times",
    text: "For example, 15% off on Tuesday mornings. It comes off the bill by itself.",
    clip: "promotions",
    label: "Creating a Tuesday happy hour promotion.",
    steps: [
      "Open Promotions and add a promotion.",
      "Choose the discount and the services.",
      "Pick the days and times, then save.",
    ],
  },
  {
    id: "staff-levels",
    eyebrow: "Staff levels",
    title: "Different prices for junior and senior staff",
    text: "Give each staff member a level. Each service can have its own price for each level.",
    clip: "staff-levels",
    label: "Setting a staff level and its service prices.",
    steps: [
      "Set up your levels, for example Junior and Senior.",
      "Choose each staff member's level.",
      "Set the price of each service for each level.",
    ],
  },
];

const MORE = [
  {
    id: "share-service",
    eyebrow: "Shared services",
    title: "Share one service between two staff",
    text: "Two staff can share the money for one service, half each or any split.",
    clip: "share-service",
    label: "Sharing a service between two staff on a booking.",
    steps: [
      "Open the booking.",
      "Tap + Share on the service.",
      "Pick the second staff member and save.",
    ],
  },
  {
    id: "credit-packs",
    eyebrow: "Credit packs",
    title: "Sell prepaid credit with a bonus",
    text: "For example, the customer pays $100 and gets $120 to spend. It stays on their profile.",
    clip: "credit-packs",
    label: "Selling a credit pack to a customer.",
    steps: [
      "Set up a pack, for example pay $100, get $120.",
      "At checkout, sell the pack to the customer.",
      "Next visit, use their credit in one tap.",
    ],
  },
  {
    id: "loyalty",
    eyebrow: "Loyalty",
    title: "More ways to reward regulars",
    text: "Give % off after a set spend, or a punch card that starts again. You can also limit rewards to one a day.",
    clip: "loyalty",
    label: "Setting up a loyalty reward on the Loyalty page.",
    steps: [
      "Open Loyalty.",
      "Choose the reward you want.",
      "Save. Customers see their progress when they check in.",
    ],
  },
  {
    id: "deposits",
    eyebrow: "Deposits",
    title: "See every deposit in one place",
    text: "Who paid, for which booking, and when the money reaches your bank.",
    clip: "deposits",
    label: "The Deposits tab on the Sales page.",
    steps: ["Open Sales.", "Tap the Deposits tab."],
  },
];

function Steps({ steps }) {
  return (
    <ol className="whats-new-steps">
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

function Feature({ feature, flip }) {
  const clipPath = (name) => `whats-new/${name}`;
  return (
    <Showcase
      id={feature.id}
      eyebrow={feature.eyebrow}
      title={feature.title}
      text={feature.text}
      flip={flip}
      clip={{
        name: clipPath(feature.clip),
        label: feature.label,
        caption: feature.label,
      }}
    >
      <Steps steps={feature.steps} />
      {feature.extra ? (
        <div className="whats-new-extra">
          <h3>{feature.extra.title}</h3>
          <div className="device is-compact">
            <Clip
              name={clipPath(feature.extra.clip)}
              label={feature.extra.label}
            />
          </div>
          <Steps steps={feature.extra.steps} />
        </div>
      ) : null}
    </Showcase>
  );
}

function WhatsNew() {
  useReveal();
  return (
    <>
      <header className="site-header wrap">
        <a href="/" className="brand-link" aria-label="Heya home">
          <Wordmark />
        </a>
        <a className="text-link legal-back" href="/">
          Back to heyapos.com
        </a>
      </header>

      <main>
        <section className="whats-new-hero">
          <div className="wrap">
            <p className="eyebrow">Happy holidays from Heya</p>
            <h1>Thank you for a great year</h1>
            <p className="intro-copy">
              Thank you for choosing Heya for your salon. Here is what is new
              this month. Each one takes a minute to try.
            </p>
            <nav className="whats-new-jump" aria-label="New features">
              {[...MAIN, ...MORE].map((f) => (
                <a key={f.id} href={`#${f.id}`}>
                  {f.eyebrow}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="features-section wrap">
          {MAIN.map((f, i) => (
            <Feature key={f.id} feature={f} flip={i % 2 === 1} />
          ))}
        </section>

        <section className="features-section wrap">
          <h2 className="section-heading whats-new-more">Also new</h2>
          {MORE.map((f, i) => (
            <Feature key={f.id} feature={f} flip={i % 2 === 1} />
          ))}
        </section>

        <section className="whats-new-help wrap" data-reveal>
          <h2 className="section-heading">Need a hand?</h2>
          <p className="section-copy">
            Message us and we will show you. We speak English and Vietnamese.
          </p>
          <div className="whats-new-help-actions">
            <a className="button" href={WHATSAPP_LINK}>
              Message us on WhatsApp
            </a>
            <a className="button secondary" href={PHONE_LINK}>
              Call {PHONE_LABEL}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <a href="/" aria-label="Heya home">
          <Wordmark />
        </a>
        <div className="footer-links">
          <span>
            © {new Date().getFullYear()} {COMPANY}, trading as Heya POS. ABN{" "}
            {ABN}. Proudly Australian-owned and operated.
          </span>
          <a href="/">Home</a>
          <a href="/privacy">Privacy</a>
          <a href={PHONE_LINK}>Call {PHONE_LABEL}</a>
        </div>
      </footer>
    </>
  );
}

export default WhatsNew;
