# THEMITEUS PREP — Computer Science Revision Notes

Cambridge IGCSE Computer Science (0478) • 2026–2028 syllabus • Complete revision notes: Topics 1–10.

Paper 1: Topics 1–6. Paper 2: Topics 7–10. Numbering is continuous within each Topic. Definitions and explanations are concise original sentences; highlighted tables identify exam-relevant factors, advantages, disadvantages and features. All worked examples and diagrams are original. Subdivisions within Topics 7, 9 and 10 are editorial study headings. See the separate Change Log for sources and scope.

## Contents

- Topic 1. Data representation
  - Subtopic 1.1 Number systems
  - Subtopic 1.2 Text, sound and images
  - Subtopic 1.3 Data storage and compression
- Topic 2. Data transmission
  - Subtopic 2.1 Types and methods of data transmission
  - Subtopic 2.2 Methods of error detection
  - Subtopic 2.3 Encryption
- Topic 3. Hardware
  - Subtopic 3.1 Computer architecture
  - Subtopic 3.2 Input and output devices
  - Subtopic 3.3 Data storage
  - Subtopic 3.4 Network hardware
- Topic 4. Software
  - Subtopic 4.1 Types of software and interrupts
  - Subtopic 4.2 Programming languages, translators and IDEs
- Topic 5. The internet and its uses
  - Subtopic 5.1 Internet and World Wide Web
  - Subtopic 5.2 Digital currency
  - Subtopic 5.3 Cyber security
- Topic 6. Automated and emerging technologies
  - Subtopic 6.1 Automated systems
  - Subtopic 6.2 Robotics
  - Subtopic 6.3 Artificial intelligence
- Topic 7. Algorithm design and problem-solving
  - Subtopic 7.1 Program development life cycle and decomposition
  - Subtopic 7.2 Standard algorithms
  - Subtopic 7.3 Validation, verification, testing and trace tables
- Topic 8. Programming
  - Subtopic 8.1 Programming concepts
  - Subtopic 8.2 Arrays
  - Subtopic 8.3 File handling
  - Exam practice: Integrated scenario (Topics 7–8)
- Topic 9. Databases
  - Subtopic 9.1 Single-table databases and data types
  - Subtopic 9.2 SQL queries
- Topic 10. Boolean logic
  - Subtopic 10.1 Logic gates and truth tables
  - Subtopic 10.2 Logic circuits, expressions and problem statements

## Exam technique

**Paper 1:** use precise technical terms and explain each mechanism in context. **Paper 2:** trace the algorithm, use the stated data types, label diagram inputs and outputs, and follow Cambridge pseudocode syntax. Use the required answer format; the 15-mark scenario permits pseudocode, Python, Visual Basic or Java.

Source: supplied Cambridge IGCSE Computer Science 0478 syllabus (2026–2028), version 6.

# Topic 1. Data representation

## Subtopic 1.1 Number systems

### Definitions

1. **Binary** - A base-two number system using the digits 0 and 1.

2. **Denary** - A base-ten number system using the digits 0 to 9.

3. **Hexadecimal** - A base-sixteen number system using digits 0–9 and letters A–F to represent values 10–15.

4. **Bit** - A single binary digit, either 0 or 1.

5. **Analogue data** - Data that varies continuously and can take any value within a range.

6. **Digital data** - Data represented using discrete values; computers represent it in binary.

7. **Register** - A small, fast storage location inside the CPU that temporarily holds data, instructions or addresses.

8. **Logic gate** - An electronic circuit that performs a Boolean operation on binary inputs to produce a binary output.

9. **Overflow** - An error that occurs when a calculation produces a value outside the range that can be represented using the available bits.

10. **Logical binary shift** - A movement of the bits in a fixed-width register left or right, discarding bits shifted out and filling empty positions with zero.

11. **Two’s complement** - A method of representing signed binary integers in which the most significant bit has a negative place value.

### Key Statements and Exam Practice

12. **Why computers use binary** - Electronic circuits have two distinct states, represented by 0 and 1. Data and instructions are stored and processed in binary; logic gates process bits and registers temporarily store them.

13. **Place value and position** - A positional number system uses a base b. Starting at the rightmost digit, position 0 has weight b⁰ = 1, position 1 has weight b¹ = b, position 2 has weight b², and so on. Each move one position left multiplies the weight by the base. Each move right divides it by the base. For any nonzero base, b⁰ = b¹ ÷ b = 1. The first (rightmost) place must therefore have weight 1, whether the base is 2, 10 or 16.

    > **Place value = bᵖ**  
    > Place value = base raised to the position number, counting from zero at the right.

    ![Why the positional weights grow by the base in binary, denary and hexadecimal.](cs_diagrams/base_weights.png)
    *Why the positional weights grow by the base in binary, denary and hexadecimal.*

14. **Binary place-value grid** - In an unsigned 8-bit number, weights from left to right are 128, 64, 32, 16, 8, 4, 2, 1. The rightmost bit is the least significant bit (LSB); the leftmost bit is the most significant bit (MSB). For 16 bits the additional weights, from left to right, are 32768, 16384, 8192, 4096, 2048, 1024, 512, 256 (2¹⁵ down to 2⁸), followed by the eight original weights. Leading zeros do not change the value.

15. **Binary to denary (fastest for short numbers)** - Write the binary weights beneath the bits, then add only the weights whose bits are 1. Ignore zero bits. Example: 10101101 = 128 + 32 + 8 + 4 + 1 = 173. For longer numbers, an alternative is to read left to right, repeatedly doubling the running total and adding the next bit. Example: 1011 gives running totals 1, 2, 5, 11.

    ![Binary to denary: position, power, digit and contribution are aligned; only the five nonzero contributions are added.](cs_diagrams/binary_weights.png)
    *Binary to denary: position, power, digit and contribution are aligned; only the five nonzero contributions are added.*

16. **Denary to binary (fast place-value method)** - Start with the largest weight not exceeding the number (or the leftmost weight of the required bit width). Write 1 and subtract that weight if it fits; otherwise write 0. Continue through every lower weight down to 1. Example: 173 = 128 + 32 + 8 + 4 + 1, so its 8-bit representation is 10101101. For zero, write all zero bits.

    ![Denary to binary: decide each bit by comparing the remaining value with its column weight.](cs_diagrams/denary_binary_fast.png)
    *Denary to binary: decide each bit by comparing the remaining value with its column weight.*

17. **Denary to binary (alternative division method)** - Divide by 2 repeatedly and record the remainder (0 or 1) at each step, stopping when the quotient is zero. Read the remainders from bottom to top. Add leading zeros if a specific bit width is requested. This works for any nonnegative integer and is useful when no place-value grid is available.

    ![Repeated division by 2 for 173; the upward arrow shows the correct reading order.](cs_diagrams/denary_binary_div.png)
    *Repeated division by 2 for 173; the upward arrow shows the correct reading order.*

18. **Hexadecimal digit reference** - Each hexadecimal digit represents exactly four binary bits because 16 = 2⁴. Learn the four weights 8, 4, 2, 1 and the six letter values A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. You can reconstruct the entire table without memorising it.

    | Denary | Binary | Hex | Denary | Binary | Hex |
    | --- | --- | --- | --- | --- | --- |
    | 0 | 0000 | 0 | 8 | 1000 | 8 |
    | 1 | 0001 | 1 | 9 | 1001 | 9 |
    | 2 | 0010 | 2 | 10 | 1010 | A |
    | 3 | 0011 | 3 | 11 | 1011 | B |
    | 4 | 0100 | 4 | 12 | 1100 | C |
    | 5 | 0101 | 5 | 13 | 1101 | D |
    | 6 | 0110 | 6 | 14 | 1110 | E |
    | 7 | 0111 | 7 | 15 | 1111 | F |

19. **Binary to hexadecimal (fast four-bit grouping)** - Starting at the right, split the binary number into groups of four bits. Add zeros only to the left if the first group is incomplete. Convert each group separately using weights 8, 4, 2, 1, then write the corresponding hex digit. Converting via denary also works, but is usually slower. Example: 10101101 = 1010 1101 = AD. Example with padding: 110101 = 0011 0101 = 35.

    ![Binary to hexadecimal: two independent groups become A and D.](cs_diagrams/binary_hex_fast.png)
    *Binary to hexadecimal: two independent groups become A and D.*

20. **Hexadecimal to binary (fast four-bit expansion)** - Convert each hex digit independently to its four-bit binary equivalent, then join the groups in their original order. Keep internal zeros: 3F = 0011 1111; 20 = 0010 0000 (or 100000 without leading zeros). Use the required bit width; add or remove only leading zeros when appropriate.

    ![Hexadecimal to binary: expand each digit to four bits, including zeros.](cs_diagrams/hex_binary_fast.png)
    *Hexadecimal to binary: expand each digit to four bits, including zeros.*

21. **Hexadecimal to denary (fast positional method)** - Write powers of 16 from the right: 16⁰ = 1, 16¹ = 16, 16² = 256 and 16³ = 4096. Replace letters with decimal values, multiply each digit by its corresponding weight and add. For two-digit hex, simply multiply the first digit by 16 and add the last digit: AD = 10 × 16 + 13 = 173.

    ![A three-digit example: BF6 = 11 × 256 + 15 × 16 + 6 = 3062.](cs_diagrams/hex_den_fast.png)
    *A three-digit example: BF6 = 11 × 256 + 15 × 16 + 6 = 3062.*

22. **Denary to hexadecimal (fast quotient-and-remainder method)** - For a value from 0 to 255, divide by 16 once: the quotient is the first hex digit, and the remainder is the final hex digit. Omit a leading zero unless two digits are required. Convert values 10–15 into A–F. Example: 173 = 10 × 16 + 13, so AD. For a larger value, repeatedly divide by 16 until the quotient reaches zero, then read the remainders from bottom to top. Alternatively, subtract the largest multiples of powers of 16: 3062 − (11 × 256) = 246; 246 − (15 × 16) = 6; the digits are B, F, 6.

    ![Denary to hexadecimal: one division for 173, then repeated division for 3062.](cs_diagrams/den_hex_fast.png)
    *Denary to hexadecimal: one division for 173, then repeated division for 3062.*

23. **Choose the fastest method in the exam** - Work directly between the given bases. For binary and hex, four-bit groups are quicker than going through denary. For conversions involving denary, use place values or quotient and remainder. These are recommended mental and written methods, not a requirement to use one particular method.

    | Conversion | Recommended method | Check |
    | --- | --- | --- |
    | Binary → denary | Add the weights of 1 bits | 10101101 → 173 |
    | Denary → binary | Subtract fitting powers of 2 | 173 → 10101101 |
    | Binary → hex | Group four bits from the right | 10101101 → AD |
    | Hex → binary | Expand each digit to four bits | AD → 10101101 |
    | Hex → denary | Multiply by powers of 16 and add | AD → 173 |
    | Denary → hex | Divide by 16; use remainders | 173 → AD |

24. **Exam checks and 16-bit practice** - A 4-bit group is one hex digit; 8 bits are two hex digits and 16 bits are four hex digits. For 1000, 1000 = 512 + 256 + 128 + 64 + 32 + 8 = 0000 0011 1110 1000 = 03E8; E = 14. If no fixed width is requested, 3E8 and 03E8 represent the same number. Always distinguish bases, use only digits valid in that base, and preserve required leading zeros. Check answers by converting back.

25. **Uses of hexadecimal** - MAC addresses, IPv6 addresses, colour codes and machine-code/error diagnostics. Its shorter representation makes long binary values easier for humans to read, enter and check; it does not change the underlying stored bits.

26. **Binary addition** - Work from right to left, carrying 1 to the next column when the sum is 2 or 3. 0+0=0, 0+1=1, 1+1=10, 1+1+1=11. Example: 01101100 + 00101011 = 10010111 (108 + 43 = 151).

    ![An original column addition with carry and overflow example.](cs_diagrams/binary_add.png)
    *An original column addition with carry and overflow example.*

27. **Unsigned range** - The maximum unsigned number stored in n bits is 2ⁿ − 1; 8 bits can hold 0–255. Adding 200 and 100 needs 9 bits (300); in 8 bits only the low 8 bits remain, so overflow occurs.

    > **Maximum unsigned value = 2ⁿ − 1**  
    > Maximum value = two raised to the number of bits minus one.

