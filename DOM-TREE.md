# DOM tree — planner quotation

The redesigned quotation separates the total, selected experiences and budget from the itemized charges. This is the actual itemized quotation subtree:

```text
section#itinerary.plan-panel
├── div.ticket-head
├── div.ticket-total
│   ├── span
│   ├── dl.total-display
│   │   └── div
│   │       ├── dt.visually-hidden
│   │       └── dd#total
│   └── p
│       └── span#distinct
├── div.budget-block
├── div.ticket-items
├── dl.quotation
│   ├── div
│   │   ├── dt
│   │   │   └── #text "Subtotal"
│   │   └── dd#subtotal
│   │       └── #text "PKR 0.00"
│   ├── div (discount)
│   └── div (service charge)
├── div.ticket-offer
├── a.ticket-book
├── details.ticket-terms
└── div.ticket-foot
```

Parent: `dl.quotation`. Children: its three quotation `div` elements. Siblings: `dt` and `dd#subtotal` within the subtotal row. Text node: `Subtotal`, or the amount text node within `dd#subtotal`. `renderPlan()` updates the amount using `.textContent`.
