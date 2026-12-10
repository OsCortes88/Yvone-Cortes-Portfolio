import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";

export default function Filmography() {
  return (
    <>
      <PageMeta {...pageMeta.filmography} />
    </>
  );
}
