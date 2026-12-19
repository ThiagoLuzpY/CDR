import csv
import tempfile
import unittest
from pathlib import Path

from intake.check import classify_file
from intake.contract import REQUIRED_COLUMNS


def _row(**overrides):
    row = {name: "1" for name in REQUIRED_COLUMNS}
    row.update(
        {
            "subject_id": "S01",
            "session_id": "R01",
            "window_id": "W01",
            "window_start_utc": "2026-12-19T03:00:00+00:00",
            "window_end_utc": "2026-12-19T03:00:30+00:00",
            "eeg_timestamp_utc": "2026-12-19T03:00:00+00:00",
            "qrng_timestamp_utc": "2026-12-19T03:00:00.010+00:00",
            "sync_quality": "0.99",
            "clock_drift_ms": "8",
            "eeg_channel": "Cz",
            "eeg_primary_channel": "Cz",
            "eeg_secondary_channel": "Pz",
            "source_mode": "real_concurrent_acquisition",
            "sync_mode": "hardware_shared_clock",
        }
    )
    row.update(overrides)
    return row


def _write(rows):
    handle = tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False, newline="", encoding="utf-8")
    writer = csv.DictWriter(handle, fieldnames=list(REQUIRED_COLUMNS))
    writer.writeheader()
    writer.writerows(rows)
    handle.close()
    return Path(handle.name)


class IntakeTests(unittest.TestCase):
    def test_missing_file_stays_pending(self):
        result = classify_file("/tmp/cdr-arquivo-que-nao-existe.csv")
        self.assertEqual(result["status"], "pending_synchronized_data")
        self.assertFalse(result["empirical_claim_allowed"])

    def test_surrogate_cannot_support_empirical_claim(self):
        path = _write([_row(source_mode="surrogate_from_phase3_2d", sync_mode="software_timestamp_aligned")])
        result = classify_file(path)
        self.assertEqual(result["status"], "not_real_concurrent_acquisition")
        self.assertFalse(result["empirical_claim_allowed"])

    def test_loose_clock_is_rejected(self):
        path = _write([_row(clock_drift_ms="80")])
        result = classify_file(path)
        self.assertEqual(result["status"], "sync_invalid")
        self.assertFalse(result["empirical_claim_allowed"])

    def test_real_concurrent_file_is_eligible(self):
        path = _write([_row(), _row(window_id="W02")])
        result = classify_file(path)
        self.assertEqual(result["status"], "eligible_for_confirmatory_analysis")
        self.assertTrue(result["empirical_claim_allowed"])
        self.assertEqual(result["primary_target"]["lag_seconds"], 150)


if __name__ == "__main__":
    unittest.main()
