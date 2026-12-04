/**
 * SVG filters shared by the whole page, defined once (ids must be unique in the document).
 * `washi-deckle` roughens the edge of a `.washi-sheet` into the torn edge of handmade paper.
 */
export function PaperFilters() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <filter id="washi-deckle" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="5" />
        <feDisplacementMap
          in="SourceGraphic"
          scale="10"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
