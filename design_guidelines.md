# ConectaTech Summit - Design Guidelines

## Design Approach
**System Selected**: Material Design with Event Platform References (Eventbrite, Lu.ma, Hopin)  
**Rationale**: Event management platforms require clear information hierarchy, efficient navigation, and trustworthy interfaces. Material Design provides the necessary structure while event platform patterns ensure familiar user flows.

## Core Design Principles
1. **Clarity First**: Event details must be immediately scannable
2. **Trust & Professionalism**: Clean, structured layouts inspire confidence in event registration
3. **Action-Oriented**: Registration CTAs prominently placed without overwhelming users
4. **Dashboard Efficiency**: User's registered events displayed in easily manageable cards

---

## Typography System

**Primary Font**: Inter (Google Fonts)  
**Secondary Font**: Poppins for headings

**Hierarchy**:
- Hero Headlines: 3xl to 5xl, font-bold
- Section Titles: 2xl to 3xl, font-semibold
- Event Titles: xl to 2xl, font-semibold
- Body Text: base to lg, font-normal
- Metadata (dates, locations): sm to base, font-medium
- Button Text: sm to base, font-semibold, uppercase tracking

---

## Layout System

**Spacing Primitives**: Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Element margins: mb-4, mt-6, etc.

**Container Strategy**:
- Page containers: max-w-7xl mx-auto px-4
- Content sections: max-w-6xl
- Forms: max-w-md centered
- Event cards: max-w-sm within grids

---

## Page-Specific Layouts

### Public Pages

**Homepage/Event Listing**
- Hero section (60vh): Large background image showcasing conference/event atmosphere, centered headline "Descubra Eventos que Transformam", search/filter bar overlaid with backdrop blur
- Featured Events: 3-column grid (lg), 2-column (md), 1-column (mobile) of event cards
- Categories: Horizontal scrolling chips for filtering by event type
- Upcoming Events: Timeline-style list with date badges

**Login/Register Pages**
- Split layout (desktop): Left 40% = form, Right 60% = inspiring event imagery
- Mobile: Stacked, image header (30vh), form below
- Forms: Single column, generous spacing (space-y-6), clear field labels above inputs

### Private Pages

**Dashboard "Meus Eventos"**
- Top stats bar: Cards showing "Eventos Inscritos", "Próximos Eventos", "Eventos Concluídos"
- Main area: 2-column grid (lg), 1-column (mobile) of registered event cards
- Each card: Event image, title, date/time, location, status badge, action buttons (View Details, Cancel Registration)

---

## Component Library

### Event Cards
- Aspect ratio 16:9 image at top
- Content padding: p-6
- Title + 2-line description
- Metadata row: Icon + Date, Icon + Location
- CTA button: Full-width or right-aligned
- Hover: Subtle lift effect (shadow-lg transition)

### Navigation
- Top nav: Logo left, main links center, user menu right
- Authenticated: Show user avatar dropdown with "Meus Eventos", "Perfil", "Sair"
- Mobile: Hamburger menu with slide-out drawer

### Forms
- Input fields: Outlined style with label floating above
- Error states: Red border + error message below field
- Success states: Green border + checkmark icon
- Submit buttons: Full-width on mobile, auto-width on desktop

### Buttons
- Primary CTA: Solid, rounded-lg, px-6 py-3
- Secondary: Outline variant
- Text buttons: For cancel/back actions
- Icon buttons: For favoriting, sharing events

### Status Badges
- Event status: "Inscrições Abertas", "Lotado", "Em Breve"
- Pill shape, rounded-full, px-3 py-1, text-xs font-semibold

### Empty States
- Centered icon (size-16)
- Heading + descriptive text
- CTA button to browse events

---

## Images

**Hero Image**: Yes - full-width background image of modern conference/tech summit environment (audience, stage, networking). Height: 60vh.

**Event Cards**: Each event requires a thumbnail image (16:9 ratio) - use placeholder images of:
- Tech conferences (people at presentations)
- Workshop settings (collaborative work)
- Networking events (professional gatherings)

**Login/Register Split**: Right-side imagery showing diverse professionals at events, collaborative atmosphere.

**Dashboard**: Event cards include event-specific images matching their topics.

---

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column, stacked navigation
- Tablet (md): 2-column grids, horizontal nav maintained
- Desktop (lg): 3-column grids, full featured layouts

**Navigation**: Collapses to hamburger menu below md breakpoint

**Forms**: Always centered max-w-md, full-width on mobile with px-4

---

## Accessibility
- All form inputs: Clear labels, proper ARIA attributes, visible focus states
- Color contrast: Ensure text readability (will be addressed in color phase)
- Interactive elements: Minimum 44px touch targets
- Keyboard navigation: Logical tab order, visible focus indicators

This design creates a professional, trustworthy event platform that balances visual appeal with functional efficiency for both browsing and managing event registrations.