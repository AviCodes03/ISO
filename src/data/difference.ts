export interface DifferenceStage {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

/**
 * Editable data driving the four scroll-controlled stages of "The ISO Difference".
 */
export const ISO_DIFFERENCE = {
  eyebrow: 'THE ISO DIFFERENCE',
  headingLead: 'Sculpted in',
  headingAccent: 'Every Detail.',
  stages: [
    {
      index: '01',
      title: 'Rich Pigment',
      subtitle: 'Pure First-Pass Depth',
      description:
        'Finely milled colour intensity delivers saturated, true-to-bullet opacity from the very first stroke — expressive, balanced, and unmistakably vivid.',
    },
    {
      index: '02',
      title: 'Smooth Application',
      subtitle: 'Effortless Precision',
      description:
        'Conditioning waxes warm upon contact with the lips, gliding calmly along every contour with quiet control and zero drag.',
    },
    {
      index: '03',
      title: 'Lightweight Feel',
      subtitle: 'Second-Skin Poise',
      description:
        'Engineered to settle into a breathable, supple veil that stays soft and unburdened from morning light through late evening.',
    },
    {
      index: '04',
      title: 'Lasting Impression',
      subtitle: 'Composed To Stay',
      description:
        'Anchored to hold its satin poise through conversation and light, softening gracefully into a refined lingering stain.',
    },
  ] satisfies readonly DifferenceStage[],
} as const;
