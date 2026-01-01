# Design Artifacts & System Architecture

This document presents the design artifacts, flowcharts, and system architecture diagrams that illustrate the problem-solving process and overall system design of the Drone Security Analyst Agent.

## Table of Contents
1. [System Architecture Overview](#system-architecture-overview)
2. [Component Diagrams](#component-diagrams)
3. [Data Flow Diagrams](#data-flow-diagrams)
4. [Design Decisions](#design-decisions)

---

## System Architecture Overview

The Drone Security Analyst Agent is built on a three-tier architecture:

```
┌─────────────────────────────────────────────────────────────────┐
│                    INPUT LAYER                                   │
│              (Video Frames & Telemetry)                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
┌───────▼────────┐ ┌─────▼──────────┐ ┌──▼──────────────┐
│   PROCESSING   │ │   PROCESSING   │ │   PROCESSING    │
│     LAYER      │ │     LAYER      │ │     LAYER       │
│                │ │                │ │                 │
│  Telemetry     │ │  Alert         │ │  Frame          │
│  Simulator     │ │  Generator     │ │  Indexer        │
└────────┬───────┘ └────────┬───────┘ └────────┬────────┘
         │                  │                  │
         └──────────────────┼──────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼────────┐ ┌────────▼────────┐ ┌──────▼────────┐
│   OUTPUT LAYER │ │  OUTPUT LAYER   │ │ OUTPUT LAYER  │
│                │ │                 │ │               │
│ drone_telemetry│ │security_alerts  │ │  frames.db    │
│     .csv       │ │     .json       │ │  (SQLite)     │
└────────────────┘ └─────────────────┘ └───────────────┘
```

---

## Component Diagrams

### 1. Telemetry Simulator Component

![Telemetry Simulator Diagram](Diagram_simulator.png)

**Component Purpose:**
- Processes 31 video frames from the `frames/` directory
- Generates intelligent frame descriptions using Ollama's Moondream VLM
- Creates structured telemetry data with metadata

**Key Functions:**
- `encode_image_to_base64()` - Converts image to base64 for API transmission
- `get_frame_description()` - Calls Ollama VLM to describe frame content
- `process_frames_and_generate_csv()` - Orchestrates telemetry generation

**Data Flow:**
```
Video Frames (JPG)
        │
        ▼
Base64 Encoding
        │
        ▼
Ollama Moondream VLM
        │
        ▼
Frame Descriptions
        │
        ▼
CSV Generation
        │
        ▼
drone_telemetry.csv
```

**Inputs:**
- 31 JPG image files from `frames/` directory

**Outputs:**
- `drone_telemetry.csv` with columns:
  - Frame ID (frame_0000 to frame_0030)
  - Frame Description (AI-generated)
  - Location (Main Gate, Garage, etc.)
  - Time (00:00:00 to 00:01:00, 2-second intervals)
  - Altitude (50-150 meters)

**Technology Stack:**
- Python 3.8+
- Requests library for HTTP calls
- Ollama API (Moondream model)
- CSV module for file generation

---

### 2. Alert System Component

![Alert System Diagram](Diagram_alert.png)

**Component Purpose:**
- Analyzes drone telemetry data
- Detects security/safety events using AI
- Generates context-aware alerts with confidence scores

**Key Functions:**
- `load_telemetry_data()` - Loads CSV data
- `extract_objects_and_people()` - Identifies objects and people from descriptions
- `analyze_frame_with_ai()` - Uses Ollama Mistral LLM for intelligent analysis
- `process_frames_with_ai_rules()` - Orchestrates alert generation
- `save_alerts()` - Persists alerts to JSON

**Data Flow:**
```
drone_telemetry.csv
        │
        ▼
Load Telemetry Data
        │
        ▼
Extract Objects & People
        │
        ▼
For Each Frame:
  ├─ Analyze with Ollama Mistral LLM
  ├─ Generate Alert JSON
  └─ Store Alert
        │
        ▼
security_alerts.json
```

**Event Types Detected:**
1. **DELIVERY** - Vehicle + Person + Package
2. **LOITERING** - Person standing/waiting
3. **SUSPICIOUS** - Climbing, breaking, lurking
4. **MOVEMENT** - Person walking, running, entering/exiting
5. **PERSON** - Any person detected

**Alert Structure:**
```json
{
  "alert_type": "DELIVERY",
  "severity": "INFO|WARNING|HIGH",
  "timestamp": "ISO 8601 format",
  "location": "Main Gate",
  "time": "HH:MM:SS",
  "message": "Human-readable alert message",
  "event_type": "delivery|loitering|suspicious|movement",
  "confidence": 0.0-1.0,
  "reasoning": "Why this alert was triggered",
  "recommended_action": "Suggested response",
  "evidence": {
    "frame_id": "frame_XXXX",
    "frame_description": "Description from telemetry",
    "detected_at": "HH:MM:SS"
  }
}
```

**AI Integration:**
- Uses Ollama Mistral LLM for intelligent rule generation
- Analyzes frame descriptions contextually
- Generates JSON alerts with reasoning

**Inputs:**
- `drone_telemetry.csv`

**Outputs:**
- `security_alerts.json` (13 alerts for 31 frames)
- Console output with detected objects and people

**Technology Stack:**
- Python 3.8+
- Requests library for HTTP calls
- Ollama API (Mistral model)
- JSON module for serialization

---

### 3. Frame Indexing Component

![Frame Indexer Diagram](Diagram_indexer.png)

**Component Purpose:**
- Stores frames in SQLite database
- Creates efficient indexes for fast querying
- Enables complex searches by time, location, and object type

**Key Functions:**
- `init_database()` - Creates schema and indexes
- `index_frames_from_csv()` - Populates database from CSV
- `query_frames_by_object()` - Search by object type
- `query_frames_by_time()` - Search by time range
- `query_frames_by_location()` - Search by location
- `query_frames_by_object_and_time()` - Combined search
- `get_frame_details()` - Retrieve full frame information
- `get_statistics()` - Database statistics

**Database Schema:**
```sql
-- Core frames table
CREATE TABLE frames (
    id INTEGER PRIMARY KEY,
    frame_id TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    time TEXT NOT NULL,
    altitude INTEGER,
    indexed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Detected objects index
CREATE TABLE detected_objects (
    id INTEGER PRIMARY KEY,
    frame_id TEXT NOT NULL,
    object_type TEXT NOT NULL,
    object_name TEXT,
    confidence REAL DEFAULT 0.5,
    FOREIGN KEY (frame_id) REFERENCES frames(frame_id)
);

-- Detected people index
CREATE TABLE detected_people (
    id INTEGER PRIMARY KEY,
    frame_id TEXT NOT NULL,
    person_description TEXT,
    activity TEXT,
    FOREIGN KEY (frame_id) REFERENCES frames(frame_id)
);

-- Performance indexes
CREATE INDEX idx_frame_id ON frames(frame_id);
CREATE INDEX idx_time ON frames(time);
CREATE INDEX idx_location ON frames(location);
CREATE INDEX idx_object_type ON detected_objects(object_type);
```

**Data Flow:**
```
drone_telemetry.csv
        │
        ▼
Initialize Database
        │
        ▼
Index Frames
        │
        ▼
Extract Objects
        │
        ▼
Extract People
        │
        ▼
Create Indexes
        │
        ▼
frames.db (SQLite)
```

**Query Examples:**
```sql
-- Find all vehicles
SELECT * FROM frames 
JOIN detected_objects ON frames.frame_id = detected_objects.frame_id
WHERE detected_objects.object_type = 'vehicle';

-- Find frames in time range
SELECT * FROM frames 
WHERE time BETWEEN '10:00:00' AND '10:00:10';

-- Find frames with people at specific location
SELECT DISTINCT f.* FROM frames f
JOIN detected_people p ON f.frame_id = p.frame_id
WHERE f.location = 'Main Gate';
```

**Inputs:**
- `drone_telemetry.csv`

**Outputs:**
- `frames.db` (SQLite database)
- `indexed_vehicles.json` (31 vehicle frames)
- `indexed_people.json` (18 people frames)

**Technology Stack:**
- Python 3.8+
- SQLite3 (built-in)
- JSON module for export

---

## Data Flow Diagrams

### End-to-End System Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    START: Video Frames                            │
│                    (31 JPG files in frames/)                      │
└────────────────────────┬─────────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │  STEP 1: TELEMETRY GENERATION      │
        │  (generate_telemetry.py)           │
        │                                    │
        │  • Load 31 frames                  │
        │  • Call Ollama Moondream VLM       │
        │  • Generate descriptions           │
        │  • Assign locations & times        │
        │  • Generate altitudes              │
        └────────────────┬───────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │  OUTPUT: drone_telemetry.csv       │
        │  (31 rows with metadata)           │
        └────────────────┬───────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                 │
        ▼                                 ▼
┌──────────────────────┐    ┌──────────────────────┐
│ STEP 2: ALERT GEN    │    │ STEP 3: INDEXING     │
│ (delivery_alert_     │    │ (frame_indexer.py)   │
│  agent.py)           │    │                      │
│                      │    │ • Create SQLite DB   │
│ • Load telemetry     │    │ • Index frames       │
│ • Extract objects    │    │ • Create indexes     │
│ • Call Ollama LLM    │    │ • Store objects      │
│ • Generate alerts    │    │ • Store people       │
└──────────┬───────────┘    └──────────┬───────────┘
           │                           │
           ▼                           ▼
┌──────────────────────┐    ┌──────────────────────┐
│ OUTPUT:              │    │ OUTPUT:              │
│ security_alerts.json │    │ frames.db (SQLite)   │
│ (13 alerts)          │    │ indexed_*.json       │
└──────────┬───────────┘    └──────────┬───────────┘
           │                           │
           └──────────────┬────────────┘
                          │
                          ▼
        ┌────────────────────────────────────┐
        │  STEP 4: TESTING & VALIDATION      │
        │  (simple_test_*.py)                │
        │                                    │
        │  • Test telemetry generation       │
        │  • Test alert system               │
        │  • Test frame indexing             │
        │  • Validate outputs                │
        └────────────────┬───────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │  RESULTS: TEST_RESULTS.txt         │
        │  (27/27 tests passed ✅)           │
        └────────────────────────────────────┘
```

### Alert Generation Process

```
Frame Description
    │
    ├─ "A white fedex truck is parked outside a house"
    │
    ▼
Ollama Mistral LLM Analysis
    │
    ├─ Analyze: "What security event is this?"
    ├─ Detect: Vehicle + Location + Time
    ├─ Assess: Confidence level
    ├─ Reason: Why this alert?
    └─ Recommend: What action?
    │
    ▼
JSON Alert Generation
    │
    ├─ alert_type: "DELIVERY"
    ├─ severity: "INFO"
    ├─ confidence: 0.75
    ├─ message: "White FedEx truck delivering a package at Main Gate"
    ├─ reasoning: "Vehicle + person + package detected"
    └─ recommended_action: "Monitor for further activity"
    │
    ▼
Alert Stored in security_alerts.json
```

### Frame Query Process

```
User Query: "Show all truck events"
    │
    ▼
SQL Query Execution
    │
    SELECT DISTINCT f.* FROM frames f
    JOIN detected_objects o ON f.frame_id = o.frame_id
    WHERE o.object_type = 'vehicle' AND o.object_name = 'truck'
    ORDER BY f.time
    │
    ▼
Database Index Lookup
    │
    ├─ idx_object_type: Fast lookup by object type
    ├─ idx_time: Sort by time
    └─ idx_frame_id: Join optimization
    │
    ▼
Results: 31 truck frames
    │
    ├─ frame_0000: 10:00:00 - "A white fedex truck is parked..."
    ├─ frame_0001: 10:00:01 - "A white fedex truck is parked..."
    └─ ... (29 more frames)
    │
    ▼
Export to indexed_vehicles.json
```

---

## Design Decisions

### 1. Three-Component Architecture

**Decision:** Separate telemetry generation, alert system, and indexing into independent components

**Rationale:**
- **Modularity:** Each component can be developed, tested, and deployed independently
- **Scalability:** Easy to scale individual components based on load
- **Maintainability:** Clear separation of concerns
- **Reusability:** Components can be used in other projects

**Trade-offs:**
- ✅ Better organization and testing
- ✅ Easier to understand and modify
- ❌ Slight overhead from component communication

---

### 2. Ollama for Local AI Inference

**Decision:** Use Ollama instead of cloud APIs (Claude, GPT-4)

**Rationale:**
- **Privacy:** Data never leaves the local machine
- **Cost:** Free and open-source
- **Latency:** No network overhead
- **Offline:** Works without internet connection
- **Control:** Full control over model selection and parameters

**Models Selected:**
- **Moondream (VLM):** Lightweight vision-language model for frame descriptions
- **Mistral (LLM):** Fast and capable language model for alert generation

**Trade-offs:**
- ✅ Privacy and cost benefits
- ✅ Local control
- ❌ Requires local Ollama installation
- ❌ Slower than cloud APIs (but acceptable for this use case)

---

### 3. SQLite for Frame Indexing

**Decision:** Use SQLite instead of NoSQL or cloud databases

**Rationale:**
- **Simplicity:** Single file, no external dependencies
- **Reliability:** ACID compliance ensures data integrity
- **Performance:** Excellent for this data volume (31 frames)
- **Portability:** Database file can be easily shared
- **Query Power:** Full SQL support for complex queries

**Schema Design:**
- Normalized schema with foreign keys
- Strategic indexes on frequently queried columns
- Separate tables for objects and people for flexibility

**Trade-offs:**
- ✅ Simple and reliable
- ✅ No external dependencies
- ❌ Not suitable for massive datasets (but fine for this project)
- ❌ Limited concurrent write access

---

### 4. AI-Powered Alert Rules

**Decision:** Generate alerts dynamically using LLM instead of hardcoded rules

**Rationale:**
- **Flexibility:** Adapts to different scenarios without code changes
- **Context-Awareness:** Understands nuance and context
- **Scalability:** Easy to add new event types
- **Explainability:** Each alert includes reasoning
- **Confidence Scores:** Quantifies uncertainty

**Implementation:**
- Ollama Mistral LLM analyzes frame descriptions
- Generates JSON with event detection, severity, and recommendations
- Fallback to rule-based detection if AI unavailable

**Trade-offs:**
- ✅ More intelligent and flexible
- ✅ Easier to extend
- ❌ Requires Ollama running
- ❌ Slightly slower than hardcoded rules

---

### 5. Simple Test Framework

**Decision:** Custom test suite instead of pytest

**Rationale:**
- **Minimal Dependencies:** Only requires Python standard library
- **Clarity:** Easy to understand test code
- **Simplicity:** No complex configuration
- **Portability:** Works anywhere Python is installed

**Test Coverage:**
- 8 tests for telemetry generation
- 9 tests for alert system
- 10 tests for frame indexing
- Total: 27 tests, 100% pass rate

**Trade-offs:**
- ✅ Simple and self-contained
- ✅ No external dependencies
- ❌ Less feature-rich than pytest
- ❌ Manual test organization

---

## Problem-Solving Process

### Challenge 1: Frame Description Generation
**Problem:** How to automatically describe video frames?
**Solution:** Use Ollama's Moondream VLM for intelligent frame descriptions
**Result:** 31 frames with meaningful descriptions

### Challenge 2: Alert Rule Generation
**Problem:** How to detect diverse security events without hardcoding rules?
**Solution:** Use Ollama's Mistral LLM to analyze descriptions and generate alerts
**Result:** 13 context-aware alerts with confidence scores

### Challenge 3: Efficient Frame Querying
**Problem:** How to quickly search 31 frames by time, location, and object type?
**Solution:** Use SQLite with strategic indexes
**Result:** Sub-100ms query response times

### Challenge 4: System Integration
**Problem:** How to connect three independent components?
**Solution:** Use CSV and JSON as interchange formats
**Result:** Loosely coupled, independently testable components

---

## Conclusion

The Drone Security Analyst Agent demonstrates a modern approach to security monitoring by:

1. **Leveraging AI** for intelligent frame analysis and alert generation
2. **Maintaining Simplicity** through modular design and local processing
3. **Ensuring Reliability** with comprehensive testing and data validation
4. **Enabling Scalability** through proper indexing and architecture

The design prioritizes **practical functionality** over theoretical perfection, making it suitable for real-world deployment while remaining easy to understand and modify.

---

**Last Updated:** January 1, 2026  
**Version:** 1.0.0
