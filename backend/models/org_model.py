import uuid
from datetime import datetime

class OrgModel:

    @staticmethod
    def create(data):
        return {
            "id": str(uuid.uuid4()),
            "name": data["name"],
            "createdAt": datetime.utcnow().isoformat()
        }