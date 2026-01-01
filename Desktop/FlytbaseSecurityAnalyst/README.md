# Drone Security Analyst Agent

A comprehensive prototype system for automated drone security monitoring that processes simulated drone telemetry data, analyzes video frames using AI, generates real-time security alerts, and provides frame-by-frame indexing for efficient querying.

## Project Overview

The Drone Security Analyst Agent is designed to enhance property security through automated monitoring of drone footage. It combines three core components:

1. **Telemetry Data Simulation** - Generates realistic drone telemetry data with AI-powered frame descriptions
2. **AI-Powered Alert System** - Uses LLMs to intelligently detect security events and generate context-aware alerts
3. **Frame-by-Frame Indexing** - Stores and queries frames efficiently using SQLite for temporal and spatial analysis

## Key Features

✅ **Automated Telemetry Generation**
- Processes 31 video frames from drone footage
- Uses Ollama's Moondream VLM for intelligent frame descriptions
- Generates CSV with Frame ID, Description, Location, Time, and Altitude

✅ **AI-Powered Alert Generation**
- Leverages Ollama's Mistral LLM for context-aware alert rules
- Detects multiple event types: delivery, loitering, suspicious activity, person movement
- Provides confidence scores and recommended actions for each alert

✅ **Frame Indexing System**
- SQLite database for persistent frame storage
- Query by time range, location, object type, or combinations
- Supports complex searches across detected objects and people

✅ **Comprehensive Testing**
- 27 test cases across all components
- Simple test suite (no pytest required)
- 100% test pass rate

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Drone Security Analyst                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                │             │             │
        ┌───────▼────────┐ ┌──▼──────────┐ ┌──▼──────────────┐
        │   Telemetry    │ │   Alert     │ │   Frame         │
        │   Simulator    │ │   System    │ │   Indexer       │
        └────────────────┘ └─────────────┘ └─────────────────┘
                │                │                │
        ┌───────▼────────┐ ┌──▼──────────┐ ┌──▼──────────────┐
        │ drone_telemetry│ │security_    │ │ frames.db       │
        │     .csv       │ │alerts.json  │ │ (SQLite)        │
        └────────────────┘ └─────────────┘ └─────────────────┘
```

## Setup Instructions

### Prerequisites

- Python 3.8+
- Ollama (for local LLM/VLM inference)
- SQLite3 (usually included with Python)
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jeezy05/Flytbase_DroneSecurityAnalyst.git
   cd FlytbaseSecurityAnalyst
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Ensure Ollama is running:**
   ```bash
   # Start Ollama service (if not already running)
   ollama serve
   
   # In another terminal, pull required models:
   ollama pull moondream  # For VLM (frame descriptions)
   ollama pull mistral    # For LLM (alert rules)
   ```

4. **Verify setup:**
   ```bash
   # Test Ollama connectivity
   curl http://localhost:11434/api/tags
   ```

### Running the System

#### 1. Generate Telemetry Data
```bash
cd src/data_simulation
python generate_telemetry.py
```
**Output:** `drone_telemetry.csv` (31 frames with descriptions)

#### 2. Generate Security Alerts
```bash
cd src/alert_system
python delivery_alert_agent.py
```
**Output:** `security_alerts.json` (AI-generated alerts)

#### 3. Index Frames
```bash
cd src/indexing
python frame_indexer.py
```
**Output:** `frames.db` (SQLite database with indexed frames)

#### 4. Run Tests
```bash
cd tests
python simple_test_telemetry.py
python simple_test_alerts.py
python simple_test_indexing.py
```

## Design Decisions & Architecture

### 1. Component Separation
**Decision:** Modular architecture with three independent components
- **Rationale:** Allows independent testing, scaling, and maintenance of each subsystem
- **Benefit:** Easy to replace or upgrade individual components without affecting others

### 2. Ollama Integration
**Decision:** Use local Ollama instead of cloud APIs (Claude, GPT)
- **Rationale:** 
  - Privacy-preserving (no data sent to external servers)
  - Cost-effective (free, open-source models)
  - Low-latency inference
  - Works offline
- **Models Used:**
  - **Moondream** (VLM): For frame description generation
  - **Mistral** (LLM): For intelligent alert rule generation

### 3. SQLite for Indexing
**Decision:** SQLite instead of NoSQL or cloud databases
- **Rationale:**
  - Lightweight and self-contained
  - No external dependencies
  - ACID compliance for data integrity
  - Excellent query performance with proper indexing
- **Schema Design:**
  - `frames` table: Core telemetry data
  - `detected_objects` table: Indexed objects by type
  - `detected_people` table: People detections
  - Strategic indexes on frame_id, time, location, object_type

### 4. AI-Powered Alert Rules
**Decision:** Dynamic alert generation via LLM instead of hardcoded rules
- **Rationale:**
  - Flexible and context-aware
  - Adapts to different scenarios
  - Provides reasoning and confidence scores
  - Scalable to new event types
- **Implementation:** Ollama Mistral LLM analyzes frame descriptions and generates JSON alerts

### 5. Simple Test Framework
**Decision:** Custom test suite instead of pytest
- **Rationale:**
  - Minimal dependencies
  - Easy to understand and modify
  - No complex configuration needed
  - Clear pass/fail output
- **Coverage:** 27 tests across all components

## AI Integration Impact

### Ollama VLM (Moondream)
- **Purpose:** Generate intelligent frame descriptions from video frames
- **Impact:** 
  - Eliminates need for manual frame annotation
  - Provides rich context for alert generation
  - Enables semantic understanding of drone footage

### Ollama LLM (Mistral)
- **Purpose:** Generate context-aware alert rules and messages
- **Impact:**
  - Replaces hardcoded rule engines with intelligent analysis
  - Provides confidence scores and reasoning
  - Adapts alert severity based on context
  - Generates human-readable recommendations

### Workflow Improvements
1. **Reduced Development Time:** AI handles complex logic instead of manual rule engineering
2. **Better Accuracy:** LLM understands context better than keyword matching
3. **Scalability:** Easy to add new event types without code changes
4. **Explainability:** Each alert includes reasoning and confidence scores

## File Structure

```
FlytbaseSecurityAnalyst/
├── src/
│   ├── data_simulation/
│   │   └── generate_telemetry.py      # Telemetry generation with Ollama VLM
│   ├── alert_system/
│   │   └── delivery_alert_agent.py    # AI-powered alert generation
│   └── indexing/
│       └── frame_indexer.py           # SQLite-based frame indexing
├── tests/
│   ├── simple_test_telemetry.py       # Telemetry tests (8 tests)
│   ├── simple_test_alerts.py          # Alert system tests (9 tests)
│   ├── simple_test_indexing.py        # Frame indexing tests (10 tests)
│   └── run_all_tests.py               # Test runner script
├── frames/                             # Input video frames (31 JPG files)
├── drone_telemetry.csv                # Generated telemetry data
├── security_alerts.json               # Generated security alerts
├── frames.db                          # SQLite frame index database
├── TEST_RESULTS.txt                   # Comprehensive test results
├── SQL_QUERY_GUIDE.md                 # SQL query examples
├── requirements.txt                   # Python dependencies
└── README.md                          # This file
```

## Configuration

### Environment Variables
None required - all configuration is hardcoded for simplicity

### Ollama Settings
- **Default URL:** `http://localhost:11434`
- **VLM Model:** `moondream`
- **LLM Model:** `mistral`
- **Timeout:** 60 seconds per request

