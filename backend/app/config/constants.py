# This file is intentionally left empty for now.
import logging
from logging.config import dictConfig

# Simple logging configuration for the backend
LOGGING_CONFIG = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {
        "default": {
            "format": "%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        },
    },
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
            "formatter": "default",
        },
    },
    "root": {
        "level": "INFO",
        "handlers": ["console"],
    },
}

# Apply the config and create a logger instance
dictConfig(LOGGING_CONFIG)
logger = logging.getLogger("resqai")