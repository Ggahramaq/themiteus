# Physics source review — work in progress

Source: `Physics Revision notes 1-20 Ch markdown.md`. Line numbers refer to the source as read from the supplied file. This is an initial review, not a complete scientific audit. Source text is retained in `notes.json`; selected corrections are applied by the renderer.

## Topic boundaries

The source contains 28 explicit Topic markers. Refraction of light uses `**Topic**:` instead of `**Topic:**`; Temperature and the Celsius scale uses plain `Topic:`. Both must be included. Topic markers, rather than chapter numbers or internal headings, define the notes. Momentum is nested in Terminal Velocity; Boyle's Law in Temperature and the Celsius scale; Specific heat capacity in Thermal properties of matter; and Refractive index in Refraction of light.

## Statements requiring correction or review

| Source location | Issue | Suggested treatment |
| --- | --- | --- |
| Making Measurements, line 11 | Reading the bottom of the meniscus is presented as universal. | Specify the bottom of a concave meniscus at eye level; a convex meniscus requires the appropriate reading convention. |
| Motion, line 121 | Acceleration is said to be the gradient of a distance–time graph. | The gradient gives speed; acceleration is the gradient of a velocity–time graph. |
| Motion, line 193 | Gradient is described as change in x divided by change in y. | Use change in y divided by change in x. The source's own annotation also identifies this error. |
| Motion, lines 133–145 | Area under a velocity–time graph is called distance without qualification. | It gives displacement; distance is obtained from the total unsigned area when velocity can be negative. |
| The kinetic particle model of matter, line 1001 | Absolute zero is described as particles having no kinetic energy. | At IGCSE level, explain minimum thermal energy; avoid claiming all microscopic motion ceases. |
| Refraction of light, line 1401 | Light is claimed to be slowest in solids generally. | Its speed depends on the refractive index of the material, not simply whether it is solid, liquid or gas. |
| Total internal reflection, line 1437 | The definition says light is partially reflected when the angle exceeds the critical angle. | Above the critical angle, total internal reflection occurs; partial reflection can occur below it. |

## Diagram and rendering work

The source describes graphs, ray diagrams, particle diagrams, field lines, circuit symbols and other illustrations in Russian annotations. Four schematic diagrams have been reconstructed; the remaining references need editorial reconstruction or original artwork and a physics check. See DIAGRAM_REVIEW.md for the source references. The Physics renderer supports common source formulas, superscripts, subscripts, fractions and tables, but complex aligned LaTeX and all source content still require editorial and rendering review. The above review is not evidence that the remaining source or diagrams are accurate.