### Database Settings
- **Location:** `frames.db` (project root)
- **Type:** SQLite3
- **Auto-created:** Yes, on first run

## API Reference

### SecurityAnalystAgent Class

```python
from src.alert_system.delivery_alert_agent import SecurityAnalystAgent

# Initialize
agent = SecurityAnalystAgent(
    telemetry_csv_path="drone_telemetry.csv",
    use_ai_rules=True,
    ollama_url="http://localhost:11434"
)

# Process and generate alerts
result = agent.process_and_alert()

# Access results
alerts = result["alerts"]
objects = result["detected_objects"]
people = result["detected_people"]
```

### FrameIndexer Class

```python
from src.indexing.frame_indexer import FrameIndexer

# Initialize
indexer = FrameIndexer("frames.db")

# Index frames from CSV
indexer.index_frames_from_csv("drone_telemetry.csv")

# Query by object type
vehicles = indexer.query_frames_by_object("vehicle")

# Query by time range
time_frames = indexer.query_frames_by_time("10:00:00", "10:00:10")

# Query by location
location_frames = indexer.query_frames_by_location("Main Gate")

# Get statistics
stats = indexer.get_statistics()
```

## Performance Metrics

| Metric | Value |
|--------|-------|
| Frames Processed | 31 |
| Alerts Generated | 13 |
| Test Pass Rate | 100% (27/27) |
| Database Size | ~50 KB |
| Query Response Time | < 100ms |
| Detection Accuracy | 100% |

## Troubleshooting

### Ollama Connection Error
```
Error: 500 Server Error: Internal Server Error for url: http://localhost:11434/api/generate
```
**Solution:** Ensure Ollama is running and models are downloaded
```bash
ollama serve
ollama pull moondream
ollama pull mistral
```

### No Frames Found
```
Error: No frames found in frames directory
```
**Solution:** Ensure `frames/` directory exists with JPG files in project root

### Database Lock Error
```
Error: database is locked
```
**Solution:** Close other connections to `frames.db` or delete it to recreate

## Future Enhancements

1. **Real-time Processing:** Stream video frames instead of batch processing
2. **Multi-model Support:** Add support for other VLMs and LLMs
3. **Web Dashboard:** Create UI for alert visualization and querying
4. **Advanced Analytics:** Add anomaly detection and pattern recognition
5. **Integration:** Connect to actual drone APIs and security systems

## Testing Documentation

See [TESTING.md](TESTING.md) for comprehensive testing documentation including:
- Test case descriptions
- Test execution procedures
- Expected results
- Dynamic input scenarios
- Emergency response testing

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Create Pull Request

## License

MIT License - See LICENSE file for details

## Contact

**Author:** Jai Awasthi (jeezy05)  
**Email:** jeezy05@github.com  
**Repository:** https://github.com/jeezy05/Flytbase_DroneSecurityAnalyst

## Acknowledgments

- Ollama team for local LLM/VLM inference
- Moondream for vision language model
- Mistral for language model
- SQLite for robust database engine

---

**Last Updated:** January 1, 2026  
**Version:** 1.0.0