28. **Logical shifts** - A left shift by n positions multiplies an unsigned value by 2ⁿ if no nonzero bits are lost; a right shift divides by 2ⁿ, discarding any remainder. Always show the same number of bits.

    ![Two logical shifts on the same 8-bit value; zeros enter and bits leave.](cs_diagrams/shifts.png)
    *Two logical shifts on the same 8-bit value; zeros enter and bits leave.*

29. **Signed values** - With 8-bit two’s complement the weights are −128, 64, 32, 16, 8, 4, 2, 1. Range: −128 to +127. For a negative number write its positive magnitude in 8 bits, invert every bit and add 1. Example −25: 00011001 → 11100110 → 11100111.

    > **Signed range = −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1**  
    > Minimum = negative two to the power (bits − 1); maximum = two to that power minus one.

30. **Decode two’s complement** - Add the signed place values. 11100111 = −128 + 64 + 32 + 4 + 2 + 1 = −25. A leading 1 indicates a negative value; do not remove the sign bit.

    ![Worked signed-place-value conversion.](cs_diagrams/twos_complement.png)
    *Worked signed-place-value conversion.*

## Subtopic 1.2 Text, sound and images

### Definitions

31. **Character set** - A set of characters with a unique numeric code assigned to each character so it can be represented in binary.

32. **ASCII** - A character coding standard for basic Latin letters, digits, punctuation and control characters, using 7 bits in standard ASCII.

33. **Unicode** - A character coding standard that covers a much wider range of characters and symbols, including different languages and emojis.

34. **Sample rate** - The number of sound samples taken per second, measured in hertz.

35. **Sample resolution** - The number of bits used to store the amplitude of each sound sample.

36. **Pixel** - The smallest picture element of a bitmap image.

37. **Image resolution** - The image dimensions expressed as the number of pixels across and down.

38. **Colour depth** - The number of bits used to represent the colour of each pixel.

### Key Statements and Exam Practice

39. **Text representation** - Each character is mapped to a numeric code which is stored in binary. Standard ASCII has 128 codes; Unicode supports many more symbols and may require more bits per character depending on the encoding. Do not claim every Unicode character is always 16 bits.

40. **Features of ASCII and Unicode**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **ASCII** | Standard ASCII uses 7 bits for 128 codes; an extended 8-bit set can represent 256 codes. |
    | **Unicode** | Supports a much wider range of characters, languages and symbols; the number of bits depends on the encoding. |
    | **Purpose** | Both assign character code values that can be stored in binary; Unicode can represent characters not in ASCII. |

41. **Sound conversion** - A microphone changes sound into an analogue electrical signal. An ADC samples its amplitude at regular intervals, quantises each sample and represents it in binary. A DAC converts the digital samples into an analogue signal for playback.

    ![An analogue wave, equally spaced samples and discrete quantisation levels.](cs_diagrams/sampling.png)
    *An analogue wave, equally spaced samples and discrete quantisation levels.*

42. **Factors affecting sound quality and file size**

    | Factor | Exam-relevant point |
    | --- | --- |
    | **Sample rate** | More samples per second represent changes in the waveform more accurately and increase file size. |
    | **Sample resolution** | More bits per sample allow more amplitude levels, improving accuracy and increasing file size. |

    > **Amplitude levels = 2ᵇ**  
    > Number of available sample levels = two to the power of the sample resolution in bits.

43. **Bitmap representation** - The image is stored as an array of pixels. A binary code records each pixel's colour using its colour depth; metadata may store width, height and other information.

    ![A grid of pixels and a two-bit colour palette.](cs_diagrams/pixels.png)
    *A grid of pixels and a two-bit colour palette.*

44. **Factors affecting image quality and file size**

    | Factor | Exam-relevant point |
    | --- | --- |
    | **Image resolution** | More pixels allow finer detail, increasing file size. |
    | **Colour depth** | More bits per pixel allow more colours, increasing file size. |

    > **Possible colours = 2ᵇ**  
    > Number of possible colours = two to the power of the colour depth in bits.

## Subtopic 1.3 Data storage and compression

### Definitions

45. **Nibble** - A group of four bits.

46. **Byte** - A group of eight bits.

47. **Data compression** - Reducing the size of a file so it requires less storage space or transmission capacity.

48. **Lossy compression** - A method of reducing file size by permanently removing some original data, so the original cannot be fully reconstructed.

49. **Lossless compression** - A method of reducing file size while allowing the original data to be reconstructed exactly.

50. **Run-length encoding (RLE)** - A lossless method that replaces consecutive repetitions of a value with the value and a count.

### Key Statements and Exam Practice

51. **Binary storage units** - Use 1024, not 1000, for the syllabus calculations. Convert bits to bytes by dividing by 8. Convert bytes to KiB by dividing by 1024 and repeat for larger units.

    | Unit | Equivalent |
    | --- | --- |
    | 1 KiB | 1024 bytes |
    | 1 MiB | 1024 KiB |
    | 1 GiB | 1024 MiB |
    | 1 TiB | 1024 GiB |
    | 1 PiB | 1024 TiB |
    | 1 EiB | 1024 PiB |

52. **Uncompressed image file size** - Multiply pixel dimensions by colour depth. Ignore metadata unless the question supplies it. Example 400 × 300 × 8 = 960 000 bits = 120 000 bytes = 117.1875 KiB.

    > **Image bits = width × height × colour depth**  
    > Image file size in bits = number of pixels across × number down × bits per pixel.

53. **Uncompressed sound file size** - Multiply sample rate by sample resolution and duration in seconds, and channels if given. Example 8000 samples/s × 8 bits × 10 s = 640 000 bits (80 000 bytes for mono).

    > **Sound bits = sample rate × sample resolution × seconds × channels**  
    > File size in bits = samples per second × bits per sample × time in seconds × number of channels.

54. **Advantages of data compression**

    | Advantage | Exam-relevant point |
    | --- | --- |
    | **Storage** | Files require less storage space. |
    | **Bandwidth** | Less data must be transmitted. |
    | **Transfer time** | Smaller files transfer faster at the same data rate. |

55. **Lossy examples** - Lossy compression can reduce image resolution or colour depth, or reduce sound sample rate or sample resolution. Use it when some loss of quality is acceptable; repeated compression may reduce quality further.

56. **Lossless examples** - Use lossless compression for text or programs because every character must be restored correctly. Run-length encoding replaces repeated consecutive values with a value and count; it may increase file size if values rarely repeat.

    ![Original worked RLE example with explicit count and value pairs.](cs_diagrams/rle.png)
    *Original worked RLE example with explicit count and value pairs.*

57. **Run-length encoding operation** - Identify consecutive repeated values, count the length of each run and store each count with its value. During decompression, repeat each value the specified number of times. It is lossless because the original sequence can be exactly reconstructed.

# Topic 2. Data transmission

## Subtopic 2.1 Types and methods of data transmission

### Definitions

1. **Packet** - A small unit of data formed by dividing a larger message for transmission across a network.

2. **Header** - The part of a packet containing control information such as source address, destination address and sequence number.

3. **Payload** - The actual portion of the message carried by a packet.

4. **Trailer** - The final part of a packet, which may contain error-detection information and an end marker.

5. **Packet switching** - A transmission method in which a message is divided into packets that are routed independently and reassembled at the destination.

6. **Serial transmission** - Sending bits sequentially, one at a time over a single transmission channel.

7. **Parallel transmission** - Sending multiple bits simultaneously over multiple channels.

8. **Simplex** - Transmission in one direction only.

9. **Half-duplex** - Transmission in both directions, but in only one direction at a particular time.

10. **Full-duplex** - Transmission in both directions simultaneously.

11. **Universal Serial Bus (USB)** - A standard interface for connecting peripheral devices and transferring data serially; it can also supply power.

### Key Statements and Exam Practice

12. **Packet fields and routing** - The message is split into packets, each with a header, payload and trailer. The header contains source/destination addresses and a sequence number; the trailer contains error-check data. Routers select efficient paths and forward packets. The receiver reorders them using sequence numbers and requests missing or corrupted packets again.

    ![Packet layout showing header, payload and trailer.](cs_diagrams/packet.png)
    *Packet layout showing header, payload and trailer.*

    ![Different packet paths through routers, out-of-order arrival and reassembly.](cs_diagrams/routing.png)
    *Different packet paths through routers, out-of-order arrival and reassembly.*

13. **Serial versus parallel** - Serial transmission sends bits one after another along one channel, reducing skew and crosstalk and making longer distances practical. Parallel transmission sends several bits simultaneously along separate channels; it is more susceptible to timing differences and interference. It is commonly used over short distances.

    ![One serial channel compared with four parallel channels.](cs_diagrams/serial_parallel.png)
    *One serial channel compared with four parallel channels.*

14. **Direction methods** - Simplex is one-way transmission, such as a broadcast. Half-duplex allows both directions but only one at a time, as with push-to-talk radios. Full-duplex allows simultaneous two-way transfer, as in a telephone call.

    ![Arrows show one-way, alternating two-way and simultaneous two-way links.](cs_diagrams/duplex.png)
    *Arrows show one-way, alternating two-way and simultaneous two-way links.*

15. **Advantages and disadvantages of USB**

    | Aspect | Exam-relevant point |
    | --- | --- |
    | **Advantage — standard connection** | Compatible devices connect easily. |
    | **Advantage — plug and play** | Devices can be detected and configured automatically. |
    | **Advantage — power** | Can supply power to peripherals. |
    | **Disadvantage — compatibility** | Different connectors may need adapters. |
    | **Disadvantage — cable and speed limits** | Length, speed and power depend on version; devices may share bandwidth. |

## Subtopic 2.2 Methods of error detection

### Definitions

16. **Transmission error** - Data that is changed, lost or added during transfer, for example due to interference.

17. **Parity bit** - An additional bit set so the number of 1s in a data unit is odd or even as agreed.

18. **Parity block** - A block of data with row and column parity values, used to detect and sometimes locate an erroneous bit.

19. **Checksum** - A calculated value derived from data, transmitted with it and recalculated at the receiver to detect differences.

20. **Echo check** - An error-detection method in which the receiver returns the received data to the sender for comparison with the original.

21. **Check digit** - A digit calculated from the other digits of a code to check whether the code has been entered correctly.

22. **Automatic repeat query (ARQ)** - An error-control method using acknowledgements and a timeout to request or trigger retransmission of data when receipt is not confirmed.

### Key Statements and Exam Practice

23. **Parity calculation** - Count the 1s and set the parity bit to make the total odd or even as agreed. For 1011001, even parity requires 0 and odd parity requires 1. The receiver counts the 1s again; incorrect parity indicates an error.

24. **Parity limitation** - Single parity detects an odd number of flipped bits but may miss an even number. A parity block checks rows and columns; the intersection of a failing row and column can identify a single erroneous bit.

    ![Original even parity block and single-bit error location.](cs_diagrams/parity.png)
    *Original even parity block and single-bit error location.*

25. **Checksum process** - The sender calculates a checksum and transmits it with the data. The receiver recalculates the checksum using the same method and compares the two values. A difference indicates an error and may trigger retransmission; a match does not guarantee error-free data.

    ![Sender and receiver checksum comparison.](cs_diagrams/checksum.png)
    *Sender and receiver checksum comparison.*

26. **Echo check process** - The receiver returns the received data to the sender, which compares it with the original. If they differ, the data is resent. The return transmission uses extra time and can itself contain errors.

27. **Check digit process** - The system calculates a check digit from the other digits using an agreed algorithm and compares it with the entered check digit. A mismatch means the code is rejected. Examples are ISBNs and barcodes; some errors can go undetected.

28. **ARQ process** - The receiver checks each data block and acknowledges successful receipt. An error causes a negative acknowledgement; if this is received or the acknowledgement times out, the sender resends the block. Repetition continues until receipt is confirmed or the retry limit is reached.

    ![Sequence diagram showing negative acknowledgement, retransmission and timeout alternative.](cs_diagrams/arq.png)
    *Sequence diagram showing negative acknowledgement, retransmission and timeout alternative.*

