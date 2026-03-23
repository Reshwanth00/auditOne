from flask_restful import Resource
from flask import request
from services.workflow_service import WorkflowService

class WorkflowController(Resource):

    def get(self, wf_id=None):

        # ✅ Get by ID
        if wf_id:
            workflow = WorkflowService.get_workflow(wf_id)

            if not workflow:
                return {"message": "Workflow not found"}, 404

            return workflow, 200

        # ✅ Get by appId
        app_id = request.args.get("appId")

        if app_id:
            return WorkflowService.get_workflows(app_id), 200

        return {"message": "appId required"}, 400


    def post(self):
        data = request.get_json()

        if not data or "templateId" not in data:
            return {"message": "templateId is required"}, 400

        return WorkflowService.create_from_template(data["templateId"]), 201


    def put(self, wf_id, step):
        data = request.get_json()

        status = data.get("status")
        message = data.get("message", "")
        log = data.get("log")

        if not status:
            return {"message": "status is required"}, 400

        return WorkflowService.update_step_status(
            wf_id, step, status, message, log
        ), 200