# 🎨 Visual UI Guide - Enhanced Restaurant Website

## USER FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                     MENU PAGE                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Item 1                                  ✓ In Cart    │   │
│  │ Paneer Tikka - ₹250                                 │   │
│  │ ┌────────────────────────────────────────────────┐   │   │
│  │ │ Grilled cottage cheese with spices...      │   │   │
│  │ └────────────────────────────────────────────────┘   │   │
│  │ ₹250      [−] 2 [+]   ← Quantity Controls           │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Item 2                                               │   │
│  │ Butter Chicken - ₹380                               │   │
│  │ ┌────────────────────────────────────────────────┐   │   │
│  │ │ Tender chicken in creamy tomato sauce...   │   │   │
│  │ └────────────────────────────────────────────────┘   │   │
│  │ ₹380      [+ ADD]   ← Add Button                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│                  🛒 Cart (2)  [Click to Open]              │
└─────────────────────────────────────────────────────────────┘
```

## CART PANEL STRUCTURE

```
╔════════════════════════════════════════════════════╗
║          🛒 Your Order            [×]              ║  ← Panel Header
╠════════════════════════════════════════════════════╣
║                                                    ║
║  ┌──────────────────────────────────────────────┐  ║
║  │ Paneer Tikka (In Cart)                       │  ║
║  │ ₹250 × 2                                    │  ║
║  │                             ₹500      [🗑️]     │  ║  ← Cart Item
║  └──────────────────────────────────────────────┘  ║
║                                                    ║
║  ┌──────────────────────────────────────────────┐  ║
║  │ Butter Chicken                               │  ║
║  │ ₹380 × 1                                    │  ║
║  │                             ₹380      [🗑️]     │  ║
║  └──────────────────────────────────────────────┘  ║
║                                                    ║
║  ┌────────────────────────────────────────────┐   ║
║  │ Subtotal:                     ₹880.00      │   ║
║  │ GST (5%):                     ₹44.00       │   ║  ← Bill Breakdown
║  ├────────────────────────────────────────────┤   ║
║  │ Total:                        ₹924.00      │   ║
║  └────────────────────────────────────────────┘   ║
║                                                    ║
║  ┌────────────────────────────────────────────┐   ║
║  │ 🍽️  Dine In      🏍️  Home Delivery        │   ║  ← Delivery Options
║  └────────────────────────────────────────────┘   ║
║                                                    ║
║  Address Field (Hidden by default)                ║
║  Visible only for Home Delivery                   ║
║                                                    ║
║  ┌────────────────────────────────────────────┐   ║
║  │ [Proceed to Order on WhatsApp]            │   ║  ← Action Button
║  └────────────────────────────────────────────┘   ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

## DELIVERY OPTIONS UI

### Dine In (Selected)
```
┌─────────────────┬──────────────────┐
│ ✓ Dine In       │  Home Delivery    │
│   🍽️            │   🏍️              │
│   (Selected)    │   (Not Selected)  │
└─────────────────┴──────────────────┘
↓
Address field is HIDDEN
No address validation required
```

### Home Delivery (Selected)
```
┌─────────────────┬──────────────────┐
│  Dine In        │ ✓ Home Delivery   │
│  🍽️             │   🏍️              │
│  (Not Selected) │   (Selected)      │
└─────────────────┴──────────────────┘
↓
Address field appears
Address is REQUIRED for checkout
```

## ADDRESS INPUT FLOW

### When Home Delivery is selected:
```
┌────────────────────────────────────────────┐
│ Delivery Address *                         │ ← Label shows required (*)
├────────────────────────────────────────────┤
│ Enter your delivery address                │
│ (e.g., Apt. 123, Main Street, City, Zip) │ ← Placeholder help text
│                                            │
│                                            │
└────────────────────────────────────────────┘

If user tries to checkout without address:
┌────────────────────────────────────────────┐
│ Delivery Address *                         │
├────────────────────────────────────────────┤
│ Enter your delivery address                │
└────────────────────────────────────────────┘
⚠️ Please enter your delivery address  ← Error message in red
```

## QUANTITY CONTROL STYLES

### Before Adding (Menu Item):
```
Item Name
Description text...
Price: ₹250
[+] ADD
```

### After Adding (Menu Item):
```
Item Name
Description text...
Price: ₹250
[−] 1 [+]  ← Quantity control
✓ In Cart  ← Badge overlay
```

### In Cart Panel:
```
Paneer Tikka
₹250 × 2
                    ₹500  [🗑️]
```

## BILL BREAKDOWN DISPLAY

### With GST (isGSTEnabled = true):
```
┌─────────────────────────────────┐
│ Subtotal:            ₹450.00    │  Gray text
│ GST (5%):             ₹22.50    │  Gold text
├─────────────────────────────────┤  Line separator
│ Total:              ₹472.50     │  Bold, largest
└─────────────────────────────────┘
```

### Without GST (isGSTEnabled = false):
```
┌─────────────────────────────────┐
│ Subtotal:            ₹450.00    │  Gray text
├─────────────────────────────────┤  Line separator
│ Total:              ₹450.00     │  Bold, largest
└─────────────────────────────────┘
(GST line completely hidden)
```