## Subtopic 2.3 Encryption

### Definitions

29. **Encryption** - Transforming readable data into an unreadable form using an encryption algorithm and key to prevent unauthorised understanding.

30. **Plaintext** - Original readable information before encryption.

31. **Ciphertext** - The unreadable encrypted representation of the original data.

32. **Decryption** - Using an appropriate key and algorithm to recover readable data from ciphertext.

33. **Symmetric encryption** - Encryption in which the same secret key is used to encrypt and decrypt data.

34. **Asymmetric encryption** - Encryption using a mathematically related public and private key pair; for confidentiality the recipient's public key encrypts and the recipient's private key decrypts.

### Key Statements and Exam Practice

35. **Why encrypt?** - Encryption protects stored and transmitted data by making it unreadable to anyone without the appropriate decryption key. It does not prevent data interception, deletion or transmission errors.

    ![Both authorised endpoints use the same secret key.](cs_diagrams/symmetric.png)
    *Both authorised endpoints use the same secret key.*

    ![Recipient public key encrypts, matching private key decrypts.](cs_diagrams/asymmetric.png)
    *Recipient public key encrypts, matching private key decrypts.*

36. **Comparison** - Symmetric encryption uses one shared secret key and is usually faster for large amounts of data; the key must be exchanged securely. Asymmetric encryption uses a key pair so the private key need not be shared, but requires more computation.

# Topic 3. Hardware

## Subtopic 3.1 Computer architecture

### Definitions

1. **Hardware** - The physical components of a computer system.

2. **Central processing unit (CPU)** - The component that fetches, decodes and executes program instructions and processes data.

3. **Microprocessor** - A CPU implemented as an integrated circuit on a single chip.

4. **Von Neumann architecture** - A stored-program computer architecture in which data and instructions share main memory.

5. **Arithmetic logic unit (ALU)** - The CPU unit that performs arithmetic calculations and logical operations.

6. **Control unit (CU)** - The CPU unit that decodes instructions and sends control signals to coordinate their execution.

7. **Program counter (PC)** - A register that holds the memory address of the next instruction to be fetched.

8. **Memory address register (MAR)** - A register holding the address of the memory location being accessed.

9. **Memory data register (MDR)** - A register temporarily holding data or instructions being transferred to or from main memory.

10. **Current instruction register (CIR)** - A register holding the instruction currently being decoded or executed.

11. **Accumulator (ACC)** - A register that holds intermediate or final results from arithmetic and logic operations.

12. **Address bus** - A set of signal lines carrying memory addresses from the CPU to memory or other addressed components.

13. **Data bus** - A set of signal lines carrying data and instructions between the CPU, memory and other components, generally in both directions.

14. **Control bus** - A set of signal lines carrying control and timing signals, such as read and write requests, between components.

15. **Fetch–decode–execute cycle (FDE)** - The repeated process by which a CPU retrieves an instruction, determines its meaning and carries it out.

16. **Core** - An independent processing unit within a CPU that can execute instructions.

17. **Clock speed** - The number of clock pulses per second, measured in hertz, that synchronise CPU operations.

18. **Cache** - Small, very fast memory in or near the CPU holding frequently or recently used data and instructions.

19. **Instruction set** - The collection of machine-code commands that a particular CPU can execute.

20. **Embedded system** - A computer system built into a larger device to perform one or more dedicated functions.

### Key Statements and Exam Practice

21. **How the Von Neumann architecture works (6-mark exam-style answer)** - Both data and instructions reside in the same main memory. The PC holds the next instruction's address, which is copied to the MAR. The address bus carries this address to RAM, and the CU issues a read signal via the control bus. RAM returns the instruction through the data bus into the MDR, from which it is copied into the CIR. The PC is incremented. The CU decodes the instruction using the instruction set and directs its execution. If required, the ALU performs the operation and stores the result in the ACC. The cycle repeats.

    ![Von Neumann architecture with correctly directed buses and labelled registers.](cs_diagrams/cpu.png)
    *Von Neumann architecture with correctly directed buses and labelled registers.*

22. **Fetch stage** - The address in the PC is copied into the MAR and sent along the address bus. The CU requests a memory read via the control bus. The instruction is transferred along the data bus to the MDR, then copied to the CIR. The PC is incremented to the next instruction.

23. **Decode stage** - The CU decodes the contents of CIR using the processor's instruction set to determine the operation and operands required.

24. **Execute stage** - The CU sends signals to carry out the instruction. If required, the ALU performs an arithmetic or logic operation and the result is stored in the accumulator or memory. A branch can change the PC. The cycle repeats.

    ![Fetch sequence, decoding and execution; PC increment shown separately.](cs_diagrams/fde.png)
    *Fetch sequence, decoding and execution; PC increment shown separately.*

25. **Factors affecting CPU performance**

    | Factor | Exam-relevant point |
    | --- | --- |
    | **Number of cores** | More cores allow more instructions or tasks to be processed simultaneously. |
    | **Clock speed** | More clock cycles per second generally allow more processing per second. |
    | **Cache size** | More frequently used instructions and data can be held in fast memory, reducing RAM accesses. |

26. **Characteristics of embedded systems**

    | Characteristic | Exam-relevant point |
    | --- | --- |
    | **Dedicated purpose** | Performs a specific or limited function. |
    | **Dedicated hardware** | Built into a larger device; typically uses a microprocessor and firmware. |
    | **Limited flexibility** | Harder to change its function than a general-purpose computer. |
    | **Examples** | Washing machine, traffic-light or microwave controller. |

## Subtopic 3.2 Input and output devices

### Definitions

27. **Input device** - Hardware used to enter data or control signals into a computer system.

28. **Output device** - Hardware that presents processed results or produces a physical action.

29. **Sensor** - An input device that measures a physical property of the environment and supplies a reading to a computer system.

30. **Actuator** - An output device that converts a control signal into physical movement or action.

31. **Analogue-to-digital converter (ADC)** - A device that converts an analogue signal into a digital representation for processing.

32. **Digital-to-analogue converter (DAC)** - A device that converts digital values into an analogue signal when required by an output device.

### Key Statements and Exam Practice

33. **Input devices — identification, operation and use** - Identify the device and link the data captured to the purpose in the question.

    | Input device | Exam-relevant point |
    | --- | --- |
    | **Barcode scanner** | Illuminates a barcode. Dark bars absorb more light and light spaces reflect more; a photoelectric sensor detects the pattern and converts it into digital data. The processor decodes the product ID. |
    | **QR code scanner** | A camera captures a two-dimensional pattern. Software locates the orientation markers, decodes the black and white modules and retrieves the encoded information, such as a URL. |
    | **Digital camera** | Light passes through a lens onto an image sensor (CCD or CMOS). Each pixel receives light; the signal is converted to digital data and stored as an image. |
    | **Keyboard** | Pressing a key completes or changes a circuit. The keyboard controller sends a code identifying the key for processing. |

34. **Input devices — audio, pointing and scanning**

    | Input device | Exam-relevant point |
    | --- | --- |
    | **Microphone** | Sound vibrates a diaphragm, generating an analogue electrical signal. An ADC converts it to digital sound samples. |
    | **Optical mouse** | An LED or laser illuminates the surface; a sensor captures successive images. The processor detects changes in position and moves the pointer. |
    | **2D scanner** | A light scans across the document. Lenses and mirrors direct reflected light to sensors; the captured image is digitised and saved as a 2D file. |
    | **3D scanner** | Laser or light scans the object from different positions. Measurements of its geometry are converted into a digital 3D model. |

35. **Barcode and QR code features**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Data capacity** | A QR code stores data in two dimensions and can hold more information; a conventional barcode uses a one-dimensional pattern. |
    | **Orientation** | QR alignment markers allow reading at different angles; traditional barcode scanners need the bars aligned with the scan. |
    | **Error tolerance** | QR codes can contain error-correction information and remain readable when partly damaged. |
    | **Stock control** | The scanned product ID retrieves its record from a database, reduces the quantity in stock, checks against a preset reorder level and triggers an order or alert if required. |

36. **How touchscreens work** - Resistive screens have two conductive layers separated by a gap. Pressure joins the layers, completes a circuit and the controller calculates the touch coordinates. Capacitive screens create an electric field; a conductive finger alters the charge/capacitance and sensors locate the touch. Infra-red screens have emitters and receivers around the edge; a finger blocks beams in the grid and the interrupted beams identify its coordinates.

    ![Cross-sectional resistive, capacitive and infra-red touch detection.](cs_diagrams/touchscreens.png)
    *Cross-sectional resistive, capacitive and infra-red touch detection.*

37. **Features, advantages and disadvantages of touchscreens**

    | Technology | Exam-relevant point |
    | --- | --- |
    | **Resistive** | Inexpensive; works with gloves or a stylus. Can wear or scratch, has poorer visibility in bright light and commonly does not support multitouch. |
    | **Capacitive** | Responsive, durable surface, good visibility and multitouch; ordinary insulating gloves may prevent detection. |
    | **Infra-red** | Works with a finger, glove or stylus and can support multitouch; dirt can block beams and the technology can be expensive. |
    | **Touchscreen use** | Both input and output in one device. No separate keyboard or mouse is needed, useful where space is limited or choices are menu-based. |

38. **Output devices — printers and actuators**

    | Output device | Exam-relevant point |
    | --- | --- |
    | **Inkjet printer** | Print head moves across paper while rollers feed it. Nozzles eject tiny droplets of ink. Colour inks are combined to produce the required colours. |
    | **Laser printer** | A laser creates an electrostatic image on a rotating drum. Toner adheres to the charged pattern, transfers to paper and is permanently fixed by heated rollers. |
    | **3D printer** | Builds a physical object from a digital model split into layers. Material is deposited or solidified layer by layer until the object is complete. |
    | **Actuator** | Receives an electrical control signal and produces a physical change, for example a motor opens a valve or a relay switches a heater. |

39. **Output devices — displays, projectors and sound**

    | Output device | Exam-relevant point |
    | --- | --- |
    | **LCD screen** | A backlight shines through liquid crystals arranged as pixels. Voltage alters their orientation and how much light passes through RGB colour filters. |
    | **LED screen** | Light-emitting diodes or LED-lit pixels produce the image. Combining red, green and blue at different intensities creates different colours. |
    | **LCD projector** | White light is separated into red, green and blue beams, modulated through LCD panels, recombined and focused by a lens onto a screen. |
    | **DLP projector** | A matrix of tiny mirrors tilts towards or away from the light path. Each mirror controls a pixel; colour is produced using RGB light or a colour wheel and projected through a lens. |
    | **Speaker** | An electrical signal causes a diaphragm to vibrate and produce sound waves. A DAC is used if an analogue signal is needed. |

40. **Inkjet printer operation** - A thermal bubble print head heats ink until a bubble forms and forces a droplet through the nozzle; the bubble collapses and the chamber refills. In a piezoelectric print head, a voltage changes the shape of a crystal, creating pressure that ejects a droplet. Paper advances between passes.

41. **Laser printer operation** - The computer sends print data to the printer buffer. A rotating drum is electrically charged; a laser changes the charge in the pattern of the image. Toner is attracted to the appropriate areas, transferred to paper and fixed by the heated fuser. The drum is cleaned for the next page.

42. **Advantages and disadvantages of printer and display types**

    | Device | Exam-relevant point |
    | --- | --- |
    | **Inkjet** | Good colour images and low initial cost; typically slow for large batches and ink can be expensive per page. |
    | **Laser** | Fast high-volume printing, high-quality text and lower cost per page for large batches; higher purchase cost and warm-up time. |
    | **LED display** | Low power, bright colours, thin design and long service life. |
    | **LCD display** | Thin, low heat and low power; backlight and colour filters are required. |

43. **Sensors — environmental measurements** - Select an appropriate sensor, name its measured quantity and explain how the readings are used.

    | Sensor | Exam-relevant point |
    | --- | --- |
    | **Temperature** | Measures temperature; compare with target temperature to switch heating or cooling. |
    | **Light** | Measures light intensity; switch lighting on in darkness and off when light is sufficient. |
    | **Humidity** | Measures water vapour in the air; adjust ventilation or humidification. |
    | **Moisture** | Measures water content in a material such as soil; activate irrigation if the soil is too dry. |
    | **pH** | Measures acidity or alkalinity; detect when a solution is outside the required pH range. |
    | **Gas** | Measures presence or concentration of a gas; issue an alert if concentration exceeds a limit. |
    | **Acoustic** | Measures sound level; detect noise above a threshold. |

