import uuid
from datetime import datetime
from models.process_model import ProcessModel

class WorkflowModel:

    @staticmethod
    def from_template(template):

        return {
            "id": str(uuid.uuid4()),
            "appId": template["appId"],   # ✅ only appId now
            "name": template["name"],
            "status": "PENDING",

            "steps": [
                {
                    "step": s["step"],
                    "componentId": s["componentId"],
                    "componentName": s["componentName"],
                    "process": ProcessModel.create()
                }
                for s in template["steps"]
            ],

            "createdAt": datetime.utcnow().isoformat(),
            "updatedAt": None
        }