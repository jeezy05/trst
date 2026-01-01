import pytest
import csv
from pathlib import Path
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from data_simulation.generate_telemetry import process_frames_and_generate_csv


class TestTelemetryGeneration:
    """Test cases for drone telemetry data generation."""
    
    @pytest.fixture
    def temp_output(self, tmp_path):
        """Create temporary output file path."""
        return str(tmp_path / "test_telemetry.csv")
    
    @pytest.fixture
    def frames_dir(self):
        """Get the frames directory."""
        return "frames"
    
    def test_csv_file_created(self, temp_output, frames_dir):
        """Test that CSV file is created successfully."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        assert Path(temp_output).exists(), "CSV file was not created"
    
    def test_csv_has_correct_headers(self, temp_output, frames_dir):
        """Test that CSV has correct column headers."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            expected_headers = {"Frame ID", "Frame Description", "Location", "Time", "Altitude (meters)"}
            actual_headers = set(reader.fieldnames)
            assert expected_headers == actual_headers, f"Headers mismatch. Expected {expected_headers}, got {actual_headers}"
    
    def test_correct_number_of_frames(self, temp_output, frames_dir):
        """Test that all frames are processed."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            rows = list(reader)
            assert len(rows) == 31, f"Expected 31 frames, got {len(rows)}"
    
    def test_frame_ids_are_sequential(self, temp_output, frames_dir):
        """Test that frame IDs are sequential."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            rows = list(reader)
            
            for idx, row in enumerate(rows):
                expected_frame_id = f"frame_{idx:04d}"
                assert row["Frame ID"] == expected_frame_id, f"Frame ID mismatch at index {idx}"
    
    def test_locations_are_valid(self, temp_output, frames_dir):
        """Test that locations are from predefined set."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        valid_locations = {"Main Gate", "Garage", "North Perimeter", "South Perimeter", "Parking Lot"}
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                assert row["Location"] in valid_locations, f"Invalid location: {row['Location']}"
    
    def test_altitudes_are_valid(self, temp_output, frames_dir):
        """Test that altitudes are from predefined set."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        valid_altitudes = {50, 75, 100, 125, 150}
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                altitude = int(row["Altitude (meters)"])
                assert altitude in valid_altitudes, f"Invalid altitude: {altitude}"
    
    def test_times_are_sequential(self, temp_output, frames_dir):
        """Test that times increment by 2 seconds."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            rows = list(reader)
            
            for idx, row in enumerate(rows):
                expected_seconds = idx * 2
                hours = expected_seconds // 3600
                minutes = (expected_seconds % 3600) // 60
                seconds = expected_seconds % 60
                expected_time = f"{hours:02d}:{minutes:02d}:{seconds:02d}"
                assert row["Time"] == expected_time, f"Time mismatch at frame {idx}"
    
    def test_frame_descriptions_not_empty(self, temp_output, frames_dir):
        """Test that all frames have descriptions."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                assert row["Frame Description"].strip(), f"Empty description for {row['Frame ID']}"
    
    def test_frame_descriptions_contain_keywords(self, temp_output, frames_dir):
        """Test that frame descriptions contain relevant keywords."""
        process_frames_and_generate_csv(frames_dir, temp_output)
        
        with open(temp_output, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                description = row["Frame Description"].lower()
                assert any(keyword in description for keyword in ["truck", "fedex", "man", "person", "house"]), \
                    f"Description lacks keywords: {row['Frame Description']}"