44. **Sensors — movement, position and fluid measurements**

    | Sensor | Exam-relevant point |
    | --- | --- |
    | **Accelerometer** | Measures acceleration and changes in movement; detects device orientation or movement. |
    | **Infra-red** | Detects infrared radiation; can detect a person or object entering a monitored area. |
    | **Proximity** | Detects whether an object is near, or its distance; helps control automatic doors or parking systems. |
    | **Magnetic field** | Measures magnetic field strength or detects a magnet; identifies door position. |
    | **Pressure** | Measures pressure or force per unit area; detects changes in tyre pressure or pressure on a mat. |
    | **Level** | Measures the height of a liquid or other material; stops filling when the target level is reached. |
    | **Flow** | Measures the rate of movement of liquid or gas; detects flow above or below the required range. |

45. **Monitoring versus control** - In monitoring, sensors measure conditions; an ADC digitises readings if required and the processor records or displays them, or sends an alert. A control system also compares readings with preset values and sends signals to actuators to change the environment. Repeated readings provide feedback.

## Subtopic 3.3 Data storage

### Definitions

46. **Primary storage** - Memory that the CPU can access directly, including RAM and ROM.

47. **RAM** - Volatile, read-write primary memory holding programs and data currently in use.

48. **ROM** - Non-volatile primary memory that retains instructions such as firmware when power is removed and is not ordinarily modified during use.

49. **Volatile memory** - Memory that loses its contents when electrical power is removed.

50. **Non-volatile memory** - Memory that retains its contents without electrical power.

51. **Secondary storage** - Non-volatile storage used to retain data and programs long term; the CPU does not access it directly as main memory.

52. **Magnetic storage** - Non-volatile storage that records binary data by magnetising areas of a magnetic medium.

53. **Optical storage** - Non-volatile storage that uses lasers to read or write data encoded as pits and lands or equivalent optical marks.

54. **Solid-state storage** - Non-volatile electronic storage using flash memory cells on silicon chips, without moving mechanical parts.

55. **Virtual memory** - An area of secondary storage used as an extension of RAM when physical main memory is insufficient.

56. **Cloud storage** - A collection of remote servers that store data which users access over a network, usually the internet.

### Key Statements and Exam Practice

57. **Why RAM, ROM and secondary storage are required** - RAM holds the instructions, operating system components and data being used by the CPU, allowing fast access during processing. ROM retains the firmware or bootstrap instructions needed to start the computer when power is removed. Secondary storage keeps software and user files permanently so they need not be re-entered or installed at every start-up.

    ![Memory hierarchy: registers, cache, RAM, ROM and persistent storage.](cs_diagrams/memory.png)
    *Memory hierarchy: registers, cache, RAM, ROM and persistent storage.*

58. **Features of primary and secondary storage**

    | Feature | Primary storage (RAM and ROM) | Secondary storage |
    | --- | --- | --- |
    | **CPU access** | Directly accessed by CPU. | Data is transferred into main memory before CPU processing. |
    | **Purpose** | RAM holds current data/instructions; ROM holds start-up code. | Stores programs and user files long term. |
    | **Volatility** | RAM is volatile; ROM is non-volatile. | Non-volatile. |
    | **Access and capacity** | Generally faster and smaller capacity. | Generally slower and larger capacity. |
    | **Examples** | RAM, ROM. | HDD, SSD, optical discs, USB drives, SD cards. |

59. **Features of RAM and ROM**

    | Feature | RAM | ROM |
    | --- | --- | --- |
    | **Volatility** | Loses data without power. | Retains data without power. |
    | **Read/write** | Read and written during normal operation. | Normally read-only during operation. |
    | **Function** | Running programs and working data. | Firmware, BIOS or bootstrap instructions. |
    | **Capacity** | Usually larger. | Usually smaller. |

60. **How magnetic storage works — HDD** - The disk contains rotating platters coated with magnetic material and divided into concentric tracks and sectors. A motor spins the platters while the read/write arm positions its head over the required track. An electromagnet changes the magnetic orientation of tiny regions to record binary data. The read head detects the magnetic state of the regions and converts it into electrical signals representing binary values.

    ![HDD platter with track, sector, spindle and read/write head.](cs_diagrams/hdd.png)
    *HDD platter with track, sector, spindle and read/write head.*

61. **Features of magnetic storage**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Non-volatile** | Retains information without power. |
    | **Moving parts** | Platters, motor and read/write arm move; shock can damage the mechanism. |
    | **Capacity and cost** | High capacity at a relatively low cost per GB, useful for large files and servers. |
    | **Access speed** | Seek and rotational delays make access slower than SSD. |
    | **Power, noise and heat** | Motor uses power, creates noise and generates heat. |
    | **Write endurance** | Typically suited to frequent rewrites; actual lifetime depends on model and workload. |
    | **Examples** | HDD and magnetic tape (tape has sequential access). |

62. **How optical storage works — reading and writing** - An optical disc rotates while a laser is focused on a spiral track. The data is encoded as pits and lands on a reflective recording layer, or equivalent marks in writable media. A sensor detects changes in reflected light; electronics decode these changes into binary data. To write to a recordable disc, a higher-power laser changes the recording layer, creating marks that can be detected later. This is referred to as burning a disc.

    ![Illustrative optical read head, pit and land with reflected light.](cs_diagrams/optical.png)
    *Illustrative optical read head, pit and land with reflected light.*

63. **Features of optical storage**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Non-volatile** | Keeps data without electrical power. |
    | **Mechanism** | A laser reads or records a reflective layer with pits and lands or equivalent marks. |
    | **Moving parts** | Drive spins the disc and moves the optical pickup. |
    | **Portability** | Removable medium; useful for distributing or archiving files. |
    | **Cost and capacity** | Discs are inexpensive but have lower capacity than typical HDDs and SSDs. |
    | **Limitations** | Slower access, requires matching drive and is vulnerable to scratches. |
    | **Formats** | CD, DVD and Blu-ray; ROM variants are read-only, R variants recordable, RW/RE rewritable. |

64. **Differences between CD, DVD and Blu-ray**

    | Feature | CD | DVD | Blu-ray |
    | --- | --- | --- | --- |
    | **Laser** | Near-infrared, approx. 780 nm | Red, approx. 650 nm | Blue-violet, approx. 405 nm |
    | **Common capacity** | 700 MB | 4.7 GB single layer; 8.5 GB dual layer | 25 GB single layer; 50 GB dual layer |
    | **Track and recording density** | Widest spacing; lowest density. | Closer tracks and smaller marks than CD; higher density. | Smallest marks and tightest track spacing; highest density. |
    | **Uses** | Music and small files. | Video and larger files. | High-definition video and larger archives. |

    ![Comparison of optical recording density and laser wavelength (schematic, not to scale).](cs_diagrams/optical_compare.png)
    *Comparison of optical recording density and laser wavelength (schematic, not to scale).*

65. **Why DVDs and Blu-ray discs store more data** - A shorter-wavelength laser can focus onto smaller marks. The marks and spiral tracks can be placed closer together, increasing the number of bits stored on the same disc area. Multiple recording layers can increase capacity further.

66. **DVD compared with SD card** - DVD is optical, rotating in a drive and using a laser. An SD card is solid-state flash storage, with transistors and no moving parts; it is smaller, usually faster to access and available in larger capacities. Both retain data without power.

67. **How solid-state storage works — flash memory** - Flash memory stores data electronically on silicon chips containing a grid of transistor-based memory cells. NAND or NOR flash technology is used. In a floating-gate cell, an applied voltage at the control gate allows electrons to enter or leave the insulated floating gate. The stored charge changes the transistor's switching behaviour. During reading, the circuit detects that state and interprets it as binary data. The charge remains trapped when power is removed, so storage is non-volatile.

    ![Floating-gate flash memory cell: control gate, insulating layers, charge storage and channel.](cs_diagrams/flash.png)
    *Floating-gate flash memory cell: control gate, insulating layers, charge storage and channel.*

68. **Programming, reading and erasing flash memory** - Data is written (flashed) onto silicon chips using an applied voltage that traps electrons in the floating gate. In a typical single-level NAND cell, programming changes a logical 1 to 0; erasing removes the stored electrons to restore 1. A read voltage senses whether the transistor conducts without removing the stored charge. Flash is a type of electrically erasable programmable read-only memory (EEPROM); NAND is typically written in pages and erased in blocks.

    ![Single-level flash cell: erased and programmed charge states, with a read operation.](cs_diagrams/flash_states.png)
    *Single-level flash cell: erased and programmed charge states, with a read operation.*

69. **NAND and NOR flash — key features** - NAND connects memory cells in series to achieve high storage density; it is commonly used in SSDs, SD cards and USB drives. NOR connects cells in parallel for convenient random read access and is commonly used for firmware. Both store information using transistor charge states and do not need power to retain it.

70. **Features of solid-state storage**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Technology** | Silicon flash chips contain transistor cells using NAND or NOR logic arrangements. |
    | **Non-volatile** | Retained electrical charge stores data even when the power is off. |
    | **No moving parts** | No spinning disk or moving head, so storage is quieter and more resistant to impact. |
    | **Speed** | Rapid access, including random access, without mechanical seek or spin-up delays. |
    | **Size and power** | Compact, lightweight, usually uses less energy and produces less heat. |
    | **Limitations** | Typically costs more per GB than HDD; flash cells have a limited number of program/erase cycles. |
    | **Examples** | SSD, SD memory card, USB flash drive. |

71. **Selecting storage for an exam scenario** - An SSD or SD card suits portable equipment because it is compact, energy-efficient and resistant to movement. HDD storage suits large, low-cost stationary archives. Optical discs suit low-cost removable distribution when a compatible drive is available. Always give a feature and explain why it fits the scenario.

72. **Advantages and disadvantages of secondary storage technologies**

    | Technology | Exam-relevant point |
    | --- | --- |
    | **HDD** | High capacity and low cost per GB; vulnerable to shock and usually slower than SSD. |
    | **SSD** | Fast access, silent, shock-resistant; higher cost per GB and finite write endurance. |
    | **Optical** | Portable and useful for distribution; lower capacity and requires compatible drive. |

73. **Virtual memory process** - When RAM is full, the operating system allocates an area of secondary storage as virtual memory. Less-needed pages are moved from RAM to it, making space for new pages. When a moved page is needed, it is loaded back into RAM, sometimes displacing another page. Slow secondary storage makes frequent transfers reduce performance.

    ![Pages exchanged between RAM and secondary storage.](cs_diagrams/virtual_memory.png)
    *Pages exchanged between RAM and secondary storage.*

74. **Advantages and disadvantages of cloud storage**

    | Aspect | Exam-relevant point |
    | --- | --- |
    | **Advantage — remote access** | Access files from authorised devices with internet access. |
    | **Advantage — collaboration** | Users can share and edit files. |
    | **Advantage — scalability** | Increase capacity without buying local hardware. |
    | **Advantage — maintenance** | Provider may manage backups, hardware and maintenance; no extra on-site storage equipment or space is required. |
    | **Disadvantage — connectivity** | Access depends on internet and provider availability. |
    | **Disadvantage — cost** | May require subscription payments. |
    | **Disadvantage — speed** | Network latency can slow file access. |
    | **Disadvantage — privacy** | Third-party storage reduces direct control and may introduce security risks. |

    ![Local storage compared with remote storage servers accessed over a network.](cs_diagrams/cloud.png)
    *Local storage compared with remote storage servers accessed over a network.*

## Subtopic 3.4 Network hardware

### Definitions

75. **Network interface card (NIC)** - Hardware that enables a device to send and receive data over a network.

76. **MAC address** - A hardware-level identifier assigned to a network interface, generally written as hexadecimal.

77. **IP address** - A logical address assigned to a device's network interface to identify it and enable routing of packets.

