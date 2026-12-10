import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";

export default function About() {
  return (
    <>
      <PageMeta {...pageMeta.about} />
    </>
  );
}
