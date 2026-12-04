import { Reveal } from "./motion";
const ROWS = [
  ["Draft a 1,000-word article", "A chat assistant, then fixing the formatting", "Write article"],
  ["Name the post", "A separate title generator", "Blog titles"],
  ["Make a cover image", "An image tool with its own account and credits", "Generate image"],
  ["Cut out a product photo", "A background remover, then a photo editor", "Remove background or object"],
  ["Check a resume before applying", "A resume checker, or a friend with time", "Review resume"],
];

const Problem = () => (
  <section aria-labelledby="problem-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-32 sm:mt-44">
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Reveal as="h2" from="left" id="problem-title" className="font-display text-4xl sm:text-5xl font-semibold text-fg tracking-[-0.035em] leading-[1.02]">
          One workspace instead of five tabs
        </Reveal>
        <p className="mt-6 text-fg-2 leading-relaxed max-w-[40ch]">
          A single blog post can mean a writing tool, a title generator, an
          image generator and a photo editor, each with its own login and
          limits. Nexora keeps them behind one sign-in and saves every result
          in the same place.
        </p>
      </div>

      {/* Phones: one block per task instead of a cramped three-column table. */}
      <ul className="sm:hidden">
        {ROWS.map(([task, usual, tool]) => (
          <li key={task} className="py-4 border-t border-hair">
            <p className="font-medium text-fg">{task}</p>
            <p className="mt-1 text-[15px] text-fg-3 line-through decoration-fg-3/40">{usual}</p>
            <p className="mt-1 text-[15px] text-brand-light font-medium">{tool}</p>
          </li>
        ))}
      </ul>

      <Reveal as="div" from="right" delay={0.1} className="hidden sm:block lg:col-span-8 lp-raised rounded-2xl p-2">
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">Common tasks, the usual way and the Nexora tool for each</caption>
          <thead>
            <tr className="text-[13px] text-fg-3">
              <th scope="col" className="font-normal px-5 pt-4 pb-3">Task</th>
              <th scope="col" className="font-normal px-5 pt-4 pb-3">Usually</th>
              <th scope="col" className="font-normal px-5 pt-4 pb-3">In Nexora</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([task, usual, tool]) => (
              <tr key={task} className="border-t border-hair align-top">
                <th scope="row" className="px-5 py-4 font-medium text-fg">{task}</th>
                <td className="px-5 py-4 text-fg-3">{usual}</td>
                <td className="px-5 py-4 text-brand-light font-medium whitespace-nowrap">{tool}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </div>
  </section>
);

export default Problem;
