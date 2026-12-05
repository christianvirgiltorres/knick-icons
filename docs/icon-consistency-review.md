# Knick icon consistency review

5 December 2026 · 162 existing drawings reviewed · 50 additions

## Full-library follow-up

All 212 drawings were inspected at 16, 24 and 40 px on white and charcoal. The approved Add redraw established the treatment for connected symbols: one face across the junction, equal arm weights and a shallow lower rim. The pass changed 59 icon forms or face treatments, refined the Headset microphone and Clipboard clip, and softened the graphite palette on the other 151 drawings.

**Money and Camera.** The original banknote shared the camera’s dominant cues: a rounded rectangle, a dark disc, and small corner marks. The new Money has a wider face, an exposed second bill and a vertical band. The dollar sign is a denomination cue. The bill proportions and band still carry the silhouette at 16 px.

![Money and Camera before and after on white and charcoal](money-and-camera.png)

**Where a join should disappear.** Dismiss now uses the same silhouette as Add, turned 45 degrees. Arrowheads join their shafts, the key’s bow joins its blade, and the music note’s beam connects both stems. The glass lens on Camera and the lid on Archive retain distinct edges because they describe actual parts.

**Where equal marks need equal weight.** Both Pause bars share a finish. The More dots, Grid tiles and menu bars do too. Saved now uses a notched bookmark so it can be distinguished from Checkbox checked by its outside edge. WiFi off uses a transparent gap around the slash that works on either background.

![Selected form changes at 16, 24 and 44 px](form-comparison.png)

The observations and images below document the baseline before this pass.

## Original critique

**Fix the optical weight of paired actions first.** Put Add and Subtract next to each other in a quantity picker. Add looks available. Subtract looks disabled, even when both buttons are active. The difference comes from how much of each symbol the glass covers. Knick already has a good solution in Search: a dark handle identifies the tool while the translucent lens gives it character.

## What changes when the icons get small

Each group below shows the same SVG at 16, 24 and 36 CSS pixels, on white and charcoal. Read across a group to see which detail disappears first.

![Twelve named toolbar and object icons compared at three sizes on white and charcoal](icon-audit-samples.png)

| Priority | Where it shows up | What I would change |
| --- | --- | --- |
| High | **Add / Subtract.** Add has a dark horizontal beam behind a frosted upright. Subtract turns that entire beam into pale glass. On charcoal, the relationship flips and the minus holds up better than the plus. | Make the horizontal beam from the same graphite profile in both icons. Limit the frost to an upper lip. Test them together on a two-button stepper on both backgrounds. |
| High | **Checkmark / Dismiss.** The check thins to a pale tick on white. The X keeps two dark ends. A confirm/cancel pair gives cancel more visual weight even before the app applies any emphasis. | Expose graphite along the rising arm of the check. Keep a short highlight at its elbow. Judge the two at 16 px beside identical button labels. |
| High | **Saved / Checkbox checked.** Both read as a tick inside a rounded square. Saved relies on the offset rear square to mean a collection. At 16 px it looks like a shadow around a selected checkbox. | Give Saved the notched silhouette of the existing Bookmark and inset the tick. Keep the current component name for callers. Reserve the square perimeter for form state. |
| Medium | **Headset / Headphones.** They share a convincing headband and cushions. The headset’s microphone curves back under the right cup and almost disappears against charcoal. | Move the microphone tip further into the opening between the cups. Give the tip a short pale face. Preserve the matching bands so the two still read as siblings. |
| Medium | **Replay / Arrow clockwise.** The play triangle makes Replay distinct at 36 px. At 16 px on white, much of that triangle merges with the background. The circular arrow carries nearly all the meaning. | Darken the triangle’s trailing edge and open a little more space between it and the ring. Keep the play triangle visible inside the loop at toolbar size. |
| Low | **File / Clipboard.** Both have a light upright sheet and dark horizontal rules. The folded corner on File reads well. Clipboard’s short, floating clip reads like another line at 16 px. | Widen the clip slightly and cut a shallow notch into its lower edge. Preserve the page widths. A stronger top silhouette will do more than another interior rule. |

### How I checked

I rendered the original 162 standalone SVGs together in Chromium at 16, 24 and 36 CSS pixels, then compared the selected pairs on the two backgrounds above. As a separate check, I drew each SVG into a 16 × 16 canvas on white and counted pixels whose weighted sRGB value fell below 128 on a 0–255 scale. Add had 18 such pixels and Subtract had zero. Dismiss had 27 and Checkmark had zero. Subtract and Checkmark still painted 41 and 49 pixels respectively below 245, so their silhouettes are present. The issue is the lightness of that ink.

Those counts locate extremes in this rendering. They do not measure recognition or accessibility conformance. Drop and Heart also had zero pixels below 128, yet their broad silhouettes read more clearly than a narrow minus. I would keep their softer treatment. The six changes above are proposals for the existing drawings.

## The 50 additions

The batch fills five workflows. For related commands, compare the part that changes: the two zoom icons share the existing Search lens, File variants retain the folded corner, and the four alignment tools share the same baseline and row spacing.

![All 50 additions grouped by workflow and shown at three sizes](software-icons.png)

| Workflow | New icons |
| --- | --- |
| Read and ship code | Code, Terminal, Braces, Git branch, Git commit, Git merge, Git pull request, Database, Server, Webhook |
| Format text | Bold, Italic, Underline, Strikethrough, Align left, Align center, Align right, Align justify, Heading, Numbered list |
| Work with files and data | File add, File code, File search, Folder add, Folder open, Scissors, Paste, Printer, Table, Columns |
| Navigate and control a workspace | First page, Last page, Sidebar left, Sidebar right, Panel bottom, Zoom in, Zoom out, Mouse pointer, Hand, Keyboard |
| Connect and manage access | WiFi, WiFi off, Cloud, Cloud upload, Cloud download, Ethernet, Loading, Shield alert, User add, User remove |

**Two drawings to watch.** Git merge now bends two branches toward a single downward arrow. The first sketch could pass for Git branch reflected across a vertical axis. Webhook is the hardest new symbol to infer without a label: its three hooked paths become a triangle at 16 px. Use it beside “Webhook” in an integrations menu. For an unlabeled toolbar, the larger size preserves the hooks more clearly.
