# Gold Finance Management System Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from financial platforms like Stripe Dashboard, Wise, and modern fintech applications that balance trust, professionalism, and user-friendly interfaces for complex financial workflows.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Dark Mode: 220 15% 12% (deep navy background)
- Light Mode: 220 15% 98% (soft white background)
- Brand Primary: 45 95% 50% (warm gold - representing gold finance)
- Text Primary: 220 20% 95% (dark mode) / 220 20% 15% (light mode)

**Accent Colors:**
- Success: 142 76% 36% (emerald green for approved loans)
- Warning: 38 92% 50% (amber for pending states)
- Error: 0 72% 51% (red for rejections/overdue)
- Info: 217 91% 60% (blue for informational states)

### B. Typography
**Font Stack:** Inter (Google Fonts) for primary text, JetBrains Mono for numerical data
- Headings: font-semibold to font-bold (600-700 weight)
- Body text: font-normal (400 weight)
- Financial data: font-mono for numbers and amounts
- Button text: font-medium (500 weight)

### C. Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 8, 12, 16
- Component padding: p-4, p-6, p-8
- Section margins: mb-8, mb-12, mb-16
- Card spacing: gap-4, gap-6
- Form elements: space-y-4, space-y-6

### D. Component Library

**Navigation:**
- Fixed sidebar for admin/staff dashboards with role-based menu items
- Top navigation bar for customer interface with wallet balance display
- Breadcrumb navigation for multi-step processes (KYC, loan application)

**Cards & Containers:**
- Glass-morphism cards with subtle borders and backdrop blur
- Loan status cards with color-coded backgrounds based on approval stage
- EMI payment cards with progress indicators
- Gold price ticker with real-time updates

**Forms:**
- Multi-step wizard layout for KYC submission and loan applications
- File upload zones with drag-and-drop functionality for documents
- Form validation with inline error states
- Progressive disclosure for complex financial forms

**Data Displays:**
- Interactive loan status timeline with visual progress indicators
- EMI schedule tables with payment history
- Gold wallet balance with price charts
- Admin revenue dashboards with data visualization

**Buttons & Actions:**
- Primary gold-colored buttons for main actions (Apply Loan, Submit KYC)
- Outline buttons with blurred backgrounds when placed over images
- Icon buttons for quick actions (edit, delete, view details)
- Loading states for financial calculations and API calls

### E. Key Interface Patterns

**Role-Based Dashboards:**
- Customer: Clean, card-based layout focusing on loan status and wallet
- Staff: Task-oriented interface for verification workflows
- Admin: Data-rich dashboard with comprehensive system overview

**Financial Data Presentation:**
- Prominent display of loan amounts, EMI schedules, and gold prices
- Clear visual hierarchy for financial status and deadlines
- Color-coded indicators for different loan stages and payment statuses

**Trust & Security Elements:**
- Secure document upload indicators
- Verification badges for completed KYC
- Progress bars showing application completion
- Clear status messaging throughout all workflows

**Mobile Responsiveness:**
- Stack cards vertically on mobile
- Collapsible sidebar navigation
- Touch-friendly buttons and form elements
- Simplified data tables with horizontal scroll

## Special Considerations

**Financial Data Emphasis:**
All monetary values, gold prices, and EMI amounts should be prominently displayed with clear typography and appropriate currency formatting.

**Status Communication:**
Use consistent color coding and iconography across all status indicators (pending yellow, approved green, rejected red).

**Progressive Disclosure:**
Complex forms like loan applications should be broken into digestible steps with clear progress indication.

**Real-time Updates:**
Gold prices and wallet balances should update seamlessly without jarring interface changes.

This design system emphasizes trust, clarity, and efficiency while maintaining the professional appearance required for financial applications, with the warm gold accent color reinforcing the gold finance theme throughout the interface.