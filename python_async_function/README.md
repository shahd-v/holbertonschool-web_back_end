# Python Async

Five Python 3.8 exercises on coroutines, concurrent waits, elapsed time, and asyncio tasks. The waiting functions collect results in completion order.

Run a short example from this directory.

```sh
python3 -c "import asyncio; print(asyncio.run(__import__('1-concurrent_coroutines').wait_n(3, 1)))"
```
