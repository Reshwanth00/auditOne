from datetime import datetime
from repositories.workflow_repo import WorkflowRepository
from repositories.workflow_template_repo import WorkflowTemplateRepository
from models.workflow_model import WorkflowModel

class WorkflowService:

    @staticmethod
    def create_from_template(template_id):

        template = WorkflowTemplateRepository.get_by_id(template_id)

        if not template:
            return {"message": "Template not found"}, 404

        workflow = WorkflowModel.from_template(template)
        return WorkflowRepository.create(workflow)


    @staticmethod
    def get_workflows(app_id):
        return WorkflowRepository.get_by_app(app_id)


    @staticmethod
    def get_workflow(wf_id):
        return WorkflowRepository.get_by_id(wf_id)


    # 🔥 STEP EXECUTION ENGINE
    @staticmethod
    def update_step_status(wf_id, step_no, status, message=None, log=None):

        workflow = WorkflowRepository.get_by_id(wf_id)

        if not workflow:
            return {"message": "Workflow not found"}, 404

        steps = workflow["steps"]

        for step in steps:

            if step["step"] == step_no:

                process = step["process"]

                # start process
                if process["status"] == "PENDING":
                    process["status"] = "RUNNING"
                    process["startedAt"] = datetime.utcnow().isoformat()

                # add log
                if log:
                    process["logs"].append(log)

                # update status
                process["status"] = status
                process["message"] = message

                if status in ["COMPLETED", "FAILED", "INTERRUPTED", "SKIPPED"]:
                    process["completedAt"] = datetime.utcnow().isoformat()

                break

        # update workflow status
        if any(s["process"]["status"] == "FAILED" for s in steps):
            workflow["status"] = "FAILED"

        elif all(s["process"]["status"] == "COMPLETED" for s in steps):
            workflow["status"] = "COMPLETED"

        else:
            workflow["status"] = "RUNNING"

        workflow["updatedAt"] = datetime.utcnow().isoformat()

        WorkflowRepository.update(wf_id, workflow)

        return workflow