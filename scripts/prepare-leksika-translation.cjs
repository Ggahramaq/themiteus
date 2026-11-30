/* eslint-disable @typescript-eslint/no-require-imports */
// Generate the localized notes while preserving the source and vocabulary rows.
const fs = require('node:fs');
const path = require('node:path');
const base = path.join(__dirname, '../app/revision-notes/dim/azerbaijan-language');
let text = fs.readFileSync(path.join(base, 'source/leksika.md'), 'utf8');
const replacements = [
  ['# Leksika · Azerbaijani Vocabulary', '# Leksika · Azərbaycan dilinin leksikası'],
  ['Learn how word meanings relate, recognise fixed expressions, and use the vocabulary banks to practise.', 'Sözlərin mənaları arasındakı əlaqələri öyrənin, sabit ifadələri tanıyın və söz ehtiyatınızı məşq edin.'],
  ['## Contents', '## Mündəricat'],
  ['Sözün mənası · Word meaning', 'Sözün mənası'],
  ['Omonimlər · Homonyms', 'Omonimlər'],
  ['Sinonimlər və antonimlər · Synonyms and antonyms', 'Sinonimlər və antonimlər'],
  ['Frazeoloji birləşmələr · Fixed expressions', 'Frazeoloji birləşmələr'],
  ['Character traits', 'Xarakter xüsusiyyətləri'],
  ['Paronimlər · Paronyms', 'Paronimlər'],
  ['İzahlı lüğət · Glossary', 'İzahlı lüğət'],
  ['Vocabulary in use', 'Sözlərin işlənməsi'],
  ['Özünü yoxla · Self-Check', 'Özünü yoxla'],
  ['*Leksika* means the vocabulary of a language. A word may be used literally (*həqiqi*) or figuratively (*məcazi*).', '*Leksika* dilin söz ehtiyatını bildirir. Söz *həqiqi* və ya *məcazi* mənada işlənə bilər.'],
  ['Single-meaning examples from the notes include **qələm** (pen), **kitab** (book), **masa** (table), and **yeddi** (seven).', 'Qeydlərdə verilən təkmənalı sözlərə **qələm**, **kitab**, **masa** və **yeddi** daxildir.'],
  ["Polysemy means that a word has several **related** senses. In **İnsanın başı** and **Dağın başı**, the same word refers to a person's head and the top of a mountain. Look for the shared idea and use the phrase around the word as a clue.", 'Çoxmənalılıq sözün bir-biri ilə **əlaqəli** bir neçə mənada işlənməsidir. **İnsanın başı** və **Dağın başı** birləşmələrində eyni söz insanın başını və dağın yuxarı hissəsini bildirir. Ortaq cəhəti tapın və sözün ətrafındakı ifadədən ipucu kimi istifadə edin.'],
  ['> **Exam check.** Ask what meaning the word has in each phrase, then explain the link. Body-part words and adjectives provide many examples. Classify the senses in context.', '> **İmtahanda yoxlayın.** Sözün hər ifadədə hansı mənada işləndiyini soruşun, sonra mənalar arasındakı əlaqəni izah edin. Bədən üzvlərinin adları və sifətlər çoxlu nümunə verir. Mənaları kontekstə görə müəyyənləşdirin.'],
  ['### Nouns and body-part vocabulary', '### İsimlər və bədən üzvlərinin adları'],
  ['### Adjectives in context', '### Sifətlərin kontekstdə işlənməsi'],
  ['### Verbs in context', '### Feillərin kontekstdə işlənməsi'],
  ['Homonyms share a spelling and pronunciation but have separate meanings. They are often short and can belong to different parts of speech. Two meanings may also belong to the same part of speech. Compare **at** (horse) and **at** (throw), or **çay** (river) and **çay** (tea).', 'Omonimlərin yazılışı və tələffüzü eynidir, lakin mənaları fərqlidir. Onlar çox vaxt qısa olur və müxtəlif nitq hissələrinə aid ola bilər. İki məna eyni nitq hissəsinə də aid ola bilər. **at** (heyvan) və **at** (atma əmri), yaxud **çay** (axar su) və **çay** (içki) sözlərini müqayisə edin.'],
  ['Nitq hissələri · Parts of speech', 'Nitq hissələri'],
  ['> **Compare the exact senses.** For example, **qol** can mean an arm or a branch of a river, which are related by shape. **qol** can also mean a football goal. The list below is a practice bank of contrasting senses. Use the context to decide whether the senses are related.', '> **Konkret mənaları müqayisə edin.** Məsələn, **qol** bədən üzvü və ya çayın qolu mənasında işlənə bilər; bu mənalar forma baxımından əlaqəlidir. **qol** futbolda vurulan qol mənasında da işlənə bilər. Aşağıdakı siyahı fərqli mənaları məşq etmək üçündür. Mənaların əlaqəli olub-olmadığını kontekstə görə müəyyənləşdirin.'],
  ['### Meaning pairs from the notes', '### Qeydlərdən məna cütləri'],
  ['**Sinonimlər** are words with the same or similar meanings. The glosses show a shared meaning or theme. Check which word fits the sentence.', '**Sinonimlər** eyni və ya yaxın mənalı sözlərdir. İzahlar ortaq mənanı və ya mövzunu göstərir. Hansı sözün cümləyə uyğun gəldiyini yoxlayın.'],
  ['**Antonimlər** are words with opposite meanings (*əks mənalı sözlər*). Compare them on the same scale or in the same situation, as in **qısa-uzun** (short–long).', '**Antonimlər** əks mənalı sözlərdir. Onları eyni ölçüdə və ya vəziyyətdə müqayisə edin: **qısa-uzun**.'],
  ['Sinonimlər · Synonym bank', 'Sinonimlər · Sinonimlər siyahısı'],
  ['Antonimlər · Contrasting words', 'Antonimlər · Əks mənalı sözlər'],
  ['Fixed expressions are established groups of words. Their meaning often becomes clear when you read the expression as a whole.', 'Frazeoloji birləşmələr sabit söz qruplarıdır. Onların mənası çox vaxt ifadəni bütöv oxuduqda aydınlaşır.'],
  ['Yadda saxla · Exam terminology', 'Yadda saxla · İmtahan terminləri'],
  ['In the exam convention used in these notes, look for another fixed expression if asked for a phraseological synonym or antonym. A plain equivalent, such as **incitmək** (to hurt or offend), can explain the meaning of **Qəlbinə dəymək**. This equivalent may be called an *analoq* or *qarşılığı*.', 'Bu qeydlərdə istifadə edilən imtahan qaydasına görə frazeoloji sinonim və ya antonim soruşulduqda başqa bir sabit ifadə axtarın. **incitmək** kimi adi söz **Qəlbinə dəymək** ifadəsinin mənasını izah edə bilər. Bu söz *analoq* və ya *qarşılığı* adlandırıla bilər.'],
  ['Omonim frazeoloji birləşmələr · Fixed expressions with different meanings', 'Omonim frazeoloji birləşmələr · Fərqli mənalı sabit ifadələr'],
  ['Ən çox rast gələn frazeoloji birləşmələr · Common fixed expressions', 'Ən çox rast gələn frazeoloji birləşmələr'],
  ['### Compare expressions and their equivalents', '### İfadələri və qarşılıqlarını müqayisə edin'],
  ["Choose the word that fits a person's behaviour in the passage. **Əliaçıq** describes generosity, while **acgöz** describes greed.", 'Mətndə insanın davranışına uyğun sözü seçin. **Əliaçıq** səxavəti, **acgöz** isə tamahkarlığı bildirir.'],
  ['Paronyms look or sound similar but have different meanings. Compare the letters that change and practise choosing the word that fits the sentence.', 'Paronimlər yazılışca və ya səslənişcə oxşar, mənaca isə fərqli sözlərdir. Dəyişən hərfləri müqayisə edin və cümləyə uyğun sözü seçməyi məşq edin.'],
  ['Ümumişlək sözlər · Common vocabulary', 'Ümumişlək sözlər'],
  ['**Ümumişlək** vocabulary includes words used widely, such as **Od, su, hava, azad, kitab, qələm** (fire, water, air, free, book, pen).', '**Ümumişlək** sözlər geniş işlənən sözlərdir, məsələn: **Od, su, hava, azad, kitab, qələm**.'],
  ['The notes group vocabulary with more limited use under **Ümumişlək olmayan**. They list **dialekt** (dialect words), **ixtisas (terminlər)** (specialist terms), **yeni sözlər (neologizmlər)** (new words), and **köhnəlmiş** (outdated words).', 'Qeydlərdə daha məhdud işlənən sözlər **Ümumişlək olmayan** sözlər qrupuna daxil edilir: **dialekt**, **ixtisas (terminlər)**, **yeni sözlər (neologizmlər)** və **köhnəlmiş** sözlər.'],
  ['Terminlər · Specialist terms', 'Terminlər · İxtisas sözləri'],
  ['Terms are words used in particular academic or professional fields.', 'Terminlər müəyyən elm və ya peşə sahəsində işlənən sözlərdir.'],
  ['Examples include phraseology, subject, orthoepy, plot, epithet, and flora and fauna.', 'Nümunələrə frazeologiya, mübtəda, orfoepiya, süjet, epitet, flora və fauna daxildir.'],
  ['Həm termin həm də ümumişlək sözlər · Specialist and everyday uses', 'Həm termin həm də ümumişlək sözlər'],
  ['Yeni sözlər (neologizmlər) · Newer vocabulary', 'Yeni sözlər (neologizmlər)'],
  ['Cavablar · Answers', 'Cavablar'],
  ['1. Which phrase uses **daş** figuratively, **Daş hasar** or **Daş ürək**?', '1. Hansı ifadədə **daş** məcazi mənadadır: **Daş hasar**, yoxsa **Daş ürək**?'],
  ['2. What shared idea connects **İnsanın başı** and **Dağın başı**?', '2. **İnsanın başı** və **Dağın başı** ifadələrini hansı ortaq fikir birləşdirir?'],
  ['3. Explain why **çay** (river) and **çay** (tea) are homonyms.', '3. **çay** (axar su) və **çay** (içki) sözlərinin nə üçün omonim olduğunu izah edin.'],
  ['4. Give a synonym for **sevinc** and an antonym for **qısa**.', '4. **sevinc** sözünün sinonimini və **qısa** sözünün antonimini yazın.'],
  ['5. Give the plain equivalent (*analoq*) of **qəlbinə dəymək**.', '5. **qəlbinə dəymək** ifadəsinin adi sözlə qarşılığını (*analoq*) yazın.'],
  ['6. Which word means “courtyard”, **Həyat** or **Həyət**?', '6. Hansı söz həyət mənasını verir: **Həyat**, yoxsa **Həyət**?'],
  ['7. What does **Xəbər** mean in grammar and in everyday usage?', '7. **Xəbər** sözü qrammatikada və gündəlik istifadədə nə deməkdir?'],
  ['1. **Daş ürək**, meaning a heart of stone.', '1. **Daş ürək**, yəni məcazi mənada daş kimi ürək.'],
  ['2. Both refer to the top or upper part of something.', '2. Hər ikisi bir şeyin yuxarı hissəsini bildirir.'],
  ['3. They share a spelling and pronunciation, and their meanings are separate.', '3. Yazılışları və tələffüzləri eynidir, mənaları isə fərqlidir.'],
  ['4. **fərəh** or **şadlıq**, and **uzun**, respectively.', '4. Müvafiq olaraq **fərəh** və ya **şadlıq**, həmçinin **uzun**.'],
  ['5. **incitmək**, meaning to hurt or offend.', '5. **incitmək**, yəni xətrinə dəymək.'],
  ['6. **Həyət**. **Həyat** means life.', '6. **Həyət**. **Həyat** isə yaşamaq mənasını bildirir.'],
  ['7. It means predicate in grammar and news in everyday usage.', '7. Qrammatikada cümlənin xəbəri, gündəlik istifadədə isə məlumat və ya xəbər mənasındadır.'],
  ['| Word or phrase | Other uses |', '| Söz və ya ifadə | Digər işlənmələri |'],
  ['| Həqiqi · Literal | Məcazi · Figurative |', '| Həqiqi məna | Məcazi məna |'],
  ['| Word | Examples |', '| Söz | Nümunələr |'],
  ['| Verb | Examples |', '| Feil | Nümunələr |'],
  ['| Group | Terms |', '| Qrup | Terminlər |'],
  ['| Word | Meanings in context |', '| Söz | Kontekstdə mənaları |'],
  ['| Azerbaijani | English gloss |', '| Azərbaycan dilində nümunələr | Məna və izah |'],
  ['| Expression | Meaning 1 | Meaning 2 |', '| İfadə | Birinci məna | İkinci məna |'],
  ['| Expression | Meaning in English | Related Azerbaijani wording |', '| İfadə | Məna | Azərbaycan dilində əlaqəli ifadə |'],
  ['| Expression | Related expression or plain equivalent |', '| İfadə | Əlaqəli ifadə və ya sadə qarşılığı |'],
  ['| First word | Similar-looking word |', '| Birinci söz | Oxşar yazılan söz |'],
  ['| Word | Azerbaijani definition from the notes | English gloss |', '| Söz | Qeydlərdə Azərbaycan dilində tərifi | Məna və izah |'],
  ['| Word | Specialist or contextual use | Everyday or other use |', '| Söz | İxtisas və ya kontekstdə işlənməsi | Gündəlik və ya digər işlənməsi |'],
];
for (const [from, to] of replacements) {
  if (!text.includes(from)) throw new Error(`Source text not found: ${from}`);
  text = text.replaceAll(from, to);
}
const meanings = new Map(fs.readFileSync(path.join(base, 'source-az/leksika-homonyms.tsv'), 'utf8').trim().split('\n').map(line => line.split('|')));
const first = text.indexOf('<a id="homonyms"></a>'), last = text.indexOf('<a id="relations"></a>');
if (first < 0 || last <= first) throw Error('Homonym section was not found.');
const found = new Set();
const section = text.slice(first, last).split('\n').map(line => {
  const cells = line.split('|');
  if (cells.length !== 4) return line;
  const match = cells[1].trim().match(/^\*\*(.+)\*\*$/);
  if (!match || !meanings.has(match[1])) return line;
  found.add(match[1]);
  return `| ${cells[1].trim()} | ${meanings.get(match[1])} |`;
}).join('\n');
if (found.size !== meanings.size) throw Error(`Expected ${meanings.size} homonym rows; found ${found.size}.`);
text = text.slice(0, first) + section + text.slice(last);
const relations = new Map(fs.readFileSync(path.join(base, 'source-az/leksika-relations.tsv'), 'utf8').trim().split('\n').map(line => line.split('|')));
const relationsStart = text.indexOf('<a id="relations"></a>'), relationsEnd = text.indexOf('<a id="idioms"></a>');
const foundRelations = new Set();
const relationSection = text.slice(relationsStart, relationsEnd).split('\n').map(line => {
  const cells = line.split('|');
  if (cells.length !== 4) return line;
  const key = cells[1].trim();
  if (!relations.has(key)) return line;
  foundRelations.add(key);
  return `| ${key} | ${relations.get(key)} |`;
}).join('\n');
if (foundRelations.size !== relations.size) throw Error(`Expected ${relations.size} relation rows; found ${foundRelations.size}.`);
text = text.slice(0, relationsStart) + relationSection + text.slice(relationsEnd);
const traits = new Map(fs.readFileSync(path.join(base, 'source-az/leksika-traits.tsv'), 'utf8').trim().split('\n').map(line => line.split('|')));
const traitsStart = text.indexOf('<a id="traits"></a>'), traitsEnd = text.indexOf('<a id="paronyms"></a>');
const foundTraits = new Set();
const traitsSection = text.slice(traitsStart, traitsEnd).split('\n').map(line => {
  const cells = line.split('|');
  if (cells.length !== 4) return line;
  const match = cells[1].trim().match(/^\*\*(.+)\*\*$/);
  if (!match || !traits.has(match[1])) return line;
  foundTraits.add(match[1]);
  return `| ${cells[1].trim()} | ${traits.get(match[1])} |`;
}).join('\n');
if (foundTraits.size !== traits.size) throw Error(`Expected ${traits.size} trait rows; found ${foundTraits.size}.`);
text = text.slice(0, traitsStart) + traitsSection + text.slice(traitsEnd);
const idioms = new Map(fs.readFileSync(path.join(base, 'source-az/leksika-idiom-glosses.tsv'), 'utf8').trim().split('\n').map(line => line.split('|')));
const idiomsStart = text.indexOf('<a id="idioms"></a>'), idiomsEnd = text.indexOf('<a id="traits"></a>');
const foundIdioms = new Set();
const idiomSection = text.slice(idiomsStart, idiomsEnd).split('\n').map(line => {
  const cells = line.split('|');
  if (cells.length !== 5) return line;
  const meaning = cells[2].trim();
  if (!idioms.has(meaning)) return line;
  foundIdioms.add(meaning);
  return `| ${cells[1].trim()} | ${idioms.get(meaning)} | ${cells[3].trim()} |`;
}).join('\n');
if (foundIdioms.size !== idioms.size) throw Error(`Expected ${idioms.size} idiom meanings; found ${foundIdioms.size}.`);
text = text.slice(0, idiomsStart) + idiomSection + text.slice(idiomsEnd);
const tableTranslations = require('./leksika-table-translations.cjs');
let tableIndex = -1, rowIndex = -1;
const seenRows = new Set();
text = text.split('\n').map(line => {
  if (/^\|\s*:?-{1,}/.test(line)) { tableIndex++; rowIndex = 0; return line; }
  if (!line.startsWith('|') || rowIndex < 0) { rowIndex = -1; return line; }
  const row = rowIndex++;
  const replacement = tableTranslations[tableIndex]?.[row];
  if (!replacement) return line;
  const cells = line.split('|');
  if (cells.length !== replacement.length + 2) throw Error(`Unexpected table ${tableIndex}, row ${row}.`);
  for (let i = 0; i < replacement.length; i++) if (replacement[i] !== null) cells[i + 1] = ` ${replacement[i]} `;
  seenRows.add(`${tableIndex}:${row}`);
  return cells.join('|');
}).join('\n');
for (const [table, rows] of Object.entries(tableTranslations)) for (let row = 0; row < rows.length; row++) if (!seenRows.has(`${table}:${row}`)) throw Error(`Missing table ${table}, row ${row}.`);
fs.writeFileSync(path.join(base, 'source-az/leksika.md'), text, 'utf8');
console.log('Prepared the Azerbaijani Leksika translation.');
