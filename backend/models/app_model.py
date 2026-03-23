import uuid
from datetime import datetime

class AppModel:

    @staticmethod
    def create(data):
        return {
            "id": str(uuid.uuid4()),
            "name": data["name"],
            "orgId": data["orgId"],
            "createdAt": datetime.utcnow().isoformat()
        }