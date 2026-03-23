from datetime import datetime

class ProcessModel:

    @staticmethod
    def create():
        return {
            "status": "PENDING",   # PENDING | RUNNING | COMPLETED | FAILED
            "message": None,
            "logs": [],
            "startedAt": None,
            "completedAt": None
        }

    @staticmethod
    def start(process):
        process["status"] = "RUNNING"
        process["startedAt"] = datetime.utcnow().isoformat()
        return process

    @staticmethod
    def complete(process, message="Success"):
        process["status"] = "COMPLETED"
        process["message"] = message
        process["completedAt"] = datetime.utcnow().isoformat()
        return process

    @staticmethod
    def fail(process, message):
        process["status"] = "FAILED"
        process["message"] = message
        process["completedAt"] = datetime.utcnow().isoformat()
        return process

    @staticmethod
    def add_log(process, log):
        process["logs"].append(log)
        return process