# Profile verification

This document separates owner-confirmed identity and education from skills and assets still awaiting evidence. `src/content/skills-review.ts` must not be imported into public routes until claims are confirmed. No private contact details or environment values belong here.

## Confirmed and published

- Full name: **Saswataduity Bhuin**. The short typographic wordmark remains **saswata.**
- Degree: **B.Tech Computer Science Engineering**.
- Institution: **Newton School of Technology**.
- Minor: **Finance**.
- Positioning: Computer Science engineering student interested in software, data, machine learning, AI, finance, and full-stack engineering. This is an interest statement, not a proficiency or employment claim.
- Homepage hero: approved `public/images/professional-portrait.webp`, 1122 × 1402 pixels on disk, shown in full colour using Next.js Image. About page and homepage About preview: `public/images/sb.jpg`, 853 × 1280 pixels, also shown in full colour.
- Project titles supplied by the owner: Fraud Risk Intelligence, Khoj, and Advocate Portfolio. Evidence-backed descriptions, technology stacks, and conservative case studies are now published; contribution scope, external links, and screenshots still need approval. See `docs/PROJECT_VERIFICATION.md`.
- Current repository use supports Next.js, React, TypeScript, JavaScript, Tailwind CSS, Git, GitHub, and npm. A tool being used in this repository does not establish proficiency.

## Further review

| Item                            | Needed confirmation                                                               |
| ------------------------------- | --------------------------------------------------------------------------------- |
| Biography and learning approach | Optional owner review of first-person editorial copy in `src/content/profile.ts`. |

The confirmed institution, degree, and minor are published from `src/content/education.ts`; the About education timeline and homepage journey now render them. Do not infer dates from an email address or academic year.

## Education details still needed

- Start and end dates, only if the owner wants them shown.
- Confirmed coursework and academic milestones, if any.
- Any approved supporting academic photograph and its caption.
- Any education link, only if appropriate and verified.

The `Education` type supports all these fields; dates, coursework, and milestones are optional.

## Technical skills review

The evidence labels below describe what this repository, reviewed project sources, or the legacy inventory actually supports. They are **not** proficiency ratings. The Bento grid now links supported technologies to internal case studies; unsupported claims remain unpublished. See `docs/SKILLS_VERIFICATION.md` and `docs/PROJECT_VERIFICATION.md`.

| Domain           | Technologies to review                               | Current evidence                                                                                                                                    |
| ---------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data Science     | Python, Pandas, NumPy, Matplotlib, Seaborn, Tableau  | Fraud Risk Intelligence source documents Python, Pandas, NumPy, and Matplotlib. Seaborn and Tableau need separate project evidence.                 |
| Machine Learning | Scikit-learn, PyTorch, XGBoost, SHAP                 | Fraud Risk Intelligence source documents scikit-learn, XGBoost, and SHAP. PyTorch remains unsupported.                                              |
| Generative AI    | LangGraph, OpenAI API, Groq, ChromaDB                | No reviewed project evidence yet.                                                                                                                   |
| Frontend         | React, Next.js, TypeScript, JavaScript, Tailwind CSS | Current portfolio source demonstrates all five; Khoj and Advocate Portfolio support several through separate codebases.                             |
| Backend          | Node.js, Express, Prisma, REST APIs                  | Khoj demonstrates Prisma and Next.js route handlers. Node.js, Express, and REST APIs remain legacy self-descriptions pending contribution evidence. |
| Databases        | MySQL, PostgreSQL, MongoDB, DuckDB                   | Khoj demonstrates PostgreSQL; Fraud Risk Intelligence demonstrates DuckDB. MySQL and MongoDB need separate contribution evidence.                   |
| Cloud and tools  | AWS, Git, GitHub, Vercel, Streamlit                  | Git/GitHub are evident in this repository; Fraud Risk Intelligence documents Streamlit. AWS and Vercel proficiency remain unverified.               |

Ask the owner which project or repository demonstrates each claimed technology, what they personally built, and whether the evidence may be linked. `src/content/skills-review.ts` stores the candidate list and current evidence status.

## Photography needed

The approved professional portrait is the only currently published personal photograph. Suggested paths for owner-approved additions:

- `public/images/profile/professional.webp` — high-resolution professional portrait, ideally at least 1200 px on the long edge.
- `public/images/profile/casual.webp` — candid image that adds personality to the About page.
- `public/images/profile/academic.webp` — academic context, only with permission from anyone else visible.

Keep the original files as a source of truth. Provide an accurate description, ownership/usage permission, and preferred crop for each. No substitute or generated personal photograph should be used.

## Other missing material

- Approved résumé PDF for `public/documents/resume.pdf`; the contact page hides preview and download actions until it exists.
- GitHub profile is owner-approved and published on the contact page and footer. LinkedIn, LeetCode, and public email remain unconfirmed. See `docs/CONTACT_SETUP.md`.
- Original project screenshots, approved project destinations, and confirmed personal contribution details; see `docs/ASSET_REQUIREMENTS.md` and `docs/PROJECT_VERIFICATION.md`.
