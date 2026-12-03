#!/usr/bin/env python3
"""Replace the topics of matching school documents."""


def update_topics(mongo_collection, name, topics):
    """Set the topic list for every school with the given name."""
    mongo_collection.update_many({"name": name}, {"$set": {"topics": topics}})