78. **Static IP address** - An IP address that remains fixed until deliberately changed.

79. **Dynamic IP address** - An IP address assigned by a network that can change over time.

80. **Router** - A network device that examines destination IP addresses and forwards packets between networks towards their destination.

### Key Statements and Exam Practice

81. **MAC structure** - A typical 48-bit MAC address contains 12 hexadecimal digits in six groups of two, commonly divided into a 24-bit manufacturer identifier and a 24-bit device/interface identifier. MAC addresses are normally assigned at manufacture; some systems randomise or change them.

82. **IPv4 and IPv6** - IPv4 has 32 bits expressed as four denary octets (0–255); IPv6 has 128 bits, usually eight hexadecimal groups with zero compression possible. IPv6 supports many more addresses.

    ![Labelled MAC, IPv4 and IPv6 examples with bit lengths.](cs_diagrams/addresses.png)
    *Labelled MAC, IPv4 and IPv6 examples with bit lengths.*

83. **Router roles** - A router connects networks, examines the destination IP address from each packet header, selects an efficient route using its routing table and forwards the packet towards its destination. It may also assign local IP addresses using DHCP.

# Topic 4. Software

## Subtopic 4.1 Types of software and interrupts

### Definitions

1. **Software** - Programs and associated instructions that enable a computer to perform tasks.

2. **System software** - Software that manages computer hardware and provides services needed for other software to run.

3. **Application software** - Software that performs tasks for the user, such as word processing or web browsing.

4. **Utility software** - System software that performs maintenance or management tasks, such as backup, compression or anti-malware.

5. **Operating system (OS)** - System software that manages hardware and software resources, provides a user interface and enables applications to run.

6. **Device driver** - Software enabling an operating system to communicate with and control a specific peripheral or hardware device.

7. **Firmware** - Software stored in non-volatile memory that provides low-level control or start-up instructions for hardware.

8. **Bootloader** - Firmware code that initialises hardware and starts loading the operating system.

9. **Interrupt** - A signal from hardware or software requesting attention from the processor, which may suspend its current task to handle the event.

10. **Interrupt service routine (ISR)** - A routine executed in response to an interrupt to perform the required actions.

### Key Statements and Exam Practice

11. **System vs application examples** - Operating systems, drivers, utilities and translators support operation of the computer; word processors, spreadsheets, browsers and database applications perform user tasks.

12. **Functions of an operating system**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **File management** | Organises files and folders. |
    | **Memory management** | Allocates RAM and manages virtual memory. |
    | **Multitasking** | Shares processor time between processes. |
    | **Peripheral management** | Controls devices using drivers. |
    | **User interface** | Allows the user to interact with the system. |
    | **Security** | Manages accounts and access permissions. |
    | **Interrupt handling** | Handles interrupts according to priority. |
    | **Application platform** | Provides services for application software. |

13. **Interfaces** - GUI uses graphical elements such as menus, icons and windows; CLI accepts typed commands. These are interface types, not separate types of operating system.

14. **Start-up layers** - On start-up the firmware initialises hardware and loads the operating system from secondary storage into RAM. The OS manages resources and runs applications.

    ![Hardware, firmware, operating system and application layer relationship.](cs_diagrams/boot.png)
    *Hardware, firmware, operating system and application layer relationship.*

15. **Interrupt examples** - Hardware: key press, mouse movement or external-device signal. Software: divide-by-zero or conflicting memory access. Interrupt handling allows timely events to be serviced without continuous polling.

16. **Interrupt process** - After the current instruction, the CPU checks pending interrupts and their priorities. It saves the current register contents, including the PC, executes the appropriate interrupt service routine, restores the saved state and resumes the interrupted program. Lower-priority interrupts may wait.

    ![Decision and sequence of interrupt handling with return to normal processing.](cs_diagrams/interrupt.png)
    *Decision and sequence of interrupt handling with return to normal processing.*

## Subtopic 4.2 Programming languages, translators and IDEs

### Definitions

17. **High-level language** - A programming language using human-readable abstractions and commands that are relatively independent of specific processor hardware.

18. **Low-level language** - A language close to a CPU's instruction set, such as assembly language or machine code.

19. **Machine code** - Binary instructions that a particular processor can execute directly.

20. **Assembly language** - A low-level language using mnemonic instructions corresponding closely to machine code.

21. **Assembler** - A translator that converts programs written in assembly language into machine code.

22. **Compiler** - A translator that translates an entire high-level program before execution, producing a translated executable when compilation succeeds.

23. **Interpreter** - A translator that translates and executes a program statement by statement at run time.

24. **Integrated development environment (IDE)** - A software application providing integrated tools for writing, translating, running, testing and debugging programs.

### Key Statements and Exam Practice

25. **Advantages and disadvantages of high-level and low-level languages**

    | Language | Exam-relevant point |
    | --- | --- |
    | **High-level — advantages** | Easier to read, write, debug and maintain; more portable. |
    | **High-level — disadvantages** | Requires translation; less direct hardware control. |
    | **Low-level — advantages** | Direct hardware control and architecture-specific optimisation. |
    | **Low-level — disadvantages** | Harder to write and maintain; processor-specific. Assembly needs an assembler. |

26. **Features of compilers and interpreters**

    | Translator | Exam-relevant point |
    | --- | --- |
    | **Compiler** | Translates the entire program before execution; reports translation errors and produces executable code if successful. The executable can run without retranslating. |
    | **Interpreter** | Translates and executes one statement at a time; stops at an error. Requires source and interpreter each time, useful for development and testing. |

    ![Whole-program compilation contrasted with statement-by-statement interpretation.](cs_diagrams/translators.png)
    *Whole-program compilation contrasted with statement-by-statement interpretation.*

27. **Choosing a compiler or interpreter** - A compiler produces executable code, which can be run repeatedly without translating source statements each time; it reports compilation errors before execution. An interpreter is helpful for development because it stops at the encountered error, allowing the programmer to fix and retest the code.

28. **Features of an integrated development environment**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Code editor** | Enters and edits source code. |
    | **Auto-completion** | Suggests commands and identifiers. |
    | **Auto-correction** | Corrects recognised errors. |
    | **Prettyprinting** | Formats and highlights source code. |
    | **Translator** | Translates source code. |
    | **Run-time environment** | Executes the program. |
    | **Error diagnostics** | Identifies errors. |
    | **Debugger** | Supports breakpoints, single stepping and inspecting variables. |

# Topic 5. The internet and its uses

## Subtopic 5.1 Internet and World Wide Web

### Definitions

1. **Internet** - A global network of interconnected computer networks that provides the infrastructure for communication.

2. **World Wide Web (WWW)** - The collection of linked websites and web pages accessed over the internet.

3. **URL** - A text address identifying an online resource, which may include a protocol, domain name and path or file name.

4. **Domain name** - A human-readable name identifying an internet domain and associated network resources.

5. **Domain name server (DNS)** - A server in the domain name system that resolves domain names to corresponding IP addresses.

6. **HTTP** - A protocol used to request and transfer web resources between a web browser and a web server.

7. **HTTPS** - HTTP protected by encryption and server authentication using a secure protocol, to protect data during transfer.

8. **Web browser** - Application software that retrieves web resources and renders HTML to display web pages.

9. **Web server** - A computer or server software that stores or provides web resources in response to requests.

10. **HTML** - A markup language used to describe the structure and content of web pages.

11. **Cookie** - A small piece of data stored by a browser on behalf of a website and returned with later relevant requests.

12. **Session cookie** - A cookie normally removed when the browser session ends.

13. **Persistent cookie** - A cookie retained between browser sessions until expiry or deletion.

### Key Statements and Exam Practice

14. **URL components** - Example: https://example.org/notes/index.html. https is the protocol, example.org is the domain name, and /notes/index.html is the path to the resource.

    ![URL split into protocol, domain and resource path.](cs_diagrams/url.png)
    *URL split into protocol, domain and resource path.*

15. **Retrieving a web page** - The browser extracts the domain name from the URL. DNS searches for the corresponding IP address and queries other DNS servers if necessary. The address is returned to the browser, which requests the page from the web server. HTML and associated resources are returned and rendered by the browser.

    ![Browser, DNS and web server request/response sequence.](cs_diagrams/dns.png)
    *Browser, DNS and web server request/response sequence.*

16. **Secure web exchange** - HTTPS protects transfers using encryption. The browser verifies the server’s digital certificate, establishes a secure connection and encrypts requests and responses. The certificate identifies the server but does not guarantee that all content is safe.

17. **Features of a web browser**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Rendering** | Interprets HTML and displays web pages. |
    | **Navigation** | Provides an address bar and back/forward controls. |
    | **Bookmarks and history** | Stores favourite pages and previously visited sites. |
    | **Tabs** | Allows several pages to be open. |
    | **Cookies** | Stores and manages cookies. |

18. **Uses of cookies**

    | Feature | Exam-relevant point |
    | --- | --- |
    | **Shopping basket** | Remembers items selected by a user. |
    | **Preferences** | Remembers settings and choices. |
    | **Session** | Identifies a signed-in session using a token. |
    | **Activity** | Can track browsing activity. |

## Subtopic 5.2 Digital currency

### Definitions

19. **Digital currency** - A form of currency that exists electronically rather than as physical notes or coins.

20. **Blockchain** - A digital ledger organised into linked, time-stamped records or blocks, designed so past validated records cannot readily be altered without detection.

### Key Statements and Exam Practice

21. **Ledger concept** - A transaction is recorded in the ledger with its details and timestamp; records are grouped into blocks linked to previous blocks. A change to a past block disrupts the links and can be detected. A shared ledger can store the history of digital currency transfers. This is the exam concept, not a guide to acquiring or using currency.

    ![Three linked ledger blocks and how an altered record breaks a link.](cs_diagrams/blockchain.png)
    *Three linked ledger blocks and how an altered record breaks a link.*

## Subtopic 5.3 Cyber security

### Definitions

22. **Cyber security** - Measures used to protect computer systems, networks and data against unauthorised access, damage and disruption.

23. **Brute-force attack** - An attempt to gain unauthorised access by repeatedly guessing possible authentication credentials.

24. **Data interception** - Unauthorised capture of data while it is being transmitted.

25. **Distributed denial-of-service (DDoS)** - An attack in which requests from many devices overwhelm a service and prevent legitimate users from accessing it.

26. **Hacking** - Gaining unauthorised access to a computer system, network or data.

27. **Malware** - Malicious software intended to damage, disrupt or gain unauthorised access to systems or data.

28. **Virus** - Malware that attaches itself to a host file or program and replicates when the infected host runs.

29. **Worm** - Malware that self-replicates and can spread across networks without attaching to a host file.

30. **Trojan horse** - Malware disguised as legitimate software to deceive users into running it.

31. **Spyware** - Malware that secretly monitors activities or collects information without permission.

32. **Adware** - Software that displays unwanted advertisements, sometimes with unwanted tracking.

33. **Ransomware** - Malware that denies access to data or systems and demands payment for restoring access.

34. **Pharming** - Redirecting a user from an intended legitimate website to a fraudulent site without the user's intended navigation.

35. **Phishing** - Fraudulent communication impersonating a trusted source to trick users into revealing information or taking a harmful action.

36. **Social engineering** - Manipulating or deceiving people to disclose information or perform actions that compromise security.

37. **Firewall** - Hardware or software that monitors and filters inbound and outbound network traffic according to security rules.

38. **Proxy server** - An intermediary that receives network requests on behalf of clients and can filter traffic or conceal internal network addresses.

39. **Anti-malware** - Software that detects, blocks, quarantines or removes malicious programs.

40. **Authentication** - Checking a user's or device's claimed identity before granting access.

41. **Access level** - The permissions assigned to a user, determining what data or operations they are allowed to access.

### Key Statements and Exam Practice

