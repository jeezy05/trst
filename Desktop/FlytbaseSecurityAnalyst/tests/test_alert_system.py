import pytest
import json
from pathlib import Path
from datetime import datetime
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from alert_system.delivery_alert_agent import SecurityAnalystAgent


class TestSecurityAnalystAgent:
    """Test cases for the Security Analyst Agent alert system."""
    
    @pytest.fixture
    def agent(self):
        """Create a SecurityAnalystAgent instance."""
        telemetry_csv = Path(__file__).parent.parent / "drone_telemetry.csv"
        return SecurityAnalystAgent(str(telemetry_csv), use_ai_rules=False)
    
    @pytest.fixture
    def sample_frame(self):
        """Create a sample frame for testing."""
        return {
            "Frame ID": "test_frame_0001",
            "Frame Description": "A white fedex truck is parked outside a house",
            "Location": "Main Gate",
            "Time": "10:00:00",
            "Altitude (meters)": "100"
        }
    
    def test_agent_initialization(self, agent):
        """Test that agent initializes correctly."""
        assert agent is not None
        assert agent.telemetry_csv_path is not None
        assert agent.frames_data == []
        assert agent.alerts == []
    
    def test_load_telemetry_data(self, agent):
        """Test loading telemetry data from CSV."""
        success = agent.load_telemetry_data()
        assert success, "Failed to load telemetry data"
        assert len(agent.frames_data) == 31, f"Expected 31 frames, got {len(agent.frames_data)}"
    
    def test_extract_objects_and_people(self, agent):
        """Test object and people extraction."""
        agent.load_telemetry_data()
        agent.extract_objects_and_people()
        
        assert len(agent.detected_objects) > 0, "No objects detected"
        assert len(agent.detected_people) > 0, "No people detected"
    
    def test_parse_time(self, agent):
        """Test time parsing."""
        time_obj = agent.parse_time("10:00:00")
        assert time_obj is not None
        assert time_obj.hour == 10
        assert time_obj.minute == 0
        assert time_obj.second == 0
    
    def test_is_night_time_true(self, agent):
        """Test night time detection (11 PM)."""
        is_night = agent.is_night_time("23:30:00")
        assert is_night, "23:30:00 should be detected as night time"
    
    def test_is_night_time_false(self, agent):
        """Test night time detection (10 AM)."""
        is_night = agent.is_night_time("10:00:00")
        assert not is_night, "10:00:00 should not be detected as night time"
    
    def test_is_night_time_early_morning(self, agent):
        """Test night time detection (3 AM)."""
        is_night = agent.is_night_time("03:00:00")
        assert is_night, "03:00:00 should be detected as night time"
    
    def test_process_and_alert_returns_dict(self, agent):
        """Test that process_and_alert returns a dictionary."""
        result = agent.process_and_alert()
        assert isinstance(result, dict)
        assert "success" in result
        assert result["success"] is True
    
    def test_process_and_alert_generates_alerts(self, agent):
        """Test that alerts are generated."""
        result = agent.process_and_alert()
        assert "alerts" in result
        assert isinstance(result["alerts"], list)
        assert len(result["alerts"]) > 0, "No alerts were generated"
    
    def test_alerts_have_required_fields(self, agent):
        """Test that alerts contain all required fields."""
        result = agent.process_and_alert()
        alerts = result["alerts"]
        
        required_fields = {
            "alert_type", "severity", "timestamp", "location", 
            "time", "message", "event_type", "evidence"
        }
        
        for alert in alerts[:5]:
            assert all(field in alert for field in required_fields), \
                f"Alert missing required fields: {alert}"
    
    def test_alert_severity_levels(self, agent):
        """Test that alerts have valid severity levels."""
        result = agent.process_and_alert()
        alerts = result["alerts"]
        
        valid_severities = {"INFO", "WARNING", "HIGH"}
        
        for alert in alerts:
            assert alert["severity"] in valid_severities, \
                f"Invalid severity level: {alert['severity']}"
    
    def test_alert_has_evidence(self, agent):
        """Test that alerts contain evidence."""
        result = agent.process_and_alert()
        alerts = result["alerts"]
        
        for alert in alerts[:5]:
            evidence = alert.get("evidence", {})
            assert "frame_id" in evidence, "Evidence missing frame_id"
            assert "frame_description" in evidence, "Evidence missing frame_description"
            assert "detected_at" in evidence, "Evidence missing detected_at"
    
    def test_detected_objects_summary(self, agent):
        """Test detected objects summary."""
        result = agent.process_and_alert()
        
        assert "detected_objects" in result
        assert len(result["detected_objects"]) > 0
        
        for obj in result["detected_objects"][:3]:
            assert "object_type" in obj
            assert "frame_id" in obj
            assert "location" in obj
    
    def test_detected_people_summary(self, agent):
        """Test detected people summary."""
        result = agent.process_and_alert()
        
        assert "detected_people" in result
        assert len(result["detected_people"]) > 0
        
        for person in result["detected_people"][:3]:
            assert "frame_id" in person
            assert "location" in person
            assert "description" in person
    
    def test_save_alerts(self, agent, tmp_path):
        """Test saving alerts to JSON file."""
        result = agent.process_and_alert()
        output_file = str(tmp_path / "test_alerts.json")
        
        success = agent.save_alerts(output_file)
        assert success, "Failed to save alerts"
        assert Path(output_file).exists(), "Alerts file was not created"
        
        with open(output_file, 'r') as f:
            saved_alerts = json.load(f)
            assert len(saved_alerts) > 0, "No alerts were saved"


