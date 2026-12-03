
import "./InteriorHero.css";

export default function InteriorHero({
  eyebrow,
  title,
  description,
  image,
}) {
  return (
    <section className="interior-hero">
      <div className="interior-hero__content">

        <span className="interior-hero__eyebrow">
          {eyebrow}
        </span>

        <h1>{title}</h1>

        <p>{description}</p>

      </div>

      <div
        className="interior-hero__media"
        aria-hidden="true"
      >
        <img src={image} alt="" />
      </div>
    </section>
  );
}
