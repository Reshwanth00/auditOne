import uuid
from datetime import datetime

class WorkflowTemplateModel:

    @staticmethod
    def create(data):
        return {
            "id": str(uuid.uuid4()),
            "appId": data["appId"],
            "name": data["name"],

            "steps": [
                {
                    "step": step["step"],
                    "componentId": step["componentId"],
                    "componentName": step["componentName"]
                }
                for step in data.get("steps", [])
            ],

            "createdAt": datetime.utcnow().isoformat()
        }