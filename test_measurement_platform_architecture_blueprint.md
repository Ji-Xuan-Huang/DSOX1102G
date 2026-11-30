# Test & Measurement Platform Architecture Blueprint

## Long-Term Architecture, Engineering Boundaries, and AI Agent Development Guide

**Document status:** Long-term architecture blueprint\
**Primary language:** English\
**Supporting language:** Traditional Chinese (繁體中文)\
**Initial application domain:** SPI Flash Test & Measurement /
Validation\
**Long-term platform identity:** Reusable Test & Measurement Platform\
**Architecture style:** Layered, modular, hardware-aware, API-oriented\
**Initial implementation strategy:** Lean Core, Expandable Architecture

------------------------------------------------------------------------

## 1. Purpose and Scope

This document defines the long-term software and hardware integration
architecture for a reusable **Test & Measurement Platform**. It is
intended to serve as:

1.  A shared architecture reference for the platform owner and future
    contributors.
2.  A technical context document for AI coding agents.
3.  A boundary and responsibility guide for implementation decisions.
4.  A long-term blueprint that can accommodate additional controllers,
    instruments, DUT families, user interfaces, and automation
    workflows.
5.  A guardrail against duplicated business logic, premature complexity,
    and tightly coupled hardware-specific code.

The initial application is **SPI Flash Test & Measurement**, including
SPI NOR Flash as the first practical target. The architecture must not
be designed as a one-off SPI Flash programmer. It should support a
broader engineering workflow:

**INTEGRATE IT → VALIDATE IT → DIAGNOSE IT → MEASURE IT → CHARACTERIZE
IT → PROGRAM IT → AUTOMATE IT**

The platform should make engineering tasks repeatable, measurable,
diagnosable, automatable, and extensible.

### 1.1 What this platform is

The platform is an engineering infrastructure that combines:

-   Device and protocol knowledge
-   Controller and hardware abstraction
-   Flash operations and validation logic
-   Test and measurement workflows
-   Instrument integration
-   Measurement data processing
-   Automation and result management
-   Multiple application interfaces

### 1.2 What this platform is not

The platform is not intended to be:

-   Only a GUI application
-   Only a Flash Programmer
-   A collection of unrelated scripts
-   A LabVIEW-only project
-   A C++ application with all hardware responsibilities forced into one
    layer
-   A microservices system from the beginning
-   A universal abstraction framework built before real hardware use
    cases exist

### 1.3 Core architecture principle

> **Lean Core, Expandable Architecture.**

Build the smallest coherent implementation that solves real engineering
tasks, while preserving clean boundaries at important extension points.

繁體中文註解：現階段不需要一次實作所有長期架構中的模組。長期架構是設計藍圖，不代表第一版就必須建立完整的抽象層、服務層或外掛系統。

------------------------------------------------------------------------

## 2. Platform Goals and Design Principles

### 2.1 Engineering goals

The platform should progressively support:

-   Device discovery and identification
-   Device configuration and capability inspection
-   SPI protocol execution
-   Read, Program, and Erase operations
-   Status and register access
-   SFDP parsing and device parameter discovery
-   Functional validation
-   Electrical and timing measurement
-   Characterization across operating conditions
-   Test sequence execution
-   Data collection, storage, analysis, and reporting
-   Repeatable automation

### 2.2 Architectural principles

1.  **Separation of concerns** --- UI, application orchestration,
    engineering logic, controller access, instrument control, and
    physical interfaces have distinct responsibilities.
2.  **One source of engineering truth** --- Flash algorithms and device
    rules belong in the shared Core Engine, not duplicated across UIs.
3.  **Hardware independence where practical** --- Core engineering logic
    should not depend directly on a specific FPGA, MCU, instrument
    vendor, or UI framework.
4.  **Explicit hardware boundaries** --- A host-to-controller connection
    is not the same thing as a controller-to-DUT electrical interface.
5.  **Independent instrument path** --- LabVIEW may control instruments
    directly through VISA, SCPI, IVI, or vendor drivers without routing
    every operation through the C++ Core Engine.
6.  **Stable interfaces** --- Cross-module and cross-language boundaries
    should use documented APIs and explicit data contracts.
7.  **Testability** --- Core logic should be testable without physical
    hardware wherever possible.
8.  **Traceability** --- Test configuration, device identity, controller
    identity, instrument identity, calibration context, and results
    should be traceable.
9.  **Safety by design** --- Destructive or electrically hazardous
    operations require explicit controls.
10. **Incremental evolution** --- Add abstractions when supported by
    repeated use cases, not speculation.

### 2.3 Preferred implementation style

-   Start as a **Modular Monolith**.
-   Use clear module boundaries inside the codebase.
-   Prefer a small number of well-defined libraries and executables.
-   Avoid microservices, distributed deployment, and complex plugin
    frameworks until there is a demonstrated need.
-   Keep hardware-specific code behind adapters or backends.
-   Keep application clients thin.

------------------------------------------------------------------------

## 3. System Context and High-Level Architecture

The platform is organized into six primary architectural levels, with
parallel branches where different responsibilities must remain
independent.

### 3.1 Architecture overview

