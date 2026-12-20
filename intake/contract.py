"""Contrato congelado da Fase III.2E v3."""

REQUIRED_COLUMNS = (
    "subject_id",
    "session_id",
    "window_id",
    "window_start_utc",
    "window_end_utc",
    "eeg_timestamp_utc",
    "qrng_timestamp_utc",
    "sync_quality",
    "clock_drift_ms",
    "eeg_channel",
    "eeg_delta_power",
    "eeg_theta_power",
    "eeg_alpha_power",
    "eeg_beta_power",
    "eeg_entropy",
    "eeg_primary_channel",
    "eeg_secondary_channel",
    "eeg_primary_delta_power",
    "eeg_primary_alpha_power",
    "eeg_secondary_delta_power",
    "eeg_secondary_alpha_power",
    "interchannel_delta_ratio",
    "interchannel_alpha_ratio",
    "fronto_parietal_delta_shift",
    "fronto_parietal_alpha_shift",
    "cross_channel_corr",
    "qrng_state",
    "qrng_bit_balance",
    "qrng_transition_rate",
    "qrng_entropy",
    "source_mode",
    "sync_mode",
)

TIMESTAMP_COLUMNS = (
    "window_start_utc",
    "window_end_utc",
    "eeg_timestamp_utc",
    "qrng_timestamp_utc",
)

ACCEPTED_SYNC_MODES = (
    "hardware_shared_clock",
    "software_timestamp_aligned",
    "posthoc_clock_drift_corrected",
    "external_sync_marker",
)

REJECTED_SYNC_MODES = (
    "unknown_clock_relation",
    "manual_alignment_without_log",
    "random_pairing",
    "posthoc_alignment_to_maximize_signal",
)

REAL_SOURCE_MODE = "real_concurrent_acquisition"
MIN_SYNC_QUALITY = 0.95
MAX_CLOCK_DRIFT_MS = 50.0

PRIMARY_TARGET = {
    "window_seconds": 30,
    "lag_seconds": 150,
    "lag_windows": 5,
    "direction": "multichannel_eeg_to_qrng_next",
    "baseline_model": "E2_QRNG_next_given_QRNG",
    "augmented_model": "E6_QRNG_next_given_QRNG_MCEEG",
}
