import uuid
from datetime import datetime

class ComponentModel:

    @staticmethod
    def create(data):
        return {
            "id": str(uuid.uuid4()),
            "name": data["name"],
            "type": data.get("type", "generic"),
            "appId":data.get("appId"),
            "description": data.get("description", ""),
            "createdAt": datetime.utcnow().isoformat()
        }