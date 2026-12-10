import { projectsData, PLAY_DATA_CHECKED } from "@/data/projectsData";
import { bracketToNumber } from "@/data/downloads";

export { bracketToNumber };


const live = projectsData.filter((p) => p.status === "live");
const onPlay = live.filter((p) => p.storeLinks?.playStore);
const rawTotal = onPlay.reduce((sum, p) => sum + bracketToNumber(p.downloads ?? "0"), 0);

/** Rounded *down*, so the figure is always a true lower bound. */
const step = rawTotal >= 1000 ? 500 : 50;
const roundedTotal = Math.floor(rawTotal / step) * step;

export const studioStats = {
  live,
  onPlay,
  inProgress: projectsData.filter((p) => p.status !== "live"),
  totalDownloads: roundedTotal,
  totalDownloadsLabel: `${roundedTotal.toLocaleString("en-US")}+`,
  mostDownloaded: [...onPlay].sort((a, b) => bracketToNumber(b.downloads ?? "0") - bracketToNumber(a.downloads ?? "0"))[0],
  checked: PLAY_DATA_CHECKED,
};
