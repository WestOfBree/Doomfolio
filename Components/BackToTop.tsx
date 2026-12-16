import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const BackToTop = () => (
  <a
    href="#top"
    className="fixed bottom-4 right-4 z-20 inline-flex min-h-11 cursor-pointer items-center gap-2 border border-stone-600 bg-[#151314] px-4 py-2 text-sm font-semibold text-stone-100 shadow-lg transition-colors hover:border-purple-400 hover:text-purple-300 active:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
  >
    <FontAwesomeIcon icon={faArrowUp} aria-hidden="true" className="size-3" />
    Back to top
  </a>
);

export default BackToTop;