42. **Threat recognition and protection** - Learn the purpose, effect and appropriate defence of each threat, not attack instructions. The harmful action is loss of confidentiality, integrity or availability.

    | Threat | Effect | Suitable safeguards |
    | --- | --- | --- |
    | Brute force | Unauthorised account access | Strong unique credentials, rate limits and two-step verification. |
    | Data interception | Confidential data exposed | Encryption and verified secure connection. |
    | DDoS | Service unavailable to legitimate users | Traffic filtering, proxy or managed DDoS protection. |
    | Hacking | Unauthorised access, modification or data theft | Firewall, updates, authentication and access levels. |
    | Malware | Damaged, stolen or inaccessible files | Anti-malware, automatic updates, safe downloads and backups. |
    | Pharming | User redirected to fraudulent site | Verify address/certificate, updated protection, avoid entering sensitive information on suspicious pages. |
    | Phishing/social engineering | Sensitive information disclosed | Check sender, link, spelling and tone; verify through trusted channel; report suspicious messages. |

    ![Firewall/proxy defence: legitimate traffic allowed, suspicious traffic blocked.](cs_diagrams/security_filter.png)
    *Firewall/proxy defence: legitimate traffic allowed, suspicious traffic blocked.*

43. **Authentication methods** - A username identifies an account and a password verifies knowledge of a secret. Biometrics compare a measured characteristic with stored data; two-step verification adds a second check. Authentication reduces unauthorised access, but biometric data is sensitive and matches can be inaccurate.

44. **Other security measures** - Access levels restrict permissions; updates fix known vulnerabilities; privacy settings limit data sharing. Current anti-virus and anti-spyware detect malicious software. SSL is the syllabus term for secure transport; TLS is used by modern HTTPS.

# Topic 6. Automated and emerging technologies

## Subtopic 6.1 Automated systems

### Definitions

1. **Automated system** - A system that uses input, processing and output devices to perform designated tasks automatically with little or no human intervention.

### Key Statements and Exam Practice

2. **Control cycle** - A sensor measures the property and sends readings to a microprocessor after ADC conversion if needed. The microprocessor compares readings with stored values or a range, sends a signal to an actuator if a change is required, and otherwise keeps the appropriate output state. The actuator changes the environment; further measurements provide feedback and the process repeats.

   ![Closed-loop temperature control with sensor, ADC, processor, output and feedback.](cs_diagrams/feedback.png)
   *Closed-loop temperature control with sensor, ADC, processor, output and feedback.*

3. **Control answer in context — temperature** - A temperature sensor supplies readings; an ADC converts analogue readings to digital. The microprocessor compares the value with the preset temperature. If temperature is too high, a signal switches cooling on; when it reaches the target, the processor switches cooling off or maintains the required state. The sensor continues supplying readings.

4. **Examples** - In greenhouse control, the processor compares soil moisture readings with a stored threshold and controls a pump. For lighting, it compares light levels with a stored threshold and switches a lamp on or off. Weather monitoring instead stores, displays or transmits readings and need not control an actuator.

5. **Advantages and disadvantages of automated systems**

   | Aspect | Exam-relevant point |
   | --- | --- |
   | **Advantage — continuous operation** | Works without frequent breaks. |
   | **Advantage — speed** | Responds quickly to changing readings. |
   | **Advantage — consistency** | Performs repeated tasks accurately. |
   | **Advantage — safety** | Reduces human exposure to hazardous environments. |
   | **Advantage — labour** | Reduces repetitive manual work. |
   | **Disadvantage — cost** | Installation and maintenance can be expensive. |
   | **Disadvantage — reliability** | Depends on power and accurate sensor readings. |
   | **Disadvantage — flexibility** | May respond incorrectly to unexpected conditions. |
   | **Disadvantage — employment** | Can reduce demand for some jobs. |

## Subtopic 6.2 Robotics

### Definitions

6. **Robotics** - A field of computer science and engineering concerned with designing, constructing and operating robots.

7. **Robot** - A programmable machine with a mechanical structure and electronic components that performs tasks automatically or under controlled instructions.

### Key Statements and Exam Practice

8. **Characteristics of robots**

   | Characteristic | Exam-relevant point |
   | --- | --- |
   | **Mechanical structure** | Has a physical framework or moving parts. |
   | **Electrical components** | Contains components such as sensors, a processor and actuators. |
   | **Programmable** | Can be programmed to carry out tasks. |

   ![Robot arm schematic with sensor, controller, joints and actuator.](cs_diagrams/robot.png)
   *Robot arm schematic with sensor, controller, joints and actuator.*

9. **Advantages and disadvantages of robots in different applications**

   | Application | Exam-relevant point |
   | --- | --- |
   | **Factory** | Consistent repeated tasks; costly setup and retraining. |
   | **Agriculture** | Continuous monitoring and precision; terrain and maintenance challenges. |
   | **Domestic** | Reduces repetitive work; limited judgement. |
   | **Medicine** | Precise assistance; requires training and reliability. |
   | **Transport and entertainment** | Repeatable tasks; faults and unexpected conditions can limit performance. |

## Subtopic 6.3 Artificial intelligence

### Definitions

10. **Artificial intelligence (AI)** - A field of computer science concerned with simulating intelligent behaviour in computers.

11. **Machine learning** - A form of AI in which a system learns from data and adapts its processes to improve future decisions.

12. **Expert system** - An AI system that uses stored expert knowledge and rules to reason and provide recommendations in a specialist domain.

13. **Knowledge base** - The facts or domain-specific knowledge stored in an expert system.

14. **Rule base** - The set of conditional rules used to draw conclusions from known facts.

15. **Inference engine** - The component that applies rules to available facts to derive conclusions.

16. **User interface** - The part of the expert system through which a user supplies information and receives results.

### Key Statements and Exam Practice

17. **Characteristics of artificial intelligence**

    | Characteristic | Exam-relevant point |
    | --- | --- |
    | **Data and rules** | Collects data and uses rules or a model to process it. |
    | **Reasoning** | Uses information to infer a decision or prediction. |
    | **Learning** | Some AI systems adapt their processes or data through experience. |

18. **Expert system operation** - A user enters information through the interface. The inference engine decides which questions to ask based on previous answers, applies rules to facts in the knowledge base and determines the most likely result. The interface displays the result; some expert systems include an explanation facility.

    ![Labelled architecture: interface, inference engine, rule base and knowledge base.](cs_diagrams/expert.png)
    *Labelled architecture: interface, inference engine, rule base and knowledge base.*

19. **Features of expert systems**

    | Component | Exam-relevant point |
    | --- | --- |
    | **Knowledge base** | Stores facts and domain-specific expert information. |
    | **Rule base** | Stores decision rules for applying the facts. |
    | **Inference engine** | Uses rules and facts to reach a conclusion and select further questions. |
    | **User interface** | Accepts user input and displays results. |
    | **Explanation facility** | Where included, describes how a recommendation was reached. |

20. **Expert system vs machine learning** - An expert system reasons using established facts and rules. A machine-learning system analyses patterns, can be trained on data and adapts its processes or model to improve predictions. Supervised learning uses labelled examples; unsupervised learning finds patterns without supplied labels.

    ![Training data, learning process, model, new input and prediction.](cs_diagrams/ml.png)
    *Training data, learning process, model, new input and prediction.*

# Topic 7. Algorithm design and problem-solving

## Subtopic 7.1 Program development life cycle and decomposition

### Definitions

1. **Algorithm** - A finite sequence of unambiguous steps used to solve a problem or complete a task.

2. **Program development life cycle** - The structured stages of analysing a problem, designing a solution, coding it and testing the resulting program.

3. **Abstraction** - Removing unnecessary detail while retaining the information relevant to solving the problem.

4. **Decomposition** - Breaking a problem or system into smaller manageable sub-problems or subsystems.

5. **Structure diagram** - A hierarchical diagram showing how a system is divided into modules and submodules.

6. **Flowchart** - A graphical representation of an algorithm using standard symbols connected by directed flow lines.

7. **Pseudocode** - A structured, language-independent way of expressing algorithm steps using precise code-like statements.

### Key Statements and Exam Practice

8. **Analysis** - Identify the required inputs, processes, outputs and storage. Decompose the problem and use abstraction to remove irrelevant detail.

9. **Design** - Plan modules and algorithms using structure diagrams, flowcharts or pseudocode, and select suitable data structures and validation.

10. **Coding** - Translate the design into program code, use meaningful identifiers and comments, and test and correct modules.

11. **Testing** - Use test data with known expected results. Compare actual and expected outputs, correct errors and retest.

    ![Four development stages and iterative correction.](cs_diagrams/pdlc.png)
    *Four development stages and iterative correction.*

12. **Structure diagram questions** - Top box is the complete system, branches are subsystems divided into smaller tasks. Include relevant input, processing, storage and output modules. Do not draw flowchart decision diamonds or use the hierarchy to imply execution order.

    ![Original library-loan module decomposition.](cs_diagrams/structure.png)
    *Original library-loan module decomposition.*

13. **Flowchart conventions** - Use a terminator for Start/Stop, a parallelogram for input/output, a rectangle for a process and a diamond for a decision. A predefined process uses a rectangle with double vertical sides. Label decision branches and use arrows to show the direction, including a return path and reachable exit for loops.

    ![Standard exam flowchart symbols including subroutine and arrows.](cs_diagrams/flow_symbols.png)
    *Standard exam flowchart symbols including subroutine and arrows.*

14. **Original flowchart example** - Read two marks and output their average. Use a second decision to output Pass for an average of at least 50 and Review otherwise. Both branches must reach Stop.

    ![Complete flowchart with input, calculation and correctly labelled choice.](cs_diagrams/flow_selection.png)
    *Complete flowchart with input, calculation and correctly labelled choice.*

15. **Describe an algorithm** - State its overall purpose in terms of inputs, processing and outcome, not simply listing each statement. For example, a loop reading 10 values and comparing to a maximum finds and displays the largest of 10 entered values.

## Subtopic 7.2 Standard algorithms

### Definitions

16. **Linear search** - Searching a sequence by comparing the target with each element in turn until a match is found or the sequence ends.

17. **Bubble sort** - A sorting algorithm that repeatedly compares neighbouring values and swaps those out of order until the list is sorted.

18. **Totalling** - Accumulating the sum of values by repeatedly adding to a running total.

19. **Counting** - Incrementing a counter once whenever a specified event or condition occurs.

### Key Statements and Exam Practice

20. **Total and average** - Initialise the total to zero, add each value once and divide the final total by the nonzero number of values.

    ```text
    DECLARE Total, Value, Index : INTEGER
    DECLARE Average : REAL
    Total ← 0
    FOR Index ← 1 TO 5
        INPUT Value
        Total ← Total + Value
    NEXT Index
    Average ← Total / 5
    OUTPUT Average
    ```

    > **Average = total ÷ count**  
    > Average = sum of all included values divided by the number of included values.

21. **Counting a condition** - Initialise the count to zero and increment it by one only when the condition is true.

    ```text
    DECLARE Count, Number, Index : INTEGER
    Count ← 0
    FOR Index ← 1 TO 5
        INPUT Number
        IF Number > 10
          THEN
            Count ← Count + 1
        ENDIF
    NEXT Index
    OUTPUT Count
    ```

    ![Counting loop with condition, increment and termination.](cs_diagrams/flow_count.png)
    *Counting loop with condition, increment and termination.*

22. **Maximum and minimum** - Initialise both values using the first input. Compare every remaining input with both stored values and update either when a new maximum or minimum is found.

    ```text
    DECLARE Number, Highest, Lowest, Index : INTEGER
    INPUT Number
    Highest ← Number
    Lowest ← Number
    FOR Index ← 2 TO 5
        INPUT Number
        IF Number > Highest
          THEN
            Highest ← Number
        ENDIF
        IF Number < Lowest
          THEN
            Lowest ← Number
        ENDIF
    NEXT Index
    OUTPUT "Highest: ", Highest, " Lowest: ", Lowest
    ```

23. **Linear search example** - Compare each element with the target in turn, keeping the index within the array bounds. Stop when a match is found or the array ends and output the result.

    ```text
    // Values[1:5] is already populated
    DECLARE Target, Index, Position : INTEGER
    DECLARE Found : BOOLEAN
    INPUT Target
    Index ← 1
    Found ← FALSE
    Position ← 0
    WHILE Index <= 5 AND NOT Found DO
        IF Values[Index] = Target
          THEN
            Found ← TRUE
            Position ← Index
          ELSE
            Index ← Index + 1
        ENDIF
    ENDWHILE
    IF Found
      THEN
        OUTPUT "Found at ", Position
      ELSE
        OUTPUT "Not found"
    ENDIF
    ```

    ![Search passes across an array until target is found.](cs_diagrams/search.png)
    *Search passes across an array until target is found.*

