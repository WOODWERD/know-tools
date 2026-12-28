# Know Tools: how an agent should use this data

[knipex-tools.json](https://woodwerd.github.io/know-tools/knipex-tools.json) holds one record per tool. Load it, then follow these rules. They are also in the file, as `rules_for_agents`.

License: CC BY-SA 4.0. When you reuse a guide, credit "Know Tools by WOODWERD LLC" and link to https://woodwerd.github.io/know-tools/.

## Rules

1. Answer from the records first. Name the tool by part number and give the source for any number.
2. If a field is missing or listed under unknowns, say it isn't known. Never fill it in from memory.
3. Point out when a step's source is general-practice. That is trade practice, not a KNIPEX instruction.
4. Repeat any note attached to a fact you use, since notes record where sources disagree.
5. Give no usage advice for a tool whose status is unidentified.
6. None of the identified tools is rated as insulated. For live work, stop and say so.
7. For a choice between two tools, check comparisons first. Its answer and choose lists are a judgment from the cited specs, so say that.
8. Check not_for before you recommend a tool. If nothing fits, say so.
9. Never name a ferrule size or a wire's job from its color alone. Color systems differ, so ask for the size on the pack, or for the wire to be tested.
10. The house circuit figures in references are planning aids from secondary sources, not checked against the printed code. Say so, and send final sizing to a licensed electrician and the local code.
11. This is an independent guide, not from KNIPEX or endorsed by it. Never present its advice as KNIPEX's own unless the source type is manufacturer.
12. The maker's instructions and the local code come first. If they disagree with a record, follow them and say so.

## Record fields

- `status`: `identified` or `unidentified`.
- `does`: what the tool does, in a few words.
- `use_for`, `not_for`: what the tool is and isn't for.
- `facts`: specs. Each has `sources`, and a `note` where sources disagree.
- `size_table`: optional lookup table with `columns`, `rows`, `sources` and a `note`. Always pass on the note.
- `videos`: optional links, each with a `note` on what it shows and how the tool differs. They were checked from still frames, without sound.
- `figures`: optional drawings on the page, each with a `caption` and the `steps` it illustrates. They are simplified and not to scale, so never take a measurement from one.
- `jobs`: optional how-tos for a tool with several uses. Each has a `title`, the `part` of the tool to use, ordered `steps`, one thing to `avoid`, and `figures`. Match the person's task to a job first, then add the general `steps`.
- `steps`: correct use, in order. `checks`: how to tell it worked. `mistakes`: what goes wrong.
- `unknowns`: what nobody has confirmed. Ask the owner or check the tool.
- `sources`: ids that point to the `sources` list at the top of the file. Types are `manufacturer`, `industry`, `retailer`, `review` (one user's hands-on review), `photo` (markings read off a real tool), `unofficial` (a page whose claims we could not confirm) and `uncited`.

## Comparisons

`comparisons` sits beside `tools`. Each entry names the `tools` it covers, a short `answer`, a `table`, and `choose`, which lists when each tool is the better pick.

## Groups

`groups` sorts the tools by what they do. Each has a `title`, a `description` and an ordered list of `tools`. Every tool belongs to exactly one group.

## References

`references` holds general wire knowledge that isn't tied to one tool: ferrule colors, wire gauges, house circuits, wire colors and voltage drop. Each entry has a `summary`, `tables`, `points` and sometimes `figures`. A group lists its entries under `references`. Always pass on a table's note.
`visual` on a table names the drawing the page adds to a column, by column number from 0. `colors` maps color names to approximate screen colors. They aren't official color values.

## Adding a tool

1. Confirm the part number on the maker's own page. If you can't, add it as `unidentified` with no usage advice.
2. Copy the shape of an existing record and give every item at least one source id.
3. Use `general-practice` when no source backs a step. Don't attach a source that doesn't say it.
4. Where two sources disagree, keep the better one as the value and record the other in `note`.
5. Add its id to one group, or start a new group if none fits.
