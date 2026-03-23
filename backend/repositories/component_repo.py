from utils.db import mongo

class ComponentRepository:

    @staticmethod
    def create(component):
        result = mongo.db.components.insert_one(component)

        created = mongo.db.components.find_one({"_id": result.inserted_id})
        created["_id"] = str(created["_id"])

        return created

    @staticmethod
    def get_all():
        components = list(mongo.db.components.find())

        for comp in components:
            comp["_id"] = str(comp["_id"])  # 🔥 fix ObjectId

        return components
    
    @staticmethod
    def get_by_app_id(app_id):
        components = list(mongo.db.components.find({"appId": app_id}))

        for comp in components:
            comp["_id"] = str(comp["_id"])

        return components