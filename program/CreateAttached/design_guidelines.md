# Design Guidelines: Employee Payment Management System

## Design Approach

**Selected Approach**: Design System Approach with Carbon Design System as foundation, enhanced with modern productivity tool patterns from Linear and Notion.

**Justification**: This is a utility-focused, data-intensive business application requiring clarity, efficiency, and consistent patterns for managing complex financial information. The dark theme requirement aligns perfectly with Carbon's enterprise focus while maintaining professional credibility.

**Core Principles**:
- Clarity over decoration: Every element serves a functional purpose
- Information hierarchy: Critical financial data must be immediately scannable
- Efficiency: Minimize clicks and cognitive load for routine tasks
- Trustworthiness: Professional aesthetic appropriate for financial management

---

## Typography System

**Font Families**:
- Primary: Inter (UI elements, tables, forms) via Google Fonts
- Monospace: JetBrains Mono (numerical data, transaction IDs, account numbers)

**Type Scale**:
- Headings: text-3xl (dashboard headers), text-2xl (section titles), text-xl (card headers)
- Body: text-base (standard content), text-sm (table cells, secondary info), text-xs (metadata, timestamps)
- Numerical Data: text-lg or text-xl with font-mono for salaries, totals, balances
- Weight Hierarchy: font-semibold (headings), font-medium (labels), font-normal (body)

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, and 12
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4
- Form field spacing: space-y-4
- Table cell padding: px-4 py-3

**Grid Structure**:
- Dashboard: 3-column grid (lg:grid-cols-3) for stat cards
- Main content: Single column max-w-7xl with sidebar navigation
- Forms: 2-column layout (lg:grid-cols-2) for efficiency
- Tables: Full-width with horizontal scroll on mobile

---

## Component Library

### Navigation & Structure

**Sidebar Navigation** (Fixed, left-aligned):
- Width: w-64 on desktop, collapsible to w-16 icon-only
- Navigation items with icons (Heroicons) and labels
- Active state indication with subtle border treatment
- Sections: Dashboard, Funcionários, Pagamentos, Relatórios, Configurações

**Top Bar**:
- Search functionality with cmd+k shortcut hint
- User profile dropdown
- Notification bell
- Quick actions button
- Height: h-16

### Dashboard Components

**Statistics Cards** (3-column grid):
- Total de Funcionários
- Pagamentos Pendentes (com valor total)
- Saldo Disponível
- Each card: Rounded containers with p-6, icon, large numerical display (text-3xl font-mono), percentage change indicator, descriptive label

**Quick Actions Panel**:
- Prominent "+ Novo Pagamento" button
- "+ Adicionar Funcionário" button
- "Gerar Relatório" button
- Horizontal layout with gap-4

**Recent Activity Table**:
- Últimos Pagamentos section
- Columns: Funcionário, Cargo, Valor, Data, Status
- Status badges: rounded-full px-3 py-1 text-xs with distinct treatments for Pago/Pendente/Atrasado
- Max 8 rows with "Ver Todos" link

### Data Tables

**Employee Table**:
- Sortable columns with sort indicators
- Search/filter bar above table
- Columns: Nome, Cargo, Salário (font-mono), Banco, Status, Ações
- Row actions: Edit icon, View details icon, Delete icon
- Striped rows for readability
- Sticky header on scroll

**Payment History Table**:
- Filter by date range, status, employee
- Columns: Data, Funcionário, Tipo (Salário/Bônus/Adiantamento), Valor, Método, Status
- Expandable rows for transaction details
- Export to CSV button

### Forms

**Employee Form** (2-column responsive layout):
- Left column: Dados Pessoais (Nome, CPF, Email, Telefone)
- Right column: Dados Profissionais (Cargo, Salário, Data de Admissão, Departamento)
- Below both: Dados Bancários (Banco, Agência, Conta, Tipo)
- Input styling: Consistent border treatment, focus states, proper spacing (space-y-4)
- Labels: text-sm font-medium mb-2
- Helper text: text-xs for format hints
- Action buttons at bottom-right: "Cancelar" (ghost), "Salvar" (primary)

**Payment Form**:
- Employee selection dropdown with search
- Payment type selector (radio group)
- Amount input (large, font-mono, currency formatted)
- Payment date picker
- Payment method dropdown
- Reference/notes textarea
- Payment confirmation section with summary

### Feedback Elements

**Status Badges**:
- Rounded-full design (px-3 py-1)
- Text size: text-xs font-medium
- States: Ativo, Inativo (employees); Pago, Pendente, Atrasado, Cancelado (payments)

**Empty States**:
- Centered layout with icon
- Descriptive text (text-base)
- Helpful message (text-sm)
- Primary action button

**Loading States**:
- Skeleton screens for tables and cards
- Spinner for form submissions
- Progressive loading for large datasets

### Modals & Overlays

**Confirmation Dialogs**:
- Centered modal with backdrop blur
- Clear title and description
- Action buttons: "Cancelar" (secondary), destructive action (primary)
- Max-width: max-w-md

**Employee Details Panel** (Slide-over):
- Full-height right panel (w-96)
- Tabbed interface: Informações, Histórico de Pagamentos, Documentos
- Close button in top-right
- Scrollable content area

---

## Animations

**Minimal, purposeful motion**:
- Table row hover: subtle background transition (150ms)
- Button interactions: scale on active state
- Modal/drawer: slide-in/fade (200ms ease-out)
- Loading states: gentle pulse
- NO scroll-triggered animations, parallax, or decorative motion

---

## Images

This is a data-focused business application - no hero images or decorative photography.

**Icon Usage**:
- Heroicons throughout for consistency
- 24px (h-6 w-6) for navigation and action buttons
- 20px (h-5 w-5) for inline icons
- 48px+ for empty states and illustrations

**Placeholder for Dashboard**:
- Small branded logo/icon in sidebar header (h-8)
- User avatar in top bar (circular, h-9 w-9)

---

## Responsive Behavior

**Breakpoints**:
- Mobile (base): Single column, stacked cards, hamburger menu
- Tablet (md: 768px): 2-column stat cards, expanded tables
- Desktop (lg: 1024px): Full sidebar, 3-column dashboard, optimal table display

**Mobile Adaptations**:
- Sidebar collapses to bottom navigation bar
- Tables scroll horizontally or convert to card view
- Forms stack to single column
- Reduced padding: p-4 instead of p-6

---

## Accessibility

- Consistent focus indicators on all interactive elements
- Proper ARIA labels for icon-only buttons
- Keyboard navigation support (Tab, Enter, Escape)
- Color-independent status indicators (use icons + text)
- Sufficient contrast ratios for all text
- Form validation with clear error messages
- Semantic HTML structure throughout