# Profile verification

This document separates owner-confirmed identity and education from skills and assets still awaiting evidence. `src/content/skills-review.ts` must not be imported into public routes until claims are confirmed. No private contact details or environment values belong here.

## Confirmed and published

- Full name: **Saswataduity Bhuin**. The short typographic wordmark remains **saswata.**
- Degree: **B.Tech Computer Science Engineering**.
- Institution: **Newton School of Technology**.
- Minor: **Finance**.
- Positioning: Computer Science engineering student interested in software, data, machine learning, AI, finance, and full-stack engineering. This is an interest statement, not a proficiency or employment claim.
- Portrait: `public/images/sb.jpg`, 853 × 1280 pixels, shown in its original full colour using Next.js Image.
- Project titles supplied by the owner: Fraud Risk Intelligence, Khoj, and Advocate Portfolio. Descriptions, ownership details, technologies, links, results, and screenshots are still unverified.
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

The evidence labels below describe what this repository or the legacy inventory actually supports. They are **not** proficiency ratings. The published Bento grid continues to show its existing repository-evidenced badges only. Link technologies to project pages only after those case studies document the implementation.

| Domain           | Technologies to review                               | Current evidence                                                                                                                                             |
| ---------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Data Science     | Python, Pandas, NumPy, Matplotlib, Seaborn, Tableau  | Legacy `Pyhon` entry likely refers to Python but needs confirmation. No evidence for the others.                                                             |
| Machine Learning | Scikit-learn, PyTorch, XGBoost, SHAP                 | No project or repository evidence yet.                                                                                                                       |
| Generative AI    | LangGraph, OpenAI API, Groq, ChromaDB                | No project or repository evidence yet.                                                                                                                       |
| Frontend         | React, Next.js, TypeScript, JavaScript, Tailwind CSS | Current portfolio source demonstrates use of all five.                                                                                                       |
| Backend          | Node.js, Express, Prisma, REST APIs                  | Legacy self-description lists Node.js, Express, and REST APIs. Current npm tooling does not demonstrate backend work. No Prisma evidence.                    |
| Databases        | MySQL, PostgreSQL, MongoDB, DuckDB                   | Legacy self-description lists the first three; no project evidence or DuckDB evidence.                                                                       |
| Cloud and tools  | AWS, Git, GitHub, Vercel, Streamlit                  | Git history and GitHub remote demonstrate Git/GitHub use. Owner reports a Vercel deployment, but usage details are unverified. No AWS or Streamlit evidence. |

Ask the owner which project or repository demonstrates each claimed technology, what they personally built, and whether the evidence may be linked. `src/content/skills-review.ts` stores the candidate list and current evidence status.

## Photography needed

The current full-colour portrait is the only confirmed personal photograph. Suggested paths for owner-approved additions:

- `public/images/profile/professional.webp` — high-resolution professional portrait, ideally at least 1200 px on the long edge.
- `public/images/profile/casual.webp` — candid image that adds personality to the About page.
- `public/images/profile/academic.webp` — academic context, only with permission from anyone else visible.

Keep the original files as a source of truth. Provide an accurate description, ownership/usage permission, and preferred crop for each. No substitute or generated personal photograph should be used.

## Other missing material

- Approved résumé PDF and a verified download path; no résumé link is currently shown.
- Owner-approved social profiles and public contact channel. Legacy inventory contains candidate links, but public social content remains empty until confirmation.
- Original project screenshots, verified case studies, and approved project destinations; see `docs/ASSET_REQUIREMENTS.md`.
