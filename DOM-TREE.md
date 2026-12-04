# DOM tree — planner quotation

```text
section#itinerary.plan-panel
├── div.clean-quote-head
├── p.micro
│   └── span#distinct
├── div#selected-items
├── p#plan-message
├── dl.quotation
│   ├── div
│   │   ├── dt
│   │   │   └── #text "Subtotal"
│   │   └── dd#subtotal
│   │       └── #text "PKR 0.00"
│   ├── div (discount)
│   ├── div (service charge)
│   └── div.clean-total
│       ├── dt
│       └── dd#total
├── div.budget-block
├── button#download-quote
├── a#book-plan
└── details.ticket-terms
```

Parent: `dl.quotation`. Children: its four row elements. Siblings: `dt` and `dd#subtotal` within the subtotal row. Text node: `Subtotal`. `renderPlan()` updates the amount using `.textContent`.
