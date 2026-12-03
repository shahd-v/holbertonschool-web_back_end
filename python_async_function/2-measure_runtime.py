#!/usr/bin/env python3
"""Measure the elapsed time of concurrent random waits."""

import asyncio
import time


wait_n = __import__('1-concurrent_coroutines').wait_n


def measure_time(n: int, max_delay: int) -> float:
    """Return the total elapsed time for n concurrent waits divided by n."""
    started_at = time.perf_counter()
    asyncio.run(wait_n(n, max_delay))
    return (time.perf_counter() - started_at) / n
