from repositories.app_repo import AppRepository
from models.app_model import AppModel

class AppService:

    @staticmethod
    def get_apps_by_org(org_id):
        return AppRepository.get_by_org_id(org_id)

    @staticmethod
    def get_app_by_id(app_id):
        app = AppRepository.get_by_id(app_id)

        if not app:
            return {"message": "App not found"}, 404

        return app

    @staticmethod
    def create_app(data):
        new_app = AppModel.create(data)
        return AppRepository.create(new_app)

    @staticmethod
    def update_app(app_id, data):
        return AppRepository.update(app_id, data)

    @staticmethod
    def delete_app(app_id):
        return AppRepository.delete(app_id)