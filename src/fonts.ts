import { continueRender, delayRender, staticFile } from "remotion";

let started = false;

/** Anton is loaded before the first frame renders, so type never pops in. */
export const loadFonts = () => {
  if (started) {
    return;
  }
  started = true;
  const handle = delayRender("Loading Anton");
  const face = new FontFace(
    "Anton",
    `url(${staticFile("fonts/Anton-Regular.ttf")}) format("truetype")`,
    { weight: "400", style: "normal" },
  );
  face
    .load()
    .then((loaded) => {
      document.fonts.add(loaded);
      continueRender(handle);
    })
    .catch((error) => {
      console.error("Anton failed to load", error);
      continueRender(handle);
    });
};
