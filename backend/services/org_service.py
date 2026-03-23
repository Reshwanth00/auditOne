from repositories.org_repo import OrgRepository
from models.org_model import OrgModel

class OrgService:

    @staticmethod
    def get_orgs():
        return OrgRepository.get_all()

    @staticmethod
    def create_org(data):
        new_org = OrgModel.create(data)
        return OrgRepository.create(new_org)

    # ✅ NEW METHOD
    @staticmethod
    def get_org_by_id(org_id):
        return OrgRepository.get_by_id(org_id)