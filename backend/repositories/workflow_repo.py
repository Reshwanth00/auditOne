from utils.db import mongo

class WorkflowRepository:

    @staticmethod
    def create(workflow):
        result = mongo.db.workflows.insert_one(workflow)
        created = mongo.db.workflows.find_one({"_id": result.inserted_id})
        created["_id"] = str(created["_id"])
        return created


    @staticmethod
    def get_by_app(app_id):
        data = list(mongo.db.workflows.find({"appId": app_id}))

        for d in data:
            d["_id"] = str(d["_id"])

        return data


    @staticmethod
    def get_by_id(wf_id):
        data = mongo.db.workflows.find_one({"id": wf_id})

        if data:
            data["_id"] = str(data["_id"])

        return data


    @staticmethod
    def update(wf_id, workflow):

        # ✅ remove Mongo _id (IMPORTANT FIX)
        update_data = workflow.copy()
        update_data.pop("_id", None)

        mongo.db.workflows.update_one(
            {"id": wf_id},
            {"$set": update_data}
        )

        # ✅ return updated document (optional but useful)
        updated = mongo.db.workflows.find_one({"id": wf_id})

        if updated:
            updated["_id"] = str(updated["_id"])

        return updated