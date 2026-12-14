import { aboutContent } from "./api/data";

export function AboutSection() {
  const content = aboutContent.find((item) => item.id === "about");

  if (!content) return null;

  return (
    <section>
      <h2>{content.title[0]}</h2>
      <h3>{content.title[1]}</h3>

      {content.text.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}

export function HistorySection() {
  const content = aboutContent.find((item) => item.id === "history");

  if (!content) return null;

  return (
    <section>
      <h2>{content.title[0]}</h2>
      <h3>{content.title[1]}</h3>

      {content.text.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}

export function CoordinationSection() {
  const content = aboutContent.find((item) => item.id === "coordination");

  if (!content) return null;

  return (
    <section>
      <h2>{content.title[0]}</h2>

      {content.text.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}
