#!/usr/bin/env python
"""
Test runner for the Drone Security Analyst System.
Executes all test suites and generates a comprehensive report.
"""

import subprocess
import sys
from pathlib import Path


def run_tests():
    """Run all test suites and generate report."""
    test_dir = Path(__file__).parent
    project_root = test_dir.parent
    
    print("\n" + "="*70)
    print("DRONE SECURITY ANALYST - COMPREHENSIVE TEST SUITE")
    print("="*70)
    
    test_files = [
        "test_telemetry_generation.py",
        "test_alert_system.py",
        "test_frame_indexing.py"
    ]
    
    results = {}
    
    for test_file in test_files:
        test_path = test_dir / test_file
        if not test_path.exists():
            print(f"\n⚠️  Test file not found: {test_file}")
            continue
        
        print(f"\n{'='*70}")
        print(f"Running: {test_file}")
        print(f"{'='*70}")
        
        cmd = [
            sys.executable, "-m", "pytest",
            str(test_path),
            "-v",
            "--tb=short",
            f"--rootdir={project_root}"
        ]
        
        result = subprocess.run(cmd, cwd=str(project_root))
        results[test_file] = result.returncode == 0
    
    print("\n" + "="*70)
    print("TEST SUMMARY")
    print("="*70)
    
    for test_file, passed in results.items():
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{status}: {test_file}")
    
    all_passed = all(results.values())
    
    print("\n" + "="*70)
    if all_passed:
        print("🎉 ALL TESTS PASSED!")
    else:
        print("⚠️  SOME TESTS FAILED - Review output above")
    print("="*70 + "\n")
    
    return 0 if all_passed else 1


if __name__ == "__main__":
    sys.exit(run_tests())