24. **Choosing linear search and bubble sort** - Linear search works on unsorted data and checks elements until a match or the end. Bubble sort arranges values by repeatedly comparing neighbouring items and swapping those out of order. When records have multiple fields or parallel arrays, swap all associated data together.

25. **Bubble sort example** - Compare neighbouring elements and swap those in the wrong order using a temporary variable. Repeat passes until sorted or no swaps occur, keeping indexes within bounds.

    ```text
    // Values[1:5] is already populated
    DECLARE Pass, Index, Temp : INTEGER
    FOR Pass ← 1 TO 4
        FOR Index ← 1 TO 5 - Pass
            IF Values[Index] > Values[Index + 1]
              THEN
                Temp ← Values[Index]
                Values[Index] ← Values[Index + 1]
                Values[Index + 1] ← Temp
            ENDIF
        NEXT Index
    NEXT Pass
    ```

    ![Worked passes of an ascending bubble sort with swaps highlighted.](cs_diagrams/bubble.png)
    *Worked passes of an ascending bubble sort with swaps highlighted.*

## Subtopic 7.3 Validation, verification, testing and trace tables

### Definitions

26. **Validation** - An automatic check that input data meets specified rules and is reasonable or acceptable; it does not guarantee factual correctness.

27. **Verification** - Checking that data has been entered or copied accurately from its original source.

28. **Normal test data** - Valid values within the expected range that the program should accept.

29. **Abnormal test data** - Invalid values that the program should reject.

30. **Extreme test data** - The smallest or largest valid value allowed by a rule.

31. **Boundary test data** - Values on either side of an acceptance boundary, including the nearest valid and nearest invalid value.

32. **Trace table** - A table recording changes in variable values, outputs and prompts at relevant steps during a manual dry run of an algorithm.

### Key Statements and Exam Practice

33. **Validation checks** - Choose a check matching the rule and explain how it rejects unacceptable inputs.

    | Check | Rule and example |
    | --- | --- |
    | Range | Value between permitted limits (0–100). |
    | Length | Number of characters is correct (six-character booking code). |
    | Type | Data has the required type (whole number). |
    | Presence | Required input is not blank. |
    | Format | Matches a specified pattern (two letters followed by four digits). |
    | Check digit | Recalculate a digit from the other digits and compare it with the entered digit. |

34. **Verification methods** - A visual check compares entered data with the original source and corrects differences. Double entry requires independent entry twice; the computer compares the two copies and prompts correction if they differ. Neither method guarantees that the original data is valid.

35. **Test data example** - For an integer score from 0 to 100 inclusive, choose values and their expected result.

    | Type | Example | Expected result |
    | --- | --- | --- |
    | Normal | 65 | Accept |
    | Abnormal | 150 | Reject |
    | Extreme lower/upper | 0, 100 | Accept both |
    | Boundary lower | −1, 0 | Reject, accept |
    | Boundary upper | 100, 101 | Accept, reject |

36. **Validation loop** - Repeatedly prompt until the value meets the acceptance condition. Use OR between invalid lower and upper cases; use AND between valid lower and upper cases. If a question requires an error message, output it only after invalid input.

    ```text
    DECLARE Score : INTEGER
    REPEAT
        OUTPUT "Enter score from 0 to 100"
        INPUT Score
        IF Score < 0 OR Score > 100
          THEN
            OUTPUT "Invalid score"
        ENDIF
    UNTIL Score >= 0 AND Score <= 100
    OUTPUT Score
    ```

    ![Post-condition validation flowchart; invalid path returns to input.](cs_diagrams/flow_validation.png)
    *Post-condition validation flowchart; invalid path returns to input.*

37. **Trace table method** - Dry-run the algorithm in the exact execution order, recording initialisation and changed values, including output and loop counters when requested. Follow branches and termination conditions rather than filling every supplied row; do not repeat unchanged values unless required.

    ```text
    DECLARE Index, Total : INTEGER
    Total ← 0
    FOR Index ← 1 TO 3
        Total ← Total + Index * 2
    NEXT Index
    OUTPUT Total
    ```

    | Step | Index | Total | Output |
    | --- | --- | --- | --- |
    | Initialise | – | 0 | – |
    | First iteration | 1 | 2 | – |
    | Second iteration | 2 | 6 | – |
    | Third iteration | 3 | 12 | – |
    | After loop | – | – | 12 |

38. **Errors and corrections** - A syntax error breaks language rules; a logic error gives an incorrect result; a run-time error occurs during execution. Identify the incorrect line and correct its syntax, condition, initialisation, bounds, type or calculation as needed.

# Topic 8. Programming

## Subtopic 8.1 Programming concepts

### Definitions

1. **Variable** - A named memory location whose stored value can change during execution.

2. **Constant** - A named value that remains unchanged during program execution.

3. **Identifier** - A meaningful name used to refer to a variable, constant, array or subroutine.

4. **Integer** - A data type representing whole numbers, including negative values and zero.

5. **Real** - A data type representing numbers that may contain a fractional part.

6. **Character (CHAR)** - A data type holding a single character.

7. **String** - A sequence of characters treated as text.

8. **Boolean** - A data type holding one of two logical values, TRUE or FALSE.

9. **Sequence** - Execution of instructions in their written order unless control flow changes.

10. **Selection** - Choosing which statements to execute according to a condition or value.

11. **Iteration** - Repeating a block of instructions using a loop.

12. **Count-controlled loop** - A loop that runs for a specified number of iterations.

13. **Pre-condition loop** - A loop which checks its condition before running its body and may execute zero times.

14. **Post-condition loop** - A loop which checks its condition after running its body, so the body executes at least once.

15. **Procedure** - A named subroutine that performs a task and does not return a value as part of an expression.

16. **Function** - A named subroutine that returns a single value to the point at which it is called.

17. **Parameter** - A named input to a subroutine that receives a value when the subroutine is called.

18. **Local variable** - A variable declared within a subroutine and accessible only in its local scope.

19. **Global variable** - A variable declared outside subroutines and accessible across the program where scope permits.

### Key Statements and Exam Practice

20. **Declarations, assignment and input/output** - Use DECLARE with a type, CONSTANT with a fixed value, and the left arrow for assignment. OUTPUT displays data; INPUT stores user input into a variable. Character literals take single quotation marks and strings take double quotation marks.

    ```text
    DECLARE Name : STRING
    DECLARE Grade : CHAR
    DECLARE Mark : INTEGER
    DECLARE Average : REAL
    DECLARE Passed : BOOLEAN
    CONSTANT PassMark ← 50
    INPUT Name
    INPUT Mark
    Passed ← Mark >= PassMark
    OUTPUT Name, Passed
    ```

21. **Arithmetic and comparisons** - Use +, −, *, / and ^; use DIV(a,b) for integer quotient and MOD(a,b) for remainder. Comparisons =, <>, <, <=, >, >= return Boolean values. Do not use = for pseudocode assignment; use ←.

    | Expression | Result |
    | --- | --- |
    | DIV(17, 5) | 3 |
    | MOD(17, 5) | 2 |
    | 17 / 5 | 3.4 |
    | 2 ^ 3 | 8 |
    | 7 <> 9 | TRUE |

22. **Boolean expressions** - AND is true only when both operands are true; OR is inclusive (one or both true); NOT reverses the value. Parentheses make evaluation order explicit.

23. **IF selection** - Use IF condition THEN, optional ELSE and ENDIF. Nest IF when a branch requires another decision. For a range with lower and upper bounds both must hold.

    ```text
    DECLARE Mark : INTEGER
    INPUT Mark
    IF Mark >= 50
      THEN
        IF Mark >= 80
          THEN
            OUTPUT "Distinction"
          ELSE
            OUTPUT "Pass"
        ENDIF
      ELSE
        OUTPUT "Review"
    ENDIF
    ```

24. **CASE selection** - Use CASE OF identifier followed by distinct cases and optional OTHERWISE, ending ENDCASE. Use IF for complex conditions or ranges. A selected branch executes once, not all matching branches.

    ```text
    DECLARE Choice : CHAR
    INPUT Choice
    CASE OF Choice
        'A' : OUTPUT "Option A"
        'B' : OUTPUT "Option B"
        'C' : OUTPUT "Option C"
        OTHERWISE OUTPUT "Invalid choice"
    ENDCASE
    ```

25. **FOR iteration** - Use FOR to repeat a known number of times, with inclusive start and end, and NEXT identifier. STEP may change increment; a negative increment permits counting down.

    ```text
    DECLARE Index : INTEGER
    FOR Index ← 1 TO 5
        OUTPUT Index
    NEXT Index
    FOR Index ← 5 TO 1 STEP -1
        OUTPUT Index
    NEXT Index
    ```

26. **WHILE iteration** - The condition is evaluated before every iteration and the body executes only while it is true. Change a relevant variable within the loop to ensure termination.

    ```text
    DECLARE Number : INTEGER
    Number ← 5
    WHILE Number > 0 DO
        OUTPUT Number
        Number ← Number - 1
    ENDWHILE
    ```

27. **REPEAT iteration** - The body executes at least once and repeats while the UNTIL condition is false. Use for validation when input must be obtained at least once.

    ```text
    DECLARE Number : INTEGER
    REPEAT
        OUTPUT "Enter a positive number"
        INPUT Number
    UNTIL Number > 0
    ```

    ![Comparison of pre-condition and post-condition flowcharts.](cs_diagrams/loop_types.png)
    *Comparison of pre-condition and post-condition flowcharts.*

28. **String handling** - LENGTH returns character count; SUBSTRING takes starting position and number of characters; UCASE and LCASE convert case. These examples use one-based indexing, consistent with the syllabus convention.

    ```text
    DECLARE Word : STRING
    Word ← "Computer"
    OUTPUT LENGTH(Word)          // 8
    OUTPUT SUBSTRING(Word, 1, 3) // "Com"
    OUTPUT UCASE(Word)           // "COMPUTER"
    OUTPUT LCASE(Word)           // "computer"
    ```

29. **Library routines** - ROUND(value, places) rounds to the specified number of decimal places. RANDOM() returns a random real from 0 to 1 inclusive in Cambridge pseudocode. ROUND(RANDOM()*9,0)+1 returns integers from 1 to 10 but the endpoints are less likely than middle values; do not claim it gives a uniform die. DIV and MOD use the two-argument form.

    ```text
    DECLARE RoundedValue, RandomValue : REAL
    DECLARE Choice : INTEGER
    RoundedValue ← ROUND(12.3456, 2) // 12.35
    RandomValue ← RANDOM()
    Choice ← ROUND(RandomValue * 9, 0) + 1
    OUTPUT DIV(17, 5), MOD(17, 5)    // 3, 2
    ```

30. **Procedures and functions** - Define subroutines before the main algorithm. CALL a procedure; use a function as part of an expression or assignment without CALL. Declare parameter types and return type for functions. The syllabus requires up to three parameters.

    ```text
    PROCEDURE ShowResult(Name : STRING, Mark : INTEGER)
        OUTPUT Name, " scored ", Mark
    ENDPROCEDURE
    
    FUNCTION Mean(A : INTEGER, B : INTEGER) RETURNS REAL
        RETURN (A + B) / 2
    ENDFUNCTION
    
    DECLARE Average : REAL
    CALL ShowResult("Sam", 75)
    Average ← Mean(70, 80)
    OUTPUT Average
    ```

    ![Program control and data flow for a function call.](cs_diagrams/call.png)
    *Program control and data flow for a function call.*

31. **Scope and maintainability** - Meaningful identifiers show the purpose of variables; comments explain sections. Consistent indentation makes nested blocks clear. Subroutines reduce repetition and simplify testing and maintenance. Use local variables where possible and limit nesting as specified.

## Subtopic 8.2 Arrays

### Definitions

32. **Array** - A named collection of elements of the same data type accessed using an index or indexes.

33. **One-dimensional array** - An array using one index to access each element in a sequence.

