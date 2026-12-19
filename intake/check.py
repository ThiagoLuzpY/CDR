"""Classifica um CSV de EEG e QRNG antes de qualquer análise confirmatória."""

from __future__ import annotations

import argparse
import csv
import json
from datetime import datetime
from pathlib import Path
from typing import Any

from intake.contract import (
    ACCEPTED_SYNC_MODES,
    MAX_CLOCK_DRIFT_MS,
    MIN_SYNC_QUALITY,
    PRIMARY_TARGET,
    REAL_SOURCE_MODE,
    REJECTED_SYNC_MODES,
    REQUIRED_COLUMNS,
    TIMESTAMP_COLUMNS,
)


def _parse_utc(value: str) -> datetime | None:
    text = (value or "").strip()
    if not text:
        return None
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        parsed = datetime.fromisoformat(text)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        return None
    return parsed


def classify_rows(rows: list[dict[str, str]], columns: list[str]) -> dict[str, Any]:
    missing = [name for name in REQUIRED_COLUMNS if name not in columns]
    reasons: list[str] = []
    if missing:
        reasons.append("colunas obrigatórias ausentes: " + ", ".join(missing))

    if not rows:
        reasons.append("o arquivo não contém linhas de dados")

    source_modes = sorted({(row.get("source_mode") or "").strip() for row in rows}) if rows else []
    sync_modes = sorted({(row.get("sync_mode") or "").strip() for row in rows}) if rows else []

    bad_timestamps = 0
    low_sync = 0
    high_drift = 0
    if not missing:
        for row in rows:
            for column in TIMESTAMP_COLUMNS:
                if _parse_utc(row.get(column, "")) is None:
                    bad_timestamps += 1
                    break
            try:
                quality = float(row.get("sync_quality", ""))
            except ValueError:
                quality = -1.0
            try:
                drift = abs(float(row.get("clock_drift_ms", "")))
            except ValueError:
                drift = MAX_CLOCK_DRIFT_MS + 1.0
            if quality < MIN_SYNC_QUALITY:
                low_sync += 1
            if drift > MAX_CLOCK_DRIFT_MS:
                high_drift += 1

    if bad_timestamps:
        reasons.append(f"{bad_timestamps} linhas com timestamp UTC inválido ou sem fuso")
    if low_sync:
        reasons.append(f"{low_sync} linhas com sync_quality abaixo de {MIN_SYNC_QUALITY}")
    if high_drift:
        reasons.append(f"{high_drift} linhas com clock_drift_ms acima de {MAX_CLOCK_DRIFT_MS}")

    rejected_modes = [mode for mode in sync_modes if mode in REJECTED_SYNC_MODES or mode not in ACCEPTED_SYNC_MODES]
    if rows and rejected_modes:
        reasons.append("modo de sincronização não aceito: " + ", ".join(rejected_modes))

    real_source = source_modes == [REAL_SOURCE_MODE]
    if rows and not real_source:
        reasons.append(
            "source_mode precisa ser real_concurrent_acquisition em todas as linhas; encontrado: "
            + ", ".join(source_modes or ["vazio"])
        )

    schema_valid = not missing and bool(rows) and bad_timestamps == 0
    sync_valid = schema_valid and low_sync == 0 and high_drift == 0 and not rejected_modes
    empirical_claim_allowed = sync_valid and real_source

    if not rows and not missing:
        status = "pending_synchronized_data"
    elif not schema_valid:
        status = "schema_invalid"
    elif not sync_valid:
        status = "sync_invalid"
    elif not real_source:
        status = "not_real_concurrent_acquisition"
    else:
        status = "eligible_for_confirmatory_analysis"

    return {
        "status": status,
        "schema_valid": schema_valid,
        "sync_valid": sync_valid,
        "empirical_claim_allowed": empirical_claim_allowed,
        "n_rows": len(rows),
        "source_modes": source_modes,
        "sync_modes": sync_modes,
        "primary_target": PRIMARY_TARGET,
        "reasons": reasons,
        "interpretation": (
            "O arquivo cumpre o contrato congelado e pode seguir para a análise confirmatória."
            if empirical_claim_allowed
            else "O arquivo pode ser inspecionado. Ele não libera afirmação empírica de acoplamento EEG–QRNG."
        ),
    }


def classify_file(path: str | Path) -> dict[str, Any]:
    file_path = Path(path)
    if not file_path.exists():
        return {
            "status": "pending_synchronized_data",
            "schema_valid": False,
            "sync_valid": False,
            "empirical_claim_allowed": False,
            "n_rows": 0,
            "source_modes": [],
            "sync_modes": [],
            "primary_target": PRIMARY_TARGET,
            "reasons": [f"arquivo ausente: {file_path}"],
            "interpretation": "Ainda não há arquivo sincronizado para classificar.",
            "input_file": str(file_path),
        }

    with file_path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        columns = list(reader.fieldnames or [])
        rows = list(reader)

    result = classify_rows(rows, columns)
    result["input_file"] = str(file_path)
    return result


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Classifica um CSV sincronizado de EEG e QRNG.")
    parser.add_argument("csv_path", help="Caminho do arquivo CSV")
    parser.add_argument("--json-out", help="Caminho opcional para gravar o relatório JSON")
    args = parser.parse_args(argv)

    result = classify_file(args.csv_path)
    text = json.dumps(result, ensure_ascii=False, indent=2)
    print(text)
    if args.json_out:
        Path(args.json_out).write_text(text + "\n", encoding="utf-8")
    return 0 if result["status"] != "schema_invalid" else 2


if __name__ == "__main__":
    raise SystemExit(main())