## TOAST NOTIFICATION

When item is added:
```
┌──────────────────────────────────┐
│ ✓ Paneer Tikka added to cart!   │  Appears for 3 seconds
└──────────────────────────────────┘

Slides in from top, stays visible for 3 seconds,
then slides out smoothly
```

## RESPONSIVE LAYOUTS

### Desktop (>768px)
```
┌─────────────────────────────────────────────┐
│              Menu Items                      │
│  [Item] [Item] [Item]                        │
│  [Item] [Item] [Item]                        │
└─────────────────────────────────────────────┘
                              ┌──────────────┐
                              │  Cart Panel  │
                              │  (400px)     │
                              └──────────────┘
```

### Tablet (768px)
```
┌─────────────────────────────────────────────┐
│         Menu Items                           │
│  [Item] [Item]                               │
│  [Item] [Item]                               │
└─────────────────────────────────────────────┘

Cart Panel overlays at bottom right
or below menu items
```

### Mobile (<768px)
```
┌──────────────────┐
│  Menu Items      │
│  [Item]          │
│  [Item]          │
│  [Item]          │
└──────────────────┘

Cart Panel:
┌──────────────────┐
│ Your Order    [×]│
├──────────────────┤
│ Items...         │
│ Total...         │
│ [Checkout]       │
└──────────────────┘
(Full width)
```

## ANIMATION SEQUENCES

### Panel Open Animation
```
Start:                    Middle:                 End:
┌─────────┐              ┌─────────┐            ┌─────────┐
│ Menu... │              │ Menu...│Panel        │ Menu... │Panel
│         │──────────→   │        │ (sliding)  │         │
└─────────┘              └─────────┘            └─────────┘
Duration: 300ms, Easing: ease (smooth)
```

### Item Badge Animation
```
Item added:
Item Name              [+] ADD
↓ (smooth animation)
Item Name ✓ In Cart    [−] 1 [+]
Duration: 300ms
```

### Notification Toast Animation
```
Starts: Fades in from 0% opacity
Duration: 10ms

Visible: At 100% opacity
Duration: 3000ms

Ends: Fades out to 0% opacity
Duration: 300ms
```

## COLOR SCHEME

### Dark Mode (Default)
```
Primary Dark:  #0a0e27  (Page background)
Secondary:    #1a1f3a  (Panels, cards)
Accent Gold:  #d4af37  (Highlights, prices)
Light Gold:   #e5c158  (Hover states)
Text Light:   #e8e8e8  (Main text)
Text Muted:   #b0b0b0  (Secondary text)
```

### Light Mode
```
Primary Light: #ffffff  (Page background)
Secondary:    #f5f5f5  (Panels, cards)
Accent Gold:  #d4af37  (Highlights, prices)
Light Gold:   #e5c158  (Hover states)
Text Dark:    #333333  (Main text)
Text Muted:   #666666  (Secondary text)
```

## BUTTON STATES

### Add to Cart Button
```
Normal:    [+] ADD          (Gold gradient)
Hover:     [+] ADD          (Scaled 1.05, glowing)
Active:    [+] ADD          (Scaled 0.98, pressed)
Disabled:  [+] ADD          (Opacity 0.5, grayed)
```

### Quantity Control Buttons
```
Normal:    [−] 1 [+]        (Gold text, light background)
Hover:     [−] 1 [+]        (Scaled 1.15, brighter)
Active:    [−] 1 [+]        (Scaled 0.95, pressed)
```

### Close Button
```
Normal:    [×]              (Gold, no background)
Hover:     [×]              (Light gold, scaled 1.2, rotated)
Active:    [×]              (Pressed)
```

## EMPTY CART STATE

```
┌────────────────────────────────┐
│ 🛒 Your Order            [×]    │
├────────────────────────────────┤
│                                │
│     Your cart is empty         │
│                                │
│  (Browse menu and add items)   │
│                                │
├────────────────────────────────┤
│ Subtotal:              ₹0.00   │
│ Total:                 ₹0.00   │
├────────────────────────────────┤
│ [Proceed to Order] (Disabled)  │
└────────────────────────────────┘
```

## CHECKOUT FLOW DIAGRAM

```
1. Customer browsing menu
   ↓
2. Click item [+] ADD
   ↓ (Toast notification shown)
3. Quantity controls appear on item
   ↓
4. Click cart icon
   ↓
5. Cart panel opens with items
   ↓
6. Select delivery type (Dine In / Delivery)
   ↓
7. If Delivery: Enter & validate address
   ↓
8. Review bill breakdown
   ↓
9. Click [Proceed to Order on WhatsApp]
   ↓
10. WhatsApp opens with pre-filled message
    ↓
11. Send message to restaurant
    ↓
12. Cart clears, panel closes
    ↓
13. Success! Order sent
```

## KEYBOARD NAVIGATION

```
Tab → Navigate through form fields
  - Cart icon
  - Menu items (if focusable)
  - Delivery options (radio buttons)
  - Address input
  - Checkout button

Enter → Activate buttons
Spacebar → Toggle radio buttons
Escape → Close cart panel

All focus indicators visible
All interactive elements accessible
```

---

This visual guide helps understand the complete user interface and experience flow.
