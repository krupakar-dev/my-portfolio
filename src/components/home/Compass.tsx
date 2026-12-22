import bodyImage from "../../assets/images/compass-body.svg";
import glassImage from "../../assets/images/compass-glass.svg";
import needleImage from "../../assets/images/compass-needle.svg";
import pivotImage from "../../assets/images/compass-pivot.svg";

const layers = [
  { src: bodyImage, className: "" },
  { src: needleImage, className: "compass-needle" },
  { src: pivotImage, className: "" },
  { src: glassImage, className: "" },
];

export default function Compass() {
  return (
    <figure
      role="img"
      aria-label="Antique bronze octagonal compass with a gently moving north and south needle"
      className="pointer-events-none relative mx-auto -mt-4 mb-5 aspect-[14/15.5] w-[min(84vw,410px)] lg:absolute lg:right-[3%] lg:top-1/2 lg:mb-0 lg:mt-0 lg:w-[min(43vw,500px)] lg:-translate-y-1/2"
    >
      {layers.map(({ src, className }, index) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full ${className} ${index === 0 ? "" : "object-contain"}`}
        />
      ))}
    </figure>
  );
}
