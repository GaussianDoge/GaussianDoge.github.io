export const projectCategories = [
  { id: "digital", label: "Digital design" },
  { id: "embedded", label: "Embedded systems" },
  { id: "machine-learning", label: "Machine learning" },
  { id: "software", label: "Software" },
];

export const projects = [
  {
    slug: "llm-accelerator",
    title: "LLM Inference Accelerator",
    categoryId: "digital",
    featured: true,
    summary: "A small Llama 2–style model generating up to 189.71 tokens/s on a PYNQ-Z2 FPGA.",
    lead: "We built a standalone text generator on a PYNQ-Z2 FPGA board. Our accelerator runs all five transformer layers, while the ARM processor handles text input and chooses each new token.",
    context: "UCLA · With Yingshi Ye",
    date: "December 2026",
    technologies: ["SystemVerilog", "FPGA", "ARM Cortex-A9", "Vivado", "Vitis"],
    report: "llm-inference-accelerator.pdf",
    links: [
      { label: "Source code", href: "https://github.com/GaussianDoge/llama2_accelerator" },
    ],
    sections: [
      {
        heading: "One array for five layers",
        paragraphs: [
          "We chose Stories260K, a small model with the same decoder structure as Llama 2. A 96-byte program directs one 8 × 8 systolic array through every matrix multiplication. The array multiplies 8-bit integers and accumulates results in 32 bits.",
          "The weights and all 512 positions of the key-value cache fit on chip. The weight bank exceeded a block RAM boundary by just 16 words, so we put the last kilobyte in distributed memory. That left 11 of the board’s 140 block RAM tiles free.",
        ],
      },
      {
        heading: "On the board",
        paragraphs: [
          "At 50 MHz, we measured generation from prompt prefill through serial output, including token selection on the ARM processor. The longer run slowed as the attention unit had to read more of the growing cache.",
        ],
        table: {
          headers: ["Prompt", "Tokens generated", "Tokens per second"],
          rows: [
            ["Lily lives in forest", "503", "144.40"],
            ["Once upon a time", "281", "189.71"],
          ],
        },
      },
      {
        heading: "Checking the output",
        paragraphs: [
          "In a separate Vivado XSim test, we compared the RTL with an independent quantized software model. All 16 generated token IDs matched for each of two prompts. The routed design met the 50 MHz timing constraint with 0.422 ns of setup slack.",
        ],
      },
    ],
    figures: [
      { file: "accelerator-demo.jpg", title: "Live generation over USB–UART", alt: "PYNQ-Z2 board and terminal showing 144.40 and 189.71 tokens per second.", width: 2400, height: 934 },
    ],
  },
  {
    slug: "vector-cpu",
    title: "RISC-V Vector Processor",
    categoryId: "digital",
    featured: true,
    summary: "A four-lane, 32-bit chip fabricated in TSMC 180 nm and tested on a custom board.",
    lead: "I designed a 32-bit scalar core and four-lane vector unit, then helped take the processor from RTL to working silicon. Our chip implements 13 scalar and 7 vector instructions.",
    context: "UCLA · With Louis Tran and Philemon Chan",
    date: "2026",
    technologies: ["SystemVerilog", "RISC-V", "Cadence", "Hammer", "KiCad"],
    report: "risc-v-vector-processor.pdf",
    sections: [
      {
        heading: "Fitting four lanes on the die",
        paragraphs: [
          "I started with an eight-lane arithmetic unit and an FPGA interface. I then proposed a programmable processor, implemented the scalar core and vector extension, and set up the Hammer flow for synthesis, placement, and routing.",
          "The first integrated design exceeded the available area. We cut instruction memory to 32 words and shared one 32-bit memory port between the scalar and vector units. Arithmetic runs on four lanes in parallel, while a full vector load takes four transfers.",
        ],
      },
      {
        heading: "From layout to the bench",
        paragraphs: [
          "I revised the RTL and routing through physical verification and designed the test PCB. The core passed design-rule and layout-versus-schematic checks. After fabrication, we used a PYNQ-Z2 to load programs and a logic analyzer to read the chip’s 8-bit debug port.",
        ],
      },
      {
        heading: "Silicon validation",
        paragraphs: [
          "At 1.8 V, the mixed scalar and vector program returned all 43 expected words on the same cycles at four clock settings. The 15 MHz setting measured 14.29 MHz. The output was unstable at 20 MHz, so the 100 MHz design target remains unverified on silicon.",
        ],
        table: {
          headers: ["Measured clock", "Matching words", "Debug output window"],
          rows: [
            ["1 MHz", "43 / 43", "211.00 µs"],
            ["5 MHz", "43 / 43", "42.20 µs"],
            ["10 MHz", "43 / 43", "21.10 µs"],
            ["14.29 MHz", "43 / 43", "14.77 µs"],
          ],
        },
      },
    ],
    figures: [
      { file: "vector-wirebonds.jpg", title: "Wirebonded processor", alt: "Fine bond wires connecting the fabricated processor to the board.", width: 1024, height: 768 },
      { file: "vector-die.png", title: "Die micrograph", alt: "Fabricated die with 32 perimeter pads.", width: 1614, height: 1595 },
      { file: "vector-bench.jpg", title: "Silicon test setup", alt: "PYNQ-Z2 wired to the test PCB and logic analyzer at the lab bench.", width: 1024, height: 768 },
      { file: "chip-physical-layout.png", title: "Chip layout", alt: "Routed processor core surrounded by I/O and power pads.", width: 1173, height: 1124 },
      { file: "chip-test-board-layout.png", title: "Test PCB layout", alt: "KiCad layout of the traces between the chip and breakout headers.", width: 1010, height: 1025 },
      { file: "chip-test-board.jpg", title: "Assembled board", alt: "Test board with the chip at the center and headers on each side.", width: 2728, height: 2728 },
    ],
  },
  {
    slug: "lisp-interpreter",
    title: "Lisp Interpreter",
    categoryId: "software",
    featured: true,
    summary: "A Python interpreter with lambdas, arity-based dispatch, and exception handling.",
    lead: "I built a Python interpreter for a small Lisp dialect. Programs can pass functions as arguments, return them from other functions, and store them in lists.",
    context: "UCLA · CS 131 Programming Languages",
    date: "Fall 2026",
    technologies: ["Python", "Lisp", "Abstract syntax trees", "Lambda expressions", "Lexical scoping"],
    sections: [
      {
          heading: "Function dispatch by arity",
        paragraphs: [
            "My evaluator walks the abstract syntax tree produced by the course parser. When several functions share a name, it uses the number of arguments, or arity, to choose which definition to run. Each call gets its own local scope.",
        ],
      },
      {
          heading: "Lambda expressions and closures",
        paragraphs: [
            "A lambda expression creates an anonymous function. My interpreter pairs that function with the bindings visible when it was created, forming a closure. This lets each function remember its own values even when a list comprehension reuses the same scope.",
          "Here, adders returns two functions. The first remembers 2 and the second remembers 7. When main calls each function with 5, they produce different sums.",
        ],
        code: `[func adders []
  [comp [lambda [x] [+ x n]]
    [for n in {2 7}]]]

[func main []
  [print [comp [f 5]
    [for f in [adders]]]]]`,
        output: "{7 12}",
      },
      {
          heading: "Exception handling",
        paragraphs: [
            "I implemented try, catch, and throw so programs can raise and handle custom exceptions. When a function throws an exception, the interpreter unwinds nested calls until it finds a try block with a matching catch clause. Division by zero triggers the same mechanism automatically.",
          "The interpreter passed all 19 public tests for the final version of the language. Thirteen checked program output and six checked that invalid programs raised the expected errors.",
        ],
      },
    ],
  },
  {
    slug: "ooo-processor",
    title: "Out-of-Order RISC-V Processor",
    categoryId: "digital",
    summary: "A 32-bit core that schedules instructions dynamically and retires them in program order.",
    lead: "I built a single-issue RISC-V core in SystemVerilog. Instructions can execute as soon as their operands are ready, while a reorder buffer commits their results in program order.",
    context: "UCLA · ECE 189 honors project",
    date: "September – December 2025",
    technologies: ["SystemVerilog", "RISC-V", "Vivado", "XSim"],
    links: [
      { label: "Source code", href: "https://github.com/GaussianDoge/Out-of-Order_RISC-V_Processor" },
    ],
    sections: [
      {
        heading: "Inside the pipeline",
        paragraphs: [
          "A map table and free list assign physical registers to remove false dependencies. Separate reservation stations hold arithmetic, branch, and memory operations until their inputs are available.",
          "The load-store queue tracks memory order. A reorder buffer retires completed instructions in sequence, and checkpoints restore the register map after a control-flow redirect.",
        ],
      },
      {
        heading: "Simulation and synthesis",
        paragraphs: [
          "I tested dependencies, stalls, memory ordering, and branch recovery in XSim. The overall test counted accepted instructions at fetch. The other two tests counted instructions at retirement.",
          "Vivado estimated 32,857 lookup tables, 12,834 flip-flops, and 32.5 block RAMs during synthesis.",
        ],
        table: {
          headers: ["Program", "Instructions / cycles", "IPC"],
          rows: [
            ["Overall", "240 fetched / 260", "0.9231"],
            ["Stores, loads, loops", "68 retired / 139", "0.4892"],
            ["R-type", "21 retired / 28", "0.7500"],
          ],
        },
      },
    ],
    figures: [
      { file: "ooo-architecture.png", title: "Processor architecture", alt: "Block diagram of the RISC-V pipeline from fetch to the reorder buffer.", width: 2918, height: 2087, wide: true },
      { file: "ooo-simulation-overall.png", title: "Overall simulation", alt: "XSim summary of 240 instructions accepted in 260 cycles.", width: 438, height: 237 },
      { file: "ooo-simulation-jwsr.png", title: "Memory and loops", alt: "68 instructions retired in 139 cycles.", width: 441, height: 236 },
      { file: "ooo-simulation-r-type.png", title: "R-type instructions", alt: "21 instructions retired in 28 cycles.", width: 422, height: 237 },
      { file: "ooo-utilization.png", title: "Synthesis estimate", alt: "Vivado synthesis resource estimates for the core.", width: 412, height: 138 },
    ],
  },
  {
    slug: "semg",
    title: "sEMG Keystroke Prediction",
    categoryId: "machine-learning",
    summary: "Decoding typed characters from electrical signals measured at the wrists.",
    lead: "I compared sequence models for turning wrist muscle signals into text. The best model reduced character error rate by 40.7% relative to the baseline on a single participant’s data.",
    context: "UCLA · Machine learning team project",
    date: "January – March 2026",
    technologies: ["Python", "PyTorch", "LSTM", "CTC", "STFT"],
    report: "semg-keystroke-prediction.pdf",
    links: [
      { label: "Source code", href: "https://github.com/GaussianDoge/sEMG_Keystroke_Prediction" },
    ],
    sections: [
      {
        heading: "From muscle signals to text",
        paragraphs: [
          "I used the emg2qwerty pipeline to transform wrist surface electromyography signals into log-spectrograms. We trained recurrent networks, residual models, and a local cross-attention variant using connectionist temporal classification.",
        ],
      },
      {
        heading: "Comparing models",
        paragraphs: [
          "After 150 epochs, a four-layer residual TDS + LSTM model reduced the test character error rate from 22.41% to 13.29%. The local cross-attention variant reached 17.85%. We used data from the same participant for all comparisons, so the experiment leaves performance on new users open.",
        ],
      },
    ],
    figures: [
      { file: "semg-signal-overview.png", title: "Bilateral wrist signals", alt: "Wrist muscle signals aligned with the characters a participant typed.", width: 1096, height: 510 },
      { file: "semg-results-table.png", title: "Model comparison", alt: "Validation and test character error rates after 40 and 150 epochs.", width: 1264, height: 628 },
    ],
  },
  {
    slug: "pid-car",
    title: "Autonomous PID Car",
    categoryId: "embedded",
    summary: "A line-following car that uses infrared sensors and real-time steering corrections.",
    lead: "I programmed an Arduino to steer a car around a marked track. The car placed first in our lab’s lap competition.",
    context: "UCLA · Embedded systems lab",
    date: "September – December 2024",
    technologies: ["Arduino", "C++", "PID control", "Infrared sensors"],
    demo: {
      file: "pid-car-demo.webp",
      poster: "pid-car-demo-still.jpg",
      alt: "The line-following car on the lab track.",
      width: 320,
      height: 568,
    },
    sections: [
      {
        heading: "Tracking the line",
        paragraphs: [
          "I calibrated the infrared sensors against the track and filtered noisy readings before calculating how far the car had drifted from the line. A PID controller converted that error into steering corrections.",
          "On the track, an aggressive correction could send the car oscillating across the line. I adjusted the proportional, integral, and derivative gains through repeated laps until the car could corner reliably at speed.",
        ],
      },
    ],
    figures: [
      { file: "pid-car-closeup.png", title: "Assembled car", alt: "Line-following car with its controller board and wiring.", width: 661, height: 661 },
    ],
  },
  {
    slug: "eventhub",
    title: "EventHub",
    categoryId: "software",
    summary: "An event-sharing app with photos, video, follows, and threaded discussion.",
    lead: "Our team built a web app for discovering events and discussing them. I worked on the event pages, the interactions around them, and the APIs behind those interactions.",
    context: "UCLA · CS 35L team project",
    date: "January – April 2025",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Zustand"],
    links: [
      { label: "Source code", href: "https://github.com/JasonL233/EventHub" },
      { label: "Demo at 5:04", href: "https://www.youtube.com/watch?v=_q9G_yhAYJg&t=304s" },
    ],
    sections: [
      {
        heading: "Keeping discussions in sync",
        paragraphs: [
          "I built React pages for event photos and videos, likes, follows, comments, and nested replies. I connected MongoDB models and Express endpoints to shared client state in Zustand.",
          "When an event changed while a request was still in flight, a late response could leave the page showing stale content. I traced those updates through the application to debug flickering like counts and mismatched comment authors.",
        ],
      },
    ],
    figures: [
      { file: "eventhub-discovery-feed.png", title: "Event discovery feed", alt: "EventHub feed with search, profiles, and event posts.", width: 1535, height: 964 },
    ],
  },
  {
    slug: "meow-talk",
    title: "Meow Talk",
    categoryId: "software",
    summary: "A mobile video chat app that connects participants directly through WebRTC.",
    lead: "I built a React Native video chat app that lets multiple participants join the same conversation through direct peer connections.",
    context: "Independent project",
    date: "Started July 2025",
    technologies: ["WebRTC", "React Native", "Firebase", "Firestore"],
    sections: [
      {
        heading: "Connecting peers",
        paragraphs: [
          "Each pair of participants establishes its own WebRTC connection. I used Firestore to exchange the signaling data that peers need to find one another, then sent audio and video directly between devices.",
          "The React Native interface tracks each participant and their stream independently so that joining or leaving a call updates the right video feed.",
        ],
      },
    ],
  },
  {
    slug: "rpg-engine",
    title: "2D RPG Game Engine",
    categoryId: "software",
    summary: "A C++ game engine with sprite animation, collision detection, audio, and weather.",
    lead: "I built a 2D role-playing game engine in C++ and SFML. A common game loop coordinates input, movement, rendering, audio, and interactions.",
    context: "SFML game engine",
    date: "January – May 2024",
    technologies: ["C++", "SFML", "Sprite animation"],
    links: [
      { label: "Source code", href: "https://github.com/GaussianDoge/SFML_Game_Engine" },
      { label: "Gameplay demo", href: "https://www.youtube.com/watch?v=3ob6iMFa3IA" },
    ],
    sections: [
      {
        heading: "Updating the game world",
        paragraphs: [
          "Movement and sprite animation advance with elapsed time so the player travels at a consistent speed as frame rate changes. Collision checks use world coordinates, and the renderer draws sprites relative to the player’s camera.",
          "I added hitboxes for object interactions, custom menu controls, sound playback, and rain effects to the same update loop.",
        ],
      },
    ],
    demo: {
      file: "sfml-game-engine-demo.webp",
      alt: "The game menu and a tour of the world rendered by the engine.",
      width: 480,
      height: 270,
    },
  },
];
