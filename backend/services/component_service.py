from repositories.component_repo import ComponentRepository
from models.component_model import ComponentModel

class ComponentService:

    @staticmethod
    def create_component(data):
        component = ComponentModel.create(data)
        return ComponentRepository.create(component)

    @staticmethod
    def get_components():
        return ComponentRepository.get_all()

    @staticmethod
    def get_components_by_app(app_id):
        return ComponentRepository.get_by_app_id(app_id)