# I build web platforms and tools that make complex systems easier to understand

Software engineer in Dresden with about five years in React and TypeScript, now also working full-stack in Python and FastAPI. I spent nearly three years at Divar, a classifieds platform with millions of daily visits, as sole owner of its Chat system and owner of its design system. I'm currently working on network simulation at TU Dresden alongside my MSc in Computational Modeling and Simulation.

**[Try the simulator](https://afshin-zanganeh.github.io/Afshin-Zanganeh/)** · [LinkedIn](https://www.linkedin.com/in/afshin-zanganeh) · [Publication](https://ceur-ws.org/Vol-4230/dl-paper21.pdf)

## Keeping a network stream alive when a path fails

<a href="https://afshin-zanganeh.github.io/Afshin-Zanganeh/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/recovery-dark.svg">
    <img src="assets/recovery-light.svg" alt="Animation: frames travel over two paths. Path A is cut and loses frames 4 to 11, path B keeps delivering them, and the receiver gets all 14 frames exactly once." width="100%">
  </picture>
</a>

IEEE 802.1CB sends every frame over two paths so that one failure doesn't interrupt the stream. I implemented its vector recovery algorithm, which passes on the first copy of each frame and drops the rest, in the open-source [INET](https://github.com/inet-framework/inet) network simulator. It was merged in [pull request 1426](https://github.com/inet-framework/inet/pull/1426) and released in [INET 4.8.0](https://github.com/inet-framework/inet/releases/tag/v4.8.0).

**[Cut the paths yourself in the interactive simulator →](https://afshin-zanganeh.github.io/Afshin-Zanganeh/)**

<details>
<summary>When does this algorithm fail?</summary>
<br>

The merge point only remembers a limited number of recent frames. If one path is slower than the other by more than that history, frames from a recovered path can look invalid and get rejected. If the second path then fails too, nothing arrives until a reset timer clears the history, even though the first path works.

The simulator's "History too short" scenario shows this happening. Its recovery logic is a [JavaScript port](simulator/recovery.js) of the C++ code I contributed.

</details>

## Asking a rule engine "why?"

<a href="https://github.com/imldresden/nev"><img src="assets/nev.gif" alt="Recording: Nemo derives that London is reachable from Dresden. The visualizer opens the derivation as a tree, jumps to its deepest leaf and back, then highlights every direct train found by a search." width="100%"></a>

[Nemo Explain Visualizer](https://github.com/imldresden/nev) shows how a logic program reached a result. Here it explains why you can get from Dresden to London by train. As part of the Interactive Media Lab Dresden team, I built the search, the root and leaf navigation, breadcrumbs, the minimap, tree export and execution times per node.

<details>
<summary>Try this example yourself</summary>
<br>

1. Open [Nemo](https://tools.iccl.inf.tu-dresden.de/nemo/next/) and paste this program:

   ```prolog
   train(dresden, leipzig). train(leipzig, frankfurt).
   train(frankfurt, paris). train(paris, london).

   reach(?x, ?y) :- train(?x, ?y).
   reach(?x, ?z) :- reach(?x, ?y), train(?y, ?z).
   @output reach.
   ```

2. Run it, then choose "Explain this inference" next to `dresden, london`.

</details>

## More work

| Project | What it does | Built with |
|:--|:--|:--|
| [PMC-VIS](https://github.com/imldresden/pmc-vis) | Explores large decision graphs from model checking. I added a BioFabric layout to the overview. | JavaScript |
| [Downstream Studio](https://github.com/Afshin-Zanganeh/downstream-studio) | Tests which protein-interface properties learned embeddings encode. A collaborative project. | PyTorch, React |
| [SceneSage](https://github.com/Afshin-Zanganeh/SceneSage) | Turns film subtitles into structured scene notes with an LLM. | Python, Streamlit |
| [Sorting visualizer](https://github.com/Afshin-Zanganeh/d3-sort-visualizer) | Runs three sorting algorithms side by side. [Live demo](https://afshin-zanganeh.github.io/d3-sort-visualizer/) | D3.js |

## Experience

| Role | Period | Focus |
|:--|:--|:--|
| **IT Team Lead**<br>YETI Fellowship | Oct 2026 – present | Lead a team of about five; own the website, applications portal and infrastructure |
| **Software Engineer**<br>TU Dresden, Communication Networks | Aug 2026 – present | Simulate 5G and time-sensitive networks and compare them with real hardware |
| **Full-Stack Developer**<br>NFDI4Earth | Aug 2025 – Jul 2026 | Knowledge graph, FastAPI backend and React frontend for Earth science data |
| **Frontend Developer**<br>Interactive Media Lab Dresden | Aug 2025 – Jul 2026 | Visualize and navigate very large graphs |
| **Frontend Engineer**<br>Divar | Nov 2022 – Aug 2025 | Owned Chat and the design system; started the accessibility work and tested it with blind users |
| **Frontend Developer**<br>Balad | Mar 2022 – Nov 2022 | Maps and navigation features, web performance |
| **Frontend Developer**<br>Ostadkar | Aug 2021 – Mar 2022 | Customer and back-office apps, shared design system |

## Publication

C. Alrabbaa, F. Baader, R. Dachselt, P. Kansakar, J. Méndez, **A. Zanganeh**. [Towards Visual Decision Support in Interactive Repair](https://ceur-ws.org/Vol-4230/dl-paper21.pdf). Description Logics workshop (DL 2026), Lisbon.