``` text
┌─────────────────────────────────────────────────────────────────────┐
│  1. APPLICATION LAYER                                               │
│                                                                     │
│  LabVIEW Application | Desktop Application | CLI | Python SDK       │
│  Future: Web UI | AI Agent Interface (API / MCP)                    │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
┌───────────────────────────────▼─────────────────────────────────────┐
│  2. PLATFORM INTEGRATION LAYER                                      │
│                                                                     │
│  Core API                 Instrument Integration API                │
│  Shared Data & Services: Configuration, Logging, Results, Jobs,     │
│  Reporting, Device/Instrument Metadata, Resource Management        │
└───────────────────────┬───────────────────────┬─────────────────────┘
                        │                       │
           ┌────────────▼────────────┐  ┌───────▼────────────────────┐
           │ 3A. C++ CORE ENGINE     │  │ 3B. LABVIEW INSTRUMENT     │
           │                         │  │     INTEGRATION LAYER      │
           │ Device Management       │  │ Instrument Control        │
           │ SPI Protocol Engine     │  │ DAQ                        │
           │ Programming Engine     │  │ VISA / SCPI / IVI           │
           │ Validation Engine      │  │ Test Workflow / Sequence    │
           │ Measurement Engine     │  │ Trigger / Synchronization   │
           │ Characterization Engine│  │ Instrument Data Acquisition │
           │ Automation Engine      │  │ NI Hardware Integration     │
           └────────────┬────────────┘  └────────────┬───────────────┘
                        │                            │
           ┌────────────▼────────────┐  ┌────────────▼───────────────┐
           │ 4A. CONTROLLER          │  │ 4B. INSTRUMENT DRIVERS     │
           │     ABSTRACTION         │  │                            │
           │                         │  │ NI-VISA                    │
           │ Controller API         │  │ IVI Drivers                │
           │ FPGA / MCU Backend      │  │ Vendor Drivers             │
           │ SPI Controller Backend  │  │ SCPI Interface             │
           │ Controller Management   │  │ Instrument Backend         │
           └────────────┬────────────┘  └────────────┬───────────────┘
                        │                            │
           ┌────────────▼────────────┐  ┌────────────▼───────────────┐
           │ 5A. TRANSPORT &         │  │ 5A. TRANSPORT &            │
           │     COMMUNICATION      │  │     COMMUNICATION         │
           │                         │  │                            │
           │ USB / Ethernet          │  │ USB / Ethernet             │
           │ TCP/IP / UDP            │  │ TCP/IP / UDP               │
           │ Serial / UART           │  │ Serial / UART              │
           │ GPIB / IEEE 488         │  │ GPIB / IEEE 488            │
           │ PCIe / JTAG*            │  │ PCIe / Other supported link│
           └────────────┬────────────┘  └────────────┬───────────────┘
                        │                            │
           ┌────────────▼────────────┐  ┌────────────▼───────────────┐
           │ 5B. PHYSICAL HARDWARE   │  │ 5B. PHYSICAL HARDWARE      │
           │     INTERFACE           │  │     INTERFACE              │
           │                         │  │                            │
           │ Connectors / Cables     │  │ Connectors / Cables        │
           │ Controller Adapters     │  │ Probes / Test Leads        │
           │ DUT Fixtures / Sockets  │  │ Instrument Adapters        │
           │ Interposers / Test Board│  │ DUT Fixtures / Test Board  │
           └────────────┬────────────┘  └────────────┬───────────────┘
                        │                            │
           ┌────────────▼────────────┐  ┌────────────▼───────────────┐
           │ 6. HARDWARE             │  │ 6. HARDWARE                │
           │    ENVIRONMENT          │  │    ENVIRONMENT             │
           │                         │  │                            │
           │ FPGA / MCU / SPI         │  │ Oscilloscope / DMM         │
           │ Controller / Control Bd │  │ PSU / SMU / DAQ             │
           │ SPI NOR / SPI NAND DUT   │  │ DUT / Evaluation Board      │
           └─────────────────────────┘  └────────────────────────────┘
```

`*` JTAG is included as a possible hardware access/debug/programming
interface. Depending on the implementation, it may be modeled as a
dedicated debug/programming interface rather than treated as a generic
transport.

### 3.2 Important interpretation of the diagram

The diagram shows two related but distinct hardware paths:

-   **Flash Controller Path:** C++ Core Engine → Controller Abstraction
    → Transport → Physical Interface → Controller Hardware → DUT.
-   **Instrument Control Path:** LabVIEW Instrument Integration →
    Instrument Drivers → Transport → Physical Interface → Instruments /
    DUT measurement setup.

These paths may interact through a shared DUT, test fixture, trigger,
synchronization signal, or shared measurement workflow. They do not need
to be forced into one universal hardware-control stack.

### 3.3 Layer numbering

The current architecture uses:

-   1.  Application Layer
-   2.  Platform Integration Layer
-   3A / 3B. Engineering and Instrument Integration branches
-   4A / 4B. Controller and Instrument Driver branches
-   5A. Transport & Communication Layer
-   5B. Physical Hardware Interface
-   6.  Hardware Environment

The 5A and 5B levels are parallel integration concerns. Hardware
Environment is level 6 in this version.

------------------------------------------------------------------------

## 4. Layer 1 --- Application Layer

### 4.1 Responsibility

The Application Layer provides user-facing and automation-facing entry
points. It presents workflows and collects user intent, but it should
not independently reimplement Flash algorithms or low-level controller
behavior.

### 4.2 Planned application clients

  -----------------------------------------------------------------------
  Client                  Primary responsibility  Implementation
                                                  direction
  ----------------------- ----------------------- -----------------------
  CLI                     Development,            C++ executable
                          diagnostics, scripting, 
                          CI, quick operations    

  LabVIEW Application     Test & measurement      LabVIEW
                          workflow, instrument    
                          control, DAQ,           
                          visualization           

  Desktop Application     General-purpose         Future option
                          engineering GUI         

  Python SDK              Scripting, data         Future wrapper/API
                          analysis, experiment    
                          automation              

  AI Agent Interface      Controlled access for   Future API / MCP
                          planning, querying, and 
                          approved operations     

  Web UI                  Remote visualization or Optional future
                          workflow management     extension
  -----------------------------------------------------------------------

### 4.3 Application Layer rules

-   Do not place core Flash algorithms in UI event handlers.
-   Do not let each client invent its own device model or command
    semantics.
-   Application clients should call documented Platform APIs.
-   Keep UI-specific state and presentation logic out of the Core
    Engine.
-   Long-running operations should expose progress, cancellation
    behavior where safe, and structured results.
-   Destructive operations must require appropriate authorization and
    confirmation.

繁體中文註解：CLI 可以先作為第一個應用程式入口。LabVIEW、Desktop、Python
SDK 與 AI Agent Interface 是後續可擴充的 Client，不應因此讓 Core Engine
依賴這些前端技術。

------------------------------------------------------------------------

## 5. Layer 2 --- Platform Integration Layer

### 5.1 Responsibility

This layer defines the stable integration boundary between application
clients and the platform's underlying engines and services.

It contains three logical areas:

1.  Core API
2.  Instrument Integration API
3.  Shared Data & Services

### 5.2 Core API

The Core API exposes reusable engineering capabilities, for example:

-   Device discovery and identification
-   Device information and capabilities
-   Read / Program / Erase
-   Register and status access
-   Validation operations
-   Measurement operations supported by the Core Engine
-   Characterization jobs
-   Automation job control
-   Controller discovery and status

The API should use explicit request and response structures. Avoid
exposing internal C++ classes directly across ABI or language
boundaries.

### 5.3 Instrument Integration API

This API provides a defined way for application workflows to coordinate
instrument-related tasks and exchange measurement metadata or results.

It does not require all instrument commands to pass through C++.

For the initial implementation, LabVIEW may directly use VISA, SCPI,
IVI, or vendor drivers. The Instrument Integration API can initially be
a thin coordination boundary rather than a fully independent instrument
service.

### 5.4 Shared Data & Services

Potential shared services include:

