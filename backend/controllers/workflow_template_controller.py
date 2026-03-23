from flask_restful import Resource
from flask import request
from services.workflow_template_service import WorkflowTemplateService

class WorkflowTemplateController(Resource):

    def get(self, template_id=None):

        if template_id:
            return WorkflowTemplateService.get_template(template_id), 200

        app_id = request.args.get("appId")

        if app_id:
            return WorkflowTemplateService.get_templates(app_id), 200

        return {"message": "appId required"}, 400


    def post(self):
        data = request.get_json()
        return WorkflowTemplateService.create_template(data), 201