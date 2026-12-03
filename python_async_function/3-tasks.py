#!/usr/bin/env python3
"""Schedule a random wait on the running asyncio event loop."""

import asyncio


wait_random = __import__('0-basic_async_syntax').wait_random


def task_wait_random(max_delay: int) -> asyncio.Task:
    """Return the asyncio task that runs a random wait."""
    return asyncio.create_task(wait_random(max_delay))
