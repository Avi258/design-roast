"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { RoastResult } from "@/types";

const SAMPLE_RESULT: RoastResult = {
  id: "sample-demo",
  overallScore: 74,
  designType: "website",
  roastMode: "roast",
  createdAt: new Date().toISOString(),
  summary:
    "This design has a strong visual foundation with clear intent, but several execution gaps are holding it back from its potential. The typographic hierarchy struggles to guide the eye effectively, and the call-to-action placement is working against conversion rather than for it. With targeted improvements, this could easily jump 15-20 points.",
  bestCompliment:
    "The use of whitespace in the hero section creates a sense of confidence and premium positioning that immediately communicates quality.",
  bestRoast:
    "The CTA button is playing hide and seek with your users — it's shy, uncertain, and desperately hoping no one notices it tucked in the lower right corner like it owes someone money.",
  categoryScores: [
    {
      name: "Visual Hierarchy",
      score: 68,
      observation:
        "The heading and body text weights are too similar, creating visual noise instead of clear reading order.",
      recommendation:
        "Increase heading weight to 700+ and reduce body text size to 15px to establish a clear typographic ladder.",
    },
    {
      name: "Typography",
      score: 72,
      observation:
        "Font pairing works conceptually, but line-height is too tight in body copy sections, reducing readability.",
      recommendation:
        "Set body line-height to 1.6-1.7 and cap paragraph width at 65 characters for optimal reading comfort.",
    },
    {
      name: "Color",
      score: 81,
      observation:
        "The color palette is restrained and intentional — the accent color is used with appropriate discipline.",
      recommendation:
        "Slightly increase the contrast between the primary and secondary gray tones to improve depth perception.",
    },
    {
      name: "Layout",
      score: 70,
      observation:
        "Grid alignment breaks in the feature section where cards drift slightly off the baseline grid.",
      recommendation:
        "Implement a strict 8pt grid system and audit all vertical spacing values to be multiples of 8.",
    },
    {
      name: "Accessibility",
      score: 63,
      observation:
        "The light gray text on white background in the footer fails WCAG AA contrast requirements at 3.2:1.",
      recommendation:
        "Darken footer text to at least #767676 to meet 4.5:1 contrast ratio for WCAG AA compliance.",
    },
    {
      name: "Consistency",
      score: 77,
      observation:
        "Border radius values are inconsistent — cards use 8px, buttons use 4px, and modals use 12px without apparent logic.",
      recommendation:
        "Establish a spacing/radius token system: small (4px), medium (8px), large (16px) and apply consistently.",
    },
    {
      name: "Usability",
      score: 71,
      observation:
        "Navigation items lack sufficient tap targets on mobile (currently 28px, should be 44px minimum).",
      recommendation:
        "Increase all interactive element heights to minimum 44px on mobile viewports per Apple HIG guidelines.",
    },
    {
      name: "Brand Expression",
      score: 82,
      observation:
        "The brand voice comes through clearly in the copy, and the visual language aligns with the premium positioning.",
      recommendation:
        "Introduce one subtle brand-specific detail — a custom icon style or distinctive typographic treatment — to increase memorability.",
    },
  ],
  strengths: [
    {
      title: "Confident Use of Whitespace",
      description:
        "The generous padding in the hero section signals confidence and quality. It resists the urge to fill space — a skill many designers underestimate.",
    },
    {
      title: "Restrained Color Palette",
      description:
        "Using a single accent color with discipline is harder than it looks. The palette doesn't try to do too much, which keeps the design feeling elevated.",
    },
    {
      title: "Clean Information Architecture",
      description:
        "The content structure follows a logical narrative flow that guides users from awareness to consideration without friction.",
    },
  ],
  issues: [
    {
      title: "CTA Hierarchy Failure",
      problem:
        "The primary call-to-action is visually equivalent to secondary navigation elements, making it impossible for users to identify what action they should take.",
      whyItMatters:
        "Visual hierarchy is how you communicate priority to users without words. When everything is equally weighted, nothing is a priority.",
      impact:
        "Users spend more cognitive energy deciding what to do next, increasing bounce rate and reducing conversion by an estimated 20-35%.",
      fix: "Increase the CTA button size to at least 48px height, use your accent color as the fill, and ensure at least 24px of clear space around it. Move it above the fold if it isn't already.",
    },
    {
      title: "Typography Contrast Breakdown",
      problem:
        "Body text is set at 14px in light gray (#9ca3af) on white, producing a contrast ratio of approximately 2.8:1 — failing WCAG AA standards.",
      whyItMatters:
        "Text that doesn't meet contrast minimums excludes approximately 8% of users with visual impairments and degrades readability for everyone in suboptimal lighting.",
      impact:
        "Users with visual impairments cannot access your content. Even users without impairments will experience faster reading fatigue.",
      fix: "Set body text to minimum 16px at #6b7280 or darker. For smaller text (12-13px), use #374151 or darker to compensate for reduced size.",
    },
    {
      title: "Mobile Navigation Usability",
      problem:
        "Navigation links on mobile have tap targets of approximately 28px — well below the 44px minimum recommended by Apple and Google.",
      whyItMatters:
        "Small tap targets cause mis-taps, which create user frustration and erode trust in your product's quality.",
      impact:
        "Mobile users (typically 60%+ of web traffic) experience a degraded interaction quality that signals poor craftsmanship.",
      fix: "Add padding to navigation items so their tap area reaches 44x44px minimum. You can maintain the visual design while expanding the clickable area using padding rather than visible sizing.",
    },
  ],
  principlesAudit: [
    { principle: "Hierarchy", score: 68, observation: "Visual weight distribution doesn't consistently guide the reading order.", recommendation: "Apply a stricter typographic scale with at least 3 distinct size steps." },
    { principle: "Typography", score: 72, observation: "Font pairing works, execution needs refinement in spacing.", recommendation: "Set line-height to 1.6 for body, 1.1 for headings." },
    { principle: "Color", score: 81, observation: "Palette is disciplined and intentional.", recommendation: "Increase contrast between gray tones for better depth." },
    { principle: "Contrast", score: 63, observation: "Multiple text elements fail WCAG AA contrast ratios.", recommendation: "Audit all text/background combinations using a contrast checker." },
    { principle: "Alignment", score: 76, observation: "Most elements align well; feature section breaks the grid.", recommendation: "Enforce 8pt grid system across all components." },
    { principle: "Spacing", score: 74, observation: "Spacing values are inconsistent across components.", recommendation: "Adopt a spacing token system: 4, 8, 12, 16, 24, 32, 48, 64." },
    { principle: "Proximity", score: 78, observation: "Related elements are generally well-grouped.", recommendation: "Increase gap between unrelated sections by 50% to reinforce grouping." },
    { principle: "Balance", score: 75, observation: "Layout feels slightly left-heavy on desktop viewports.", recommendation: "Introduce a subtle right-column element or increase right padding on content blocks." },
    { principle: "Consistency", score: 77, observation: "Radius values and shadow depths vary without system.", recommendation: "Create a design token system for all repeating values." },
    { principle: "Accessibility", score: 63, observation: "Contrast failures and small tap targets identified.", recommendation: "Conduct a full WCAG AA audit before launch." },
    { principle: "Visual Rhythm", score: 71, observation: "Vertical rhythm breaks in the middle section.", recommendation: "Ensure all vertical spacing values are multiples of your base grid unit." },
    { principle: "White Space", score: 84, observation: "Strong use of negative space in hero and key sections.", recommendation: "Carry this whitespace discipline into the feature and footer sections." },
    { principle: "Information Architecture", score: 80, observation: "Content flow is logical and well-sequenced.", recommendation: "Consider adding a brief summary/skimmable version for users who don't read linearly." },
    { principle: "Usability", score: 71, observation: "Interaction states are underspecified — hover and focus states are inconsistent.", recommendation: "Define and apply consistent hover, focus, and active states for all interactive elements." },
    { principle: "Brand Communication", score: 82, observation: "Visual language aligns with stated brand positioning.", recommendation: "Introduce one signature brand element to increase distinctiveness." },
    { principle: "Conversion Clarity", score: 66, observation: "Primary conversion goal is not visually prioritized.", recommendation: "Apply the F-pattern reading research: place your primary CTA in the top-right of the first viewport." },
    { principle: "Visual Storytelling", score: 73, observation: "The narrative arc is present but images don't contribute to the story.", recommendation: "Swap generic stock imagery for contextual, story-specific visuals that show the product in use." },
  ],
};

export default function SamplePage() {
  const router = useRouter();

  useEffect(() => {
    sessionStorage.setItem(
      `roast_${SAMPLE_RESULT.id}`,
      JSON.stringify(SAMPLE_RESULT)
    );
    router.replace(`/results/${SAMPLE_RESULT.id}`);
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-900 rounded-full animate-spin" />
    </div>
  );
}
