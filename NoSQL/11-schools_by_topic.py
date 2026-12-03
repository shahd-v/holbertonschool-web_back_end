#!/usr/bin/env python3
"""Find schools teaching a specific topic."""


def schools_by_topic(mongo_collection, topic):
    """Return all school documents whose topics contain the given topic."""
    return list(mongo_collection.find({"topics": topic}))
