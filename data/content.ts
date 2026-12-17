// All site copy lives in this file. Edit text here — the components in
// /components only handle layout and styling.

export const site = {
  name: "Pranav Prasanna Rao",
  shortName: "Pranav Rao",
  email: "raopranav09@gmail.com",
  github: "https://github.com/OnMason",
  linkedin: "https://www.linkedin.com/in/pranavrao09",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
];

export const hero = {
  headline: "Pranav Rao | RTL, SoC Architecture & FPGA",
  subheadline:
    "UC Irvine Computer Engineering student building RISC-V cores, hardware accelerators, and FPGA designs. Currently a Hardware Engineering Intern at Tesla, working on PCB design and failure analysis.",
};

export const about = {
  paragraph:
    "Hi! I'm Pranav, a third-year Computer Engineering student at UC Irvine. I'm currently a Hardware Engineering Intern at Tesla working on PCB design and failure analysis. Before that, I spent the summer validating wireless sensor hardware at Revvo AI and worked as a Hardware/Software R&D Engineer at UCI's HERO Lab, where I split my time between analog circuit design and embedded firmware. Outside of that, I like building things from scratch to understand them better, from RISC-V processors in Verilog to custom PCBs and embedded sensor projects.",
  // Drop your photo at /public/about.jpg and it will appear automatically.
  photo: "/about.jpg",
};

export type SkillLevel = "Advanced" | "Intermediate" | "Beginner";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Hardware",
    skills: [
      { name: "Verilog/RTL", level: "Advanced" },
      { name: "RISC-V", level: "Advanced" },
      { name: "Circuit Analysis", level: "Advanced" },
      { name: "Soldering", level: "Advanced" },
      { name: "Vivado", level: "Intermediate" },
      { name: "Oscilloscope", level: "Intermediate" },
      { name: "FPGA", level: "Intermediate" },
      { name: "Schematic Capture", level: "Intermediate" },
      { name: "I2C / UART / SPI", level: "Intermediate" },
      { name: "LTSpice", level: "Intermediate" },
    ],
  },
  {
    title: "Software",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "C", level: "Advanced" },
      { name: "C++", level: "Intermediate" },
      { name: "Git", level: "Advanced" },
      { name: "KiCad", level: "Intermediate" },
      { name: "Altium", level: "Intermediate" },
      { name: "SystemVerilog", level: "Intermediate" },
      { name: "Assembly", level: "Intermediate" },
      { name: "MATLAB", level: "Intermediate" },
      { name: "Linux", level: "Intermediate" },
      { name: "GDB", level: "Beginner" },
      { name: "Tcl / Make", level: "Beginner" },
    ],
  },
  {
    title: "AI/ML",
    skills: [
      { name: "PyTorch", level: "Intermediate" },
      { name: "ONNX", level: "Intermediate" },
      { name: "NumPy", level: "Intermediate" },
      { name: "OpenCV", level: "Intermediate" },
      { name: "MediaPipe", level: "Intermediate" },
      { name: "PhysNet / DeepPhys", level: "Intermediate" },
      { name: "LangGraph", level: "Beginner" },
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  // Optional — omitted while a role's work location isn't confirmed yet.
  location?: string;
  dates: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Hardware Engineering Intern",
    company: "Tesla",
    location: "Palo Alto, CA",
    dates: "September 2026 – Present",
    bullets: [
      "Automating board-level DFT and test development for Keysight i3070 ICT and x1149 JTAG boundary-scan platforms, scripting in Python and Korn shell and using BSDL device models to build scan chains, sequence execution, and parse parametric measurements",
      "Engineered custom PCBAs and modular bed-of-nails test fixtures alongside design EEs from schematic capture through assembly and bring-up, applying board-level DFT to route 120+ probe points and reach 94% nodal access for structural ICT/JTAG coverage",
      "Executed root-cause failure analysis using oscilloscope profiling, X-ray, and microscopy, tracing intermittent power rail shorts to flexure-induced MLCC cracking during fixture actuation, driving a fixture redesign that eliminated board flex and recurring shorts",
    ],
  },
  {
    role: "Hardware Validation Intern",
    company: "Revvo AI",
    location: "San Mateo, CA",
    dates: "May 2026 – August 2026",
    bullets: [
      "Reviewed schematics and PCB designs for a battery-powered wireless sensor node, catching pre-fabrication issues before they became field failures",
      "Built an automated test framework in Python interfacing with an oscilloscope, JLink, and programmable power supply, cutting manual bench-characterization time significantly",
      "Validated hundreds of wireless tire-health sensor units daily across RF, threshold, and firmware checks to certify units for field deployment",
    ],
  },
  {
    role: "Hardware/Software R&D Engineer",
    company: "HERO Lab, UC Irvine",
    location: "Irvine, CA",
    dates: "March 2026 – September 2026",
    bullets: [
      "Designed the analog front-end for a grant-funded contactless heart-sound sensing system, building a multi-channel MEMS microphone array for capturing weak cardiac signals",
      "Built a sensor-fusion algorithm that weights each microphone by SNR and distance to reconstruct clean heart-rate signals, prototyped in Python and ported to embedded firmware",
      "Optimized deep learning models like PhysNet and DeepPhys for edge deployment through ONNX quantization, balancing model size, latency, and compute efficiency",
    ],
  },
  {
    role: "Embedded Systems Developer",
    company: "Open Project Space",
    location: "Irvine, CA",
    dates: "September 2025 – May 2026",
    bullets: [
      "Built an ultrasonic proximity-triggered trash can with sub-100ms response time using interrupt-driven distance sensing in Embedded C",
      "Designed servo actuation sequences driven by real-time ultrasonic readings, calibrating PWM control for repeatable mechanical motion",
      "Soldered and built 7+ embedded hardware projects, debugging GPIO and UART interfaces for stable, fault-free operation",
    ],
  },
];

