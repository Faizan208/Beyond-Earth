# Design note — Beyond Earth

**Travel Agency | FA-24-BCS-415**

This is an AI-assisted design reference for review. The brief requires initial pseudocode to be written independently before coding. Add your own initial design evidence if you made it; do not backdate or claim the reference as independent work.

```text
HOME                       PLANNER                    REQUEST
+--------------------+     +--------------------+     +--------------------+
| Brand  Nav  Begin  |     | Brand / Navigation |     | Brand / Navigation |
| BEYOND EARTH       |     | Plan your night    |     | Meet the night     |
|    [Living orb]    |     | Search / Filter    |     | Name / Email       |
| Journey / Worlds   |     | Catalogue | Plan   |     | Age / Date         |
| Atlas / Tour info  |     | Qty / Add | Quote  |     | Expedition / Radio |
| Dynamic statistics |     |           | Budget |     | Checkboxes / Notes |
| CTA / Footer       |     | Clear / Request    |     | Submit / Reset     |
+--------------------+     +--------------------+     +--------------------+
```

Record structure: `{id, name, category, price, capacity, description, overnight?}`; selection: `{id, quantity}`. All numeric amounts are PKR. The additional rule requires at least two travelers on overnight tours; reject invalid quantities at add and update to support paired travel. R = 5; rate 10%; service charge 200; max = min(capacity, 7).

## Independent pseudocode (student to complete)

**Adding an item:** Explain where you read and convert quantity, how you find an existing record using a while loop, how you reject invalid quantities, and when you recalculate. Write your own steps here.

**Calculating a quotation:** Explain how the loop totals each item, when a discount applies, when service charge applies, and how you update the DOM. Write your own steps here.

The implementation reference is in `planner.js` (`addItem`, `findSelectedIndex`, `calculateQuotation`). The supplied worksheet is not evidence that the student independently produced initial pseudocode before coding.
