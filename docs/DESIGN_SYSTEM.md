# Shepherd360 design system
Use the identity in BRAND.md. Headings use Plus Jakarta Sans and body text uses Inter. Dark mode follows core accessibility verification.

Mobile-first layouts: student bottom navigation Home/Learn/SafeSpace/Activities/Profile; parent dashboard with child switcher; staff desktop sidebar with responsive mobile drawer. SafeSpace visible from home. Use plain language, calm nonjudgmental copy, clear privacy labels and discreet generic notifications. Never use shame-based scores or manipulative engagement.

Components: buttons, fields, cards, tables, status chips with text, dialogs, empty/loading/error states, confirmation for sensitive actions. WCAG 2.2 AA target: keyboard navigation, visible focus, labels, contrast, reduced motion, screen reader announcements and 44px preferred touch targets. Test 320px mobile and desktop widths. No sensitive data in page titles or previews. Organization branding must preserve contrast and safeguarding notices.

## Phase 1 decisions and follow-up

The sign-in screen uses a plain text wordmark and self-hosted fonts. The landscape is decorative and hidden from assistive technology. Use persistent labels, autofill, visible focus, announced errors and controls at least 48px high. Verify the rendered keyboard flow and 320px layout.

| Text and background | Contrast |
|---|---:|
| Navy on light background | 17.01∶1 |
| Muted slate on white | 7.58∶1 |
| White on dark action teal #0F766E | 5.47∶1 |
| Error text on white | 8.02∶1 |

Primary teal on white measures 3.74∶1. Gold on the light background measures 2.10∶1. Reserve these accents for uses meeting the applicable contrast threshold.