-   Configuration Management
-   Logging and Diagnostics
-   Test Result Management
-   Measurement Data Management
-   Reporting
-   Job Management
-   Device Metadata
-   Controller Metadata
-   Instrument Metadata
-   Calibration Metadata
-   Resource Management
-   Audit Trail

These services should be introduced incrementally. Do not create a
separate database service or distributed service for every item in the
first version.

### 5.5 API design requirements

-   Version public APIs.
-   Use explicit error codes and error categories.
-   Define buffer ownership and lifetime.
-   Define timeout and cancellation behavior.
-   Define thread-safety expectations.
-   Use stable data structures at language boundaries.
-   Avoid leaking implementation-specific types into public interfaces.
-   Document units, ranges, valid states, and side effects.

------------------------------------------------------------------------

## 6. Layer 3A --- C++ Core Engine

### 6.1 Responsibility

The C++ Core Engine owns reusable Flash engineering logic and
hardware-independent domain behavior. It is the central engineering
engine shared by different application clients.

The Core Engine should not depend on LabVIEW, a specific desktop UI, or
a specific AI agent framework.

### 6.2 Logical modules

#### Device Management

-   Device model and identity
-   Manufacturer and device family information
-   Capacity and geometry
-   Supported commands and capabilities
-   Register definitions
-   SFDP-derived parameters
-   Device configuration and state

#### SPI Protocol Engine

-   SPI command representation
-   Opcode and address handling
-   Bus mode and protocol configuration
-   Dummy cycles and data phases
-   Read and write transaction modeling
-   Protocol-level validation
-   Support for future QSPI / OSPI / xSPI evolution where required

#### Programming Engine

-   Read
-   Page Program
-   Sector / Block Erase
-   Chip Erase where supported and authorized
-   Write-enable handling
-   Busy polling and timeout
-   Status-register checks
-   Verification after programming
-   Operation progress and result reporting

#### Validation Engine

-   Functional validation
-   Read-back verification
-   Data integrity checks
-   Register validation
-   Boundary and corner-case tests
-   Device capability checks
-   Test procedure execution support

#### Measurement Engine

-   Measurement request and result models
-   Timing and performance metrics
-   Measurement-data normalization
-   Basic measurement processing
-   Measurement metadata and traceability

The Core Measurement Engine is for reusable engineering measurement
logic and data handling. Instrument-specific control may remain in
LabVIEW or a future Instrument Backend.

#### Characterization Engine

-   Test condition modeling
-   Parameter sweeps
-   Repeated measurements
-   Statistical summaries
-   Corner and operating-condition comparisons
-   Characterization result structures

#### Automation Engine

-   Job and task orchestration
-   Repeatable operation sequences
-   State transitions
-   Progress and status reporting
-   Safe cancellation
-   Retry policies where appropriate
-   Result aggregation

### 6.3 Core Engine boundaries

The Core Engine:

-   MAY depend on standard C++ libraries.
-   MAY depend on carefully selected portable third-party libraries.
-   MAY depend on platform-neutral interfaces defined by the project.
-   SHOULD use dependency injection or explicit backend interfaces for
    hardware access.
-   MUST NOT depend on LabVIEW runtime APIs.
-   MUST NOT depend on UI frameworks.
-   SHOULD NOT directly call vendor-specific instrument APIs.
-   SHOULD NOT assume a particular controller transport.
-   SHOULD be testable using mock or simulated controller backends.

### 6.4 C++ and C ABI boundary

For interoperability with LabVIEW and other languages, expose a stable
C-compatible API from a shared library when needed.

Recommended pattern:

``` text
LabVIEW / Python / Other Client
             |
             v
      Stable C API (DLL)
             |
             v
       C++ Core Engine
             |
             v
   Internal C++ Modules / Interfaces
```

Example conceptual API:

``` cpp
extern "C" {

    typedef void* FlashPlatformHandle;

    int fp_create(FlashPlatformHandle* out_handle);
    int fp_destroy(FlashPlatformHandle handle);

    int fp_open_controller(
        FlashPlatformHandle handle,
        const char* controller_id
    );

    int fp_read(
        FlashPlatformHandle handle,
        unsigned int address,
        unsigned char* buffer,
        unsigned int length
    );

}
```

This is illustrative only. The final API must define:

-   Calling convention and symbol export rules
-   Integer widths and data types
-   String encoding
-   Buffer sizes and ownership
-   Handle lifetime
-   Error retrieval
-   Timeout semantics
-   Thread-safety
-   ABI and API versioning

Do not expose C++ templates, STL containers, exceptions, or
compiler-specific class layouts directly through a cross-language ABI.

------------------------------------------------------------------------

## 7. Layer 3B --- LabVIEW Instrument Integration Layer

### 7.1 Responsibility

LabVIEW is a first-class Test & Measurement integration environment. It
is not limited to being a GUI.

LabVIEW may own:

-   Test & Measurement Application
-   Front Panel / GUI
-   Instrument Control
-   DAQ
-   VISA / SCPI / IVI communication
-   Instrument drivers
-   Test sequence orchestration
-   Trigger and synchronization workflows
-   NI hardware integration
-   Measurement acquisition and visualization
-   Coordination between Flash operations and external measurements

### 7.2 Direct instrument control

LabVIEW may communicate directly with instruments through:

-   NI-VISA
-   IVI drivers
-   Vendor-provided drivers
-   SCPI
-   USB
-   Ethernet / TCP/IP
-   Serial
-   GPIB
-   Supported NI hardware interfaces

There is no architectural requirement that every instrument command must
pass through the C++ Core Engine.

### 7.3 Example coordinated workflow

``` text
1. LabVIEW configures the PSU.
2. LabVIEW configures the oscilloscope and trigger.
3. LabVIEW calls the C++ Core API to execute a Flash operation.
4. The C++ Core drives the controller through Controller Abstraction.
5. LabVIEW acquires waveform or electrical measurement data.
6. LabVIEW passes measurement metadata/results to shared services or the application workflow.
7. The platform correlates Flash operation results with instrument measurements.
8. The workflow stores results and generates a report.
```

### 7.4 LabVIEW integration rules

-   Keep instrument-specific VIs and driver details in the LabVIEW
    integration branch.
-   Keep reusable Flash algorithms in C++ Core.
-   Use a stable C API/DLL boundary when calling C++ from LabVIEW.
-   Do not duplicate Flash command logic in LabVIEW VIs.
-   Keep instrument configuration and measurement metadata explicit.
-   Ensure timeouts, instrument errors, and trigger failures are
    reported.
-   Use clear ownership for acquired data and buffers.

### 7.5 Future evolution

