from flask_restful import Resource
from flask import request
from services.component_service import ComponentService

class ComponentController(Resource):

    def post(self):
        data = request.get_json()

        # basic validation
        if not data or "name" not in data:
            return {"message": "name is required"}, 400

        return ComponentService.create_component(data), 201
    
    
    def get(self):
        app_id = request.args.get("appId")

        if app_id:
            return ComponentService.get_components_by_app(app_id), 200

        return ComponentService.get_components(), 200