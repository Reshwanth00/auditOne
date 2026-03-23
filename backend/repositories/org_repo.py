from utils.db import mongo

class OrgRepository:

    @staticmethod
    def get_all():
        orgs = list(mongo.db.orgs.find())

        for org in orgs:
            org["_id"] = str(org["_id"])

        return orgs


    @staticmethod
    def create(org):
        result = mongo.db.orgs.insert_one(org)

        created_org = mongo.db.orgs.find_one({"_id": result.inserted_id})
        created_org["_id"] = str(created_org["_id"])

        return created_org


    # ✅ NEW METHOD
    @staticmethod
    def get_by_id(org_id):
        org = mongo.db.orgs.find_one({"id": org_id})

        if org:
            org["_id"] = str(org["_id"])

        return org