from utils.db import mongo

class AppRepository:

    @staticmethod
    def get_by_org_id(org_id):
        apps = list(mongo.db.apps.find({"orgId": org_id}))

        for app in apps:
            app["_id"] = str(app["_id"])

        return apps


    @staticmethod
    def get_by_id(app_id):
        app = mongo.db.apps.find_one({"id": app_id})

        if app:
            app["_id"] = str(app["_id"])

        return app


    @staticmethod
    def create(app):
        result = mongo.db.apps.insert_one(app)

        created_app = mongo.db.apps.find_one({"_id": result.inserted_id})
        created_app["_id"] = str(created_app["_id"])

        return created_app


    @staticmethod
    def update(app_id, data):
        mongo.db.apps.update_one(
            {"id": app_id},
            {"$set": {
                "name": data.get("name"),
                "orgId": data.get("orgId")
            }}
        )

        return AppRepository.get_by_id(app_id)


    @staticmethod
    def delete(app_id):
        mongo.db.apps.delete_one({"id": app_id})
        return {"message": "App deleted"}