If future CLI, Python, or Desktop clients need independent instrument
access, introduce a reusable Instrument Backend or Instrument Service at
that time.

Do not build a complete cross-platform instrument abstraction framework
before there are concrete use cases beyond LabVIEW.

------------------------------------------------------------------------

## 8. Layer 4A --- Controller Abstraction

### 8.1 Responsibility

Controller Abstraction separates Flash engineering logic from the
details of a particular controller implementation.

The Core Engine should request controller capabilities through a defined
interface rather than directly controlling one specific FPGA or MCU
design.

### 8.2 Potential controller backends

-   FPGA-based SPI Controller
-   MCU-based SPI Controller
-   USB-to-SPI Controller
-   Dedicated SPI Controller
-   Future QSPI / OSPI Controller
-   Simulation / Mock Controller

### 8.3 Example conceptual interface

``` cpp
class ISpiController {
public:
    virtual ~ISpiController() = default;

    virtual Result configure(const SpiConfiguration& config) = 0;
    virtual Result transfer(
        const SpiTransaction& transaction,
        SpiTransferResult& result
    ) = 0;

    virtual Result reset() = 0;
    virtual ControllerStatus get_status() const = 0;
};
```

The actual implementation may use a different design. This example
communicates the architectural boundary, not a mandatory class
hierarchy.

### 8.4 Controller backend responsibilities

A backend may own:

-   Controller discovery
-   Connection and disconnection
-   Transport-specific packet framing
-   Controller firmware/protocol version checks
-   SPI timing configuration
-   Transaction submission
-   Transfer completion and timeout
-   Controller error translation
-   Reset and recovery behavior
-   Capability reporting

### 8.5 Important distinction: host link vs DUT bus

Do not confuse:

1.  **Host-to-controller link** --- for example USB, Ethernet, UART, or
    PCIe.
2.  **Controller-to-DUT bus** --- for example SPI, Dual SPI, Quad SPI,
    QPI, or OSPI.

Example:

``` text
Host PC
  |
  | USB
  v
FPGA Controller
  |
  | SPI / QSPI
  v
Flash DUT
```

The USB link is the host communication path. SPI/QSPI is the
electrical/protocol interface between the controller and Flash DUT.

Not every controller needs USB or Ethernet. An FPGA may connect directly
to the DUT on the same board.

------------------------------------------------------------------------

## 9. Layer 4B --- Instrument Drivers

### 9.1 Responsibility

This branch provides instrument-specific command and communication
support.

Potential technologies include:

-   NI-VISA
-   IVI
-   Vendor-specific instrument drivers
-   SCPI command sets
-   Instrument-specific SDKs
-   DAQ hardware APIs

### 9.2 Instrument driver responsibilities

-   Instrument discovery and identification
-   Connection management
-   Configuration commands
-   Measurement commands
-   Data acquisition
-   Error and status queries
-   Trigger configuration
-   Capability and model identification
-   Instrument-specific response parsing

### 9.3 Driver boundary

Keep instrument vendor details behind the driver or integration
boundary. Higher-level test workflows should express intent such as
"configure voltage measurement" or "acquire waveform," rather than
embedding low-level SCPI strings throughout the application.

However, do not over-abstract every instrument feature. Preserve access
to vendor-specific capabilities when needed.

------------------------------------------------------------------------

## 10. Layer 5A --- Transport & Communication Layer

### 10.1 Responsibility

The Transport & Communication Layer represents the communication
mechanisms used by the host software to communicate with controllers,
instruments, or other hardware endpoints.

It is concerned with communication paths and protocols, not the physical
test fixture itself.

### 10.2 Potential transport technologies

  -----------------------------------------------------------------------
  Technology                          Typical use
  ----------------------------------- -----------------------------------
  USB 2.0 / USB 3.x                   Controller and instrument
                                      connection

  Ethernet                            Network-connected controllers and
                                      instruments

  TCP/IP                              Reliable network communication

  UDP                                 Datagram-based communication where
                                      appropriate

  UART / Serial                       MCU and embedded controller
                                      communication

  RS-232 / RS-485                     Instrument and industrial
                                      communication

  GPIB / IEEE 488                     Legacy and current test instrument
                                      connectivity

  PCIe                                High-performance internal hardware
                                      communication

  JTAG                                Debug, configuration, or
                                      programming access; may be modeled
                                      separately

  Other vendor interfaces             Hardware-specific communication
                                      paths
  -----------------------------------------------------------------------

### 10.3 Transport design rules

-   Transport implementation belongs below the relevant controller or
    instrument backend.
-   Keep transport-specific details out of Flash domain logic.
-   Define timeout, retry, framing, connection, and error behavior.
-   Do not assume all transports are stream-oriented.
-   Do not assume all endpoints are discoverable in the same way.
-   Keep host-to-controller transport separate from controller-to-DUT
    bus protocols.
-   A transport abstraction should be introduced when multiple
    transports or reusable transport behavior justify it.

### 10.4 Important modeling note

USB and Ethernet have physical and protocol aspects in real networking
standards. In this platform architecture, 5A is a practical software
integration category for communication mechanisms, while 5B describes
the physical connection and test interface used to connect the
equipment.

This is an engineering responsibility model, not a strict OSI or
standards-layer diagram.

------------------------------------------------------------------------

## 11. Layer 5B --- Physical Hardware Interface

### 11.1 Responsibility

The Physical Hardware Interface describes the physical components and
fixtures that make the electrical connection between the host-connected
equipment, controller, instrument, and DUT possible.

It includes more than cables and connectors.

### 11.2 Components

#### Connectors

-   USB connectors
-   RJ45 Ethernet connectors
-   SMA connectors
-   BNC connectors
-   D-sub connectors
-   Board-to-board connectors
-   Header pins and terminal blocks

#### Cables

-   USB cables
-   Ethernet cables
-   Coaxial cables
-   GPIB cables
-   Serial cables
-   Probe leads
-   Power cables

#### Probes and measurement leads

-   Oscilloscope probes
-   Differential probes
-   Current probes
-   Logic analyzer probes
-   DMM test leads
-   Specialized high-impedance or high-bandwidth probes

#### Sockets and DUT interfaces

-   Flash sockets
-   ZIF sockets
-   Test sockets
-   Device adapters
-   Package-specific adapters

#### Fixtures and boards

-   DUT fixtures
-   Test boards
-   Evaluation boards
-   Load boards
-   Probe fixtures
-   Interposers
-   Signal breakout boards
-   Power distribution fixtures

#### Adapters

-   USB-to-UART adapters
-   USB-to-SPI adapters
-   Level shifters
-   Voltage adapters
-   Pinout adapters
-   Connector adapters
-   Protocol/interface adapters

