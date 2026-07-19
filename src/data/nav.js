// Nav items map a label to the section id it should scroll to and the
// set of section ids that keep it "active" while scrolling.
export const NAV_ITEMS = [
  { label: 'Overview', target: 'cover', owns: ['cover'] },
  { label: 'Approach', target: 'approach', owns: ['approach'] },
  {
    label: 'Discovery',
    target: 'understand',
    owns: ['understand', 'ecosystem', 'voices', 'dayinlife'],
  },
  { label: 'Insights', target: 'patterns', owns: ['patterns', 'personas', 'fragmented'] },
  { label: 'Solution', target: 'solution', owns: ['solution', 'wireframes'] },
  {
    label: 'Experience',
    target: 'prototype',
    owns: ['prototype', 'attendance', 'holistic', 'walkthrough'],
  },
  { label: 'Key Takeaways', target: 'takeaways', owns: ['takeaways'] },
]

export const ALL_SECTION_IDS = NAV_ITEMS.flatMap((n) => n.owns)
