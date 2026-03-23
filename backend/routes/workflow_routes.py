from controllers.workflow_controller import WorkflowController

def register_workflow_routes(api):
    api.add_resource(
        WorkflowController,
        "/workflows",
        "/workflows/<string:wf_id>",
        "/workflows/<string:wf_id>/steps/<int:step>"
    )