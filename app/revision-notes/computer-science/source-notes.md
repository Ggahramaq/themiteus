# Computer Science · Revision Notes

## Contents

1. [Data representation](#chapter-1)
2. [Data transmission](#chapter-2)
3. [Hardware](#chapter-3)
4. [Software](#chapter-4)
5. [The internet and its uses](#chapter-5)
6. [Automated and emerging technologies](#chapter-6)

<a id="chapter-1"></a>

## 1. Data representation

### Definitions and useful statements

- ① **Hexadecimal** — a base-16 number system that uses the values 0-9 and characters A-F.
- ② **Binary** — a base-2 number system that uses the values 0 and 1.
- ③ **Analogue data** — data that can vary continuously over a range of values.
- ④ **Logic gate** — an electronic circuit that applies a logical operation to binary inputs.
- ⑤ **Digital data** — discrete data that only uses the values 0 and 1.
- ⑥ **Register** — a small component in a computer system that is used to temporarily store data.

> **Key Point**
>
> Computers encode text, images and sound as binary. Storage requirements depend on the encoding and the amount of data recorded.

### Binary and hexadecimals

- ① Components that process data in a computer are made up of very small logic gates.
- ② Logic gates cannot process analogue data, only digital data.
- ③ Digital data is stored in registers.

### Number systems

- ① **Number systems** — are systems that are used to represent information in quantitative form.
- ② **Denary number system** — (aka Decimal number system) a base-10 number system that uses the values 0-9. Used in our daily life.
- ③ **Hexadecimal number system** — a base-16 number system that uses the values 0-9 and characters A-F.
- ④ **Binary number system** — a base-2 number system that uses the values 0 and 1. Binary number system is used by computers.
- ⑤ **Octal number system** — a base-8 number system that uses the values 0-7. Octal number system is used by computers.

Decimal number system = Denary NS.

### Converting from decimal to binary

- ① Task: Convert 33310 into binary

512  256  128  64  32  16  8  4  2  1


0    1    0    1   0   0  1  1  0  1

- ② Always write the binary number from right to left.
- ③ 1010011012 = 33310

Alternative method (use this)

- ④ It is easier to divide a decimal number by 2, so the remainder will be the binary digit.

333 | 2 (1) ↑ = 101001101₂ = 333


166 | 2 (0)


83 | 2 (1)


41 | 2 (1)


20 | 2 (0)


10 | 2 (0)


5 | 2 (1)


2 | 2 (0)


1 | 2 (1)


0


from bottom to top

- ⑤ Task 2: Convert 105 into binary.

105 | 2 (1) ↑ = 1101001₂


52 | 2 (0)


26 | 2 (0)


13 | 2 (1)


6 | 2 (0)


3 | 2 (1)


1 | 2 (1)


0


It is important to know all these methods

### Converting from binary to decimal

- ① Task: Convert 101010112 into decimal.
- ② Remember the rule: reading binary numbers from right to left.

512, 256, 128, 64, 32, 16, 8, 4, 2, 1


1   0   1   0  1  0  1  1

- ③ 1+2+8+32+128=17110

Alternative method

- ④ Task: Convert 1010101010 into decimal.
- ⑤ 1010101010=(3222)...

(020)+(121)+(0)+(123)+(0)+(125)+(0)+(127)+(0)+(129)= Collecting the sum

- ⑥ 0+2+0+8+0+32+0+128+0+512=68210

Answer: 10101010102=68210


Alternative method using Place Values

- ⑦ 1010101010 (Multiply each digit by its place value)

512 256 128 64 32 16 8 4 2 1

- ⑧ 0+2+0+8+0+32+0+128+0+512=682

(use this method) ↑ 20=1,22=4


Converting between Decimal and Binary and Hexadecimal

- ⑨ Task: Convert BF6 into decimal

0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 [D]


0 1 2 3 4 5 6 7 8 9  A  B  C  D  E  F [H]

- ⑩ BF616=(6160)+(15161)+(11162)

\=(61)+(1516)+(11256)


\=6+240+2816=306210 (use place value m)


Alternative method (slow for denary)

- ⑪ Task: Convert A1 into decimal / binary
- ⑫ One hexadecimal digit equals to 4 bits, binary digits. (Do vice versa to get a hexadecimal value.)

A    1  → 1010 0001 → 10100001₂


10    1


8421 8421


Separate the hexadecimal number into 4-bit blocks and convert them separately

- ⑬ When we got a binary digit, it is very easy to convert it to decimal.

128 64 32 16 8 4 2 1 =


1  0  1  0 0 0 0 1


128+32+1=16110


Answer: A1 = 16110

- ⑭ Task 3: Convert 32 into Hexadecimal
- ⑮ If we know that hexadecimals use base 16, so we can divide decimals by it and the remainder will be our answer.

32 | 16 (0) ↑ = 20  <-- Use this method for denary -> hexa. d.


2 | 16 (2)


0

- ⑯ Task 4: Convert 105 into hexadecimal

105 | 16 (9) ↑ = 69 (right to left)


6 | 16 (6)


0

- ⑰ Hexadecimals are also read from right to left.

Why hexadecimal is used? (EQ)

- ⑱ Programmers often use hexadecimal when writing and analysing computer programs. They do it because hexadecimal are much easier for a human to read (hexadecimals) rather than binary.
- ⑲ Hexadecimals are much easier to read for programmers than binary.
- ⑳ For example, binary data can be 100111...1010 and simplified 9CBB...F5A.

### The Benefits of using Hexadecimal than binary (3)

- ① Hexadecimal is a shorter way of representing binary, so it takes up less space on the computer screen or piece of paper.
- ② Hexadecimal is easier for a programmer to read, write and understand.
- ③ Hexadecimal is easier to debug and locate errors in data.

EQ ④ MAC address — a unique address that is given to a computer at the manufacturing stage that can be used to identify the computer. This address is written in hexadecimal — this is one of the ways that hexadecimal is used in computer science.

- ④ Colours on web pages are written in hexadecimal.
- ⑤ Simplify binary digits.
- ⑥ Hexadecimals are used to display/show error messages.

Binary manipulation and negative numbers

### Rules of Binary addition

- ① Rule 1: 0+0=0
- ② Rule 2: 1+0=1
- ③ Rule 3: 1+1=10
- ④ Rule 4: 1+1+1=11

### Example of Binary addition

1\)


1 1 1 1 1


0 0 1 1 0 1 1 0


\+ 0 1 1 1 0 1 0 0


\-----------------


1 0 1 1 0 0 1 0₂ = Answer


1 1 1 1 1


0 1 0 0 1 1 0 1


\+ 0 0 1 0 1 0 1 1


\-----------------


0 1 0 1 1 0 0 0₂ = Answer


The largest number that can be stored in an 8-bit binary register is 255.


If the result of the addition of binary 8-bit will be more than 255, the number won't be able to be in 8-bit register and the Overflow error will happen.

- ① **Overflow error** — a type of error that occurs when a number larger than a register can store is generated.

Negative binary numbers (converting)

- ② Task: Convert -35 to a 8-bit binary number
- ③ Convert -35 to a positive (35) number
- ④ 001000112
- ⑤ Convert every 0 to 1 and 1 to 0. (invert)
- ⑥ 110111002
- ⑦ Then simply add 1

11011100


+        1


\----------


11011101

- ⑧ Answer: -35 = 11011101
- ⑨ This method is called two's complement

(AO) Alternative method (Sign-and-magnitude)

- ⑩ Task: Convert -5 to 8-bit binary.
- ⑪ Convert to the regular 5 in binary.
- ⑫ 000001012
- ⑬ Replace 0 with 1 to make it negative.
- ⑭ Answer: 100001012=-5

Methods used to convert negative decimals

- ⑮ **Two's complement** — is more commonly used in computers. (given in IGCSE)
- ⑯ **Sign-and-magnitude** — is simpler but less efficient for arithmetic. (not given)

Logical binary shifts

- ⑰ **Logical binary shift** — can move binary values in the number to the left or to the right.

←------- Logical binary shift to the left <-------

- ⑱ Each value in the binary number is moved one place to the left
- ⑲ Task: Perform a left l. shift of 00101100
- ⑳ 00101100 ← [1 place L.S means number increases 2 times = 88]
- ㉑ 0101100 (moved to one place to left)
- ㉒ Then one other 0 is added to make it 8-bit binary number, (to the right)
- ㉓ Answer: 01011000
- ㉔ The result will be twice the initial number.

\-------> Logical binary shift to the right ------->

- ㉕ Each value of binary 8-bit number is moved one place to the right.
- ㉖ Task 2: Perform logical b. shift to the right of number 00101100
- ㉗ 00101100 ------->
- ㉘ 0010110 = contains only 7 bits
- ㉙ To make it 8-bit number, a 0 should be added to the left
- ㉚ Answer: 000101102 [1 place R.S right means number decreases 2 times]
- ㉛ The result will be 2 times smaller than the initial number.
- ㉜ **Logical binary shift to the left** — shifts binary values to the left and multiplies the number by 2.
- ㉝ **Logical binary shift to the right** — shifts all binary values to the right and divides the initial number by 2.

. Some data can be lost during th LBS.

### How do computers represent text, images and sound?

- ① Text, images and sound all have to be converted to binary so they can be processed by a computer.

Converting text to binary (D+US)

- ② **Character set** — a tool that computers use to convert text to binary.
- ③ There are 2 types of character set: ASCII and Unicode.
- ④ **ASCII (American Standard Code for Information Interchange)** — is a character standard set that converts text to 8-bit binary numbers. That means that it has 256 Characters. (28=256)
- ⑤ **Unicode (Universal character encoding)** — is a character set that converts text to 16-bit binary digits (numbers). That means that Unicode has approximately 65,000 and more characters. (216=65,000+)
- ⑥ Example of ASCII: 101001102
- ⑦ Example of Universal set: 11101111010110012

Converting images to binary

- ⑧ An image is made up of tiny dots called pixels.
- ⑨ **Pixel** — a very small dot of colour that is displayed with many others to create an image.
- ⑩ Binary value 1 could be used to represent the colour black
- ⑪ Binary value 0 could be used to represent the colour white.
- ⑫ **Image resolution** — is the total amount of pixels in an image. The image resolution is calculated in this way (height width).
- ⑬ **Metadata** — additional data that is stored in an image that can provide information such as the dimensions of the image, the time and the date the image was taken.
- ⑭ Computers use (RGB) colour system to represent coloured images. This system mixes the colours red, green and blue in different amounts to create new colour.
- ⑮ **Colour depth** — the number of bits that are used to represent each pixel in an image.
- ⑯ The greater the number of bits, the greater the range of colours that can be represented. (greater the quality)

- ⑩ If the colour depth of an image is increased, the image will be more realistic and with a better quality as more colours will be added.


- ⑪ If the colour depth is decreased, the quality of image would also decrease, and the image would be less realistic.

- ⑰ If the resolution of an image or the colour depth will increase, more data will be required to be stored in an image. That means that the file size of the image will increase.
- ⑱ More pixels = more data = larger file size of an image.

. Sampling — is the process of measuring the amplitude of a sound wave at regular time intervals ------->


Converting sound to binary

- ⑲ To convert a sound into binary, computers: microphone records measurements of the amplitude of the sound wave at regular time intervals. Each measurement is converted to binary and stored.
- ⑳ **Sound sample** — a little piece of sound that is recorded at regular time intervals.
- ㉑ Sound value = amplitude of sound wave
- ㉒ Time samples = the intervals of time.
- ㉓ **Sampling rate** — the number of samples taken per second. Sample rate is measured in hertz (Hz)
- ㉔ 1 hertz is equal to 1 sample per second
- ㉕ A common sample rate is 44.1 (kHz)
- ㉖ **More samples** — more data required to be stored.
- ㉗ **Sample resolution** — the number of bits that are used to store each sound sample. (aka bit depth)

The accuracy of recording affected by SR and Sample Resolution

### Measuring data storage

| **Unit**       | **Description**                 |
| -------------- | ------------------------------- |
| Bit (b)        | The smallest unit of data.      |
| Nibble         | There are 4 bits in a nibble    |
| Byte (B)       | There are 8 bits in a byte      |
| Kibibyte (KiB) | There are 1024 bytes in it.     |
| Mebibyte (MiB) | There are 1024 Kibibytes in it  |
| Gibibyte (GiB) | There are 1024 Mebibytes in it  |
| Tebibyte (TiB) | There are 1024 Gibibytes in it  |
| Pebibyte (PiB) | There are 1024 Tebibytes in it. |
| Exbibyte (EiB) | There are 1024 Pebibytes in it. |

One bit (bit) = One binary digit.


Calculating the size of a file

- ① In 8-bit colour image, one pixel = 8 bits
- ② Formula: (number of images ) the resolution of the image colour depth of the image.
- ③ Task: to find the size of file that has
    - 10 images in the file
    - Image resolution is (100px 150px)
    - Colour depth is 8-bit colour.

Solution

- ④ 100150=15,000 pixels in an image
- ⑤ 15,0008=120,000 bits in an image
- ⑥ 120,00010=1,200,000 bits in total in file
- ⑦ 1,200,0008=150,000 bytes
- ⑧ 150,0001024=146.5 KiB (one decimal place)

Answer: 146.5 KiB


Calculating the size of sound track (file)

- ⑨ Formula: sample rate sample resolution length of soundtrack (duration)
- ⑩ Task: to calculate the size of a sound file that contains:
    - length of 30 seconds
    - sampling (sample rate) of 44,100 hz
    - sample resolution of 8 bits

Solution

- ⑪ 441008=352,800 bits per second
- ⑫ 352,80030=10,584,000 bits in the file.
- ⑬ 10,584,0008= 1,323,000 bytes Answer

> **Uncompressed file size**
>
> Image size (bits) = width in pixels × height in pixels × colour depth.
>
> Audio size (bits) = sample rate × bit depth × duration in seconds × number of channels.

### Data compression

- ① **Compression** — a method that uses an algorithm to reduce the size of a file.

The Benefits of compression (EQ)

- ② Less storage space is needed to store the file
- ③ It will take less time to transmit the file from one device to another.
- ④ It will take less time to upload and download the file.
- ⑤ Less bandwidth is needed to transmit the file over the internet.
- ⑥ There are two types of compression:
    - lossy — removes data permanently
    - lossless — alters the data temporarily
- ⑦ **Lossy** — a compression method that reduces the size of a file by permanently removing data that is unnecessary. This data can be colours and sounds that humans cannot hear or see. Lossy can also reduce the image resolution.

. Lossy compression is used in an image or a sound file.

- ⑧ **Perceptual music shaping** — an algorithm, used in lossy compression, that removes sounds that are not normally heard by human beings. This algor. is used in the file format MP3. (The size of a sound file can also be reduced by decreasing the sample rate and the sample resolution.) (Additional info)
- ⑨ **Lossless** — a compression method that reduces the size of a file by temporarily altering the data. This method is mostly used in text files.
- ⑩ **Run length encoding (RLE)** — is a lossless algorithm that groups together repeating patterns and indexes them to reduce file size.

### Examples of lossless and lossy compressions

File formates of lossy compression

- ① JPEG (.Jpg or .jpeg)
- ② MP3 (.mp3)
- ③ MPEG (.mp4)

File formates of lossless compression

- ④ PNG (.png)
- ⑤ flac (.flac)
- ⑥ ZIP (.zip)

<a id="chapter-2"></a>

## 2. Data transmission

### Definitions and useful statements

- ① Sometimes, the data that is stored in a file can be very large. It means that it would not be possible to transmit this data from one device to another.

. Therefore, for the data to be transferred, it has to be broken down into very (small units) called Pockets. (The process of sending data is called Data transmission)

> **Key Point**
>
> Transmission methods determine how bits travel. Error detection checks integrity, while encryption protects confidentiality.

### Packets of data

- ① **Packet** — a small unit of data on which the data in a file is broken into in order to be transmitted from one device to another.
- ② Each packet of data contains 3 different sections: Packet header, Payload, Trailer.
- ③ **Packet header** — a section of a packet that contains information, such as destination address, packet number, originator address.

EQ ④ Internet protocol (IP) adress — the unique address that is given to a device when it is connected to a network. (That means that IP is a destination address where data is being sent.) additional

- Originator address — the initial address of sender.
- Destination address — where the data is being sent
- Packet number — to make the order of packets
- ④ **Payload** — the actual data that the user is sending to the receiver. (That data is divided into small units to be sent as the payload in each packet.) additional
- ⑤ **Trailer** — a section of a data packet that contains the marker to indicate the end of the packet, and also the data for any error detection systems that are being used.

### Packet switching

- ① **Packet switching** — a method of data transmission where data packets are sent individually, via the most efficient routes across the network
- ② **Network** — computers and devices that are joined together using cables or wireless technology
- ③ **Router** — a network component that examines a data packet to obtain its destination address and then send the packet to this address. (functions)

. Each data packet can be sent across a different pathways until they reach their final destination.


Methods of data transmission (Ch. 2.5)


5 types of transmission

- ④ Serial data transmission
- ⑤ Parallel data transmission
- ⑥ Simplex data transmission
- ⑦ Half-duplex data transmission
- ⑧ Full-duplex data transmission
- ⑨ Serial and parallel data transmission involve the number of wires that are used to transmit the data, and how many bits of data are sent at a time.
- ⑩ **Serial data transmission** — a data transmission method where data is sent one bit at a time via a single wire.
- ⑪ **Parallel data transmission** — a data transmission method where data is sent in multiple bits at a time via multiple wires/channels
- ⑫ **Simplex data transmission** — a data transmission method where data is transmitted in one direction only.
- ⑬ **Half-duplex data transmission** — data is transmitted in both directions, but only in one direction at a time (a transmission method)
- ⑭ **Full-duplex data transmission** — a data transmission method where data is transmitted in both directions, at the same time.

Advantages and Disadvantages of Serial data transmission


Advantages (Example: USB cable)

- ⑮ As data is sent one bit at a time, it should arrive in order of sequence. This means there is less chance of the data being spoiled. (not in order) (less interference).
- ⑯ As data is sent along or through a single wire, there is less chance of interference. This means that there is less chance of error happening in the data.
- ⑰ Only one wire is needed for a serial transmission cable, therefore, it is cheaper to manufacture and also cheaper to buy. (Less money required to make serial data transmission occur.)

Disadvantages of series DT

- ⑱ As data is sent one bit at a time, so the transmission of data is slower.
- ⑲ Additional data may need to be sent to indicate to the receiving device when the data transmission has started and stopped. These are called a start bit and a stop bit.

Advantages and disadvantages of Parallel data transmission


Advantages (Example: printer)

- ⑳ As data is sent multiple bits at the same time, so the transmission of data is quicker.
- ㉑ Many computers and devices use parallel data to transmit data internally. Therefore, there is no requirement to convert this to serial data transmission to transmit the data across a network

( The first point is important )


Disadvantages

- ㉒ As data is sent multiple bits at the same time, bits do not arrive in order and need to be reordered after the transmission. That increases the risk of the data being skewed (being in incorrect order).
- ㉓ As data is sent along multiple wires, there is more chance of interference. This means that there is more chance of error occurring in data.
- ㉔ Multiple wires are needed for a parallel transmission process, therefore, it is more expensive to manufacture and also more expensive to buy.

. Interference — a data disruption, such as electromagnetism, that may happen when data is transmitted.


Notes + Summary

- ㉕ Serial DT is suitable for long distances
- ㉖ Parallel DT is suitable for short distances

Simplex data transmission

- ㉗ In simplex data transmission, data is transmitted from one device to another in only one direction.
- ㉘ Examples of Simplex data transmission:
    - Keyboard → Computer
    - Mouse → Computer
    - Radio stations → listeners ears / another radio station

Half-duplex data transmission

- ㉙ In half-duplex data transmission, data can be transmitted in both directions between the devices, but only in one direction at a time.
- ㉚ Examples of Half-duplex data transmission:
    - Wi-fi (Example of parallel data transmission: Printer)
    - Walkie-talkies (рáция)
    - Headset with microphone

(You can either speak or listen at a time)


Full-duplex data transmission

- ㉛ In full-duplex data transmission, data can be transmitted in both directions between the devices, at the same time.

Examples: • Phone conversation

- Video conference
- Zoom meeting

Other different types of Data transmission

- ㉜ DT can divide into 2 branches by types: Serial or Parallel.
- ㉝ Then it can be either simplex, half-duplex or full-duplex.

### Examples

- ① Serial simplex connection
- ② Parallel half-duplex connection
- ③ Serial full-duplex connection

Simplex, half-duplex and full-duplex involve the direction of data transmission

### Error checking methods

- ① During the process of data transmission, interference can occur. That can cause data to be lost, data to be gained and data to change.
- ② To prevent any errors in data, several (5) error checking methods are used.

Types of error checking methods

- ③ Parity check
- ④ Checksum
- ⑤ Echo check
- ⑥ Automatic repeat request (ARQ)
- ⑦ Check digit

Parity check

- ⑧ **Parity check** — a type of error checking method that adds an additional bit to each byte to create an odd or even sum of 1s in a binary number. There are 2 types: Odd Parity check
- ⑨ **Odd Parity check** — the total number of 1s in a binary number, including the parity bit, is odd.
- ⑩ **Even Parity check** — the total number of 1s in a binary (digit) number, including the parity bit, is even.
- ⑪ After transmission, the receiving device will check each byte of data for errors. If an odd parity check was used, and the device finds a byte that has an even number of 1s in it, this device signals that an error has occurred with this byte.

Advantages and Disadvantages of Parity Check


Advantages

- ⑫ **Real-Time Error Detection** — means that Parity Check can detect errors immediately.
- ⑬ Only requires a single extra bit for error detection.
- ⑭ Easy to implement in hardware and software.

Disadvantages

- ⑮ **Limited Error Detection** — Parity Check cannot detect errors when some bits will not be in a correct order, if the number of 1s in a byte is correct.
- ⑯ Parity Check only detects errors, but does not correct them.

### Example of Parity Check

- ① 1011010. to apply even parity check, I need to add 0 as a parity bit to the left of the binary number
- ② However, in order to perform odd parity check, I need to add another 1 to the left of the binary number.

one byte


Answer: ① 01011010 (even PC)


↑


Parity bit

- ③ 11011010 (odd PC)

↑


Parity bit


Checksum method

- ④ **Checksum** — a type of error detection method that performs a calculation on the data to create a checksum value. Checksum values are compared after transmission to see if they match. If the result will consist only 1s, it means no error occurred.

How does Checksum work?

- ⑤ The data should be divided into 8-bit, 16-bit or even 32-bit parts, if the binary number is very long.
- ⑥ All parts are added together by using binary addition.
- ⑦ Then, the sum is inverted or complemented (1->0; 0->1). The complemented sum is called a checksum.
- ⑧ Then, the data with checksum to is sent to the receiver, and the receiver finds the sum.
- ⑨ After finding sum, the receiver should add the sum with checksum.
- ⑩ If the result only consists of 1s, No error occurred.

Advantages of Checksum method

- ⑪ Easy to implement in hardware and software.
- ⑫ Very effective to use in error checking
- ⑬ Widely used in many networking protocols.

Disadvantages of Checksum method

- ⑭ Cannot detect all types of errors.
- ⑮ Not secure / Vulnerable to undetected errors

Echo check method

- ⑯ **Echo check** — a type of error detection method that sends a copy of the transmitted data back to the sender. If they do not match, it means an error has occurred.

Advantages

- ⑰ Simple to implement in Software and hardware.
- ⑱ Detects errors in data immediately.

Disadvantages of echo check

- ⑲ Does not detect all types of errors. If the data is corrupted both ways in exactly the same way, the error will not be noticed.
- ⑳ Increases transmission time.

Automatic repeat request (ARQ)

- ㉑ **Automatic repeat request (ARQ)** — a type of error detection method (error checking method) that uses acknowledgement and timeout to see if data has arrived correctly after transmission.
- ㉒ ARQ can work by using either positive or negative acknowledgement and timeout.
- ㉓ **Acknowledgement** — a message that is sent from one device to another to confirm whether data is received correctly or not.
- ㉔ **Timeout** — a period of time that a sender waits for an acknowledgement from the receiver.

Positive acknowledgement method

- ㉕ The sending device transmits the first data packet.
- ㉖ The receiving device receives the data and checks it for errors.
- ㉗ Once the receiving device knows that the data is correct and was sent without any errors, it sends a positive acknowledgement back to the sending device.
- ㉘ When the sending device receives this positive acknowledgement, it knows there is no error in the data (sent) transmitted, and it sends the next data packet.
- ㉙ If the sending device does not receive a positive acknowledgement within a set timeframe, a timeout occurs.
- ㉚ When a timeout occurs, the sending device will resend the data packet. It will keep doing this process when a timeout occurs, until the sending device receives a positive acknowledgement.

Negative acknowledgement method

- ㉛ The sending device transmits the first data packet
- ㉜ The receiving device receives the data packet and checks it for errors.
- ㉝ **If the receiving device detects NO errors, no action is taken** — no acknowledgement is sent back to the sending device. It will continue transmitting other data packets one by one.
- ㉞ If the receiving device detects some errors, it will send a negative acknowledgement back to the sender.
- ㉟ If the sending device receives a negative acknowledgement, it knows that the data was sent incorrectly and there is are some errors in it, so the sender resends the data packet.
- ㊱ A timeout is set by the sending device when it sends the data. This is just so that the sending device knows that if it does not receive a negative acknowledgement during that period of time, it sends the next data packet.

Check digit Method

- ㊲ **Check digit** — a type of error checking method that is used for data entry. A calculation is performed on the data entered to create a value. Check digit values are compared to see if the data entered is correct.

The process of Check Digit

- ㊳ A check digit value is previously calculated from the data that will be entered at some point for example, a barcode number or an ISBN number. This number is stored with the data.
- ㊴ When the data is entered, the barcode is scanned, and the check digit is recalculated from the data entered.
- ㊵ If the previously calculated check digit and the stored check digit match, the data is correct. If they do not match, the data entered is incorrect

### Encryption

- ① **Encryption** — is a method of securing data for storage or transmission that mixes it and makes it meaningless.
- ② **Plain text** — data before encryption
- ③ **Encryption key** — a type of algorithm that is used to encrypt data.
- ④ **Cipher text** — meaningless, unreadable data that is formed after encryption was applied to normal data (plain text)
- ⑤ There are 2 methods of encryption: symmetric and asymmetric.
- ⑥ **Symmetric encryption** — a type of encryption that uses the same key to encrypt and decrypt data.
- ⑦ **Asymmetric encryption** — a type of encryption that uses 2 different keys to encrypt and decrypt data.

. Symmetric — easier to hack (used for less important data)


. Asymmetric — harder to hack and it is used for very important data


Process of Symmetric encryption

- ⑧ Plain text is encrypted into cipher text by using an encryption key
- ⑨ The cipher text and the encryption key are sent separately to the receiving device.
- ⑩ The same key is then used to decrypt the cipher text back into plain text.

Process of Asymmetric encryption

- ⑪ Plain text is encrypted into cipher text using a public key.
- ⑫ The cipher text is transmitted to the receiving device
- ⑬ The cipher text cannot be decrypted by using the public key, it is decrypted by using a private key

. Public key — an encryption key that is visible to everybody


. Private key — an encryption key people cannot see and it is keeped classified.


(Chapter 2.4)


The universal serial bus (USB) interface

- ⑭ **USB (universal serial bus)** — an industry standard that is used to transmit data.
- ⑮ **USB port** — a socket that is a part of a device or computer that enables a user to insert a USB cable.
- ⑯ **USB cable** — a type of transmission media that uses the USB method to transmit data.
- ⑰ **USB connection** — a collective name for using a USB cabel plugged into a USB port to transfer data from one device to another.
- ⑱ **USB device** — the name of a device that plugs into a USB port on a computer.
- ⑲ **Ethernet** — another type of connection that can be used to transmit data within a network
- ⑳ **USB method** — a serial transmission method used for transmitting data from one device to another.

The advantages of USB interface

- ㉑ It is a simple interface. The USB cable to device can only fit into the USB one way. Therefore, it means less errors in connecting devices are likely to be made.
- ㉒ The speed of USB connection is relatively high, so data can be transferred quickly.
- ㉓ The USB interface is a universal standard for connecting devices, therefore a USB port is included in many devices.
- ㉔ When a USB device to cable is inserted into a USB port, it is automatically detected.
- ㉕ A USB connection can also be used to power a device, so it does not need another power source. It can also use this to charge a device, such as a mobile phone or an iPad.
- ㉖ Used in human daily life.

Disadvantages of USB interface

- ㉗ The length of a USB cable is limited, normally to 5 metres.
- ㉘ The transmission speed is relatively high for a USB connection, but it is not as high as other types of connection, such as ethernet.

<a id="chapter-3"></a>

## 3. Hardware

### Definitions and useful statements

- ① **Internet of Things** — the connection of computer systems and everyday devices, using the internet to allow data to be exchanged.
- ② **Central processing unit (CPU)** — a component in a computer system that processes data and instructions
- ③ **Hardware** — the physical components of a computer system (see + touch)

[Вверху страницы пометка]: 3 Parts of CPU: Registers, Control Unit (CU), ALU.

- ④ **Microprocessor** — an integrated circuit that is able to perform many of the functions of a CPU.
- ⑤ The main difference between a CPU and a microprocessor is that Central Processing Unit is responsible for executing instructions, performing calculations, and managing data flow, whereas a microprocessor is a type of CPU used in personal laptops, smartphones, and other devices in order to execute a specific task.
- ⑥ **Embedded system** — a computer system that performs a specific function.

Ex. of ES: Traffic light, a washing machine, digital alarm clock.

- ⑦ **Fetch-decode-execute cycle** — the cycle through which data and instructions are processed in a computer.
- ⑧ **Architecture** — the design of a computer system, including the components it contains.

[Вверху страницы пометка]: 3 Main parts of VNCS: CPU, Input/Output d., Main memory

- ⑨ **Von Neumann computer system** — is a design for a computer system where CPU, memory, and input/output devices all share a single communication path called a bus. It uses one memory space for both data and instructions, meaning the CPU fetches both from the same place.

Basic representation of the fetch-decode-execute cycle

- ⑩ **Fetch stage** — the stage where the instruction is fetched into the Central processing unit (CPU).
- ⑪ **Decode stage** — the stage where the instruction is decoded in the CPU (central processing unit).
- ⑫ **Execute stage** — the stage where the instruction is executed by the Central processing unit (CPU).

> **Key Point**
>
> The CPU repeatedly fetches, decodes and executes instructions. Registers hold the data and addresses needed during this cycle.

### The Fetch Stage

- ① Data and instructions are given to the computer through input devices
- ② When the data and instructions are input, they are stored in RAM (random access memory).
- ③ If a user wants to open a file that is stored on the hard drive, this data would be sent to RAM also.
- ④ In order for the data and instructions to be processed, they need to be brought from RAM to CPU
- ⑤ A component in CPU, called the program counter (PC), stores an address. This address belongs to the next instruction that needs to be proceeded (processed). The details of this address will be a location in RAM
- ⑥ This address stored in the PC needs to be sent to another component in the CPU called the memory address register (MAR) by using the address bus.
- ⑦ Once the MAR has received the address it now knows where to find the instruction in the RAM.
- ⑧ To retreive the instruction, the MAR needs to send the address to the location in RAM by using the address bus again.
- ⑨ Once the address is received at the location in RAM, the data stored in this location (Instruction e.g.) is sent to a component of the CPU called the memory data register (MDR).
    - The instruction is sent to the MDR by using the data bus.
- ⑩ When the MDR (memory data register) receives the instruction, it sends it to the Current instruction register (CIR)
    - The MDR uses the data bus to send the instruction to the CIR.
- ⑪ **Current instruction register (CIR)** — is a register that counts as a part of a CPU component called the control unit (CU). It stands for decoding.
    - + A program counter will be increased by 1
- ⑫ **Input device** — a device that allows data to be entered into a computer system.
- ⑬ **RAM (Random Access memory)** — a component in the CPU that holds data and programs that are currently in use. It also stores data temporarily.
- ⑭ **Hard Drive** — a storage device that stores data permanently until it is deleted by the user.
- ⑮ **Program counter (PC)** — a component in the CPU that stores the address of the next instruction to be processed.
- ⑯ **Address** — a memory location in random access memory (RAM).
- ⑰ **Memory address register (MAR)** — a component in the CPU that holds the address of the data or instruction to be located in RAM.
- ⑱ **Address bus** — wires used for the transmission of addresses between components in a computer.
- ⑲ **Memory data register (MDR)** — a component in the CPU that holds the data or instructions that are fetched from RAM.
- ⑳ **Data bus** — wires used for the transmission of data and instructions between components in a computer.
- ㉑ **Current instruction register (CIR)** — a register that is built into the control unit (CU) that, in turn, holds the current instruction that is being processed in the CPU.
- ㉒ **Control unit (CU)** — the component in the central processing unit (CPU) that controls all the operations in the CPU.
- ㉓ **Instruction set** — a set of commands that can be processed by a certain (CPU).

Diagram


![CPU registers and buses during the fetch stage](computer-science-diagrams/cpu-ram.png)

- CU - Control unit

### The Decode stage

- ① The decode stage of the cycle begins when the instruction is received by the CU (Control unit).
- ② Control Unit (CU) is the unit in the CPU that decodes the instruction
- ③ It is essential to decode the instruction in order to understand what should the CPU do in order to execute
- ④ To decode an instruction, the CU uses an instruction set.

### The execute stage

- ① The execute stage is when any actions that are required for the instruction are carried out.
- ② If mathematical and logical calculations are required, the data used in the process is sent to the arithmetic logic unit (ALU)
- ③ Interim values may be created during those calculations. (stored in ACC)
- ④ Once any calculations have been performed, the actions for the instructions can be performed. For example, a file can be opened.
- ⑤ Control Unit (CU) sends signals to all the components in the CPU to tell them when they need to perform their different roles in computer system.
    - The (CU) uses control bus to send these signals.
- ⑥ **Arithmetic logic unit (ALU)** — the component in the CPU that performs all mathematical and logical operations required when processing data and instructions.
- ⑦ **Accumulator (ACC)** — a register that is built into the (ALU) that stores the result of any interim calculations.
- ⑧ **Control bus** — wires used for the transmission of control signals between components in a computer.

### Factors that affect the performance of a CPU.

- ① The performance of a CPU refers to how quickly the CPU can process an instruction. This is important as the more instructions that can be processed in a second, the higher the performance of the CPU.
- ② There are 3 main factors that can affect the performance of CPU:
    - Number of cores it contains
    - The clock speed.
    - The size of the cache.
- ③ **Core** — the part of the CPU that contains all the components that are used to perform the fetch-decode-execute cycle.
- ④ **Clock speed** — the number of fetch-decode-execute cycles that can be performed in a second. It is measured in hertz. For example, a CPU that has a clock speed of 1 hertz is able to process one instruction per second.
- ⑤ **Cache** — a type of storage that is built into the CPU, in order to store the most frequently used data and instructions.
- ⑥ If CPU has 2 cores, we call it dual core processor.
- ⑦ If CPU has 4 cores, we call it a quad core processor.
- ⑧ If there are 2 cores in CPU, it means that it can perform two fetch-decode-execute cycles at the same time, one on each core.
- ⑨ Multiple cores also allow a computer to multitask. If it can process more than one instruction at the same time, it can perform more than one task at a time.
- ⑩ A cache makes a computer process data and the instructions faster, as it would be possible to store instructions and data there - no need to spend much time in RAM.
    - Examples of data stored in cache: frequently visited websites, downloaded images.

### Input and output devices

- ① **Input device** — a device that allows data to be entered into a computer system.
- ② **Output device** — a device that can be used to obtain the results of data and instructions that have been processed by a computer.

### Examples of input devices (8)

- ① Barcode scanner ⑥ QR code scanner
- ② Digital camera ⑦ Scanner (2D, 3D)
- ③ Keyboard ⑧ Touch screen
- ④ Microphone
- ⑤ Optical mouse

### Examples of output devices (9)

- ① Actuator ⑤ LCD projector
- ② DLP projector ⑥ LCD screen
- ③ Printer (inkjet) ⑦ Speaker
- ④ LED screen ⑧ 3D printer
- ⑤ Laser printer

### Data Storage

- ① **Primary storage** — a type of storage that is directly accessed by the CPU.
- ② **Secondary storage** — a type of storage that is designed to store data permanently, untill it is deleted by the user. (not directly accessed by the CPU)
- ③ There are two main types of primary storage: (RAM) and (ROM)
- ④ **Random access memory (RAM)** — a type of primary storage and a component of the CPU that holds data and programs that are currently in use and stores data temporarily. The data is deleted when user turns the device off. (volatile)
- ⑤ **Read only memory (ROM)** — a type of primary storage that stores the start up instruction for the computer and it also stores data permanently (stores permanent data). Read only memory is not a component of CPU, as it is located in motherboard.
- ⑥ There are 3 main types of secondary storage: • magnetic; • optical; • solid-state storage
- ⑦ **Magnetic storage** — a type of secondary storage that uses the properties of magnetism to store data.
- ⑧ **Optical storage** — a type of secondary storage that uses lasers to store data.
- ⑨ **Solid-state storage** — a type of secondary storage that uses transistors to store data.
- ⑩ **Hard disk drive** — a type of data storage device that stores permanent data.
- ⑪ **Semiconductor chips** — an electronic circuit, where transistors are set on a semiconductor material, such as silicon.
- ⑫ **Cell** — the intersection of the rows and columns of transistors in solid-state storage.
- ⑬ **Control gate** — a component that controls the flow of electric current
- ⑭ **Floating gate** — a component that can store electrical charge.
- ⑮ **Virtual memory** — a type of memory that can be used when there is no space in RAM. It stores data temporarily.
- ⑯ **Page** — a unit of data.
- ⑰ **Cloud storage** — data storage that is owned by a third party and accessed by the user, by using the internet.
- ⑱ **Server** — a component that acts as a central resource for the storage of data and applications or for providing a service.
- ⑲ **Network** — computers and devices that are joined together by using cables or wireless devices.
- ⑳ **Network interface card (NIC)** — the component in a computer that is used to connect it to a network.
- ㉑ **Router** — a network component that examines a data packet to get its destination address and then forwards the packet to this address.
- ㉒ **Transmission media** — the cables that are used to transfer data in a network.
- ㉓ The hardware devices that are needed to create a network: network interface card (NIC); router; transmission media.
- ㉔ Each (NIC) is given an address called a media access control address (MAC).
- ㉕ **Media access control (MAC) address** — the unique address that is given to a NIC by the manufacturer. It consists of 2 main parts:
    - Manufacturers ID code
    - Serial ID code for the device
    - The address itself is represented in hexadecimal and normally has 6 pairs of numbers (Ex: 34 : 4D : EA : 89 : 67 : B2)
- ㉖ **Data packet** — a unit of data that is used to transmit data across a network.
- ㉗ An IP (internet protocol) address can be either static or dynamic.
- ㉘ **Static IP** — an IP address that does not change each time the device connects to a network.
- ㉙ **Dynamic IP** — a type of an IP address that can change each time the device connects to a network.
- ㉚ An IP address can have different structures, such as an IPv4; IPv6
- ㉛ The main difference is that IPv6 has a significantly larger address space than IPv4, because it uses 128-bit addresses instead of 32-bit ones.

| **Magnetic**     | **Optical Storage**      | **Solid State**    |
| ---------------- | ------------------------ | ------------------ |
| ① HDD            | ① CD  | ① SSD  |
| ② Magnetic tape  | ② DVD                    | ② SD card          |
| ③ Floppy disk    | ③ Blu-ray                | ③ USB Flash Drive  |
| ④ Magnetic strip |                       |                 |
| **Examples**     | **Examples**             | **Examples**       |

: Simplex, half-duplex and full-duplex involve the direction of data transmission

<a id="chapter-4"></a>

## 4. Software

### Definitions and useful statements

- ① **Software** — a series of instructions written in a programming language that tells the computer what to do.
- ② **System software** — a type of software that manages the hardware and software in a computer, and allows communication between these components.
- ③ Two types of system software are the operating system (OS) and utility programs.
- ④ **Operating system (OS)** — is a program that manages the computer, allows the user to communicate with the computer, and allows software to be run.
- ⑤ **Utility programs** — a type of system software that performs house-keeping activities.
- ⑥ **Application software** — a type of software that allows the user to perform a useful task.
- ⑦ **Word processor** — a type of application software that allows the user to create text-based documents.
- ⑧ **Spreadsheet** — a type of application software that performs calculations on data.
- ⑨ **Database** — an example of application software to store and manipulate data.
- ⑩ **Web browser** — an example of application software that allows the user to view and navigate websites.
- ⑪ **Firmware** — is the instructions that are stored in the ROM and are loaded when the computer starts
- ⑫ **Bootstrap** — the first commands loaded when a computer starts, it checks hardware and loads the firmware.

> **Key Point**
>
> System software manages the computer. Application software helps users perform tasks, and translators convert source code into a form that can run.

### Operating system (OS)

- ① The examples for OS are Windows, Linux, macOS, iOS etc. The overall purpose of these operating systems is to allow the user to interact with the hardware.
- ② The OS allows the user to enter data, and outputs data to the user through the interface.
    - There are 3 types of interface:
    - Graphical User Interface (GUI)
    - Command line interface
    - Natural language interface.
- ③ **Interface** — the method by which a user communicates with a computer
- ④ **Graphical User Interface (GUI)** — a type of operating system that includes windows, icons, menus and pointers. (Ex: Windows)
- ⑤ **Command line interface** — a type of OS [далее текст перекрыт пальцем: that requires a user to type commands. (Ex: Linux)]
- ⑥ **Natural language interface** — a type of Operating System that allows the user to type of speak commands.
- ⑦ **Peripheral** — a hardware device, used to input, store, or output data from a computer, that is not directly part of computer itself. All input and output devices are called peripherals
- ⑧ **Driver** — a program that controls a device, for example, a printer or a keyboard.
    - A driver is a software that translates data from the computer to the peripheral and vice-versa.

The roles of Operating System

- ⑨ Providing an interface
- ⑩ Managing files
- ⑪ Managing peripherals and drivers.
- ⑫ Managing memory
- ⑬ Managing multitasking
- ⑭ Managing interrupts.
- ⑮ Providing a platform for running applications.
- ⑯ Managing user accounts.

### Interrupts

- ① **Interrupt** — is a signal that is sent to the processor that temporarily stops what it is doing, so it can deal with something more urgent.
- ② An interrupt can be either software or hardware based.
- ③ **Hardware interrupt** — is activated by an external physical device such as keyboard, mouse in order to get processor's attention.
- ④ **Software interrupt** — is activated by a program or software instruction, not by hardware in order to get Processor's attention.
- ⑤ **Interrupt handler (IH)** — a program that puts interrupts in order based on priorities and urgency.
- ⑥ **Interrupt service routine (ISR)** — a program that retrieves an interrupt and performs the required actions.

The sequence of Interrupts actions

- ⑦ When the processor finishes its current fetch-decode-execute cycle (or before starting the next FDE cycle), it checks the interrupt queue.
- ⑧ It checks whether there is an interrupt with a higher priority than the current task it is processing
- ⑨ If it is, the processor:
    - Stores the current process and fetches the interrupt
    - Checks the source of the interrupt
    - Calls the relevant interrupt service routine (ISR). It controls the interrupt.
    - When the current interrupt finishes, the process resumes or another higher-priority interrupt is fetched.
- ⑩ If there isn't, the processor runs another Fetch-decode-execute cycle.

### Programming languages

- ① **Programming language** — is a language in which the series of instructions that tell the computer what to do is written. Some programs are written in programming language.
- ② Programming languages can be categorised as: high-level, low-level.
- ③ **High-level language** — a type of programming language that uses English-like commands. Examples: Python, Java,[ VB.Net](http://vb.net/).
- ④ A program written in a high-level language is considered portable.
- ⑤ **Portable** — a program that can be run on different computers.
- ⑥ **Low-level language** — a type of programming language that is closer to the computer language. It can be an assembly language or binary code
- ⑦ There are two main types of low-level language: machine code and assembly language
- ⑧ **Machine code** — is an example of a low-level language represented in a binary code.
- ⑨ **Assembly language** — is a code written in mnemonics that allows direct manipulation of the hardware. It must be converted into binary code to run by the CPU.
- ⑩ **Non-portable** — a program that cannot be run on different computers.
- ⑪ **Mnemonic** — an instruction code used in assembly language.
- ⑫ If you write a program in a high-level language, it needs to be converted into machine code before it can be executed.

### Examples

- ① Machine code: 10110000100
- ② Assembly language:

LDD count


ADD 1


STD count

- ③ Python: print("hello my dear friends!")
- ④ HTML / CSS / Scratch are not programming languages.

High-level programming language

- ⑤ Easier for people (users) to understand, read, write, amend.
- ⑥ Easier for people (users) to debug code.
- ⑦ Portable, machine independant
- ⑧ Must be converted into a low-level programming language before it can be run.
- ⑨ One statement can represent many low-level instructions.
- ⑩ Cannot directly manipulate the hardware.

Low-level programming language

- ⑪ More difficult for users to understand, read, write, amend.
- ⑫ Harder for users to debug code.
- ⑬ Not portable, machine dependant.
- ⑭ Machine code does not need converting. Assembly l. must be assembled before execution, but this is faster than from a high-level language.
- ⑮ Several instructions are needed for each high-level language statement.
- ⑯ Can directly manipulate the hardware, for example writing to specific memory locations. This can make the program more efficient in terms of speed and memory usage.

![Boot sequence and software layers](computer-science-diagrams/software.png)


Additional notes for "Data Storage"

- ⑰ **Volatile memory** — is a type of memory that stores data temporarily and loses it when the power is turned off.
- ⑱ **Non-volatile memory** — is a type of memory that stores data permanently and does not lose it when power turns off.
- ⑲ Memory is volatile, whereas storage is non-volatile.

| **Solid State Drive (SSD)** | **Hard Disk Drive (HDD)** |
| --------------------------- | ------------------------- |
| Uses flash memory           | Uses magnetic platters    |
| No moving parts             | Has moving parts          |
| Non-volatile                | Non-volatile              |
| More durable                | Less durable              |
| More expensive              | Cheap                     |
| Usually smaller             | Usually larger            |
| Faster data access          | Slower data access        |
| Uses less power             | Uses more power           |
| Produces less heat          | Produces more heat        |

### Translators

- ① **Translator** — is a type of software that converts code written in one programming language into another. usually from a high-level language to a low-level language (system software).
- ② **Assembler** — is a (type of) translator that converts assembly language into machine code.
- ③ **Interpreter** — is a translator that converts a high-level language into a low-level language and checks one line of code and then executes it before checking the next.
- ④ **Compiler** — is a translator that converts a high-level language into a low-level language. It checks and translates the whole code before running the program.
- ⑤ **Executable file** — is a file produced by a compiler that can be run independent of translation software and does not include the source (P) code

| **Interpreter**                                                                                  | **Compiler**                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Translates one line of code only                                                                 | Translates all lines of code into                                                                 |
| Reports a syntax error as soon as it is picked up, and stops the program running until corrected | Reports all syntax errors at the same time, the program is not run until all errors are corrected |
| Useful when writing a program                                                                    |        |
| Does not produce an executable file                                                              | Produces an executable file                                                                       |
| Source code is required to run the program                                                       | Source code is not required to run the program, only .exe                                         |
| Interpreter software is required to run the program                                              | No other software is required to run the executable file                                          |
| You can test part of program without completing it all                                           | You need to have finished a section of code before testing it                                     |

### Integrated Development Environment (IDE)

- ① **Integrated Development Environment (IDE)** — is a software that allows a user to write, test and run program code.
- ② IDE includes tools and facilities:
    - Editor • Error diagnostics • Translators • Run-time environment.
- ③ An editor of IDE includes features:
    - Auto-completion • Prettyprint
    - Auto-correction • Block minimisation
- ④ **Editor** — is a feature of an IDE that allows the user to enter and change program code.
- ⑤ **Auto-completion** — is a feature of an editor that gives the user options when they start typing a command.
- ⑥ **Auto-correction** — is a feature of an editor that identifies spelling errors and changes them.
- ⑦ **Prettyprint** — is a feature of an editor that changes the colour of text, for example, to highlight key words
- ⑧ **Block minimising** — is a feature of an editor that reduces the number of code blocks by combining or reusing them.
- ⑨ **Run-time environment** — is a feature of an IDE that allows a program to be run and lets the user interact with the program.
- ⑩ An Integrated Development Environment (IDE) provides debugging features:
    - Break points
    - Variable watch window
    - Stepping
- ⑪ **Infrastructure** — is a structure that includes physical components and cables, that are used to connect devices in a network.

───────> (Notes for Network CH5)

<a id="chapter-5"></a>

## 5. The internet and its uses

### Definitions and useful statements

- ① **Internet** — is an infrastructure that allows users to access the world wide web.
- ② Internet is a type of network called a wide area network (WAN)
- ③ **World wide web** — is the collection of all the web pages and websites that are available.
- ④ The world wide web is accessed by using the internet.
- ⑤ **Web page** — is a single page in a website.
- ⑥ **Website** — is a collection of web pages, normally about a related topic or purpose.
- ⑦ **Wide area network (WAN)** — is a network that covers a large geographic area, even the whole world

. Internet ≠ World wide web.

> **Key Point**
>
> The internet connects networks. The web uses those networks to exchange resources. Security controls protect data and access.

### Requesting and retrieving web pages

- ① **Uniform resource locator (URL)** — is a text-based address for a web page that contains the protocol, the domain name and the web page name.
- ② A URL has 3 main components:
    - Protocol • Domain name • Web page name
- ③ **Protocol** — is a set of rules for transmitting data. (part of URL)
- ④ **Domain name** — is a specific part of a URL that contains the unique name for the web server.
- ⑤ **Web page name** — is a part of URL that identifies the specific page or file on a website.

### Example of URL

https://cambridge.org


───┬───  ─────────┬─────── ────┬────


protocol     Domain name    Web page name

- ① **Requesting and retrieving web pages** — is the process where a browser (web browser) asks a web server for a web page and the server sends the page back to be displayed.
- ② **Server** — is a computer that provides services, data and resources to other computers (users) on a network
- ③ **Web browser** — is an application software that retrieves and displays web pages.
- ④ To access the web page, a user types the URL into the address bar of a web server.
- ⑤ **Address bar** — is the part of a web browser where the URL of a website is entered and displayed.
- ⑥ **Domain name server (DNS)** — is a special server that contains a database of domain names and their corresponding IP address.
- ⑦ **Web server** — is a network component where the web pages for a website are stored.
- ⑧ **Hypertext transfer protocol (HTTP)** — is a protocol that is used for the transmission of web pages and related data across the internet.
- ⑨ **Hypertext markup language (HTML)** — is a scripting language that is used to create web pages.
- ⑩ **Cascading style sheet (CSS)** — a scripting language that is used to create the layout and style of web pages.
- ⑪ The HTTP protocol is used to transmit data between a computer and a web server. This data is not encrypted when sent using this protocol.
- ⑫ **Active script** — is a script that runs in a web page to make it more interactive (produces more interactive parts)
- ⑬ Interactive parts of a website are elements that respond to users actions such as buttons, forms, menus, and links.
- ⑭ **Hypertext transfer protocol secure (HTTPS)** — is a secure version of the HTTP that encrypts data for transmission.
- ⑮ **Encryption** — is a method of securing data for storing (storage) and transmission that scrambles it and makes data meaningless.
- ⑯ **Digital certificate** — is a certificate that is awarded (given) to a website if they can prove that they are a real organisation and take measures to securely transmit their data.
- ⑰ **Certificate authority** — is the awarding organisation that checks if another organisation is real and secure before awarding them a digital certificate.
- ⑱ The HTTPS protocol is the standard HTTP protocol with a layer of security, that is either the secure sockets layer (SSL) or transport layer security (TLS).
- ⑲ **Secure sockets layer (SSL) protocol** — is a type of protocol that encrypts data for transmission. It is the protocol that is combined with the HTTP to create HTTPS.
- ⑳ **Transport layer security (TLS) protocol** — is an updated version of the SSL protocol.

Requesting and retrieving web pages

- ㉑ The user types the URL into the adress bar in web browser.
- ㉒ The web browser then sends the URL for the website to (DNS)
- ㉓ The DNS looks through its database of domain names to find the equivalent IP address
- ㉔ If the first DNS does not find it, it sends the URL to the next DNS
- ㉕ When the DNS finds the domain name, it sends the equivalent IP address back to the web browser

. (It is the IP of the web server that stores the website.)

- ㉖ The web browser receives the IP address for the website from the DNS. It now knows where to find the website.
- ㉗ Then, the web browser sends a request to the web server to ask for the web page from the website by using (HTTP) protocol.
- ㉘ When the web server receives a request for a web page, it sends the data for the website, including the HTML, CSS and any active script, back to the web browser using the HTTP/HTTPS.
- ㉙ The web browser then renders the HTML, CSS and runs active script to display the web page.

HTTPS Request (2nd option)

- ㉚ Before the web browser sends a request to the web server to ask for the web pages, it sends a request to the web server asking it to provide a digital certificate.
- ㉛ The web server sends a copy of the digital certificate to the web browser.
- ㉜ The web browser checks if the digital certificate is authentic.
- ㉝ If the certificate is authentic, the web browser will allow communication to continue with the web server and any data that is transmitted between the 2 is encrypted.
- ㉞ If the certificate is not authentic, the web browser will report that the website is not secure.
- ㉟ Each web page is created by using hypertext markup language (HTML), cascading style sheets (CSS) and can include active script such as JavaScript.
- ㊱ The main difference between HTTP and HTTPS is that HTTPS is more secure and encrypts data.
- ㊲ There will be a small padlock at the start of the URL if HTTPS is used. HTTPS can use either SSL or TLS protocol to encrypt the data.

### The purpose of a Web Browser

- ① The main purpose of a web browser is to render HTML, CSS and active script to allow a user to view web pages. It also has other for functions such as recording a user's history and storing bookmarks, favourites and cookies.
- ② **Rendering** — is the method of processing all the web page data, such as HTML, to display the web page.
- ③ **Search engine** — is a software that allows users to find information on the internet by entering keywords and receiving a list of relevant web pages.
- ④ **Address bar** — is the section of a web browser where a user can type the URL.

:


| **🔍 Search engine - Google** | **Web browser - Google Chrome** |
| ----------------------------- | ------------------------------- |
- ⑤ **User history** — is a record made on your web browser of all the web pages that you a user have visited.
- ⑥ **Bookmark** — is a link that can be created to allow a user to quickly find a web page again.
- ⑦ **Tab** — is a website function that allows you to open multiple web pages in the same window.
- ⑧ **Window** — is a viewing area that is created for an application software and files to be opened by a user.
- ⑨ **Navigating** — means moving around web pages, or moving back or forward to previous web pages.
- ⑩ **Cookie** — is a small text file that stores (saves) user's personal data and tracks his online preferences.

. Cookies can either be session or persistent based.

- ⑪ Functions of Web Browser ───────>

### All functions of a Web Browser

- ① It provides an address bar that can be used to type in a URL.
- ② It saves User's history.
- ③ It allows you to bookmark web pages and set web pages as favourites.
- ④ It allows user to open multiple toy tabs at the same time. The browser itself opens into a window on user's computer.
- ⑤ It allows user to navigate between web pages.
- ⑥ It stores cookies and manages the process of transmitting them.

### Cookies 🍪

![Session and persistent cookies](computer-science-diagrams/cookies.png)

- ① **Session cookie** — is a type of cookie that is deleted when the web browser is closed by a user.
- ② **Persistent cookie** — is a type of cookie that is stored by the web browser until it is deleted by the user or due to the expiration.

### Basic functions of Cookies

- ① Storing user's username and password for social media accounts.
- ② Storing your/user's bank card details for buying products and services online.
- ③ Storing products in a virtual shopping cart when user's buying multiple products from an online shop.

Session cookie / vice versa for pc

- ④ When a user visits a website, the web server sends the session cookie to web browser.
- ⑤ If a user closes the web browser, the sc is deleted from it.

### Digital currency

- ① **Digital currency** — is a currency that electronically exists rather than physically.
- ② **Digital currency** — is a currency that only exists electronically. An example can be cryptocurrency and this kind of digital currency is tracked using blockchaining.
- ③ Digital currency is exchanged digitally using computers.
- ④ When the data about the payment with the digital currency is sent from one computer to another, it is encrypted by using the HTTPS protocol.
- ⑤ The payment details for the use of a digital currency can be stored in a persistent cookie.

Types of Digital currency

- ⑥ Cryptocurrencies ② Virtual currency
- ⑦ Central Bank digital currencies.

\* DL - Digital Ledger

- ⑧ **Cryptocurrency** — is a type of digital currency that uses encryption procedures. (Ex: Bitcoin, Ethereum.)
- ⑨ **Blockchain** — is a method that is used to track all the transactions made with a cryptocurrency.
- ⑩ **Digital ledger** — is a database that includes a list of all transactions recorded by the use of blockchain.

How Blockchain and DL work?

- ⑪ User sends payment using a type of digital currency like cryptocurrency. The data is encrypted before it is sent.
- ⑫ The details of the payment are added to digital ledger including a digital signature, time and date stamp. The data is stored for the digital ledger is encrypted and cannot be changed.
- ⑬ The payment arrives with the intended user and only exists electronically.

[Figure 5.18]

### Cyber Security

- ① **Perpetrator** — is a person that carries out an illegal or immoral action.
- ② There are many cyber security threats that exist:
    - Brute-force attack (1)
    - Data interception (2)
    - DDoS attack (3)
    - Hacking (4)
    - Malware (5)
    - Pharming (6)
    - Phishing (7)
    - Social engineering (8)
- ③ The aim of most of the cyber security threats is to steal your personal data to commit identity theft and fraud, or as an act of revenge or activism.
- ④ **Brute-force attack** — is a type of cyber threat that involves repeatedly inputting a password untill the correct one is found, to try and break into an account or device.
- ⑤ There are several cyber security solutions to prevent Brute-force attack:
    - Create a strong password.
    - Limit the number of times a password can be entered.
    - Use biometric password.
    - Use 2-step verification (aka two-factor authentication).
- ⑥ **Biometric password** — is a type of password that uses a person's biological data such as their fingerprint.
- ⑦ **Biometric device** — is a device that allows a user to record and input a biometric password.
- ⑧ Advantages: A BP cannot be guessed. A BP is difficult to fake.
- ⑨ **Two-step verification (aka two-factor authentication)** — is a process that involves inputting a different kinds of data to enter an account or device.

### Data interception (2)

- ① **Data interception** — is a type of cyber threat that includes the unauthorised capture or monitoring of data while it is being transmitted.
- ② **Data packet** — is a unit of data that is used to transmit data across the network, diving it beforehand.
- ③ **Packet sniffer** — is a piece of software that is used to examine data in a data packet.
- ④ Perpetrators use packet sniffer in order to fullfill Data interception. It sends data to them in case if it is useful.
- ⑤ The main solution to prevent DI is to encrypt the data and to check the URL if it uses the HTTPS protocol.

### Distributed denial of service (DDoS) Attack (3)

- ① **DDoS attack** — is a type of cyber threat that targets a web server in order to cause it to crash and prevent (close) access to the web pages that it stores.
- ② **Botnet** — is a network of bots that are created to carry out a DDoS attack.
- ③ **Malware** — is a type of malicious software that is downloaded on a user's computer or device.
- ④ **Bot** — is the name given to a computer that has malware downloaded on it that will cause the computer to be used by a perpetrator in a DDoS attack.
- ⑤ **Zombie** — is the name given to a bot that is not being currently used for a DDoS attack. Overall, it is effectively a dormant or sleeping bot.
- ⑥ **Proxy server** — is a server that can be used as a method of cyber security. It examines (checks) the requests sent by devices to access the web pages stored on a web server.
    - If the proxy server begins to receive too many requests, it begins to allow them pass at a slower rate to prevent web server from crashing.
- ⑦ **Anti-malware** — is a type of software that scans a computer or device with the purpose of finding and removing malware.
    - If Anti-malware finds a match of a file with a malware, it puts the file in a quarantine area. Then A-m will report it to the user and will ask him to delete the file.
- ⑧ To commit a DDoS attack, a perpetrator will create a botnet by sending malware to many computers. Once the attack starts, all bots are used to send the requests to access the web server.

![A server receives excessive traffic from multiple compromised devices](computer-science-diagrams/ddos.png)

### Hacking (4)

- ① **Hacking** — is a type of cyber threat that involves the act of gaining unauthorised access to data. This is normally done to steal of corrupt the data.
- ② **Hacker** — is the name given to a perpetrator that carries out an act of hacking.
- ③ **Firewall** — is a cyber security method (security system) that is used to examine (check) incoming and outgoing data packets from a computer or network. Firewall can be either software or hardware based.
- ④ **Port** — is an entry point into a computer or network. A firewall can close some of them if a hacker can use them for entering the network.
- ⑤ The aim of hacking is to steal, corrupt, or leak your data for criminal activity.

### Malware (5)

- ① **Malware** — is any malicious software that is designed to disrupt user's computer and data.
- ② There are many types of malware:
    - Virus, Worm, Trojan Horse, Spyware, Adware, Ransomware.
- ③ **Virus** — is a malware that replicates itself with the aim of corrupting data or filling up the available memory space in a computer, causing it to crash.
- ④ Virus is not the same as Worm malware.
- ⑤ **Worm** — is a malware that replicates it itself across a network by using vulnerabilities that it finds with the aim of clogging up the bandwidth.
- ⑥ **Trojan horse** — is a malware that disguises itself as legitimate software to trick users into installing it, allowing unauthorised access or harmful action on a computer.
- ⑦ **Spyware** — is a malware that spies on user's actions while he is using a computer. It secretly collects information and sends it without user's knowledge.
- ⑧ **Adware** — is a malware that automatically creates and displays popup advertisements.
- ⑨ **Ransomware** — is a malware that locks or encrypts user's data to stop them from gaining an access to it until money is paid.
- ⑩ There are several solutions to avoid malware:
    - Anti-malware, Antivirus, Anti-spyware, firewall, caution while downloading any software, a data backup.
- ⑪ **Anti-virus** — is a type of software that scans a computer for viruses with the purpose of finding and removing them.
- ⑫ **Data backup** — is a copy of data that is stored separate from the computer and can be used in case the original data is stolen.
- ⑬ The difference between Virus and Worm is that a virus attaches itself to a file or program and spreads when the infected file is used whereas worm spreads automatically across networks without user's participation.

![A firewall filters traffic between the user’s device and the internet](computer-science-diagrams/firewall.png)

### Pharming (6)

- ① **Pharming** — is a type of cyber threat that involves downloading malware onto user's hard drive, that redirects a request aimed at a genuine website to a fake website instead. The fake website will encourage the user to input their personal data, allowing it to be stolen.
- ② **Hard drive** — HDD (Device) mag.
- ③ There are many solutions to prevent pharming:
    - Check if the URL is correct
    - Check if the website uses HTTPS
    - Check if the layout is the usual one
    - Use Anti-malware software
    - Visually check the website.
    - Download data only from trusted sources.

[Снизу пометка со стрелкой]: 👇 Important info ┘


![Pharming redirects a website request to a fraudulent site](computer-science-diagrams/pharming.png)

### Phishing (7)

- ① **Phishing** — is a type of cyber threat that involves sending a user a fake email that is designed to look genuine. It will encourage the user to provide their/his personal data either by clicking a link to a fake website, or by responding to the mail.
- ② There are many solutions to prevent phishing:
    - Check if the email is written in a formal tone.
    - Check if the email has been personalised or addressed in a general way.
    - Check if the url is correct
    - Check if the site is secured by using HTTPS
    - Change your password and enter the incorrect one.

### Social Engineering (8)

- ① **Social engineering** — is a type of cyber threat that involves manipulating or deceiving people into providing confidential or personal data.
- ② Phishing is a form of Social engineering.
- ③ The aim of SE is: to steal money, hack into user's computer and identity theft.
- ④ Solutions: Access level and awareness about Social engineering.

Additional Exam Notes (AEN)


IPv4 (Difference)

- ⑤ Uses denary numbers between 0-255
- ⑥ Represented by as 4 blocks
- ⑦ Each block is separated by full stops (dots)
- ⑧ Each block is 8 bits, each address is 32 bits\* *\*Note: 1 byte and 4 bytes*
- ⑨ Provides only over 4 billion unique addresses for all people. (232)

IPv6 (Difference)

- ⑩ Uses hexadecimal numbers
- ⑪ Represented as 8 blocks
- ⑫ Each block is separated by colon :
- ⑬ Each block is 16 bits\* and each address is 128 bits\*. *\*Note: 2 bytes and 16 bytes.*
- ⑭ Provides over one billion per person. (2128) unique addresses per person.
- ⑮ **Access level** — is the amount of direct access a user is given to data and resources.

. IPv = Internet Protocol version (4, 6)

<a id="chapter-6"></a>

## 6. Automated and emerging technologies

### Definitions and useful statements

- ① **Automated system** — is a system that performs actions without human intervention.
- ② The components of an AS:
    - Sensors ; • Microprocessor ; • Actuators
- ③ Some of the components play a crucial role in automated system
- ④ **Sensor** — is an input device that captures physical changes in the environment and sends the data to a computer.
- ⑤ **Microprocessor** — is an integrated circuit that can perform many functions of a CPU. *(specific task)*
- ⑥ **Actuator** — is a mechanical part that causes another device or part to move. *(output device)*
- ⑦ **Analogue data** — is a continuous data that can be any value within a range.
- ⑧ **Digital data** — is a discrete data that is stored as 1s and 0s.
- ⑨ Sensors only read analogue data, whereas the microprocessor only understands binary (digital) data.

. Therefore, the sensor first sends the data to an analogue-to-digital converter to convert the data into binary.

- ⑩ Then this data is sent to the microprocessor that processes it.

![Automated control system with a feedback loop](computer-science-diagrams/feedback.png)

- ⑪ **Automation** — is the use of technology, computers and machines to control and operate processes automatically with little or no human involvement.
- ⑫ When evaluating the use of automation you can consider:
    - Initial cost | • Running cost
    - Safety | • Replacing human jobs
    - Continuous work | • Precision

> **Key Point**
>
> An automated control system uses sensor readings to decide whether an actuator should act. Feedback lets it check the result.

### Example (1) about Industry

- ① Initial cost: Very high
- ② Running cost: Very high *(maintenance)*
- ③ Safety: More safe as there are no distractions.
- ④ Replacing human jobs: Can replace some jobs, whereas more people will be required to maintain the system.
- ⑤ Continuous work: can be possible, so the productivity ramps up.
- ⑥ Precision: High *(rare errors)*

### Robotics

- ① **Robotics** — is the creation and management of robots.
- ② **Robot** — is a machine that replicates/copies human actions and movements.
- ③ Robots have numerous components:
    - Mechanical structure *(body of robot)*
    - Electrical components

/          │          \\


Sensors  Microprocessors  Actuators

- ④ One of the features of a robot is that it is programmable. A program can be written for the robot to follow.
- ⑤ **Programmable** — means that a program can be written for a robot to follow *(program contains instructions)*
- ⑥ Robots use an Automated system to perform tasks.
- ⑦ A robot contains a mechanical structure, electrical components including the parts of an automated system, and it can be programmed to perform specific actions.
- ⑧ Robots can be found in various areas, for example, medicine and transport, and have advantages and disadvantages in each context.

| **\*\* Advantages \*\***              | **\*\*☒ Disadvantages \*\***                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| • Continuous work                     | • High cost                                                                       |
| • High accuracy                       | • People's job loss                                                               |
| • Capacity to work in dangerous zones | • Limited decision making                                                         |
| • Increased productivity              | • Need for new more skilled workers and specialists to maintain and teach robots. |
| • Reduced labour costs *(long term)*  | • Possible system failure                                                         |
| • Can do/perform repetitive tasks     | • Power dependance *(need electricity to operate)*                                |

### Types of Sensors

- ① **Acoustic sensor** — is a type of sensor that measures the level of sound in an environment.
- ② **Accelerometer sensor** — is a type of sensor that measures acceleration including changes in speed or direction of movement.
- ③ **Flow sensor** — is a type of sensor that measures the amount of liquid, gas or steam that is flowing through a certain environment.
- ④ **Gas sensor** — is a type of sensor that detects and measures the presence and concentration of a gas in a certain atmosphere.
- ⑤ **Humidity sensor** — is a type of sensor that measures the level of humidity / moisture in a certain atmosphere.
- ⑥ **Level sensor** — is a type of sensor that measures whether a substance is at certain level.
- ⑦ **Infra-red sensor** — is a type of sensor that measures infra-red radiation. This type of radiation can be emitted in different amounts by both objects and people.
- ⑧ **Light sensor** — is a type of sensor that measures the ambient and direct light in a certain environment.
- ⑨ **Magnetic field sensor** — is a type of sensor that measures the presence of magnetic field that may be emitted by an object.
- ⑩ **Moisture sensor** — is a type of sensor that measures the amount of water that is present in a substance.
- ⑪ **PH sensor** — is a type of sensor that measures the pH level of a substance.
- ⑫ **Temperature sensor** — is a type of sensor that measures the temperature of a substance/object by a direct touch or capturing data from the environment.
- ⑬ **Pressure sensor** — is a type of sensor that measures pressure created by air, gas or solid.
- ⑭ **Proximity sensor** — is a type of sensor that detects and measure the presence and closeness of an object without touching it.

. It does it by emitting electromagnetic radiation / waves. Then, the signal hits a nearby object and the signal reflects back to proximity sensor which detects the object and sends data to the processor (microprocessor).

### Artificial Intelligence (AI)

- ① **Artificial intelligence (AI)** — is an area of computer science that looks at creating machines that can think and perform tasks that require human brain.
- ② There are some areas in AI:
    - Image recognition / Speech recognition
    - Natural language
    - Computer games
    - Diagnosis systems
- ③ There are many features of AI:
    - Collection of data
    - A set of programmed rules
    - The ability to reason
    - The ability to learn and adapt
- ④ **Machine learning** — is a type of Artificial intelligence that allows computers to learn from data and improve their performance without being programmed by humans.
- ⑤ Machine learning can either be supervised or unsupervised.
- ⑥ **Supervised machine learning** — is a type of machine learning where the system is trained that has both the input and the correct output. *(user provides data)*

Страница 89 (изображение 5 — правая сторона) и Страница 90 (изображение 6)


[ Внимание: Страница 89 и Страница 90 на фотографиях дублируют друг друга]

- ⑦ **Unsupervised machine learning** — is a type of machine learning where the system is trained using data that has no labels or correct answers. The system tries to find what the data contains on its own. *(no user interaction needed)*
- ⑧ **Expert system** — is a system that attempts to replicate the knowledge of an expert (professional).
- ⑨ An expert system has 4 components:
    - (A) Knowledge base ┐
    - Rule base          │
    - Inference engine   ┼─ ── (4)
    - User interface     ┘
- ⑩ **Knowledge base** — is a part of an expert system that stores the facts.

. Expert system simulates a human expert

- ⑪ **Rule base** — is a part of an expert system that stores the rules based on the knowledge.
- ⑫ **Inference engine** — is a part of an expert system that makes the decisions.
- ⑬ **User interface** — is a part of an expert system that allows the user to communicate with the system by inputting the data and receiving the output (answer).

Exam notes

- ⑭ [Страница оставлена пустой для заметок]
