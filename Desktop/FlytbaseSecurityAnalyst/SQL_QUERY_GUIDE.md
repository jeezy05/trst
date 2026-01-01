# Frame Indexing System - SQL Query Guide

## Database Overview
The `frames.db` SQLite database stores drone telemetry data with frame-by-frame indexing for efficient querying by time, location, and detected objects.

### Database Schema

```sql
-- Frames table: Core telemetry data
CREATE TABLE frames (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    frame_id TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    time TEXT NOT NULL,
    altitude INTEGER,
    indexed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Detected objects: Indexed objects in each frame
CREATE TABLE detected_objects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    frame_id TEXT NOT NULL,
    object_type TEXT NOT NULL,
    object_name TEXT,
    confidence REAL DEFAULT 0.5,
    FOREIGN KEY (frame_id) REFERENCES frames(frame_id)
);

-- Detected people: Frames containing people
CREATE TABLE detected_people (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    frame_id TEXT NOT NULL,
    person_description TEXT,
    activity TEXT,
    FOREIGN KEY (frame_id) REFERENCES frames(frame_id)
);

-- Indexes for fast querying
CREATE INDEX idx_frame_id ON frames(frame_id);
CREATE INDEX idx_time ON frames(time);
CREATE INDEX idx_location ON frames(location);
CREATE INDEX idx_object_type ON detected_objects(object_type);
```

---

## Component 1: Telemetry Data Simulation

### Query 1.1: View All Frames
```sql
SELECT frame_id, description, location, time, altitude 
FROM frames 
ORDER BY time;
```
**Purpose:** Display all 31 frames with their telemetry data in chronological order.

### Query 1.2: Count Frames by Location
```sql
SELECT location, COUNT(*) as frame_count 
FROM frames 
GROUP BY location 
ORDER BY frame_count DESC;
```
**Purpose:** Show distribution of frames across different locations.

### Query 1.3: View Frame Details with Altitude
```sql
SELECT frame_id, time, location, altitude, description 
FROM frames 
WHERE altitude = 100 
ORDER BY time;
```
**Purpose:** Show all frames at a specific altitude (100 meters).

### Query 1.4: Time Range Query
```sql
SELECT frame_id, time, location, description 
FROM frames 
WHERE time >= '10:00:00' AND time <= '10:00:10' 
ORDER BY time;
```
**Purpose:** Retrieve frames within a specific time window.

---

## Component 2: AI-Powered Alert System

### Query 2.1: All Detected Vehicles
```sql
SELECT DISTINCT f.frame_id, f.time, f.location, f.description, o.object_name
FROM frames f
JOIN detected_objects o ON f.frame_id = o.frame_id
WHERE o.object_type = 'vehicle'
ORDER BY f.time;
```
**Purpose:** Show all frames where vehicles (trucks) are detected.
**Expected Result:** 31 frames with FedEx truck detections.

### Query 2.2: All Frames with People
```sql
SELECT f.frame_id, f.time, f.location, f.description, p.person_description
FROM frames f
JOIN detected_people p ON f.frame_id = p.frame_id
ORDER BY f.time;
```
**Purpose:** Display all frames containing people with descriptions.
**Expected Result:** 18 frames with person detections.

### Query 2.3: Delivery Events (Vehicle + Person + Package)
```sql
SELECT DISTINCT f.frame_id, f.time, f.location, f.description
FROM frames f
WHERE EXISTS (
    SELECT 1 FROM detected_objects o1 
    WHERE o1.frame_id = f.frame_id AND o1.object_type = 'vehicle'
)
AND EXISTS (
    SELECT 1 FROM detected_objects o2 
    WHERE o2.frame_id = f.frame_id AND o2.object_type = 'package'
)
AND EXISTS (
    SELECT 1 FROM detected_people p 
    WHERE p.frame_id = f.frame_id
)
ORDER BY f.time;
```
**Purpose:** Identify delivery events (vehicle + person + package).
**Expected Result:** Frames showing FedEx delivery activity.

### Query 2.4: Objects Detected in Each Frame
```sql
SELECT f.frame_id, f.time, f.location, 
       GROUP_CONCAT(DISTINCT o.object_type) as detected_objects
FROM frames f
LEFT JOIN detected_objects o ON f.frame_id = o.frame_id
GROUP BY f.frame_id
ORDER BY f.time;
```
**Purpose:** Show all object types detected in each frame.

### Query 2.5: Alert Trigger Conditions - Night Time Activity
```sql
SELECT f.frame_id, f.time, f.location, f.description
FROM frames f
WHERE (
    CAST(SUBSTR(f.time, 1, 2) AS INTEGER) >= 23 
    OR CAST(SUBSTR(f.time, 1, 2) AS INTEGER) < 6
)
ORDER BY f.time;
```
**Purpose:** Find frames during night hours (11 PM - 6 AM) for alert triggering.

### Query 2.6: Object Type Distribution
```sql
SELECT o.object_type, COUNT(DISTINCT o.frame_id) as frame_count
FROM detected_objects o
GROUP BY o.object_type
ORDER BY frame_count DESC;
```
**Purpose:** Show distribution of detected object types.
**Expected Result:** Vehicle (31), Person (18), Package (8), etc.