### 11.3 Why this layer matters

A test system can fail even when the software and communication protocol
are correct. Physical interface issues may include:

-   Incorrect pin mapping
-   Poor contact or socket wear
-   Cable or connector limitations
-   Signal integrity problems
-   Grounding and shielding problems
-   Voltage-level mismatch
-   Probe loading
-   Fixture parasitics
-   Inadequate bandwidth
-   Mechanical alignment problems

Therefore, the physical interface should be represented in test
configuration and, where relevant, result metadata.

### 11.4 Modeling rules

-   Do not model a test socket as a transport protocol.
-   Do not model a USB cable as a controller backend.
-   Do not assume a single physical interface works for every package or
    board.
-   Record relevant fixture, adapter, probe, and cable identities when
    they affect measurement validity.
-   Calibration and maintenance information may be associated with
    instruments, probes, and fixtures.

------------------------------------------------------------------------

## 12. Layer 6 --- Hardware Environment

### 12.1 Responsibility

The Hardware Environment contains the actual equipment and devices with
which the software platform interacts.

It is divided into three broad categories.

### 12.2 Controller Hardware

Examples:

-   FPGA
-   MCU
-   Dedicated SPI Controller
-   Control Board
-   USB-to-SPI Controller
-   Custom Controller PCB

Responsibilities may include deterministic execution, signal generation,
protocol timing, trigger handling, ADC/DMA, and low-level bus control.

### 12.3 Test Instruments

Examples:

-   Oscilloscope
-   Digital Multimeter (DMM)
-   Power Supply Unit (PSU)
-   Source Measure Unit (SMU)
-   Data Acquisition (DAQ) hardware
-   Logic Analyzer
-   Function Generator
-   Electronic Load
-   Frequency Counter

### 12.4 DUT / Target Devices

Initial examples:

-   SPI NOR Flash
-   Flash evaluation boards
-   Flash devices mounted on test boards

Possible future extensions:

-   SPI NAND
-   Other memory devices
-   Other serial or parallel memory interfaces
-   Additional DUT families where justified

### 12.5 Hardware environment metadata

Where relevant, record:

-   Manufacturer and model
-   Serial number or unique identifier
-   Hardware revision
-   Firmware version
-   Supported capabilities
-   Connection identity
-   Calibration status and date
-   Fixture and adapter identity
-   DUT identity and lot/sample metadata
-   Operating conditions

Avoid collecting sensitive or unnecessary identifiers. Store only what
is needed for engineering traceability.

------------------------------------------------------------------------

## 13. Cross-Cutting Platform Services

These services support multiple layers and should not be mistaken for a
mandatory standalone microservice architecture.

### 13.1 Configuration Management

-   Platform configuration
-   Controller configuration
-   SPI configuration
-   Device configuration
-   Instrument configuration references
-   Test profile and test condition configuration

### 13.2 Logging and Diagnostics

-   Application logs
-   Core Engine logs
-   Controller communication logs
-   Instrument logs
-   Operation traces
-   Structured error details
-   Diagnostic bundles

### 13.3 Result and Measurement Data Management

-   Test results
-   Raw measurement data
-   Processed measurement data
-   Test metadata
-   Device and hardware context
-   Timestamps and units
-   Data schema version

### 13.4 Reporting

-   Operation summaries
-   Validation reports
-   Measurement reports
-   Characterization reports
-   Failure summaries
-   Export to common formats where needed

### 13.5 Job Management

-   Job creation
-   Job state
-   Progress
-   Cancellation
-   Completion and failure
-   Result association
-   Safe retry behavior

### 13.6 Calibration and Safety

-   Calibration metadata
-   Instrument calibration status
-   Measurement validity checks
-   Voltage/current limits
-   Power sequencing
-   Safety interlocks
-   Explicit confirmation for destructive operations

### 13.7 Resource Management

-   Controller ownership
-   Instrument session ownership
-   Exclusive access where needed
-   Connection lifecycle
-   Cleanup and recovery
-   Prevention of conflicting operations

------------------------------------------------------------------------

## 14. End-to-End Hardware Integration Paths

### 14.1 Path A --- Flash Controller Path

``` text
Application Client
       |
       v
Platform Core API
       |
       v
C++ Core Engine
       |
       v
Controller Abstraction
       |
       v
Controller Backend
       |
       v
Transport & Communication (5A)
       |
       v
Physical Interface (5B)
       |
       v
FPGA / MCU / SPI Controller
       |
       | SPI / Dual SPI / Quad SPI / QPI / OSPI
       v
Flash DUT
```

Notes:

-   The host transport may be USB, Ethernet, UART, PCIe, or another
    supported link.
-   The controller-to-DUT bus is a separate interface.
-   A direct board-level connection may mean no external host transport
    is present between the controller and DUT.
-   The Core Engine should not need to know the physical connector or
    cable details unless they affect configuration, diagnostics, or test
    validity.

### 14.2 Path B --- Instrument Control Path

``` text
LabVIEW Application
       |
       v
LabVIEW Instrument Integration
       |
       v
Instrument Driver / VISA / IVI / SCPI
       |
       v
Transport & Communication (5A)
       |
       v
Physical Interface (5B)
       |
       v
Oscilloscope / DMM / PSU / SMU / DAQ
       |
       v
Probe / Cable / Fixture / DUT Interface
       |
       v
DUT / Test Board
```

Notes:

-   LabVIEW can directly control instruments.
-   Instrument control does not need to be routed through the C++ Core
    Engine.
-   Instrument results should be correlated with the relevant DUT,
    controller, test job, and operating conditions.
-   Trigger and synchronization may connect the controller path and
    instrument path.

### 14.3 Combined measurement workflow

``` text
                 ┌─────────────────────────┐
                 │     Test Workflow       │
                 │      (LabVIEW)          │
                 └────────────┬────────────┘
                              |
               ┌──────────────┴──────────────┐
               |                             |
               v                             v
      ┌─────────────────┐           ┌─────────────────┐
      │ C++ Core Engine │           │ Instrument      │
      │ Flash Operation │           │ Integration     │
      └────────┬────────┘           └────────┬────────┘
               |                             |
               v                             v
      ┌─────────────────┐           ┌─────────────────┐
      │ Flash Controller│           │ Scope / PSU /   │
      │ FPGA / MCU      │           │ DMM / SMU / DAQ │
      └────────┬────────┘           └────────┬────────┘
               |                             |
               └──────────────┬──────────────┘
                              v
                       ┌─────────────┐
                       │  Flash DUT  │
                       └─────────────┘
                              |
                              v
                 ┌─────────────────────────┐
                 │ Correlated Test Results │
                 │ Data / Analysis / Report│
                 └─────────────────────────┘
```

