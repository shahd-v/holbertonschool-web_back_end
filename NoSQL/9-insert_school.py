#!/usr/bin/env python3
"""Insert a school into a MongoDB collection."""


def insert_school(mongo_collection, **kwargs):
    """Insert the given fields and return the new document identifier."""
    return mongo_collection.insert_one(kwargs).inserted_id