class TestDeliveryDetection:
    """Test cases for delivery event detection."""
    
    @pytest.fixture
    def agent(self):
        """Create a SecurityAnalystAgent instance."""
        telemetry_csv = Path(__file__).parent.parent / "drone_telemetry.csv"
        return SecurityAnalystAgent(str(telemetry_csv), use_ai_rules=False)
    
    def test_truck_logged_correctly(self, agent):
        """Test that trucks are logged correctly."""
        result = agent.process_and_alert()
        
        vehicle_objects = [obj for obj in result["detected_objects"] 
                          if obj.get("object_type") == "vehicle"]
        
        assert len(vehicle_objects) > 0, "No vehicles detected"
        assert any("truck" in obj.get("object_name", "").lower() 
                  for obj in vehicle_objects), "No trucks detected"
    
    def test_person_with_package_detected(self, agent):
        """Test that persons carrying packages are detected."""
        result = agent.process_and_alert()
        
        package_objects = [obj for obj in result["detected_objects"] 
                          if obj.get("object_type") == "package"]
        
        assert len(package_objects) > 0, "No packages detected"
        assert len(result["detected_people"]) > 0, "No people detected"
    
    def test_delivery_location_is_main_gate(self, agent):
        """Test that delivery is logged at Main Gate."""
        result = agent.process_and_alert()
        
        vehicle_objects = [obj for obj in result["detected_objects"] 
                          if obj.get("object_type") == "vehicle"]
        
        for obj in vehicle_objects:
            assert obj.get("location") == "Main Gate", \
                f"Vehicle detected at wrong location: {obj.get('location')}"
    
    def test_delivery_time_is_valid(self, agent):
        """Test that delivery times are valid."""
        result = agent.process_and_alert()
        
        for alert in result["alerts"]:
            time_str = alert.get("time", "")
            parts = time_str.split(":")
            assert len(parts) == 3, f"Invalid time format: {time_str}"
            assert 0 <= int(parts[0]) < 24, f"Invalid hour: {parts[0]}"
            assert 0 <= int(parts[1]) < 60, f"Invalid minute: {parts[1]}"
            assert 0 <= int(parts[2]) < 60, f"Invalid second: {parts[2]}"


class TestNightTimeAlerts:
    """Test cases for night time alert detection."""
    
    @pytest.fixture
    def agent(self):
        """Create a SecurityAnalystAgent instance."""
        telemetry_csv = Path(__file__).parent.parent / "drone_telemetry.csv"
        return SecurityAnalystAgent(str(telemetry_csv), use_ai_rules=False)
    
    def test_midnight_alert_detection(self, agent):
        """Test that alerts can be triggered at midnight (00:00)."""
        is_night = agent.is_night_time("00:00:00")
        assert is_night, "Midnight should be detected as night time"
    
    def test_11pm_alert_detection(self, agent):
        """Test that alerts can be triggered at 11 PM."""
        is_night = agent.is_night_time("23:00:00")
        assert is_night, "11 PM should be detected as night time"
    
    def test_6am_not_night(self, agent):
        """Test that 6 AM is not detected as night time."""
        is_night = agent.is_night_time("06:00:00")
        assert not is_night, "6 AM should not be detected as night time"
    
    def test_night_time_boundary_conditions(self, agent):
        """Test boundary conditions for night time detection."""
        assert agent.is_night_time("22:59:59"), "22:59:59 should be night"
        assert agent.is_night_time("23:00:00"), "23:00:00 should be night"
        assert not agent.is_night_time("06:00:01"), "06:00:01 should not be night"
        assert not agent.is_night_time("05:59:59"), "05:59:59 should not be night"
