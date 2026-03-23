from repositories.workflow_template_repo import WorkflowTemplateRepository
from models.workflow_template_model import WorkflowTemplateModel

class WorkflowTemplateService:

    @staticmethod
    def create_template(data):
        template = WorkflowTemplateModel.create(data)
        return WorkflowTemplateRepository.create(template)

    @staticmethod
    def get_templates(app_id):
        return WorkflowTemplateRepository.get_by_app(app_id)

    @staticmethod
    def get_template(template_id):
        return WorkflowTemplateRepository.get_by_id(template_id)