------------------------------------------------------------------------

## 15. Data, Results, and Traceability Model

A test result should be interpretable outside the immediate application
session.

Where relevant, associate each result with:

-   Test job ID
-   Test procedure or sequence version
-   DUT identity and device configuration
-   Controller identity and firmware version
-   Instrument identity and configuration
-   Fixture, socket, adapter, and probe identity
-   Calibration context
-   Operating conditions
-   Start and end timestamps
-   Software/platform version
-   Raw data references
-   Processed data and calculated metrics
-   Pass/fail outcome
-   Error and diagnostic details

### 15.1 Units and data quality

-   Always record measurement units.
-   Avoid ambiguous field names such as `value` without a unit or
    definition.
-   Preserve raw measurements when feasible.
-   Distinguish raw data from derived/calculated data.
-   Record relevant sample rate, bandwidth, resolution, averaging, and
    acquisition settings.
-   Record uncertainty or instrument accuracy when required by the
    measurement use case.

### 15.2 Versioning

Version:

-   Public API
-   Test procedure definitions
-   Device database entries
-   Result schemas
-   Configuration schemas
-   Controller firmware protocol
-   Platform releases

A result should identify the versions needed to reproduce or interpret
it.

------------------------------------------------------------------------

## 16. Safety, Authorization, and AI Agent Boundaries

AI agents may assist with planning, coding, configuration generation,
data interpretation, and workflow preparation. They must not bypass
deterministic safety controls.

### 16.1 Risk-based operation categories

  -----------------------------------------------------------------------
  Category                Examples                Expected control
  ----------------------- ----------------------- -----------------------
  Read-only               Identify device, read   May be allowed under
                          status, inspect         normal access
                          configuration           

  Low-risk configuration  Set a non-destructive   Validate parameters and
                          software option         report changes

  Potentially disruptive  Reset controller,       Check state and confirm
                          change bus speed,       when appropriate
                          change test setup       

  Destructive             Flash erase, program,   Explicit user
                          chip erase              confirmation and
                                                  operation summary

  Electrical hazard       Change PSU              Limits, interlocks,
                          voltage/current, power  explicit authorization
                          switching, high-energy  
                          output                  
  -----------------------------------------------------------------------

### 16.2 AI agent rules

An AI agent:

-   MAY explain architecture and generate code.
-   MAY inspect logs and summarize results.
-   MAY prepare test plans and configuration files.
-   MAY propose commands and show expected effects.
-   MAY execute read-only operations if the connected application
    explicitly permits them.
-   MUST NOT silently execute destructive Flash operations.
-   MUST NOT bypass voltage/current limits or safety interlocks.
-   MUST NOT invent device capabilities or hardware state.
-   MUST distinguish measured facts from assumptions.
-   MUST report errors rather than silently retrying potentially unsafe
    operations.
-   MUST use the platform's documented APIs rather than directly
    manipulating hardware through undocumented paths.

### 16.3 Safe execution pattern

``` text
AI Agent proposes operation
          |
          v
Platform validates request and parameters
          |
          v
Platform checks device/controller/instrument state
          |
          v
Risk classification
          |
          +---- Read-only / permitted ----> Execute under policy
          |
          +---- Destructive / hazardous --> Present summary and request approval
                                              |
                                              v
                                      Explicit approval
                                              |
                                              v
                                      Safety interlock checks
                                              |
                                              v
                                           Execute
                                              |
                                              v
                                      Audit and report result
```

The application and platform enforce these controls. A prompt or
AI-agent instruction is not a substitute for software-enforced safety.

------------------------------------------------------------------------

## 17. Recommended Repository and Code Organization

The exact repository layout may evolve. The following is a practical
starting point for a Modular Monolith.

``` text
test-measurement-platform/
│
├── CMakeLists.txt
├── README.md
├── ARCHITECTURE.md
├── docs/
│   ├── architecture/
│   │   ├── system-overview.md
│   │   ├── hardware-integration.md
│   │   ├── api-design.md
│   │   └── safety-model.md
│   ├── development/
│   │   ├── build-and-test.md
│   │   └── coding-guidelines.md
│   └── decisions/
│       └── ADR-0001-modular-monolith.md
│
├── include/
│   └── platform/
│       ├── api/
│       ├── core/
│       ├── device/
│       ├── protocol/
│       ├── controller/
│       ├── validation/
│       ├── measurement/
│       └── result/
│
├── src/
│   ├── core/
│   ├── device/
│   ├── protocol/
│   ├── programming/
│   ├── validation/
│   ├── measurement/
│   ├── characterization/
│   ├── automation/
│   ├── controller/
│   │   ├── interfaces/
│   │   ├── backends/
│   │   └── transports/
│   ├── services/
│   │   ├── configuration/
│   │   ├── logging/
│   │   └── results/
│   └── api/
│       └── c_api/
│
├── apps/
│   └── cli/
│
├── bindings/
│   ├── labview/
│   └── python/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── hardware/
│   └── fixtures/
│
├── tools/
│
└── examples/
```

### 17.1 Repository layout rules

-   Do not create empty directories for every future module unless they
    are needed.
-   Keep public headers separate from implementation details.
-   Keep test code independent from production code where practical.
-   Keep hardware tests clearly distinguished from hardware-free unit
    tests.
-   Keep LabVIEW VIs and binding examples under a dedicated integration
    area.
-   Avoid allowing application code to include internal implementation
    headers.

------------------------------------------------------------------------

## 18. Initial Implementation Strategy

The long-term architecture is broader than the initial implementation.
Build in increments.

### Phase 0 --- Build foundation

Deliverables:

-   CMake-based project
-   C++20 toolchain
-   One Core library target
-   CLI executable
-   Unit test framework
-   Logging and error conventions
-   Basic documentation
-   Continuous local build/test commands

Suggested initial build shape:

``` text
flash_core  (C++ library)
    |
    +---- flash_cli
    |
    +---- unit_tests
```

### Phase 1 --- First usable Flash path

Deliverables:

-   One supported controller backend
-   Controller connection and status
-   SPI configuration
-   Basic SPI transaction execution
-   Device identification
-   Read operation
-   Program operation
-   Erase operation
-   Read-back verification
-   Structured errors and logs

Start with one real hardware configuration and one target Flash family.

### Phase 2 --- Reusable engineering core

Deliverables:

-   Device model and capability representation
-   SFDP parsing where applicable
-   Better protocol transaction model
-   Validation test cases
-   Result data structures
-   Configuration files
-   Mock controller backend
-   Integration tests

