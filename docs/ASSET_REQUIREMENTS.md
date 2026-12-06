# Required project assets

The preserved portrait is `public/images/sb.jpg`. It is shown in full colour. A higher-resolution replacement can use the same path after the owner approves it; preserve the subject’s natural appearance and provide accurate alt text.

For additional personal images, use `public/images/profile/professional.webp`, `casual.webp`, and `academic.webp` after receiving original, approved photographs. Keep their natural colours and document a meaningful alt description and preferred crop. These files are not present yet. See `docs/PROFILE_VERIFICATION.md` for the review checklist.

No original, approved project screenshots are present. Every project has a reserved `public/projects/<slug>/` directory. The typography-led covers are decorative and are not application screenshots. Add actual screenshots to `Project.images` in `src/content/projects.ts` with accurate alt text, optional captions, and `orientation: 'portrait'` for mobile captures. The gallery then appears automatically with keyboard-accessible enlargement.

Recommended captures: desktop **1600 × 1000 px** (16:10) and mobile **750 × 1334 px** (portrait), exported as optimized WebP in sRGB. Preserve readable interface text, remove personal data and secrets, and avoid mockups that imply an unverified feature. A crop may be larger if needed; record its actual aspect through the `orientation` field.

| Project                                       | Exact files to request                                                                                                                                                                        |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fraud Risk Intelligence                       | `public/projects/fraud-risk-intelligence/01-dashboard-overview.webp`, `02-model-performance.webp`, `03-prediction-explanation.webp`, `04-batch-screening.webp`, `05-mobile.webp`              |
| Khoj                                          | `public/projects/khoj/01-marketplace-desktop.webp`, `02-lost-found-desktop.webp`, `03-claim-flow-desktop.webp`, `04-mobile.webp`                                                              |
| Advocate Portfolio                            | `public/projects/advocate-portfolio/01-home-desktop.webp`, `02-profile-desktop.webp`, `03-mobile.webp` — only after client approval; redact private contact and identity details as required. |
| Renewable Energy Analysis                     | `public/projects/renewable-energy-analysis/01-overview-desktop.webp`, `02-detail-desktop.webp`, `03-mobile.webp`                                                                              |
| Rapido Ride Analysis                          | `public/projects/rapido-ride-analysis/01-overview-desktop.webp`, `02-dashboard-desktop.webp`, `03-mobile.webp`                                                                                |
| Solar Array Forecasting and Grid Optimization | `public/projects/solar-array-forecasting-and-grid-optimization/01-overview-desktop.webp`, `02-detail-desktop.webp`, `03-mobile.webp`                                                          |
| ShopEase                                      | `public/projects/shopease/01-storefront-desktop.webp`, `02-product-desktop.webp`, `03-mobile.webp`                                                                                            |
| Tomato Food Delivery                          | `public/projects/tomato-food-delivery/01-home-desktop.webp`, `02-order-flow-desktop.webp`, `03-mobile.webp`                                                                                   |

The five review-only projects remain unpublished until their evidence and contribution are confirmed. The Fraud Risk Intelligence repository documents that two files in its own screenshot folder depict other applications; do not reuse those files. Capture the actual dashboard instead. For Khoj, use sanitized demo data and avoid exposing claim evidence or personal contact details.
