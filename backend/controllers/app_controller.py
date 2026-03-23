from flask_restful import Resource
from flask import request   # ✅ IMPORTANT
from services.app_service import AppService

class AppController(Resource):

    def get(self, app_id=None):

        # GET single app
        if app_id:
            return AppService.get_app_by_id(app_id), 200

        # GET apps by orgId
        org_id = request.args.get("orgId")

        if org_id:
            return AppService.get_apps_by_org(org_id), 200

        return {"message": "orgId is required"}, 400


    def post(self):
        data = request.get_json()
        return AppService.create_app(data), 201


    def put(self, app_id):
        data = request.get_json()
        return AppService.update_app(app_id, data), 200


    def delete(self, app_id):
        return AppService.delete_app(app_id), 200