### Phase 3 --- Measurement integration

Deliverables:

-   LabVIEW calls the C API/DLL
-   LabVIEW controls at least one instrument directly
-   A coordinated Flash operation + instrument acquisition workflow
-   Result correlation and report generation
-   Basic instrument and fixture metadata

### Phase 4 --- Characterization and automation

Deliverables:

-   Parameter sweep definitions
-   Repeated measurements
-   Characterization result storage
-   Job lifecycle and progress
-   Reproducible test profiles
-   Automated report output

### Phase 5 --- Additional clients and hardware

Only when justified:

-   Python SDK
-   Desktop application
-   Additional controller backends
-   Additional instrument integrations
-   Additional Flash families and interfaces
-   AI Agent API / MCP
-   Remote or web-based workflows

### 18.1 What not to build too early

Avoid implementing these without a concrete requirement:

-   Microservices
-   Kubernetes
-   Distributed job orchestration
-   Complex plugin architecture
-   Multi-user enterprise authorization
-   Full web application
-   Generic support for every instrument vendor
-   Generic support for every memory protocol
-   A universal hardware abstraction framework
-   AI agent direct hardware access

------------------------------------------------------------------------

## 19. Testing Strategy

### 19.1 Unit tests

Test hardware-independent logic:

-   Device parameter interpretation
-   Address and geometry calculations
-   SPI transaction construction
-   SFDP parsing
-   Status interpretation
-   Validation rules
-   Result calculations
-   Configuration parsing

### 19.2 Mock and simulation tests

Provide mock backends for:

-   Controller connection
-   SPI transaction response
-   Device identification
-   Read / Program / Erase behavior
-   Timeout and error conditions

Mocks should model meaningful failure modes, not merely return success
for every call.

### 19.3 Integration tests

Test combinations of:

-   Core Engine + controller backend
-   Controller backend + transport
-   C API + C++ Core
-   LabVIEW + C API/DLL
-   LabVIEW + instrument drivers

### 19.4 Hardware-in-the-loop tests

Use real hardware to verify:

-   Electrical behavior
-   Protocol timing
-   Controller firmware compatibility
-   DUT operation
-   Instrument acquisition
-   Trigger synchronization
-   Fixture and probe behavior

### 19.5 Test quality rules

-   Every bug fix should include a regression test where practical.
-   Hardware-dependent tests must be labeled and documented.
-   Unit tests must not require physical hardware.
-   Timeouts must be bounded.
-   Test results should contain enough context to diagnose failures.
-   Avoid tests that pass only because of hidden machine-specific state.

------------------------------------------------------------------------

## 20. Error Handling and Diagnostics

Use structured errors rather than relying only on free-form strings.

Potential error categories:

-   InvalidArgument
-   InvalidState
-   UnsupportedOperation
-   DeviceNotFound
-   ControllerNotFound
-   ConnectionFailure
-   TransportFailure
-   ProtocolFailure
-   DeviceOperationFailure
-   Timeout
-   VerificationFailure
-   InstrumentFailure
-   MeasurementFailure
-   SafetyInterlockFailure
-   InternalError

Each error should provide, where possible:

-   Stable error code
-   Category
-   Human-readable message
-   Operation context
-   Relevant device/controller/instrument identity
-   Recoverability indication
-   Diagnostic details

Do not silently convert a failed hardware operation into success. Do not
automatically retry destructive operations unless the retry semantics
are explicitly known to be safe.

------------------------------------------------------------------------

## 21. Configuration and Device Knowledge

### 21.1 Configuration principles

-   Separate user preferences from hardware configuration.
-   Separate test profiles from device definitions.
-   Validate configuration before hardware execution.
-   Provide defaults only when they are safe and unambiguous.
-   Record the effective configuration used for each test.

### 21.2 Device database

A device definition may include:

-   Manufacturer
-   Model / part number
-   JEDEC ID
-   Capacity
-   Page size
-   Erase types and sizes
-   Addressing capabilities
-   Supported opcodes
-   Status register definitions
-   Protocol capabilities
-   SFDP information
-   Timing constraints
-   Voltage and operating constraints where known

Device definitions must be sourced from reliable datasheets, standards,
or verified measurements. AI-generated device entries must be treated as
unverified until reviewed.

### 21.3 Keep dimensions separate

Do not confuse product category, cell architecture, host interface, and
management model.

For example, SPI describes a host interface family; it does not
determine whether a NAND device uses SLC, MLC, or TLC cells. The data
model should keep such dimensions separate.

------------------------------------------------------------------------

## 22. Architecture Decision Records (ADRs)

Use short Architecture Decision Records when a decision affects
long-term structure.

Each ADR should include:

-   Title and status
-   Context
-   Decision
-   Alternatives considered
-   Consequences
-   Date
-   Related modules or interfaces

Suggested initial ADRs:

1.  Modular Monolith as initial deployment architecture
2.  C++ Core Engine as shared engineering logic
3.  C API boundary for LabVIEW interoperability
4.  Separate Flash Controller and Instrument Control paths
5.  Distinction between Transport (5A) and Physical Interface (5B)
6.  Mockable Controller Abstraction
7.  Result and measurement metadata strategy

Do not create an ADR for every minor coding choice.

------------------------------------------------------------------------

## 23. AI Coding Agent Operating Instructions

This section is intended to be copied into an AI coding agent's project
instructions or used as persistent project context.

### 23.1 Agent role

You are contributing to a long-term Test & Measurement Platform. The
initial application is SPI Flash Test & Measurement, but the platform is
not intended to become a one-off Flash Programmer.

Your task is to implement reliable, maintainable engineering software
within the architecture defined in this document.

### 23.2 Mandatory architecture rules

1.  Preserve the separation between Application Layer, Platform
    Integration Layer, Core Engine, controller integration, instrument
    integration, transport, physical interface, and hardware
    environment.
2.  Keep Flash domain logic in the C++ Core Engine.
3.  Do not duplicate Flash algorithms in LabVIEW, Python, CLI, or future
    GUI clients.
4.  Keep LabVIEW instrument control independent from the C++ Core where
    appropriate.
5.  Do not force all instrument operations through C++.
6.  Keep host-to-controller transport distinct from controller-to-DUT
    SPI/QSPI/OSPI.
7.  Keep Transport & Communication (5A) distinct from Physical Hardware
    Interface (5B).
8.  Do not make the C++ Core depend on LabVIEW.
9.  Prefer stable, documented APIs at module and language boundaries.
10. Preserve testability through mock backends and hardware-free unit
    tests.
11. Do not introduce microservices or complex frameworks without a
    concrete requirement.