export type Project = {
  title: string;
  // Path under /public, or null to render a neutral placeholder box.
  image: string | null;
  // Alt text describing what the image shows (falls back to the title).
  imageAlt?: string;
  // Optional small italic caption rendered beneath the image.
  imageCaption?: string;
  // One or two lines shown on the card; description sits behind "Details".
  summary: string;
  description: string;
  tags: string[];
  link: string;
};

export const projects: Project[] = [
  {
    title: "5-Stage Pipelined RV32I Processor",
    image: "/projects/rv32i.png",
    imageAlt:
      "Vivado simulation waveform showing clock, reset, and register values across processor cycles",
    summary: "All 37 user-level instructions with forwarding and hazard handling. 1.32 CPI, 500 random programs with 0 mismatches.",
    description:
      "Designed a 5-stage pipelined RISC-V (RV32I) processor in SystemVerilog supporting all 37 user-level instructions, with EX/MEM and MEM/WB forwarding, load-use stall logic, and EX-stage branch resolution with a 2-cycle flush, averaging 1.32 CPI in simulation. Verified with a self-checking constrained-random testbench and scoreboard against an untimed ISA reference model (500 programs, ~218,000 instructions, 0 mismatches), the full 40-test riscv-tests rv32ui suite, 35 SVA assertions, and all 117 functional coverage bins, catching 25 of 25 injected RTL bugs in mutation testing.",
    tags: ["SystemVerilog", "RISC-V", "SVA", "Vivado", "Design Verification"],
    link: "https://github.com/OnMason/RV32I-Pipelined-Processor",
  },
  {
    title: "Systolic Array Matrix-Multiply Accelerator",
    image: "/projects/systolic.svg",
    imageAlt:
      "Diagram of a 4 by 4 systolic array with matrix A entering from the left and matrix B from the top",
    summary: "Parameterized INT8 matrix multiplier with clock-domain-crossing FIFOs. 4,198 multiplies with 0 mismatches.",
    description:
      "Designed a parameterized N×N output-stationary systolic array for INT8 matrix multiplication in SystemVerilog, with N² multiply-accumulate cells, 32-bit accumulators, and a requantization stage (round, shift, saturate, ReLU) completing in 3N−2 steps. Built dual-clock asynchronous FIFOs with Gray-coded pointers and two-flop synchronizers for safe clock-domain crossing. Verified with constrained-random testbenches and 30 SVA assertions across 900 FIFO tests and 4,198 matrix multiplies (four array sizes, five seeds) with 0 mismatches, catching 22 of 24 injected bugs in mutation testing.",
    tags: ["SystemVerilog", "SVA", "CDC", "RTL Design", "INT8 Accelerator"],
    link: "https://github.com/OnMason/Systolic-MAC-Accelerator",
  },
  {
    title: "Single-Cycle RV32I Processor",
    image: "/projects/rv32i.png",
    imageAlt:
      "Vivado simulation waveform showing clock, reset, and register values across processor cycles",
    summary: "A 9-module Verilog core, later extended into the 5-stage pipeline.",
    description:
      "Designed and verified a 9-module single-cycle RISC-V (RV32I) processor in Verilog, supporting R-type, I-type, load, and store instructions. Built a custom 32-bit ALU, synchronous register file, and full datapath, verified through a self-written Vivado testbench with cycle-accurate waveform analysis. Later extended into the 5-stage pipelined core above.",
    tags: ["Verilog", "RISC-V", "RTL Design", "Vivado", "Computer Architecture"],
    link: "https://github.com/OnMason/RV32I-Single-Cycle-Processor",
  },
  {
    title: "Ultrasonic Proximity-Triggered Trash Can",
    image: "/projects/trashcan.png",
    imageAlt:
      "Prototype build with the trash can lid open, driven by a breadboarded ultrasonic sensor and servo",
    summary: "Touchless lid with interrupt-driven sensing and under 100 ms response.",
    description:
      "Built a touchless trash can using an HC-SR04 ultrasonic sensor with interrupt-driven echo timing, achieving sub-100ms lid response across a calibrated 0–30cm range. Designed servo actuation logic in Embedded C with a non-blocking auto-close timer, tested across 50+ repeatable cycles.",
    tags: ["Embedded C", "ESP32", "Interrupt-Driven", "Sensors", "PWM"],
    link: "https://github.com/OnMason/ultrasonic-proximity-trash-can",
  },
  {
    title: "Optical Material Classifier (ClimaCorre)",
    image: "/projects/climacorre.png",
    imageAlt:
      "Glowing LED and resistor on a breadboard wired to an ESP32 development board",
    imageCaption: "illustrative",
    summary: "Tells HDPE from PET by how each reflects different wavelengths.",
    description:
      "Designed a mixed-signal circuit using an RGB LED and photodiode sensing to differentiate plastic types (HDPE vs. PET) by wavelength-dependent reflectance, across 2+ functional prototypes. Built the analog capture chain feeding an ESP32 for real-time signal processing, emitting an optical signature for classification.",
    tags: ["Mixed-Signal Circuit", "ESP32", "Photodiode Sensing", "Optical Sensing"],
    link: "https://github.com/OnMason/climacorre-optical-plastic-sensor",
  },
  {
    title: "WiFi Weather Station",
    image: "/projects/weather.png",
    imageAlt:
      "16x2 LCD display node showing live temperature and humidity readings from the sensor node",
    summary: "Two ESP32-C3 nodes: one senses, one displays over WiFi.",
    description:
      "Built a two-node ESP32-C3 weather monitor: a sensor node reads temperature, humidity (AHT20, ±0.2°C/±2% RH), and ambient light, then transmits live readings over WiFi to a separate display node running a 16x2 I2C LCD, refreshing every 10 seconds for a stable readout.",
    tags: ["ESP32", "WiFi", "IoT", "I2C", "Sensors"],
    link: "https://github.com/OnMason/wifi-weather-station",
  },
  {
    title: "Real-Time rPPG Vitals Pipeline",
    image: "/projects/rppg.png",
    imageAlt:
      "Welch power spectral density plot with the detected heart-rate peak marked at 90.1 BPM",
    summary: "Heart rate from face video, validated on the UBFC dataset.",
    description:
      "Built a real-time rPPG (remote photoplethysmography) pipeline in Python using MediaPipe facial landmark detection and Fourier-based signal processing to extract heart rate from video, validated against 100+ patients from the UBFC dataset. Trained and benchmarked PhysNet and DeepPhys models in PyTorch for vitals emulation.",
    tags: ["Python", "PyTorch", "Signal Processing", "Computer Vision", "MediaPipe"],
    link: "https://github.com/OnMason/rppg-pipeline",
  },
  {
    title: "Hand-Soldered FM/AM Radio",
    image: "/projects/radio.png",
    imageAlt:
      "Finished FM/AM radio in a clear acrylic case with a lit seven-segment frequency display and four-button interface",
    summary: "20+ components soldered and debugged from multi-page schematics.",
    description:
      "Hand-soldered a fully functional FM/AM radio from 20+ discrete components and ICs around an RDA5807 tuner, covering the full FM (87.5–108 MHz) and AM (530–1700 kHz) broadcast bands with a 4-button volume and tuning interface. Built end-to-end from multi-page schematics — component selection through board bring-up — debugging reception failures down to cold joints and grounding faults with a multimeter.",
    tags: ["Analog Circuits", "RF", "Soldering", "RDA5807", "Schematic Reading"],
    link: "https://github.com/OnMason/fm-am-radio",
  },
];