---

## Component 3: Frame-by-Frame Indexing

### Query 3.1: Search by Object Type - All Trucks
```sql
SELECT f.frame_id, f.time, f.location, f.description, o.object_name
FROM frames f
JOIN detected_objects o ON f.frame_id = o.frame_id
WHERE o.object_type = 'vehicle' AND o.object_name = 'truck'
ORDER BY f.time;
```
**Purpose:** Query "Show all truck events" - demonstrates object-based indexing.

### Query 3.2: Search by Time Range
```sql
SELECT f.frame_id, f.time, f.location, f.description
FROM frames f
WHERE f.time >= '10:00:15' AND f.time <= '10:00:25'
ORDER BY f.time;
```
**Purpose:** Query frames within a specific time window.

### Query 3.3: Search by Location
```sql
SELECT f.frame_id, f.time, f.location, f.description
FROM frames f
WHERE f.location = 'Main Gate'
ORDER BY f.time;
```
**Purpose:** Query all events at a specific location.

### Query 3.4: Combined Search - Vehicles at Main Gate Between Times
```sql
SELECT DISTINCT f.frame_id, f.time, f.location, f.description
FROM frames f
JOIN detected_objects o ON f.frame_id = o.frame_id
WHERE o.object_type = 'vehicle'
  AND f.location = 'Main Gate'
  AND f.time >= '10:00:00' AND f.time <= '10:00:30'
ORDER BY f.time;
```
**Purpose:** Complex query combining object type, location, and time filters.

### Query 3.5: Frame Statistics
```sql
SELECT 
    COUNT(*) as total_frames,
    COUNT(DISTINCT location) as unique_locations,
    COUNT(DISTINCT SUBSTR(time, 1, 5)) as unique_times,
    MIN(altitude) as min_altitude,
    MAX(altitude) as max_altitude
FROM frames;
```
**Purpose:** Get indexing statistics.
**Expected Result:**
- Total frames: 31
- Unique locations: 1 (Main Gate)
- Min altitude: 50m
- Max altitude: 150m

### Query 3.6: Frame Details with All Associated Data
```sql
SELECT 
    f.frame_id,
    f.time,
    f.location,
    f.altitude,
    f.description,
    GROUP_CONCAT(DISTINCT o.object_type) as objects,
    (SELECT COUNT(*) FROM detected_people WHERE frame_id = f.frame_id) as people_count
FROM frames f
LEFT JOIN detected_objects o ON f.frame_id = o.frame_id
WHERE f.frame_id = 'frame_0003'
GROUP BY f.frame_id;
```
**Purpose:** Get comprehensive details for a specific frame.

### Query 3.7: Timeline View - All Events Chronologically
```sql
SELECT 
    f.frame_id,
    f.time,
    f.location,
    f.altitude,
    GROUP_CONCAT(DISTINCT o.object_type, ', ') as detected_objects,
    CASE WHEN p.frame_id IS NOT NULL THEN 'Yes' ELSE 'No' END as has_people
FROM frames f
LEFT JOIN detected_objects o ON f.frame_id = o.frame_id
LEFT JOIN detected_people p ON f.frame_id = p.frame_id
GROUP BY f.frame_id
ORDER BY f.time;
```
**Purpose:** Comprehensive timeline view of all events with their properties.

### Query 3.8: Search for Specific Activity
```sql
SELECT f.frame_id, f.time, f.location, f.description
FROM frames f
JOIN detected_people p ON f.frame_id = p.frame_id
WHERE LOWER(f.description) LIKE '%carrying%' 
   OR LOWER(f.description) LIKE '%holding%'
ORDER BY f.time;
```
**Purpose:** Find frames with specific activities (carrying, holding packages).

---

## How to Execute These Queries

### Using SQLite Command Line:
```bash
sqlite3 frames.db
```

Then paste any query above.

### Using Python:
```python
import sqlite3

conn = sqlite3.connect('frames.db')
cursor = conn.cursor()

# Execute any query
cursor.execute("""
    SELECT frame_id, time, location, description 
    FROM frames 
    WHERE location = 'Main Gate' 
    ORDER BY time
""")

results = cursor.fetchall()
for row in results:
    print(row)

conn.close()
```

### Using the FrameIndexer Class:
```python
from src.indexing.frame_indexer import FrameIndexer

with FrameIndexer("frames.db") as indexer:
    # Query by object type
    vehicles = indexer.query_frames_by_object("vehicle")
    
    # Query by time range
    time_frames = indexer.query_frames_by_time("10:00:00", "10:00:10")
    
    # Query by location
    location_frames = indexer.query_frames_by_location("Main Gate")
    
    # Get frame details
    details = indexer.get_frame_details("frame_0000")
```

---

## Key Insights for Video Explanation

1. **Telemetry Component**: Show how 31 frames are indexed with metadata (time, location, altitude)
2. **Alert System**: Demonstrate how objects are detected and linked to frames for alert generation
3. **Indexing**: Show how SQL queries enable fast retrieval by time, location, or object type

Use these queries to demonstrate the system's capabilities in your video!