12. Do not claim hardware behavior has been verified unless a real
    hardware test was performed and recorded.

### 23.3 Before changing code

For non-trivial tasks:

1.  Inspect the existing repository structure and relevant source files.
2.  Identify the owning architectural layer and module.
3.  Check whether a suitable interface or implementation already exists.
4.  Identify affected APIs, data structures, tests, and documentation.
5.  Propose the smallest coherent change.
6.  Avoid broad refactoring unrelated to the task.
7.  If the requested change conflicts with this blueprint, explain the
    conflict and propose options before making a structural change.

### 23.4 Implementation expectations

-   Use clear names and small, cohesive modules.
-   Prefer explicit types over ambiguous primitive values when they
    improve correctness.
-   Define units for engineering quantities.
-   Handle errors explicitly.
-   Use RAII for C++ resource management.
-   Avoid global mutable state.
-   Avoid hidden hardware side effects in constructors.
-   Keep hardware I/O explicit.
-   Use dependency injection or backend interfaces where it materially
    improves testability.
-   Document non-obvious protocol and hardware assumptions.
-   Keep public interfaces smaller than internal implementation
    interfaces.

### 23.5 Testing expectations

For each change:

1.  Add or update unit tests.
2.  Add mock-backend tests for hardware-facing logic where practical.
3.  Run the relevant build and tests.
4.  Report exactly which commands were run and whether they passed.
5.  Clearly identify tests that were not run.
6.  Never fabricate test output or hardware verification.

### 23.6 Hardware safety expectations

-   Treat erase, program, chip erase, power switching, and
    voltage/current changes as potentially hazardous or destructive.
-   Require explicit approval according to the application safety
    policy.
-   Validate ranges and device state before execution.
-   Do not bypass interlocks.
-   Do not silently retry operations when the device state may be
    uncertain.
-   Preserve operation logs and result context.

### 23.7 Required response format for engineering tasks

For substantial implementation work, report:

1.  **Understanding** --- What needs to change.
2.  **Architecture placement** --- Which layer/module owns the change.
3.  **Design** --- Interfaces and behavior.
4.  **Files changed** --- New, modified, or removed files.
5.  **Implementation** --- Important technical details.
6.  **Tests** --- Commands and actual outcomes.
7.  **Limitations** --- What remains unverified or incomplete.
8.  **Next step** --- The smallest useful follow-up.

### 23.8 Agent must not

-   Invent hardware specifications.
-   Invent successful test results.
-   Modify unrelated modules without justification.
-   Replace a stable interface without explaining migration impact.
-   Add dependencies without explaining why they are needed.
-   introduce a framework merely because it is fashionable.
-   bypass user approval for destructive operations.
-   treat this long-term blueprint as a requirement to implement every
    layer immediately.

------------------------------------------------------------------------

## 24. Glossary

  ------------------------------------------------------------------------
  Term                    Meaning                 繁體中文說明
  ----------------------- ----------------------- ------------------------
  DUT                     Device Under Test       受測裝置

  Core Engine             Shared engineering      共用工程核心
                          logic                   

  Controller              Hardware that executes  控制器硬體
                          low-level bus           
                          operations              

  Controller Abstraction  Interface isolating     控制器抽象層
                          controller              
                          implementations         

  Instrument              Measurement or test     量測儀器
                          equipment               

  Instrument Driver       Software interface to   儀器驅動程式
                          an instrument           

  Transport               Host-to-device          主機與設備間的通訊方式
                          communication mechanism 

  Physical Interface      Connectors, cables,     實體連接與測試介面
                          probes, sockets,        
                          fixtures                

  Fixture                 Mechanical/electrical   DUT 測試治具
                          setup for DUT testing   

  Interposer              Intermediate interface  轉接板／介面中介板
                          board or adapter        

  DAQ                     Data Acquisition        資料擷取

  VISA                    Virtual Instrument      儀器通訊軟體介面架構
                          Software Architecture   

  SCPI                    Standard Commands for   可程式化儀器標準命令
                          Programmable            
                          Instruments             

  IVI                     Interchangeable Virtual 可互換虛擬儀器驅動架構
                          Instruments             

  HIL                     Hardware-in-the-Loop    硬體迴路測試

  ABI                     Application Binary      應用程式二進位介面
                          Interface               

  API                     Application Programming 應用程式介面
                          Interface               

  ADR                     Architecture Decision   架構決策紀錄
                          Record                  
  ------------------------------------------------------------------------

------------------------------------------------------------------------

## 25. Final Architecture Summary

The platform is a layered Test & Measurement engineering system with two
distinct hardware integration branches:

-   The **C++ Core Engine** owns reusable Flash device, protocol,
    programming, validation, measurement-processing, characterization,
    and automation logic.
-   **LabVIEW** provides a first-class test-and-measurement environment,
    including GUI, instrument control, DAQ, trigger/synchronization, and
    test workflow orchestration.
-   **Controller Abstraction** isolates FPGA, MCU, and other controller
    implementations.
-   **Instrument Drivers** isolate instrument-specific communication and
    command details.
-   **5A Transport & Communication** represents communication mechanisms
    such as USB, Ethernet, Serial, GPIB, and PCIe.
-   **5B Physical Hardware Interface** represents connectors, cables,
    probes, sockets, fixtures, adapters, and interposers.
-   **Hardware Environment** contains the actual controllers,
    instruments, and DUTs.
-   Shared services provide configuration, logging, result management,
    reporting, calibration metadata, safety, and resource management.

The implementation should begin with a small C++ Core library, a CLI,
tests, and one real controller path. Add the LabVIEW C API/DLL
integration and instrument workflow when the first measurement use case
is ready. Expand only when concrete engineering needs justify the next
abstraction.

**The long-term objective is not to implement every possible hardware
interface. It is to build a dependable engineering platform whose
architecture allows new controllers, instruments, DUTs, and application
clients to be integrated without rewriting the core engineering logic.**

繁體中文總結：

這是一套以 Test & Measurement Platform Engineering 為核心的長期架構。C++
Core Engine 負責可重複使用的 Flash 工程邏輯；LabVIEW
負責儀器控制、DAQ、觸發同步與測試流程整合。Controller Abstraction 與
Instrument Drivers 分別處理控制器和儀器端的差異。5A 描述通訊方式，5B
描述實體連接與測試介面，Hardware Environment
則是實際存在的控制器、儀器與 DUT。

長期藍圖保持完整，但實作採取漸進方式：先完成一條可驗證的 Flash
Controller
Path，再逐步加入量測整合、特性分析與自動化。每次只增加有實際需求支持的能力，避免過早建構複雜架構。
