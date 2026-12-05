# IGCSE Computer Science — source and editorial review

## Updated source review

The supplied `source-notes.md` contains six chapters. Those chapters are published on the existing six routes, and the existing seventh Algorithm Design and Problem Solving route remains in place. It does not supply separate Programming, Databases or Boolean Logic chapters.

The publication marks editorial corrections for standard ASCII and Unicode, the binary example's bases, packet terminology, RAM being separate from the CPU, the firmware/bootloader sequence, code folding, sensors that produce digital outputs, and the role of programming in machine learning. It also flags DNS-based pharming and that HTTPS alone does not establish a site's legitimacy. The supplied source remains unchanged for comparison.

The original source still includes flattened arithmetic and transcription issues, including base notation and missing operators in several worked examples. Some statements about blockchain, interfaces, and cybersecurity are oversimplified. The source has not received a complete technical or calculation audit, and chapter 7's inferred pseudocode indentation still requires comparison with the original. The historical notes below identify additional issues and are not all resolved.

Status: **incomplete; editorial and diagram review is required before treating these notes as publication-ready.**

The source is the supplied “Computer science revision notes md file.md” (3,265 lines). The seven source chapter bodies are retained in `notes.json` in source order. This is a transcription, not a complete syllabus. It ends immediately after the short Arrays example in Chapter 7; no missing material has been invented. The file lists other standard algorithms, but does not provide a complete treatment of all of them.

| Chapter / subsection | Exact source passage | Issue / suggested clarification | Status |
| --- | --- | --- | --- |
| 1, converting text | “ASCII ... converts text to 8-bit binary numbers. That means that it has 256 Characters. (28=256)” | Standard ASCII has 128 codes and uses seven bits; 8-bit extended character sets vary. Confirm intended syllabus wording and example. | Unresolved |
| 1, converting text | “Unicode ... converts text to 16-bit binary digits (numbers). That means that Unicode has approximately 65,000 and more characters. (216=65,000+)” | Unicode defines code points; encodings including UTF-8, UTF-16 and UTF-32 use different code-unit sizes, and Unicode is not limited to 16-bit characters. Review the wording and example. | Unresolved |
| 1, image file size | “① 100150=15,000 pixels in an image”; “④ 1,200,0008=150,000 bytes” | Operators have been lost in the transcription; the likely multiplication and division should be checked against the original notes before typesetting as equations. | Unresolved |
| 1, sound file size | “① 441008=352,800 bits per second”; “③ 10,584,0008= 1,323,000 bytes Answer” | Operators are missing from the transcription. Verify the intended formula and assumptions, including channel count. | Unresolved |
| 1, hexadecimal conversion | “③ BF616=(6160)+(15161)+(11162)” | Bases, powers and operators are flattened. Verify against the original before reconstructing the calculation. | Unresolved |
| 2, definitions | “called Pockets” | Context indicates “packets”, but the transcription is retained for review. | Unresolved |
| 3, CPU / microprocessor | “a microprocessor is a type of CPU used in personal laptops, smartphones, and other devices in order to execute a specific task.” | Distinction and wording are oversimplified; compare against the intended syllabus and original notes. | Unresolved |
| 5, blockchain | “The data is stored for the digital ledger is encrypted and cannot be changed.” | Encryption and immutability are overstated; review and clarify with a reliable source. | Unresolved |
| 5, cybersecurity | “Check if the website uses HTTPS” | HTTPS alone does not prove that a website is legitimate. Retain as one check only and clarify limitations. | Unresolved |
| 6, machine learning | “allows computers to learn from data and improve their performance without being programmed by humans.” | Human-designed algorithms and training remain involved; clarify that systems are not explicitly programmed with every rule. | Unresolved |
| 7, iteration | “• REPEAT                 • REPEAT” and the following paired lines | Two side-by-side examples are flattened and one appears incomplete. Compare with the source image before reconstructing. | Unresolved |
| 7, flowchart | “No <Is symbol> ... *? ... [Num1 / Num2]” | The extracted decision labels and operations appear inconsistent. Do not infer a corrected flowchart until checked against the original illustration. | Unresolved |
| 7, arrays | “OUTPUT marks\[2\] ... \[75\]” | The supplied file stops here; further array material and other syllabus chapters are not included. | Confirmed source boundary |

## Diagram review

The source contains transcribed box-drawing diagrams and figure references rather than the original images. The current reader preserves transcribed diagrams as text; it does **not** yet provide the requested verified vector replacements or guarantee that their paths are legible. In particular, the Chapter 7 calculator flowchart has conflicting extracted labels; the Chapter 5 pharming sketch and the Chapter 7 structure diagram need comparison with their original illustrations. Some diagram lines and annotations contain Russian transcription notes. Obtain the original images and verify labels, connections and direction before replacing these with SVGs.

## Formatting review

The source often loses multiplication/division signs, number-base subscripts, powers, code indentation and horizontal alignment. The renderer makes a best-effort distinction between prose, tables and pseudocode, but it cannot reconstruct missing information reliably. Manually compare each example and table with the original source. In particular, verify two-column pseudocode, boxed examples, all binary arithmetic and PDF pagination. The source and this issue list remain available for traceability.
