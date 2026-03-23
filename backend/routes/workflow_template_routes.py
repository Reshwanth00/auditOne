from controllers.workflow_template_controller import WorkflowTemplateController

def register_workflow_template_routes(api):
    api.add_resource(
        WorkflowTemplateController,
        "/workflow-templates",
        "/workflow-templates/<string:template_id>"
    )