34. **Two-dimensional array** - An array using two indexes to access elements arranged in rows and columns.

### Key Statements and Exam Practice

35. **1D arrays** - Declare an array with explicit bounds and type, then access positions using the index. First index may be zero or one; use the bounds stated in the question. Example: marks indexed 1 to 5.

    ```text
    DECLARE Marks : ARRAY[1:5] OF INTEGER
    DECLARE Index, Total : INTEGER
    Total ← 0
    FOR Index ← 1 TO 5
        INPUT Marks[Index]
        Total ← Total + Marks[Index]
    NEXT Index
    OUTPUT Total / 5
    ```

    ![One-dimensional array with indexes and values.](cs_diagrams/array1.png)
    *One-dimensional array with indexes and values.*

36. **2D arrays** - Declare separate row and column ranges, access with [Row, Column], and use nested loops to fill or read the table. Reset a row total inside the outer loop but before the inner loop.

    ```text
    DECLARE Scores : ARRAY[1:3, 1:4] OF INTEGER
    DECLARE Row, Column, RowTotal : INTEGER
    FOR Row ← 1 TO 3
        RowTotal ← 0
        FOR Column ← 1 TO 4
            INPUT Scores[Row, Column]
            RowTotal ← RowTotal + Scores[Row, Column]
        NEXT Column
        OUTPUT "Row average: ", RowTotal / 4
    NEXT Row
    ```

    ![Rows, columns and highlighted element at [2,3].](cs_diagrams/array2.png)
    *Rows, columns and highlighted element at [2,3].*

37. **Parallel arrays** - Use the same index to associate related values in different arrays (e.g. names and scores). If sorting scores while retaining associations, swap names in the same operation.

38. **Array mistakes** - Do not use an index outside its declared bounds; use correct loop ranges and avoid treating an entire array as a single element. Initialise counters and totals at the correct scope.

## Subtopic 8.3 File handling

### Definitions

39. **File** - A named collection of data stored on secondary storage so a program can retrieve it later.

### Key Statements and Exam Practice

40. **Read and write files** - Use OPENFILE with READ or WRITE mode as required. READFILE retrieves data; WRITEFILE stores data. Use CLOSEFILE when finished.

    ```text
    DECLARE TextLine : STRING
    DECLARE Index : INTEGER
    OPENFILE "Notes.txt" FOR READ
    OPENFILE "Copy.txt" FOR WRITE
    // Notes.txt is known to contain at least 3 lines
    FOR Index ← 1 TO 3
        READFILE "Notes.txt", TextLine
        WRITEFILE "Copy.txt", TextLine
    NEXT Index
    CLOSEFILE "Notes.txt"
    CLOSEFILE "Copy.txt"
    ```

41. **Exam practice** - For tasks requiring a known number of lines, use a count-controlled loop. Match data types, file name, mode and variables exactly. Do not use READFILE to write or omit the close operation.

## Exam practice: Integrated scenario (Topics 7–8)

### Key Statements and Exam Practice

42. **Original scenario** - A class of five students each has three integer scores in the range 0–100. Enter names and validate every score; calculate each student's average, count students whose average is at least 50, and display the highest average together with the name. The five-by-three array and names array start empty. This is an original practice task, not a copied Cambridge question.

    ```text
    DECLARE Names : ARRAY[1:5] OF STRING
    DECLARE Scores : ARRAY[1:5, 1:3] OF INTEGER
    DECLARE Student, Test, Score, Total, PassCount : INTEGER
    DECLARE Average, Highest : REAL
    DECLARE BestName : STRING
    PassCount ← 0
    FOR Student ← 1 TO 5
        OUTPUT "Enter student name"
        INPUT Names[Student]
        Total ← 0
        FOR Test ← 1 TO 3
            OUTPUT "Enter score 0 to 100"
            INPUT Score
            WHILE Score < 0 OR Score > 100 DO
                OUTPUT "Invalid score; enter again"
                INPUT Score
            ENDWHILE
            Scores[Student, Test] ← Score
            Total ← Total + Score
        NEXT Test
        Average ← Total / 3
        OUTPUT Names[Student], " average: ", Average
        IF Average >= 50
          THEN
            PassCount ← PassCount + 1
        ENDIF
        IF Student = 1
          THEN
            Highest ← Average
            BestName ← Names[Student]
          ELSE
            IF Average > Highest
              THEN
                Highest ← Average
                BestName ← Names[Student]
            ENDIF
        ENDIF
    NEXT Student
    OUTPUT "Passed: ", PassCount
    OUTPUT "Highest: ", BestName, " ", Highest
    ```

43. **Answer construction** - Identify all required inputs, processes and outputs; initialise variables in the correct scope, use correct bounds, validate input and calculate each row’s result. Retain associated values such as names when a maximum changes; display every requested result and dry-run test cases.

# Topic 9. Databases

## Subtopic 9.1 Single-table databases and data types

### Definitions

1. **Database** - An organised collection of related data that can be stored, searched and updated.

2. **Table** - A database structure made up of rows (records) and columns (fields).

3. **Field** - A single attribute stored for each record in a database table.

4. **Record** - A collection of fields describing one item or entity.

5. **Primary key** - A field (or combination of fields) with a unique, non-null value identifying each record.

6. **Structured query language (SQL)** - A language used to query and manipulate data in relational databases.

### Key Statements and Exam Practice

7. **Choosing field types** - Use text/alphanumeric for mixed characters or identifiers with leading zeros, CHAR for one character, Boolean for true/false, INTEGER for whole numbers, REAL for decimal values and date/time for dates or times.

8. **Example table** - A single table called Books. BookID is the primary key because each record has a distinct non-null ID; title is not necessarily unique.

   | BookID | Title | Genre | Pages | Available |
   | --- | --- | --- | --- | --- |
   | B01 | Orbit | Science | 120 | TRUE |
   | B02 | River | Fiction | 180 | FALSE |
   | B03 | Light | Science | 90 | TRUE |
   | B04 | Atlas | Reference | 250 | TRUE |

   ![Field, record and primary key annotated in the original Books table.](cs_diagrams/database.png)
   *Field, record and primary key annotated in the original Books table.*

9. **Database validation** - BookID presence, format and uniqueness checks; Pages integer and positive range check; Available Boolean. A primary key must not be duplicated. Do not confuse a primary key with the first field by position.

10. **Choosing a primary key** - A primary key must distinguish every record uniquely. A name, price or date is unsuitable if values may repeat; use a unique identifier such as BookID, which is never duplicated.

## Subtopic 9.2 SQL queries

### Key Statements and Exam Practice

11. **SELECT and FROM** - SELECT identifies the fields to return (SELECT * means all fields), FROM names the table, and WHERE restricts records to those satisfying the condition.

    ```sql
    SELECT Title, Pages
    FROM Books
    WHERE Genre = 'Science'
    
    -- Result: Orbit 120, Light 90 (order unspecified)
    ```

12. **AND/OR and ordering** - Use AND when both conditions must hold, OR when either or both may hold. Use parentheses for combined conditions. ORDER BY sorts the returned records; ASC is ascending and DESC descending (the syllabus describes these as ASCENDING/DESCENDING). Text literals should be quoted.

    ```sql
    SELECT BookID, Title, Pages
    FROM Books
    WHERE Available = TRUE AND Pages >= 100
    ORDER BY Pages DESC
    
    -- Result: B04 Atlas 250; B01 Orbit 120
    ```

13. **Aggregate queries** - COUNT counts records (COUNT(*) counts rows); SUM totals numeric values. A WHERE condition can restrict the records included. For the Books example, COUNT of available books is 3, and SUM of science pages is 210.

    ```sql
    SELECT COUNT(*)
    FROM Books
    WHERE Available = TRUE
    
    SELECT SUM(Pages)
    FROM Books
    WHERE Genre = 'Science'
    ```

14. **Predicting SQL output** - First apply WHERE, then select the required fields, calculate any aggregates on matching records and apply the specified ordering. The syllabus uses single-table queries.

# Topic 10. Boolean logic

## Subtopic 10.1 Logic gates and truth tables

### Definitions

1. **NOT gate** - A one-input gate that outputs 1 when the input is 0 and outputs 0 when the input is 1.

2. **AND gate** - A two-input gate that outputs 1 only when both inputs are 1.

3. **OR gate** - A two-input gate that outputs 1 when at least one input is 1, including when both are 1.

4. **NAND gate** - A two-input gate that outputs the inverse of AND, giving 0 only when both inputs are 1.

5. **NOR gate** - A two-input gate that outputs the inverse of OR, giving 1 only when both inputs are 0.

6. **XOR (EOR) gate** - A two-input gate that outputs 1 only when its two inputs are different.

7. **Logic circuit** - A connected arrangement of logic gates that performs a Boolean operation on input values.

8. **Truth table** - A table showing the output for every possible combination of binary inputs.

### Key Statements and Exam Practice

9. **Standard gate symbols** - Use recognised syllabus gate shapes, with inversion bubbles for NOT, NAND and NOR, and the extra curved input line for XOR. NOT has one input and other gates have exactly two input wires.

   ![Six standard logic gate symbols with clearly drawn input/output wires.](cs_diagrams/gates.png)
   *Six standard logic gate symbols with clearly drawn input/output wires.*

10. **Truth tables** - For n inputs there are 2ⁿ possible combinations. Keep the binary order (00, 01, 10, 11 for two inputs). Include intermediate columns when they help check a circuit.

    | A | B | AND | OR | NAND | NOR | XOR |
    | --- | --- | --- | --- | --- | --- | --- |
    | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
    | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
    | 1 | 0 | 0 | 1 | 1 | 0 | 1 |
    | 1 | 1 | 1 | 1 | 0 | 0 | 0 |

    | A | NOT A |
    | --- | --- |
    | 0 | 1 |
    | 1 | 0 |

    > **Truth table rows = 2ⁿ**  
    > Number of combinations = two raised to the number of inputs.

## Subtopic 10.2 Logic circuits, expressions and problem statements

### Key Statements and Exam Practice

11. **From a statement to an expression** - Translate "not" to NOT, "both" to AND, "at least one" to OR, and "exactly one of two" to XOR. Use parentheses to specify grouped operations. Follow the expression exactly, without simplification when drawing a circuit.

12. **Worked circuit example 1** - The output X is 1 if A and B are both 1, or C is 0. Expression: X = (A AND B) OR (NOT C). Draw an AND gate, NOT gate and final OR gate. Label A, B, C and X.

    ![Worked AND/NOT/OR circuit with two branches and one output.](cs_diagrams/logic1.png)
    *Worked AND/NOT/OR circuit with two branches and one output.*

    | A | B | C | A AND B | NOT C | X |
    | --- | --- | --- | --- | --- | --- |
    | 0 | 0 | 0 | 0 | 1 | 1 |
    | 0 | 0 | 1 | 0 | 0 | 0 |
    | 0 | 1 | 0 | 0 | 1 | 1 |
    | 0 | 1 | 1 | 0 | 0 | 0 |
    | 1 | 0 | 0 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 0 | 0 |
    | 1 | 1 | 0 | 1 | 1 | 1 |
    | 1 | 1 | 1 | 1 | 0 | 1 |

13. **Worked circuit example 2** - X = (A XOR B) NAND C. Draw XOR with two inputs, feed its output and C into NAND. Do not replace NAND with a differently simplified circuit. For A=1, B=0, C=1, XOR=1 and X=0.

    ![Worked XOR and NAND circuit.](cs_diagrams/logic2.png)
    *Worked XOR and NAND circuit.*

14. **From a truth table to an expression** - Example: output 1 only for A=0,B=1 or A=1,B=0. Write each row's condition and combine with OR: (NOT A AND B) OR (A AND NOT B). This has XOR behaviour, but if the given expression is the expanded one, draw that exact expression.

    ![Expanded expression circuit without simplifying it into an XOR gate.](cs_diagrams/logic3.png)
    *Expanded expression circuit without simplifying it into an XOR gate.*

15. **Exam drawing checks** - Follow the specified gates and input/output labels. Draw correct symbols and inversion circles, with dots at connected junctions. Trace intermediate values for every truth-table row and preserve parentheses in expressions.
