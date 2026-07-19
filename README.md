# Workflow Reimagined - Enterprise Productivity (React)

A React + Vite rebuild of the Axis "Workflow Reimagined" UX case study
(one-scroll story), converted from a single flat-image bundle into real,
component-based HTML/CSS/JSX so animations can be layered in.

## Run

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # production build → dist/
```

## Structure

```
src/
  App.jsx                      # composes all 15 sections in order
  main.jsx
  data/nav.js                  # sticky-nav items + scroll-spy section groups
  styles/
    global.css                 # design tokens (burgundy palette), resets, helpers
    sections.css               # shared section building blocks
  components/
    Nav.jsx / nav.css          # sticky pill nav with scroll-spy (Framer layout dot)
    ui/
      Reveal.jsx               # scroll-reveal wrapper (Framer whileInView)
      motion.js                # shared variants (fadeUp, scaleIn, stagger…)
      PhoneMockup.jsx          # reusable device frame
      ScrollProgress.jsx       # top progress bar
    sections/                  # one folder-mate .css per section
      Cover, Approach, Understand, Ecosystem, Voices, DayInLife,
      Patterns, Personas, Fragmented, Solution, Wireframes,
      Attendance, Holistic, Walkthrough, Takeaways
      phone-screens/           # real in-phone app UIs (Home, PlanList,
                               # Attendance states, Meeting, Approvals, RmDetails)
```

## Animation

Animations use **Framer Motion**. Most sections reveal on scroll via
`<Reveal>` (a thin wrapper over `whileInView`) and `stagger()` for lists.
The hero, ecosystem hub, orbital diagrams and phone fans have bespoke
motion. Add new motion by importing variants from `ui/motion.js` or wrapping
elements in `motion.*`.

`legacy/original-bundle.html` - the original single-file image bundle, kept
for reference.
