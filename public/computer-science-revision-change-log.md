# Von Neumann architecture — final targeted correction, 19 December 2026

Replaced the introductory architecture statement in Topic 3.1 with a concise connected model answer covering shared memory, PC, MAR, address bus, RAM, CU, control bus, MDR, data bus, CIR, PC increment, instruction set, ALU, ACC and repetition. Retained the separate fetch/decode/execute entries, diagrams and existing numbering.

Exam evidence:
- [0478/13 M/J/18, Q10, 6 marks](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_s18_ms_13.pdf): fetch register sequence, buses and PC increment (also PMT Computer Architecture MS Q11).
- [0478/11 O/N/19, Q8, 6 marks](https://dynamicpapers.com/paper/2015/09/0478_w19_ms_11/): fetch register sequence, all three buses and CU (also PMT Computer Architecture MS Q15).
- [0478/11 O/N/25, Q6(a), 6 marks](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_w25_ms_11.pdf): fetch, CIR, CU and instruction set.
- [0478/12 O/N/25, Q4(a), 5 marks](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_w25_ms_12.pdf): CU, ALU and ACC in decoding and execution.

The model answer is original sentence-form synthesis; the exact marks depend on the scope of the question. For fetch-only questions, stop before decoding.

---

# THEMITEUS PREP — PMT topic-question and hardware expansion, 19 December 2026

- Added 27 numbered entries, expanding the notes to 378 entries, 29 sections, 63 original diagrams, 23 code examples and 9 formula blocks; PDF: 80 pages.
- Expanded topic 3.3: separate magnetic, optical and solid-state storage definitions, operating principles and features; HDD platters/tracks/sectors/read-write head, optical marks and laser read/write, floating-gate flash, NAND versus NOR, programming/read/erase states, EEPROM, flash limitations and storage selection.
- Added a CD/DVD/Blu-ray table, an original recording-density comparison and a separate DVD/SD card comparison, as SD cards use solid-state rather than optical technology.
- Added a pair of labelled flash diagrams and concise NAND/NOR explanations. Detailed transistor physics beyond the examination context is intentionally excluded.
- Enlarged input/output device and sensor tables with operating principle, use and measured quantity; separated environmental, motion and other sensors. Expanded touchscreen, printer and automated-control explanations.
- Added concise exam-relevant explanations across the remaining topics, including data compression, packet transmission, error detection, virtual memory, CPU/operating-system functions, DNS, expert systems, searching, trace tables, SQL and other existing syllabus topics. Existing numbering, definition–statement distinction, factor tables, formula boxes and code illustrations are retained.
- Research method: retrieved and processed 24 PMT topic mark-scheme worksheets (approximately 520 non-cover pages). Reviewed the full 38-question Data Storage worksheet and its mark scheme in detail; the remaining worksheets were screened for targeted improvements, not manually checked question by question. Original explanations paraphrase marking concepts; they are neither verbatim mark schemes nor guarantees of marks for any specific question.
- Optical laser wavelengths and recording density are included as useful context; typical capacities vary by format and layer. Real flash may use charge-trap technology and multi-level cells; the illustrated single-level floating-gate cell is a simplified exam-oriented model.

## PMT topical mark schemes screened

- Topic 1: Data Representation — [Data Compressison MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/1-Data-Representation/Data%20Compressison%20MS.pdf)
- Topic 1: Data Representation — [Number Systems MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/1-Data-Representation/Number%20Systems%20MS.pdf)
- Topic 1: Data Representation — [Text, Sound and Images MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/1-Data-Representation/Text%2C%20Sound%20and%20Images%20MS.pdf)
- Topic 2: Data Transmission — [Methods of Error Detection MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/2-Data-Transmission/Methods%20of%20Error%20Detection%20MS.pdf)
- Topic 2: Data Transmission — [Symmetric and Asymmetric Encryption MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/2-Data-Transmission/Symmetric%20and%20Asymmetric%20Encryption%20MS.pdf)
- Topic 2: Data Transmission — [Types and Methods of Data Transmission MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/2-Data-Transmission/Types%20and%20Methods%20of%20Data%20Transmission%20MS.pdf)
- Topic 3: Hardware — [Computer Architecture MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/3-Hardware/Computer%20Architecture%20MS.pdf)
- Topic 3: Hardware — [Data Storage MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/3-Hardware/Data%20Storage%20MS.pdf)
- Topic 3: Hardware — [Input and Output Devices MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/3-Hardware/Input%20and%20Output%20Devices%20MS.pdf)
- Topic 3: Hardware — [Network Hardware MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/3-Hardware/Network%20Hardware%20MS.pdf)
- Topic 4: Software — [Types of Programming Language, Translators and IDEs MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/4-Software/Types%20of%20Programming%20Language%2C%20Translators%20and%20IDEs%20MS.pdf)
- Topic 4: Software — [Types of Software and Interrupts MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/4-Software/Types%20of%20Software%20and%20Interrupts%20MS.pdf)
- Topic 5: The Internet and Its Uses — [Cyber Security MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/5-The-Internet-and-Its-Uses/Cyber%20Security%20MS.pdf)
- Topic 5: The Internet and Its Uses — [Digital Currency MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/5-The-Internet-and-Its-Uses/Digital%20Currency%20MS.pdf)
- Topic 5: The Internet and Its Uses — [The Internet and The World Wide Web MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/5-The-Internet-and-Its-Uses/The%20Internet%20and%20The%20World%20Wide%20Web%20MS.pdf)
- Topic 6: Automated and Emerging Technologies — [Artificial Intelligence MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/6-Automated-and-Emerging-Technologies/Artificial%20Intelligence%20MS.pdf)
- Topic 6: Automated and Emerging Technologies — [Automated Systems MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/6-Automated-and-Emerging-Technologies/Automated%20Systems%20MS.pdf)
- Topic 6: Automated and Emerging Technologies — [Robotics MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/6-Automated-and-Emerging-Technologies/Robotics%20MS.pdf)
- Topic 7: Algorithm Design and Problem Solving — [Algorithm Design and Problem Solving MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/7-Algorithm-Design-and-Problem-Solving/Algorithm%20Design%20and%20Problem%20Solving%20MS.pdf)
- Topic 8: Programming — [Arrays MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/8-Programming/Arrays%20MS.pdf)
- Topic 8: Programming — [File Handling MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/8-Programming/File%20Handling%20MS.pdf)
- Topic 8: Programming — [Programming Concepts MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/8-Programming/Programming%20Concepts%20MS.pdf)
- Topic 9: Databases — [Databases MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/9-Databases/Databases%20MS.pdf)
- Topic 10: Boolean — [Boolean Logic MS](https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/CAIE/10-Boolean/Boolean%20Logic%20MS.pdf)

---

## Previous revision history

# THEMITEUS PREP — concise exam revision, 19 December 2026

- Basis: the supplied Computer Science complete web package (revision 3) and Cambridge IGCSE 0478 2026–2028 syllabus, version 6.
- Reworked 71 numbered statements across Topics 1–10: 53 concise connected explanations and 18 prominently formatted tables for exam-relevant factors, features, characteristics, advantages and disadvantages (including comparisons).
- Kept all 351 numbered entries, 29 sections, 61 diagrams, 23 code examples and 9 formula blocks; retained all six number-system conversion methods and essential data tables, trace tables, truth tables and device reference tables.
- Reworked the layout of five narrow diagrams: symmetric/asymmetric encryption, boot, sensor feedback and subroutine calls. Six other figures enlarged through PDF scaling. Code font size is increased where the line width permits.
- Preserved original technical definitions except where wording of an explanatory statement required clarification. Sensor/control explanations distinguish repeated measurement, digital conversion, preset comparison and the output state. The CPU performance table and router operation include the distinct marking concepts.
- PDF body layout, bold blue factor labels and red formula boxes match the Physics revision. The web stylesheet highlights the bold first-column labels. All diagrams and examples are original, not reproduced examination material.
- Word count (whitespace-delimited Markdown): 15,869 → 14,607. PDF: 75 → 71 pages, compared with the preceding local complete revision.

## Additional examination evidence reviewed

| Source | Relevant criteria |
| --- | --- |
| [0478/13 O/N/25, Q1(e–f), Q2(b)](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_w25_ms_13.pdf) | Sensor input, comparison with stored data, control action / no action, embedded system features and CU functions. |
| [0478/13 M/J/25, Q6](https://pastpapers.co/cie/IGCSE/Computer-Science-0478/2025-May-June/0478_s25_ms_13.pdf) | Sensor data, threshold comparison, output signal and transmission method. |
| [0478/12 M/J/26, Q3(e–f)](https://papers.xtremepape.rs/CAIE/IGCSE/Computer%20Science%20%280478%29/0478_s26_ms_12.pdf) | Destination IP, route selection and forwarding; HDD components and electromagnets. |
| [0478/13 M/J/26, Q1–2](https://dynamicpapers.com/paper/2015/09/0478%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2013/) | Justifying lossless compression for text, serial transfer and checksum comparison. |
| [0478/13 M/J/24, Q8–9](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_s24_ms_13.pdf) | CPU roles, register storage, CPU performance factors and interrupt priority. |
| [0478/21 O/N/25, Q1–2](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_w25_ms_21.pdf) | SQL clauses and test-data categories. |
| [June 2025 examiner report](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_s25_er.pdf) | SQL field selection, trace tables and logic gate drawings. |

This is a targeted review of selected mark schemes and the syllabus, not an exhaustive check of every 2023–2026 examination variant. Explanations are original sentence-form paraphrases of exam-relevant concepts; marking depends on the question. The earlier revision history below is retained for continuity.

# THEMITEUS PREP — Computer Science editorial change log

## Scope
- Source: the student's supplied Markdown notes and Cambridge IGCSE Computer Science 0478 syllabus for 2026–2028, version 6, published September 2026.
- Reorganised into all 10 syllabus topics (29 study sections). Topics 7, 9 and 10 have editorial subdivisions for study convenience. Definitions are separated from explanatory statements and numbered continuously inside each main topic.
- 351 numbered entries, 61 original diagrams, 23 code examples, 9 highlighted formula blocks. Paper 1 and Paper 2 content are both covered.
- Definitions have been rewritten as concise original sentences preserving assessed concepts; this is not a verbatim Cambridge mark-scheme collection. Mark schemes are question-specific, and equivalent wording may be creditworthy. Selected 2024–2026 examination materials were consulted, not every variant or session.
- Original examples and illustrations teach the same skills assessed by the exam; no actual exam diagrams or questions are reproduced. This is not an official Cambridge publication.

## Revision 3 — Exam marking-point layout
- Separate list items for characteristics, benefits, limitations, functions, procedures and Paper 2 checklists. Definitions remain sentence-form, and main numbering is unchanged.
- Improved 6.1 sensor-based control: continuous digital readings, ADC where needed, comparison against stored thresholds/ranges, both output cases, actuator and repeated feedback. Monitoring is distinguished from control.
- Refined robotics and AI characteristics, expert-system inference, parity, CPU functions and translator terminology using selected published mark schemes and syllabus criteria. Technical terms are preserved; explanations are original paraphrases, not verbatim transcriptions or guaranteed mark allocations.
- Additional references consulted:
  - Cambridge IGCSE 0478/11 May/June 2024, Q8(a–d) (robotics/control): https://pastpapers.co/caie/IGCSE/Computer-Science-0478/2024-May-June/0478_s24_ms_11.pdf
  - Cambridge IGCSE 0478/12 February/March 2024 (sensor-based control): https://bestexamhelp.com/exam/cambridge-igcse/computer-science-0478/2024/0478_m24_ms_12.pdf
  - Cambridge IGCSE 0478/12 February/March 2026 (sensor readings, stored comparison and actuator): https://igcsearchive.com/papers/cambridge/0478/0478-12-MAR26-ms.pdf
  - Cambridge IGCSE 0478/12 May/June 2025 (compiler/interpreter, parity, CPU, expert system): https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_s25_ms_12.pdf
  - Cambridge IGCSE 0478/13 October/November 2024, Q5(d) (machine learning): https://papers.xtremepape.rs/CAIE/IGCSE/Computer%20Science%20%280478%29/0478_w24_ms_13.pdf
  - Cambridge IGCSE Computer Science 0478 syllabus 2026–2028, Topic 6: https://www.cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf

## Revision 2 — Number systems (1.1)
- Expanded place value for bases 2, 10 and 16, including the zero exponent, 8-bit and 16-bit positional weights.
- Added all six conversion directions, preferred quick methods plus alternative division/positional methods, a six-way quick-reference table, and padding/width checks.
- Replaced one binary diagram and added seven worked diagrams; retained all remaining topic content.

## Main corrections and additions by topic

| Topic | Major corrections / additions |
| --- | --- |
| 1. Data representation | Repaired binary overflow, conversion, place values and logical shift explanations; added signed two’s complement, data size formulas and worked sampling, image, colour-depth and compression examples. Distinguishes sample rate from sample resolution and image resolution from colour depth. |
| 2. Data transmission | Clarified packet components and reassembly, serial versus parallel transfer, duplex modes, parity, check digits, checksum and ARQ; corrected the distinction between detection and correction. Added labelled original diagrams for encryption, transmission directions and packet routing. |
| 3. Hardware | Corrected RAM/ROM versus CPU location; separated register, bus and cache functions; frequency is clock cycles per second rather than guaranteed instructions per second. Expanded fetch–decode–execute, sensors, input/output hardware, storage and network hardware. |
| 4. Software | Clarified system and application software, operating-system duties and interrupt handling. Expanded differences between compiler, interpreter, assembler and IDE functions. |
| 5. The internet and its uses | Separated internet and web, browsers and servers, IP and MAC, DNS, cookies, secure communication, digital-currency ledger concepts and cybersecurity terminology. Retained conceptual defensive exam material without procedural attack instructions. |
| 6. Automated and emerging technologies | Expanded sensor–processor–actuator feedback, robotics characteristics and applications, expert systems and machine learning. Added component and process diagrams and contextual advantages/limitations. |
| 7. Algorithm design and problem-solving | Corrected arithmetic in the original average flowchart; added correct standard flowchart symbols, IPO, structure diagrams, linear search, bubble sort, counting, totalling, min/max, validation/verification, normal/abnormal/extreme/boundary test data and trace tables. |
| 8. Programming | Added complete syllabus coverage: variables, constants, types, sequence, selection, iteration, nested constructs, operators, strings, library routines, procedures/functions, scope, 1D and 2D arrays and file handling. Added an original integrated 15-mark-style scenario with pseudocode. |
| 9. Databases | Added single-table design, fields, records, primary keys, suitable types, validation, SELECT/FROM/WHERE, Boolean conditions, ordering and SUM/COUNT, with data table and sample query results. |
| 10. Boolean logic | Added all six standard gates, their truth tables, worked two- and three-input logic circuits, Boolean expressions, and translation from a problem statement or truth table into a circuit. |

## Diagram and code exam alignment
- Flowchart shapes use standard meanings: terminator, input/output parallelogram, process rectangle, decision diamond, predefined-process rectangle with internal vertical lines and arrows. Decision branches are explicitly labelled; loops have a valid exit. 
- Structure diagrams break a system into functional modules instead of showing a time sequence.
- Logic gates follow syllabus symbols; inversion bubbles, input/output labels, branching junctions, and wire connections are explicit. The examples illustrate the importance of drawing the stated expression without simplifying away gates.
- Trace tables record changes in algorithm order; initialisation and final output are shown.
- Pseudocode uses Cambridge assignment arrows, inclusive array bounds, IF/ENDIF, FOR/NEXT, WHILE/ENDWHILE, REPEAT/UNTIL, declared types and indentation; SQL is presented separately.
- Code examples are manually checked teaching examples, not executable Python programs. The 15-mark example is an original scenario; actual marking depends on the task requirements.

## Selected examination sources and official criteria
1. Supplied Cambridge syllabus (2026–28, v6), subject content and section 4: flowchart symbols, logic gate symbols, pseudocode guide and exam rules. Official programme page: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/
2. Cambridge 0478/21 M/J/24, official mark scheme, Q8(a): logic circuit drawing. https://www.cambridgeinternational.org/Images/520655-june-2024-mark-scheme-paper-21.pdf
3. Cambridge 0478/22 M/J/24 mark scheme: standard logic symbols. https://bestexamhelp.com/exam/cambridge-igcse/computer-science-0478/2024/0478_s24_ms_22.pdf
4. Cambridge 0478/22 O/N/24 mark scheme: identification of flowchart shapes. https://igunioneg.com/past-papers/cambridge/?download=force&id=2&view=%2FIGCSE%2FComputer+Science+0478%2F2024+Oct+Nov%2F0478_w24_ms_22.pdf
5. Cambridge 0478/21 M/J/25 mark scheme, Q7: correct gates, input connections, and truth-table outputs. https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_s25_ms_21.pdf
6. Cambridge 0478/22 F/M/25 mark scheme: PDLC and design representations. https://igcsearchive.com/papers/cambridge/0478/0478-22-MAR25-ms.pdf
7. Cambridge 0478/12 M/J/25 mark scheme: parity and CPU component functions. https://papers.xtremepape.rs/CAIE/IGCSE/Computer%20Science%20%280478%29/0478_s25_ms_12.pdf
8. Cambridge 0478/22 F/M/26 mark scheme, Q7(a): logic circuit drawing. https://igcsearchive.com/papers/cambridge/0478/0478-22-MAR26-ms.pdf
9. Cambridge 0478/22 M/J/26 question paper, Q6 (trace table) and Q8 (logic circuit). https://dynamicpapers.com/paper/2015/09/0478%20Computer%20Science%20June%202026%20Question%20Paper%20%2022/

## Website delivery
Use the web ZIP rather than moving the Markdown alone: it contains the image directory, stylesheet, and README. PDF embeds all diagrams.
