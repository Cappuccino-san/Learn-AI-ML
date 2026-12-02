"""Unit and CLI integration tests for all 5 Python curriculum verification harnesses."""

from __future__ import annotations

import importlib.util
import json
from pathlib import Path
import subprocess
import sys
from types import ModuleType
import unittest


REPO_ROOT = Path(__file__).resolve().parent.parent

HARNESS_SCRIPTS = (
    ("01-foundations", REPO_ROOT / "01-foundations" / "verify_foundations.py"),
    ("02-system-architecture", REPO_ROOT / "02-system-architecture" / "verify_rag_agent.py"),
    ("03-model-adaptation", REPO_ROOT / "03-model-adaptation" / "verify_gate.py"),
    ("04-cloud-infrastructure", REPO_ROOT / "04-cloud-infrastructure" / "verify_cloud_map.py"),
    ("05-career-and-projects", REPO_ROOT / "05-career-and-projects" / "verify_portfolio_metrics.py"),
)


def load_module(name: str, path: Path) -> ModuleType:
    spec = importlib.util.spec_from_file_location(name, path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


class TestCurriculumHarnessesCLI(unittest.TestCase):
    """Verify every curriculum harness CLI exits 0 and emits valid JSON reports."""

    def test_all_harnesses_cli_json(self) -> None:
        for expected_module, script_path in HARNESS_SCRIPTS:
            with self.subTest(module=expected_module):
                self.assertTrue(script_path.is_file(), f"Missing script: {script_path}")
                proc = subprocess.run(
                    [sys.executable, str(script_path), "--json"],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                self.assertEqual(
                    proc.returncode,
                    0,
                    f"{script_path.name} failed with stderr: {proc.stderr}",
                )
                payload = json.loads(proc.stdout)
                self.assertEqual(payload["module"], expected_module)
                self.assertTrue(payload["passed"])
                self.assertGreaterEqual(len(payload["checks"]), 4)
                self.assertTrue(all(c["passed"] for c in payload["checks"]))


class TestHarnessCoreInvariants(unittest.TestCase):
    """Direct unit tests on boundary conditions across the 5 verification modules."""

    def test_foundations_edge_cases(self) -> None:
        mod = load_module("verify_foundations", HARNESS_SCRIPTS[0][1])
        self.assertEqual(mod.estimate_tokens(""), 0)
        self.assertEqual(mod.estimate_tokens("abcd"), 1)
        with self.assertRaises(ValueError):
            mod.compute_backoff_seconds(-1)
        with self.assertRaises(ValueError):
            mod.build_error_envelope("", "msg", False, "req_1")
        self.assertTrue(mod.is_retryable_status(599))
        self.assertFalse(mod.is_retryable_status(404))

    def test_rag_acl_and_idempotency(self) -> None:
        mod = load_module("verify_rag_agent", HARNESS_SCRIPTS[1][1])
        store = mod.InMemoryVectorStore()
        store.sync_document("secret-doc", 1, ["Confidential roadmap"], {"admin"})
        self.assertEqual(store.query("roadmap", {"guest"}), [])
        self.assertEqual(len(store.query("roadmap", {"admin"})), 1)
        self.assertEqual(
            mod.attribute_rag_failure([{"stage": "chunking", "passed": True}]),
            "none",
        )

    def test_model_adaptation_gate_rejections(self) -> None:
        mod = load_module("verify_gate", HARNESS_SCRIPTS[2][1])
        ok, missing = mod.evaluate_readiness_proposal({})
        self.assertFalse(ok)
        self.assertEqual(len(missing), 8)
        passed, uplift, _ = mod.evaluate_uplift_and_regression(0.80, 0.82, 0.90, 0.90)
        self.assertFalse(passed)
        self.assertAlmostEqual(uplift, 0.02)

    def test_cloud_serving_validation(self) -> None:
        mod = load_module("verify_cloud_map", HARNESS_SCRIPTS[3][1])
        self.assertFalse(
            mod.validate_vllm_serving_config(
                {
                    "tensor_parallel_size": 0,
                    "gpu_memory_utilization": 0.9,
                    "max_model_len": 4096,
                    "dtype": "bfloat16",
                }
            )
        )
        self.assertFalse(
            mod.validate_vllm_serving_config(
                {
                    "tensor_parallel_size": 1,
                    "gpu_memory_utilization": 0.99,
                    "max_model_len": 4096,
                    "dtype": "bfloat16",
                }
            )
        )

    def test_portfolio_benchmark_boundaries(self) -> None:
        mod = load_module("verify_portfolio_metrics", HARNESS_SCRIPTS[4][1])
        ok, failures = mod.evaluate_benchmark_metrics(
            {
                "p95_ttft_ms": 1200.0,
                "cost_per_1k_requests_usd": 15.0,
                "retrieval_recall_at_5": 0.85,
                "faithfulness_score": 0.90,
            }
        )
        self.assertTrue(ok)
        self.assertEqual(failures, [])


if __name__ == "__main__":
    unittest.main()
