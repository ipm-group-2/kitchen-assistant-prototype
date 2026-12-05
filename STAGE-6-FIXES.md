# Stage 6 · Heuristic evaluation fixes

The IDs and heuristics below follow Group 1's Stage 5 report. The last column is suggested English copy for the Stage 6 report's **Final Decision/Fix** column. **Adopted** means the implementation follows a proposed option. **Adapted** explains the trade-off and should also inform the Proposed Solution column.

| # | Problem | Heuristic | Decision and rationale | Final Decision/Fix |
|---|---|---|---|---|
| 1 | Inconsistent, low-contrast bottom navigation | H4, H8 | Adopted | All tabs use a 22 px outline icon set with matching strokes and darker inactive labels and icons. |
| 2 | Mixed Home shortcut icons | H4 | Adopted | Home shortcuts use the same outline icon style, consistent label typography and aligned icon and label rows. |
| 3 | Different button sizes | H4 | NO ACTION | Retained the team's existing rationale on control size by role. |
| 4 | Inconsistent dropdown arrows | H4, H8 | Adopted | Select controls share a consistently sized and aligned chevron. |
| 5 | Mixed text styles in the same row | H4, H8 | Adopted | Harmonised sort-label typography with the nearby chips and used one readable demonstration caption. |
| 6 | Distorted header logo | H8, H4 | Adapted. Reused the mascot as a compact mark instead of creating a second logo asset. | The mascot retains its aspect ratio on a light tile and the product name is set in high-contrast white text. |
| 7 | Back button shifts logo | H8 | Adopted | Centred the brand in a fixed grid column so the back button does not affect its position. |
| 8 | Curved header conflicts with layout | H8, H4 | Adopted | Used square corners on headers and retained rounded controls and cards. |
| 9 | Add Product shortcut only navigates | H4 | Adopted | The Home shortcut opens the add-method sheet directly over Inventory. |
| 10 | Home search only reacts to Enter | H1, H4 | Adopted | Added a visible Search button. Enter also submits the same form. |
| 11 | Recipe search scrambles text | H4, H1, H7 | Adopted | Updates replace only the recipes and count, preserving the input element, focus and caret. |
| 12 | Recipe search cannot be cleared | H3 | Adopted | Added Clear, reset the query when leaving discovery, and kept it when visiting a recipe preview and returning. |
| 13 | Ingredient search does not work | H4, H9 | Adopted | Search matches recipe titles and ingredient names. Empty results offer a clear-search action when relevant. |
| 14 | Quick filters are mutually exclusive | H4, H7 | Adopted | Availability and time can be combined, with pressed states indicating active filters. |
| 15 | Filter choices overlap and omit useful criteria | H5, H7 | Adopted | Added a single maximum-time selector, difficulty, diet, expiring ingredients, sort order and a result count before applying. |
| 16 | Claimed expiry priority does not affect order | H1, H4 | Adopted | Default ordering prioritises recipes matching more ingredients expiring within three days. The result count identifies the selected sort. |
| 17 | Hard-coded ingredient availability | H1, H2 | Adopted | Badges, details and filters now match current non-expired inventory batches and check compatible quantities and units. Seeded stock preserves the demo paths. |
| 18 | Hard-coded Running Low counter | H1 | Adopted the removal option. The prototype has no agreed replenishment thresholds. | Removed the static Running Low card. Available items and upcoming expiries are derived from inventory. |
| 19 | Recipe-card whitespace and weak contrast | H8 | Adopted | Reduced card copy padding and darkened availability and secondary text. |
| 20 | Nested scroll boxes in recipe preview | H8, H6, H7 | Adopted | A short recipe description can be expanded with Read more. All ingredient rows follow the page scroll. |
| 21 | Fixed servings | H7 | Adopted | Added a servings selector. Numeric ingredient quantities and availability update for the selected number of servings. |
| 22 | Save Recipe gives feedback without saving | H1, H3, H4 | Adopted | Save and Unsave update a session collection that users can revisit with the Saved filter. |
| 23 | Missing-item label always singular | H4 | Adopted | The shopping action reflects whether one item or multiple items are missing. |
| 24 | Guide header and progress weak or misaligned | H8, H4 | Adopted | Increased header and progress contrast, aligned content widths, and allowed the guide to scroll at short viewport heights. |
| 25 | Patchy recipe surfaces | H8, H4 | Adopted | Used a shared screen background and separated content using cards and borders. |
| 26 | Leaving interrupts the guide and timer | H3, H5 | NO ACTION | Retained the existing leave confirmation and single-guide behaviour. |
| 27 | Inventory and shopping unavailable during guide | H3, H7 | NO ACTION | Retained the focused cooking interface and pre-cooking inventory and shopping actions. |
| 28 | Timer completion is easy to miss | H1 | Adapted. The confirmed leave behaviour in #26 takes precedence. | Timer completion shows a dismissible alert, plays a tone when browser audio is available and vibrates on supported devices. The countdown uses elapsed time while the guide remains open. |
| 29 | Timer stays visible across steps | H1, H4 | NO ACTION | Retained the visible timer while moving between steps in the guide. |
| 30 | Timer blends into the speech bubble | H4, H8 | Adopted | Centred the timer panel and its controls and made the clock more prominent. |
| 31 | Skip is easy to trigger and irreversible | H5, H3 | Adopted | Skip asks for confirmation, is visually separated from Pause, and exposes Restart after skipping or completion. |
| 32 | Ordinary speech triggers voice commands | H5, H3 | Adopted | Live recognition requires “RatChef” followed by a supported exact phrase. Skipping via voice uses the same confirmation as the button. |
| 33 | Mic visibility and state | H1, H8, H4 | Adopted | The larger, labelled microphone control sits below the aligned step buttons and shows a distinct Listening state. |
| 34 | Voice commands hard to discover | H6, H10 | Adapted. Always-available help supplements the team's onboarding decision. | Added an example phrase and a Voice commands button before activation. The help sheet lets users try commands. |
| 35 | Truncated simulator placeholder | H8, H1 | NO ACTION | Retained the team's decision on the simulator-only placeholder. |
| 36 | Unconventional demo icons and terminology | H2, H4 | Adopted | Used standard play and pause shapes and consistent demonstration wording. Removed the decorative emoji and misleading duration badge. |
| 37 | Placeholder media | H1, H2 | NO ACTION | Kept the existing media assets and prototype scope. |
| 38 | Substitution or omission does not change steps | H2, H4 | NO ACTION | Guided instructions remain authored per recipe as agreed. |
| 39 | Unbalanced completion screen | H8, H4 | Adopted | Centred the completion content, included RatChef and placed Bon appétit in the card. |
| 40 | Completing a recipe does not deduct stock | H1, H2 | Adopted | Completion offers an optional review of matching batches and editable usage. Inventory changes only after confirmation and the screen prevents a second deduction. |
| 41 | Entered expiry date ignored | H1, H5 | Adopted | Stores the chosen date, displays it in stock and calculates upcoming, same-day and expired states from the local calendar. |
| 42 | Expiry prefilled in the past | H5 | Adopted | The optional date starts blank. Past dates show a warning and are clearly marked expired if saved. |
| 43 | Duplicate silently replaces stock | H5, H1 | Adopted | Adding an existing product offers a separate batch and a stock merge when unit, category and expiry match. Back returns to the form. |
| 44 | Products cannot be viewed or edited | H3, H7 | Adopted | The item menu displays product details and opens an edit form with direct quantity entry and quick adjustment. Removal remains a separate confirmed action. |
| 45 | Products placed in the wrong category | H7, H2, H5 | Adopted | Product forms provide a category selector and choose a default icon from the selected category. |
| 46 | Too few units | H4 | Adopted | Expanded the unit picker with measurement and package units used by the app. |
| 47 | Decimal quantities rejected | H4, H5, H7 | Adopted | Quantity inputs accept positive decimal amounts, including 0.5 litre. |
| 48 | Outside tap discards the form | H3, H7 | Adopted | Outside taps leave the form open. Cancelling an edited form asks before discarding. |
| 49 | Blank, HTML or excessively long names | H5, H4 | Adopted | Names are trimmed, required, limited to 60 characters and displayed as plain text in wrapping rows. |
| 50 | Unit plurals incorrect | H2, H4 | Adopted | A shared formatter pluralises countable units and keeps measurement symbols invariant. |
| 51 | Simulated barcode flow | H2, H8 | NO ACTION | Kept the simulated scan and existing handoff to product details. |
| 52 | Stock items cannot be sent to Shopping | H7 | Adopted | Each inventory item can open a prefilled shopping form for review before adding. |
| 53 | Add Another Item does nothing | H4, H5, H1, H3 | Adopted | Shopping supports creating an item with a name, quantity and unit. |
| 54 | Quantity requires repeated single steps | H7 | Adopted | Shopping allows direct editing in addition to unit-aware increment and decrement controls. |
| 55 | Controls give no limit feedback | H5, H1, H9 | Adopted | Quantity buttons disable at limits and the row explains the applicable limit. |
| 56 | Shopping deletion has no confirmation | H3, H5 | Adopted | Removal names the item and requires confirmation. Cancel preserves the list. |
| 57 | Shopping and inventory overlap silently | H5 | Adopted | The shopping list flags overlaps. Adding stock that is already available requires confirmation and existing rows retain a Remove action. |
| 58 | Similar names appear twice | H4, H5 | NO ACTION | Kept exact-name shopping deduplication. No fuzzy matching or automatic merge of similar shopping entries was added. |
| 59 | Inconsistent quantity formats | H2, H4 | Adopted | Inventory and Shopping use the same quantity and unit formatter. |
| 60 | Shopping quantities use recipe measures | H2 | Adopted | Missing ingredients use editable purchase quantities such as one jar, head, bunch or pack. |
| 61 | Avatar suggests a profile | H7, H4 | Adopted | Removed the avatar that suggested an account. |
| 62 | Other tab suggests settings | H4, H10 | Adopted | Renamed the navigation entry Help and moved prototype information under Help & about. |

## Additional adjustments

- **H3, H6:** Dialogs now take keyboard focus, keep it inside, support Escape and return focus when closed. Recipe cards open with Enter or Space.
- **H5, H9:** The missing-ingredients screen no longer offers unrelated generic substitutions. It states when a supported substitute is unavailable.

## Validation and scope

- Validated in Chromium at 390 × 700 and checked desktop rendering at 1280 × 800. Exercised ingredient search and caret placement, combined filters, date handling and separate batches, shopping limits and removal cancellation, serving counts, saving a recipe, timer skip and restart, voice phrase matching, and completion stock update.
- The timer alert and voice phrase matching were tested with a simulated clock and supplied transcripts. Live microphone, physical audio and vibration still need testing on a device.
- Inventory, shopping and saved recipes are session data. Dietary filters use the authored recipe catalogue. Quantity checks use matching names and supported unit conversions. Sound and vibration depend on browser support and permissions.
