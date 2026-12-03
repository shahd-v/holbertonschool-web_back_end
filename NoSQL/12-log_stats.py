#!/usr/bin/env python3
"""Report HTTP request statistics from MongoDB Nginx logs."""


def print_stats(logs):
    """Print total requests, request counts by method, and status checks."""
    print("{} logs".format(logs.count_documents({})))
    print("Methods:")
    for method in ("GET", "POST", "PUT", "PATCH", "DELETE"):
        count = logs.count_documents({"method": method})
        print("\tmethod {}: {}".format(method, count))
    status_checks = logs.count_documents({"method": "GET", "path": "/status"})
    print("{} status check".format(status_checks))


if __name__ == "__main__":
    from pymongo import MongoClient

    with MongoClient("mongodb://127.0.0.1:27017") as client:
        print_stats(client.logs.nginx)
