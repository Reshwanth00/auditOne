from utils.db import mongo

class WorkflowTemplateRepository:

    @staticmethod
    def create(template):
        result = mongo.db.workflow_templates.insert_one(template)
        created = mongo.db.workflow_templates.find_one({"_id": result.inserted_id})
        created["_id"] = str(created["_id"])
        return created

    @staticmethod
    def get_by_app(app_id):
        data = list(mongo.db.workflow_templates.find({"appId": app_id}))

        for d in data:
            d["_id"] = str(d["_id"])

        return data

    @staticmethod
    def get_by_id(template_id):
        data = mongo.db.workflow_templates.find_one({"id": template_id})

        if data:
            data["_id"] = str(data["_id"])

        return data