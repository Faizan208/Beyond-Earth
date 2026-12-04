# DOM tree — planner quotation

```text
section.plan-panel                  (parent)
├── p.eyebrow
├── h2#plan-heading
├── p.micro
├── div#selected-items
├── p#plan-message
├── dl.quotation                    (child of section)
│   ├── div                         (parent of dt/dd)
│   │   ├── dt
│   │   │   └── #text "Distinct experiences"
│   │   └── dd#distinct
│   │       └── #text "0"
│   ├── div                         (subtotal)
│   │   ├── dt
│   │   │   └── #text "Subtotal"
│   │   └── dd#subtotal
│   │       └── #text "PKR 0.00"
│   ├── div                         (discount)
│   ├── div                         (service charge)
│   └── div.total                   (final total)
├── div.budget-block
└── div.app-actions
```

Parent: `dl.quotation`. Children: its five quotation `div` elements. Siblings: `dt` and `dd#subtotal` within the subtotal row. Text node: `Subtotal`, or the amount text node within `dd#subtotal`. The displayed amount is updated using `.textContent` in `renderPlan()`.
