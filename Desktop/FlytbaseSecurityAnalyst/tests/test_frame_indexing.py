import pytest
import sqlite3
from pathlib import Path
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from indexing.frame_indexer import FrameIndexer


class TestFrameIndexer:
    """Test cases for the Frame Indexing System."""
    
    @pytest.fixture
    def indexer(self, tmp_path):
        """Create a FrameIndexer instance with temporary database."""
        db_path = str(tmp_path / "test_frames.db")
        return FrameIndexer(db_path)
    
    @pytest.fixture
    def telemetry_csv(self):
        """Get the telemetry CSV path."""
        return Path(__file__).parent.parent / "drone_telemetry.csv"
    
    def test_database_initialization(self, indexer):
        """Test that database is initialized correctly."""
        assert Path(indexer.db_path).exists(), "Database file was not created"
        
        indexer.cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
        tables = [row[0] for row in indexer.cursor.fetchall()]
        
        expected_tables = {"frames", "detected_objects", "detected_people"}
        assert expected_tables.issubset(set(tables)), f"Missing tables. Found: {tables}"
    
    def test_index_frames_from_csv(self, indexer, telemetry_csv):
        """Test indexing frames from CSV file."""
        count = indexer.index_frames_from_csv(str(telemetry_csv))
        assert count == 31, f"Expected 31 frames indexed, got {count}"
    
    def test_frames_table_populated(self, indexer, telemetry_csv):
        """Test that frames table is populated correctly."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        indexer.cursor.execute("SELECT COUNT(*) FROM frames")
        count = indexer.cursor.fetchone()[0]
        assert count == 31, f"Expected 31 frames in database, got {count}"
    
    def test_frame_data_integrity(self, indexer, telemetry_csv):
        """Test that frame data is stored correctly."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        indexer.cursor.execute("SELECT * FROM frames WHERE frame_id = 'frame_0000'")
        row = indexer.cursor.fetchone()
        
        assert row is not None, "Frame not found in database"
        assert row[1] == "frame_0000", "Frame ID mismatch"
        assert "fedex" in row[2].lower(), "Frame description missing expected content"
        assert row[3] == "Main Gate", "Location mismatch"
        assert row[4] == "10:00:00", "Time mismatch"
    
    def test_detected_objects_indexed(self, indexer, telemetry_csv):
        """Test that detected objects are indexed."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        indexer.cursor.execute("SELECT COUNT(*) FROM detected_objects")
        count = indexer.cursor.fetchone()[0]
        assert count > 0, "No objects were indexed"
    
    def test_detected_people_indexed(self, indexer, telemetry_csv):
        """Test that detected people are indexed."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        indexer.cursor.execute("SELECT COUNT(*) FROM detected_people")
        count = indexer.cursor.fetchone()[0]
        assert count > 0, "No people were indexed"
    
    def test_query_frames_by_object_vehicle(self, indexer, telemetry_csv):
        """Test querying frames by vehicle object type."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_object("vehicle")
        assert len(results) > 0, "No vehicle frames found"
        assert all(result["frame_id"] for result in results), "Missing frame IDs"
    
    def test_query_frames_by_object_person(self, indexer, telemetry_csv):
        """Test querying frames by person object type."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_object("person")
        assert len(results) > 0, "No person frames found"
    
    def test_query_frames_by_time_range(self, indexer, telemetry_csv):
        """Test querying frames by time range."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_time("10:00:00", "10:00:10")
        assert len(results) > 0, "No frames found in time range"
        
        for frame in results:
            assert "10:00:00" <= frame["time"] <= "10:00:10", \
                f"Frame time {frame['time']} outside range"
    
    def test_query_frames_by_location(self, indexer, telemetry_csv):
        """Test querying frames by location."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_location("Main Gate")
        assert len(results) > 0, "No frames found at Main Gate"
        assert all(frame["location"] == "Main Gate" for frame in results), \
            "Location mismatch in results"
    
    def test_query_frames_with_people(self, indexer, telemetry_csv):
        """Test querying all frames with people."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_with_people()
        assert len(results) > 0, "No frames with people found"
    
    def test_query_frames_by_object_and_time(self, indexer, telemetry_csv):
        """Test querying frames by object type and time range."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_object_and_time("vehicle", "10:00:00", "10:00:15")
        assert len(results) > 0, "No vehicle frames found in time range"
        
        for frame in results:
            assert "10:00:00" <= frame["time"] <= "10:00:15", \
                f"Frame time {frame['time']} outside range"
    
    def test_get_frame_details(self, indexer, telemetry_csv):
        """Test getting detailed information for a specific frame."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        details = indexer.get_frame_details("frame_0000")
        assert details is not None, "Frame details not found"
        assert details["frame_id"] == "frame_0000", "Frame ID mismatch"
        assert "objects" in details, "Objects not in frame details"
        assert "people" in details, "People not in frame details"
    
    def test_get_statistics(self, indexer, telemetry_csv):
        """Test getting indexing statistics."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        stats = indexer.get_statistics()
        assert stats["total_frames"] == 31, f"Expected 31 frames, got {stats['total_frames']}"
        assert stats["unique_object_types"] > 0, "No object types found"
        assert stats["frames_with_people"] > 0, "No frames with people found"
        assert stats["unique_locations"] > 0, "No locations found"
    
    def test_export_query_results(self, indexer, telemetry_csv, tmp_path):
        """Test exporting query results to JSON."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        results = indexer.query_frames_by_object("vehicle")
        output_file = str(tmp_path / "test_export.json")
        
        success = indexer.export_query_results(results, output_file)
        assert success, "Failed to export results"
        assert Path(output_file).exists(), "Export file was not created"
    
    def test_database_indexes_exist(self, indexer, telemetry_csv):
        """Test that database indexes are created."""
        indexer.index_frames_from_csv(str(telemetry_csv))
        
        indexer.cursor.execute("SELECT name FROM sqlite_master WHERE type='index'")
        indexes = [row[0] for row in indexer.cursor.fetchall()]
        
        expected_indexes = {"idx_frame_id", "idx_time", "idx_location", "idx_object_type"}
        assert expected_indexes.issubset(set(indexes)), f"Missing indexes. Found: {indexes}"


class TestFrameIndexingQueries:
    """Test cases for specific frame indexing queries."""
    
    @pytest.fixture
    def indexer(self, tmp_path):
        """Create a FrameIndexer instance."""
        db_path = str(tmp_path / "test_frames.db")
        indexer = FrameIndexer(db_path)
        telemetry_csv = Path(__file__).parent.parent / "drone_telemetry.csv"
        indexer.index_frames_from_csv(str(telemetry_csv))
        return indexer
    
    def test_truck_logged_correctly(self, indexer):
        """Test that trucks are logged correctly in the index."""
        results = indexer.query_frames_by_object("vehicle")
        
        assert len(results) > 0, "No vehicles found"
        truck_frames = [r for r in results if "truck" in r["description"].lower()]
        assert len(truck_frames) > 0, "No trucks found in vehicle frames"
    
    def test_all_truck_events_queryable(self, indexer):
        """Test that all truck events can be queried."""
        results = indexer.query_frames_by_object("vehicle")
        
        assert len(results) == 31, "Not all truck frames are queryable"
        assert all("frame_" in r["frame_id"] for r in results), "Invalid frame IDs"
    
    def test_person_events_queryable_by_time(self, indexer):
        """Test that person events are queryable by time."""
        results = indexer.query_frames_by_object_and_time("person", "10:00:00", "10:00:10")
        
        assert len(results) > 0, "No person frames found in time range"
    
    def test_midnight_alert_queryable(self, indexer):
        """Test that events at midnight can be queried."""
        results = indexer.query_frames_by_time("00:00:00", "00:00:59")
        
        assert isinstance(results, list), "Query did not return a list"
    
    def test_location_based_query(self, indexer):
        """Test querying frames by location."""
        results = indexer.query_frames_by_location("Main Gate")
        
        assert len(results) > 0, "No frames found at Main Gate"
        assert all(r["location"] == "Main Gate" for r in results), \
            "Location mismatch in results"
    
    def test_frame_count_consistency(self, indexer):
        """Test that frame count is consistent across queries."""
        all_frames = indexer.query_frames_by_location("Main Gate")
        stats = indexer.get_statistics()
        
        assert len(all_frames) == stats["total_frames"], \
            "Frame count mismatch between query and statistics"
