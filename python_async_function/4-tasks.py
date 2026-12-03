#!/usr/bin/env python3
"""Collect the results of concurrently scheduled random-wait tasks."""

import asyncio
from typing import List


task_wait_random = __import__('3-tasks').task_wait_random


async def task_wait_n(n: int, max_delay: int) -> List[float]:
    """Start n random-wait tasks and return their delays as they finish."""
    tasks = [task_wait_random(max_delay) for _ in range(n)]
    return [await task for task in asyncio.as_completed(tasks)]
