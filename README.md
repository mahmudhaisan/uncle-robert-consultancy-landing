# Uncle Robert Consulting | Digital Portfolio

A high-performance, **Headless WordPress** web application. This platform serves as the digital headquarters for a boutique strategic consultancy, leveraging Next.js for a premium frontend experience and WordPress as a robust content management engine.

---

## 🏗 Tech Stack

* **Frontend:** [Next.js 14+](https://nextjs.org/) (App Router)
* **Backend:** [WordPress](https://wordpress.org/) (Headless CMS via WPGraphQL)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Animations:** [GSAP](https://greensock.com/gsap/) & [Framer Motion](https://www.framer.com/motion/)
* **Deployment:** [Vercel](https://vercel.com/) (Frontend)

---

## 💎 Design Philosophy: "The Architect's Edge"

The site utilizes a **"Paper & Ink" minimalist aesthetic** to convey authority and precision:

* **Typography:** High-contrast serif headings for a legacy feel, paired with modern sans-serif body text for readability.
* **Visuals:** Subtle shadows, "crisp-border" containers, and a monochromatic palette with strategic professional accents.
* **UX:** Heavy emphasis on intentional whitespace to mirror "Strategic Clarity."

---

## 🚀 Key Features

* **Dynamic Content Sync:** Case Studies, Insights, and Leadership profiles are managed in WordPress and fetched via GraphQL for sub-second page loads.
* **Strategic Audit Funnel:** A custom-built, multi-step React form designed to qualify leads and capture high-intent data.
* **Portfolio Vault:** Categorized display of $15B+ in managed acquisitions and global re-alignments.
* **Modern Animations:** GSAP-powered scroll triggers and smooth transitions to reinforce a premium, "boutique" digital experience.

---

## 🛠 Getting Started

### 1. Backend Setup (WordPress)
1.  Ensure **WPGraphQL** and **Advanced Custom Fields (ACF)** are installed on your WordPress instance.
2.  Configure your Custom Post Types (CPTs) for *Services*, *Case Studies*, and *Team Members*.
3.  Set your GraphQL endpoint (e.g., `https://api.unclerobert.com/graphql`).

### 2. Frontend Setup (Next.js)
1.  **Clone & Install:**
    ```bash
    git clone [https://github.com/your-repo/uncle-robert-consulting.git](https://github.com/your-repo/uncle-robert-consulting.git)
    cd uncle-robert-consulting
    npm install
    ```
2.  **Environment Variables:** Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_WORDPRESS_API_URL=[https://your-wp-site.com/graphql](https://your-wp-site.com/graphql)
    WORDPRESS_AUTH_REFRESH_TOKEN=your_token_here
    ```
3.  **Development Mode:**
    ```bash
    npm run dev
    ```

---

## 📁 Project Structure

```text
├── app/                # Next.js App Router (Server Components & Layouts)
├── components/         # UI Kit (Hero, AuditForm, Marquee, ServiceGrid)
├── lib/                # GraphQL Queries & WordPress API Client
├── hooks/              # Custom React hooks for GSAP animations
├── public/             # Static assets and brand guidelines
└── styles/             # Tailwind & Global CSS configurations


🌐 Deployment
Frontend: Deployed on Vercel with Incremental Static Regeneration (ISR) to ensure content from WordPress updates without requiring a full rebuild.

Backend: Hosted on a performance-tuned WordPress environment.
